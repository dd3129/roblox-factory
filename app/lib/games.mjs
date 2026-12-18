// Game folders: one folder (and one git repo) per game.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { GAMES_DIR, update, getState, id, now, feed } from './store.mjs';

export const STAGES = ['idea', 'design', 'first-build', 'full-build', 'polish', 'live'];

export function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'game';
}

export function gameDir(game) { return path.join(GAMES_DIR, game.slug); }

function claudeMd(game) {
  return `# ${game.name}

## Pitch
${game.pitch || '(not set yet)'}

## Where it lives
- Studio place name: ${game.placeName || game.name}
- Roblox place id: ${game.placeId || '(not linked yet)'}
- Universe id: ${game.universeId || '(not linked yet)'}
- Look: ${game.look || 'Stud'}

## Read first
- design.md (the design doc), NOTES.md (lessons for this game)
- references/ (what it should look and play like)

## Rules for this game
- Source of truth is src/. Keep Studio in sync with it.
- --!strict in new modules. Server owns money, items and saves.
`;
}

export function createGame({ name, pitch = '', look = 'Stud', placeName = '' }) {
  const s = getState();
  let slug = slugify(name);
  if (s.games.some(g => g.slug === slug)) slug = `${slug}-${id().slice(0, 4)}`;
  const game = {
    id: id(), name, slug, pitch, look,
    placeName: placeName || name,
    placeId: '', universeId: '',
    stage: 'idea', keepImproving: false, finished: false,
    budget: 15, spent: 0,
    createdAt: now(),
  };
  const dir = gameDir(game);
  for (const d of ['src/server', 'src/client', 'src/shared', 'references', 'review', 'liveops']) {
    fs.mkdirSync(path.join(dir, d), { recursive: true });
  }
  fs.writeFileSync(path.join(dir, 'CLAUDE.md'), claudeMd(game));
  fs.writeFileSync(path.join(dir, 'design.md'), `# ${name}: design\n\n(The Designer writes this.)\n`);
  fs.writeFileSync(path.join(dir, 'NOTES.md'), `# Notes for ${name}\n\nLessons agents learned on this game. Newest at the bottom.\n`);
  fs.writeFileSync(path.join(dir, '.gitignore'), 'review/\n*.rbxl.lock\n');
  fs.writeFileSync(path.join(dir, 'default.project.json'), JSON.stringify({
    name: slug,
    tree: {
      $className: 'DataModel',
      ServerScriptService: { $className: 'ServerScriptService', Server: { $path: 'src/server' } },
      ReplicatedStorage: { $className: 'ReplicatedStorage', Shared: { $path: 'src/shared' } },
      StarterPlayer: { $className: 'StarterPlayer', StarterPlayerScripts: { $className: 'StarterPlayerScripts', Client: { $path: 'src/client' } } },
    },
  }, null, 2));
  try {
    execFileSync('git', ['init', '-q'], { cwd: dir });
  } catch { /* git missing is fine */ }
  update(st => { st.games.push(game); });
  feed({ agent: 'lead', gameId: game.id, text: `New game started: ${name}` });
  return game;
}

/** Rewrite the "Where it lives" part of CLAUDE.md when links change. */
export function refreshClaudeMd(game) {
  const f = path.join(gameDir(game), 'CLAUDE.md');
  if (!fs.existsSync(f)) return;
  const old = fs.readFileSync(f, 'utf8');
  const fresh = claudeMd(game);
  const keepTail = old.split('## Rules for this game')[1];
  const head = fresh.split('## Rules for this game')[0];
  // keep the pitch the dev or agents may have edited
  fs.writeFileSync(f, head + '## Rules for this game' + (keepTail ?? fresh.split('## Rules for this game')[1]));
}

export function listReviewFiles(game) {
  const d = path.join(gameDir(game), 'review');
  if (!fs.existsSync(d)) return [];
  return fs.readdirSync(d).filter(f => !f.startsWith('.'));
}
