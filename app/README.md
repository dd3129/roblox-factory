# Game Factory (dashboard)

Local dashboard that runs a small team of Claude Code agents to build Roblox games.

## Start
- Double-click `Start Factory.command` in the project folder, or run `node app/server.mjs`.
- Open http://localhost:4317

## How it works
- Each game lives in `studio/games/<name>/`, its own folder and git repo (`studio/` is not in this repo).
- Each agent job runs `claude -p` in the background, in that game's folder, on your Claude plan.
- New game can start from a finished plan in `reports/` and can have two places (lobby + run). Its folder gets the tools, libraries and save system by itself.
- "Start building" on the game page sends the Lead one build step at a time. Steps are headings like `### M0 — Tech spike` in `design.md`.
- Each game runs one Builder or Tester job at a time (one game = one Studio window). One Lead, Scout, Designer or Liveops job can run beside it, without Studio. "Agents at once" in Settings caps the total.
- A failed job is tried once more after 5 minutes. If it fails again, or has a question, that game's build waits for the dev.
- When the Claude usage limit runs out, everything waits and carries on by itself after the refresh.
- Jobs already in line are not added twice. Fixes from the Builder or Tester go to the front of the line.
- Agents finish with a `factory` JSON block; the app turns it into review items, to-dos, questions, follow-up tasks and stage changes.
- Roblox Studio is reached through Roblox's built-in Studio MCP server (`/Applications/RobloxStudio.app/Contents/MacOS/StudioMCP`). Agents pick the right Studio window with `list_roblox_studios` + `studio_id`.

## Files
- `server.mjs`: web server and API
- `skills/`: links to `.claude/skills` so the planning agents can use the Roblox research skills
- `template/`: pinned tools and the save library copied into every new game
- `lib/runner.mjs`: job queue and the Claude Code runner
- `lib/games.mjs`: game folders
- `lib/store.mjs`: saved state (`studio/state.json`, feed, chats)
- `agents/`: agent roles (`agents.json`), shared rules (`_protocol.md`), `playbook.md`
- `public/`: the dashboard screens
