# Game Factory (dashboard)

Local dashboard that runs a small team of Claude Code or Codex agents to build Roblox games.

## Start
- Double-click `Start Factory.command` in the project folder, or run `node app/server.mjs`.
- Open http://localhost:4317

## How it works
- Each game lives in `studio/games/<name>/`, its own folder and git repo (`studio/` is not in this repo).
- Under **Settings → Agent provider**, choose **Claude with Codex backup** (default), **Codex with Claude backup**, **Claude only**, or **Codex only**, then **Save**. Sign in to the selected command-line tools first.
- Jobs run in the game folder using `claude -p` or `codex exec`. Codex uses its default model and workspace-write sandbox. Both receive the same role, game brief, recent notes and assignment.
- Both providers get the project skill paths directly from `.claude/skills/` and the shared factory memory index path when present. This also works inside a separate game repository.
- Claude jobs use `--setting-sources project,local`: the owner's personal plugins and skills don't load (about 7K tokens less per step). Repo skills and Studio tools still do. Job cards show tokens for both providers.
- Codex reads game rules from `CLAUDE.md` and uses the same effort level as Claude for each role. Background Codex jobs skip personal config and use explicit factory settings. Plugin hooks and built-in tools can differ.
- New game can start from a finished plan in `reports/` and can have two places (lobby + run). Its folder gets the tools, libraries and save system by itself.
- "Start building" on the game page sends the Lead one build step at a time. Steps are headings like `### M0 — Tech spike` in `design.md`.
- Each game runs one Builder or Tester job at a time (one game = one Studio window). One Lead, Scout, Designer or Liveops job can run beside it, without Studio. "Agents at once" in Settings caps the total.
- A failed job is tried once more after 5 minutes. If it fails again, or has a question, that game's build waits for the dev.
- Backup switches queued work and chat on usage limits. New jobs return to your first choice after reset. If both are limited, queued jobs wait. Resend chat messages after a wait.
- The sidebar shows Codex account usage and the next provider. **Settings → Codex account usage** shows remaining percentages and local reset times. It checks every two minutes or when you click **Refresh usage**.
- A full Codex window keeps new jobs off Codex until reset. Both providers retry after 30 minutes when a usage error has no known reset. Other errors use the usual retry.
- A provider change starts a fresh session. Workers check saved files and Studio before continuing. The dashboard tracks Claude job costs and Codex job tokens separately.
- **Tasks** shows each Codex job’s fresh input, cached input, output, Studio calls and process starts. Totals include cached tokens and do not measure subscription usage. Existing job logs supply earlier counts when available.
- Jobs already in line are not added twice. Fixes from the Builder or Tester go to the front of the line.
- A game Builder or Tester must report a passing outcome and evidence. Incomplete checks and unresolved Codex Studio approval errors hold the build. Use **Send back** to retry.
- Agents finish with a `factory` JSON block; the app turns it into review items, to-dos, questions, follow-up tasks and stage changes.
- Codex automatically approves `execute_luau` for Builder and Tester jobs assigned to a game. Builder jobs also get `multi_edit` and `save_place` for Studio sync. Scripts can change Studio. Chat and other roles keep their usual approval settings.
- Roblox Studio is reached through Roblox's built-in Studio MCP server (`/Applications/RobloxStudio.app/Contents/MacOS/StudioMCP`). Agents pick the right Studio window with `list_roblox_studios` + `studio_id`.

## Files
- `server.mjs`: web server and API
- `skills/`: links to `.claude/skills` so the planning agents can use the Roblox research skills
- `template/`: pinned tools and the save library copied into every new game
- `lib/runner.mjs` and `lib/codex.mjs` run the queue and both providers
- `lib/games.mjs`: game folders
- `lib/store.mjs`: saved state (`studio/state.json`, feed, chats)
- `agents/`: agent roles (`agents.json`), shared rules (`_protocol.md`), `playbook.md`
- `public/`: the dashboard screens
