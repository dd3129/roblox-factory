// Live numbers from Roblox's public web APIs (no key needed), saved over time.
import fs from 'node:fs';
import path from 'node:path';
import { STUDIO, getState, update, feed, now } from './store.mjs';

const DIR = path.join(STUDIO, 'liveops');
fs.mkdirSync(DIR, { recursive: true });

// Targets used on the Live page (same idea as the benchmarks in the playbook).
export const TARGETS = {
  likeRatio: { label: 'Like ratio', target: 80, unit: '%', better: 'up' },
  d1: { label: 'Day-1 return', target: 12, unit: '%', better: 'up' },
  d7: { label: 'Day-7 return', target: 2, unit: '%', better: 'up' },
  session: { label: 'Avg session', target: 10, unit: 'min', better: 'up' },
  payers: { label: 'Paying players', target: 2, unit: '%', better: 'up' },
};

async function getJson(url) {
  const r = await fetch(url, { headers: { accept: 'application/json' } });
  if (!r.ok) throw new Error(`Roblox said ${r.status}`);
  return r.json();
}

/** Place id (from the game's Roblox link) -> universe id. */
export async function universeFromPlace(placeId) {
  const j = await getJson(`https://apis.roblox.com/universes/v1/places/${encodeURIComponent(placeId)}/universe`);
  return j.universeId ? String(j.universeId) : '';
}

/** Public numbers for one universe. */
export async function fetchPublic(universeId) {
  const [g, v] = await Promise.all([
    getJson(`https://games.roblox.com/v1/games?universeIds=${universeId}`),
    getJson(`https://games.roblox.com/v1/games/votes?universeIds=${universeId}`),
  ]);
  const game = g.data?.[0];
  if (!game) throw new Error('Roblox has no game with that universe id');
  const vote = v.data?.[0] || { upVotes: 0, downVotes: 0 };
  const votes = vote.upVotes + vote.downVotes;
  return {
    at: now(),
    name: game.name,
    playing: game.playing || 0,
    visits: game.visits || 0,
    favorites: game.favoritedCount || 0,
    upVotes: vote.upVotes, downVotes: vote.downVotes,
    likeRatio: votes ? Math.round((vote.upVotes / votes) * 1000) / 10 : null,
    updated: game.updated,
  };
}

const file = gameId => path.join(DIR, `${gameId}.jsonl`);

export function readSnapshots(gameId, limit = 500) {
  if (!fs.existsSync(file(gameId))) return [];
  return fs.readFileSync(file(gameId), 'utf8').trim().split('\n').filter(Boolean).slice(-limit)
    .map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
}

/** Fetch and save numbers for one game (or all linked games). */
export async function refresh(gameId = null) {
  const games = getState().games.filter(g => g.universeId && (!gameId || g.id === gameId));
  const out = {};
  for (const g of games) {
    try {
      const snap = await fetchPublic(g.universeId);
      fs.appendFileSync(file(g.id), JSON.stringify(snap) + '\n');
      out[g.id] = snap;
    } catch (e) {
      out[g.id] = { error: e.message };
    }
  }
  update(s => { s.liveFetchedAt = now(); });
  return out;
}

/** Work out what needs attention, most urgent first. Quiet is normal. */
export function attention(g) {
  const snaps = readSnapshots(g.id, 200);
  const last = snaps[snaps.length - 1];
  const manual = g.manual || {};
  const items = [];
  if (last?.likeRatio != null && last.likeRatio < TARGETS.likeRatio.target && (last.upVotes + last.downVotes) >= 20) {
    items.push({ level: 2, text: `Like ratio is ${last.likeRatio}% (target ${TARGETS.likeRatio.target}%+). Find what players dislike.` });
  }
  for (const k of ['d1', 'd7', 'session', 'payers']) {
    const v = Number(manual[k]);
    if (manual[k] !== undefined && manual[k] !== '' && v < TARGETS[k].target) {
      items.push({ level: k === 'd1' ? 3 : 1, text: `${TARGETS[k].label} is ${v}${TARGETS[k].unit} (target ${TARGETS[k].target}${TARGETS[k].unit}+).` });
    }
  }
  // players falling hard over the last day
  const dayAgo = snaps.filter(s => Date.now() - Date.parse(s.at) > 20 * 3600e3 && Date.now() - Date.parse(s.at) < 28 * 3600e3)[0];
  if (last && dayAgo && dayAgo.playing >= 20 && last.playing < dayAgo.playing * 0.6) {
    items.push({ level: 2, text: `Players dropped from ${dayAgo.playing} to ${last.playing} since yesterday.` });
  }
  const due = (g.fixes || []).filter(f => !f.result && Date.now() >= Date.parse(f.checkAt));
  for (const f of due) items.push({ level: 1, text: `Check the fix "${f.text}": its 72 hours are up. Did it work?` });
  return items.sort((a, b) => b.level - a.level);
}

/** Every 30 minutes, record numbers for linked games. */
export function startLiveLoop() {
  const run = () => refresh().catch(e => feed({ agent: 'liveops', text: `Couldn't read live numbers: ${e.message}` }));
  setTimeout(run, 5000);
  setInterval(run, 30 * 60_000);
}
