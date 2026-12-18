# Open-source Roblox helpers: frameworks, libraries, kits (checked 2026-12-18)

## How this was checked
- Stars, last push, license and archived status come from the GitHub API on 2026-12-18.
- "Last push" means the latest push to any branch. It is not always a release.
- "Release" is the newest GitHub release tag and its date. Many Roblox libs ship on Wally without GitHub releases.
- Verdicts are for our setup: Claude Code writes Luau, Rojo syncs it, Wally installs packages, and we ship small genre games fast.
- Already known (see `../Roblox game factory plan/tooling.md`): ProfileStore, Jest-Lua, Knit archived, TestEZ archived.

## Recommended starter stack (TL;DR)
| Need | Pick | Why |
|---|---|---|
| Saves | ProfileStore | Session-locked, de facto standard, has a dev-product guide |
| Dev products | ProfileStore "devproducts" pattern (own ~80-line module) | No good standalone lib exists |
| Networking | Plain RemoteEvents first; Blink or Zap when needed | Fewer moving parts for agents; Blink/Zap give typed, fast, checked remotes |
| State to client | Charm (+ its sync helper) | Small, active, simple atoms |
| UI | Vide (or Fusion 0.3) | Pure Luau, reactive, small; React-Luau is heavier |
| Debug UI | Iris | Fast dev panels |
| Cleanup / signals / misc | Sleitnick/RbxUtil (Trove, Signal, TableUtil, Comm) | Active, one source, Wally-ready |
| Promise | evaera/roblox-lua-promise | Stable, every lib uses it |
| Admin / live events | Cmdr | Active, typed commands, good for live-ops |
| Tests | Jest-Lua / Roblox jest-roblox | Already chosen |
| Lint/format/types | selene, StyLua, luau-lsp | Already chosen; all pushed Nov-Dec 2026 |
| Language | Luau (not roblox-ts) | Matches all docs, Studio MCP and our tooling |

## 1. Save data
| Lib | Link | Stars | Last push | Release | License | What it gives us | Verdict |
|---|---|---|---|---|---|---|---|
| ProfileStore | https://github.com/MadStudioRoblox/ProfileStore | 385 | 2025-07-31 | none (Wally/model) | Apache-2.0 | Session-locked player saves, auto-save, ProfileService keys load as-is | **KEEP**: standard, stable; no push in 2026 but considered finished |
| Lapis | https://github.com/nezuo/lapis | 84 | 2026-12-12 | v0.3.3 (2024-08-24) | MIT | Session locking, migrations, validation, auto-close on shutdown; docs show dev-product handling via `recentPurchases` | **MAYBE**: best migrations story; fallback if ProfileStore lacks migrations |
| Lyra | https://github.com/paradoxum-games/lyra | 164 | 2026-03-25 | v0.6.0 (2025-07-08) | MIT | Locking, migrations, auto-sharding, **transactions for trades** | **MAYBE**: only one with safe multi-player trades; README says "early development", not for prod |
| ProfileService | https://github.com/MadStudioRoblox/ProfileService | 333 | 2024-10-13 | - | Apache-2.0 | Old version of ProfileStore | **SKIP**: replaced by ProfileStore |
| DataStore2 | https://github.com/Kampfkarren/Roblox | 418 | 2023-06-27 | - | no clear license | Old backup-style saves | **SKIP**: dead since 2023, no session lock |
| Suphi DataStoreModule | DevForum only | - | not verified | - | not verified | Popular alt with locking | **SKIP**: not on GitHub, couldn't verify |

### Offline progress (idle / grow games) — pattern, no lib needed
- Save `lastSeen = os.time()` (or `DateTime.now().UnixTimestamp`) in the profile on leave and in `BindToClose`.
- On join: `offline = math.clamp(os.time() - lastSeen, 0, CAP)`; reward = rate x offline.
- Cap it (e.g. 8-24 h) so clock tricks or long breaks don't break the economy.
- Use one clock everywhere; never mix `tick()` and `os.time()`.
- For crops/timers: store the **finish time** (`readyAt`), not a countdown. Then "grow while offline" is free.
- Sources: [DevForum offline earnings](https://devforum.roblox.com/t/how-to-make-an-offline-earning-system/3761245), [offline progress thread](https://devforum.roblox.com/t/how-do-i-make-a-offline-progress-system/1979611). Community posts only, no official doc.

## 2. Shops / monetization
| Item | Link | Stars | Last push | License | What it gives us | Verdict |
|---|---|---|---|---|---|---|
| ProfileStore dev-products guide | https://madstudioroblox.github.io/ProfileStore/devproducts | - | not dated | Apache-2.0 | 2 ProcessReceipt patterns; the second caches PurchaseIds so a purchase isn't lost when DataStores fail | **KEEP**: copy this into our shared `Monetization` module |
| Lapis dev-product doc | https://deepwiki.com/nezuo/lapis/6.2-developer-product-handling | - | - | MIT | `recentPurchases` list to block double grants | **MAYBE**: same idea, only if we use Lapis |
| 6531503070/ProcessReceipt | https://github.com/6531503070/ProcessReceipt | 0 | 2025-02-28 | MIT | Typed ProcessReceipt wrapper | **SKIP**: 0 stars, unknown author |
| Hanyongchan/luau-receipt-guard, Kelvarion/roblox-receipt-idempotency-example | GitHub | 0 | 2026-12 | MIT | Idempotent receipt examples | **SKIP**: brand new, 0 stars; read only as reference |
- Finding: no widely used open-source dev-product or game-pass library exists (GitHub search, 2026-12-18).
- Plan: one small shared module with `ProcessReceipt` + a product table + `UserOwnsGamePassAsync` cache + `PromptGamePassPurchaseFinished`. Write Jest tests for "grant once".

## 3. Networking
| Lib | Link | Stars | Last push | Release | License | What it gives us | Verdict |
|---|---|---|---|---|---|---|---|
| Blink | https://github.com/1Axen/blink | 210 | 2026-12-11 | v1.0.0-pre.12 (2026-11-19) | MIT | Schema file -> generated typed Luau remotes, buffer-packed, checks client data | **KEEP** (when bandwidth matters): fastest in community benches, very active |
| Zap | https://github.com/red-blox/zap | 194 | 2026-06-23 | v0.6.29 (2026-06-23) | MIT | Same idea as Blink (schema -> code) | **MAYBE**: good, slower updates than Blink |
| ByteNet | https://github.com/ffrostfall/ByteNet | 191 | 2025-08-01 | v0.4.3 (2024-03-10) | MIT | Runtime-defined buffer packets | **SKIP**: stale; forum says big buffers can crash servers |
| Warp | https://github.com/imezx/Warp | 35 | 2026-10-09 | 1.1.0-pre8 | MIT | Fast remotes wrapper | **SKIP**: small user base |
| Red | https://github.com/red-blox/Red | 55 | 2024-02-18 | - | MIT | - | **SKIP**: archived |
| Packet (Suphi) | DevForum https://devforum.roblox.com/t/3573907 | - | not verified | - | not verified | Buffer networking with size guards | **SKIP**: not checked on GitHub |
- Note: for simple tycoon/sim games, plain RemoteEvents in one `Remotes` module are fine. A schema tool (Blink) is good for agents because the schema is one readable file.
- Source: [Zap or ByteNet thread](https://devforum.roblox.com/t/zap-or-bytenet-performance-security/2888968), [Blink thread](https://devforum.roblox.com/t/blink-an-idl-compiler-written-in-luau-for-roblox-buffer-networking-0185/2959671?page=8).

## 4. State / replication
| Lib | Link | Stars | Last push | Release | License | What it gives us | Verdict |
|---|---|---|---|---|---|---|---|
| Charm | https://github.com/littensy/charm | 281 | 2026-11-27 | 0.12.0-alpha.0 (2026-11-27) | MIT | Atoms (small state boxes) + server-to-client sync | **KEEP**: active, tiny, fits Vide |
| Reflex | https://github.com/littensy/reflex | 110 | 2025-12-21 | - | MIT | Redux-style store with sync | **SKIP**: same author now pushes Charm |
| ReplicaService | https://github.com/MadStudioRoblox/ReplicaService | 73 | 2024-10-16 | - | Apache-2.0 | Replicate server tables to clients | **MAYBE**: pairs with ProfileStore; no 2026 push |
| Rodux | https://github.com/Roblox/rodux | 339 | 2026-12-10 | - | Apache-2.0 | Redux for Luau (Roblox-owned) | **SKIP**: verbose for small games |
| jecs (ECS) | https://github.com/Ukendio/jecs | 491 | 2026-12-04 | v1.0.15 (2026-12-02) | MIT | Fast entity-component system | **MAYBE**: only for many-NPC survival games; overkill for tycoons |
| Matter (ECS) | https://github.com/evaera/matter | 142 | 2024-07-16 | - | MIT | - | **SKIP**: archived |

## 5. UI
| Lib | Link | Stars | Last push | Release | License | What it gives us | Verdict |
|---|---|---|---|---|---|---|---|
| Vide | https://github.com/centau/vide | 377 | 2026-10-26 | 0.4.1 (2026-07-11) | MIT | Small reactive UI in plain Luau | **KEEP**: active, little code per screen |
| Fusion | https://github.com/dphfox/Fusion | 837 | 2026-02-02 | v0.3-beta (2024-08-30) | MIT | Reactive UI, biggest Luau UI user base | **MAYBE**: popular, but release stuck at 0.3 since 2024 |
| React-Luau (official) | https://github.com/Roblox/react-luau | 611 | 2026-12-10 | v17.0.1 (2024-01-18) | MIT | React 17 port, Roblox uses it in-house | **MAYBE**: agents know React; heavier setup |
| react-lua (jsdotlua) | https://github.com/jsdotlua/react-lua | 590 | 2025-05-23 | - | MIT | Community copy of the same | **SKIP**: use Roblox/react-luau |
| Roact | https://github.com/Roblox/roact | 626 | 2023-12-13 | - | Apache-2.0 | - | **SKIP**: archived |
| Iris | https://github.com/SirMallard/Iris | 376 | 2026-12-12 | v2.5.1 (2026-03-27) | MIT | Immediate-mode debug panels | **KEEP**: dev/admin panels, not player UI. Moved from Michael-48 |
| TopbarPlus | https://github.com/1ForeverHD/TopbarPlus | 260 | 2026-11-20 | - | custom (NOASSERTION) | Top-bar buttons (shop, settings) | **MAYBE**: handy; check license text |
| Stud-UI-Clean-Roblox | https://github.com/TemporaryLooker22/Stud-UI-Clean-Roblox | 134 | 2026-10-19 | - | MIT | Agent skill + Luau UI kit | **MAYBE**: look before use; unknown author |
| isaiahagi/roblox-ai | https://github.com/isaiahagi/roblox-ai | 406 | 2026-12-09 | - | MIT (game art not reusable) | UI reference library + Claude Code skill + MCP search tool | **MAYBE**: good design references for agents |

## 6. Utility
| Lib | Link | Stars | Last push | License | What it gives us | Verdict |
|---|---|---|---|---|---|---|
| Sleitnick/RbxUtil | https://github.com/Sleitnick/RbxUtil | 486 | 2026-11-21 | MIT | Trove (cleanup), Signal, TableUtil, Comm, Timer, Input, Streamable, etc. on Wally | **KEEP**: one trusted source for small helpers |
| Janitor | https://github.com/howmanysmall/Janitor | 158 | 2026-07-28 | MIT | Cleanup (same job as Trove) | **SKIP**: pick Trove only |
| Promise | https://github.com/evaera/roblox-lua-promise | 363 | 2024-08-06 | MIT | Promises for async code | **KEEP**: stable, finished |
| GoodSignal | https://github.com/stravant/goodsignal | 75 | 2025-08-28 | MIT | Fast signal | **SKIP**: RbxUtil Signal covers it |
| LemonSignal | https://github.com/Data-Oriented-House/LemonSignal | 51 | 2026-07-13 | MIT | Faster signal | **SKIP**: same |
| t | https://github.com/osyrisrblx/t | 338 | 2025-03-11 | MIT | Runtime type checks for remote args | **MAYBE**: only if not using Blink (Blink checks already) |
| Cmdr | https://github.com/evaera/Cmdr | 565 | 2026-11-26 | MIT | Admin console with typed commands; run live events, give items, test | **KEEP**: v1.13.1 (2026-09-30), active |
| Adonis | https://github.com/Epix-Incorporated/Adonis | 530 | 2026-12-12 | MIT | Full admin system | **SKIP**: big; Cmdr is enough |
| ZonePlus | https://github.com/1ForeverHD/ZonePlus | 103 | 2024-07-04 | MIT | Enter/leave zones (fishing spots, shops) | **MAYBE**: works but stale; `Touched`/spatial queries may do |
| NevermoreEngine | https://github.com/Quenty/NevermoreEngine | 654 | 2026-12-17 | MIT | Huge package monorepo + deploy/test tooling | **SKIP**: too big to learn; fine to read code |
| Knit | https://github.com/Sleitnick/Knit | 634 | 2024-07-31 | MIT | - | **SKIP**: archived |

## 7. Templates, kits, full games
| Repo | Link | Stars | Last push | License | What it is | Verdict |
|---|---|---|---|---|---|---|
| rodrigo-guerraa/roblox-hub | https://github.com/rodrigo-guerraa/roblox-hub | 44 | 2026-12-16 | MIT | Rojo template for Claude Code + drop-in systems (save w/ migrations, economy, remotes, monetization, live-ops, quests, UI kit) + 18 skills | **KEEP (to study)**: closest to our factory; read and borrow. Uses TestEZ, swap for Jest |
| WojciechJelen/roblox-dev-kit | https://github.com/WojciechJelen/roblox-dev-kit | 5 | 2026-10-26 | MIT | Claude Code plugin + kit for Roblox | **MAYBE**: tiny; skim |
| ryanlua/templates | https://github.com/ryanlua/templates | 13 | 2026-12-13 | MIT | Dev-container templates with Rojo | **MAYBE**: CI/dev-container reference |
| BrookenRecord/roblox-project-template | https://github.com/BrookenRecord/roblox-project-template | 64 | 2024-03-09 | MIT | Rojo + darklua + tooling template | **SKIP**: stale |
| littensy/slither | https://github.com/littensy/slither | 202 | 2026-03-01 | MIT | Full casual game (roblox-ts, Charm-style state) | **MAYBE**: learn structure; it's TS |
| evilbocchi/eternal-empire | https://github.com/evilbocchi/eternal-empire | 17 | 2026-12-16 | not clear | Complete open tycoon game | **MAYBE**: tycoon reference; license unclear, don't copy code |
| retrospec13/skyrally-public | https://github.com/retrospec13/skyrally-public | 3 | 2026-11-14 | MIT | Full racing game | **SKIP**: wrong genre |
| LastTalon/sentinel-core | https://github.com/LastTalon/sentinel-core | 13 | 2023-10-07 | MIT | Co-op wave survival game | **MAYBE**: only open co-op survival found; old |
| MonzterDev/Roblox-TS-Template | https://github.com/MonzterDev/Roblox-TS-Template | 70 | 2024-03-11 | none | TS sim template | **SKIP**: no license, stale |
| B-Ricey763/Roblox-Studio-Tycoon | https://github.com/B-Ricey763/Roblox-Studio-Tycoon | 38 | 2022-07-26 | none | Tycoon tutorial code | **SKIP**: old, no license |
| Round systems, fishing, pet hatching repos | GitHub search | 0 each | 2025-2026 | mixed | Small personal projects | **SKIP**: none with users; write our own |
- **Warning:** many 2026-12-18 repos with ~70 stars and SEO titles ("Best Open Source Roblox Tycoon Template 2026") look fake. Example `pogogt12/slime-tycoon-forge`: no Luau code, only README, SVGs and index.html. Treat as likely malware lures. Never download.
- No official Roblox tycoon/simulator template on GitHub (Roblox org search, 2026-12-18). Studio's built-in templates are the official option.

## 8. roblox-ts vs Luau for AI agents
| Option | Link | Stars | Last push | Release | Verdict |
|---|---|---|---|---|---|
| roblox-ts | https://github.com/roblox-ts/roblox-ts | 1362 | 2026-12-18 | v3.0.0 (2024-09-12) | **SKIP for now** |
| Flamework (TS only) | https://github.com/rbxts-flamework/core | 163 | 2025-09-04 | - | **SKIP**: needs TS |
- For TS: strict nil checks at compile time; one studio says AI tools do better with TS ([Last Level](https://lastlevel.pages.dev/blog/why-we-use-typescript-instead-of-luau), opinion).
- Against TS: extra compile step; Studio errors point to compiled Luau; Studio MCP, Roblox Assistant, docs and most libs are Luau-first ([DevForum thread](https://devforum.roblox.com/t/luau-vs-typescript-roblox-ts-for-production-roblox-games/4757257)).
- Our call: Luau with `--!strict` + luau-lsp gets most of the type safety without a second language.
- No real benchmark of Claude on TS vs Luau found.

## 9. Testing / linting (new, beyond known)
| Tool | Link | Stars | Last push | License | What | Verdict |
|---|---|---|---|---|---|---|
| Roblox/jest-roblox | https://github.com/Roblox/jest-roblox | 57 | 2026-12-08 | MIT | Roblox's own Jest repo, now public and active | **KEEP**: watch it; jsdotlua/jest-lua (58 stars) last pushed 2024-12-23 |
| boatbomber/JestLuaTestServer | https://github.com/boatbomber/JestLuaTestServer | 3 | 2026-07-03 | Apache-2.0 | `/test` endpoint to run Jest from CLI | **MAYBE**: fast local test loop |
| jackTabsCode/jest-companion | https://github.com/jackTabsCode/jest-companion | 1 | 2026-02-17 | MIT | Run jest-lua from command line | **MAYBE**: same need |
| luau-lang/lute | https://github.com/luau-lang/lute | 380 | 2026-12-18 | MIT | Official standalone Luau runtime | **MAYBE**: Lune alternative; watch |
| darklua | https://github.com/seaofvoices/darklua | 259 | 2026-07-13 | MIT | Rewrites Luau (e.g. string requires) | **MAYBE**: only if require paths need it |
| pesde | https://github.com/pesde-pkg/pesde | 141 | 2026-12-17 | MIT | Package manager, can pull from Wally | **SKIP**: Wally is enough |
| Wally | https://github.com/UpliftGames/wally | 532 | 2026-10-12 | MPL-2.0 | Package manager | **KEEP** (known) |
| rbxcloud | https://github.com/Sleitnick/rbxcloud | 144 | 2025-03-23 | MIT | Open Cloud CLI | **MAYBE**: no 2026 push; Rojo 7.8 `upload` may cover it |
| 2cey/rbx-audit, ezo321/luaushield | GitHub | 0 | 2026-12 | MIT / none | Static checks for remotes, DataStore bugs | **SKIP**: brand new, untested |

## What I couldn't verify
- ProfileStore has no GitHub releases; last code change 2025-07-31. Couldn't confirm current Wally version.
- Wally package versions for most libs were not checked.
- Suphi DataStoreModule and Packet: DevForum-only, no GitHub data pulled.
- Fusion: no new release since v0.3-beta (2024-08-30), though pushes continue. Unclear if 0.4 is near.
- Licenses for TopbarPlus and eternal-empire show as custom/unclear on GitHub.
- Star counts are a rough popularity signal; Roblox devs often use Creator Store models instead of GitHub.
- No head-to-head data on AI agents writing TS vs Luau.
