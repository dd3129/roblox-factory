// Runs headless Claude Code and Codex jobs.
// Rules: at most settings.maxAgents at once. Each game has two lines:
// - the main line (builder, tester): one job at a time, because they share one Studio window and src/.
//   It stops when a job fails twice or asks the dev a question.
// - the side line (lead, scout, designer, liveops): one job at a time, without Studio, beside the main line.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import {
  ROOT, STUDIO, LOG_DIR, getState, update, feed, id, now, addChat, readChat,
} from './store.mjs';
import { createGame, gameDir, STAGES, TOOLS_BIN, lobbyName } from './games.mjs';

const AGENTS_DIR = path.join(ROOT, 'app', 'agents');
export const AGENTS = JSON.parse(fs.readFileSync(path.join(AGENTS_DIR, 'agents.json'), 'utf8'));
const agentById = Object.fromEntries(AGENTS.map(a => [a.id, a]));
const PROTOCOL = fs.readFileSync(path.join(AGENTS_DIR, '_protocol.md'), 'utf8')
  .replace('{{PLAYBOOK}}', path.join(AGENTS_DIR, 'playbook.md'));
const RULES_DIR = path.join(STUDIO, 'rules');
fs.mkdirSync(RULES_DIR, { recursive: true });

import { STUDIO_MCP_BIN } from './studio.mjs';
export { STUDIO_MCP_BIN };
const MCP_CONFIG = path.join(STUDIO, 'mcp.json');

import { runCodex, historicalUsage } from './codex.mjs';

const engines = { claude: runClaude, codex: runCodex };
const names = { claude: 'Claude', codex: 'Codex' };

export const providerOrders = {
  claude: ['claude'], codex: ['codex'],
  auto: ['claude', 'codex'], 'codex-first': ['codex', 'claude'],
};

export function nextProvider(s, time = Date.now()) {
  const order = providerOrders[s.settings.provider] || providerOrders.auto;
  return order.find(p => !(Date.parse(p === 'claude' ? s.limitUntil : s.codexLimitUntil) > time)) || null;
}

function recordLimit(provider, until) {
  update(s => { s[provider === 'claude' ? 'limitUntil' : 'codexLimitUntil'] = until; });
  feed({ agent: 'lead', text: `${names[provider]} limit reached. Retry after ${new Date(until).toLocaleString()}.` });
}

const running = new Map(); // taskId -> child process

const SIDE_AGENTS = new Set(['lead', 'scout', 'designer', 'liveops']);
const RETRY_MS = Number(process.env.FACTORY_RETRY_MS || 5 * 60_000); // wait before the one automatic retry
const lineOf = t => `${t.gameId}:${SIDE_AGENTS.has(t.agent) ? 'side' : 'main'}`;
const stopsLine = t => t.gameId && !SIDE_AGENTS.has(t.agent) && ['question', 'failed'].includes(t.status);

// ---------- helpers ----------
function studioMcpAvailable() { return fs.existsSync(STUDIO_MCP_BIN); }

function writeMcpConfig() {
  const servers = studioMcpAvailable() ? { Roblox_Studio: { command: STUDIO_MCP_BIN } } : {};
  fs.writeFileSync(MCP_CONFIG, JSON.stringify({ mcpServers: servers }, null, 2));
}

function rulesFor(agent) {
  const out = [];
  for (const f of ['all.md', `${agent}.md`]) {
    const p = path.join(RULES_DIR, f);
    if (fs.existsSync(p)) out.push(fs.readFileSync(p, 'utf8'));
  }
  return out.length ? `\n\n# Rules the dev set (always follow)\n${out.join('\n')}` : '';
}

export function addRule(agent, text) {
  const target = agentById[agent] ? agent : 'all';
  fs.appendFileSync(path.join(RULES_DIR, `${target}.md`), `- ${text.trim()} (${now().slice(0, 10)})\n`);
  feed({ agent: 'lead', text: `New rule for ${target === 'all' ? 'every agent' : agentById[target].name}: ${text}` });
}

export function readRules() {
  const out = {};
  for (const a of ['all', ...AGENTS.map(x => x.id)]) {
    const p = path.join(RULES_DIR, `${a}.md`);
    out[a] = fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';
  }
  return out;
}

export function writeRules(agent, text) {
  fs.writeFileSync(path.join(RULES_DIR, `${agent}.md`), text);
}

// Game folders are separate repositories. Automatic discovery can stop there.
const factoryMemory = path.join(os.homedir(), '.claude', 'projects', ROOT.replace(/[/.]/g, '-'), 'memory');
const projectSkills = path.join(ROOT, '.claude', 'skills');

function systemPrompt(agentId) {
  const a = agentById[agentId];
  const skills = fs.existsSync(projectSkills) ? fs.readdirSync(projectSkills).sort()
    .map(name => path.join(projectSkills, name, 'SKILL.md')).filter(file => fs.existsSync(file)) : [];
  const index = path.join(factoryMemory, 'MEMORY.md');
  const shared = [
    skills.length && 'Use the relevant project skill by reading its file directly if unavailable by name.\n' + skills.join('\n'),
    fs.existsSync(index) && `Shared factory memory index: ${index}. Read relevant entries before working.`,
    'For a game job, check the relevant design.md sections and existing code before deciding. Preserve approved design choices. Record new decisions and unfinished checks in NOTES.md.',
  ].filter(Boolean).join('\n');
  return `${PROTOCOL}\n\n# Shared factory instructions\n${shared}\n\n# Your role: ${a.name}\n${a.prompt}${rulesFor(agentId)}`;
}

function studioSummary() {
  const s = getState();
  const games = s.games.map(g => {
    const open = s.tasks.filter(t => t.gameId === g.id && ['queued', 'working', 'question'].includes(t.status));
    return `- ${g.name} [id ${g.id}] stage=${g.stage}${g.finished ? ' (finished)' : ''}, place="${g.placeName}", open jobs: ${open.map(t => `${t.agent}: ${t.title} (${t.status})`).join('; ') || 'none'}`;
  }).join('\n') || '- no games yet';
  return `Studio right now:\n${games}`;
}

function gameContext(g) {
  // Give each worker the same current brief and recent decisions, even on a fresh thread.
  return g ? ['CLAUDE.md', 'NOTES.md'].map(file => {
    const p = path.join(gameDir(g), file);
    if (!fs.existsSync(p)) return '';
    const body = fs.readFileSync(p, 'utf8');
    return `\n\n${file} (read the full file if truncated)\n${file === 'NOTES.md' ? body.slice(-8000) : body.slice(0, 8000)}`;
  }).join('') : '';
}

function taskPrompt(task) {
  const s = getState();
  const g = s.games.find(x => x.id === task.gameId);
  const where = g
    ? `Game: ${g.name} (id ${g.id}), stage ${g.stage}. Studio place to use: "${g.placeName}"${g.placeId ? ` (place id ${g.placeId})` : ''}.${lobbyName(g) ? ` Lobby place, only for lobby or teleport jobs: "${lobbyName(g)}".` : ''} Game folder: ${gameDir(g)}`
    : `Studio-wide job. Studio folder: ${STUDIO}`;
  const past = SIDE_AGENTS.has(task.agent) ? `\nPast research (read only, check it before researching anything again): ${path.join(ROOT, 'reports')} and ${path.join(ROOT, 'research_notes')}` : '';
  const mcp = studioMcpAvailable() ? '' : '\nNote: Roblox Studio is not installed on this computer yet, so Studio tools are unavailable. Do file work only and add a todo if Studio is needed.';
  const others = s.tasks.filter(t => g && t.gameId === g.id && t.id !== task.id && ['queued', 'working', 'question', 'failed'].includes(t.status));
  const line = others.length ? `\n\nJobs already in line for this game (do not hand these out again):\n${others.map(t => `- ${t.agent}: ${t.title}`).join('\n')}` : '';
  const side = g && SIDE_AGENTS.has(task.agent) ? '\nThis job has no Studio access and may run while the Builder works: do not change files in src/.' : '';
  const context = gameContext(g);
  const checks = [];
  if (g && !SIDE_AGENTS.has(task.agent)) {
    const exists = file => fs.existsSync(path.join(gameDir(g), file));
    if (exists('tests/lune/run.luau')) checks.push('For local regression checks run lune run tests/lune/run once per change. Keep the summary and any failures.');
    if (exists('tests/studio/FourPlayerRide.luau') && /four.player|4 players|74 mph|M0\.6/i.test(task.title + ' ' + task.brief)) {
      checks.push('For the four-player 74 MPH ride use tests/studio/FourPlayerRide.luau on the Studio test server. Wait once as instructed, then read all four client logs and the server result. Still verify falls, jitter and driver response independently.');
    }
  }
  return `${where}${past}${mcp}${side}${line}${context}\n${checks.join('\n')}\n\n# Task: ${task.title}\n${task.brief || ''}${task.lead ? `\n\nLead's note: ${task.lead}` : ''}`;
}

/** Pull the ```factory {...}``` block out of an agent reply. */
export function parseFactory(text = '') {
  const m = text.match(/```factory\s*([\s\S]*?)```/);
  if (!m) return { clean: text.trim(), data: null };
  let data = null;
  try { data = JSON.parse(m[1]); } catch { data = null; }
  return { clean: text.replace(m[0], '').trim(), data };
}

function friendlyTool(name, input = {}) {
  const n = name.replace(/^mcp__Roblox_Studio__/, '');
  const map = {
    Read: () => `Reading ${path.basename(input.file_path || '')}`,
    Write: () => `Writing ${path.basename(input.file_path || '')}`,
    Edit: () => `Editing ${path.basename(input.file_path || '')}`,
    Bash: () => `Running a command`,
    WebSearch: () => `Searching the web: ${input.query || ''}`,
    WebFetch: () => `Reading a web page`,
    Agent: () => `Starting a helper: ${input.description || ''}`,
    Skill: () => `Using the skill ${input.skill || ''}`,
    start_stop_play: () => 'Starting or stopping a playtest',
    screen_capture: () => 'Taking a screenshot in Studio',
    get_console_output: () => 'Reading Studio output',
    multi_edit: () => 'Writing a script in Studio',
    execute_luau: () => 'Running Luau in Studio',
    list_roblox_studios: () => 'Finding the right Studio window',
    save_place: () => 'Saving the place',
    insert_asset: () => 'Inserting a model',
    search_asset: () => 'Searching the Creator Store',
  };
  return (map[n] || (() => n.replace(/_/g, ' ')))();
}

// ---------- applying an agent's factory block ----------
function applyFactory(data, { agent, gameId, taskId }) {
  if (!data) return;
  const s = getState();
  let game = s.games.find(g => g.id === gameId);

  if (data.newGame?.name) {
    game = createGame({ name: data.newGame.name, pitch: data.newGame.pitch || '', look: data.newGame.look || 'Stud' });
    gameId = game.id;
  }
  if (data.rule?.text) addRule(data.rule.agent || 'all', data.rule.text);

  update(st => {
    const g = st.games.find(x => x.id === gameId);
    for (const r of data.review || []) {
      if (!g || !r.file) continue;
      const abs = path.join(gameDir(g), r.file);
      if (!fs.existsSync(abs)) continue;
      st.reviews.push({ id: id(), gameId, taskId, agent, title: r.title || path.basename(r.file), file: r.file, status: 'waiting', at: now() });
    }
    for (const p of data.pitches || []) {
      if (!p?.title) continue;
      (st.pitches ||= []).push({ id: id(), ...p, status: 'waiting', at: now(), fromTask: taskId });
    }
    for (const t of data.todo || []) st.todos.push({ id: id(), gameId, agent, text: String(t), done: false, at: now() });
    if (data.stage && g && STAGES.includes(data.stage)) g.stage = data.stage;
  });

  for (const t of data.tasks || []) {
    if (!agentById[t.agent]) continue;
    const forGame = t.gameId || gameId || null;
    const title = t.title || 'Job';
    const twin = findRepeat({ agent: t.agent, gameId: forGame, title, parentId: taskId });
    if (twin) {
      feed({ agent, gameId: forGame, taskId: twin.id, text: `Skipped a repeat job: "${title}" (already in line as "${twin.title}")` });
      continue;
    }
    // a follow-up from the main line (such as a fix after a failed test) runs before the jobs that build on it
    const next = !!taskId && !SIDE_AGENTS.has(agent);
    queueTask({ agent: t.agent, gameId: forGame, title, brief: t.brief || '', origin: 'agent', parentId: taskId, next, start: false });
  }
  tick(); // only now, so the first job can see the whole line
  return gameId;
}

// ---------- tasks ----------
/** An unfinished job for the same agent and game with the same title, or the same plan number ("M0.3: ..."). */
function findRepeat({ agent, gameId, title, parentId }) {
  const words = x => x.toLowerCase().replace(/[^a-z0-9.]+/g, ' ').trim();
  const step = x => /^\s*(M\d+\.\d+[a-z]?)\b/i.exec(x)?.[1].toLowerCase();
  return getState().tasks.find(t => t.id !== parentId && t.agent === agent && t.gameId === gameId
    && ['queued', 'working', 'question', 'failed'].includes(t.status)
    && (words(t.title) === words(title) || (step(title) && step(t.title) === step(title))));
}

/** next: put it in front of the waiting jobs of its game, after earlier follow-ups from the same parent. */
export function queueTask({ agent, gameId = null, title, brief = '', origin = 'dev', parentId = null, next = false, start = true }) {
  const task = update(s => {
    const t = { id: id(), agent, gameId, title, brief, origin, parentId, status: 'queued', createdAt: now(), notes: [] };
    const at = next && gameId ? s.tasks.findIndex(x => x.gameId === gameId && x.status === 'queued' && x.parentId !== parentId) : -1;
    if (at >= 0) s.tasks.splice(at, 0, t); else s.tasks.push(t);
    return t;
  });
  const g = getState().games.find(x => x.id === gameId);
  feed({ agent, gameId, taskId: task.id, text: `Queued: ${title}${g ? '' : ''}` });
  if (start) tick();
  return task;
}

function setTask(taskId, patch) {
  return update(s => { const t = s.tasks.find(x => x.id === taskId); if (t) Object.assign(t, patch); return t; });
}

export function stopTask(taskId) {
  const p = running.get(taskId);
  if (p) { p.__stopped = true; p.kill('SIGTERM'); }
  else setTask(taskId, { status: 'dropped', endedAt: now() });
}

/** Dev sends a finished/stopped task back with a note: same agent, same session. */
export function sendBack(taskId, note) {
  update(s => {
    const t = s.tasks.find(x => x.id === taskId);
    if (!t) return;
    t.status = 'queued';
    t.summary = null;
    t.evidence = null;
    t.retried = false;
    t.notBefore = null;
    // with a saved session the agent carries on; without one it starts over with the note
    if (t.sessionId) t.resumeWith = `The dev sent this back: ${note}`;
    else t.brief = `${t.brief || ''}\n\nThe dev's note: ${note}`;
    (t.notes ||= []).push({ at: now(), text: note });
  });
  tick();
}

export function answerQuestion(taskId, answer) {
  update(s => {
    const t = s.tasks.find(x => x.id === taskId);
    if (!t) return;
    t.status = 'queued';
    t.resumeWith = `The dev answered your question: ${answer}`;
    (t.notes ||= []).push({ at: now(), text: (t.question?.text || 'Question') + ' — ' + answer });
    t.question = null;
  });
  tick();
}

let ticking = false;
export function tick() {
  if (ticking) return;
  ticking = true;
  try {
    const s = getState();
    if (s.settings.paused) return;
    const provider = nextProvider(s);
    if (!provider) return;
    const working = s.tasks.filter(t => t.status === 'working');
    let free = Math.max(1, Number(s.settings.maxAgents) || 1) - working.length;
    const busyLines = new Set(working.filter(t => t.gameId).map(lineOf));
    const stopped = new Set(s.tasks.filter(stopsLine).map(lineOf));
    const busyAgentsNoGame = new Set(working.filter(t => !t.gameId).map(t => t.agent));
    for (const t of s.tasks.filter(x => x.status === 'queued')) {
      if (free <= 0) break;
      if (t.gameId && busyLines.has(lineOf(t))) continue;
      if (t.gameId && stopped.has(lineOf(t)) && t.origin !== 'dev') continue; // waits for the dev; the dev's own new jobs may run
      if (t.notBefore && Date.parse(t.notBefore) > Date.now()) { if (t.gameId) busyLines.add(lineOf(t)); continue; } // holds its place until the retry
      if (!t.gameId && busyAgentsNoGame.has(t.agent)) continue;
      if (t.gameId) busyLines.add(lineOf(t)); else busyAgentsNoGame.add(t.agent);
      free--;
      startTask(t, provider);
    }
  } finally { ticking = false; }
}

function startTask(task, provider) {
  const s = getState();
  const g = s.games.find(x => x.id === task.gameId);
  const cwd = g ? gameDir(g) : STUDIO;
  const agent = agentById[task.agent];
  const previous = task.provider || 'claude';
  const resumeId = previous === provider && task.resumeWith ? task.sessionId : null;
  const history = (task.notes || []).map(n => n.text);
  // Older saved tasks can carry the owner's reply only in resumeWith.
  if (task.resumeWith?.startsWith('The dev ') && !history.length) history.push(task.resumeWith);
  const handoff = task.startedAt ? `
Previous attempt by ${names[previous]}. Check NOTES.md, changed files and available Studio state before continuing. Verify completed work and avoid repeating it.
Last progress: ${task.progress || task.lastStep || 'unknown'}
${previous === provider ? task.resumeWith || '' : 'Starting a new session with the same assignment.'}` : '';
  const prompt = [taskPrompt(task), history.length && 'Owner feedback and answers:\n' + history.join('\n'), handoff,
    g && !SIDE_AGENTS.has(task.agent) && 'Report outcome (passed, failed or blocked) and evidence (a string with actual results) in the factory block. Missing checks hold the build.',
    'End with the factory block.'].filter(Boolean).join('\n\n');
  setTask(task.id, { provider, evidence: null, sessionId: resumeId || null, status: 'working', startedAt: now(), lastStep: 'Starting', resumeWith: null, notBefore: null });
  const captures = [];
  const attempt = id();
  feed({ agent: task.agent, gameId: task.gameId, taskId: task.id, text: `Started with ${names[provider]}: ${task.title}` });
  const child = engines[provider]({
    prompt, system: systemPrompt(task.agent), cwd, effort: agent.effort,
    previousStats: task.codexStats,
    allowStudioEdits: Boolean(g && task.agent === 'builder'),
    allowStudioScripts: Boolean(g && ['builder', 'tester'].includes(task.agent)),
    resumeId, logName: task.id, studio: !SIDE_AGENTS.has(task.agent), research: SIDE_AGENTS.has(task.agent),
    onSession: sid => setTask(task.id, { sessionId: sid }),
    onImage: src => {
      if (!g) return;
      const dir = path.join(gameDir(g), 'review', 'captures');
      fs.mkdirSync(dir, { recursive: true });
      const n = (captures.length + 1);
      const ext = (src.media_type || 'image/png').split('/')[1].replace('jpeg', 'jpg');
      const rel = `review/captures/${task.id}-${attempt}-${n}.${ext}`;
      fs.writeFileSync(path.join(gameDir(g), rel), Buffer.from(src.data, 'base64'));
      captures.push(rel);
    },
    onStep: (text, isTalk) => {
      setTask(task.id, { lastStep: text, ...(isTalk && !/hit your .*limit/i.test(text) ? { progress: text } : {}) });
      if (isTalk) feed({ agent: task.agent, gameId: task.gameId, taskId: task.id, text });
    },
    onDone: ({ text, cost, usage, error, stopped, limitUntil, denied = [], claudeTokens = 0 }) => {
      running.delete(task.id);
      if (claudeTokens) setTask(task.id, { claudeTokens: (getState().tasks.find(x => x.id === task.id)?.claudeTokens || 0) + claudeTokens });
      const { clean, data } = parseFactory(text);
      if (usage) setTask(task.id, usage);
      if (!error && !data?.summary) error = 'Missing factory report';
      const prevCost = getState().tasks.find(x => x.id === task.id)?.cost || 0;
      if (stopped) {
        setTask(task.id, { status: 'back', summary: 'You stopped it. Send back to carry on.', endedAt: now(), cost: prevCost + cost });
      } else if (error && limitUntil) {
        recordLimit(provider, limitUntil);
        setTask(task.id, { status: 'queued', cost: prevCost + cost, resumeWith: 'Interrupted by a usage limit. Continue the assignment.' });
      } else if (error && !task.retried) {
        const saved = getState().tasks.find(x => x.id === task.id)?.sessionId;
        setTask(task.id, {
          status: 'queued', retried: true, notBefore: new Date(Date.now() + RETRY_MS).toISOString(), cost: prevCost + cost,
          resumeWith: saved ? 'Your last run stopped with an error. Check what is already done, then carry on from there.' : null,
        });
        feed({ agent: task.agent, gameId: task.gameId, taskId: task.id, text: `Hit an error, trying once more soon: ${task.title}` });
      } else if (error) {
        setTask(task.id, { status: 'failed', summary: (clean || error).slice(0, 600), endedAt: now(), cost: prevCost + cost });
        feed({ agent: task.agent, gameId: task.gameId, taskId: task.id, text: `Failed twice: ${task.title}.${stopsLine({ ...task, status: 'failed' }) ? ' The build waits for you.' : ''}` });
      } else if (g && !SIDE_AGENTS.has(task.agent) && !data.question && (
        denied.length || data.outcome !== 'passed' || typeof data.evidence !== 'string' || !data.evidence.trim() ||
        /\b(not tested|untested|unverified|unsynced|blocked|paused|not verified|not synced)\b/i.test(data.summary)
      )) {
        const reason = denied.length ? 'Studio approval required for ' + denied.join(', ') :
          'Required work or verification is incomplete';
        const summary = `${reason}. ${data.summary}`;
        setTask(task.id, { status: 'failed', summary, evidence: data.evidence, endedAt: now(), cost: prevCost + cost, full: clean.slice(0, 8000) });
        feed({ agent: task.agent, gameId: task.gameId, taskId: task.id, text: `Build on hold. ${summary}` });
      } else {
        if (data) {
          if (data.question) {
            delete data.stage;
            delete data.tasks;
          }
          data.review = (data.review || []).map(r => {
            const m = /^capture:(\d+)$/.exec(r.file || '');
            return m ? { ...r, file: captures[Number(m[1]) - 1] } : r;
          }).filter(r => r.file);
          if (!data.review.length && captures.length) data.review.push({ file: captures[captures.length - 1], title: `${task.title} (latest screenshot)` });
        }
        try { applyFactory(data, { agent: task.agent, gameId: task.gameId, taskId: task.id }); } catch (e) { console.error(e); }
        const summary = data?.summary || clean.split('\n').slice(-3).join(' ').slice(0, 600);
        const status = data?.question ? 'question' : (task.origin === 'dev' ? 'back' : 'done');
        setTask(task.id, { status, summary, evidence: data.evidence, question: data?.question || null, endedAt: now(), cost: prevCost + cost, full: clean.slice(0, 8000) });
        feed({ agent: task.agent, gameId: task.gameId, taskId: task.id, text: data?.question ? `Needs your answer: ${data.question.text}` : `Done: ${summary}`, done: true });
      }
      tick();
    },
  });
  running.set(task.id, child);
}

// ---------- chats with any agent (answer right away, not queued) ----------
const chatBusy = {}; // agent -> step text while answering
export function chatStatus() { return chatBusy; }
export const isLeadBusy = () => 'lead' in chatBusy;

export function chatWith(agentId, text, gameId = null) {
  const a = agentById[agentId] || agentById.lead;
  addChat(a.id, { from: 'dev', text, gameId });
  if (a.id in chatBusy) { addChat(a.id, { from: 'system', text: `${a.name} is still answering. Your message is saved; send again when it replies.` }); return; }
  startChat(a, text, gameId);
}

function startChat(a, text, gameId) {
  const provider = nextProvider(getState());
  if (!provider) {
    addChat(a.id, { from: 'system', gameId, text: 'Usage limit reached. Please resend after the reset.' });
    return;
  }
  chatBusy[a.id] = names[provider] + ' is thinking';
  const s = getState();
  const g = s.games.find(x => x.id === gameId);
  const key = `${a.id}:${g ? g.id : 'studio'}${provider === 'codex' ? ':codex' : ''}`; // sessions belong to a folder, so one per agent per game
  const sid = s.chatSessions?.[key] || null;
  const handoff = a.id === 'lead'
    ? 'Then the factory block (use "tasks" with a "gameId" on each task to hand out work).'
    : 'This is a chat: answer questions directly. For real work, put a task in the factory block (to yourself or another agent) instead of doing a big change here.';
  const prompt = `${studioSummary()}\n${g ? `The dev is looking at the game "${g.name}" (id ${g.id}). Game folder: ${gameDir(g)}${gameContext(g)}\n` : ''}\nThe dev says:\n${text}\n\nReply in plain short words. ${handoff}`;
  update(st => { st.chatBusy = { ...chatBusy }; });
  const recent = readChat(a.id).slice(0, -1).filter(m => (m.gameId || null) === gameId && m.from !== 'system')
    .slice(-8).map(m => m.from + ': ' + String(m.text).slice(0, 1000)).join('\n');
  engines[provider]({
    studio: true, prompt: recent ? 'Recent chat for context only:\n' + recent + '\n' + prompt : prompt, system: systemPrompt(a.id), cwd: g ? gameDir(g) : STUDIO, effort: a.effort,
    research: SIDE_AGENTS.has(a.id), resumeId: sid, logName: `chat-${a.id}-${provider}-${Date.now()}`,
    onSession: newSid => update(st => { st.chatSessions = { ...(st.chatSessions || {}), [key]: newSid }; }),
    onStep: t => { chatBusy[a.id] = t; update(st => { st.chatBusy = { ...chatBusy }; }); },
    onDone: ({ text: reply, error, limitUntil }) => {
      delete chatBusy[a.id];
      update(st => { st.chatBusy = { ...chatBusy }; });
      if (limitUntil) {
        recordLimit(provider, limitUntil);
        if (nextProvider(getState())) return startChat(a, text, gameId);
      }
      const { clean, data } = parseFactory(reply);
      if (error) { addChat(a.id, { from: 'system', text: `${a.name} failed: ${error}` }); return; }
      let newGameId = gameId;
      try { newGameId = applyFactory(data, { agent: a.id, gameId, taskId: null }) || gameId; } catch (e) { console.error(e); }
      const handed = (data?.tasks || []).map(t => `${agentById[t.agent]?.name || t.agent}: ${t.title}`);
      addChat(a.id, { from: 'agent', text: clean || data?.summary || '(no reply)', handed, gameId: newGameId });
    },
  });
}
export const chatWithLead = (text, gameId) => chatWith('lead', text, gameId);

// ---------- spawning claude ----------
function runClaude({ prompt, system, cwd, effort, resumeId, logName, onSession, onStep, onDone, onImage, studio = true, research = false }) {
  writeMcpConfig();
  const s = getState();
  const args = [
    '-p', prompt,
    '--output-format', 'stream-json', '--verbose',
    '--append-system-prompt', system,
    '--permission-mode', 'acceptEdits',
    '--allowedTools', 'Read', 'Write', 'Edit', 'Glob', 'Grep', 'WebSearch', 'WebFetch', 'Skill', 'TodoWrite',
    'Bash(git:*)', 'Bash(ls:*)', 'Bash(sleep:*)', 'Bash(mkdir:*)', 'Bash(cp:*)', 'Bash(mv:*)', ...(studio ? ['mcp__Roblox_Studio'] : []),
    // Roblox build tools. `rojo upload` is left out on purpose: agents never publish.
    'Bash(rojo build:*)', 'Bash(rojo sourcemap:*)', 'Bash(wally install:*)', 'Bash(blink:*)', 'Bash(lune run:*)',
    'Bash(selene:*)', 'Bash(stylua:*)', 'Bash(rokit install:*)',
    '--strict-mcp-config', '--mcp-config', studio ? MCP_CONFIG : '{"mcpServers":{}}',
    // skip the owner's personal Claude setup (their plugins, skills, agents): about 7K tokens per step that agents never use
    '--setting-sources', 'project,local',
    '--add-dir', STUDIO, '--add-dir', path.join(ROOT, 'app', 'agents'), '--add-dir', path.join(ROOT, '.claude'),
    // planning agents: the repo's skills (app/skills links to .claude/skills) and past research
    ...(research ? ['app/skills', 'reports', 'research_notes', 'ideas'].map(d => path.join(ROOT, d)).filter(d => fs.existsSync(d)).flatMap(d => ['--add-dir', d]) : []),
  ];
  if (effort) args.push('--effort', effort);
  if (s.settings.model) args.push('--model', s.settings.model);
  if (resumeId) args.push('--resume', resumeId);

  const log = fs.createWriteStream(path.join(LOG_DIR, `${logName}.jsonl`), { flags: 'a' });
  const child = spawn(process.env.CLAUDE_BIN || 'claude', args, { cwd, env: { ...process.env, PATH: `${TOOLS_BIN}:${process.env.PATH}` }, stdio: ['ignore', 'pipe', 'pipe'] });
  let buf = '', resultText = '', lastText = '', cost = 0, error = null, stderr = '', limit = null, tokens = 0;

  child.stdout.on('data', chunk => {
    log.write(chunk);
    buf += chunk;
    let i;
    while ((i = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, i); buf = buf.slice(i + 1);
      if (!line.trim()) continue;
      let ev; try { ev = JSON.parse(line); } catch { continue; }
      if (ev.type === 'system' && ev.subtype === 'init' && ev.session_id) onSession?.(ev.session_id);
      if (ev.type === 'assistant') {
        for (const b of ev.message?.content || []) {
          if (b.type === 'text' && b.text.trim()) {
            lastText = b.text;
            const first = b.text.replace(/```[\s\S]*?```/g, '').trim().split('\n')[0].slice(0, 160);
            if (first) onStep?.(first, true);
          } else if (b.type === 'tool_use') {
            onStep?.(friendlyTool(b.name, b.input), false);
          }
        }
      }
      if (ev.type === 'user' && onImage) {
        for (const b of ev.message?.content || []) {
          if (b.type !== 'tool_result' || !Array.isArray(b.content)) continue;
          for (const c of b.content) if (c.type === 'image' && c.source?.data) onImage(c.source);
        }
      }
      if (ev.type === 'rate_limit_event') limit = ev.rate_limit_info;
      if (ev.type === 'result') {
        // with helper agents a run can end in several parts: keep the one that holds the report
        const part = ev.result || lastText;
        if (part.includes('```factory') || !resultText.includes('```factory')) resultText = part;
        cost = ev.total_cost_usd || 0;
        const u = ev.usage || {};
        tokens += (u.input_tokens || 0) + (u.cache_read_input_tokens || 0) + (u.cache_creation_input_tokens || 0) + (u.output_tokens || 0);
        if (ev.is_error) error = ev.result || ev.subtype || 'error';
        if (ev.session_id) onSession?.(ev.session_id);
      }
    }
  });
  child.stderr.on('data', d => { stderr += d; });
  child.on('error', e => { error = e.message; });
  child.on('close', code => {
    log.end();
    if (!resultText && !error && code !== 0) error = stderr.slice(-400) || `exited with code ${code}`;
    // used up: wait until the refresh plus a minute (30 minutes if Claude did not say when)
    const usedUp = error && (limit?.status === 'rejected' || /(usage|session|weekly|5-hour) limit|hit your limit/i.test(error));
    const resets = (limit?.resetsAt || 0) * 1000;
    const limitUntil = usedUp ? new Date(resets > Date.now() ? resets + 60_000 : Date.now() + 30 * 60_000).toISOString() : null;
    onDone({ text: resultText || lastText, cost, error, limitUntil, claudeTokens: tokens, stopped: !!child.__stopped });
  });
  return child;
}

// ---------- startup & autopilot ----------
export function recover() {
  update(s => {
    for (const t of s.tasks) {
      if (t.codexTokens && !t.codexStats) Object.assign(t, historicalUsage(t.id));
      if (t.status !== 'working') continue;
      t.status = 'queued';
      if (t.sessionId) t.resumeWith = 'The app restarted while you were working. Carry on from where you were.';
    }
    s.chatBusy = {};
  });
}

/** "Keep improving": when a game has been quiet, the Lead plans its next batch. */
export function autopilot() {
  const s = getState();
  if (s.settings.paused) return;
  const quietMs = (Number(s.settings.autoQuietMinutes) || 15) * 60_000;
  for (const g of s.games) {
    if (!g.keepImproving || g.finished || g.stage === 'idea') continue;
    const mine = s.tasks.filter(t => t.gameId === g.id);
    if (mine.some(t => ['queued', 'working', 'question', 'failed'].includes(t.status))) continue;
    const last = Math.max(0, ...mine.map(t => Date.parse(t.endedAt || t.createdAt) || 0));
    if (Date.now() - last < quietMs) continue;
    queueTask({
      agent: 'lead', gameId: g.id, origin: 'auto',
      title: `Plan the next batch for ${g.name}`,
      brief: 'Read design.md, NOTES.md and recent review verdicts. Pick the 1-3 most valuable next jobs for this stage and hand them out in "tasks". If the game is complete for its stage, say so and move "stage" on.',
    });
  }
}
