// Game Factory dashboard. Plain JS, no build step.
// ---------- small helpers ----------
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const api = async (url, body) => {
  const r = await fetch(url, body ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : {});
  return r.json();
};
const ago = iso => {
  if (!iso) return '';
  const s = (Date.now() - Date.parse(iso)) / 1000;
  if (s < 50) return 'now';
  if (s < 3600) return `${Math.round(s / 60)}m ago`;
  if (s < 86400) return `${Math.round(s / 3600)}h ago`;
  return `${Math.round(s / 86400)}d ago`;
};
const num = n => n == null ? '—' : n >= 1e9 ? `${(n / 1e9).toFixed(1)}B` : n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e4 ? `${Math.round(n / 1e3)}K` : n >= 1e3 ? `${(n / 1e3).toFixed(1)}K` : String(n);
const providerLabels = { auto: 'Claude with Codex backup', 'codex-first': 'Codex with Claude backup', claude: 'Claude only', codex: 'Codex only' };
function providerBadge(t) {
  return t.provider || t.sessionId ? `<span class="tag">${t.provider === 'codex' ? 'Codex' : 'Claude'}</span>` : '';
}
function usageLabel(w) {
  if (w.minutes === 10080) return 'Weekly';
  if (!w.minutes) return 'Window';
  return w.minutes % 60 === 0 ? (w.minutes / 60) + 'h' : w.minutes + 'm';
}
function usageTime(ms) {
  return new Date(ms).toLocaleString([], { weekday: 'short', hour: 'numeric', minute: '2-digit' });
}
function codexMeter(compact = false) {
  const u = S.codexUsage;
  if (!u) return '<span class="muted small-t">Codex usage unavailable</span>';
  const stale = u.stale || Date.now() - u.checkedAt > 300000;
  const windows = u.windows.filter(w => !w.reset || w.reset > Date.now());
  if (!windows.length) return '<span class="muted small-t">Waiting for fresh Codex usage</span>';
  if (compact) return `<div class="small-t" style="margin-top:6px">Codex used${stale ? ' (last known)' : ''}<br>${windows.map(w => usageLabel(w) + ' ' + w.used + '%').join(' · ')}</div>`;
  return `<div class="grid2">${windows.map(w => `<div>
    <div class="row"><b>${usageLabel(w)}</b><span class="spacer"></span>${w.used}% used · ${100 - w.used}% left</div>
    <div class="progress" style="margin:8px 0"><b style="width:${w.used}%;${w.used >= 90 ? 'background:var(--warn)' : ''}"></b></div>
    <div class="muted small-t">${w.reset ? 'Resets ' + usageTime(w.reset) : 'Reset time unavailable'}</div>
    </div>`).join('')}</div>
    <div class="muted small-t" style="margin-top:12px">${stale ? 'Last known usage' : 'Updated'} ${usageTime(u.checkedAt)} · Checks every 2 minutes</div>`;
}
function providerStatus() {
  const mode = S.settings.provider || 'auto';
  const limits = [['Claude', S.limitUntil], ['Codex', S.codexLimitUntil]]
    .filter(([name, until]) => (['auto','codex-first'].includes(mode) || mode === name.toLowerCase()) && Date.parse(until) > Date.now());
  const next = S.nextProvider === 'codex' ? 'Codex' : 'Claude';
  return `<div class="small-t">${providerLabels[mode]}</div>` +
    (S.nextProvider ? `<div>Next job · ${next}</div>` : '<div style="color:var(--warn)">Waiting for reset</div>') +
    limits.map(([name, until]) => `<div style="color:var(--warn)">${name} retry · ${usageTime(until)}</div>`).join('') + codexMeter(true);
}
function toast(text, kind = '') {
  const el = document.createElement('div');
  el.className = `toast ${kind}`;
  el.textContent = text;
  $('#toasts').appendChild(el);
  setTimeout(() => el.remove(), 3200);
}
// tiny markdown: headings, bold, code, lists, tables, paragraphs
function md(src = '') {
  const lines = esc(src).split('\n');
  let html = '', list = false, table = [];
  const inline = t => t.replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/(^|\s)_([^_]+)_/g, '$1<i>$2</i>')
    .replace(/(https?:\/\/[^\s)<]+)/g, '<a class="link" href="$1" target="_blank">$1</a>');
  const flushTable = () => {
    if (!table.length) return;
    const rows = table.filter(r => !/^\|[\s:|-]+\|$/.test(r));
    html += `<table>${rows.map((r, i) => `<tr>${r.split('|').slice(1, -1).map(c => i === 0 ? `<th>${inline(c.trim())}</th>` : `<td>${inline(c.trim())}</td>`).join('')}</tr>`).join('')}</table>`;
    table = [];
  };
  for (const l of lines) {
    if (/^\s*\|.*\|\s*$/.test(l)) { if (list) { html += '</ul>'; list = false; } table.push(l.trim()); continue; }
    flushTable();
    const h = l.match(/^(#{1,3})\s+(.*)/);
    if (h) { if (list) { html += '</ul>'; list = false; } html += `<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`; continue; }
    const li = l.match(/^\s*(?:[-*]|\d+\.)\s+(.*)/);
    if (li) { if (!list) { html += '<ul>'; list = true; } html += `<li>${inline(li[1])}</li>`; continue; }
    if (list) { html += '</ul>'; list = false; }
    if (l.trim()) html += `<p>${inline(l)}</p>`;
  }
  flushTable();
  if (list) html += '</ul>';
  return html;
}
const ICONS = {
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
  team: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M15 14.5c3 0 6 1.8 6 5"/>',
  tasks: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>',
  review: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 15l5-5 4 4 3-3 6 6"/>',
  games: '<rect x="2" y="7" width="20" height="11" rx="4"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="16" cy="12" r="1"/><circle cx="18" cy="14" r="1"/>',
  pitches: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
  live: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
};
const icon = n => `<svg class="i" viewBox="0 0 24 24">${ICONS[n] || ''}</svg>`;

// ---------- state ----------
let S = null, FEED = [], LIVE = {}, STUDIOS = null;
let gameFilter = localStorage.getItem('gameFilter') || '';
const OPEN = ['queued', 'working', 'question', 'back', 'failed'];
const STAGE_NAMES = { idea: 'Idea', design: 'Design', 'first-build': 'First build', 'full-build': 'Full build', polish: 'Polish', live: 'Live' };
const GENRES = ['Simulator', 'Tycoon', 'RNG / collect', 'Steal / heist', 'Survival', 'Horror', 'Obby', 'Tower defense', 'Fighting', 'Anime', 'Fishing', 'Farming / grow', 'Pets', 'Cooking', 'Clicker / idle', 'Party / minigames', 'Racing', 'Roleplay'];

const agent = id => S.agents.find(a => a.id === id) || { id, name: id, color: '#888', does: '' };
const game = id => S.games.find(g => g.id === id);
const av = (id, lg) => { const a = agent(id); return `<span class="av ${lg ? 'lg' : ''}" style="background:${a.color}">${esc(a.name[0])}</span>`; };
const inScope = x => !gameFilter || x.gameId === gameFilter;
const gameColor = g => { let h = 0; for (const c of g.name) h = (h * 31 + c.charCodeAt(0)) % 360; return `linear-gradient(135deg, hsl(${h} 70% 55%), hsl(${(h + 50) % 360} 70% 45%))`; };
const busy = id => (S.chatBusy || {})[id];

async function load() {
  S = await api('/api/state');
  if (gameFilter && !game(gameFilter)) { gameFilter = ''; localStorage.removeItem('gameFilter'); }
  FEED = await api(`/api/feed?limit=80${gameFilter ? `&game=${gameFilter}` : ''}`);
  render();
}
async function loadLive() { LIVE = await api('/api/live/summary'); if (['home', 'games', 'live'].includes(route().page)) render(true); }
async function loadStudios() { STUDIOS = await api('/api/studios'); renderStudioPill(); }
let pending = null;
const reload = () => { clearTimeout(pending); pending = setTimeout(load, 150); };
const es = new EventSource('/api/events');
es.addEventListener('state', reload);
es.addEventListener('feed', reload);
es.addEventListener('chat', e => { const d = JSON.parse(e.data); if (route().page === 'team' && currentAgent() === d.agent) appendMsg(d.msg, true); });

// ---------- routing ----------
function route() {
  const [, page = 'home', arg] = location.hash.split('/');
  return { page: page === 'lead' ? 'team' : page, arg: page === 'lead' ? 'lead' : arg };
}
const currentAgent = () => route().arg || 'lead';
window.addEventListener('hashchange', () => render());

function needsYou() {
  const t = S.tasks.filter(x => inScope(x) && ['back', 'question', 'failed'].includes(x.status));
  const r = S.reviews.filter(x => inScope(x) && x.status === 'waiting');
  const todo = S.todos.filter(x => inScope(x) && !x.done);
  const p = (S.pitches || []).filter(x => x.status === 'waiting');
  return { t, r, todo, p, n: t.length + r.length + todo.length };
}

// ---------- chrome ----------
function renderChrome() {
  const { page } = route();
  const nd = needsYou();
  const openTasks = S.tasks.filter(t => inScope(t) && ['queued', 'working'].includes(t.status)).length;
  const anyChat = Object.keys(S.chatBusy || {}).length;
  const liveAtt = Object.entries(LIVE).filter(([id]) => !gameFilter || id === gameFilter).reduce((a, [, v]) => a + (v.attention?.length || 0), 0);
  const link = (id, label, extra = '', ic = id) => `<a href="#/${id}" class="${page === id ? 'on' : ''}">${icon(ic)}<span class="lbl">${label}</span>${extra}</a>`;
  $('#nav').innerHTML = `
    <div class="navgroup">WORKSPACE</div>
    ${link('home', 'Home', nd.n ? `<span class="badge warn">${nd.n}</span>` : '')}
    ${link('team', 'Lead & team', anyChat ? '<span class="dot live"></span>' : '')}
    ${link('tasks', 'Tasks', openTasks ? `<span class="badge">${openTasks}</span>` : '')}
    ${link('review', 'Review', nd.r.length ? `<span class="badge">${nd.r.length}</span>` : '')}
    <div class="navgroup">STUDIO</div>
    ${link('games', 'Games', `<span class="badge soft">${S.games.length}</span>`)}
    ${link('pitches', 'Pitches', nd.p.length ? `<span class="badge">${nd.p.length}</span>` : '')}
    ${link('live', 'Live numbers', liveAtt ? `<span class="badge warn">${liveAtt}</span>` : '')}`;
  $$('#nav a').forEach(a => { if (page === 'game' && a.getAttribute('href') === '#/games') a.classList.add('on'); });
  $('#navFoot').innerHTML = link('help', 'Help') + link('settings', 'Settings');
  const working = S.tasks.filter(t => t.status === 'working');
  const here = working.filter(inScope).length;
  $('#working').innerHTML = `<div class="row nowrap"><span class="dot ${working.length ? 'live' : ''}"></span><b>${working.length} agent${working.length === 1 ? '' : 's'} working</b></div>${providerStatus()}
    <div class="muted small-t">${gameFilter && working.length ? `${here} here · ${working.length - here} in other games · ` : ''}max ${S.settings.maxAgents} at once${S.settings.paused ? ' · <b style="color:var(--warn)">paused</b>' : ''}</div>`;
  $('#switcher').innerHTML = `<option value="">All games</option>` + S.games.map(g => `<option value="${g.id}" ${g.id === gameFilter ? 'selected' : ''}>${esc(g.name)}</option>`).join('') + `<option value="__new">+ New game…</option>`;
  const names = { home: 'Home', team: 'Lead & team', tasks: 'Tasks', review: 'Review', games: 'Games', game: 'Game', pitches: 'Pitches', live: 'Live numbers', help: 'Help', settings: 'Settings' };
  $('#crumb').textContent = `/  ${names[page] || ''}`;
  $('#pauseBtn').innerHTML = S.settings.paused ? '▶ Resume all' : '❚❚ Pause all';
  renderStudioPill();
}
function renderStudioPill() {
  const el = $('#studioPill');
  if (!STUDIOS) { el.innerHTML = '<span class="dot"></span>Studio…'; return; }
  const n = STUDIOS.studios.length;
  el.innerHTML = `<span class="dot ${n ? 'live' : 'warn'}"></span>${n ? `Studio: ${n} window${n > 1 ? 's' : ''}` : 'Studio not linked'}`;
  el.title = n ? STUDIOS.studios.map(s => s.name).join(', ') : 'Open a place in Roblox Studio with the MCP server on. Click for help.';
}
$('#studioPill').onclick = () => { location.hash = '#/help'; loadStudios(); };
$('#switcher').onchange = e => {
  if (e.target.value === '__new') { e.target.value = gameFilter; return newGameModal(); }
  gameFilter = e.target.value;
  localStorage.setItem('gameFilter', gameFilter);
  load();
};
$('#pauseBtn').onclick = async () => { await api('/api/settings', { paused: !S.settings.paused }); toast(S.settings.paused ? 'Agents resumed' : 'Paused: running jobs finish, no new ones start', 'ok'); };
$('#newTaskBtn').onclick = () => newTaskModal();
$('#searchBtn').onclick = openPalette;

// ---------- render ----------
let lastRoute = '';
function render(soft = false) {
  if (!S) return;
  renderChrome();
  if ($('#codexMeter')) $('#codexMeter').innerHTML = codexMeter();
  const { page, arg } = route();
  const same = lastRoute === location.hash;
  lastRoute = location.hash;
  if (same || soft) {
    // live update on the same page: never wipe what the dev is typing
    if (page === 'team') return updateTeamStatus();
    if (page === 'settings' || page === 'help') return;
    const a = document.activeElement;
    if (a && $('#page').contains(a) && ['INPUT', 'TEXTAREA', 'SELECT'].includes(a.tagName)) return;
    if (!$('#modal').classList.contains('hidden')) return;
  }
  const keepScroll = same ? $('#page').scrollTop : 0;
  const fn = { home, team, tasks, review, games, game: gamePage, pitches, live, help, settings }[page] || home;
  Promise.resolve(fn(arg)).then(() => { if (same) $('#page').scrollTop = keepScroll; });
}

// ---------- Home ----------
function home() {
  const nd = needsYou();
  const scoped = S.games.filter(g => !gameFilter || g.id === gameFilter);
  const working = S.tasks.filter(t => t.status === 'working' && inScope(t));
  const queued = S.tasks.filter(t => t.status === 'queued' && inScope(t));
  const hour = new Date().getHours();
  const hello = hour < 5 ? 'Up late' : hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const needs = [
    ...nd.t.map(t => `<div class="card need"><div class="row">${av(t.agent)}<b>${esc(t.title)}</b>${providerBadge(t)}<span class="tag ${t.status}">${t.status === 'back' ? 'back to you' : t.status === 'question' ? 'question' : 'failed'}</span><span class="spacer"></span><span class="muted small-t">${esc(game(t.gameId)?.name || 'Studio')}</span></div>
      <div style="margin:8px 0 10px">${md(t.status === 'question' ? t.question?.text : t.summary)}</div>${taskButtons(t)}</div>`),
    ...nd.todo.map(t => `<div class="card need"><div class="row nowrap">${av(t.agent)}<div style="flex:1"><b>Only you can do this:</b> ${esc(t.text)}<div class="muted small-t">${esc(game(t.gameId)?.name || 'Studio')}</div></div><button class="small ok" data-todo="${t.id}">Done</button></div></div>`),
  ].join('');
  const gameCard = g => {
    const idx = S.stages.indexOf(g.stage);
    const w = S.tasks.find(t => t.gameId === g.id && t.status === 'working');
    const rv = S.reviews.filter(r => r.gameId === g.id && r.status === 'waiting').length;
    const lv = LIVE[g.id]?.last;
    return `<div class="gcard" data-go="#/game/${g.id}"><div class="row nowrap"><span class="gname">${esc(g.name)}</span><span class="spacer"></span><span class="tag">${STAGE_NAMES[g.stage]}</span></div>
      <div class="gnow">${w ? `<span class="dot live"></span>${esc(agent(w.agent).name)}: ${esc(w.title)}` : g.finished ? 'Finished' : rv ? `${rv} to review` : lv ? `${num(lv.playing)} playing now` : 'Nothing running'}</div>
      <div class="prog">${S.stages.map((s, i) => `<i class="${i < idx ? 'on' : i === idx ? 'cur' : ''}"></i>`).join('')}</div></div>`;
  };
  $('#page').innerHTML = `<div class="wrap">
    <div class="hello"><div><div class="muted">${new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</div><h1>${hello}</h1>
      <div class="muted">${nd.n ? `<b style="color:var(--warn)">${nd.n} thing${nd.n > 1 ? 's' : ''} need${nd.n > 1 ? '' : 's'} you</b>` : 'Nothing needs you'} · ${working.length} working · ${queued.length} waiting</div></div>
      <span class="spacer"></span>
      <div class="stats"><div class="stat"><b>${scoped.length}</b><span>games</span></div><div class="stat"><b>${nd.r.length}</b><span>to review</span></div><div class="stat"><b>${nd.p.length}</b><span>pitches</span></div></div></div>
    <form class="ask" id="askForm">${icon('team')}<input id="askInput" placeholder="Ask the Lead anything, or say what you want done…" autocomplete="off"><button class="primary">Ask</button></form>
    <div class="gamestrip">${scoped.map(gameCard).join('')}
      <div class="gcard dashed card" id="chipNew" style="display:grid;place-items:center;color:var(--dim)">+ New game</div></div>
    <div class="grid2" style="margin-top:6px">
      <div>
        <h2>Needs you <span class="badge ${nd.t.length + nd.todo.length ? 'warn' : 'soft'}">${nd.t.length + nd.todo.length}</span></h2>
        ${needs || '<div class="empty">✓ All clear. The agents will bring things here when they need you.</div>'}
        ${nd.r.length ? `<div class="card click glow" data-go="#/review" style="margin-top:10px"><div class="row">${icon('review')}<b>${nd.r.length} new thing${nd.r.length > 1 ? 's' : ''} to look at</b><span class="spacer"></span><span class="link">Open Review →</span></div></div>` : ''}
        ${nd.p.length && !gameFilter ? `<div class="card click glow" data-go="#/pitches" style="margin-top:10px"><div class="row">${icon('pitches')}<b>${nd.p.length} game pitch${nd.p.length > 1 ? 'es' : ''} waiting for your pick</b><span class="spacer"></span><span class="link">Open Pitches →</span></div></div>` : ''}
        <h2><span class="dot live"></span>What's happening</h2>
        <div class="card feed">${FEED.length ? FEED.slice(0, 25).map(feedItem).join('') : '<div class="empty">Nothing yet. Ask the Lead to start a game, or find one in Pitches.</div>'}</div>
      </div>
      <div>
        <h2>Live now</h2>
        <div class="card">${liveNow()}<div class="muted small-t" style="margin-top:6px">${providerLabels[S.settings.provider || 'auto']}</div></div>
        <div id="setupBox"></div>
      </div>
    </div></div>`;
  $('#askForm').onsubmit = async e => {
    e.preventDefault();
    const text = $('#askInput').value.trim();
    if (!text) return;
    await api('/api/chat', { agent: 'lead', text, gameId: gameFilter || null });
    location.hash = '#/team/lead';
  };
  $('#chipNew').onclick = newGameModal;
  bindCommon();
  $$('[data-todo]').forEach(b => b.onclick = async () => { await api('/api/todos/done', { id: b.dataset.todo }); toast('Marked done', 'ok'); });
  setupBox();
}
const feedItem = e => `<div class="item">${av(e.agent)}<div class="txt"><span class="ag">${esc(agent(e.agent).name)}</span> <span class="ago">· ${esc(game(e.gameId)?.name || 'Studio')} · ${ago(e.at)}</span><div>${esc(e.text)}</div></div></div>`;

function liveNow() {
  const rows = [];
  for (const [id, step] of Object.entries(S.chatBusy || {})) rows.push(`<div class="live-agent on">${av(id)}<div style="min-width:0;flex:1"><b>${esc(agent(id).name)}</b> <span class="ago">chat</span><div class="step">${esc(step)}</div></div><span class="spin"></span></div>`);
  for (const a of S.agents) {
    const w = S.tasks.filter(t => t.agent === a.id && t.status === 'working' && inScope(t));
    const q = S.tasks.filter(t => t.agent === a.id && t.status === 'queued' && inScope(t)).length;
    for (const t of w) rows.push(`<div class="live-agent on">${av(a.id)}<div style="min-width:0;flex:1"><b>${esc(a.name)}</b> <span class="ago">${esc(game(t.gameId)?.name || 'Studio')}</span><div class="step">${providerBadge(t)} ${esc(t.title)}</div><div class="step">${esc(t.lastStep || '')}</div></div><button class="small bad" data-stop="${t.id}" title="Stop">■</button></div>`);
    if (!w.length && q) rows.push(`<div class="live-agent">${av(a.id)}<div style="flex:1"><b>${esc(a.name)}</b><div class="step">${q} waiting</div></div><span class="tag">${q} queued</span></div>`);
  }
  return rows.join('') || '<div class="empty">No agent is working right now.</div>';
}

async function setupBox() {
  const list = await api('/api/help');
  const box = $('#setupBox');
  if (!box) return;
  const done = list.filter(x => x.done).length;
  if (done === list.length) return;
  const next = list.find(x => !x.done);
  box.innerHTML = `<h2>Getting started</h2><div class="card click" data-go="#/help"><div class="row"><b>${done} of ${list.length} done</b><span class="spacer"></span><span class="link small-t">See all →</span></div>
    <div class="progress" style="margin:10px 0"><b style="width:${Math.round(done / list.length * 100)}%"></b></div>
    <div class="muted small-t">Next: <b style="color:var(--text)">${esc(next.title)}</b><br>${esc(next.how)}</div></div>`;
  bindCommon();
}

// ---------- task buttons (shared) ----------
function taskButtons(t) {
  if (t.status === 'question') {
    const opts = (t.question?.options || []).map(o => `<button class="small" data-answer="${t.id}" data-val="${esc(o)}">${esc(o)}</button>`).join('');
    return `<div class="row">${opts}<button class="small" data-answer-own="${t.id}">My own answer…</button></div>`;
  }
  if (t.status === 'back' || t.status === 'failed') return `<div class="row">${t.status === 'back' ? `<button class="small ok" data-ok="${t.id}">✓ Looks good</button>` : ''}<button class="small" data-back="${t.id}">Send back…</button><button class="small bad" data-drop="${t.id}">Drop</button></div>`;
  if (t.status === 'working') return `<button class="small bad" data-stop="${t.id}">Stop</button>`;
  if (t.status === 'queued') return `<button class="small bad" data-drop="${t.id}">Drop</button>`;
  return '';
}
function bindCommon() {
  const on = (sel, fn) => $$(sel).forEach(b => b.onclick = e => { e.stopPropagation(); fn(b); });
  on('[data-ok]', async b => { await api('/api/tasks/ok', { id: b.dataset.ok }); toast('Marked done', 'ok'); });
  on('[data-drop]', async b => { await api('/api/tasks/drop', { id: b.dataset.drop }); toast('Dropped'); });
  on('[data-stop]', async b => { await api('/api/tasks/stop', { id: b.dataset.stop }); toast('Stopping…'); });
  on('[data-answer]', async b => { await api('/api/tasks/answer', { id: b.dataset.answer, answer: b.dataset.val }); toast('Answer sent. The agent carries on.', 'ok'); });
  on('[data-answer-own]', b => promptModal('Your answer', 'The agent carries on with it.', v => api('/api/tasks/answer', { id: b.dataset.answerOwn, answer: v })));
  on('[data-back]', b => promptModal('What should change?', 'The agent carries on with your note.', v => api('/api/tasks/back', { id: b.dataset.back, note: v })));
  $$('[data-go]').forEach(el => el.onclick = () => { location.hash = el.dataset.go; });
}

// ---------- Lead & team chat ----------
async function team() {
  const id = currentAgent();
  const a = agent(id);
  $('#page').innerHTML = `<div class="wrap"><div class="team">
    <div class="team-list">${S.agents.map(x => `<a href="#/team/${x.id}" class="${x.id === id ? 'on' : ''}">${av(x.id)}<div style="min-width:0"><div class="row nowrap"><b>${esc(x.name)}</b>${busy(x.id) ? '<span class="dot live"></span>' : ''}</div><div class="does">${esc(x.does)}</div></div></a>`).join('')}</div>
    <div class="chat">
      <div class="chat-head">${av(id, true)}<div style="flex:1"><b>${esc(a.name)}</b><div class="muted small-t">${esc(a.does)}${gameFilter ? ` · talking about <b>${esc(game(gameFilter)?.name)}</b>` : ''}</div></div><button class="small ghost" id="fresh">Start fresh</button></div>
      <div class="msgs" id="msgs"></div>
      <div id="typing" style="padding:0 20px"></div>
      <form id="chatForm"><textarea id="chatInput" rows="1" placeholder="Message ${esc(a.name)}…  (Enter sends · Shift+Enter new line)"></textarea><button class="primary">Send</button></form>
    </div></div></div>`;
  const msgs = await api(`/api/chat?agent=${id}`);
  if (route().page !== 'team' || currentAgent() !== id) return;
  const box = $('#msgs');
  box.innerHTML = msgs.length ? '' : `<div class="empty" style="justify-content:center;flex-direction:column;padding:40px">${av(id, true)}<div>${id === 'lead' ? 'Try: "I want a new game like the biggest fishing hit, but set on a sky island."<br>End a message with "make sure the agents know" to set a lasting rule.' : `Ask ${esc(a.name)} anything. For real work it hands itself a task.`}</div></div>`;
  msgs.forEach(m => appendMsg(m, false));
  box.scrollTop = 1e9;
  updateTeamStatus();
  const send = async () => {
    const text = $('#chatInput').value.trim();
    if (!text) return;
    $('#chatInput').value = '';
    await api('/api/chat', { agent: id, text, gameId: gameFilter || null });
  };
  $('#chatForm').onsubmit = e => { e.preventDefault(); send(); };
  $('#chatInput').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } };
  $('#chatInput').oninput = e => { e.target.style.height = 'auto'; e.target.style.height = `${Math.min(200, e.target.scrollHeight)}px`; };
  $('#chatInput').focus();
  $('#fresh').onclick = () => confirmModal(`Start a fresh chat with ${a.name}?`, async () => { await api('/api/chat/clear', { agent: id }); team(); });
}
function updateTeamStatus() {
  const id = currentAgent();
  const t = $('#typing');
  if (t) t.innerHTML = busy(id) ? `<div class="typing"><span class="spin"></span>${esc(agent(id).name)}: ${esc(busy(id))}…</div>` : '';
  $$('.team-list a').forEach(a => { const aid = a.getAttribute('href').split('/')[2]; const dot = a.querySelector('.dot'); if (busy(aid) && !dot) a.querySelector('.row').insertAdjacentHTML('beforeend', '<span class="dot live"></span>'); if (!busy(aid) && dot) dot.remove(); });
}
function appendMsg(m, scroll) {
  const box = $('#msgs');
  if (!box) return;
  box.querySelector('.empty')?.remove();
  const handed = (m.handed || []).length ? `<div class="handed">${m.handed.map(h => `<span class="tag">→ ${esc(h)}</span>`).join('')}</div>` : '';
  const who = m.from === 'lead' ? 'lead' : m.from === 'agent' ? currentAgent() : null;
  if (m.from === 'dev') box.insertAdjacentHTML('beforeend', `<div class="msg dev">${esc(m.text)}</div>`);
  else if (m.from === 'system') box.insertAdjacentHTML('beforeend', `<div class="msg system">${esc(m.text)}</div>`);
  else box.insertAdjacentHTML('beforeend', `<div class="msg agent">${av(who)}<div class="body"><div class="row"><b>${esc(agent(who).name)}</b><span class="when">${ago(m.at)}</span></div>${md(m.text)}${handed}</div></div>`);
  if (scroll) box.scrollTop = 1e9;
}

// ---------- Tasks ----------
let taskAgent = '';
function tasks() {
  const list = S.tasks.filter(t => inScope(t) && (!taskAgent || t.agent === taskAgent)).slice().reverse();
  const groups = [
    ['Back to you', list.filter(t => ['back', 'question', 'failed'].includes(t.status))],
    ['Working', list.filter(t => t.status === 'working')],
    ['Waiting', list.filter(t => t.status === 'queued').reverse()],
    ['Done', list.filter(t => ['done', 'dropped'].includes(t.status)).slice(0, 40)],
  ];
  $('#page').innerHTML = `<div class="wrap"><div class="row"><h1>Tasks</h1><span class="spacer"></span>
    <select id="taskAgent"><option value="">Every agent</option>${S.agents.map(a => `<option value="${a.id}" ${a.id === taskAgent ? 'selected' : ''}>${esc(a.name)}</option>`).join('')}</select>
    <button class="small ghost" id="clearDone">Clear done</button><button class="small primary" id="tNew">+ New task</button></div>
    <p class="sub">Every job: waiting, working, back to you, done. One job per game runs at a time, so agents never fight over a Studio window.</p>
    ${groups.map(([name, items]) => `<h2>${name} <span class="badge soft">${items.length}</span></h2>${items.length ? items.map(taskCard).join('') : '<div class="empty">None</div>'}`).join('')}</div>`;
  bindCommon();
  $('#clearDone').onclick = () => api('/api/tasks/clear', {});
  $('#tNew').onclick = () => newTaskModal();
  $('#taskAgent').onchange = e => { taskAgent = e.target.value; tasks(); };
}
function taskCard(t) {
  const g = game(t.gameId);
  return `<div class="card"><div class="row">${av(t.agent)}<b>${esc(t.title)}</b>${providerBadge(t)}<span class="tag ${t.status}">${t.status === 'back' ? 'back to you' : t.status}</span>
    <span class="spacer"></span><span class="muted small-t">${esc(g?.name || 'Studio')} · ${ago(t.endedAt || t.startedAt || t.createdAt)}${t.cost ? ` · $${t.cost.toFixed(2)}` : ''}${t.claudeTokens || t.codexTokens ? ` · ${num((t.claudeTokens || 0) + (t.codexTokens || 0))} tokens` : ''}</span></div>
    ${t.status === 'working' ? `<div class="row muted small-t" style="margin-top:8px"><span class="spin"></span>${esc(t.lastStep || 'Starting')}</div>` : ''}
    ${t.status === 'queued' && t.notBefore ? '<div class="muted small-t" style="margin-top:8px">Hit an error. Trying once more in a few minutes.</div>' : ''}${t.summary ? `<div style="margin-top:8px">${md(t.summary)}</div>` : ''}${t.status === 'question' ? `<p><b>${esc(t.question?.text)}</b></p>` : ''}
    ${t.codexStats ? `<div class="muted small-t">Codex · ${num(t.codexStats.fresh)} fresh input · ${num(t.codexStats.cached)} cached input · ${num(t.codexStats.output)} output · ${t.codexStats.studioCalls} Studio calls · ${t.codexStats.starts} starts</div>` : ''}
    ${t.evidence ? `<div class="muted small-t">Checks · ${esc(t.evidence)}</div>` : ''}
    ${t.brief ? `<details><summary class="muted small-t" style="cursor:pointer;margin-top:6px">Brief</summary><div class="muted" style="white-space:pre-wrap;margin-top:6px">${esc(t.brief)}</div></details>` : ''}
    ${t.full && t.full !== t.summary ? `<details><summary class="muted small-t" style="cursor:pointer;margin-top:4px">Full report</summary><div style="margin-top:6px">${md(t.full)}</div></details>` : ''}
    <div style="margin-top:10px">${taskButtons(t)}</div></div>`;
}

// ---------- Review ----------
let reviewTab = 'waiting';
function review() {
  const all = S.reviews.filter(inScope);
  const tabs = [['waiting', 'To review'], ['changes', 'Changes asked'], ['approved', 'Approved'], ['rejected', 'Rejected'], ['all', 'Everything']];
  const list = all.filter(r => reviewTab === 'all' || r.status === reviewTab).slice().reverse();
  const src = r => `/files/${r.gameId}/${encodeURIComponent(r.file).replace(/%2F/g, '/')}`;
  $('#page').innerHTML = `<div class="wrap"><div class="row"><h1>Review</h1><span class="spacer"></span>${reviewTab === 'waiting' && list.length > 1 ? `<button class="small ok" id="approveAll">Approve all ${list.length}</button>` : ''}</div>
    <p class="sub">What the agents made for you. Approve it, ask for changes, or reject it. Your verdicts go back to the agent and teach it your taste.</p>
    <div class="tabs">${tabs.map(([k, l]) => `<button data-tab="${k}" class="${k === reviewTab ? 'on' : ''}">${l} <span class="badge soft">${k === 'all' ? all.length : all.filter(r => r.status === k).length}</span></button>`).join('')}</div>
    ${list.length ? `<div class="review-grid">${list.map(r => {
      const media = /\.(mp4|webm|mov)$/i.test(r.file) ? `<video src="${src(r)}" controls></video>` : /\.(png|jpe?g|gif|webp)$/i.test(r.file) ? `<img src="${src(r)}" loading="lazy" data-zoom="${src(r)}">` : `<a class="tag" href="${src(r)}" target="_blank">Open ${esc(r.file)}</a>`;
      return `<div class="card">${media}<div style="padding:10px 6px 4px"><div class="row nowrap">${av(r.agent)}<div style="min-width:0"><b>${esc(r.title)}</b><div class="ago">${esc(game(r.gameId)?.name || '')} · ${ago(r.at)}</div></div></div>
        ${r.note ? `<p class="muted small-t">Your note: ${esc(r.note)}</p>` : ''}
        <div class="row" style="margin-top:10px">${r.status === 'waiting' ? `<button class="small ok" data-v="approved" data-id="${r.id}">✓ Approve</button><button class="small" data-v="changes" data-id="${r.id}">Changes…</button><button class="small bad" data-v="rejected" data-id="${r.id}">Reject…</button>` : `<span class="tag ${r.status}">${r.status}</span>`}</div></div></div>`;
    }).join('')}</div>` : `<div class="empty">${reviewTab === 'waiting' ? '✓ Nothing waiting. Screenshots the agents take land here.' : 'Nothing here.'}</div>`}</div>`;
  $$('[data-tab]').forEach(b => b.onclick = () => { reviewTab = b.dataset.tab; review(); });
  $$('[data-v]').forEach(b => b.onclick = () => {
    const v = b.dataset.v;
    if (v === 'approved') return api('/api/reviews/verdict', { id: b.dataset.id, verdict: v }).then(() => toast('Approved', 'ok'));
    promptModal(v === 'changes' ? 'What should change?' : 'Why reject it?', 'Goes back to the agent as a task.', note => api('/api/reviews/verdict', { id: b.dataset.id, verdict: v, note }));
  });
  $$('[data-zoom]').forEach(i => i.onclick = () => modal(`<img class="lightbox" src="${i.dataset.zoom}">`, null, 'wide'));
  $('#approveAll') && ($('#approveAll').onclick = () => confirmModal(`Approve all ${list.length}?`, () => api('/api/reviews/approve-all', { gameId: gameFilter || null })));
}

// ---------- Games ----------
function games() {
  $('#page').innerHTML = `<div class="wrap"><div class="row"><h1>Games</h1><span class="spacer"></span><button class="primary" id="ng">+ New game</button></div>
    <p class="sub">${S.games.length} game${S.games.length === 1 ? '' : 's'} in your studio. Each has its own folder and its own Studio window, so several can be built at once.</p>
    <div class="cards">${S.games.map(g => {
      const idx = S.stages.indexOf(g.stage);
      const w = S.tasks.find(t => t.gameId === g.id && t.status === 'working');
      const open = S.tasks.filter(t => t.gameId === g.id && OPEN.includes(t.status)).length;
      const lv = LIVE[g.id]?.last;
      return `<div class="card click" data-go="#/game/${g.id}"><div class="row nowrap"><div class="gicon" style="width:44px;height:44px;font-size:18px;border-radius:12px;background:${gameColor(g)}">${esc(g.name[0])}</div><div style="min-width:0"><b style="font-size:16px">${esc(g.name)}</b><div class="row" style="margin-top:3px"><span class="tag">${STAGE_NAMES[g.stage]}</span>${g.finished ? '<span class="tag">finished</span>' : g.keepImproving ? '<span class="tag working">auto</span>' : ''}</div></div></div>
        <p class="muted small-t" style="min-height:38px">${esc((g.pitch || '').split('\n')[0]).slice(0, 140)}</p>
        <div class="prog">${S.stages.map((s, i) => `<i class="${i < idx ? 'on' : i === idx ? 'cur' : ''}"></i>`).join('')}</div>
        <div class="row muted small-t" style="margin-top:10px">${w ? `<span class="dot live"></span>${esc(agent(w.agent).name)} working` : `${open} open job${open === 1 ? '' : 's'}`}<span class="spacer"></span>${lv ? `${num(lv.playing)} playing` : ''}</div></div>`;
    }).join('')}
    <div class="card click dashed" id="newGameCard" style="display:grid;place-items:center;min-height:160px;text-align:center"><div><b>+ New game</b><p class="muted small-t">From your own idea, or pick one in Pitches.</p></div></div></div></div>`;
  bindCommon();
  $('#newGameCard').onclick = newGameModal;
  $('#ng').onclick = newGameModal;
}

/** The "Start building" card: one button for the next build step in the plan. */
function buildCard(g, doc, open) {
  const steps = doc.milestones || [];
  const at = steps.findIndex(m => m.id === g.milestone);
  const name = m => `${m.id}${m.title ? `: ${m.title}` : ''}`;
  const busy = open.some(t => ['queued', 'working', 'question'].includes(t.status));
  const btn = (m, label, main) => `<button class="${main ? 'primary' : 'small'}" data-build="${esc(m)}">${esc(label)}</button>`;
  let text, buttons = '';
  const stop = open.find(t => ['builder', 'tester'].includes(t.agent) && ['question', 'failed'].includes(t.status));
  if (stop) text = `The build is waiting for you: "${stop.title}" ${stop.status === 'failed' ? 'did not pass' : 'has a question'}. Open the Work tab to ${stop.status === 'failed' ? 'send it back or drop it' : 'answer it'}.`;
  else if (!doc.hasDesign) text = 'No plan yet. Ask the Designer to write one in the Design doc tab.';
  else if (busy) text = `${at >= 0 ? `Working on ${name(steps[at])}. ` : ''}The next step unlocks when the open jobs are finished.`;
  else if (!steps.length) { text = 'Sends the Lead the next part of the plan.'; buttons = btn('', g.milestone === undefined ? 'Start building' : 'Build the next part', true); }
  else if (at < 0) { text = `The plan has ${steps.length} steps. This starts the first one only.`; buttons = btn(steps[0].id, `Start building ${name(steps[0])}`, true); }
  else {
    const next = steps[at + 1];
    const failed = open.some(t => t.status === 'failed');
    text = failed ? `A job failed during ${name(steps[at])}. See the Work tab before you go on.` : `No open jobs for ${name(steps[at])}. Check the tester's result before you go on.`;
    const stay = btn(steps[at].id, `Keep working on ${steps[at].id}`, failed || !next);
    const go = next ? btn(next.id, `Start ${name(next)}`, !failed) : '';
    buttons = failed ? stay + go : go + stay;
  }
  return `<div class="card"><h3>Build</h3><p class="muted small-t">${esc(text)}</p><div class="row">${buttons}</div><div id="buildMsg" class="muted small-t" style="margin-top:8px"></div></div>`;
}

let gameTab = 'overview';
async function gamePage(gid) {
  const g = game(gid);
  if (!g) { location.hash = '#/games'; return; }
  const doc = await api(`/api/games/doc?id=${gid}`);
  if (route().arg !== gid) return;
  const idx = S.stages.indexOf(g.stage);
  const open = S.tasks.filter(t => t.gameId === g.id && OPEN.includes(t.status));
  const w = open.find(t => t.status === 'working');
  const waitingReviews = S.reviews.filter(r => r.gameId === g.id && r.status === 'waiting').length;
  const tabs = [['overview', 'Overview'], ['live', 'Live numbers'], ['design', 'Design doc'], ['notes', 'Notes'], ['refs', `References (${doc.references.length})`], ['work', `Work (${open.length})`]];
  $('#page').innerHTML = `<div class="wrap">
    <div class="card glow"><div class="ghead"><div class="gicon" style="background:${gameColor(g)}">${esc(g.name[0])}</div><div style="flex:1;min-width:0"><div class="muted small-t">GAME · ${esc(g.look)}</div><h1>${esc(g.name)}</h1></div>
      <div class="row"><button class="small" id="gTask">+ Task</button><button class="small" id="gLead">Ask the Lead</button>
      <button class="small" id="gFinish">${g.finished ? 'Reopen' : 'Mark finished'}</button><button class="small bad" id="gRemove">Remove</button></div></div>
      <div class="stages">${S.stages.map((s, i) => `<div class="stage ${i < idx ? 'done' : ''} ${i === idx ? 'cur' : ''}" data-stage="${s}" title="Move to ${STAGE_NAMES[s]}">${STAGE_NAMES[s]}</div>`).join('')}</div>
      <div class="row muted small-t" style="margin-top:12px">${w ? `<span class="spin"></span><b style="color:var(--text)">${esc(agent(w.agent).name)}:</b> ${esc(w.title)} · ${esc(w.lastStep || '')}` : open.length ? `${open.length} open job${open.length > 1 ? 's' : ''}` : 'Nothing running.'}${waitingReviews ? ` · <a class="link" href="#/review">${waitingReviews} to review</a>` : ''}</div>
    </div>
    <div class="tabs">${tabs.map(([k, l]) => `<button data-gtab="${k}" class="${k === gameTab ? 'on' : ''}">${l}</button>`).join('')}</div>
    <div id="gbody"></div></div>`;
  const body = $('#gbody');
  if (gameTab === 'overview') {
    body.innerHTML = `<div class="grid2"><div>
      <div class="card"><h3>Where it lives</h3>
        <label>Studio window (agents work only in the Studio window with this name)</label>
        <div class="row nowrap"><input id="fPlace" value="${esc(g.placeName)}"><button class="small" id="fFind">Find open windows</button></div>
        <div id="fStudios" class="row" style="margin-top:8px"></div>
        ${doc.lobbyName ? `<label>Lobby window (second place)</label><input id="fLobby" value="${esc(doc.lobbyName)}">` : ''}
        <label>Pitch</label><textarea id="fPitch">${esc(g.pitch)}</textarea>
        <div class="row nowrap"><div style="flex:1"><label>Look</label><select id="fLook" style="width:100%">${['Stud', 'Stylized', 'Realistic', 'Custom'].map(l => `<option ${l === g.look ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
        <div style="flex:1"><label>Art and sound budget ($)</label><input id="fBudget" type="number" min="0" value="${g.budget}"></div></div>
        <div class="row" style="margin-top:14px"><button class="primary" id="fSave">Save</button></div>
      </div>
    </div><div>
      ${buildCard(g, doc, open)}
      <div class="card"><div class="row"><h3 style="margin:0">Keep improving</h3><span class="spacer"></span><button id="fAuto" class="small ${g.keepImproving ? 'ok' : ''}">${g.keepImproving ? 'On' : 'Off'}</button></div>
        <p class="muted small-t">When on, after ${S.settings.autoQuietMinutes} quiet minutes the Lead plans the next batch for this game. Turn it off or press Mark finished to stop.</p></div>
      <div class="card"><h3>Folder</h3><code style="word-break:break-all;display:block">${esc(doc.folder)}</code></div>
      <h2>Activity</h2><div class="card feed">${FEED.filter(e => e.gameId === g.id).slice(0, 12).map(feedItem).join('') || '<div class="empty">No activity yet.</div>'}</div>
    </div></div>`;
    $('#fSave').onclick = async () => { await api('/api/games/update', { id: g.id, placeName: $('#fPlace').value, ...($('#fLobby') ? { lobbyPlaceName: $('#fLobby').value } : {}), pitch: $('#fPitch').value, look: $('#fLook').value, budget: Number($('#fBudget').value) }); toast('Saved', 'ok'); };
    $$('[data-build]').forEach(b => b.onclick = async () => {
      $$('[data-build]').forEach(x => { x.disabled = true; });
      $('#buildMsg').innerHTML = '<span class="spin"></span> Checking Studio (up to 15 seconds)…';
      let r;
      try { r = await api('/api/games/build', { id: g.id, milestone: b.dataset.build }); } catch { r = { ok: false, error: 'The dashboard did not answer. Is it still running?' }; }
      if (r.ok) { toast('Sent to the Lead', 'ok'); return gamePage(gid); }
      if (!$('#buildMsg')) return;
      $('#buildMsg').textContent = r.error || 'That did not work.';
      $$('[data-build]').forEach(x => { x.disabled = false; });
    });
    $('#fAuto').onclick = () => api('/api/games/update', { id: g.id, keepImproving: !g.keepImproving });
    $('#fFind').onclick = async () => {
      $('#fStudios').innerHTML = '<span class="spin"></span><span class="muted small-t">Looking (up to 15 seconds)…</span>';
      const r = await api('/api/studios?fresh=1');
      STUDIOS = r; renderStudioPill();
      $('#fStudios').innerHTML = r.studios.length
        ? r.studios.map(x => `<button class="small ${x.name === g.placeName ? 'ok' : ''}" data-link="${esc(x.name)}">${x.name === g.placeName ? '✓ ' : ''}Use "${esc(x.name)}"</button>`).join('') + '<span class="muted small-t">Pick this game\'s window.</span>'
        : `<span class="muted small-t">${esc(r.error || 'No Studio window found. Open a place in Roblox Studio (see Help).')}</span>`;
      $$('[data-link]').forEach(b => b.onclick = async () => { $('#fPlace').value = b.dataset.link; await api('/api/games/update', { id: g.id, placeName: b.dataset.link }); toast(`Linked to "${b.dataset.link}"`, 'ok'); });
    };
  } else if (gameTab === 'live') {
    await liveDetail(g, body);
  } else if (gameTab === 'design' || gameTab === 'notes') {
    const text = gameTab === 'design' ? doc.design : doc.notes;
    body.innerHTML = `<div class="doc">${md(text)}</div>
      <div class="row" style="margin-top:12px">${gameTab === 'design' ? `<button class="small primary" id="writeDesign">Ask the Designer to ${doc.design.length < 80 ? 'write' : 'update'} it</button>` : ''}<span class="muted small-t">File: ${esc(doc.folder)}/${gameTab === 'design' ? 'design.md' : 'NOTES.md'}</span></div>`;
    $('#writeDesign') && ($('#writeDesign').onclick = () => newTaskModal({ agent: 'designer', gameId: g.id, title: doc.design.length < 80 ? 'Write the design doc' : 'Update the design doc' }));
  } else if (gameTab === 'refs') {
    body.innerHTML = `<p class="sub">Screenshots, a video, or a doc of the game this one should look and play like. Agents can't play other games: what you show them is what they see. Best: 10-30 screenshots of every screen that matters, and a 3-10 minute video from the start.</p>
      <div class="drop" id="drop">Drop files here, or <label style="display:inline;color:var(--accent2);cursor:pointer;margin:0">pick files<input type="file" id="pick" multiple hidden></label>. <kbd>⌘V</kbd> pastes a screenshot.</div>
      <div class="review-grid" style="margin-top:14px">${doc.references.map(f => /\.(png|jpe?g|gif|webp)$/i.test(f) ? `<div class="card"><img src="/files/${g.id}/references/${encodeURIComponent(f)}" data-zoom="/files/${g.id}/references/${encodeURIComponent(f)}"><div class="muted small-t" style="padding:6px 4px 0">${esc(f)}</div></div>` : `<div class="card"><a class="tag" href="/files/${g.id}/references/${encodeURIComponent(f)}" target="_blank">${esc(f)}</a></div>`).join('')}</div>`;
    const upload = async files => { for (const f of files) { const data = await toB64(f); await api('/api/games/reference', { id: g.id, name: f.name || `paste-${Date.now()}.png`, data }); } toast(`Added ${files.length} file${files.length > 1 ? 's' : ''}`, 'ok'); gamePage(gid); };
    const drop = $('#drop');
    drop.ondragover = e => { e.preventDefault(); drop.classList.add('over'); };
    drop.ondragleave = () => drop.classList.remove('over');
    drop.ondrop = e => { e.preventDefault(); upload([...e.dataTransfer.files]); };
    $('#pick').onchange = e => upload([...e.target.files]);
    document.onpaste = e => { if (route().page === 'game' && gameTab === 'refs' && e.clipboardData.files.length) upload([...e.clipboardData.files]); };
    $$('[data-zoom]').forEach(i => i.onclick = () => modal(`<img class="lightbox" src="${i.dataset.zoom}">`, null, 'wide'));
  } else {
    body.innerHTML = open.length ? open.map(taskCard).join('') : '<div class="empty">No open work for this game.</div>';
  }
  bindCommon();
  $$('[data-gtab]').forEach(b => b.onclick = () => { gameTab = b.dataset.gtab; gamePage(gid); });
  $$('[data-stage]').forEach(b => b.onclick = () => confirmModal(`Move ${g.name} to "${STAGE_NAMES[b.dataset.stage]}"?`, () => api('/api/games/update', { id: g.id, stage: b.dataset.stage })));
  $('#gTask').onclick = () => newTaskModal({ gameId: g.id });
  $('#gLead').onclick = () => { gameFilter = g.id; localStorage.setItem('gameFilter', g.id); location.hash = '#/team/lead'; load(); };
  $('#gFinish').onclick = () => api('/api/games/update', { id: g.id, finished: !g.finished, keepImproving: g.finished ? g.keepImproving : false });
  $('#gRemove').onclick = () => confirmModal(`Remove ${g.name} from the dashboard? Its folder stays on disk.`, async () => { await api('/api/games/remove', { id: g.id }); location.hash = '#/games'; });
}
const toB64 = f => new Promise(r => { const fr = new FileReader(); fr.onload = () => r(String(fr.result).split(',')[1]); fr.readAsDataURL(f); });

// ---------- Pitches ----------
let pitchTab = 'waiting', pitchKinds = new Set(), pitchView = 'cards';
function pitches() {
  const all = (S.pitches || []).slice().reverse();
  const hunting = S.tasks.filter(t => t.agent === 'scout' && ['queued', 'working'].includes(t.status));
  const tabs = [['waiting', 'Needs your decision'], ['changes', 'Being reworked'], ['approved', 'Approved'], ['declined', 'Declined']];
  const list = all.filter(p => p.status === pitchTab).sort((a, b) => pitchTab === 'waiting' ? (Number(b.total) || 0) - (Number(a.total) || 0) : 0);
  $('#page').innerHTML = `<div class="wrap"><div class="row"><h1>Pitches</h1><span class="spacer"></span>${list.length > 1 ? `<button class="small" id="pView">${pitchView === 'cards' ? 'Compare side by side' : 'Card view'}</button>` : ''}<button class="small" id="pIdea">Score my idea</button></div>
    <p class="sub">The Scout pitches games that follow what's working on Roblox right now. Nothing gets built until you approve one.</p>
    <div class="card"><b>What should the Scout look for?</b> <span class="muted small-t">Pick any, or none for "whatever is working".</span>
      <div class="row" style="margin-top:10px">${GENRES.map(k => `<span class="chip ${pitchKinds.has(k) ? 'on' : ''}" data-kind="${esc(k)}">${esc(k)}</span>`).join('')}</div>
      <label>Anything else?</label><input id="pNote" placeholder="e.g. follow the biggest hit right now · something kids and adults both play · cheap to build">
      <label>Games you like or want something like (optional, one per line)</label><textarea id="pLikes" rows="2" placeholder="Game names or roblox.com links"></textarea>
      <div class="row" style="margin-top:12px"><label class="row" style="margin:0;color:var(--text)"><input type="checkbox" id="pGrow" checked style="width:auto"> Must follow a game that's growing</label>
        <label class="row" style="margin:0;color:var(--text)"><input type="checkbox" id="pEarn" checked style="width:auto"> Must follow a game that earns</label>
        <span class="spacer"></span><button class="primary" id="pHunt" ${hunting.length ? 'disabled' : ''}>${hunting.length ? 'Scout is hunting…' : '🔍 Find my next game'}</button></div>
      ${hunting.length ? `<div class="row muted small-t" style="margin-top:10px"><span class="spin"></span>${esc(hunting[0].lastStep || 'Waiting to start')}</div>` : ''}
    </div>
    <div class="tabs">${tabs.map(([k, l]) => `<button data-ptab="${k}" class="${k === pitchTab ? 'on' : ''}">${l} <span class="badge soft">${all.filter(p => p.status === k).length}</span></button>`).join('')}</div>
    <div id="plist">${list.length ? (pitchView === 'compare' && list.length > 1 ? compareTable(list) : list.map(pitchCard).join('')) : `<div class="empty">${pitchTab === 'waiting' ? 'No pitches yet. Press Find my next game.' : 'Nothing here.'}</div>`}</div></div>`;
  $$('[data-kind]').forEach(c => c.onclick = () => { pitchKinds.has(c.dataset.kind) ? pitchKinds.delete(c.dataset.kind) : pitchKinds.add(c.dataset.kind); c.classList.toggle('on'); });
  $$('[data-ptab]').forEach(b => b.onclick = () => { pitchTab = b.dataset.ptab; pitches(); });
  $('#pView') && ($('#pView').onclick = () => { pitchView = pitchView === 'cards' ? 'compare' : 'cards'; pitches(); });
  $('#pHunt').onclick = async () => {
    await api('/api/pitches/hunt', { kinds: [...pitchKinds], note: $('#pNote').value.trim(), likes: $('#pLikes').value.trim(), mustGrow: $('#pGrow').checked, mustEarn: $('#pEarn').checked });
    toast('The Scout is on it. Pitches land here (takes a few minutes).', 'ok');
  };
  $('#pIdea').onclick = () => promptModal('Score my idea', 'Describe your idea and the hit it follows. The Scout scores it and writes a full pitch.', v => api('/api/pitches/idea', { text: v }));
  $$('[data-pv]').forEach(b => b.onclick = () => pitchVerdict(b.dataset.id, b.dataset.pv));
  bindCommon();
}
const scoreClass = n => n >= 7 ? 'hi' : n >= 5 ? 'mid' : 'lo';
function pitchCard(p) {
  const sc = p.scores || {};
  const names = { demand: 'Demand', competition: 'Room to compete', money: 'Money', firstFive: 'First 5 minutes', buildSize: 'Easy to build' };
  const field = (k, l) => p[k] ? `<div><div class="k">${l}</div>${esc(p[k])}</div>` : '';
  return `<div class="card pitch" style="margin-bottom:14px">
    <div class="pitch-top"><div class="score ${scoreClass(Number(p.total) || 0)}">${p.total ?? '–'}</div>
      <div style="flex:1;min-width:0"><div class="row"><h3 style="margin:0">${esc(p.title)}</h3>${p.look ? `<span class="tag">${esc(p.look)}</span>` : ''}<span class="tag ${p.status}">${p.status}</span><span class="spacer"></span><span class="muted small-t">${ago(p.at)}</span></div>
        <div style="margin:4px 0 8px">${esc(p.hook)}</div>
        ${p.basedOn ? `<div class="muted small-t">Follows <b style="color:var(--text)">${esc(p.basedOn)}</b>${p.basedOnPlayers ? ` · ${esc(p.basedOnPlayers)}` : ''}</div>` : ''}</div>
      ${Object.keys(sc).length ? `<div class="bars" style="width:300px">${Object.entries(names).filter(([k]) => sc[k] != null).map(([k, l]) => `<div class="bar">${l}<i><b style="width:${Number(sc[k]) * 10}%"></b></i><span>${sc[k]}</span></div>`).join('')}</div>` : ''}
    </div>
    <div class="kv">${field('different', "What's ours")}${field('howItPlays', 'How it plays')}${field('first60', 'First 60 seconds')}${field('goal10', 'Goal at 10-15 minutes')}${field('money', 'How it makes money')}${field('clip', 'The clip moment')}${field('icon', 'Icon')}
      ${(p.risks || []).length ? `<div><div class="k">Risks</div>${p.risks.map(r => `• ${esc(r)}`).join('<br>')}</div>` : ''}</div>
    ${(p.evidence || []).length ? `<details style="padding:10px 20px;border-top:1px solid var(--line)"><summary class="muted small-t" style="cursor:pointer">Evidence (${p.evidence.length})</summary><div class="small-t" style="margin-top:6px">${p.evidence.map(e => md(`- ${e}`)).join('')}</div></details>` : ''}
    ${p.status === 'waiting' ? `<div class="pitch-foot"><button class="primary small" data-pv="approve" data-id="${p.id}">✓ Approve & start</button><button class="small" data-pv="edit" data-id="${p.id}">Edit & approve…</button><button class="small" data-pv="changes" data-id="${p.id}">Request changes…</button><button class="small bad" data-pv="decline" data-id="${p.id}">Decline</button></div>`
      : p.gameId && game(p.gameId) ? `<div class="pitch-foot"><a class="link" href="#/game/${p.gameId}">Open the game →</a></div>` : p.note ? `<div class="pitch-foot muted small-t">Your note: ${esc(p.note)}</div>` : ''}
  </div>`;
}
function compareTable(list) {
  const rows = [['Hook', p => esc(p.hook)], ['Follows', p => esc(`${p.basedOn || ''}${p.basedOnPlayers ? ` (${p.basedOnPlayers})` : ''}`)], ["What's ours", p => esc(p.different)], ['Score', p => `<b>${p.total ?? '–'}</b>/10`],
    ['Demand', p => p.scores?.demand ?? '–'], ['Room to compete', p => p.scores?.competition ?? '–'], ['Money', p => p.scores?.money ?? '–'], ['Easy to build', p => p.scores?.buildSize ?? '–'],
    ['Makes money by', p => esc(p.money)], ['Biggest risk', p => esc((p.risks || [])[0] || '')],
    ['', p => `<button class="primary small" data-pv="approve" data-id="${p.id}">Approve</button>`]];
  return `<div style="overflow-x:auto"><table class="cmp"><tr><th></th>${list.map(p => `<th>${esc(p.title)}</th>`).join('')}</tr>${rows.map(([l, f]) => `<tr><td>${l}</td>${list.map(p => `<td>${f(p)}</td>`).join('')}</tr>`).join('')}</table></div>`;
}
function pitchVerdict(id, v) {
  const p = S.pitches.find(x => x.id === id);
  if (v === 'approve') return confirmModal(`Start "${p.title}"? This makes the game and the Designer writes its design doc.`, async () => { const r = await api('/api/pitches/verdict', { id, verdict: 'approve' }); toast('Game started', 'ok'); if (r?.gameId) location.hash = `#/game/${r.gameId}`; });
  if (v === 'edit') return modal(`<h3>Edit & approve</h3><label>Game name</label><input id="eName" value="${esc(p.title)}"><label>Changes for the Designer</label><textarea id="eNote" placeholder="e.g. make it about sharks instead, add a trading system"></textarea>
    <div class="modal-actions"><button data-close>Cancel</button><button class="primary" id="eOk">Approve & start</button></div>`, close => { $('#eOk').onclick = async () => { const r = await api('/api/pitches/verdict', { id, verdict: 'approve', name: $('#eName').value.trim() || p.title, note: $('#eNote').value.trim() }); close(); toast('Game started', 'ok'); if (r?.gameId) location.hash = `#/game/${r.gameId}`; }; });
  if (v === 'changes') return promptModal('What should change in this pitch?', 'The Scout reworks it and sends it back.', note => api('/api/pitches/verdict', { id, verdict: 'changes', note }));
  return api('/api/pitches/verdict', { id, verdict: 'decline' }).then(() => toast('Declined'));
}

// ---------- Live numbers ----------
async function live(arg) {
  const linked = S.games.filter(g => g.universeId);
  const pick = arg || gameFilter || linked[0]?.id || '';
  $('#page').innerHTML = `<div class="wrap"><div class="row"><h1>Live numbers</h1><span class="spacer"></span><span class="muted small-t">${S.liveFetchedAt ? `updated ${ago(S.liveFetchedAt)}` : ''}</span><button class="small" id="lRefresh">↻ Refresh numbers</button></div>
    <p class="sub">Every game on Roblox: its numbers over time and what needs attention. Quiet is normal: most days need no action. Going public, prices and ads stay with you.</p>
    <div class="cards">${S.games.map(g => {
      const L = LIVE[g.id] || {};
      const att = L.attention?.length || 0;
      return `<div class="card click ${g.id === pick ? 'glow' : ''}" data-go="#/live/${g.id}"><div class="row nowrap"><b>${esc(g.name)}</b><span class="spacer"></span>${g.universeId ? att ? `<span class="badge warn">${att}</span>` : '<span class="tag done">quiet</span>' : '<span class="tag">not linked</span>'}</div>
        ${g.universeId ? `<div class="row" style="margin-top:8px"><div><div style="font-size:22px;font-weight:750">${num(L.last?.playing)}</div><div class="muted small-t">playing now</div></div><span class="spacer"></span>${spark(L.spark || [])}</div>` : '<div class="muted small-t" style="margin-top:8px">Link it after you publish from Studio.</div>'}</div>`;
    }).join('') || '<div class="empty">No games yet.</div>'}</div>
    <div id="ldetail" style="margin-top:20px"></div></div>`;
  $('#lRefresh').onclick = async () => { toast('Fetching from Roblox…'); await api('/api/live/refresh', {}); await loadLive(); toast('Numbers updated', 'ok'); };
  bindCommon();
  const g = game(pick);
  if (g) { $('#ldetail').innerHTML = `<h2>${esc(g.name)}</h2><div id="lbody"></div>`; await liveDetail(g, $('#lbody')); }
}
function spark(vals) {
  if (vals.length < 2) return '';
  const max = Math.max(...vals, 1), w = 110, h = 34;
  const pts = vals.map((v, i) => `${(i / (vals.length - 1)) * w},${h - (v / max) * (h - 4) - 2}`).join(' ');
  return `<svg width="${w}" height="${h}"><polyline points="${pts}" fill="none" stroke="#7c6cff" stroke-width="2"/></svg>`;
}
function lineChart(snaps) {
  if (snaps.length < 2) return '<div class="empty">Not enough data yet: numbers are saved every 30 minutes.</div>';
  const vals = snaps.map(s => s.playing), max = Math.max(...vals, 1), W = 900, H = 180, P = 30;
  const x = i => P + (i / (snaps.length - 1)) * (W - P - 10), y = v => H - 22 - (v / max) * (H - 40);
  const pts = vals.map((v, i) => `${x(i)},${y(v)}`).join(' ');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
    <defs><linearGradient id="gf" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7c6cff" stop-opacity=".35"/><stop offset="1" stop-color="#7c6cff" stop-opacity="0"/></linearGradient></defs>
    <line x1="${P}" x2="${W - 10}" y1="${y(max)}" y2="${y(max)}" stroke="#232a37"/><line x1="${P}" x2="${W - 10}" y1="${y(0)}" y2="${y(0)}" stroke="#232a37"/>
    <text x="0" y="${y(max) + 4}" fill="#8a93a8" font-size="11">${num(max)}</text><text x="0" y="${y(0) + 4}" fill="#8a93a8" font-size="11">0</text>
    <polygon points="${x(0)},${y(0)} ${pts} ${x(vals.length - 1)},${y(0)}" fill="url(#gf)"/><polyline points="${pts}" fill="none" stroke="#7c6cff" stroke-width="2.2"/>
    <text x="${P}" y="${H - 4}" fill="#8a93a8" font-size="11">${new Date(snaps[0].at).toLocaleString()}</text><text x="${W - 10}" y="${H - 4}" fill="#8a93a8" font-size="11" text-anchor="end">${new Date(snaps[snaps.length - 1].at).toLocaleString()}</text></svg>`;
}
async function liveDetail(g, el) {
  if (!g.universeId) {
    el.innerHTML = `<div class="card"><h3>Link ${esc(g.name)} to its Roblox page</h3><p class="muted">After you publish the game from Studio, open its page on roblox.com and copy the link from your browser's address bar.</p>
      <div class="row nowrap"><input id="lLink" placeholder="https://www.roblox.com/games/1234567890/..."><button class="primary" id="lGo">Link</button></div><div id="lErr" class="muted small-t" style="margin-top:6px"></div></div>`;
    $('#lGo').onclick = async () => { const r = await api('/api/live/link', { gameId: g.id, link: $('#lLink').value.trim() }); if (!r.ok) { $('#lErr').textContent = r.error; return; } toast('Linked. Numbers are saved every 30 minutes.', 'ok'); await loadLive(); load(); };
    return;
  }
  const d = await api(`/api/live?game=${g.id}`);
  const last = d.snapshots[d.snapshots.length - 1] || {};
  const T = d.targets, m = d.manual;
  const tile = (k, v, t, good) => `<div class="tile ${good == null ? '' : good ? 'good' : 'badv'}"><div class="k">${k}</div><div class="v">${v}</div><div class="t">${t}</div></div>`;
  const mTile = key => { const t = T[key], v = m[key]; const has = v !== undefined && v !== ''; return tile(t.label, has ? `${v}${t.unit}` : '—', `target ${t.target}${t.unit}+`, has ? Number(v) >= t.target : null); };
  el.innerHTML = `
    <div class="card"><div class="row"><h3 style="margin:0">Brought to your attention</h3><span class="spacer"></span><button class="small" id="lAsk">Ask Liveops to review</button></div>
      ${d.attention.length ? d.attention.map(a => `<div class="att"><span class="dot ${a.level >= 2 ? 'warn' : ''}" style="margin-top:7px"></span><div>${esc(a.text)}</div></div>`).join('') : '<div class="empty">✓ Nothing needs attention. Quiet is the normal state.</div>'}</div>
    <h2>Right now <span class="muted" style="text-transform:none;letter-spacing:0">from Roblox, ${ago(last.at)}</span></h2>
    <div class="tiles">${tile('Playing now', num(last.playing), 'players in the game')}${tile('Visits', num(last.visits), 'all time')}${tile('Like ratio', last.likeRatio != null ? `${last.likeRatio}%` : '—', `target ${T.likeRatio.target}%+ · ${num((last.upVotes || 0) + (last.downVotes || 0))} votes`, last.likeRatio != null ? last.likeRatio >= T.likeRatio.target : null)}${tile('Favorites', num(last.favorites), 'all time')}</div>
    <h2>Players over time</h2><div class="card">${lineChart(d.snapshots)}</div>
    <h2>From Creator Hub <span class="muted" style="text-transform:none;letter-spacing:0">(Roblox keeps these private: copy them from create.roblox.com > your game > Analytics)</span></h2>
    <div class="tiles">${mTile('d1')}${mTile('d7')}${mTile('session')}${mTile('payers')}</div>
    <div class="row" style="margin-top:10px"><button class="small" id="lManual">Update these numbers</button>${m.at ? `<span class="muted small-t">last updated ${ago(m.at)}</span>` : ''}</div>
    <h2>Fix ledger</h2><div class="card"><p class="muted small-t" style="margin-top:0">Every fix gets a reason and a 72-hour check, so you learn what works.</p>
      ${d.fixes.length ? d.fixes.slice().reverse().map(f => `<div class="att"><span class="tag ${f.result ? (f.result === 'worked' ? 'done' : 'failed') : 'waiting'}">${f.result || (Date.now() >= Date.parse(f.checkAt) ? 'check now' : `check ${new Date(f.checkAt).toLocaleDateString()}`)}</span><div style="flex:1"><b>${esc(f.text)}</b>${f.why ? `<div class="muted small-t">Why: ${esc(f.why)}</div>` : ''}<div class="muted small-t">${ago(f.at)}</div></div>
        ${f.result ? '' : `<button class="small ok" data-fix="${f.id}" data-r="worked">Worked</button><button class="small bad" data-fix="${f.id}" data-r="didn't work">Didn't</button>`}</div>`).join('') : '<div class="empty">No fixes yet.</div>'}
      <div class="row" style="margin-top:10px"><button class="small" id="lFix">+ Log a fix</button></div></div>`;
  $('#lAsk').onclick = async () => { await api('/api/tasks', { agent: 'liveops', gameId: g.id, title: 'Review the live numbers', brief: `Numbers now: ${JSON.stringify(last)}. Creator Hub numbers: ${JSON.stringify(m)}. Fix ledger: ${JSON.stringify(d.fixes)}. List what needs attention (most urgent first) and hand out fixes as tasks.` }); toast('Liveops is on it', 'ok'); };
  $('#lManual').onclick = () => modal(`<h3>Numbers from Creator Hub</h3><p class="muted small-t">create.roblox.com > Creations > your game > Analytics. Leave a box empty if you don't know it.</p>
    <div class="grid3" style="grid-template-columns:1fr 1fr">${Object.entries({ d1: 'Day-1 return (%)', d7: 'Day-7 return (%)', session: 'Avg session (minutes)', payers: 'Paying players (%)' }).map(([k, l]) => `<div><label>${l}</label><input id="m_${k}" type="number" step="0.1" value="${esc(m[k] ?? '')}"></div>`).join('')}</div>
    <div class="modal-actions"><button data-close>Cancel</button><button class="primary" id="mOk">Save</button></div>`, close => { $('#mOk').onclick = async () => { const values = {}; for (const k of ['d1', 'd7', 'session', 'payers']) values[k] = $(`#m_${k}`).value; await api('/api/live/manual', { gameId: g.id, values }); close(); toast('Saved', 'ok'); render(); }; });
  $('#lFix').onclick = () => modal(`<h3>Log a fix</h3><label>What did you change?</label><input id="fxT" placeholder="e.g. made the first reward come at 2 minutes instead of 6"><label>Why should it help?</label><input id="fxW" placeholder="e.g. 40% of new players left before the first reward">
    <div class="modal-actions"><button data-close>Cancel</button><button class="primary" id="fxOk">Log it</button></div>`, close => { $('#fxOk').onclick = async () => { if (!$('#fxT').value.trim()) return; await api('/api/live/fix', { gameId: g.id, text: $('#fxT').value.trim(), why: $('#fxW').value.trim() }); close(); render(); }; });
  $$('[data-fix]').forEach(b => b.onclick = async () => { await api('/api/live/fix-result', { gameId: g.id, id: b.dataset.fix, result: b.dataset.r }); render(); });
}

// ---------- Help ----------
async function help() {
  $('#page').innerHTML = `<div class="wrap"><h1>Help</h1><p class="sub">Start here, then the basics. Ask the Lead anything: it knows your whole studio.</p><div class="card"><div class="row"><span class="spin"></span><span class="muted">Checking your setup…</span></div></div></div>`;
  const list = await api('/api/help');
  if (route().page !== 'help') return;
  const done = list.filter(x => x.done).length;
  const guides = [
    ['How a game gets made', `| Step | Who | You |\n|---|---|---|\n| 1. Pitch | Scout | Pick one on Pitches |\n| 2. Design | Designer | Answer its questions, approve design.md |\n| 3. First build | Builder, then Tester | Try it in Studio when asked |\n| 4. Full build | Builder, Tester | Review screenshots |\n| 5. Polish | Builder, Liveops (icon, thumbnails) | Approve the art |\n| 6. Publish | You | Publish from Studio, make it public in Creator Hub |\n| 7. Live | Liveops | Ads and prices stay yours |`],
    ['Talking to your agents', '- **Lead** is your main chat. Say what you want and why; it hands work to the right agent.\n- **Question cards** on Home: pick an answer and the work carries on.\n- **Tasks** come back to you: press **Looks good**, **Send back** with a note, or **Drop**.\n- End a message with **"make sure the agents know"** to set a lasting rule.\n- Show, don\'t describe: add screenshots to a game\'s **References**.'],
    ['Running several games at once', '- Each game has its own folder and needs its **own Studio window** with its own place open.\n- On the game page press **Find open windows** and pick that game\'s window.\n- Only one job per game runs at a time. **Settings > Agents at once** sets the total (2 on Claude Pro, 3 on Max).'],
    ['Publishing', '- Agents save the place in Studio. They never publish.\n- When you want it live: in Studio, **File > Publish to Roblox**. Then make it public in **Creator Hub**.\n- Then link it on **Live numbers** with its roblox.com link.'],
    ['When something goes wrong', '- **Studio not linked** (top bar): open a place in Studio, check Assistant > … > Manage MCP Servers is on. The link takes a few seconds.\n- **An agent seems stuck**: open **Tasks**, press Stop, then Send back with a note.\n- **Agents wait and won\'t start**: check **Pause all**, and your Claude plan\'s limit (it resets by itself).\n- Anything else: ask the Lead, with a screenshot.'],
    ['Words you\'ll see', '- **Place**: one world in Studio. **Experience**: Roblox\'s word for a game.\n- **Creator Hub**: create.roblox.com, where you manage games and see analytics.\n- **D1 / D7**: share of new players who come back the next day / a week later.\n- **Pitch**: a game idea with the evidence behind it.'],
  ];
  $('#page').innerHTML = `<div class="wrap" style="max-width:900px"><h1>Help</h1><p class="sub">Start here, then the basics. Ask the Lead anything: it knows your whole studio.</p>
    <div class="card glow"><div class="row"><h3 style="margin:0">From zero to your whole studio</h3><span class="spacer"></span><b>${done} of ${list.length}</b><button class="small ghost" id="hRe">↻ Check again</button></div>
      <div class="progress" style="margin:12px 0 6px"><b style="width:${Math.round(done / list.length * 100)}%"></b></div>
      ${list.map((x, i) => `<div class="check"><span class="tick ${x.done ? 'on' : ''}">${x.done ? '✓' : i + 1}</span><div><b style="${x.done ? 'color:var(--dim);text-decoration:line-through' : ''}">${esc(x.title)}</b>${x.done ? '' : `<div class="muted small-t">${esc(x.how)}</div>`}</div></div>`).join('')}</div>
    <h2>The basics</h2>${guides.map(([t, b]) => `<details class="guide"><summary>${esc(t)}</summary><div class="doc" style="border:0;padding:8px 0 0;background:none">${md(b)}</div></details>`).join('')}
    <div class="card" style="margin-top:14px"><div class="row"><b>Still stuck?</b><span class="muted">Ask the Lead.</span><span class="spacer"></span><button class="primary small" data-go="#/team/lead">Open the Lead chat</button></div></div></div>`;
  $('#hRe').onclick = () => { loadStudios(); help(); };
  bindCommon();
}

// ---------- Settings ----------
async function settings() {
  const [rules] = await Promise.all([api('/api/rules')]);
  if (route().page !== 'settings') return;
  const st = S.settings;
  const spent = S.tasks.reduce((a, t) => a + (t.cost || 0), 0);
  $('#page').innerHTML = `<div class="wrap" style="max-width:1000px"><h1>Settings</h1><p class="sub">Studio folder: <code>${esc(S.studio)}</code></p>
    <h2>Roblox Studio windows</h2><div class="card" id="studioList"><div class="row"><span class="spin"></span><span class="muted">Looking (up to 15 seconds)…</span></div></div>
    <h2>Codex account usage</h2><div class="card">
      <div id="codexMeter">${codexMeter()}</div>
      <button class="small" id="refreshUsage" style="margin-top:12px">Refresh usage</button>
    </div>
    <h2>How your agents work</h2><div class="card">
      <label for="sProvider">Agent provider</label><select id="sProvider">${Object.entries(providerLabels).map(([key, label]) => `<option value="${key}" ${key === st.provider ? 'selected' : ''}>${label}</option>`).join('')}</select>
      <p class="muted small-t">With backup enabled, jobs switch when the first provider hits a usage limit. New jobs return to your first choice after reset. If both are out, the queue waits.</p>
      <div class="grid3"><div><label>Agents at once</label><input id="sMax" type="number" min="1" max="6" value="${st.maxAgents}"></div>
      <div><label>Claude model (blank uses default)</label><input id="sModel" value="${esc(st.model)}"></div>
      <div><label>Keep improving: quiet minutes before next batch</label><input id="sQuiet" type="number" min="5" value="${st.autoQuietMinutes}"></div></div>
      <div class="row" style="margin-top:14px"><button class="primary" id="sSave">Save</button><span class="muted small-t">Jobs · Claude $${spent.toFixed(2)} · Codex ${num(S.tasks.reduce((n,t) => n + (t.codexTokens || 0), 0))} tokens including cached input</span></div></div>
    <h2>Rules your agents always follow</h2><div class="card"><p class="muted small-t" style="margin-top:0">Also set from the Lead chat: end a message with "make sure the agents know".</p>
      <div class="row"><label style="margin:0">Rules for</label><select id="rAgent">${['all', ...S.agents.map(a => a.id)].map(a => `<option value="${a}">${a === 'all' ? 'Every agent' : esc(agent(a).name)}</option>`).join('')}</select></div>
      <textarea id="rText" rows="8" style="margin-top:10px" placeholder="- One rule per line"></textarea><div class="row" style="margin-top:10px"><button id="rSave">Save rules</button></div></div>
    <h2>Your agents</h2><div class="cards">${S.agents.map(a => `<div class="card click" data-go="#/team/${a.id}"><div class="row">${av(a.id, true)}<b>${esc(a.name)}</b></div><p class="muted small-t">${esc(a.does)}</p></div>`).join('')}</div></div>`;
  bindCommon();
  $('#refreshUsage').onclick = async e => {
    const button = e.currentTarget;
    button.disabled = true;
    try {
      const result = await api('/api/usage/refresh', {});
      if (!result.ok) toast('Could not refresh Codex usage', 'bad');
      await load();
    } finally { button.disabled = false; }
  };
  $('#sSave').onclick = async () => { await api('/api/settings', { provider: $('#sProvider').value, maxAgents: Number($('#sMax').value), model: $('#sModel').value.trim(), autoQuietMinutes: Number($('#sQuiet').value) }); toast('Saved', 'ok'); };
  const showRules = () => { $('#rText').value = rules[$('#rAgent').value] || ''; };
  $('#rAgent').onchange = showRules; showRules();
  $('#rSave').onclick = async () => { await api('/api/rules', { agent: $('#rAgent').value, text: $('#rText').value }); rules[$('#rAgent').value] = $('#rText').value; toast('Rules saved', 'ok'); };
  const r = await api('/api/studios?fresh=1');
  STUDIOS = r; renderStudioPill();
  const el = $('#studioList');
  if (el) el.innerHTML = r.studios.length ? r.studios.map(x => `<div class="check"><span class="dot live" style="margin-top:7px"></span><div><b>${esc(x.name)}</b><div class="muted small-t">${esc(x.mode)} mode${x.persistedToCloud ? '' : ' · not published yet'}${S.games.find(g => g.placeName === x.name) ? ` · used by ${esc(S.games.find(g => g.placeName === x.name).name)}` : ' · not linked to a game'}</div></div></div>`).join('')
    : `<div class="muted">${esc(r.error || 'None found. Open a place in Roblox Studio and turn on Assistant > … > Manage MCP Servers > "Enable Studio as MCP server".')}</div>`;
}

// ---------- modals ----------
function modal(html, bind, cls = '') {
  $('#modalCard').className = `modal-card ${cls}`;
  $('#modalCard').innerHTML = html;
  $('#modal').classList.remove('hidden');
  const close = () => $('#modal').classList.add('hidden');
  $('#modal').onclick = e => { if (e.target.id === 'modal') close(); };
  $$('[data-close]').forEach(b => b.onclick = close);
  bind?.(close);
}
function promptModal(title, hint, onOk) {
  modal(`<h3>${esc(title)}</h3><p class="muted small-t">${esc(hint)}</p><textarea id="pv"></textarea><div class="modal-actions"><button data-close>Cancel</button><button class="primary" id="pok">Send</button></div>`, close => {
    $('#pv').focus();
    const go = async () => { const v = $('#pv').value.trim(); if (v) { await onOk(v); close(); toast('Sent', 'ok'); } };
    $('#pok').onclick = go;
    $('#pv').onkeydown = e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) go(); };
  });
}
function confirmModal(text, onOk) {
  modal(`<h3>${esc(text)}</h3><div class="modal-actions"><button data-close>Cancel</button><button class="primary" id="cok">Yes</button></div>`, close => { $('#cok').focus(); $('#cok').onclick = () => { onOk(); close(); }; });
}
function newTaskModal(pre = {}) {
  const gid = pre.gameId ?? gameFilter;
  modal(`<h3>New task</h3><p class="muted small-t">One job for one agent. Not sure who? Pick the Lead.</p>
    <label>Agent</label><select id="tAgent" style="width:100%">${S.agents.map(a => `<option value="${a.id}" ${a.id === (pre.agent || 'lead') ? 'selected' : ''}>${esc(a.name)}: ${esc(a.does)}</option>`).join('')}</select>
    <label>Game</label><select id="tGame" style="width:100%"><option value="">Studio-wide (no game)</option>${S.games.map(g => `<option value="${g.id}" ${g.id === gid ? 'selected' : ''}>${esc(g.name)}</option>`).join('')}</select>
    <label>What to do</label><input id="tTitle" value="${esc(pre.title || '')}" placeholder="e.g. Make the shop buttons bigger on phones">
    <label>Details (optional)</label><textarea id="tBrief" placeholder="Why, and what good looks like"></textarea>
    <div class="modal-actions"><button data-close>Cancel</button><button class="primary" id="tok">Queue it</button></div>`, close => {
    $('#tTitle').focus();
    $('#tok').onclick = async () => {
      if (!$('#tTitle').value.trim()) return;
      await api('/api/tasks', { agent: $('#tAgent').value, gameId: $('#tGame').value || null, title: $('#tTitle').value.trim(), brief: $('#tBrief').value.trim() });
      close(); toast('Queued', 'ok');
    };
  });
}
async function newGameModal() {
  const plans = await api('/api/plans').catch(() => []);
  modal(`<h3>New game</h3><p class="muted small-t">Makes the game's folder with tools and save system ready. Want ideas first? Use <a class="link" href="#/pitches" data-close>Pitches</a>.</p>
    <label>Name</label><input id="gName" placeholder="e.g. Sky Fishing Isles">
    <label>Pitch: one line, plus the hit it follows</label><textarea id="gPitch" placeholder="Catch fish on floating islands, sell them, upgrade your rod and boat. Follows the biggest fishing hit's loop."></textarea>
    <label>Look</label><select id="gLook" style="width:100%"><option>Stud</option><option>Stylized</option><option>Realistic</option><option>Custom</option></select>
    <label>Plan</label><select id="gPlan" style="width:100%"><option value="">No plan yet</option>${plans.map(p => `<option value="${esc(p.file)}">Use: ${esc(p.title)}</option>`).join('')}</select>
    <label class="row" style="color:var(--text)"><input type="checkbox" id="gTwo" style="width:auto"> Two places: a lobby, and a separate place for each run</label>
    <label class="row" id="gDesignRow" style="color:var(--text)"><input type="checkbox" id="gDesign" checked style="width:auto"> Ask the Designer to write the design doc now</label>
    <div class="modal-actions"><button data-close>Cancel</button><button class="primary" id="gok">Create</button></div>`, close => {
    $('#gName').focus();
    $('#gPlan').onchange = () => { $('#gDesignRow').style.display = $('#gPlan').value ? 'none' : ''; };
    $('#gok').onclick = async () => {
      const name = $('#gName').value.trim();
      if (!name) return;
      const g = await api('/api/games', { name, pitch: $('#gPitch').value.trim(), look: $('#gLook').value, plan: $('#gPlan').value, twoPlaces: $('#gTwo').checked });
      if (!g?.id) return toast(g?.error || 'Could not create the game', 'bad');
      if (!$('#gPlan').value && $('#gDesign').checked) await api('/api/tasks', { agent: 'designer', gameId: g.id, title: 'Write the design doc', brief: 'Write design.md from the pitch.' });
      close(); toast(`${name} created`, 'ok');
      await load(); // the game page needs the new game in S
      location.hash = `#/game/${g.id}`;
    };
  });
}

// ---------- ⌘K palette ----------
let palItems = [], palSel = 0;
function openPalette() {
  $('#palette').classList.remove('hidden');
  $('#palInput').value = '';
  palFilter();
  $('#palInput').focus();
}
function closePalette() { $('#palette').classList.add('hidden'); }
function palFilter() {
  const q = $('#palInput').value.toLowerCase();
  const all = [
    { g: 'ACTIONS', t: 'New task', h: '⌘N', run: () => newTaskModal() },
    { g: 'ACTIONS', t: 'New game', run: newGameModal },
    { g: 'ACTIONS', t: 'Find my next game', run: () => { location.hash = '#/pitches'; } },
    { g: 'ACTIONS', t: S.settings.paused ? 'Resume all agents' : 'Pause all agents', run: () => $('#pauseBtn').click() },
    ...S.agents.map(a => ({ g: 'TALK TO', t: `Talk to ${a.name}`, h: a.does, run: () => { location.hash = `#/team/${a.id}`; } })),
    ...S.games.map(g => ({ g: 'GAMES', t: g.name, h: STAGE_NAMES[g.stage], run: () => { location.hash = `#/game/${g.id}`; } })),
    ...[['home', 'Home'], ['tasks', 'Tasks'], ['review', 'Review'], ['games', 'Games'], ['pitches', 'Pitches'], ['live', 'Live numbers'], ['help', 'Help'], ['settings', 'Settings']].map(([k, l]) => ({ g: 'GO TO', t: l, run: () => { location.hash = `#/${k}`; } })),
  ];
  palItems = all.filter(i => !q || i.t.toLowerCase().includes(q) || (i.h || '').toLowerCase().includes(q));
  palSel = 0;
  let g = '';
  $('#palList').innerHTML = palItems.map((i, n) => { const head = i.g !== g ? `<div class="pal-g">${i.g}</div>` : ''; g = i.g; return `${head}<div class="pal-i ${n === 0 ? 'on' : ''}" data-n="${n}">${esc(i.t)}<span class="hint">${esc(i.h || '')}</span></div>`; }).join('') || '<div class="empty" style="padding:14px">No match</div>';
  $$('.pal-i').forEach(el => { el.onclick = () => { closePalette(); palItems[el.dataset.n].run(); }; el.onmouseenter = () => palMove(Number(el.dataset.n)); });
}
function palMove(n) { palSel = Math.max(0, Math.min(palItems.length - 1, n)); $$('.pal-i').forEach(el => el.classList.toggle('on', Number(el.dataset.n) === palSel)); $(`.pal-i[data-n="${palSel}"]`)?.scrollIntoView({ block: 'nearest' }); }
$('#palInput').oninput = palFilter;
$('#palInput').onkeydown = e => {
  if (e.key === 'ArrowDown') { e.preventDefault(); palMove(palSel + 1); }
  if (e.key === 'ArrowUp') { e.preventDefault(); palMove(palSel - 1); }
  if (e.key === 'Enter' && palItems[palSel]) { closePalette(); palItems[palSel].run(); }
};
$('#palette').onclick = e => { if (e.target.id === 'palette') closePalette(); };

document.addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  if (e.key === 'Escape') { $('#modal').classList.add('hidden'); closePalette(); }
  if ((e.metaKey || e.ctrlKey) && k === 'k') { e.preventDefault(); openPalette(); }
  if ((e.metaKey || e.ctrlKey) && k === 'n') { e.preventDefault(); newTaskModal(); }
});

load();
loadLive();
loadStudios();
setInterval(loadLive, 5 * 60_000);
setInterval(loadStudios, 90_000);
setInterval(() => { if (route().page === 'home' || route().page === 'tasks') render(true); }, 30_000); // keep "5m ago" fresh
