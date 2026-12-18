# Open-source AI / MCP / agent tools for Roblox Studio and Luau

Checked: 2026-12-18. Stars, last push and license come from the GitHub API on 2026-12-18, unless marked otherwise.
Basics already covered elsewhere (not repeated here): built-in Studio MCP tool list, Rojo, luau-lsp, Open Cloud Luau Execution, rbxcloud, jestir. See `research_notes/Roblox game factory plan/tooling.md` and `reports/RoAutomation teardown 2026-12-18.md`.

## Top 5 picks

| # | Pick | Why |
|---|---|---|
| 1 | Chrrxs/robloxstudio-mcp | Second MCP next to the built-in one: multi-client playtests, live server/client Luau, profiler, memory |
| 2 | EL4CTEO/roblox-skills | 23 Luau skills, type-checked in CI, Claude Code plugin install |
| 3 | Roblox/open-game-eval | Roblox's own agent benchmark; copy its test format for our own checks |
| 4 | Roblox docs llms.txt + Roblox/creator-docs | Official docs packed for LLMs; free, current |
| 5 | frrazer/roblox-game-boilerplate | Agent-ready game template (AGENTS.md, strict Luau, ProfileStore) |

## 1. MCP servers for Studio

| Tool | Stars | Last push | License | What it gives us | Verdict |
|---|---|---|---|---|---|
| Built-in Studio MCP ([docs](https://create.roblox.com/docs/studio/mcp)) | n/a | ships with Studio | Roblox | Already our main bridge | KEEP: already in use |
| [Roblox/studio-rust-mcp-server](https://github.com/Roblox/studio-rust-mcp-server) | 515 | 2026-04-03 | MIT | Old official server. **Archived** (read-only) | SKIP: replaced by built-in MCP |
| [boshyxd/robloxstudio-mcp](https://github.com/boshyxd/robloxstudio-mcp) | 509 | 2026-06-06 | MIT | Was the top community server. **Archived** 2026-06-06; author points to Chrrxs fork | SKIP: archived |
| [Chrrxs/robloxstudio-mcp](https://github.com/Chrrxs/robloxstudio-mcp) (npm `@chrrxs/robloxstudio-mcp`) | 438 | 2026-12-16 | MIT | `solo_playtest`, `multiplayer_playtest`, `eval_server_runtime` / `eval_client_runtime`, `breakpoints` (no pause), `get_runtime_logs` per peer, script + micro profiler, `get_memory_breakdown`, `capture_screenshot`, input, safe `insert_asset` (strips scripts), `manage_monetization`, `manage_experience`. Video capture is Windows/WSL only | KEEP: fills built-in gaps (multiplayer tests, perf). Turn off monetization/experience tools for agents |
| [EL4CTEO/rbx-studio-mcp](https://github.com/EL4CTEO/rbx-studio-mcp) | 29 | 2026-12-10 | MIT | Rust server, 35 tools, in-Studio console that runs agents; Mac + Windows | MAYBE: backup if Chrrxs stalls |
| [hope1026/weppy-roblox-mcp](https://github.com/hope1026/weppy-roblox-mcp) | 96 | 2026-12-18 | Own license (free Basic, paid Pro) | Multi-place (5 Studios), sync, playtest, UI Studio, asset upload | SKIP: not open source; `curl \| bash` installer |
| [bdidk235/RobloxStudioMCP](https://github.com/bdidk235/RobloxStudioMCP) | 2 | 2026-12-17 | MIT | Wraps built-in MCP "with extended features and programmatic use" | MAYBE: could let our dashboard call Studio MCP directly. Tiny, unproven |
| [gurmyd/roblox-studio-live](https://github.com/gurmyd/roblox-studio-live) | 2 | 2026-09-14 | MIT | WebSocket server, live playtest hot-patching | SKIP: tiny |
| [drgost1/robloxstudio-mcp](https://github.com/drgost1/robloxstudio-mcp) | 7 | 2026-02-23 | MIT | 51 tools | SKIP: stale |
| [aaronaalmendarez/roblox-mcp](https://github.com/aaronaalmendarez/roblox-mcp) | 2 | 2026-04-20 | MIT | General server | SKIP: tiny, stale |
| [kolvian/roblox-mcp-server](https://github.com/kolvian/roblox-mcp-server) | 0 | 2026-02-03 | MIT | General server | SKIP: no users |
| [V4IN-GLORY/Gizmo](https://github.com/V4IN-GLORY/Gizmo) | 1 | 2026-12-16 | MIT | Scripted playtests, UI checks, profiling | SKIP: tiny; Chrrxs covers it |
| Nanoutrolley/roblox-studio-mcp | ? | ? | ? | Shows in search, GitHub API says "Not Found" | SKIP: gone or fake |
| [n4tivex/mcp-roblox-docs](https://github.com/n4tivex/mcp-roblox-docs) (also on PyPI `mcp-roblox-docs`) | 17 | 2026-09-15 | none | Docs lookup MCP (API, FastFlags, Open Cloud, Luau docs) | MAYBE: llms.txt does most of this, no license |

## 2. Skills, rules files, CLAUDE.md templates

| Tool | Stars | Last push | License | What it gives us | Verdict |
|---|---|---|---|---|---|
| [EL4CTEO/roblox-skills](https://github.com/EL4CTEO/roblox-skills) | 250 | 2026-12-01 | MIT | 23 skills (luau, security, data-stores, monetization, ui, testing, studio-mcp...). Checked vs Studio 0.748 (Nov 2026). CI type-checks examples in strict mode. `/plugin marketplace add EL4CTEO/roblox-skills` | KEEP: best kept-up skill pack |
| [MSayib/roblox-dev-skill](https://github.com/MSayib/roblox-dev-skill) | 169 | 2026-12-06 | MIT | 1 router skill + 20 guides. Verified vs Studio 0.749 on 2026-12-06. Good MCP guide (`references/mcp-integration.md`) | MAYBE: read its MCP guide; don't install next to EL4CTEO (overlap) |
| [nonlooped/roblox-suite](https://github.com/nonlooped/roblox-suite) | 51 | 2026-12-17 | MIT | 17 skills aimed at AI mistakes: old APIs, trusting the client, save overwrites | MAYBE: borrow for our Reviewer agent |
| [RoDesignerAI/roblox-skills](https://github.com/RoDesignerAI/roblox-skills) | 30 | 2026-12-18 | MIT | UI, effects, Blender export, store art | MAYBE: for Frame/Scenic agents |
| [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) | 16,247 | 2026-12-18 | Apache-2.0 | 82 skills over 12 engines; small Roblox part; "Game Loop" playtest idea | MAYBE: ideas only |
| [frrazer/roblox-game-boilerplate](https://github.com/frrazer/roblox-game-boilerplate) | 132 | 2026-11-10 | Unlicense | Rojo + Wally + Packet + ProfileStore + strict Luau + AGENTS.md | KEEP: starting template for new games |
| [m4bwav/roblox-agent](https://github.com/m4bwav/roblox-agent) | 5 | 2026-12-06 | MIT | 5 skills: safe MCP, code on disk, Open Cloud | SKIP: small; covered by EL4CTEO |
| [HuntaPrizle/vibeblox](https://github.com/HuntaPrizle/vibeblox) | 1 | 2026-10-05 | MIT | Rojo template + one-command quality gate | SKIP: tiny |
| [HasanRojin/roblox-master-skills](https://github.com/HasanRojin/roblox-master-skills) | 1 | 2026-12-04 | none | Rules pack | SKIP: no license |
| [MintCodes/roblox-dev-skills](https://github.com/MintCodes/roblox-dev-skills) | 0 | 2026-12-16 | MIT | 12 skills + Obsidian vault | SKIP: no users |
| [github774/roblox-claude-skills](https://github.com/github774/roblox-claude-skills) | 1 | 2026-10-17 | none | Skills + Obsidian | SKIP: no license |
| [kogical/skills](https://github.com/kogical/skills) (was kogical/roblox-skills) | 0 | 2026-12-17 | MIT | Scaffold skill | SKIP: no users |
| x-Yami-Sukehiro-x/roblox-luau-expert-skill | ? | ? | ? | Shows in search, API says "Not Found" | SKIP: gone |

## 3. Luau-aware LLM help (docs, models, evals)

| Tool | Stars | Last push | License | What it gives us | Verdict |
|---|---|---|---|---|---|
| [create.roblox.com/docs/llms.txt](https://create.roblox.com/docs/llms.txt) (88 KB) and `llms-full.txt` (26 MB); also `/docs/reference/engine/llms.txt` | n/a | live (HTTP 200 on 2026-12-18) | Roblox | Official docs index for LLMs. Each page also has `.md` version | KEEP: point agents here first |
| [Roblox/creator-docs](https://github.com/Roblox/creator-docs) | 957 | 2026-12-17 | CC-BY-4.0 | All docs + API YAML as files; clone and grep locally | KEEP: offline docs for agents |
| [luau-lang/luau](https://github.com/luau-lang/luau) | 6,239 | 2026-12-16 | MIT | The language itself | n/a: reference |
| [MaximumADHD/Roblox-Client-Tracker](https://github.com/MaximumADHD/Roblox-Client-Tracker) | 588 | 2026-12-14 | none | API dump per Studio version; shows what changed/deprecated | MAYBE: weekly "API changed" check |
| [Roblox/open-game-eval](https://github.com/Roblox/open-game-eval) (OpenGameEval; [paper](https://arxiv.org/abs/2610.02563)) | 79 | 2026-10-05 | MIT | 87 tasks run in real Studio via Open Cloud. Needs a `studio-evaluations` API key. Leaderboard top: Claude Fable 5 50.34% pass@1, Opus 4.6 48.05% | KEEP: tells us which model to use; reuse format for our own tests |
| [Roblox/cube](https://github.com/Roblox/cube) | 1,379 | 2026-05-28 | Custom (GitHub can't read it) | Text to 3D mesh model | SKIP: Studio MCP `generate_mesh` already gives us this |
| [imezx/luau-bench](https://github.com/imezx/luau-bench) | 3 | 2026-03-17 | MIT | LLM Luau test harness outside Studio | SKIP: OpenGameEval is better |
| [TorpedoSoftware on Hugging Face](https://huggingface.co/TorpedoSoftware) (Luau-Devstral-24B, R1-Distill-Qwen-14B-Roblox-Luau, LuauLeetcode data, Roblox LLM Leaderboard) | n/a | models ~Dec 2025 | not checked | Fine-tuned open Luau models | SKIP: Claude scores higher; we don't run local models |
| [Roblox/luau_corpus](https://huggingface.co/datasets/Roblox/luau_corpus) dataset | n/a | not checked | MIT (per search) | Luau code for training | SKIP: only for training models |

## 4. AI playtesting and headless tests

| Tool | Stars | Last push | License | What it gives us | Verdict |
|---|---|---|---|---|---|
| Chrrxs `multiplayer_playtest` + per-peer eval | see §1 | | | 2+ clients in Studio; check replication | KEEP (see §1) |
| [jsdotlua/jest-lua](https://github.com/jsdotlua/jest-lua) | 58 | 2024-12-23 | MIT | Jest for Luau; works with Open Cloud Luau Execution | MAYBE: standard but no push in 2 years |
| [Sleitnick/rbxcloud](https://github.com/Sleitnick/rbxcloud) | 144 | 2025-03-23 | MIT | CLI for Luau Execution | MAYBE: stale; plain `curl` to the API works too |
| [B0gsto/chad-tycoon PR #57](https://github.com/B0gsto/chad-tycoon/pull/57) | 0 | 2026-10-26 | none | Worked example: each PR publishes a test place, runs `tests/*.luau` via Luau Execution | MAYBE: copy the pattern. Note: place scripts and physics don't run in a task; tests must call boot code |
| Roblox Playtesting Agent (beta, in Assistant) | n/a | Apr 2026 | closed | Already in tooling notes | n/a |

No open-source "AI plays your game like a kid" bot found.

## 5. "AI makes Roblox games" apps (our competitors / idea sources)

| Tool | Stars | Last push | License | What it does | Verdict |
|---|---|---|---|---|---|
| [S4US/Roqer](https://github.com/S4US/Roqer) | 237 | 2026-11-29 | AGPL-3.0 | Desktop agent: plans, builds, scripts, playtests; uses your Claude/ChatGPT plan; autonomy levels; Rojo-aware edits | MAYBE: study its UI and safety levels. AGPL: don't copy code into our app |
| [Kars32/Roqer](https://github.com/Kars32/Roqer) | 0 | 2026-11-11 | AGPL-3.0 | Copy of Roqer | SKIP: copy, not the source |
| [Onur45500/blockforge](https://github.com/Onur45500/blockforge) | 8 | 2026-09-12 | MIT | Desktop app: roblox-ts + Rojo + Studio MCP + Open Cloud + Claude Code | SKIP: same idea as ours, small |
| [princeofscale/bloxforge](https://github.com/princeofscale/bloxforge) | 8 | 2026-10-15 | MIT | Agent toolkit; Studio changes come back to disk only through a reviewed preview step | SKIP: but the "preview before Studio→git" idea is worth copying |
| [cayleb-james2008/open-ro](https://github.com/cayleb-james2008/open-ro) | 1 | 2026-12-18 | MIT | Rust/React Studio IDE, "open Ropilot" | SKIP: tiny |
| [jckxbt/bloxsmith](https://github.com/jckxbt/bloxsmith) | 0 | 2026-01-23 | none | Web app: prompt to Rojo project | SKIP: dead |

## Could not verify

- Star counts are a 2026-12-18 snapshot; search sites showed different numbers.
- Tool lists come from READMEs. None installed or tested.
- Cube license: GitHub shows "NOASSERTION"; third parties say MIT.
- MSayib claims Studio has 18 built-in `rbx-*` skills. Not checked in Studio.
- Claim that Studio MCP `http_get` only fetches `.md` / `llms.txt` URLs: second-hand.
- npm download counts and DevForum threads were not read.
- Hugging Face model licenses and dates not checked.
- Nanoutrolley and x-Yami repos: in search results, but GitHub API says "Not Found".
