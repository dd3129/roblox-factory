# Open source Roblox helpers

Date: 2026-12-18. Stars, dates and licenses checked on GitHub that day. Nothing here was installed or tested yet. Full notes and links: `research_notes/Open source Roblox helpers/`.

## Answer

- **Worth adding now:** a second Studio MCP server (multi-player tests), a Roblox skills pack for Claude, Roblox's AI-ready docs, and a daily trend tracker we build ourselves.
- **Starter code stack:** ProfileStore (saves) + our own shop module + Charm (state) + Vide (UI) + Cmdr (live events) + Jest (tests). Stay on Luau.
- **Automation:** keep `rojo upload`; add Asphalt for images/audio; write small Lune scripts for the rest of Roblox's Open Cloud API.
- **Danger:** many fake "2026 tycoon template" repos (~70 stars, pushed today) look like malware traps. Never download them.

## 1. AI / MCP tools

| Tool | Stars / updated / license | What it does for us | Verdict |
|---|---|---|---|
| Chrrxs/robloxstudio-mcp | 438 / 2026-12-16 / MIT | Extra Studio MCP: multi-player playtests, run code on server or client while playing, per-player logs, speed/memory reports | **KEEP** (turn off its shop and game-settings tools) |
| EL4CTEO/roblox-skills | 250 / 2026-12-01 / MIT | 23 Luau skills for Claude Code; checked against Studio 0.748 | **KEEP** |
| Roblox/open-game-eval | 79 / 2026-10-05 / MIT | Roblox's own test set for AI agents in Studio; reuse its format for our checks | **KEEP** |
| Roblox docs for AI (`create.roblox.com/docs/llms.txt`, Roblox/creator-docs) | 957 | Up-to-date docs for agents to read first | **KEEP** |
| frrazer/roblox-game-boilerplate | 132 / 2026-11-10 / public domain | New-game starter with agent instructions | **KEEP** |
| Roqer | 237 / AGPL | Full "AI builds your game" app | **Study only** — license blocks copying code |
| Roblox/studio-rust-mcp-server, boshyxd MCP | — | Old MCP servers | **SKIP** (shut down) |
| WEPPY | — | Not open source, partly paid | **SKIP** |

- No open-source bot exists that plays your game like a real player.

## 2. Game code building blocks

| Need | Pick | Notes |
|---|---|---|
| Saves | **ProfileStore** | Its dev-product guide prevents double purchases — use as shop pattern |
| Shop | **Our own module** | No open-source shop lib has real users |
| Networking | Plain RemoteEvents → **Blink** (2026-12-11) when speed matters | Zap second choice |
| Server→player state | **Charm** (2026-11-27) | |
| UI | **Vide** (0.4.1) | **Iris** for debug panels |
| Helpers | **Sleitnick/RbxUtil**, **Promise** | |
| Live events / admin | **Cmdr** (v1.13.1, 2026-09) | For weekly admin events |
| Tests | **Roblox/jest-roblox** (2026-12-08) | Community jest-lua is stale since 2024-12 |
| Language | **Luau** | Studio AI, docs and libs are Luau-first |

- **Study:** `rodrigo-guerraa/roblox-hub` (MIT, 2026-12-16) — Claude Code starter with save, shop, live-ops and UI code. Closest to our factory. Swap its TestEZ for Jest.
- **Skip:** Knit, Roact, Red, Matter (archived); DataStore2, ByteNet, ProfileService (not updated).

## 3. Automation

| Tool | Stars / updated / license | Use | Verdict |
|---|---|---|---|
| `rojo upload` (7.8.0) + restart-servers call | — | Publish a game | **KEEP** |
| Asphalt | 174 / v2.0.2 2026-07-13 / MIT | Upload images, audio, animations; writes ID files | **KEEP** (replaces Tarmac) |
| Nevermore CLI | v4.56.0 2026-12-08 / MIT | Build, publish, cloud tests, asset upload in one | **Try** (untested on plain Rojo) |
| Lune + Roblox `openapi.json` | — | Our own small Open Cloud scripts | **KEEP** (no Lune lib exists) |
| openblox (Node) / rblx-open-cloud (Python v2.3.0) | — | Open Cloud from dashboard or Python | **KEEP** |
| rbxcloud CLI | no release since 2025-03 | CLI for Open Cloud | **MAYBE** |
| Mantle | unmaintained | Game settings as code | **SKIP** (copy idea: one `game.toml` per game) |
| run-in-roblox, save-to-roblox, jest-rodeo | stale | — | **SKIP** |

**Roblox APIs we can call directly:** icons/thumbnails (with A/B tests), game passes and dev products (beta), game settings, messages to live servers (live events), localization, analytics: DAU, revenue, retention (beta), ads (test stage — not for critical use).

- Studio MCP can do most of this with no API key; CI needs a key.
- No open-source analytics dashboard or localization sync exists — we'd build both.

## 4. Trend data / brainstorming

| Source | Cost | Gives | Verdict |
|---|---|---|---|
| Roblox's own APIs (`explore-api/v1/get-sorts`, `games.roblox.com/v1/games`) | Free, no login, 300 calls/min | Charts + players, visits, likes, favorites, genre | **KEEP** (undocumented; may break) |
| RoWatcher | Free, 500 calls/day; must credit "RoWatcher (rowatcher.com)" | Up to 730 days of daily player history | **KEEP** |
| Rolimons | Free, no terms | All 8,249 tracked games' players in one call | **MAYBE** (few calls/day) |
| Statroblox | $69/yr Pro | API + CSV | **MAYBE** |
| Rotrends, RoMonitor | — | Block automated access | **SKIP** |
| sajuworlds/roblox-by-the-numbers | Free, CC BY 4.0 | Every game pass + price in top 40 games (2026-11-10) | **KEEP** for pricing |
| Roobyx/awesome-game-design | 737, CC BY 4.0 | Game design reading list | **KEEP** |
| GitHub trackers | 0-1 stars, mostly no license | — | **SKIP**; `mmegasuporte/roblox-experience-pulse` looks fake — don't run |

- **Top pick:** build our own daily tracker (~40-line Node script sketched in notes, not yet run): save charts + stats to a dated CSV daily, pull history from RoWatcher for new games, weekly "who's rising" report. Feeds the idea scout skill with real numbers.

## Conflicts / unknowns

- Roblox's terms on scraping its public APIs: not found.
- Whether Claude writes better Luau or TypeScript: no real comparison exists.
- Some Wally versions and licenses (TopbarPlus, eternal-empire) unreadable.

## Bottom line

- Biggest wins: **extra MCP + skills pack** (better agent builds), **daily trend tracker** (real data for ideas), **one shared starter kit** for every game.
- Everything else is optional or already covered by Rojo + Studio MCP.

## Next steps

1. Install `EL4CTEO/roblox-skills` and `Chrrxs/robloxstudio-mcp` (after Roblox Studio is installed).
2. Build the daily trend tracker in the factory app.
3. Make one starter kit (ProfileStore + shop + Charm + Vide + Cmdr + Jest) used by every new game.
4. Add Asphalt to the asset pipeline when the first game needs images/sounds.
