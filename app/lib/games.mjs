// Game folders: one folder (and one git repo) per game.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync, spawn } from 'node:child_process';
import { ROOT, GAMES_DIR, update, getState, id, now, feed } from './store.mjs';

export const STAGES = ['idea', 'design', 'first-build', 'full-build', 'polish', 'live'];

const TEMPLATE = path.join(ROOT, 'app', 'template');
const REPORTS = path.join(ROOT, 'reports');
export const TOOLS_BIN = path.join(os.homedir(), '.rokit', 'bin');

/** Finished plans the dev can start a game from: every report, specs first, then newest. */
export function listPlans() {
  if (!fs.existsSync(REPORTS)) return [];
  const isSpec = f => /\bspec\b/i.test(f);
  return fs.readdirSync(REPORTS).filter(f => f.endsWith('.md'))
    .map(f => ({ file: f, title: f.slice(0, -3), at: fs.statSync(path.join(REPORTS, f)).mtimeMs }))
    .sort((a, b) => isSpec(b.file) - isSpec(a.file) || b.at - a.at)
    .map(({ file, title }) => ({ file, title }));
}

/** The lobby place's Studio window name, or '' for a one-place game. */
export function lobbyName(game) {
  if (game.lobbyPlaceName) return game.lobbyPlaceName;
  return fs.existsSync(path.join(gameDir(game), 'lobby.project.json')) ? `${game.name} Lobby` : '';
}

/** Build steps in design.md: headings like "### M0 — Tech spike (week 1)". */
export function milestones(game) {
  const f = path.join(gameDir(game), 'design.md');
  if (!fs.existsSync(f)) return [];
  const seen = new Set();
  return [...fs.readFileSync(f, 'utf8').matchAll(/^#{2,4}\s+(M\d+)\b[\s:—–-]*(.*)$/gm)]
    .map(m => ({ id: m[1], title: m[2].replace(/\s*\(.*$/, '').trim() }))
    .filter(m => !seen.has(m.id) && seen.add(m.id));
}

export function hasDesign(game) {
  const f = path.join(gameDir(game), 'design.md');
  return fs.existsSync(f) && fs.readFileSync(f, 'utf8').length > 200;
}

export function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'game';
}

export function gameDir(game) { return path.join(GAMES_DIR, game.slug); }

function claudeMd(game) {
  const lobby = lobbyName(game);
  return `# ${game.name}

## Pitch
${game.pitch || '(not set yet)'}

## Where it lives
- Studio place name: ${game.placeName || game.name}${lobby ? ' (the run place: default for every job)' : ''}
${lobby ? `- Lobby place name: ${lobby} (only for lobby or teleport jobs)\n` : ''}- Roblox place id: ${game.placeId || '(not linked yet)'}
- Universe id: ${game.universeId || '(not linked yet)'}
- Look: ${game.look || 'Stud'}

## Read first
- design.md (the design doc), NOTES.md (lessons for this game)
- references/ (what it should look and play like)

## Rules for this game
- Source of truth is src/. Keep Studio in sync with it.
- --!strict in new modules. Server owns money, items and saves.
- If design.md says it is owner-approved, do not rewrite it. It can be long: list its sections with \`grep -n "^## " design.md\` and read only what your task needs.
- Put every tunable number in \`src/shared/Config/\`. Tune numbers there after playtests.
- Never use names, items, art, look or code from other games, films or brands.
${lobby ? `
## Places (this game has two)
- Run place: \`run.project.json\`. Lobby place: \`lobby.project.json\`. Window names are under "Where it lives".
- Both use the same \`src/\`. The server boot script starts the Lobby or Run services by place id. Shared code changes go into both places.
- If the window you need is not open, add a todo for the dev.
` : ''}
## Saving and tools (already set up)
- Save library: ProfileStore, in \`src/server/Vendor/ProfileStore.luau\`. No raw DataStoreService saves. Do not edit the vendored file.
- Networking: if design.md asks for Blink, keep \`net.blink\` in this folder and run \`blink net.blink\` after changes.
- Tools are pinned in \`rokit.toml\`: \`rojo build\`, \`rojo sourcemap\`, \`wally install\`, \`blink\`, \`lune run\`, \`selene\`, \`stylua\`. \`Packages/\` comes from \`wally install\`.
- Never run \`rojo upload\`.
`;
}

/** Project files, pinned tools and the save library, the same for every game. */
function setupFolder(dir, slug, twoPlaces) {
  fs.copyFileSync(path.join(TEMPLATE, 'rokit.toml'), path.join(dir, 'rokit.toml'));
  fs.copyFileSync(path.join(TEMPLATE, 'selene.toml'), path.join(dir, 'selene.toml'));
  fs.cpSync(path.join(TEMPLATE, 'Vendor'), path.join(dir, 'src', 'server', 'Vendor'), { recursive: true });
  fs.writeFileSync(path.join(dir, 'wally.toml'), `[package]
name = "factory/${slug}"
version = "0.1.0"
registry = "https://github.com/UpliftGames/wally-index"
realm = "shared"
private = true

[dependencies]
Trove = "sleitnick/trove@1.8.0"
Signal = "sleitnick/signal@2.0.3"
`);
  for (const place of twoPlaces ? ['run', 'lobby'] : ['default']) {
    fs.writeFileSync(path.join(dir, `${place}.project.json`), JSON.stringify({
      name: twoPlaces ? `${slug}-${place}` : slug,
      tree: {
        $className: 'DataModel',
        ServerScriptService: { $className: 'ServerScriptService', Server: { $path: 'src/server' } },
        ReplicatedStorage: { $className: 'ReplicatedStorage', Shared: { $path: 'src/shared' }, Packages: { $path: 'Packages' } },
        StarterPlayer: { $className: 'StarterPlayer', StarterPlayerScripts: { $className: 'StarterPlayerScripts', Client: { $path: 'src/client' } } },
      },
    }, null, 2));
  }
  fs.mkdirSync(path.join(dir, 'Packages'), { recursive: true }); // so a build works even before wally finishes
}

let installs = Promise.resolve(); // wally locks its index, so installs run one after another
/** Download the shared libraries in the background; a failure shows up as a to-do. */
function installPackages(game) {
  installs = installs.then(() => new Promise(done => runWally(game, done)));
}
function runWally(game, done) {
  let out = '', ended = false;
  const p = spawn('wally', ['install'], { cwd: gameDir(game), env: { ...process.env, PATH: `${TOOLS_BIN}:${process.env.PATH}` } });
  p.stdout.on('data', d => { out += d; });
  p.stderr.on('data', d => { out += d; });
  const end = err => {
    if (ended) return;
    ended = true;
    done();
    if (!err) return feed({ agent: 'lead', gameId: game.id, text: 'Folder is set up: tools, libraries and save system.' });
    console.error(`wally install failed for ${game.name}: ${err}`);
    update(s => { s.todos.push({ id: id(), gameId: game.id, agent: 'lead', text: 'The game libraries did not download. Check your internet, then ask the Builder to run "wally install".', done: false, at: now() }); });
  };
  p.on('error', e => end(e.message));
  p.on('close', code => end(code === 0 ? null : out.slice(-400) || `exit ${code}`));
}

export function createGame({ name, pitch = '', look = 'Stud', placeName = '', plan = '', twoPlaces = false }) {
  if (plan && !listPlans().some(p => p.file === plan)) throw new Error('That plan was not found in reports/.');
  const s = getState();
  let slug = slugify(name);
  if (s.games.some(g => g.slug === slug)) slug = `${slug}-${id().slice(0, 4)}`;
  const game = {
    id: id(), name, slug, pitch, look,
    placeName: placeName || name,
    placeId: '', universeId: '',
    lobbyPlaceName: twoPlaces ? `${name} Lobby` : '',
    stage: plan ? 'design' : 'idea', keepImproving: false, finished: false,
    budget: 15, spent: 0,
    createdAt: now(),
  };
  const dir = gameDir(game);
  for (const d of ['src/server', 'src/client', 'src/shared', 'references', 'review', 'liveops']) {
    fs.mkdirSync(path.join(dir, d), { recursive: true });
  }
  fs.writeFileSync(path.join(dir, 'CLAUDE.md'), claudeMd(game));
  if (plan) fs.writeFileSync(path.join(dir, 'design.md'), `> Owner-approved plan, copied from reports/${plan}.\n\n${fs.readFileSync(path.join(REPORTS, plan), 'utf8')}`);
  else fs.writeFileSync(path.join(dir, 'design.md'), `# ${name}: design\n\n(The Designer writes this.)\n`);
  fs.writeFileSync(path.join(dir, 'NOTES.md'), `# Notes for ${name}\n\nLessons agents learned on this game. Newest at the bottom.\n`);
  fs.writeFileSync(path.join(dir, '.gitignore'), 'review/\n*.rbxl.lock\n*.rbxl\nPackages/\nsourcemap.json\n');
  setupFolder(dir, slug, twoPlaces);
  try {
    execFileSync('git', ['init', '-q'], { cwd: dir });
  } catch { /* git missing is fine */ }
  update(st => { st.games.push(game); });
  feed({ agent: 'lead', gameId: game.id, text: `New game started: ${name}` });
  installPackages(game);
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
