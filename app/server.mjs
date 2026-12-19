// Roblox Game Factory: local dashboard server. Run: node app/server.mjs
import http from 'node:http';
import { readCodexWindows, applyCodexWindows } from './lib/usage.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import {
  ROOT, STUDIO, getState, update, onChange, readFeed, readChat, clearChat, feed, now,
} from './lib/store.mjs';
import { listStudios } from './lib/studio.mjs';
import { TARGETS, refresh, readSnapshots, attention, universeFromPlace, startLiveLoop } from './lib/liveops.mjs';
import { createGame, gameDir, refreshClaudeMd, STAGES, TOOLS_BIN, listPlans, lobbyName, milestones, hasDesign } from './lib/games.mjs';
import {
  AGENTS, providerOrders, nextProvider, queueTask, stopTask, sendBack, answerQuestion, chatWith, tick, recover, autopilot,
  readRules, writeRules, addRule, isLeadBusy, STUDIO_MCP_BIN,
} from './lib/runner.mjs';

const PORT = Number(process.env.PORT || 4317);
const PUBLIC = path.join(ROOT, 'app', 'public');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp', '.mp4': 'video/mp4', '.svg': 'image/svg+xml', '.md': 'text/plain; charset=utf-8' };

const clients = new Set();
onChange((kind, data) => {
  const msg = `event: ${kind}\ndata: ${JSON.stringify(data ?? {})}\n\n`;
  for (const res of clients) res.write(msg);
});

function send(res, code, body) {
  res.writeHead(code, { 'content-type': 'application/json' });
  res.end(JSON.stringify(body));
}

async function body(req) {
  let raw = '';
  for await (const c of req) raw += c;
  try { return raw ? JSON.parse(raw) : {}; } catch { return {}; }
}

function setup() {
  const checks = [];
  const mode = getState().settings.provider;
  for (const [key, name] of [['claude', 'Claude Code'], ['codex', 'Codex']]) {
    if (!providerOrders[mode].includes(key)) continue;
    let ok = true;
    try { execFileSync('which', [process.env[key.toUpperCase() + '_BIN'] || key]); } catch { ok = false; }
    checks.push({ name: name + ' installed', ok, fix: 'Install ' + name + ' and sign in.' });
  }
  checks.push({ name: 'Roblox Studio installed', ok: fs.existsSync('/Applications/RobloxStudio.app'), fix: 'Download Roblox Studio from create.roblox.com and open it once.' });
  checks.push({ name: 'Studio AI connection (MCP) found', ok: fs.existsSync(STUDIO_MCP_BIN), fix: 'In Studio: Assistant > … > Manage MCP Servers > turn on "Enable Studio as MCP server".' });
  checks.push({ name: 'Roblox build tools installed', ok: ['rojo', 'wally', 'blink', 'lune'].every(t => fs.existsSync(path.join(TOOLS_BIN, t))), fix: 'Ask Claude Code: "install rokit and the tools in app/template/rokit.toml".' });
  return checks;
}

function safeJoin(base, rel) {
  const p = path.resolve(base, rel);
  return p.startsWith(path.resolve(base) + path.sep) ? p : null;
}

/** The "Start building" button: checks the game is ready, then sends the Lead one build step. */
async function startBuilding({ id, milestone = '' }) {
  const find = () => getState().games.find(x => x.id === id);
  const busy = () => getState().tasks.some(t => t.gameId === id && ['queued', 'working', 'question', 'failed'].includes(t.status));
  const g = find();
  if (!g) return { ok: false, error: 'That game was not found.' };
  if (!hasDesign(g)) return { ok: false, error: 'This game has no plan yet. Ask the Designer to write it first (Design doc tab).' };
  const steps = milestones(g);
  const step = steps.find(m => m.id === milestone);
  if (steps.length && !step) return { ok: false, error: 'Pick a build step from the plan.' };
  if (busy()) return { ok: false, error: 'This game still has open jobs. Wait for them to finish, or answer their questions.' };
  const st = await listStudios({ fresh: true });
  if (!st.studios.some(x => x.name === g.placeName)) {
    const open = st.studios.map(x => `"${x.name}"`).join(', ');
    return { ok: false, error: `No Studio window is named "${g.placeName}". ${open ? `Open now: ${open}. Use Find open windows to link the right one.` : 'Open the place in Roblox Studio first.'}` };
  }
  if (!find() || busy()) return { ok: false, error: 'This game already has a job running.' }; // a second click while Studio was answering
  const brief = step
    ? `Read CLAUDE.md, NOTES.md and the part of design.md about build step ${step.id}. The plan is approved: do not rewrite it. The folder setup (tools, libraries, project files, save library) is already done: check it, do not redo it.
Hand out only step ${step.id} in "tasks", as small jobs in the order they must run. Skip anything already finished. Make the last job a tester job that checks every "done when" point of ${step.id} and reports pass or fail in plain words. Do not hand out later steps. Put anything only the dev can do in "todo".`
    : 'Read CLAUDE.md, NOTES.md and design.md. The plan is approved: do not rewrite it. Hand out the next small set of builder jobs from its build plan in "tasks", in order. Make the last job a tester job that checks the result and reports in plain words. Put anything only the dev can do in "todo".';
  update(s => {
    const x = s.games.find(y => y.id === id);
    x.milestone = step?.id || '';
    if (['idea', 'design'].includes(x.stage)) x.stage = 'first-build';
  });
  queueTask({ agent: 'lead', gameId: id, title: step ? `Build ${step.id}: ${step.title}` : 'Build the next part', brief, origin: 'dev' });
  return { ok: true };
}

let readingUsage;
function refreshUsage() {
  if (!readingUsage) {
    readingUsage = readCodexWindows().then(windows => {
      update(s => applyCodexWindows(s, windows));
      return { ok: windows.length > 0 };
    }).finally(() => { readingUsage = null; });
  }
  return readingUsage;
}

const routes = {
  'POST /api/usage/refresh': () => refreshUsage(),
  'GET /api/state': () => {
    const s = getState();
    return { ...s, nextProvider: nextProvider(s), agents: AGENTS, stages: STAGES, leadBusy: isLeadBusy(), studio: STUDIO, targets: TARGETS };
  },
  'GET /api/feed': (q) => readFeed(Number(q.get('limit') || 80), q.get('game') || null),
  'GET /api/chat': (q) => readChat(q.get('agent') || 'lead'),
  'POST /api/chat': (_, b) => { if (b.text?.trim()) chatWith(b.agent || 'lead', b.text.trim(), b.gameId || null); return { ok: true }; },
  'POST /api/chat/clear': (_, b) => { clearChat(b.agent || 'lead'); return { ok: true }; },

  // ---- pitches ----
  'POST /api/pitches/hunt': (_, b) => {
    const kinds = (b.kinds || []).filter(Boolean);
    const brief = [
      `Find my next game. Pitch 3 games.`,
      kinds.length ? `Kinds of game I want: ${kinds.join(', ')}.` : 'Any kind of game that is working right now.',
      b.note ? `Also: ${b.note}` : '',
      b.likes ? `Games I like or want something like:\n${b.likes}` : '',
      b.mustGrow ? 'Every pitch must follow a game whose players grew over 2+ days of charts.' : '',
      b.mustEarn ? 'Every pitch must follow a game that is on Roblox\'s top-earning chart.' : '',
    ].filter(Boolean).join('\n');
    return queueTask({ agent: 'scout', gameId: null, title: kinds.length ? `Find my next game (${kinds.join(', ')})` : 'Find my next game', brief, origin: 'dev' });
  },
  'POST /api/pitches/idea': (_, b) => queueTask({ agent: 'scout', gameId: null, title: 'Score my idea', brief: `Score this idea of mine and turn it into one full pitch (same fields as always), with an honest score and what would make it stronger:\n${b.text || ''}`, origin: 'dev' }),
  'POST /api/pitches/verdict': (_, b) => {
    const p = getState().pitches.find(x => x.id === b.id);
    if (!p) return null;
    if (b.verdict === 'approve') {
      const g = createGame({ name: b.name || p.title, pitch: `${p.hook || ''}\nFollows: ${p.basedOn || ''}. Ours: ${p.different || ''}`, look: p.look || 'Stud' });
      update(s => { const x = s.pitches.find(y => y.id === p.id); x.status = 'approved'; x.gameId = g.id; x.decidedAt = now(); });
      queueTask({ agent: 'designer', gameId: g.id, title: 'Write the design doc', origin: 'dev', brief: `Write design.md from this approved pitch.${b.note ? `\nThe dev's note: ${b.note}` : ''}\n\n${JSON.stringify(p, null, 2)}` });
      return { gameId: g.id };
    }
    if (b.verdict === 'changes') {
      update(s => { const x = s.pitches.find(y => y.id === p.id); x.status = 'changes'; x.note = b.note; x.decidedAt = now(); });
      return queueTask({ agent: 'scout', title: `Rework pitch: ${p.title}`, origin: 'dev', brief: `The dev wants changes to this pitch: ${b.note || ''}\nReturn the improved version in "pitches".\n\n${JSON.stringify(p, null, 2)}` });
    }
    return update(s => { const x = s.pitches.find(y => y.id === p.id); x.status = 'declined'; x.note = b.note || ''; x.decidedAt = now(); return { ok: true }; });
  },

  // ---- live numbers ----
  'GET /api/live': (q) => {
    const g = getState().games.find(x => x.id === q.get('game'));
    if (!g) return null;
    return { snapshots: readSnapshots(g.id, 400), attention: attention(g), targets: TARGETS, manual: g.manual || {}, fixes: g.fixes || [] };
  },
  'GET /api/live/summary': () => {
    const out = {};
    for (const g of getState().games) {
      const snaps = readSnapshots(g.id, 60);
      out[g.id] = { last: snaps[snaps.length - 1] || null, attention: attention(g), spark: snaps.slice(-48).map(x => x.playing) };
    }
    return out;
  },
  'POST /api/live/refresh': (_, b) => refresh(b.gameId || null),
  'POST /api/live/link': async (_, b) => {
    const m = String(b.link || '').match(/games\/(\d+)/) || String(b.link || '').match(/^(\d+)$/);
    if (!m) return { ok: false, error: 'Paste the game link from roblox.com (it has /games/<number>/ in it).' };
    const universeId = await universeFromPlace(m[1]);
    if (!universeId) return { ok: false, error: 'Roblox could not find that game.' };
    update(s => { const g = s.games.find(x => x.id === b.gameId); if (g) { g.placeId = m[1]; g.universeId = universeId; setTimeout(() => refreshClaudeMd(g), 0); } });
    await refresh(b.gameId);
    return { ok: true, universeId };
  },
  'POST /api/live/manual': (_, b) => update(s => { const g = s.games.find(x => x.id === b.gameId); if (g) g.manual = { ...(g.manual || {}), ...b.values, at: now() }; return { ok: true }; }),
  'POST /api/live/fix': (_, b) => update(s => {
    const g = s.games.find(x => x.id === b.gameId); if (!g || !b.text) return null;
    (g.fixes ||= []).push({ id: Math.random().toString(36).slice(2, 9), text: b.text, why: b.why || '', at: now(), checkAt: new Date(Date.now() + 72 * 3600e3).toISOString(), result: '' });
    return { ok: true };
  }),
  'POST /api/live/fix-result': (_, b) => update(s => {
    const g = s.games.find(x => x.id === b.gameId); const f = g?.fixes?.find(x => x.id === b.id);
    if (f) { f.result = b.result; f.resultAt = now(); }
    return { ok: true };
  }),

  // ---- help checklist ----
  'GET /api/help': async () => {
    const s = getState();
    const st = await listStudios();
    const hasRefs = s.games.some(g => { try { return fs.readdirSync(path.join(gameDir(g), 'references')).length > 0; } catch { return false; } });
    const rules = Object.values(readRules()).some(t => t.trim());
    return [
      { id: 'studio', title: 'Install Roblox Studio', done: fs.existsSync('/Applications/RobloxStudio.app'), how: 'Download it from create.roblox.com, open it once and sign in.' },
      { id: 'mcp', title: 'Connect your agents to Studio', done: st.studios.length > 0, how: 'In Studio, open a place, then Assistant (✨ top right) > … > Manage MCP Servers > turn on "Enable Studio as MCP server". Keep a place open.' },
      { id: 'game', title: 'Start your first game', done: s.games.length > 0, how: 'Pitches > Find my next game, or + New game.' },
      { id: 'lead', title: 'Talk to the Lead', done: readChat('lead').length > 0, how: 'Say what you want in plain words. The Lead hands it to the right agent.' },
      { id: 'link', title: 'Link each game to its Studio window', done: s.games.some(g => g.placeName && g.placeName !== g.name) || s.games.some(g => st.studios.some(x => x.name === g.placeName)), how: 'Game page > Find open Studio windows > Use "…". One Studio window per game.' },
      { id: 'refs', title: 'Add references', done: hasRefs, how: 'Game page > References: 10-30 screenshots and a 3-10 minute video of the hit you follow. Agents can\'t play other games: what you show is what they see.' },
      { id: 'review', title: 'Approve or send back work in Review', done: s.reviews.some(r => r.status !== 'waiting'), how: 'Your verdicts teach the agents your taste.' },
      { id: 'rules', title: 'Set a rule for your agents', done: rules, how: 'Tell the Lead how you like things done and end with "make sure the agents know".' },
      { id: 'live', title: 'Link a published game for live numbers', done: s.games.some(g => g.universeId), how: 'After you publish from Studio: game page > Live numbers > paste the roblox.com link.' },
    ];
  },
  'GET /api/setup': () => setup(),
  'GET /api/studios': (q) => listStudios({ fresh: q.get('fresh') === '1' }),
  'GET /api/rules': () => readRules(),
  'POST /api/rules': (_, b) => { writeRules(b.agent, b.text || ''); return { ok: true }; },
  'POST /api/rules/add': (_, b) => { addRule(b.agent || 'all', b.text || ''); return { ok: true }; },

  'POST /api/games': (_, b) => createGame({ name: b.name || 'New game', pitch: b.pitch || '', look: b.look || 'Stud', placeName: b.placeName || '', plan: b.plan || '', twoPlaces: !!b.twoPlaces }),
  'GET /api/plans': () => listPlans(),
  'POST /api/games/build': (_, b) => startBuilding(b),
  'POST /api/games/update': (_, b) => update(s => {
    const g = s.games.find(x => x.id === b.id);
    if (!g) return null;
    for (const k of ['name', 'pitch', 'look', 'placeName', 'lobbyPlaceName', 'placeId', 'universeId', 'stage', 'keepImproving', 'finished', 'budget']) {
      if (k in b) g[k] = b[k];
    }
    setTimeout(() => refreshClaudeMd(g), 0);
    return g;
  }),
  'POST /api/games/remove': (_, b) => update(s => {
    s.games = s.games.filter(g => g.id !== b.id);
    for (const t of s.tasks) if (t.gameId === b.id && t.status === 'queued') t.status = 'dropped';
    return { ok: true }; // folder is kept on disk on purpose
  }),
  'GET /api/games/doc': (q) => {
    const g = getState().games.find(x => x.id === q.get('id'));
    if (!g) return null;
    const read = f => { const p = path.join(gameDir(g), f); return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : ''; };
    const refs = fs.existsSync(path.join(gameDir(g), 'references')) ? fs.readdirSync(path.join(gameDir(g), 'references')).filter(f => !f.startsWith('.')) : [];
    return { design: read('design.md'), notes: read('NOTES.md'), brief: read('CLAUDE.md'), references: refs, folder: gameDir(g), lobbyName: lobbyName(g), milestones: milestones(g), hasDesign: hasDesign(g) };
  },
  'POST /api/games/reference': (_, b) => {
    const g = getState().games.find(x => x.id === b.id);
    if (!g || !b.name || !b.data) return { ok: false };
    const name = path.basename(b.name).replace(/[^\w.\- ]/g, '_');
    fs.writeFileSync(path.join(gameDir(g), 'references', name), Buffer.from(b.data, 'base64'));
    feed({ agent: 'lead', gameId: g.id, text: `You added a reference: ${name}` });
    return { ok: true };
  },

  'POST /api/tasks': (_, b) => queueTask({ agent: b.agent || 'lead', gameId: b.gameId || null, title: b.title || 'Job', brief: b.brief || '', origin: 'dev' }),
  'POST /api/tasks/stop': (_, b) => { stopTask(b.id); return { ok: true }; },
  'POST /api/tasks/ok': (_, b) => update(s => { const t = s.tasks.find(x => x.id === b.id); if (t?.status !== 'back') return { ok: false }; t.status = 'done'; return { ok: true }; }),
  'POST /api/tasks/drop': (_, b) => update(s => { const t = s.tasks.find(x => x.id === b.id); if (t && t.status !== 'working') t.status = 'dropped'; return { ok: true }; }),
  'POST /api/tasks/back': (_, b) => { sendBack(b.id, b.note || 'Please carry on.'); return { ok: true }; },
  'POST /api/tasks/answer': (_, b) => { answerQuestion(b.id, b.answer || ''); return { ok: true }; },
  'POST /api/tasks/clear': () => update(s => { s.tasks = s.tasks.filter(t => !['done', 'dropped'].includes(t.status)); return { ok: true }; }),

  'POST /api/reviews/verdict': (_, b) => {
    const r = update(s => {
      const r = s.reviews.find(x => x.id === b.id);
      if (!r) return null;
      r.status = b.verdict; r.note = b.note || ''; r.decidedAt = now();
      return { ...r };
    });
    if (r && (b.verdict === 'changes' || b.verdict === 'rejected')) {
      queueTask({
        agent: r.agent, gameId: r.gameId, origin: 'agent',
        title: `${b.verdict === 'rejected' ? 'Redo' : 'Change'}: ${r.title}`,
        brief: `The dev ${b.verdict === 'rejected' ? 'rejected' : 'asked for changes on'} ${r.file}.\nTheir note: ${b.note || '(none)'}\nFix it, then put the new version in review/.`,
      });
    }
    if (r) feed({ agent: r.agent, gameId: r.gameId, text: `You ${b.verdict === 'approved' ? 'approved' : b.verdict === 'rejected' ? 'rejected' : 'asked for changes on'}: ${r.title}` });
    return { ok: true };
  },
  'POST /api/reviews/approve-all': (_, b) => update(s => {
    for (const r of s.reviews) if (r.status === 'waiting' && (!b.gameId || r.gameId === b.gameId)) { r.status = 'approved'; r.decidedAt = now(); }
    return { ok: true };
  }),

  'POST /api/todos/done': (_, b) => update(s => { const t = s.todos.find(x => x.id === b.id); if (t) t.done = true; return { ok: true }; }),
  'POST /api/settings': (_, b) => {
    if ('provider' in b && !Object.hasOwn(providerOrders, b.provider)) return { error: 'Unknown provider' };
    const r = update(s => { Object.assign(s.settings, b); return s.settings; });
    tick();
    return r;
  },
};

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  try {
    if (url.pathname === '/api/events') {
      res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-cache', connection: 'keep-alive' });
      res.write('event: hello\ndata: {}\n\n');
      clients.add(res);
      req.on('close', () => clients.delete(res));
      return;
    }
    const key = `${req.method} ${url.pathname}`;
    if (routes[key]) {
      const b = req.method === 'POST' ? await body(req) : {};
      return send(res, 200, (await routes[key](url.searchParams, b)) ?? null);
    }
    // game files (review pictures, references): /files/<gameId>/<rel path>
    if (url.pathname.startsWith('/files/')) {
      const [, , gid, ...rest] = url.pathname.split('/');
      const g = getState().games.find(x => x.id === gid);
      const p = g && safeJoin(gameDir(g), decodeURIComponent(rest.join('/')));
      if (!p || !fs.existsSync(p)) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'content-type': MIME[path.extname(p).toLowerCase()] || 'application/octet-stream' });
      return fs.createReadStream(p).pipe(res);
    }
    const p = safeJoin(PUBLIC, url.pathname === '/' ? 'index.html' : url.pathname.slice(1)) || path.join(PUBLIC, 'index.html');
    const file = fs.existsSync(p) && fs.statSync(p).isFile() ? p : path.join(PUBLIC, 'index.html');
    res.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'text/plain' });
    fs.createReadStream(file).pipe(res);
  } catch (e) {
    console.error(e);
    send(res, 500, { error: e.message });
  }
});

recover();

setInterval(autopilot, 120_000);
startLiveLoop();
server.listen(PORT, '127.0.0.1', () => {
  console.log(`Roblox Game Factory running: http://localhost:${PORT}`);
  console.log(`Studio folder: ${STUDIO}`);
  setInterval(refreshUsage, 120_000);
  refreshUsage().then(() => {
    tick();
    setInterval(tick, 3000);
  });
});
