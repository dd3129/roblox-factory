import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';

// Keep only the account's Codex windows. No credentials or billing details in state.
export function codexWindows(result) {
  const limits = result?.rateLimitsByLimitId?.codex ?? result?.rateLimits;
  if (!limits || (limits.limitId && limits.limitId !== 'codex')) return [];
  return [limits.primary, limits.secondary]
    .filter(w => Number.isFinite(w?.usedPercent) && w.usedPercent >= 0)
    .map(w => ({
      used: Math.min(100, w.usedPercent),
      minutes: Number.isFinite(w.windowDurationMins) ? w.windowDurationMins : null,
      reset: Number.isFinite(w.resetsAt) ? w.resetsAt * 1000 : null,
    }));
}

export function readCodexWindows() {
  return new Promise(resolve => {
    const child = spawn(process.env.CODEX_BIN || 'codex', ['app-server'], { stdio: ['pipe', 'pipe', 'ignore'] });
    const timer = setTimeout(() => finish([]), 10000);
    function finish(windows) {
      clearTimeout(timer);
      if (!child.killed && child.exitCode === null) child.kill();
      resolve(windows);
    }
    const send = msg => child.stdin.write(JSON.stringify(msg) + '\n');
    child.once('error', () => finish([]));
    child.once('close', () => finish([]));
    child.stdin.on('error', () => finish([]));
    createInterface({ input: child.stdout }).on('line', line => {
      let msg;
      try { msg = JSON.parse(line); } catch { return; }
      if (msg.id === 1 && msg.result) {
        send({ method: 'initialized' });
        send({ id: 2, method: 'account/rateLimits/read', params: {} });
      } else if (msg.id === 2) finish(codexWindows(msg.result));
      else if (msg.id === 1) finish([]);
    });
    send({ id: 1, method: 'initialize', params: { clientInfo: { name: 'game_factory', version: '1.0.0' } } });
  });
}

export function applyCodexWindows(state, windows, time = Date.now()) {
  if (!windows.length) {
    if (state.codexUsage) state.codexUsage.stale = true;
    return;
  }
  const exhausted = windows.filter(w => w.used >= 100 && (!w.reset || w.reset > time));
  const until = Math.max(0, ...exhausted.map(w => w.reset || time + 120000));
  // A confirmed reset supersedes the CLI's estimated cooldown. Preserve unrelated errors.
  if (until) state.codexLimitUntil = new Date(until).toISOString();
  else if (state.codexUsage?.blockedUntil === state.codexLimitUntil) state.codexLimitUntil = null;
  state.codexUsage = { windows, checkedAt: time, blockedUntil: until ? state.codexLimitUntil : null };
}
