// Roblox Game Factory: local dashboard server. Run: node app/server.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import {
  ROOT, STUDIO, getState, update, onChange, readFeed, readChat, clearChat, feed, now,
} from './lib/store.mjs';
import { listStudios } from './lib/studio.mjs';
import { createGame, gameDir, refreshClaudeMd, STAGES } from './lib/games.mjs';
import {
  AGENTS, queueTask, stopTask, sendBack, answerQuestion, chatWithLead, tick, recover, autopilot,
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
  let claudeOk = true;
  try { execFileSync('which', [process.env.CLAUDE_BIN || 'claude']); } catch { claudeOk = false; }
  checks.push({ name: 'Claude Code installed', ok: claudeOk, fix: 'Install Claude Code and sign in.' });
  checks.push({ name: 'Roblox Studio installed', ok: fs.existsSync('/Applications/RobloxStudio.app'), fix: 'Download Roblox Studio from create.roblox.com and open it once.' });
  checks.push({ name: 'Studio AI connection (MCP) found', ok: fs.existsSync(STUDIO_MCP_BIN), fix: 'In Studio: Assistant > … > Manage MCP Servers > turn on "Enable Studio as MCP server".' });
  return checks;
}

function safeJoin(base, rel) {
  const p = path.resolve(base, rel);
  return p.startsWith(path.resolve(base) + path.sep) ? p : null;
}

const routes = {
  'GET /api/state': () => {
    const s = getState();
    return { ...s, agents: AGENTS, stages: STAGES, leadBusy: isLeadBusy(), studio: STUDIO };
  },
  'GET /api/feed': (q) => readFeed(Number(q.get('limit') || 80), q.get('game') || null),
  'GET /api/chat': (q) => readChat(q.get('agent') || 'lead'),
  'POST /api/chat': (_, b) => { if (b.text?.trim()) chatWithLead(b.text.trim(), b.gameId || null); return { ok: true }; },
  'POST /api/chat/clear': () => { clearChat('lead'); return { ok: true }; },
  'GET /api/setup': () => setup(),
  'GET /api/studios': () => listStudios(),
  'GET /api/rules': () => readRules(),
  'POST /api/rules': (_, b) => { writeRules(b.agent, b.text || ''); return { ok: true }; },
  'POST /api/rules/add': (_, b) => { addRule(b.agent || 'all', b.text || ''); return { ok: true }; },

  'POST /api/games': (_, b) => createGame({ name: b.name || 'New game', pitch: b.pitch || '', look: b.look || 'Stud', placeName: b.placeName || '' }),
  'POST /api/games/update': (_, b) => update(s => {
    const g = s.games.find(x => x.id === b.id);
    if (!g) return null;
    for (const k of ['name', 'pitch', 'look', 'placeName', 'placeId', 'universeId', 'stage', 'keepImproving', 'finished', 'budget']) {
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
    return { design: read('design.md'), notes: read('NOTES.md'), brief: read('CLAUDE.md'), references: refs, folder: gameDir(g) };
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
  'POST /api/tasks/ok': (_, b) => update(s => { const t = s.tasks.find(x => x.id === b.id); if (t) t.status = 'done'; return { ok: true }; }),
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
setInterval(tick, 3000);
setInterval(autopilot, 120_000);
server.listen(PORT, '127.0.0.1', () => {
  console.log(`Roblox Game Factory running: http://localhost:${PORT}`);
  console.log(`Studio folder: ${STUDIO}`);
  tick();
});
