// File-based store. Everything lives in the studio folder so it survives restarts.
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

export const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..');
export const STUDIO = process.env.FACTORY_STUDIO || path.join(ROOT, 'studio');
export const GAMES_DIR = path.join(STUDIO, 'games');
const STATE_FILE = path.join(STUDIO, 'state.json');
const FEED_FILE = path.join(STUDIO, 'feed.jsonl');
const CHAT_DIR = path.join(STUDIO, 'chat');
export const LOG_DIR = path.join(STUDIO, 'logs');

for (const d of [STUDIO, GAMES_DIR, CHAT_DIR, LOG_DIR]) fs.mkdirSync(d, { recursive: true });

const EMPTY = {
  games: [],
  tasks: [],
  reviews: [],
  todos: [],
  questions: [],
  pitches: [],
  settings: { provider: 'claude', maxAgents: 2, paused: false, model: '', autoQuietMinutes: 15 },
};

let state = load();
const listeners = new Set();

function load() {
  try {
    const s = JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
    return { ...structuredClone(EMPTY), ...s, settings: { ...EMPTY.settings, ...(s.settings || {}) } };
  } catch {
    return structuredClone(EMPTY);
  }
}

let saveTimer = null;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    const tmp = STATE_FILE + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(state, null, 2));
    fs.renameSync(tmp, STATE_FILE);
  }, 50);
}

export function onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }
function emit(kind, data) { for (const fn of listeners) fn(kind, data); }

export const id = () => randomUUID().slice(0, 8);
export const now = () => new Date().toISOString();

export function getState() { return state; }

/** Mutate state inside fn, then persist and tell the UI. */
export function update(fn) {
  const out = fn(state);
  save();
  emit('state');
  return out;
}

// ---- feed (what's happening) ----
export function feed(entry) {
  const e = { at: now(), ...entry };
  fs.appendFileSync(FEED_FILE, JSON.stringify(e) + '\n');
  emit('feed', e);
  return e;
}

export function readFeed(limit = 80, gameId = null) {
  if (!fs.existsSync(FEED_FILE)) return [];
  const lines = fs.readFileSync(FEED_FILE, 'utf8').trim().split('\n').filter(Boolean);
  const out = [];
  for (let i = lines.length - 1; i >= 0 && out.length < limit; i--) {
    try {
      const e = JSON.parse(lines[i]);
      if (!gameId || e.gameId === gameId) out.push(e);
    } catch { /* skip bad line */ }
  }
  return out;
}

// ---- chats (one per agent, optionally per game) ----
function chatFile(agent) { return path.join(CHAT_DIR, `${agent}.jsonl`); }

export function addChat(agent, msg) {
  const m = { id: id(), at: now(), ...msg };
  fs.appendFileSync(chatFile(agent), JSON.stringify(m) + '\n');
  emit('chat', { agent, msg: m });
  return m;
}

export function readChat(agent, limit = 200) {
  const f = chatFile(agent);
  if (!fs.existsSync(f)) return [];
  return fs.readFileSync(f, 'utf8').trim().split('\n').filter(Boolean).slice(-limit)
    .map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
}

export function clearChat(agent) {
  const f = chatFile(agent);
  if (fs.existsSync(f)) fs.renameSync(f, f.replace(/\.jsonl$/, `.${Date.now()}.jsonl`));
  update(s => {
    const keep = {};
    for (const [k, v] of Object.entries(s.chatSessions || {})) if (!k.startsWith(`${agent}:`) && k !== agent) keep[k] = v;
    s.chatSessions = keep;
  });
}
