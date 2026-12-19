import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applyCodexWindows, codexWindows } from '../lib/usage.mjs';

test('account usage keeps only the Codex meters and converts Unix seconds', () => {
  const windows = codexWindows({rateLimitsByLimitId:{codex:{
    primary:{usedPercent:31,windowDurationMins:300,resetsAt:123},
    secondary:{usedPercent:7,windowDurationMins:10080,resetsAt:456},
    credits:{balance:'10'},
  }}});
  assert.deepEqual(windows, [
    {used:31,minutes:300,reset:123000},
    {used:7,minutes:10080,reset:456000},
  ]);
  assert.deepEqual(codexWindows({rateLimits:{limitId:'other', primary:{usedPercent:100}}}), []);
  assert.deepEqual(codexWindows({rateLimits:{primary:{usedPercent:null}}}), []);
});

test('wait for the last exhausted window and keep the last reading on failure', () => {
  const s = {};
  applyCodexWindows(s, [{used:100,reset:2000},{used:100,reset:5000}], 1000);
  assert.equal(Date.parse(s.codexLimitUntil), 5000);
  applyCodexWindows(s, [], 1500);
  assert.equal(s.codexUsage.stale, true);
  assert.equal(Date.parse(s.codexLimitUntil), 5000);
  applyCodexWindows(s, [{used:100,reset:2000},{used:7,reset:5000}], 2500);
  assert.equal(s.codexLimitUntil, null);
});

test('normal readings preserve a separate CLI cooldown', () => {
  const s = {codexLimitUntil:new Date(10000).toISOString()};
  applyCodexWindows(s, [{used:30,reset:5000}], 1000);
  assert.equal(Date.parse(s.codexLimitUntil), 10000);
});
