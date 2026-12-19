import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { createInterface } from 'node:readline';
import { LOG_DIR, ROOT } from './store.mjs';
import { STUDIO_MCP_BIN } from './studio.mjs';
import { TOOLS_BIN } from './games.mjs';

export function runCodex({ prompt, system, cwd, effort, resumeId, logName, onSession, onStep, onDone, onImage, studio = false, allowStudioScripts = false, allowStudioEdits = false, research }) {
  const args = ['exec', '--json', '--skip-git-repo-check', '--ignore-user-config', '--sandbox', 'workspace-write'];
  // Keep unrelated personal servers out of unattended jobs while matching the game rules.
  args.push('-c', 'project_doc_fallback_filenames=["CLAUDE.md"]', '-c', 'project_doc_max_bytes=65536');
  if (effort) args.push('-c', 'model_reasoning_effort=' + JSON.stringify(effort));
  if (studio && fs.existsSync(STUDIO_MCP_BIN)) {
    args.push('-c', 'mcp_servers.Roblox_Studio.command=' + JSON.stringify(STUDIO_MCP_BIN));
    // Background jobs cannot answer an interactive MCP approval prompt.
    if (allowStudioScripts) args.push('-c', 'mcp_servers.Roblox_Studio.tools.execute_luau.approval_mode="approve"');
    if (allowStudioEdits) {
      for (const tool of ['multi_edit', 'save_place']) {
        args.push('-c', `mcp_servers.Roblox_Studio.tools.${tool}.approval_mode="approve"`);
      }
    }
  }
  if (research) {
    args.push('-c', 'web_search="live"');
    for (const dir of ['reports', 'research_notes', 'ideas']) {
      const full = path.join(ROOT, dir);
      if (fs.existsSync(full)) args.push('--add-dir', full);
    }
  }
  if (resumeId) args.push('resume', resumeId);
  args.push('-');
  const child = spawn(process.env.CODEX_BIN || 'codex', args, {
    cwd, env: { ...process.env, PATH: `${TOOLS_BIN}:${process.env.PATH}` },
  });
  const denied = new Set();
  let text = '', error = '', stderr = '', complete = false, tokens = 0;
  const log = fs.createWriteStream(path.join(LOG_DIR, logName + '.jsonl'), { flags: 'a' });
  child.stdin.on('error', () => {}); // early CLI exit is handled on close
  child.stdin.end(system + '\n\n' + prompt);
  child.stderr.on('data', d => { stderr = (stderr + d).slice(-2000); });
  child.on('error', e => { error = e.message; });
  createInterface({ input: child.stdout }).on('line', line => {
    log.write(line + '\n');
    let ev;
    try { ev = JSON.parse(line); } catch { return; }
    const item = ev.item;
    if (ev.type === 'thread.started') onSession(ev.thread_id);
    if (ev.type === 'turn.failed' || ev.type === 'error') error = ev.error?.message || ev.message || 'Codex failed';
    if (ev.type === 'turn.completed') {
      complete = true;
      tokens += (ev.usage?.input_tokens || 0) + (ev.usage?.output_tokens || 0);
    }
    if (ev.type === 'item.started' && item?.type === 'command_execution') onStep('Running a command');
    if (ev.type === 'item.started' && item?.type === 'mcp_tool_call') onStep(item.tool.replaceAll('_', ' '));
    if (ev.type !== 'item.completed') return;
    if (item?.type === 'agent_message') {
      if (item.phase === 'commentary') onStep(item.text.slice(0, 200), true);
      else text = item.text;
    }
    if (item?.type === 'mcp_tool_call') {
      if (item.server === 'Roblox_Studio') {
        const target = [item.tool, item.arguments?.studio_id, item.arguments?.file_path].filter(Boolean).join(' ');
        if (/interactive approval is unavailable/i.test(item.error?.message || '')) denied.add(target);
        else if (item.status === 'completed' && !item.result?.isError && !item.result?.is_error) denied.delete(target);
      }
      for (const c of item.result?.content || []) {
        if (c.type === 'image' && c.data) onImage?.({ data: c.data, media_type: c.mimeType });
      }
    }
  });
  child.on('close', code => {
    log.end();
    if (complete && code === 0 && text) error = null;
    else error ||= stderr || 'Codex stopped before returning a report';
    const limited = error && /usage limit|rate.limit|hit your limit|quota exceeded|too many requests|insufficient.quota/i.test(error);
    // The CLI may give only a human-readable reset time. Retry on a timer.
    const limitUntil = limited ? new Date(Date.now() + 30 * 60_000).toISOString() : null;
    onDone({ text, error, denied: [...denied], cost: 0, tokens, limitUntil, stopped: !!child.__stopped });
  });
  return child;
}
