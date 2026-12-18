// Ask Roblox Studio's MCP server which Studio windows are open.
// The server needs a few seconds after start to link with Studio, so we poll.
import { spawn } from 'node:child_process';
import fs from 'node:fs';

export const STUDIO_MCP_BIN = '/Applications/RobloxStudio.app/Contents/MacOS/StudioMCP';

let cache = null, cacheAt = 0, inflight = null;

/** Cached for 60 s (asking Studio takes a few seconds). */
export function listStudios({ timeoutMs = 15000, fresh = false } = {}) {
  if (!fresh && cache && Date.now() - cacheAt < 60_000) return Promise.resolve(cache);
  if (inflight) return inflight;
  inflight = askStudios(timeoutMs).then(r => { cache = r; cacheAt = Date.now(); inflight = null; return r; });
  return inflight;
}

function askStudios(timeoutMs) {
  return new Promise(resolve => {
    if (!fs.existsSync(STUDIO_MCP_BIN)) return resolve({ ok: false, error: 'Roblox Studio is not installed', studios: [] });
    const p = spawn(STUDIO_MCP_BIN, [], { stdio: ['pipe', 'pipe', 'ignore'] });
    let buf = '', n = 10, done = false;
    const finish = out => { if (done) return; done = true; clearInterval(iv); clearTimeout(to); p.kill(); resolve(out); };
    const send = m => { try { p.stdin.write(JSON.stringify(m) + '\n'); } catch { /* closed */ } };
    p.stdout.on('data', d => {
      buf += d;
      let i;
      while ((i = buf.indexOf('\n')) >= 0) {
        const line = buf.slice(0, i); buf = buf.slice(i + 1);
        let m; try { m = JSON.parse(line); } catch { continue; }
        if (m.id >= 10) {
          try {
            const studios = JSON.parse(m.result?.content?.[0]?.text || '{}').studios || [];
            if (studios.length) finish({ ok: true, studios });
          } catch { /* keep polling */ }
        }
      }
    });
    p.on('error', e => finish({ ok: false, error: e.message, studios: [] }));
    send({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'game-factory', version: '1' } } });
    setTimeout(() => send({ jsonrpc: '2.0', method: 'notifications/initialized' }), 300);
    const iv = setInterval(() => send({ jsonrpc: '2.0', id: n++, method: 'tools/call', params: { name: 'list_roblox_studios', arguments: {} } }), 2000);
    const to = setTimeout(() => finish({ ok: true, studios: [] }), timeoutMs);
  });
}
