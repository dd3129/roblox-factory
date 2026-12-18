// Game Factory dashboard (no build step, plain JS).
const $ = s => document.querySelector(s);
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

let S = null;           // server state
let FEED = [];
let gameFilter = localStorage.getItem('gameFilter') || '';
const OPEN = ['queued', 'working', 'question', 'back', 'failed'];

const agent = id => S.agents.find(a => a.id === id) || { name: id, color: '#888' };
const game = id => S.games.find(g => g.id === id);
const av = id => { const a = agent(id); return `<span class="av" style="background:${a.color}">${esc(a.name[0])}</span>`; };
const inScope = x => !gameFilter || x.gameId === gameFilter;
const STAGE_NAMES = { idea: 'Idea', design: 'Design', 'first-build': 'First build', 'full-build': 'Full build', polish: 'Polish', live: 'Live' };

// ---------- data ----------
async function load() {
  S = await api('/api/state');
  if (gameFilter && !game(gameFilter)) { gameFilter = ''; localStorage.removeItem('gameFilter'); }
  FEED = await api(`/api/feed?limit=60${gameFilter ? `&game=${gameFilter}` : ''}`);
  render();
}
let pending = null;
const reload = () => { clearTimeout(pending); pending = setTimeout(load, 150); };
const es = new EventSource('/api/events');
es.addEventListener('state', reload);
es.addEventListener('feed', reload);
es.addEventListener('chat', e => { const d = JSON.parse(e.data); if (route().page === 'lead') renderChatMsg(d.msg, true); });

// ---------- routing ----------
function route() {
  const [, page = 'home', arg] = location.hash.split('/');
  return { page, arg };
}
window.addEventListener('hashchange', render);

function needsYou() {
  const t = S.tasks.filter(x => inScope(x) && ['back', 'question', 'failed'].includes(x.status));
  const r = S.reviews.filter(x => inScope(x) && x.status === 'waiting');
  const todo = S.todos.filter(x => inScope(x) && !x.done);
  return { t, r, todo, n: t.length + r.length + todo.length };
}

function renderChrome() {
  const { page } = route();
  const nd = needsYou();
  const openTasks = S.tasks.filter(t => inScope(t) && ['queued', 'working'].includes(t.status)).length;
  const items = [
    ['home', 'Home', nd.n ? `<span class="badge warn">${nd.n}</span>` : ''],
    ['lead', 'Lead', S.leadBusy ? '<span class="dot live"></span>' : ''],
    ['tasks', 'Tasks', openTasks ? `<span class="badge">${openTasks}</span>` : ''],
    ['review', 'Review', nd.r.length ? `<span class="badge">${nd.r.length}</span>` : ''],
    ['games', 'Games', `<span class="muted">${S.games.length}</span>`],
  ];
  $('#nav').innerHTML = items.map(([id, label, extra]) =>
    `<a href="#/${id}" class="${page === id || (page === 'game' && id === 'games') ? 'on' : ''}"><span class="lbl">${label}</span>${extra}</a>`).join('');
  document.querySelector('.side-foot a').classList.toggle('on', page === 'settings');

  const working = S.tasks.filter(t => t.status === 'working');
  $('#working').innerHTML = `<span class="dot ${working.length ? 'live' : ''}"></span>${working.length} agent${working.length === 1 ? '' : 's'} working<br><span class="muted">max ${S.settings.maxAgents} at once${S.settings.paused ? ' · paused' : ''}</span>`;

  $('#switcher').innerHTML = `<option value="">All games</option>` + S.games.map(g => `<option value="${g.id}" ${g.id === gameFilter ? 'selected' : ''}>${esc(g.name)}</option>`).join('') + `<option value="__new">+ New game…</option>`;
  $('#crumb').textContent = `/ ${page[0].toUpperCase()}${page.slice(1)}`;
  $('#pauseBtn').textContent = S.settings.paused ? '▶ Resume all' : '❚❚ Pause all';
}

$('#switcher').onchange = e => {
  if (e.target.value === '__new') { e.target.value = gameFilter; return newGameModal(); }
  gameFilter = e.target.value;
  localStorage.setItem('gameFilter', gameFilter);
  load();
};
$('#pauseBtn').onclick = () => api('/api/settings', { paused: !S.settings.paused });
$('#newTaskBtn').onclick = () => newTaskModal();

// ---------- pages ----------
let lastRoute = '';
function render() {
  if (!S) return;
  renderChrome();
  const { page, arg } = route();
  const same = lastRoute === location.hash;
  lastRoute = location.hash;
  if (same) {
    // live update on the same page: don't wipe what the dev is typing
    if (page === 'lead') { const st = $('#leadStatus'); if (st) st.textContent = S.leadBusy ? `Lead: ${S.leadStep || 'thinking'}…` : ''; return; }
    if (page === 'settings') return;
    const a = document.activeElement;
    if (a && $('#page').contains(a) && ['INPUT', 'TEXTAREA', 'SELECT'].includes(a.tagName) && a.value) return;
  }
  const fn = { home, lead, tasks, review, games, game: gamePage, settings }[page] || home;
  fn(arg);
}

function home() {
  const nd = needsYou();
  const scoped = S.games.filter(g => !gameFilter || g.id === gameFilter);
  const working = S.tasks.filter(t => t.status === 'working');
  const queued = S.tasks.filter(t => t.status === 'queued');
  const hour = new Date().getHours();
  const hello = hour < 5 ? 'Up late' : hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  const needs = [
    ...nd.t.map(t => `<div class="card need"><div class="row">${av(t.agent)}<b>${esc(t.title)}</b><span class="tag ${t.status}">${t.status === 'back' ? 'back to you' : t.status}</span><span class="spacer"></span><span class="muted">${esc(game(t.gameId)?.name || '')}</span></div>
      <p>${esc(t.status === 'question' ? t.question?.text : t.summary)}</p>${taskButtons(t)}</div>`),
    ...nd.todo.map(t => `<div class="card need"><div class="row">${av(t.agent)}<b>To do: ${esc(t.text)}</b><span class="spacer"></span><span class="muted">${esc(game(t.gameId)?.name || '')}</span><button class="small ok" data-todo="${t.id}">Done</button></div></div>`),
  ].join('');

  $('#page').innerHTML = `
    <div class="muted">${new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</div>
    <h1>${hello}</h1>
    <p class="sub">${nd.n ? `${nd.n} thing${nd.n > 1 ? 's' : ''} need${nd.n > 1 ? '' : 's'} you` : 'Nothing needs you'} · ${working.length} working · ${queued.length} queued</p>
    <div class="row">${scoped.map(g => `<a class="chip" href="#/game/${g.id}">${esc(g.name)} <span class="tag">${STAGE_NAMES[g.stage]}</span></a>`).join('')}
      <span class="chip" id="chipNew">+ New game</span></div>
    <form class="ask" id="askForm"><input id="askInput" placeholder="Ask the Lead anything, or say what you want done…" autocomplete="off"><button class="primary">Ask</button></form>
    ${nd.r.length ? `<div class="card click" onclick="location.hash='#/review'"><b>${nd.r.length} new thing${nd.r.length > 1 ? 's' : ''} to look at</b> <span class="muted">in Review</span></div>` : ''}
    <div class="grid2">
      <div>
        <h2>Needs you <span class="muted">${nd.t.length + nd.todo.length}</span></h2>
        ${needs || '<div class="empty">✓ All clear</div>'}
        <h2><span class="dot live"></span>What's happening</h2>
        <div class="card feed">${FEED.length ? FEED.slice(0, 30).map(e => `<div class="item">${av(e.agent)}<div><span class="ag">${esc(agent(e.agent).name)}</span> <span class="ago">· ${esc(game(e.gameId)?.name || 'Studio')} · ${ago(e.at)}</span><div>${esc(e.text)}</div></div></div>`).join('') : '<div class="empty">Nothing yet. Ask the Lead to start a game.</div>'}</div>
      </div>
      <div>
        <h2>Live now</h2>
        <div class="card">${liveNow()}</div>
        ${setupHint()}
      </div>
    </div>`;
  $('#askForm').onsubmit = async e => {
    e.preventDefault();
    const text = $('#askInput').value.trim();
    if (!text) return;
    await api('/api/chat', { text, gameId: gameFilter || null });
    location.hash = '#/lead';
  };
  $('#chipNew').onclick = newGameModal;
  bindTaskButtons();
  document.querySelectorAll('[data-todo]').forEach(b => b.onclick = () => api('/api/todos/done', { id: b.dataset.todo }));
}

function liveNow() {
  const rows = [];
  if (S.leadBusy) rows.push(`<div class="live-agent">${av('lead')}<div><b>Lead</b><div class="step">${esc(S.leadStep || 'Answering you')}</div></div></div>`);
  for (const a of S.agents) {
    const w = S.tasks.filter(t => t.agent === a.id && t.status === 'working');
    const q = S.tasks.filter(t => t.agent === a.id && t.status === 'queued').length;
    for (const t of w) rows.push(`<div class="live-agent">${av(a.id)}<div style="min-width:0;flex:1"><b>${esc(a.name)}</b> <span class="ago">${esc(game(t.gameId)?.name || '')}</span><div class="step">On: ${esc(t.title)}</div><div class="step">${esc(t.lastStep || '')}</div></div><button class="small bad" data-stop="${t.id}">Stop</button></div>`);
    if (!w.length && q) rows.push(`<div class="live-agent">${av(a.id)}<div><b>${esc(a.name)}</b><div class="step">${q} queued</div></div></div>`);
  }
  setTimeout(() => document.querySelectorAll('[data-stop]').forEach(b => b.onclick = () => api('/api/tasks/stop', { id: b.dataset.stop })));
  return rows.join('') || '<div class="empty">No agent is working.</div>';
}

let setupCache = null;
function setupHint() {
  if (!setupCache) { api('/api/setup').then(c => { setupCache = c; if (c.some(x => !x.ok) && route().page === 'home') render(); }); return ''; }
  const bad = setupCache.filter(c => !c.ok);
  if (!bad.length) return '';
  return `<h2>Setup</h2><div class="card">${bad.map(c => `<div class="check"><span>⚠️</span><div><b>${esc(c.name)}</b><div class="muted">${esc(c.fix)}</div></div></div>`).join('')}<a class="muted" href="#/settings">See Settings</a></div>`;
}

function taskButtons(t) {
  if (t.status === 'question') {
    const opts = (t.question?.options || []).map(o => `<button class="small" data-answer="${t.id}" data-val="${esc(o)}">${esc(o)}</button>`).join('');
    return `<div class="row">${opts}<button class="small" data-answer-own="${t.id}">My own answer…</button></div>`;
  }
  if (t.status === 'back' || t.status === 'failed') {
    return `<div class="row"><button class="small ok" data-ok="${t.id}">Looks good</button><button class="small" data-back="${t.id}">Send back…</button><button class="small bad" data-drop="${t.id}">Drop</button></div>`;
  }
  if (t.status === 'working') return `<button class="small bad" data-stop="${t.id}">Stop</button>`;
  if (t.status === 'queued') return `<button class="small bad" data-drop="${t.id}">Drop</button>`;
  return '';
}

function bindTaskButtons() {
  const on = (sel, fn) => document.querySelectorAll(sel).forEach(b => b.onclick = () => fn(b));
  on('[data-ok]', b => api('/api/tasks/ok', { id: b.dataset.ok }));
  on('[data-drop]', b => api('/api/tasks/drop', { id: b.dataset.drop }));
  on('[data-stop]', b => api('/api/tasks/stop', { id: b.dataset.stop }));
  on('[data-answer]', b => api('/api/tasks/answer', { id: b.dataset.answer, answer: b.dataset.val }));
  on('[data-answer-own]', b => promptModal('Your answer', '', v => api('/api/tasks/answer', { id: b.dataset.answerOwn, answer: v })));
  on('[data-back]', b => promptModal('What should change?', 'The agent carries on with your note.', v => api('/api/tasks/back', { id: b.dataset.back, note: v })));
}

// ---------- Lead chat ----------
async function lead() {
  $('#page').innerHTML = `
    <div class="chat">
      <div class="row"><h1>Lead</h1><span class="spacer"></span><span class="muted" id="leadStatus"></span><button class="small ghost" id="fresh">Start fresh</button></div>
      <p class="sub">Your main chat. The Lead answers and hands jobs to the right agent. End with "make sure the agents know" to set a lasting rule.</p>
      <div class="msgs" id="msgs"></div>
      <form class="ask" id="chatForm"><textarea id="chatInput" rows="2" placeholder="Say what you want…  (Enter to send, Shift+Enter for a new line)"></textarea><button class="primary">Send</button></form>
    </div>`;
  const msgs = await api('/api/chat?agent=lead');
  if (route().page !== 'lead') return;
  $('#msgs').innerHTML = msgs.length ? '' : '<div class="empty">Try: "I want a new game: a calm fishing game where you sell fish to upgrade your boat."</div>';
  msgs.forEach(m => renderChatMsg(m, false));
  $('#msgs').scrollTop = 1e9;
  $('#leadStatus').textContent = S.leadBusy ? `Lead: ${S.leadStep || 'thinking'}…` : '';
  const send = async () => {
    const text = $('#chatInput').value.trim();
    if (!text) return;
    $('#chatInput').value = '';
    await api('/api/chat', { text, gameId: gameFilter || null });
  };
  $('#chatForm').onsubmit = e => { e.preventDefault(); send(); };
  $('#chatInput').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } };
  $('#chatInput').focus();
  $('#fresh').onclick = async () => { await api('/api/chat/clear', {}); lead(); };
}

function renderChatMsg(m, scroll) {
  const box = $('#msgs');
  if (!box) return;
  box.querySelector('.empty')?.remove();
  const handed = (m.handed || []).length ? `<div class="handed">${m.handed.map(h => `<span class="tag">→ ${esc(h)}</span>`).join('')}</div>` : '';
  box.insertAdjacentHTML('beforeend', `<div class="msg ${m.from}">${esc(m.text)}${handed}</div>`);
  if (scroll) box.scrollTop = 1e9;
  const st = $('#leadStatus');
  if (st) st.textContent = '';
}

// ---------- Tasks ----------
function tasks() {
  const list = S.tasks.filter(inScope).slice().reverse();
  const groups = [
    ['Back to you', list.filter(t => ['back', 'question', 'failed'].includes(t.status))],
    ['Working', list.filter(t => t.status === 'working')],
    ['Waiting', list.filter(t => t.status === 'queued').reverse()],
    ['Done', list.filter(t => ['done', 'dropped'].includes(t.status)).slice(0, 40)],
  ];
  $('#page').innerHTML = `<div class="row"><h1>Tasks</h1><span class="spacer"></span><button class="small ghost" id="clearDone">Clear done</button></div>
    <p class="sub">Every job: waiting, working, back to you, done. One job per game runs at a time, so agents never fight over a Studio window.</p>
    ${groups.map(([name, items]) => `<h2>${name} <span class="muted">${items.length}</span></h2>${items.length ? items.map(taskCard).join('') : '<div class="empty">None</div>'}`).join('')}`;
  bindTaskButtons();
  $('#clearDone').onclick = () => api('/api/tasks/clear', {});
}

function taskCard(t) {
  const g = game(t.gameId);
  return `<div class="card" style="margin-bottom:8px"><div class="row">${av(t.agent)}<b>${esc(t.title)}</b><span class="tag ${t.status}">${t.status}</span>
    <span class="spacer"></span><span class="muted">${esc(g?.name || 'Studio')} · ${ago(t.endedAt || t.startedAt || t.createdAt)}${t.cost ? ` · $${t.cost.toFixed(2)}` : ''}</span></div>
    ${t.status === 'working' ? `<div class="muted" style="margin-top:6px">${esc(t.lastStep || '')}</div>` : ''}
    ${t.summary ? `<p>${esc(t.summary)}</p>` : ''}${t.status === 'question' ? `<p><b>${esc(t.question?.text)}</b></p>` : ''}
    ${t.brief && !t.summary ? `<details><summary class="muted">Brief</summary><p style="white-space:pre-wrap">${esc(t.brief)}</p></details>` : ''}
    ${taskButtons(t)}</div>`;
}

// ---------- Review ----------
let reviewTab = 'waiting';
function review() {
  const all = S.reviews.filter(inScope);
  const tabs = [['waiting', 'To review'], ['changes', 'Changes asked'], ['approved', 'Approved'], ['rejected', 'Rejected'], ['all', 'Everything']];
  const list = all.filter(r => reviewTab === 'all' || r.status === reviewTab).slice().reverse();
  $('#page').innerHTML = `<div class="row"><h1>Review</h1><span class="spacer"></span>${reviewTab === 'waiting' && list.length ? `<button class="small ok" id="approveAll">Approve all ${list.length}</button>` : ''}</div>
    <p class="sub">What the agents made for you. Approve it, ask for changes, or reject it. The agent picks up your verdict next.</p>
    <div class="tabs">${tabs.map(([k, l]) => `<button data-tab="${k}" class="${k === reviewTab ? 'on' : ''}">${l} <span class="muted">${k === 'all' ? all.length : all.filter(r => r.status === k).length}</span></button>`).join('')}</div>
    ${list.length ? `<div class="review-grid">${list.map(r => {
      const src = `/files/${r.gameId}/${encodeURIComponent(r.file).replace(/%2F/g, '/')}`;
      const media = /\.(mp4|webm|mov)$/i.test(r.file) ? `<video src="${src}" controls></video>` : /\.(png|jpe?g|gif|webp)$/i.test(r.file) ? `<a href="${src}" target="_blank"><img src="${src}" loading="lazy"></a>` : `<a class="tag" href="${src}" target="_blank">Open ${esc(r.file)}</a>`;
      return `<div class="card">${media}<div class="row" style="margin-top:8px">${av(r.agent)}<div><b>${esc(r.title)}</b><div class="ago">${esc(game(r.gameId)?.name || '')} · ${ago(r.at)}</div></div></div>
        ${r.note ? `<p class="muted">Your note: ${esc(r.note)}</p>` : ''}
        ${r.status === 'waiting' ? `<div class="row" style="margin-top:8px"><button class="small ok" data-v="approved" data-id="${r.id}">Approve</button><button class="small" data-v="changes" data-id="${r.id}">Changes…</button><button class="small bad" data-v="rejected" data-id="${r.id}">Reject…</button></div>` : `<span class="tag">${r.status}</span>`}</div>`;
    }).join('')}</div>` : '<div class="empty">Nothing here.</div>'}`;
  document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { reviewTab = b.dataset.tab; review(); });
  document.querySelectorAll('[data-v]').forEach(b => b.onclick = () => {
    const v = b.dataset.v;
    if (v === 'approved') return api('/api/reviews/verdict', { id: b.dataset.id, verdict: v });
    promptModal(v === 'changes' ? 'What should change?' : 'Why reject it?', 'Goes back to the agent as a task.', note => api('/api/reviews/verdict', { id: b.dataset.id, verdict: v, note }));
  });
  $('#approveAll') && ($('#approveAll').onclick = () => api('/api/reviews/approve-all', { gameId: gameFilter || null }));
}

// ---------- Games ----------
function games() {
  $('#page').innerHTML = `<h1>Games</h1><p class="sub">${S.games.length} game${S.games.length === 1 ? '' : 's'} in your studio. Each has its own folder and its own Studio window.</p>
    <div class="cards">${S.games.map(g => {
      const w = S.tasks.filter(t => t.gameId === g.id && t.status === 'working').length;
      return `<div class="card click" onclick="location.hash='#/game/${g.id}'"><b style="font-size:16px">${esc(g.name)}</b><div class="row" style="margin-top:6px"><span class="tag">${STAGE_NAMES[g.stage]}</span>${w ? '<span class="tag working">1 working</span>' : ''}${g.finished ? '<span class="tag">finished</span>' : g.keepImproving ? '<span class="tag">auto</span>' : ''}</div><p class="muted">${esc(g.pitch || '')}</p></div>`;
    }).join('')}
    <div class="card click" id="newGameCard"><b>+ New game</b><p class="muted">From your own idea, or ask the Lead / Scout for pitches.</p></div></div>`;
  $('#newGameCard').onclick = newGameModal;
}

let gameTab = 'overview';
async function gamePage(gid) {
  const g = game(gid);
  if (!g) { location.hash = '#/games'; return; }
  const doc = await api(`/api/games/doc?id=${gid}`);
  if (route().arg !== gid) return;
  const idx = S.stages.indexOf(g.stage);
  const open = S.tasks.filter(t => t.gameId === g.id && OPEN.includes(t.status));
  const waitingReviews = S.reviews.filter(r => r.gameId === g.id && r.status === 'waiting').length;
  $('#page').innerHTML = `
    <div class="card"><div class="row"><div><div class="muted">GAME</div><h1>${esc(g.name)}</h1></div><span class="spacer"></span>
      <button class="small" id="gTask">+ Task</button><button class="small" id="gLead">Ask the Lead</button>
      <button class="small" id="gFinish">${g.finished ? 'Reopen' : 'Mark finished'}</button><button class="small bad" id="gRemove">Remove</button></div>
      <div class="stages">${S.stages.map((s, i) => `<div class="stage ${i < idx ? 'done' : ''} ${i === idx ? 'cur' : ''}" data-stage="${s}">${STAGE_NAMES[s]}</div>`).join('')}</div>
      <p class="muted" style="margin:10px 0 0">${open.find(t => t.status === 'working') ? `Working: ${esc(open.find(t => t.status === 'working').title)}` : open.length ? `${open.length} open job${open.length > 1 ? 's' : ''}` : 'Nothing running.'}${waitingReviews ? ` · <a href="#/review">${waitingReviews} to review</a>` : ''}</p>
    </div>
    <div class="tabs">${[['overview', 'Overview'], ['design', 'Design doc'], ['notes', 'Notes'], ['refs', `References (${doc.references.length})`]].map(([k, l]) => `<button data-gtab="${k}" class="${k === gameTab ? 'on' : ''}">${l}</button>`).join('')}</div>
    <div id="gbody"></div>`;
  const body = $('#gbody');
  if (gameTab === 'overview') {
    body.innerHTML = `<div class="grid2"><div>
      <div class="card"><b>Lives on Roblox</b>
        <label>Studio window (the agents work only in the Studio window with this name)</label>
        <div class="row"><input id="fPlace" value="${esc(g.placeName)}" style="flex:1"><button class="small" id="fFind">Find open Studio windows</button></div>
        <div id="fStudios" class="row" style="margin-top:6px"></div>
        <div class="row"><div style="flex:1"><label>Place id</label><input id="fPlaceId" value="${esc(g.placeId)}" placeholder="after first publish from Studio"></div>
        <div style="flex:1"><label>Universe id</label><input id="fUni" value="${esc(g.universeId)}" placeholder="for live numbers"></div></div>
        <label>Pitch</label><textarea id="fPitch">${esc(g.pitch)}</textarea>
        <div class="row"><div style="flex:1"><label>Look</label><select id="fLook">${['Stud', 'Stylized', 'Realistic', 'Custom'].map(l => `<option ${l === g.look ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
        <div style="flex:1"><label>Art and sound budget ($)</label><input id="fBudget" type="number" min="0" value="${g.budget}"></div></div>
        <div class="row" style="margin-top:12px"><button class="primary" id="fSave">Save</button></div>
      </div>
      <h2>Open work</h2>${open.length ? open.map(taskCard).join('') : '<div class="empty">None</div>'}
    </div><div>
      <div class="card"><b>Keep improving</b><p class="muted">When on: after ${S.settings.autoQuietMinutes} quiet minutes the Lead plans the next batch for this game, inside your Claude plan's limits.</p>
        <button id="fAuto" class="${g.keepImproving ? 'ok' : ''}">${g.keepImproving ? 'On' : 'Off'}</button></div>
      <h2>Folder</h2><div class="card"><code style="word-break:break-all">${esc(doc.folder)}</code></div>
      <h2>Activity</h2><div class="card feed">${FEED.filter(e => e.gameId === g.id).slice(0, 12).map(e => `<div class="item">${av(e.agent)}<div><span class="ag">${esc(agent(e.agent).name)}</span> <span class="ago">${ago(e.at)}</span><div>${esc(e.text)}</div></div></div>`).join('') || '<div class="empty">No activity yet. Pick "All games" to see the full feed.</div>'}</div>
    </div></div>`;
    $('#fSave').onclick = () => api('/api/games/update', { id: g.id, placeName: $('#fPlace').value, placeId: $('#fPlaceId').value, universeId: $('#fUni').value, pitch: $('#fPitch').value, look: $('#fLook').value, budget: Number($('#fBudget').value) });
    $('#fFind').onclick = async () => {
      $('#fStudios').innerHTML = '<span class="muted">Looking (takes up to 15 seconds)…</span>';
      const r = await api('/api/studios');
      $('#fStudios').innerHTML = r.studios.length
        ? r.studios.map(x => `<button class="small" data-link="${esc(x.name)}">Use "${esc(x.name)}"</button>`).join('') + '<span class="muted">Pick the window for this game.</span>'
        : `<span class="muted">${esc(r.error || 'No Studio window found. Open Roblox Studio with a place open, and turn on Assistant > … > Manage MCP Servers > Enable Studio as MCP server.')}</span>`;
      document.querySelectorAll('[data-link]').forEach(b => b.onclick = async () => { $('#fPlace').value = b.dataset.link; await api('/api/games/update', { id: g.id, placeName: b.dataset.link }); $('#fStudios').innerHTML = '<span class="muted">Linked.</span>'; });
    };
    $('#fAuto').onclick = () => api('/api/games/update', { id: g.id, keepImproving: !g.keepImproving });
    bindTaskButtons();
  } else if (gameTab === 'design' || gameTab === 'notes') {
    body.innerHTML = `<pre class="doc">${esc(gameTab === 'design' ? doc.design : doc.notes)}</pre>
      ${gameTab === 'design' ? `<button class="small" id="writeDesign">Ask the Designer to ${doc.design.length < 80 ? 'write' : 'update'} it</button>` : ''}`;
    $('#writeDesign') && ($('#writeDesign').onclick = () => newTaskModal({ agent: 'designer', gameId: g.id, title: doc.design.length < 80 ? 'Write the design doc' : 'Update the design doc' }));
  } else {
    body.innerHTML = `<p class="muted">Screenshots, a video, or a doc of what this game should look and play like. Agents can't play other games: what you show them is what they see. 10-30 screenshots and a 3-10 minute video work best.</p>
      <div class="drop" id="drop">Drop files here, or <label style="display:inline;color:var(--accent);cursor:pointer">pick files<input type="file" id="pick" multiple hidden></label>. ⌘V pastes a screenshot.</div>
      <div class="review-grid" style="margin-top:14px">${doc.references.map(f => /\.(png|jpe?g|gif|webp)$/i.test(f) ? `<img src="/files/${g.id}/references/${encodeURIComponent(f)}">` : `<a class="tag" href="/files/${g.id}/references/${encodeURIComponent(f)}" target="_blank">${esc(f)}</a>`).join('')}</div>`;
    const upload = async files => { for (const f of files) { const data = await toB64(f); await api('/api/games/reference', { id: g.id, name: f.name || `paste-${Date.now()}.png`, data }); } gamePage(gid); };
    const drop = $('#drop');
    drop.ondragover = e => { e.preventDefault(); drop.classList.add('over'); };
    drop.ondragleave = () => drop.classList.remove('over');
    drop.ondrop = e => { e.preventDefault(); upload([...e.dataTransfer.files]); };
    $('#pick').onchange = e => upload([...e.target.files]);
    document.onpaste = e => { if (route().page === 'game' && gameTab === 'refs') upload([...e.clipboardData.files]); };
  }
  document.querySelectorAll('[data-gtab]').forEach(b => b.onclick = () => { gameTab = b.dataset.gtab; gamePage(gid); });
  document.querySelectorAll('[data-stage]').forEach(b => b.onclick = () => confirmModal(`Move ${g.name} to "${STAGE_NAMES[b.dataset.stage]}"?`, () => api('/api/games/update', { id: g.id, stage: b.dataset.stage })));
  $('#gTask').onclick = () => newTaskModal({ gameId: g.id });
  $('#gLead').onclick = () => { gameFilter = g.id; localStorage.setItem('gameFilter', g.id); location.hash = '#/lead'; load(); };
  $('#gFinish').onclick = () => api('/api/games/update', { id: g.id, finished: !g.finished, keepImproving: g.finished ? g.keepImproving : false });
  $('#gRemove').onclick = () => confirmModal(`Remove ${g.name} from the dashboard? Its folder stays on disk.`, async () => { await api('/api/games/remove', { id: g.id }); location.hash = '#/games'; });
}
const toB64 = f => new Promise(r => { const fr = new FileReader(); fr.onload = () => r(String(fr.result).split(',')[1]); fr.readAsDataURL(f); });

// ---------- Settings ----------
async function settings() {
  const [checks, rules] = await Promise.all([api('/api/setup'), api('/api/rules')]);
  if (route().page !== 'settings') return;
  const st = S.settings;
  const spent = S.tasks.reduce((a, t) => a + (t.cost || 0), 0);
  $('#page').innerHTML = `<h1>Settings</h1><p class="sub">Studio folder: <code>${esc(S.studio)}</code></p>
    <h2>Check my setup</h2><div class="card">${checks.map(c => `<div class="check"><span>${c.ok ? '✅' : '⚠️'}</span><div><b>${esc(c.name)}</b>${c.ok ? '' : `<div class="muted">${esc(c.fix)}</div>`}</div></div>`).join('')}</div>
    <h2>Open Studio windows</h2><div class="card" id="studioList"><span class="muted">Looking (takes up to 15 seconds)…</span></div>
    <h2>How your agents work</h2><div class="card">
      <div class="row"><div style="flex:1"><label>Agents at once (2 on Claude Pro, 3 on Max)</label><input id="sMax" type="number" min="1" max="6" value="${st.maxAgents}"></div>
      <div style="flex:1"><label>Model (blank = Claude Code default; "sonnet" saves plan usage)</label><input id="sModel" value="${esc(st.model)}"></div>
      <div style="flex:1"><label>Keep improving: quiet minutes before the next batch</label><input id="sQuiet" type="number" min="5" value="${st.autoQuietMinutes}"></div></div>
      <div class="row" style="margin-top:12px"><button class="primary" id="sSave">Save</button><span class="muted">Usage so far (as Claude Code reports it): $${spent.toFixed(2)}</span></div></div>
    <h2>Rules your agents always follow</h2><p class="muted">Also set from the Lead chat: end a message with "make sure the agents know".</p>
    <div class="card"><label>Rules for</label><select id="rAgent">${['all', ...S.agents.map(a => a.id)].map(a => `<option value="${a}">${a === 'all' ? 'Every agent' : agent(a).name}</option>`).join('')}</select>
      <textarea id="rText" rows="8" style="margin-top:8px"></textarea><div class="row" style="margin-top:8px"><button id="rSave">Save rules</button></div></div>
    <h2>Your agents</h2><div class="cards">${S.agents.map(a => `<div class="card"><div class="row">${av(a.id)}<b>${esc(a.name)}</b></div><p class="muted">${esc(a.does)}</p></div>`).join('')}</div>`;
  api('/api/studios').then(r => { const el = $('#studioList'); if (!el) return; el.innerHTML = r.studios.length ? r.studios.map(x => `<div class="check"><span>🟢</span><div><b>${esc(x.name)}</b><div class="muted">${esc(x.mode)} mode${x.persistedToCloud ? '' : ' · not saved to Roblox yet'}</div></div></div>`).join('') : `<span class="muted">${esc(r.error || 'None found. Open a place in Roblox Studio.')}</span>`; });
  $('#sSave').onclick = () => api('/api/settings', { maxAgents: Number($('#sMax').value), model: $('#sModel').value.trim(), autoQuietMinutes: Number($('#sQuiet').value) });
  const showRules = () => { $('#rText').value = rules[$('#rAgent').value] || ''; };
  $('#rAgent').onchange = showRules; showRules();
  $('#rSave').onclick = async () => { await api('/api/rules', { agent: $('#rAgent').value, text: $('#rText').value }); rules[$('#rAgent').value] = $('#rText').value; };
}

// ---------- modals ----------
function modal(html, bind) {
  $('#modalCard').innerHTML = html;
  $('#modal').classList.remove('hidden');
  const close = () => $('#modal').classList.add('hidden');
  $('#modal').onclick = e => { if (e.target.id === 'modal') close(); };
  document.querySelectorAll('[data-close]').forEach(b => b.onclick = close);
  bind?.(close);
}
function promptModal(title, hint, onOk) {
  modal(`<h3>${esc(title)}</h3><p class="muted">${esc(hint)}</p><textarea id="pv"></textarea><div class="modal-actions"><button data-close>Cancel</button><button class="primary" id="pok">Send</button></div>`, close => {
    $('#pv').focus();
    $('#pok').onclick = () => { const v = $('#pv').value.trim(); if (v) { onOk(v); close(); } };
  });
}
function confirmModal(text, onOk) {
  modal(`<h3>${esc(text)}</h3><div class="modal-actions"><button data-close>Cancel</button><button class="primary" id="cok">Yes</button></div>`, close => { $('#cok').onclick = () => { onOk(); close(); }; });
}
function newTaskModal(pre = {}) {
  const gid = pre.gameId ?? gameFilter;
  modal(`<h3>New task</h3><p class="muted">One job for one agent. Not sure who? Pick the Lead.</p>
    <label>Agent</label><select id="tAgent">${S.agents.map(a => `<option value="${a.id}" ${a.id === (pre.agent || 'lead') ? 'selected' : ''}>${esc(a.name)}: ${esc(a.does)}</option>`).join('')}</select>
    <label>Game</label><select id="tGame"><option value="">Studio-wide (no game)</option>${S.games.map(g => `<option value="${g.id}" ${g.id === gid ? 'selected' : ''}>${esc(g.name)}</option>`).join('')}</select>
    <label>What to do</label><input id="tTitle" value="${esc(pre.title || '')}" placeholder="e.g. Make the shop buttons bigger on phones">
    <label>Details (optional)</label><textarea id="tBrief" placeholder="Why, and what good looks like"></textarea>
    <div class="modal-actions"><button data-close>Cancel</button><button class="primary" id="tok">Queue it</button></div>`, close => {
    $('#tTitle').focus();
    $('#tok').onclick = async () => {
      if (!$('#tTitle').value.trim()) return;
      await api('/api/tasks', { agent: $('#tAgent').value, gameId: $('#tGame').value || null, title: $('#tTitle').value.trim(), brief: $('#tBrief').value.trim() });
      close();
    };
  });
}
function newGameModal() {
  modal(`<h3>New game</h3><p class="muted">Makes the game's folder. Then the Designer writes the design doc.</p>
    <label>Name</label><input id="gName" placeholder="e.g. Midnight Noodle Market">
    <label>Pitch: one line, plus the live game it's like</label><textarea id="gPitch" placeholder="Cook noodles at a night market, sell to hungry customers, upgrade your stall. Like a calm cooking tycoon."></textarea>
    <label>Look</label><select id="gLook"><option>Stud</option><option>Stylized</option><option>Realistic</option><option>Custom</option></select>
    <label><input type="checkbox" id="gDesign" checked style="width:auto"> Ask the Designer to write the design doc now</label>
    <div class="modal-actions"><button data-close>Cancel</button><button class="primary" id="gok">Create</button></div>`, close => {
    $('#gName').focus();
    $('#gok').onclick = async () => {
      const name = $('#gName').value.trim();
      if (!name) return;
      const g = await api('/api/games', { name, pitch: $('#gPitch').value.trim(), look: $('#gLook').value });
      if ($('#gDesign').checked) await api('/api/tasks', { agent: 'designer', gameId: g.id, title: 'Write the design doc', brief: 'Write design.md from the pitch. Ask me up to 3 questions if something big is unclear.' });
      close();
      location.hash = `#/game/${g.id}`;
    };
  });
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') $('#modal').classList.add('hidden');
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'n') { e.preventDefault(); newTaskModal(); }
});

load();
