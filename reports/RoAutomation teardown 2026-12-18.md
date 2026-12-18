# RoAutomation teardown (2026-12-18, full pass)

**What I looked at**
- Every screen of the live demo (roautomation.dev/demo), clicked through by a script: 65 screens, with screenshots and text.
- All 23 guides, the FAQ (39 questions), the full update log (0.2.43 to 0.2.56), pricing, the terms and privacy pages, the V1 page, and the free Game Review page.
- Roblox's own docs on the Studio MCP server.

**What I could not see**
- The real desktop app. It needs a paid plan.
- The demo's "New game", "Edit & approve" and Settings detail screens. They are locked behind "Pick a plan".
- Their agent prompts and playbook. Their terms also forbid copying these.
- We copy features and the workflow only. We do not copy their name, art, prompts or code.

---

## 1. What it is, in one line

A desktop app that runs Claude Code agents on your own computer. The agents build Roblox games inside your own Roblox Studio, and you approve their work on one dashboard.

## 2. How it works under the hood

| Part | How they do it |
|---|---|
| AI | Claude Code on your own Claude plan or API key. Each agent is a Claude Code run with its own rules. |
| Talking to Studio | Their own Studio plugin plus Roblox's built-in Studio MCP server. |
| Uploads | A Roblox Open Cloud key that you make. One key works for every game in your group. |
| Code on disk | One "studio folder" on the Desktop: `games/<game>/`, `games/<game>/references`, `assets-local/`, `benchmarks/`. |
| Running games at the same time | "Lanes". Each lane is one Studio window with one game's place open. Up to 5 lanes. An agent waits if its Studio is busy. |
| How many agents at once | Set by your Claude plan: 2 on Pro, 3 on Max, 6 on Ultra. With 12 GB of RAM or less, one at a time. It slows down when your plan's limits fill faster than the clock. |
| Memory | Each agent keeps its own notes per game and its own rejections. "Make sure the agents know" saves a rule for good. Old notes are archived once a day. |
| Playbook | A 450k-word design guide. Each agent reads only its own chapters, and only what its task needs. |
| Testing | Studio MCP starts Play, reads the logs and takes screenshots at PC, phone and gamepad sizes. The UI is tested with real clicks. |
| 3D and effects | Blender runs in the background with no window, driven by agents through "MCP for Blender". Optional fal.ai and Meshy keys. |
| Trend data | Snapshots of Roblox's public charts every day at 20:00 UTC. They compare the same hour, day to day. |
| Live numbers | Roblox analytics (retention, Robux, sessions), plus tracking events the agents put inside each game (where players leave, which tutorial step). |
| Saves to Roblox | Agents upload saved versions players can't see. You make a version live yourself in Creator Hub. |

## 3. The pipeline (from their Help page)

| Step | Who | What you do |
|---|---|---|
| 1. Pitch | Pulse | Pick one on Pitches |
| 2. Design | Architect | Answer its design questions |
| 3. Pre-production | Librarian, Balance, Merchant, Frame, Scenic, Splash | Decisions land on Home |
| 4. Build | Builder, Frame, Scenic, then Playtest | Try builds when asked |
| 5. Tune | Balance | Price calls |
| 6. Art | Splash | Approve the icon and thumbnails |
| 7. Ship | Builder, then Kid Tester | Test it, then publish |
| 8. Live | Liveops | Ads and prices stay yours |

- The Producer checks every step before the next one starts.
- The Reviewer reads purchase, save, remote and admin code before the first playtest and before any live build. It never edits.
- Each game moves through stages: **Design, First build, Full build, Polish**. First builds use plain shapes on purpose.
- **Keep improving (autopilot):** after 15 quiet minutes, the Producer plans the next batch of work. Switch it to "Finished" to stop.

## 4. Screens (seen in the demo)

**Layout:** left menu, a game switcher at the top ("All games" or one game, which filters every page), "N agents working" at the bottom, and ⌘K search.

1. **Home:** greeting, game chips (one per game, with a Play button), "Ask the Lead" box, New task, Pause all, a "Needs you" count, the "What's happening" feed (agent · game · time · step), a "Live now" panel (each agent, its job, how many queued), and an "Elsewhere" list of work in other games.
2. **To-do list:** only things only you can do (a decision, a click on Roblox, a key).
3. **Lead chat:** one long chat. The Lead makes a plan, hands the work out, posts updates, and points you to Review. It shows question cards (pick an answer) and permission cards (Allow / No).
4. **Team:** one chat per agent (15 of them).
5. **Tasks:** every job as waiting, working, back to you, or done. Buttons: Looks good / Send back with a note / Drop / Carry on (when a task runs "Out of steps").
6. **Review:** a grid of pictures and clips. Filters: To review, Changes asked, Approved, Rejected, Everything, plus by agent and older versions. Each card has Approve / Reject / "Mark it up" (draw on it). There is Approve all, and agent work is shown beside your reference.
7. **Games:** one card per game showing its stage, version (v167) and "1 working". The **game page** has: Play, Roblox page, Pause, Publish…, Remove; a progress bar of stages; "Lives on Roblox in" (experience and group); the look (Stud / Stylized / Realistic / Custom); the menu theme; an **art budget ($0 of $15)**; Keep improving on/off; References (drop screenshots or video); open work; and tabs for Overview and Live numbers.
8. **Pitches:** filters (genre chips, free text, "must be growing 2+ days", "must already earn", "games you like"). Pitch cards show: how it's different, the closest rival, top-earning rank, players, like %, upvotes per day, number of similar games, how it plays, the first 60 seconds, the goal at 10-15 minutes, how it makes money, the clip moment, the icon idea, systems, risks, and the look. Buttons: Approve / Edit & approve / Request changes / Decline. There is a side-by-side compare. Approving one pitch withdraws the others.
9. **Liveops:** per game: players now, servers, fps, ping, peak, joins, visits, like ratio, D1, D7, session length and paying players, each **against a target**. Tabs: Where players leave (last place, tutorial step), Sessions/money/errors (Robux by product, script errors), Trends, Benchmarks (value vs target), and Fixes & reports. The **fix ledger** gives each fix a guess and a 72-hour check window. A "Brought to your attention" list puts the most urgent first, with the agent who handles each.
10. **Library:** free packs sorted by style (Stud / Stylized / Realistic), your own packs, and checked Creator Store models.
11. **Create:** 3D models, VFX, thumbnails and TikTok promos made from a sentence.
12. **Market / Pro / Asset Packs:** paid extras.
13. **Help:** a 9-step "Start here" checklist that ticks itself off.
14. **Settings:** keys, Claude, how many Studios at once, what agents may do without asking, theme, phone, usage, Check my setup.

## 5. Rules worth copying

- Nothing goes live, goes public, or spends money without your yes. Agents prepare these steps; you start them.
- Agents can't play other people's games, so you give them 10-30 screenshots and a 3-10 minute video of the game yours builds from.
- Your live game is protected. Agents work on a copy, and you press "The copy matches" before they can save to the real game.
- Keys live only in Settings, never in chat.
- The next playtest starts from a fresh save. Money and items are always given out by the server; the screen only asks.
- Short tasks use less of your Claude plan than one endless chat.

## 6. Running many games at once (the worktree question)

- **No worktrees needed.** Each game is its own folder, `games/<game>/`, with its own git repo. Worktrees only help when two agents edit the *same* game's files at once.
- **A lane = one Studio window = one game.** Roblox's Studio MCP now supports this. `list_roblox_studios` lists every open Studio, and each tool call names its target with `studio_id`.
- **Rule:** one agent per Studio at a time. Others queue (same as RoAutomation).
- **How many at once:** set by the Claude plan (Pro 2, Max 3) and capped at 3 games (council verdict).
- Two agents on one game at once (e.g. Builder plus Frame): later, only if needed. Each would need its own worktree and its own copy of the place.

## 7. Build list for our factory

**Keep: v1 (core)**
1. Games list plus game page (stage bar, references, open work, Pause, "Keep improving").
2. Home: Needs you, the What's happening feed, the Live now panel, Pause all.
3. Lead chat with question and permission cards.
4. Tasks board (Looks good / Send back / Drop).
5. Review inbox (Approve / Reject / note).
6. Lanes: one Studio per game, a task queue per lane.
7. Agent notes plus "make sure the agents know" rules.

**v2**
8. Pitches (built on our `roblox-idea-scout` skill) with Approve / Decline.
9. Liveops: public numbers first, then Roblox analytics, the fix ledger, and targets.
10. A Help "Start here" checklist and Check my setup.

**Skip (noise)**
Asset Packs store, TikTok promo maker, Market chart history, phone remote, the Create tab (VFX and cutscenes), the 3D model viewer, billing, themes, and community sharing.

**Agents: start with 6, not 15**
| Ours | Covers their |
|---|---|
| Lead | Lead, Producer |
| Scout | Pulse, Score my idea |
| Designer | Architect, Balance, Merchant |
| Builder | Builder, Frame, Scenic, Librarian |
| Tester | Playtest, Kid Tester, Reviewer |
| Liveops | Liveops, Splash (thumbnails) |

## Sources
- https://roautomation.dev/ , /demo , /faq , /changelog , /guides (all 23) , /plans , /review , /terms , /privacy , /v1
- [Roblox: Connect to the Studio MCP server](https://create.roblox.com/docs/studio/mcp)
- [DevForum: Studio MCP multi-agent improvements](https://devforum.roblox.com/t/studio-mcp-multi-agent-improvements-and-connected-ai-clients/4820583)
- [DevForum: Studio built-in MCP server and playtest automation](https://devforum.roblox.com/t/assistant-updates-studio-built-in-mcp-server-and-playtest-automation/4474643)
