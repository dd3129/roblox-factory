# Army commander game idea: genre research

Date: 2026-12-18. **[3P]** = third-party tracker (RoWatcher, Rotrends, Bloxodes). Trackers often disagree. "Now" = page snapshot fetched 2026-12-18 unless noted. **[R]** = Roblox's own source.

## Answer (short)

- The genre is **real but mid-size**. 2 games broke the top 100 in 2026: Mini War (#97) and Command An Army (#94). Both are **falling now**.
- Every 2026 army game follows the same arc: big peak, then -23% to -58% within 30 days.
- The biggest "unit" money is in **unit-collect tower defense** (anime TD, Toilet TD). That space is very crowded.
- The tech risk is **real but solved**: the server keeps units as plain data and phones draw them. No ready-made open-source "army kit" exists.
- Best cheap version: **small squad (4-12 units), gacha + merge, simple PvE waves, idle troop growth**. Not a full RTS.

## 1. Games in the space

| Game | Type | Released | Peak players | Now (2026-12-18) | 30-day trend | Source |
|---|---|---|---|---|---|---|
| Mini War | City + army build, attack other players' land | 2026-03-05 | 126K (2026-06-13) | ~7.1K | -23% (declining) | [3P] RoWatcher, Rotrends |
| Command An Army | Medieval squad, 4 unit types, gacha + merge, team battles | 2026-06-02 | 84K (2026-10-03) | ~3.1K | -58% ("dying") | [3P] RoWatcher, Rotrends |
| Merge a Mini Army | Merge troops, capture camps | ~2026 (not confirmed) | 36K (2026-08-22) | ~740 | -41% (declining) | [3P] RoWatcher |
| Military Army Tycoon | Base + soldier squads, capture spots | 2026-08-13 | 27K (2026-09-19) RoWatcher; 14.2K Rotrends | ~2K | -47% (declining) | [3P] |
| Roll An Army! | RNG roll for troops | 2026-07-15 | 11.4K (date not shown) | ~67 | 7-day -17%; 30-day avg 206 (-74%) | [3P] Rotrends, search snippet |
| 2 Player Army Tycoon | Co-op army tycoon | 2026-11-14 | 9.4K | ~1.6K | 7-day -40% | [3P] Rotrends |
| Build an Army! | Island, farm, command troops | 2026-07 | 2K (2026-08) | 0 | dead | [3P] RoWatcher |
| Army Roads | Survival | 2025-03-14 | n/a | ~610 | 30-day avg 575 (-21%) | [3P] Bloxodes |
| Control Army / Army Control Sim | Old classics: gather gold, buy soldiers | 2022 / 2018 | n/a | ~120 (Control Army) | flat/old | Roblox page |
| Command Huge Armies, Country War RTS, Rise of Nations, RoFront, Conquer The World WW2 | RTS / map strategy | various | n/a | 300-4.9K | n/a | [3P] Bloxodes strategy list (capture date not shown) |

**Unit-collect tower defense (the "money" neighbor):**

| Game | Peak | Now | Note | Source |
|---|---|---|---|---|
| Anime Vanguards | 340K (2024) | ~54K (Mar 2026) | top earner after 10 days | [3P] RoWatcher article |
| SpongeBob TD | 113K (Dec 2025) | n/a | 4 people, 6 weeks, 52 weekly updates | [3P] games.gg, Deconstructor of Fun |
| Toilet Tower Defense | n/a | 70.3K | strategy #2 | [3P] Bloxodes (date not shown) |
| Reverse Tower Defense | n/a | 22.1K | **you send units** at towers: closest to "command an army" | [3P] Bloxodes; Roblox page |
| ASTD X | 340K (launch, Jul 2025) | ~350 (Mar 2026) | sequel collapsed | [3P] RoWatcher |
| Whole TD genre | — | >150K CCU daily | — | [3P] RoWatcher (~Mar 2026) |

## 2. How crowded

- **Army / squad games:** ~8 notable 2026 launches. A medium amount: less crowded than brainrot/steal/garden.
- **Top 100 in 2025-2026:**
  - Mini War: Most Popular #97 (2026-05-06 to 2026-08-11); Top Earning #81 (2026-04-30 to 2026-12-18). [3P]
  - Command An Army: Most Popular #94 (2026-09-15 to 2026-10-10); Top Trending #22 (Sep 2026); Top Earning #418. [3P]
  - Nothing else in the army niche reached top 100 that I found.
- **Unit TD:** very crowded (50+ TD games in the strategy top 50). Held by big anime/IP teams.
- **Pattern:** 2026 copies ("Roll/Build/Merge/2 Player ... Army") peaked at 2K-36K, then dropped 40-75% within ~1-2 months.

## 3. What made the good ones work

- **Collect units by luck:** gacha pulls with rarity odds (Command An Army: commons ~18-20%, top units 0.08%). [3P] AllThings.How, 2026-09-09
- **Merge duplicates:** extra copies merge into stronger units ("ascension", evolution chains). Gives a use for bad pulls.
- **You fight too:** player is on the field with the squad and gives 4 simple orders (follow, hold, attack, rush). Easy on mobile.
- **Small squad cap:** 4 unit slots plus a "star limit". Keeps the screen and server light.
- **Build + attack others (Mini War):** grow economy, then raid other players' land. Long sessions: **37 min average**. [3P] Rotrends
- **Lots of things to buy:** Mini War has **214 dev products, 9 passes** and top-100 earning. [3P]
- **Co-op:** TD games run 4-24 player co-op. Counts as "co-play" in Roblox's ranking.
- **Weekly updates:** Anime Vanguards shipped 11.5 big updates in ~18 months. [3P]
- **Not found:** clan wars or idle/offline army growth in any top army game. **This is a gap.**

**Why they fade:**
- Command An Army: last big update 2026-10-17, then -58% in 30 days. [3P]
- No offline growth, so no "come back" hook.
- Mini War is still in "beta, expect bugs".

## 4. Tech risk (many units at once)

| Risk | Severity | Known fix |
|---|---|---|
| Humanoid NPCs are expensive | High | [R] Roblox docs say Humanoid has a big compute cost and NPCs don't need one. Use simple parts + AnimationController, or no rig on the server |
| Network bandwidth | High | Forum report: 200 Humanoids ~110 KB/s, 500 ~160 KB/s vs a ~50 KB/s soft limit. Send only position changes, packed in buffers (Blink, see `Open source Roblox helpers/frameworks_kits.md`) |
| Phone frame rate / memory | High | Client draws models; update in batches across frames; low-poly units; skinned meshes hurt phones (forum) |
| Pathfinding | Medium | Built-in pathfinding is slow at scale. Use fixed lanes, grids or simple steering (boids). ParallelPath runs paths in parallel Luau |
| Targeting (who hits whom) | Medium | Forum: at ~1000 enemies, targeting (not drawing) was the bottleneck. Use a grid or spatial hash |
| Clients out of sync | Low | Server sends a periodic correction with unit IDs |

**Standard pattern (community, not official):**
- Server = units as tables (position, HP, target). No models.
- Clients = draw models, smooth movement.
- Reported: ~500 units at 60 FPS; ~1000 enemies rendered smoothly. [forum claims, not benchmarks]

**Open-source parts:**
- jecs (ECS for many entities), Blink/Zap (packed networking), boids library, ParallelPath, SimplePath.
- **Not found:** a tested open-source "1000-unit army" kit. Would be built by agents.

**Risk for us:** medium-high for big armies; **low** if capped at ~12 units per player.

## 5. Fit with 2026 ranking and money

**Ranking (since 2026-08-20, [R]):** Home recommendations use a 28-day view: return days D1 / D2-7 / D8-28, co-play, spend days.

| Signal | Army genre fit |
|---|---|
| Return over 28 days | Weak now (all games -23% to -58% in 30 days). Needs idle growth + daily summons |
| Co-play | Good if co-op waves or team battles |
| Spend days | Good: gacha + luck potions are daily buys |
| Play-through (thumbnail) | Good: "huge army" thumbnails pop |

**What sells (seen in these games):**
- Luck potions (30 min), super luck potions
- Starter pack, skip-summon-animation
- Extra unit slots / army size
- Unit packs, limited event units, battle pass (Control Army 2 Christmas pass)
- Not found: exact Robux prices for army games. Use the general price table in `reports/Why Roblox hits work.md`.
- Not found: revenue estimates for any army game. Only earning ranks (Mini War #81, Command An Army #418).

## 6. Cheap variants that keep the fun

| Variant | Units on screen | Build cost | Why |
|---|---|---|---|
| **Squad of 4-12 + waves (PvE co-op)** | ≤50 | Low | Command An Army feel; co-op helps ranking |
| **Idle barracks + raid** | small | Low | Troops train offline; raid an NPC castle; fills the "come back" gap no one has |
| **Lane battle (send units down 1-3 lanes)** | 50-200 | Low-med | Reverse TD style; no pathfinding, fixed paths |
| **Merge board + auto-battle** | ≤20 | Low | Merge on a grid, then the fight plays itself; phone-friendly |
| **Crowd runner (gates multiply your army)** | 100s, but fake | Low | Mobile-ad style; units are cheap visuals only |
| Full RTS / big PvP wars | 500+ | High | Skip for v1 |

## Could not find

- Live Roblox chart positions for Dec 2026 (only tracker history).
- Revenue $ for any army game.
- Reverse Tower Defense peak/date and tracker page.
- Merge a Mini Army release date; Roll An Army peak date.
- Any army game with clan wars or offline growth.
- Official Roblox numbers for max NPCs per server or mobile limits.
- A tested open-source mass-unit kit.

## Sources

- https://rowatcher.com/games/10258991999/upd-command-an-army (+ `/dying`)
- https://www.rotrends.com/game/10258991999/Command-An-Army
- https://allthings.how/command-an-army-best-units-codes-and-battle-strategy/
- https://rowatcher.com/games/9837612476/5m-mini-war (+ `/dying`); https://rotrends.com/game/9837612476
- https://rowatcher.com/games/10431718987/merge-a-mini-army/dying
- https://rowatcher.com/games/10698216738/military-army-tycoon (+ `/dying`)
- https://rotrends.com/game/10504837200/Roll-An-Army
- https://rotrends.com/game/10776691670
- https://rowatcher.com/games/10569834961/build-an-army
- https://bloxodes.com/stats/games/army-roads-7373989866
- https://roblox.com/games/10700669209/RAID-Control-Army; https://www.roblox.com/games/2206090519
- https://bloxodes.com/lists/top-trending-roblox-strategy-games
- https://roblox.com/games/97517793711454 (Reverse TD); https://roonby.com/2026/12/16/reverse-tower-defense-guide-best-units-tier-list-all-note-locations-gold-and-crate-farming/
- https://rowatcher.com/news/tower-defense-is-thriving-on-roblox-inside-the-genre-s-renaissance
- https://games.gg/news/spongebob-tower-defense-on-roblox-hits-113k-ccu/
- https://create.roblox.com/docs/projects/performance-optimization/computation
- https://devforum.roblox.com/t/performance-tips-network-bandwidth-client-framerate-etc-for-custom-npc-replication/4202236
- https://devforum.roblox.com/t/humanoid-optimisation-and-500-npcs/312738
- https://devforum.roblox.com/t/how-to-make-optimized-tower-defense-game/2782375
- https://devforum.roblox.com/t/lightweight-npcs/4224897
- https://devforum.roblox.com/t/parallelpath-parallel-luau-pathfinding/4773768
- https://devforum.roblox.com/t/roblox-boids-implementation/4204884
- Ranking rules: `research_notes/Roblox game factory plan/discovery.md`
