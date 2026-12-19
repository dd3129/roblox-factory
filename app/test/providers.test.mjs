import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';

const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'factory-test-'));
process.env.FACTORY_STUDIO = temp;
const { STUDIO_MCP_BIN } = await import('../lib/studio.mjs');
const permission = 'mcp_servers.Roblox_Studio.tools.execute_luau.approval_mode="approve"';
const { getState, update, readChat } = await import('../lib/store.mjs');
const { nextProvider, queueTask, tick, sendBack, chatWith } = await import('../lib/runner.mjs');
after(async () => {
  await wait(100);
  fs.rmSync(temp, { recursive: true, force: true });
});

function cli(provider, events) {
  const file = path.join(temp, provider);
  process.env[provider.toUpperCase() + '_BIN'] = file;
  fs.writeFileSync(file, `#!/bin/sh
printf '%s\\n' "$@" > "${file}.args"
cat >> "${file}.args"
cat <<'EVENTS'
${events.map(e => JSON.stringify(e)).join('\n')}
EVENTS
`, { mode: 0o755 });
}
async function until(check) {
  for (let i = 0; i < 300; i++) {
    if (check()) return;
    await wait(10);
  }
  assert.fail('Timed out waiting for provider');
}
const report = '```factory\n{"summary":"verified","outcome":"passed","evidence":"checked in Studio"}\n```';
const ok = [
  { type: 'thread.started', thread_id: 'codex-id' },
  { type: 'item.completed', item: { type: 'agent_message', text: report } },
  { type: 'turn.completed', usage: { input_tokens: 10, output_tokens: 3 } },
];
const limited = [
  { type: 'rate_limit_event', rate_limit_info: { status: 'rejected', resetsAt: Date.now()/1000 + 600 } },
  { type: 'result', is_error: true, result: 'limit reached', session_id: 'claude-id' },
];

test('single-provider settings respect their own limit and old state uses Claude', () => {
  const future = new Date(Date.now() + 60000).toISOString();
  assert.equal(getState().settings.provider, 'auto');
  assert.equal(nextProvider({ settings: {} }), 'claude');
  assert.equal(nextProvider({ settings: {}, limitUntil: future }), 'codex');
  assert.equal(nextProvider({ settings: {}, limitUntil: future }, Date.parse(future)), 'claude');
  assert.equal(nextProvider({ settings: {provider:'claude'}, limitUntil:future }), null);
  assert.equal(nextProvider({ settings: {provider:'codex'}, limitUntil:future }), 'codex');
  assert.equal(nextProvider({ settings: {provider:'codex'}, codexLimitUntil:future }), null);
});

test('handoff keeps the brief, isolates sessions and resumes Codex', async () => {
  cli('claude', limited);
  cli('codex', ok);
  fs.mkdirSync(path.join(temp, 'games', 'demo'));
  fs.writeFileSync(path.join(temp, 'games', 'demo', 'NOTES.md'), 'use green');
  update(s => {
    s.settings.provider = 'auto';
    s.games.push({id:'demo',slug:'demo',name:'Demo'});
  });
  const task = queueTask({agent:'builder', gameId:'demo', title:'Camera', brief:'Check phone'});
  await until(() => task.status === 'back');
  assert.equal(task.sessionId, 'codex-id');
  assert.equal(task.codexTokens, 13);
  const args = () => fs.readFileSync(path.join(temp, 'codex.args'), 'utf8');
  assert.match(args(), /Check phone/);
  for (const tool of ['multi_edit', 'save_place']) {
    assert.equal(args().includes('tools.' + tool + '.approval_mode="approve"'), fs.existsSync(STUDIO_MCP_BIN));
  }
  assert.equal(args().includes(permission), fs.existsSync(STUDIO_MCP_BIN));
  assert.match(args(), /use green/);
  const claudeArgs = fs.readFileSync(path.join(temp, 'claude.args'), 'utf8');
  for (const skill of ['roblox-idea-scout', 'roblox-game-setup', 'roblox-deep-research']) {
    const source = '/.claude/skills/' + skill + '/SKILL.md';
    assert.ok(args().includes(source) && claudeArgs.includes(source));
  }
  assert.ok(args().includes('model_reasoning_effort="medium"'));
  assert.ok(args().includes('project_doc_fallback_filenames=["CLAUDE.md"]'));
  assert.doesNotMatch(args(), /claude-id/);
  cli('codex', [ok[0], ok[1], {type:'turn.completed',usage:{input_tokens:20,cached_input_tokens:12,output_tokens:6}}]);
  sendBack(task.id, 'Try again');
  await until(() => task.status === 'back');
  assert.match(args(), /resume\ncodex-id/);
  assert.match(args(), /Try again/);
  assert.equal(args().includes(permission), fs.existsSync(STUDIO_MCP_BIN));
  assert.equal(task.codexTokens, 26);
  assert.equal(task.codexStats.cached, 12);
  assert.equal(task.codexStats.fresh, 8);
  assert.equal(task.codexStats.starts, 2);
});

test('both limits wait, next job returns to Claude without stale session', async () => {
  cli('codex', [{type:'turn.failed',error:{message:"You've hit your usage limit"}}]);
  const task = queueTask({agent:'tester',title:'Check'});
  await until(() => task.status === 'queued' && getState().codexLimitUntil);
  assert.equal(nextProvider(getState()), null);
  assert.equal(task.retried, undefined);
  cli('claude', [{type:'result',result:report,session_id:'new-id'}]);
  update(s => {s.limitUntil = new Date(0).toISOString();});
  tick();
  await until(() => task.status === 'back');
  assert.equal(task.provider,'claude');
  assert.equal(task.sessionId,'new-id');
});

test('chat switches once and ordinary errors do not switch', async () => {
  cli('claude', limited);
  cli('codex', ok);
  update(s => {s.codexLimitUntil = null;});
  chatWith('lead','hello');
  await until(() => readChat('lead').length === 2);
  assert.ok(!fs.readFileSync(path.join(temp, 'codex.args'), 'utf8').includes(permission));
  assert.deepEqual(readChat('lead').map(m => m.text), ['hello','verified']);
  cli('codex', [{type:'turn.failed',error:{message:'invalid command'}}]);
  const task = queueTask({agent:'tester',title:'retry'});
  await until(() => task.retried);
  assert.ok(task.notBefore);
  assert.equal(nextProvider(getState()), 'codex');
});

test('Codex planning jobs use the higher effort assigned to Claude planners', async () => {
  cli('codex', ok);
  update(s => {s.settings.provider = 'codex';});
  const task = queueTask({agent:'designer',title:'Design'});
  await until(() => task.status === 'back');
  const args = fs.readFileSync(path.join(temp, 'codex.args'), 'utf8');
  assert.ok(args.includes('model_reasoning_effort="high"'));
  assert.ok(args.includes('web_search="live"'));
  assert.ok(!args.includes('mcp_servers.Roblox_Studio.command'));
});

test('only game-specific test jobs receive Studio script approval', async () => {
  cli('codex', ok);
  update(s => { s.settings.provider = 'codex'; });
  for (const gameId of ['demo', null]) {
    const task = queueTask({agent:'tester', gameId, title:'Studio check', next:true});
    await until(() => task.status === 'back');
    const args = fs.readFileSync(path.join(temp, 'codex.args'), 'utf8');
    assert.equal(args.includes(permission), Boolean(gameId && fs.existsSync(STUDIO_MCP_BIN)));
    assert.ok(args.includes('workspace-write'));
    assert.ok(!args.includes('tools.multi_edit.approval_mode'));
    assert.ok(!args.includes('tools.save_place.approval_mode'));
  }
});

test('Codex first falls back to Claude on a real job error and returns after reset', async () => {
  cli('codex', [{type:'turn.failed', error:{message:"You've hit your usage limit"}}]);
  cli('claude', [{type:'result', result:report, session_id:'backup-id'}]);
  update(s => {
    s.settings.provider = 'codex-first';
    s.codexLimitUntil = s.limitUntil = null;
  });
  const task = queueTask({agent:'builder',title:'Reverse fallback'});
  await until(() => task.status === 'back');
  assert.equal(task.provider, 'claude');
  assert.equal(task.sessionId, 'backup-id');
  assert.equal(task.retried, undefined);
  assert.equal(nextProvider(getState()), 'claude');
  assert.equal(nextProvider(getState(), Date.parse(getState().codexLimitUntil)), 'codex');
  cli('codex', ok);
  update(s => {s.codexLimitUntil = null;});
  const next = queueTask({agent:'builder', title:'Return to Codex'});
  await until(() => next.status === 'back');
  assert.equal(next.provider, 'codex');
});

test('Codex-first chat falls back without duplicating the message', async () => {
  cli('codex', [{type:'turn.failed', error:{message:'usage limit reached'}}]);
  cli('claude', [{type:'result', result:report, session_id:'backup-chat'}]);
  update(s => {
    s.settings.provider = 'codex-first';
    s.codexLimitUntil = s.limitUntil = null;
  });
  chatWith('designer', 'check');
  await until(() => readChat('designer').length === 2);
  assert.deepEqual(readChat('designer').map(m => m.text), ['check','verified']);
  assert.equal(getState().chatSessions['designer:studio'], 'backup-chat');
});

test('blocked checks cannot finish a build, advance the stage or start the next job', async () => {
  update(s => {
    s.settings.provider = 'codex';
    s.codexLimitUntil = null;
    s.settings.maxAgents = 1;
  });
  const original = getState().games[0].stage;
  const denied = {type:'item.completed',item:{type:'mcp_tool_call',server:'Roblox_Studio',tool:'multi_edit',status:'failed',error:{message:'interactive approval is unavailable in exec mode'}}};
  for (const [summary, outcome, evidence, events] of [
    ['Four players joined', 'failed', 'jitter over target', []],
    ['Studio blocked edits', 'passed', 'local tests only', []],
    ['Everything passed', 'passed', 'verified', [denied]],
    ['Done', undefined, undefined, []],
    ['Done', 'passed', '', []],
  ]) {
    const message = '```factory\n' + JSON.stringify({summary,outcome,evidence,stage:'live'}) + '\n```';
    cli('codex', [ok[0], ...events, {type:'item.completed',item:{type:'agent_message',text:message}},ok[2]]);
    const t = queueTask({agent:'builder',gameId:'demo',title:'build',origin:'agent'});
    const next = queueTask({agent:'tester',gameId:'demo',title:'next',origin:'agent'});
    await until(() => t.status === 'failed');
    tick();
    assert.equal(next.status,'queued');
    assert.equal(getState().games[0].stage,original);
    update(s=>{s.tasks=s.tasks.filter(x=>x!==t && x!==next);});
  }
});
