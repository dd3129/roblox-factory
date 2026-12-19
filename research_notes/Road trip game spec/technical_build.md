# Road Trip Game — Technical Build Notes

Researched 2026-12-19. Scope: how to build a co-op road-trip survival game (vehicle + 50-mile road + loot + NPC waves) on Roblox, phone-first.
Tags: **[doc]** = Roblox official docs · **[forum]** = DevForum community · **[inferred]** = my guess, test it · **[not found]** = could not confirm.
GitHub stats pulled from the GitHub API on 2026-12-19 (stars | license | last push).

---

## 0. Top decisions (short)

| # | Decision | Why |
|---|---|---|
| 1 | Vehicle follows the road path (spline), not free physics, in v1 | No flips, no ownership cheats, passengers stand safely, easy on phones |
| 2 | Week 1: test **Server Authority** mode (`Workspace.AuthorityMode = Server`) with a moving vehicle + 4 players | Engine fix for speed/teleport cheats + vehicle sync, full release 2026-07-09 |
| 3 | Road = handmade tiles placed by code from a seed, chunks spawn ahead / delete behind | Proven pattern (Dead Rails style), agents can build tiles in code |
| 4 | Never go past ~5,000 studs from (0,0,0): use a "ring road" or recenter | Float shake starts ~6,000–8,000 studs [forum] |
| 5 | Enemies: server brain at 10–20 Hz, simple steering, no Humanoid, client draws them | Humanoid + replication is the main NPC cost [forum] |
| 6 | Guns: client raycast for feel, server checks every hit | No trust in client hits |
| 7 | Items: every item has a unique id + one owner; all moves are server actions | Stops dupes |
| 8 | Network: **Blink** (typed, buffer-packed remotes) | Most active, best benchmarks [forum] |
| 9 | Lobby place + reserved run servers via `TeleportService`, party via `Player.PartyId` | Standard pattern |
| 10 | Tests: Lune (pure logic) + Jest-Roblox (in-engine) + Studio MCP playtests (bot drive/soak) | Agents can run all three |

---

## 1. Vehicle

### Options

| Option | Link | Stats | Good | Bad |
|---|---|---|---|---|
| A-Chassis | https://github.com/lisphm/A-Chassis | 115★ · MPL-2.0 · 2026-11-21 | Real car feel, many tunes | Forces driver ownership (client) [forum]; flips; heavy; passengers jitter |
| Raycast suspension (DIY / small libs) | https://github.com/ok-liam/raycastsuspensionwheel | 17★ · MIT · 2023-07-10 | Light, arcade, stable | Tied to frame rate if done in RenderStepped [forum]; must write yourself |
| Raycer (arcade, A-Chassis-inspired) | https://github.com/Ransomwave/Raycer | 1★ · MIT · 2026-11-04 | New, arcade | Tiny user base |
| OpenChassis (OpenDriveLabs) | https://github.com/OpenDriveLabs/OpenChassis | 2★ · MPL-2.0 · 2026-12-19 | FPS-independent | Very new |
| **Custom guided vehicle (recommended)** | — | — | No flips, server owns speed, cheap, phone-safe | Less "free driving" |

### Recommended: guided vehicle [inferred, matches Dead Rails train idea]
- Road is a spline (list of points). Vehicle state = `distance` along road + `laneOffset` + `speed`.
- Driver controls only: throttle, brake, steer left/right inside road width (lane offset), horn.
- Server owns `speed` and `distance` → no speed hack, no fly-the-car hack.
- Cosmetic only on client: body sway, wheel spin, bounce, dust.
- Later (v2): add free-drive off-road bits if players want it.

### How to move it — prototype all 3 in week 1, pick by measured jitter

| Way | How | Risk |
|---|---|---|
| A. Server Authority + physics | `AuthorityMode = Server`; unanchored vehicle pushed by `LinearVelocity` + `AlignOrientation` toward spline target | New tech; known issues (below) |
| B. Driver-owned physics | `VehicleSeat` occupant → `SetNetworkOwner(driver)` [doc]; loose parts on top also to driver [doc] | Driver can cheat; passengers see lag/jitter |
| C. Anchored + platform carry (Jailbreak-train method) | Each client moves vehicle by CFrame from shared `distance`+`speed`+server time; local script adds platform delta to own `HumanoidRootPart` each frame | Must write carry script; server/client copies can disagree |

- Server Authority facts [doc/forum, 2026-07-09 full release]:
  - Turn on: Workspace → `AuthorityMode = Server`. Auto-sets `NextGenerationReplication`, `PlayerScriptsUseInputActionSystem`, `SignalBehavior = Deferred`, `StreamingEnabled`, `UseFixedSimulation`.
  - Supports characters, vehicles, Tools. Custom logic must use `BindToSimulation` + `InputAction`.
  - Known issues: max 8 animation tracks per Animator; 64 attributes per instance; RemoteEvents not synced to sim timeline (~40–50 ms hit mismatch in shooters); higher server CPU; mobile clients lag desktop updates by days.
  - NPCs at scale + moving platforms under Server Authority: **[not found]** — must test.
  - Source: https://devforum.roblox.com/t/full-release-ship-fair-and-competitive-games-with-server-authority/4727993
- Platform standing:
  - No official 2025–2026 fix for jitter of *other* players on fast platforms [forum].
  - Tips [forum]: move vehicle with physics constraints, not per-frame CFrame (if using physics path); don't zero velocity every frame; keep owner consistent.
  - Add low invisible rails/walls on vehicle edges + "if fell off, respawn on vehicle" rule.
  - Source: https://devforum.roblox.com/t/is-there-a-way-to-fix-characters-vibrating-on-moving-platforms/4476777

### Anti-flip / anti-jitter
- Guided vehicle can't flip. If physics: low center of mass (heavy invisible base part), `AlignOrientation` keeps upright, cap speed.
- Set `Massless = true` on decor parts; weld all to one root; few parts in the moving assembly (moving assemblies stream as one unit [doc]).
- Vehicle model `ModelStreamingMode = Persistent` so it never streams out [doc].
- Passenger camera: follow vehicle-relative CFrame to stop camera shake [inferred].

### Mobile driving
- Big on-screen buttons: Gas, Brake, Left, Right (or slider). Use `ContextActionService` / new Input Action System (`InputAction`) — required by Server Authority anyway.
- Auto-drive / cruise toggle (driver can go shoot) [inferred, fits co-op].

---

## 2. Long map (50 miles)

### Units
- 1 stud ≈ 0.28 m at avatar scale (Roblox docs; [inferred] check current docs page). Real 50 mi ≈ 287,000 studs — too long.
- Use "game miles": ~80,000 studs total. At 80 studs/s ≈ 17 min pure driving; with stops ≈ 45–60 min run [inferred].

### Far from origin
- Float shake starts ~6,400–8,000 studs from (0,0,0) [forum].
  - https://devforum.roblox.com/t/loss-of-precision-causes-game-breaking-issues-at-distances-far-from-origin/202782
  - Roblox staff: not working on a fix (2025) [forum].
- 80,000 studs in a straight line = **not OK** (shaky aim, walking drift, physics glitch).
- Fixes:

| Fix | How | Notes |
|---|---|---|
| **Ring road (recommended)** [inferred] | Road follows a giant circle radius ~4,000 studs (circumference ~25,100). Chunks behind are deleted before you come round again. ~3.2 laps = 80k studs | Never far from origin; no teleport; curve barely visible; add wiggles |
| Recenter / teleport-back | When vehicle passes +4,000, `PivotTo` vehicle, players, enemies, live chunks by −8,000 in one server step | Hard with client-owned parts; one-frame pop |
| Loop to parallel road [forum] | Hidden teleport to copy of road near spawn | Must be invisible |

### Chunk / segment system
- Chunk = road tile ~400–600 studs long (straight, curve, bridge, town, gas station, ambush, checkpoint).
- Tiles built by hand/code once, stored in `ServerStorage/Tiles`. Placed by seed (`Random.new(seed)`).
- Generate ahead: 3–4 chunks. Delete behind: keep 1–2 chunks (players lag behind while looting).
- Story beats every ~10,000 studs ("mile markers"): town, bank, fort, end zone.
- Don't let vehicle leave until all players in range or on board (vote / horn) [inferred].
- Server is the only one that creates/destroys chunks. Clients get them via streaming.

### Streaming settings [doc] https://create.roblox.com/docs/workspace/streaming
| Property | Set to | Why |
|---|---|---|
| `StreamingEnabled` | on | Required (and by Server Authority) |
| `StreamingMinRadius` | 64 (default) | Lets engine scale down low-end phones |
| `StreamingTargetRadius` | ~1,024 (default) | Fog hides edge |
| `StreamOutBehavior` | `Opportunistic` | Frees memory behind |
| `StreamingIntegrityMode` | test `PauseOutsideLoadedArea` vs default | Pause may annoy on fast vehicle |
| Building `ModelStreamingMode` | `Atomic` | House arrives whole |
| Vehicle `ModelStreamingMode` | `Persistent` | Always present |
- `Player:RequestStreamAroundAsync(pointAhead)` on client before vehicle arrives.
- Client code must always `WaitForChild`/handle missing parts (streamed-out).

### Terrain vs parts
- Parts/meshes for road + ground strips: fast to place/delete at runtime.
- Avoid runtime `Terrain:WriteVoxels` / `FillBlock` per chunk on server [inferred: slower, memory heavy, terrain replication big].
- Fog + `Atmosphere` hide edges; skybox fakes far land.

### Phone budgets
- Official: <1,000 draw calls, <1,000,000 triangles in view [doc] https://create.roblox.com/docs/performance-optimization/design
- Community stricter: 500 draw calls, 500k triangles [forum] https://devforum.roblox.com/t/3127146
- Memory: phones crash on OOM; reuse same meshes/textures; prefer built-in materials [doc].
- Rules: decor `CanCollide/CanQuery/CanTouch = false`, `CastShadow = false` on small things; same `MeshId` + material reused (instancing); ≤ ~10–15k parts streamed in per client [inferred].
- Test on one cheap Android phone every week; PC emulation lies [forum].

---

## 3. Enemies (NPC hordes)

### Architecture [forum + inferred]
- **Server**: owns position, HP, state, target, attack. One loop for all enemies (no script per enemy). Tick 10–20 Hz.
- **Client**: draws model, plays animations, lerps between server positions.
- Server enemy = 1 anchored part (or a data row) → no Humanoid physics cost.
- Send positions in one packed buffer per tick (Blink), only for enemies near each player.
- Humanoid cost is debated; **network replication** is the usual bottleneck [forum].
  - https://devforum.roblox.com/t/how-to-fully-optimize-zombies/754652
  - https://devforum.roblox.com/t/npc-logic-on-client-vs-server/3686069

### Movement
- Road is open → **simple steering** (seek vehicle/nearest player + separation + raycast down for ground). No `PathfindingService` per zombie.
- Inside buildings: precomputed waypoints per tile (agents build these with the tile), or `PathfindingService` only for 1–3 "smart" enemies.
- SimplePath (wrapper on PathfindingService): https://github.com/ahmicy/simplepath — 73★ · MIT · 2026-06-12 (repo moved from grayzcale). Fine for bosses only.
- Climbing on vehicle: enemies "attach" to vehicle (weld/vehicle-relative position) instead of physics jumping [inferred].

### How many
- Safe start: 40 active near players, hard cap 80 per server [inferred]. Despawn anything >400 studs behind or off-screen 20 s.
- Pool models (reuse, don't `Destroy`/clone each wave).
- Spawn out of view, around next chunk / behind buildings.
- Optional ECS: jecs https://github.com/Ukendio/jecs — 491★ · MIT · 2026-12-04 (good for 100s of entities).
- Night = more/faster enemies; day = loot time.

---

## 4. Combat

- Hitscan guns (most weapons): client raycasts for instant feel + effects → sends `{origin, direction, hitId, t}` → server checks:
  - origin within ~8 studs of shooter head (+ vehicle speed × ping allowance)
  - fire rate ≤ weapon rate; ammo > 0 (server ammo count)
  - target within range; server line-of-sight raycast; target alive
- Projectiles (rockets, arrows): server sim + client visuals.
  - FastCast original: GitHub repo gone; DevForum module only; old [not found: recent official update].
  - FastCast2 fork: https://github.com/weenachuangkud/FastCast2 — 35★ · no clear license · 2026-12-16 (check license before use).
  - SecureCast (server-authoritative, lag-comp): https://github.com/1Axen/Secure-Cast — 32★ · MIT · **archived** 2024-10-21. Read for ideas, don't depend.
- Melee: server spatial query (`GetPartBoundsInBox`) in front of player on swing. Never `Touched` (client can fake it on parts it owns [doc]).
- Shooting from moving vehicle: compute checks in vehicle-relative space [inferred].
- Recoil/spread: client camera kick only; server uses own spread seed or ignores spread [inferred].
- Mobile aim:
  - Shift-lock style camera, big fire button, auto-reload.
  - Aim assist: snap toward nearest enemy inside ~6° cone.
  - Option: auto-fire when crosshair is on enemy.

---

## 5. Loot & inventory

- Item = `{uid, itemId, qty, location}`; location = world | player backpack | vehicle cargo | sold.
- All moves via server functions: `Pickup(uid)`, `Drop(uid)`, `StoreInVehicle(uid)`, `Sell(uid)`.
- Physical carry items (crates, gold bars like Dead Rails bonds):
  - Server welds item to player (carry), player walks it to vehicle, drop near cargo zone → server snaps into cargo slot.
  - Avoid giving clients ownership of loose loot (they can fly it) [doc: client-owned parts unverified].
- Backpack: 4–6 slots hotbar (own UI). Weapons as `Tool` (Server Authority supports Tools).
- Anti-dupe:
  - uid made on server (`HttpService:GenerateGUID`), one location at a time.
  - Per-player lock/debounce on every inventory action.
  - Range check (player ≤ 10 studs from item).
  - Run loot is session-only; only end-of-run rewards (cash/xp) are saved.
- State sync to UI: Replica https://github.com/MadStudioRoblox/Replica — 79★ · Apache-2.0 · 2025-08-07, or Blink events.

---

## 6. Netcode & security

### Libraries
| Lib | Link | Stats | Note |
|---|---|---|---|
| **Blink** (pick) | https://github.com/1Axen/blink | 210★ · MIT · 2026-12-11 | IDL file → generated typed Luau; buffer packing; top in forum benchmarks |
| Zap | https://github.com/red-blox/zap | 194★ · MIT · 2026-06-23 | Same idea, alt |
| ByteNet | https://github.com/ffrostfall/ByteNet | 191★ · MIT · 2025-08-01 | Slower updates |
| Red | https://github.com/red-blox/Red | 55★ · MIT · archived | Don't use |
| Packet (Suphi) | https://devforum.roblox.com/t/packet-networking-library/3573907 | GitHub mirror 6★, no license | Forum reports 256-packet limit, lost packets |
- Benchmark claims (Blink/Zap beat Packet/ByteNet) are forum-only [forum].

### Rules
- Every remote: type check, range check, rate limit (token bucket per player per remote), ownership check.
- Server owns: health, ammo, items, money, vehicle speed, run state, enemy HP.
- Genre exploits + counters:

| Exploit | Counter |
|---|---|
| Speed / fly / teleport | Server Authority, or server check distance moved vs vehicle-relative max |
| Fly the vehicle | Guided vehicle / server-owned speed |
| Kill aura / silent aim | Hit checks (range, LOS, fire rate) |
| Loot vacuum | Range check per pickup |
| Item/money dupe | uid + server transactions + save only at run end |
| Remote spam | Rate limits, drop + kick on flood |
| Double purchase grant | `ProcessReceipt` with purchaseId history in profile |

---

## 7. Matchmaking / lobby

- 2 places in one experience: **Lobby** (20–30 players) + **Run** (max 6–8 [inferred: phones + NPC budget]).
- Flow: walk onto vehicle pad in lobby → countdown → `TeleportService:ReserveServer(runPlaceId)` → `TeleportService:TeleportAsync(runPlaceId, players, options)` with `TeleportOptions.ReservedServerAccessCode` + `SetTeleportData({seed, mode})`.
- Handle `TeleportInitFailed` → retry 3×.
- Parties: `Player.PartyId` + `SocialService:GetPlayersByPartyId()`; Party API live 2025-06-04. Put whole party on same pad.
  - https://create.roblox.com/docs/reference/engine/classes/SocialService
  - Forum: Party API not yet a full replacement for own party system.
  - Test with Party Simulator beta plugin: https://devforum.roblox.com/t/beta-studio-party-simulator-play-test-your-party-based-logic/4037049
- "Quick play" cross-server queue (later): MemoryStore queue/sorted map [doc] https://create.roblox.com/docs/cloud-services/memory-stores
  - Quota: 64 KB + 1.2 KB × users memory; 1000 + 120 × concurrent users requests/min; 32 KB max item.
- End of run: show results → `TeleportAsync` back to lobby. `game:BindToClose` saves + returns players.

---

## 8. Saving & progression

- ProfileStore https://github.com/MadStudioRoblox/ProfileStore — 385★ · Apache-2.0 · 2025-07-31. Built-in session lock.
- Save: `version`, cash, xp/level, unlocked classes/vehicles/weapons, cosmetics, best distance, wins, settings, tutorial flags, purchase ids.
- Don't save: mid-run inventory, position, enemies.
- Same ProfileStore in both places. Release profile before teleport (`PlayerRemoving`) so the run server can lock it [inferred: ProfileStore handles waits, but test lobby→run handoff].
- Grant run rewards at run end AND on early leave (partial).
- Add schema migration function keyed on `version`.

---

## 9. Testing & tooling

| Tool | Use | Link / stats |
|---|---|---|
| Lune | Pure logic tests outside Roblox (road gen, loot tables, damage, validators) | https://github.com/lune-org/lune — 1021★ · MPL-2.0 · 2026-11-30 |
| Jest-Roblox | In-engine unit tests | https://github.com/Roblox/jest-roblox — 57★ · MIT · 2026-12-08 |
| jest-roblox-cli | Run Jest from terminal via `studio-cli` / `open-cloud` / `studio` backend; pure Luau ok | https://github.com/christopher-buss/jest-roblox-cli — 39★ · MIT · 2026-12-17 |
| Open Cloud Luau Execution | Headless run in a place; 5 task creates/min | https://create.roblox.com/docs/cloud/reference/features/luau-execution |
| Built-in Studio MCP | Agent drives Studio | https://create.roblox.com/docs/studio/mcp |

- Old repo `Roblox/studio-rust-mcp-server` **archived 2026-04-03** → switch to built-in (Assistant → Manage MCP Servers → "Enable Studio as MCP server").
- Built-in MCP tools: `start_stop_play`, `execute_luau` (Client/Server), `get_console_output`, `screen_capture` (can record video), `character_navigation`, `user_keyboard_input`, `user_mouse_input`, `search_game_tree`, `inspect_instance`, `script_read`, `multi_edit`, `insert_asset`, `save_place`.
- Agent test recipes [inferred]:
  - **Drive test**: start play → `execute_luau` server: autopilot 5,000 studs → assert vehicle upright (`UpVector.Y > 0.9`), speed in band, no chunk gaps, players still on board → print PASS/FAIL → `get_console_output`.
  - **Horde soak**: spawn 80 enemies for 120 s → log `Stats.HeartbeatTime`, server memory, enemy count → fail if heartbeat > 1/30 s.
  - **Exploit test**: fire remotes with bad data (far origin, 100 shots/s, foreign uid) → expect rejects.
  - **Visual check**: `screen_capture` mid-drive for humans to review.
- Profiling: MicroProfiler (Ctrl+Alt+F6 / Ctrl+F6), wrap hot code in `debug.profilebegin("NPC")`/`debug.profileend()`; Developer Console (F9) memory tabs; post-launch Performance Dashboard by device.
  - https://create.roblox.com/docs/performance-optimization/test-on-hardware

---

## 10. Code architecture (Rojo)

```
src/
  shared/                     -- ReplicatedStorage.Shared
    Config/                   -- Weapons, Enemies, Items, Tiles, Vehicle tuning (plain tables)
    Net/                      -- Blink generated (from net.blink)
    Road/RoadPath.luau        -- spline math, ring road, distance->CFrame (pure, Lune-testable)
    Road/TileCatalog.luau
    Combat/HitValidate.luau   -- pure checks (Lune-testable)
    Loot/LootTables.luau
    Util/ (Signal, Trove from RbxUtil)
  server/                     -- ServerScriptService
    main.server.luau          -- boots services in order
    Services/
      RunService.luau         -- run state machine: Lobby->Driving->Stopped->Night->End
      RoadService.luau        -- chunk spawn ahead / delete behind
      VehicleService.luau     -- distance, speed, driver input, seats
      EnemyService.luau       -- one loop, steering, pooling, waves
      CombatService.luau      -- hit validation, damage
      InventoryService.luau   -- uid items, carry, cargo
      DataService.luau        -- ProfileStore
      TeleportService.luau    -- lobby<->run (name it MatchService to avoid clash)
      AntiCheatService.luau   -- rate limits, movement checks
      DayNightService.luau
  client/                     -- StarterPlayerScripts
    Controllers/
      VehicleView, DriveInput (mobile buttons), CameraController,
      EnemyRenderer (lerp + anims), WeaponController (raycast, recoil, aim assist),
      InventoryUI, HUD, StreamingHelper
places/
  lobby.project.json
  run.project.json
tests/
  lune/   (pure logic)
  jest/   (in-engine)
net.blink
```
- Framework: plain ModuleScripts + `Init/Start` convention. Knit is **archived** (https://github.com/Sleitnick/Knit — 634★, archived). Utils: RbxUtil https://github.com/Sleitnick/RbxUtil — 486★ · MIT · 2026-12-18.
- UI: Vide https://github.com/centau/vide — 378★ · MIT · 2026-10-26 (optional, code-first UI).
- Toolchain (all active): Rojo 1989★ (2026-12-19), Rokit 555★, Wally 533★, selene 863★, StyLua 2383★.

---

## Couldn't find / open questions
- How Dead Rails / A Dusty Trip actually handle distance (only forum guesses).
- Official NPC count limits for phones; Server Authority behavior with many NPCs and moving platforms.
- Official fix for remote-player jitter on moving platforms (none found 2025–2026).
- Current maintained FastCast official repo.
- Exact stud↔meter scale on current docs page (verify).

## Sources (main)
- Server Authority full release (2026-07-09): https://devforum.roblox.com/t/full-release-ship-fair-and-competitive-games-with-server-authority/4727993
- Roblox newsroom (2026-07): https://about.roblox.com/newsroom/2026/07/creating-responsive-cheat-resistant-games-roblox-server-authority
- Physics replication rollout (2026-05): https://devforum.roblox.com/t/heads-up-upcoming-rollout-of-improved-physics-replication/4618365
- Streaming: https://create.roblox.com/docs/workspace/streaming
- Network ownership: https://create.roblox.com/docs/physics/network-ownership
- Memory stores: https://create.roblox.com/docs/cloud-services/memory-stores
- Studio MCP: https://create.roblox.com/docs/studio/mcp
- Performance design: https://create.roblox.com/docs/performance-optimization/design
- Dead Rails infinite map thread (2025-08-15): https://devforum.roblox.com/t/how-actually-dead-rails-a-long-road-like-gams-being-infinite/3881875
- Float precision: https://devforum.roblox.com/t/loss-of-precision-causes-game-breaking-issues-at-distances-far-from-origin/202782
- Party API (2025-06-04): https://devforum.roblox.com/t/party-api-is-here-enable-connected-player-experiences-and-drive-deeper-engagement/3676068
- SecureCast thread: https://devforum.roblox.com/t/securecast-server-authoritative-projectiles-with-lag-compensation-multi-threading-and-more/2546164
- Packet thread: https://devforum.roblox.com/t/packet-networking-library/3573907
- Luau Execution: https://create.roblox.com/docs/cloud/reference/features/luau-execution
