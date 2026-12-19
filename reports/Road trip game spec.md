# Escape Dino Valley — game design + build spec

Date: 2026-12-19. Status: v1 spec for builder agents. Follows **Road to Area 51** (the "leader") and **Dead Rails** closely. Our own name, theme, art, characters, items.

## Plain-words summary (read this first)

1. **What it is:** 1–4 friends drive an old expedition truck 40 miles through a valley full of dinosaurs to catch the last rescue airship.
2. **Same loop as the hit:** keep the truck fueled, loot stops, sell in safe towns, upgrade the truck with scrap, fight giant bosses, beat a final boss.
3. **Our one big change:** at each town the crew **votes on which road to take** (swamp or canyon, jungle or river, volcano or caves). Each road has its own look, loot, dinos and mini-boss. Same finish line.
4. **We fix the hit's weak spots:** less lag (small run servers + strict budgets), shorter runs (~40 min, plus "start from a town you reached"), and a **new update every Saturday**.
5. **Money:** same proven shop: revives (first one free each run), Fossil packs, VIP, vehicle skins (999 / 1,999 / 3,499 Robux), gifts. We never sell route shortcuts, endings or permanent power.
6. **Progress between runs:** earn **Fossils** to buy 15 classes (Medic, Mechanic, ...), plus 7-day streak, daily/weekly jobs, Dino Journal, 8 survivors to rescue.
7. **Build:** 8 weeks with AI agents in 5 steps (tech test → 1-biome slice → full route → shop + meta → polish). Agents never publish or spend.
8. **Launch:** Fri **2027-02-12** (US long weekend, Valentine). Lunar New Year/Lantern event Sat Feb 20. Weekly Saturday updates after.
9. **Go / stop rule:** next-day return (D1) under 15% after 2 weeks = stop or rework. 20%+ = keep going. 25%+ = start ads.
10. **Your decisions needed:** title, the 50K Robux refundable review (to reach kids under 16 fast), and launch date (Feb 12 vs faster Jan 29 cut). See §20.

**Tags used:** **[L]** = number taken from the leader (see teardown notes). **[L adj]** = leader number we changed. **[guess]** = our guess, tune in playtests.

---

## 0. Decisions (OWNER CAN CHANGE)

| Decision | Default | Why |
|---|---|---|
| Theme | **Dinosaur expedition** | Scored 20/20; no dino journey game above 1K live (genre notes §7) |
| Runner-up themes | Disaster escape (volcano/storm wall) · Kaiju highway · Space rover | — |
| Big change | **Branching routes**: crew votes at 3 forks, 6 branches, same finish | Fixes leader's same-route fatigue; clip-friendly; new branches = cheap weekly updates |
| Working title | **Escape Dino Valley** | Verb + goal + "dino" keyword; kids search "dino" and "escape" |
| Alternate titles | Dino Road Trip · Road to Rex Peak · 40 Miles of Dinos · Rift Valley Run | Check Roblox search for clashes before picking |
| Servers | **Lobby place (50) + private run server per crew (max 4)** | See §16.1; lag is the leader's #1 complaint |
| Run length | ~40 min full win; Town Checkpoints for 10–20 min sessions | Leader 40–60 min, complaints about length |
| Launch date | **Fri 2027-02-12, 3 PM ET** | 8 realistic build weeks; Presidents' Day + Valentine weekend |
| Persistent currency | **Fossils** 🦴 | Own name (leader: Stamps) |

**Never copy (hard line):** no leader/Dead Rails names, towns, bosses, items, art, UI look or code. No dino-film brands (no park/island names, no film creature names, no logos).

**Story (1 line, for description and intro):** "A Rift cracked open under the valley overnight. Dinosaurs poured out. The last rescue airship leaves Beacon Peak at dawn — 40 miles away. Load the crew into the old Trailmaster and drive. No crew has made it yet."

- Kid-safe rule: Rift dinos are made of Rift energy. When beaten they **crumble into amber** (no blood, no bodies). Amber is the fuel (a "fossil fuel" joke kids get).

---

## 1. One-page summary

**Pitch:** Co-op road-trip survival. 1–4 players ride one expedition truck 40 miles across Dino Valley. Keep it fueled (with amber from beaten dinos), loot roadside stops, sell in 4 safe towns, upgrade the truck, vote on which road to take, survive night, beat road giants and the Valley King. Multiple endings.

**Target players:** 9–15 year olds who play Road to Area 51 / Dead Rails / 99 Nights with friends; phone first (70–80% of play). Dinosaurs pull the under-12 crowd.

**Why it can hit:**
- Follows a loop proven at 110K+ CCU, one month old, followers already at 21–25K (genre notes §2).
- Winners in this genre changed one big thing + more polish + weekly updates (Which hit to follow). We change route (branches) and theme, and fix lag/length/events.
- Dinos make great thumbnails (truck vs giant dino) and YouTube moments ("we took the volcano road").

**Key numbers**

| Thing | Value | Tag |
|---|---|---|
| Crew size | 1–4 per truck | [L] |
| Lobby server | 50 players | [L] |
| Run server | 1 crew, max 4 players | [guess] |
| Route | 40 game miles = 80,000 studs, 5 segments, 4 towns, 3 forks, 6 branches | [guess] |
| Full win run | ~40 min (target band 35–45) | [L adj] (leader 40–60) |
| First 60 s | moving in the truck by ~0:55 | [L] pattern |
| Truck upgrades | 17, 20–160 scrap, 930 total | [L adj] |
| Classes | 15 (1 free, 13 Fossils 75–750, 1 win-unlock) | [L adj] |
| Bosses | Final boss + 12 road bosses + 6 branch mini-bosses | [L adj] |
| Endings | 4 (Airlift, Rift Sealed, Crash, King's Rider [update]) | [L adj] |
| Fossils, full win | ~280 | [guess] |
| All classes cost | 4,025 Fossils (~7 days engaged, ~29 days casual) | [guess] |
| Revive price | 45 R$ (first one each run free) | [L] |
| Target D1 / D7 / D30 | 25% / 8% / 3% | [guess] |

---

## 2. Core loop

### 2.1 First 60 seconds (new player)

| Time | What happens | Teaches |
|---|---|---|
| 0:00 | New player spawns in lobby **already on a crew pad** (auto-matched with other new players), 15 s countdown, big "PLAY" glow. Skip only if they walk off | No menu wall |
| 0:15 | Teleport to run server. Spawn at **Basecamp Zero**: crashed expedition helicopter, glowing Rift crack, the Trailmaster truck. Distant roar, small dinos visible behind a fence | Set piece hook |
| 0:20 | One glowing marker: **Gas Can** by the helicopter. Prompt "F: Pick up" | Pick up |
| 0:27 | Marker on truck tank: "F: Pour fuel" → gauge 33% → 66%, "FUELED UP" pop | Fuel |
| 0:35 | Marker on helicopter engine: "E: Salvage" (2 s hold) → +20 scrap counter flies to truck | Scrap |
| 0:42 | Marker on truck workbench: "Build Bed Turret — 20 scrap" → turret pops on | Upgrades |
| 0:50 | Marker on driver door (first player to reach it drives; others: "Hop on the back"). 3 Scuttlers break through fence | Crew roles |
| 0:55 | Truck rolls; green road chevrons; sign "BEACON PEAK 40 MI". Badge **Engine Start** | Goal |

- One marker and one prompt at a time. No text wall [L pattern].
- Returning players skip markers but the same props are there (gas can + engine = free 33 fuel + 20 scrap every run) [L].

### 2.2 First 5 minutes

| Time | Beat |
|---|---|
| 1:00–2:00 | Fern Flats road. Scuttlers/Snappers. Bed Turret shooting. Snappers try to climb on. First amber chunk drops → prompt "Toss amber in the Fuel Hopper" (+10 fuel) |
| ~2:00 | Mile 3: **Gus's Farmhouse** stop (guaranteed). Abandoned pickup → "Bring the truck closer" → siphon (+20 fuel). House loot (5-slot backpack fills). Radio call: survivor Old Gus asks for help → tutorial rescue |
| 3:00–4:00 | Back on road. Hornback charge (dodge by steering). Sign "FERNHOLLOW 4 MI" |
| ~4:30 | Mile 6.5: **Old Stomper** (first road boss, fixed). Red ground lines warn of slams; glowing belly weak spot. Takes ~60–90 s |
| ~5:00 | Boss drops: Stomper Horn ($200), $50 each, 40 scrap, Fossils. Banner "GIANT DOWN" |
| ~6:30 | Mile 8: **Fernhollow** safe town. Sell All, buy ammo, refuel, upgrade. **First fork vote** |

- First reward under 5 min (boss + loot), next goal (town, vote) always on screen (playbook).

### 2.3 Full run flow (state machine)

`Boarding → Basecamp → Drive(seg 1) → [POI stops] → Boss → Town 1 → Vote → Drive(seg 2: branch) → Mini-boss → Town 2 → Vote → Drive(seg 3) → Town 3 → Vote → Drive(seg 4) → Town 4 → Drive(seg 5 Rift Rim) → Finale → Ending → Results → Lobby`
- Side states: `Night` (overlay), `Stranded` (out of fuel), `CrewDown` (wipe check), `Finale_OnFoot`, `Escape`.

### 2.4 Run length target

| Part | Minutes | Basis |
|---|---|---|
| Driving 80,000 studs at avg 50 MPH (80 studs/s) | 16.7 | [guess] |
| 4 town stops × 2 min | 8 | [guess] |
| ~8 roadside stops × 40 s | 5.3 | [guess] |
| Boss fights (part done while driving) | 4 | [guess] |
| Finale on foot + escape | 6 | [guess] |
| **Total full win** | **~40** | target band 35–45 |

- Checkpoint start from Town 2/3/4 → 30 / 20 / 12 min runs.
- Average session target ≥ 15 min (leader 13.5 [L]).

### 2.5 Win / lose

- **Win:** reach Beacon Peak, beat the Valley King, reach the airship ladder within 60 s → **Airlift** ending.
- **Lose (run ends):** every crew member dead or downed with nobody standing for 3 s, and no revive bought in the 15 s "Crew Down" window.
- **Out of fuel is not instant loss:** truck stops (OUT OF FUEL). Crew walks to find fuel. Enemy pressure rises +10% per minute stranded outside a town (cap ×2). Emergency Fuel product offered. [guess]
- **Leave early:** rewards kept for progress so far (Fossils for miles/towns/bosses). Never punish leaving with zero.

### 2.6 Endings

| # | Ending | How | Badge | At launch? |
|---|---|---|---|---|
| 1 | **Airlift** ("We Made It Out") | Beat Valley King, climb airship ladder | Airlifted | Yes |
| 2 | **Rift Sealed** | Carry all 3 Rift Shards (one from each branch mini-boss) into the Rift Scar side road at mile 38, beat the Rift Mother | Rift Sealed | Yes |
| 3 | **Crash** (fail ending, funny) | Miss the Broken Gap jump in Redrock Ridge (needs ≥ 70 MPH) | Crash Landing | Yes |
| 4 | **King's Rider** | Paleontologist class plays the Calm Flute when the King is below 10% HP → ride the King onto the airship | King's Rider | Update (Sat Mar 13) |

- Leader had 4 endings incl. a class-gated one and a fail ending [L]. Ours mirrors that structure.

---

## 3. World & route

### 3.1 Distance and units

| Thing | Value | Tag |
|---|---|---|
| 1 game mile | 2,000 studs | [guess] |
| Total | 40 miles = 80,000 studs | [guess] (tech notes: 80k studs) |
| Displayed MPH | studs/s ÷ 1.6 (60 MPH = 96 studs/s) | [guess] |
| Road width | 40 studs (2 lanes + shoulders) | [guess] |
| Layout | **Ring road** radius 4,000 studs (circumference ~25,100), ~3.2 laps, chunks behind deleted | tech notes §2 |

### 3.2 Segments

| Seg | Miles | Type | Contents |
|---|---|---|---|
| 1 | 0–8 | Fixed: **Fern Flats** | Basecamp Zero start, Gus's Farmhouse (mi 3), Old Stomper (mi 6.5) |
| — | 8 | **Town 1: Fernhollow** | Fork vote 1 |
| 2 | 8–16 | Branch: **Mirebottom Bayou** or **Redrock Ridge** | Mini-boss, survivor, 1 random road boss chance 50% |
| — | 16 | **Town 2: Copperpine Camp** | Fork vote 2 |
| 3 | 16–24 | Branch: **Tanglewood Jungle** or **Big Muddy River** | Mini-boss, survivor, random road boss chance 50% |
| — | 24 | **Town 3: Saltlick Station** | Fork vote 3 |
| 4 | 24–32 | Branch: **Ashfall Pass** or **Glowcave Tunnels** | Mini-boss, survivor, random road boss chance 50% |
| — | 32 | **Town 4: Last Lantern** | Last town |
| 5 | 32–40 | Fixed: **Rift Rim** | Random road boss 100%, Rift Scar side road (mi 38), Valley King chase (mi 38–40), Beacon Peak finale |

- Random road bosses per run: segs 2–4 at 50% each + seg 5 at 100% → avg **2.5** (cap 3). Plus Old Stomper fixed. [guess; leader ~4 per run L]

### 3.3 Branch graph

```mermaid
graph LR
  S[Basecamp Zero mi 0] --> FF[Fern Flats mi 0-8<br/>Old Stomper]
  FF --> T1((Fernhollow mi 8))
  T1 -->|vote| BY[Mirebottom Bayou<br/>Bog Queen]
  T1 -->|vote| RR[Redrock Ridge<br/>Cliffcrusher]
  RR -.->|miss Gap jump| C[[Crash ending]]
  BY --> T2((Copperpine Camp mi 16))
  RR --> T2
  T2 -->|vote| TJ[Tanglewood Jungle<br/>Vinefang]
  T2 -->|vote| BM[Big Muddy River<br/>Deepjaw]
  TJ --> T3((Saltlick Station mi 24))
  BM --> T3
  T3 -->|vote| AP[Ashfall Pass<br/>Magma Horn]
  T3 -->|vote| GC[Glowcave Tunnels<br/>Cave Mother]
  AP --> T4((Last Lantern mi 32))
  GC --> T4
  T4 --> RIM[Rift Rim mi 32-40]
  RIM -->|default| BP{{Beacon Peak: Valley King}}
  RIM -.->|carry 3 Rift Shards| RS{{Rift Scar: Rift Mother}}
  BP --> E1[[Airlift]]
  BP -.->|Paleontologist + Calm Flute| E4[[King's Rider]]
  RS --> E2[[Rift Sealed]]
```

Text version: Start → Fern Flats → Fernhollow → (Bayou | Ridge) → Copperpine → (Jungle | River) → Saltlick → (Ashfall | Glowcave) → Last Lantern → Rift Rim → (Beacon Peak | Rift Scar).
- 8 possible road combos per run. Each mini-boss drops 1 Rift Shard (needed for Rift Sealed).
- Launch fallback: if M2 runs late, Fork 3 ships as Ashfall only and Glowcave arrives in Update 1.

### 3.4 Biomes and branches

Danger 1–3 (shown on vote card as dino heads). Loot/fuel/scrap mods multiply the base tables in §8.

| Biome | Look | Palette (hex) | Weather | Loot emphasis | Fuel / scrap mod | Special enemy | Mini-boss | Landmarks (set pieces) | Survivor |
|---|---|---|---|---|---|---|---|---|---|
| **Fern Flats** (fixed, mi 0–8), danger 1 | Ranch fields, giant ferns, red barns, wood fences, windmills | grass #7FB24A, fern #4E8A3A, barn #B5462F, road #A88654, sky #9FD3F0 | Clear | Farm junk, lawn flamingos, coins | ×1 / ×1 | — | (road boss Old Stomper fixed) | Basecamp Zero crash, Gus's Farmhouse, Dino Diner, windmill farm | Old Gus (trapper) |
| **Mirebottom Bayou** (Fork 1 left), danger 3 | Stilt shacks, cypress, green water, fog | water #4F6B3A, moss #6E8B3D, fog #B8C9A3, wood #6B4F35 | Rain 50%, fog | Rare ×1.5 (Amber with Bug, Gold Nugget) | Fuel ×0.8 / ×1 | Mire Lurker | **Bog Queen** | Sunken Chapel, Riverboat wreck, Bait Shop | Dr. June Holloway (vet) |
| **Redrock Ridge** (Fork 1 right), danger 2 | Red canyon, switchbacks, cliffs, rope bridge, mine | rock #C1572F, sand #E3A869, shadow #7A3222, sky #F2C38B | Dust gusts | Fossil Claws, scrap | Fuel ×1.2 / scrap ×1.3 | Rock Leaper | **Cliffcrusher** | **Broken Gap** jump (shortcut −1 mi, Crash ending if < 70 MPH), Copper Mine, Fire Lookout | Rosa Vega (pilot) |
| **Tanglewood Jungle** (Fork 2 left), danger 3 | Huge ferns, vines, stone ruins, waterfall | canopy #2F7D3B, leaf #57A848, flower #E8508A, stone #8C8C7A | Rain 40% | Eggs, Raptor Skull, statues; rare ×1.5 | Fuel ×0.8 / ×1 | Leafback | **Vinefang** | Stone Temple, Treehouse Lab, Waterfall Tunnel | Prof. Pip Fernsby (paleontologist) |
| **Big Muddy River** (Fork 2 right), danger 2 | River road, bridges, ferry, gold camp, mill | water #4A90A8, mud #8A6A44, grass #8DBE5A, timber #A0522D | Morning fog | Gold Nuggets, barge crates (cash ×1.2) | Fuel ×1.3 / ×1 | River Snapper | **Deepjaw** | **Ferry Crossing** (truck on ferry, 90 s wave defense), Old Mill, Dam | Kip (camp cook) |
| **Ashfall Pass** (Fork 3 left), danger 3 | Black rock, lava rivers, ash, geothermal plant | basalt #2E2A2A, lava #FF5A1F, ash #6E6A66, glow #FFB347 | Ash fall (fog to 250 studs) | Rift Crystals, Obsidian; scrap | Fuel ×0.9 / scrap ×1.5 | Ember Spitter | **Magma Horn** | Lava Bridge, Geothermal Plant, Volcano Observatory | Big Moe (mechanic) |
| **Glowcave Tunnels** (Fork 3 right), danger 2 (always dark) | Underground road, glowing mushrooms, crystal caves, mine rails | cave #1E1B2E, cyan #3FE0D0, mushroom #B967FF, crystal #7FD4FF | None (night lighting always; night-only enemies allowed) | Crystals ×2, amber | Fuel ×1 / ×1 | Cave Crawler | **Cave Mother** | Crystal Cathedral, Old Mine Rail, Radio Relay | Nova Reyes (radio operator) |
| **Rift Rim** (fixed, mi 32–40), danger 3 | Cracked highland, purple rifts, floating rocks, airship on peak | rift #8A4FFF, rock #5B5470, dusk #FF9E6B, beacon #FFE066 | Rift storms 30% (purple lightning, cosmetic + 1 strike/min on open ground, 20 dmg) | Rift Crystals, Rift Heart | Fuel ×1 / ×1 | Rift Raptor | (road boss 100% + final) | Rift Scar, Beacon Peak gate, airship | Sheriff Dot Mayfield |

- Each branch = shared modular kit + palette swap + 1 landmark tile + 1 special enemy + 1 mini-boss (cheap to add more as weekly updates).
- Random POIs (any biome, 10–30% chance each): wreck cluster, abandoned camp, overturned supply truck, barricade, Longneck stampede crossing, egg nest, crashed research drone (rare, 8%), "Lost Tourist Bus" (rare 5%, big loot). [guess; Dead Rails "rare stop" pattern]

### 3.5 Safe towns

| Town | Mile | Look | Gun shop tier | Pump $/unit | Extra |
|---|---|---|---|---|---|
| **Fernhollow** | 8 | Farm town, water tower | T1 | $1.00 [L $1.04] | First vote; tutorial sell |
| **Copperpine Camp** | 16 | Logging camp, sawmill | T2 | $1.25 [L adj, "rises deeper"] | Vests sold |
| **Saltlick Station** | 24 | Old railway station | T3 | $1.50 | Auto Shotgun, Grenade Launcher |
| **Last Lantern** | 32 | Walled outpost, lanterns | T3 + all | $1.75 | 1 free ammo refill per player |

Every town has (same layout pattern so players learn it):
- **Fuel Pump** (hold to fill; pay per unit; anyone pays).
- **Trading Post** ("SELL ALL" button; sells backpack or truck cargo) [L].
- **Gun Shop** (weapons, ammo, dynamite).
- **General Store** (meds, Explorer Pack, gas cans, repair kits, repellent).
- **Mechanic** (truck full repair $100; workbench tier unlock happens on arrival).
- **Map Board** (fork vote; also shows survivors heard on radio).
- **Rescue Bench** (rescued survivors wait here if truck is full).
- **Checkpoint Gate** (leaving needs all living players on the truck, or "Ready" vote majority + 10 s).
- Safe zone: no enemy spawns within 300 studs; truck auto-capped to 15 MPH [L ~6 MPH creep].
- Town at night = safe. Staying through night is allowed (time keeps running).

### 3.6 Day / night and weather

| Thing | Value | Tag |
|---|---|---|
| Full cycle | 16 min: day 9 / dusk 1 / night 5 / dawn 1 | [guess] (leader cycle not found) |
| Run start time | 07:00 (morning) | [guess] |
| Nights in a 40-min run | ~2 (around min 10–16 and 26–32) | [calc] |
| Night effects | Enemy spawn budget ×1.6, enemy speed ×1.15, night-only enemies, night road bosses possible | [L "sharpest escalation"] values [guess] |
| Night banners | "NIGHT FALLS" (stinger), "SURVIVED THE NIGHT" (+5 Fossils if outside a town at dawn) | [guess] |
| Weather | Per biome table above; rolled at segment start | [guess] |
| Lighting | `LightingStyle = Soft`, `PrioritizeLightingQuality = true`, Atmosphere density 0.3–0.45 | art notes §8 |

---

## 4. Vehicle

### 4.1 Base vehicle: the Trailmaster

Old 1970s expedition flatbed with roll cage, canvas tarp, fuel hopper and workbench on the bed. Own design (not a stake-bed copy): roll bar, mud tires, side ladders, roof rack.

| Stat | Base | Tag |
|---|---|---|
| Truck HP | 1,000 | [guess] |
| Top speed | 60 MPH (96 studs/s) | [L 59–62] |
| Accel 0→60 | 8 s | [guess] |
| Brake 60→0 | 3 s | [guess] |
| Reverse max | 15 MPH | [guess] |
| Lane steer | ±16 studs from center, 20 studs/s side speed | [guess] |
| Fuel tank | 100 units | [guess] |
| Start fuel | 33 units (1/3) | [L] |
| Cargo crate | 12 slots | [guess] |

### 4.2 Seats and riding

| Spot | Count | Notes |
|---|---|---|
| Driver | 1 | Can fire sidearm (pistols only) while driving |
| Cab passenger | 1 | Can shoot pistols/rifles from window, safe from knock-off |
| Bed standing | 3 spots (open bed) | Free movement; loot toss to cargo/hopper |
| Bed Turret seat | 1 (after upgrade) | |
| Roof Turret seat | 1 (after upgrade) | |
| Trailer (upgrade) | +3 standing, +1 turret seat, +6 cargo | [L tow trailer] |

- Max humans: 4 [L]. Rescued survivors: max 2 riding at once; they man empty turrets (50% damage, infinite slow ammo) [L rescued NPCs man turrets].
- **Riding:** players on the bed move with the truck (platform carry, §16.4). Low invisible rails at bed edge (knee height).
- **Fall-off rules:**
  - Normal driving never throws you off.
  - Knock-off only from: Glider dive, Rock Leaper pounce, Hornback/Gnasher ram, boss hits. Chance 100% without Side Rails, 25% with Side Rails. Cab seats and turret seats are immune.
  - Off the truck: run back or truck stops. If > 600 studs from truck for 30 s, or fall into void/river: teleport onto truck, −10 HP. [L "left-behind respawn in truck"]
- **Leaving:** driver presses GET OUT → truck brakes to stop in 3 s. Nobody drives → truck stays.

### 4.3 Controls

| Action | PC | Phone | Console |
|---|---|---|---|
| Gas / brake | W / S | Big GAS / BRAKE buttons (right) | RT / LT |
| Steer lane | A / D | ◀ ▶ buttons (left) or thumbstick | Left stick |
| Cruise (hold current speed) | C | CRUISE toggle | D-pad up |
| Horn / Ping | H / Q | PING button | RB |
| Get out | E (hold 0.3 s) | GET OUT button | B |
| Enter seat / interact | E | Context button (big, right) | X |
| Pick up / pour / toss | F | Same context button | X |
| Drop held item | G | DROP button when holding | Y (hold) |
| Backpack | B | Bag icon (top right) | Y |
| Fire / aim | LMB / RMB | FIRE button + aim assist | RT / LT |
| Reload | R | Auto-reload + R button | X (tap when not near prompt) |
| Sprint | Shift | Sprint toggle | L3 |
| Hotbar | 1–4 | Tap slots | LB/RB cycle |

- Use Input Action System (`InputAction` + `InputBinding`) so all 3 inputs share one action list (art notes §5; required by Server Authority).
- Max 5–6 buttons visible per mode on phone.

### 4.4 Fuel numbers

| Thing | Value | Tag |
|---|---|---|
| Burn per mile, seg 1/2/3/4/5 | 10 / 11 / 12 / 13 / 14 units | [guess] ("fuel cost rises deeper" L) |
| Fuel needed per segment (8 mi) | 80 / 88 / 96 / 104 / 112 | [calc] |
| Idle burn | 0 | [guess] |
| Warnings | LOW FUEL at 25%, beeping at 10%, OUT OF FUEL at 0 | [L] |
| Trucker class | −30% burn | [L] |
| Racer class | +20% burn | [L Speedster] |
| Note | Seg 5 needs 112 > base tank 100 → crews need Extra Tank I or a mid-segment top-up | design gate |

Fuel sources:

| Source | Fuel | Notes | Tag |
|---|---|---|---|
| Gas Can | +33 | Free one at Basecamp each run; town $40; pre-run 30 Fossils (max 3) | [L] |
| Amber Chunk (beaten dino, Snapper-size+) | +10 | Carry (no slot) and toss in Fuel Hopper; or sell $10 | [L body = $12 fuel] adj |
| Big Amber (Hornback-size+) | +25 | 2-handed carry; or sell $25 | [guess] |
| Fuel Jug | +5 | Roadside, houses | [L barrel $5] |
| Siphon abandoned vehicle | +15 to +25 (avg 20) | 3 s hold; truck within 25 studs ("BRING THE TRUCK CLOSER") | [L] amounts [guess] |
| Town pump | $1.00 / 1.25 / 1.50 / 1.75 per unit | | [L $1.04] adj |
| Amber Grinder upgrade | +3 per roadkill | Small dinos hit by the truck | [L Grinder] |
| Emergency Fuel (Robux) | +33 | 25 R$, max 2 per run | [guess] |

### 4.5 Health, damage, repair

| Thing | Value | Tag |
|---|---|---|
| Truck HP | 1,000 (Armor Plates → 1,500) | [guess] |
| Hornback ram | 60 | [guess] |
| Clubtail tail / ram into it | 80 | [guess] |
| Gnasher ram | 40 | [guess] |
| Hit wreck without Bull Bar | 40 + full stop | [guess] |
| Longneck step | 80 | [guess] |
| Boss hits | 100–250 | [guess] |
| At 0 HP | **Limp mode**: smoke, max 15 MPH until repaired (not a loss) | [guess] |
| Repair | Workbench 15 scrap = +500 HP (5 s hold) · Repair Kit item +250 · Town Mechanic $100 full | [guess] |

### 4.6 Upgrades (workbench, cost in scrap, crew-shared scrap pool)

17 upgrades like the leader; 930 scrap total [L adj: leader 17, 20–160].

| # | Upgrade | Scrap | Effect | Needs | Unlocks at | Tag |
|---|---|---|---|---|---|---|
| 1 | Bed Turret | 20 | Mounted rapid gun on bed, sit to shoot | — | Start | [L Bed Gun 20] |
| 2 | Bull Bar | 20 | Plows wrecks/roadblocks; small dinos die on hit, medium knocked back | — | Start | [L 20] |
| 3 | Extra Tank I | 25 | Tank +25 (125) | — | Start | [L 25] |
| 4 | Turbo | 35 | Top speed +8 MPH | — | Start | [L Blower 35] |
| 5 | Side Rails | 35 | Knock-off chance 100% → 25% | — | Start | [guess] |
| 6 | Tow Trailer | 40 | Trailer: +3 standing, +6 cargo | — | Start | [L 40] |
| 7 | Extra Tank II | 40 | Tank +25 (150) | Extra Tank I | Town 1 | [L Jerry Cans 40] |
| 8 | Roof Turret | 45 | Second turret on roof, 360° | Bed Turret | Town 1 | [L 45] |
| 9 | Field Repair | 45 | Truck regen 5 HP/s while parked | — | Town 1 | [guess] |
| 10 | Spike Ram | 50 | Roadkill pays 2 scrap | Bull Bar | Town 1 | [L Steel Ram, cost guess] |
| 11 | Floodlights | 55 | Night: wide light cone; enemies in light visible + 10% slower | — | Town 1 | [L inferred] |
| 12 | Nitro Tanks | 60 | Top speed +6 MPH | Turbo | Town 2 | [L Boost Tanks, cost guess] |
| 13 | Trailer Turret | 60 | Rear turret on trailer | Tow Trailer | Town 2 | [L, cost guess] |
| 14 | Armor Plates | 70 | Truck HP +50% (1,500) | — | Town 2 | [guess] |
| 15 | Shock Rails | 80 | Climbers take 15 dmg/s, fall off after 2 s | Side Rails | Town 2 | [L Spike Rails inferred] |
| 16 | Auto Turret | 90 | Fires by itself at nearest enemy (10 dmg, 6/s) | Bed Turret | Town 3 | [L, cost guess] |
| 17 | Amber Grinder | 160 | Roadkill → +3 fuel each | Bull Bar | Town 3 | [L 160] |
| | **Total** | **930** | | | | |

- Max speed with Turbo + Nitro = 74 MPH (enough for the 70 MPH Broken Gap jump).
- Anyone can buy (3 s hold). Scrap is a crew pool shown on the HUD. Mechanic class −25% cost.
- Upgrades reset every run [L].

### 4.7 Mounted guns

| Gun | Damage | Rate | Ammo | Notes | Tag |
|---|---|---|---|---|---|
| Bed / Roof / Trailer Turret | 12 | 12/s | Turret belt 200 rounds; belt $25 in town; start 200 | Overheat after 6 s, 2 s cooldown; phone auto-aim on touch | [L minigun ammo $5] adj |
| Auto Turret | 10 | 6/s | Free | Targets nearest within 120 studs | [guess] |
| NPC gunner | 50% damage | 6/s | Free | Rescued survivors | [L] |

### 4.8 Garage vehicles (cosmetic skins, same stats)

- Leader sold vehicles with real gameplay edges (hovercraft broke a barricade) [L]. **We sell looks only.** All skins use the Trailmaster stats and seats.
- Earnable: **Sunburst Jeep** skin 300 Fossils [L Engine 51 ~300 Stamps]; **Full Crew** flag (rescue all 8).
- Paid: see §11.

---

## 5. Players

| Stat | Value | Tag |
|---|---|---|
| Max HP | 100 | [guess] |
| Regen | Out of combat 10 s → +1 HP/s up to 50 HP only | [guess] |
| Armor | % damage cut, cap 50% | [L armor %] |
| Walk / sprint | 16 / 24 studs/s | [guess] |
| Stamina | 100; sprint −12/s (~8 s); regen +20/s after 1.5 s | [guess] |
| Carry 2-handed item | Walk 11, no sprint, no weapons | [guess] |
| Hotbar | 4 weapon slots (separate from backpack) | [guess] |
| Backpack | 5 slots base [L] | |

### 5.1 Downed and revive

| Rule | Value | Tag |
|---|---|---|
| HP 0 → Downed | 30 s timer, crawl 4 studs/s, no weapons | [L DOWN 0:30] |
| Repeat downs | Each extra down in the same run: timer −5 s (min 15 s) | [guess] |
| Teammate revive | Hold 4 s (Medic 2 s) → back at 30 HP | [L 2x Medic] |
| **Free self-revive** | 1 per player per run: "GET UP (FREE)" button | [L first revive free] |
| Paid self-revive | "GET UP — 45 R$" | [L] |
| Revive downed crewmate (paid) | 45 R$ | [L] |
| Second Wind class | 1 extra self get-up + shockwave | [L Lazarus] |
| Streak day 3 | +1 Get Up token (banked, max 3) | [L] |

### 5.2 Death

- Timer runs out → **Dead**. Backpack items drop as a lootable bag. Hotbar weapons and class kit kept.
- Dead player becomes a **spectator** (§5.4).
- **Respawn:** free when the truck enters the next safe town (spawn at town with HP 100) [L adj], or anyone buys **Bring Back Crewmate 67 R$** [L] → respawn on truck now.
- Medic class "Field Defib": 1 free bring-back per run [guess].

### 5.3 Everyone down

- If no crew member is standing for 3 s → **CREW DOWN** screen, 15 s.
- Options: **Revive Whole Crew 149 R$** (anyone can buy) [L adj 200], or **End Expedition**.
- End → Results screen → rewards for progress → back to lobby. Rewards are never taken away.

### 5.4 Spectating

- Auto-follow a living teammate; tap ◀ ▶ to switch; free-cam off (anti-ghosting).
- Spectators can still **vote** at forks and **ping**.
- Spectators see "Respawn at FERNHOLLOW in 2.1 mi" counter + revive buttons.

---

## 6. Combat & weapons

### 6.1 Rules

- Hitscan guns: client raycast for feel → server validates (origin ≤ 8 studs from head + vehicle speed × ping, fire rate, ammo, range, line of sight, target alive) (tech notes §4).
- Headshot ×2 (Tracker class ×2.5). Boss weak spots ×3.
- Melee: server box query in front of player on swing; never `Touched`.
- Ammo types: Pistol, Shells, Rifle, Sniper, Explosive, Turret belt [L ammo types].
- Ammo lives in an ammo pouch (no backpack slots). Max carried: Pistol 120, Shells 48, Rifle 180, Sniper 30, Explosive 18.
- Reload auto when empty (phone) or R.

### 6.2 Weapon list (in-run; reset every run)

Price = town gun shop cash. Tier = first town that sells it (T0 = starter).

| Weapon | Type | Dmg | Rate (/s) | Mag | Ammo | Range | Price | Tier | Notes | Tag |
|---|---|---|---|---|---|---|---|---|---|---|
| Camp Shovel | Melee | 25 | 1.4 | — | — | 7 | Start | T0 | Knockback | [L start melee] |
| Machete | Melee | 35 | 1.6 | — | — | 7 | $80 | T1 | | [guess] |
| Fire Axe | Melee | 60 | 0.9 | — | — | 8 | $180 | T2 | Hits 2 targets; chops fallen trees | [guess] |
| Field Pistol | Pistol | 20 | 4 (semi) | 10 | Pistol | 150 | Start (30 rounds) | T0 | | [L start pistol] |
| Heavy Revolver | Pistol | 45 | 2 | 6 | Pistol | 180 | $200 | T1 | | [guess] |
| Auto Pistol | Pistol | 16 | 10 | 20 | Pistol | 120 | $300 | T2 | Also Old Stomper drop 30% | [L Machine Pistol drop] |
| Double Barrel | Shotgun | 8×12 | 2 quick, 2.5 s reload | 2 | Shells | 40 | $180 | T1 | | [guess] |
| Pump Shotgun | Shotgun | 8×10 | 1 | 6 | Shells | 50 | $250 | T1 | | [L pump shotgun] |
| Auto Shotgun | Shotgun | 8×9 | 3 | 8 | Shells | 45 | $650 | T3 | | [guess] |
| Lever Rifle | Rifle | 50 | 1.5 | 8 | Rifle | 300 | $300 | T1 | | [guess] |
| Ranger Carbine | Rifle | 28 | 9 | 30 | Rifle | 250 | $600 | T2 | Possible boss drop 15% | [L assault rifle drop] |
| Hunting Rifle | Sniper | 150 | 0.8 | 5 | Sniper | 600 | $500 | T2 | 3× zoom | [L scout rifle] |
| Flare Gun | Special | 30 + burn 10/s 3 s | 1 | 1 | Flares | 200 | $120 | T1 | Small dinos flee 4 s; lights area 20 s at night | [guess] |
| Grenade Launcher | Special | 120 splash r10 | 1 | 6 | Explosive | 200 | $900 | T3 | | [L grenade launcher found] |
| Dynamite | Throwable | 200 splash r12 | — | — | item | 40 throw | $40 each | T1 | Clears roadblocks/fallen trees | [guess] |

Ammo prices (town): Pistol 24 rds $15 · Shells 8 $20 · Rifle 30 $30 · Sniper 5 $25 · Explosive 6 $40 · Flares 6 $20 · Turret belt 200 $25. [guess; L minigun ammo $5]

Class kit weapons (free with class): Pyro Flare Thrower, Tracker Hunting Rifle (4× zoom), Scavenger Crowbar, Night Owl Hiking Staff, Paleontologist Tranq Rifle + Calm Flute (§9.2).

Robux one-run weapons: §11.2 (same tier as the best town guns, never stronger than T3 weapons by more than ~25% DPS [guess]).

### 6.3 Aim assist (phone + console)

| Setting | Value | Tag |
|---|---|---|
| Cone | 6° around crosshair | tech notes §4 |
| Friction | Aim speed −40% when crosshair is on an enemy | [guess] |
| Magnetism | Soft pull 30% toward nearest enemy in cone, only while firing | [guess] |
| Turret on phone | Tap-hold FIRE: auto-aims nearest enemy in 60° front arc | art notes §5 |
| Auto-fire option | Settings toggle, off by default: fires when crosshair on enemy | tech notes §4 |
| PC mouse | No assist | |

---

## 7. Enemies

### 7.1 Spawn director (one server loop, 10 Hz brain)

- Every 10 s the director gets a **budget** of points and spends it on spawns:
  - `budget = 4 × playerMult × nightMult × biomeDanger × (1 + mile/40) × strandedMult`
  - `playerMult` (1/2/3/4 players) = 1.0 / 1.4 / 1.8 / 2.2 · `nightMult` = 1.6 · `biomeDanger` (1/2/3) = 0.9 / 1.0 / 1.2 · `strandedMult` = +10% per minute stopped outside town, cap 2.0. [guess]
- Spawn ring: 150–300 studs ahead or to the side of the truck, out of camera view; never within 300 studs of a town.
- Active caps: **40 normal, 60 soft (stop spending), 80 hard** (tech notes §3). Despawn anything > 400 studs behind truck or unseen for 20 s.
- Calm windows: 45 s after a boss; 0 spawns in towns; 20 s after leaving a town.
- Ambush tiles (scripted waves) ignore budget but respect the 80 cap.

### 7.2 Scaling

| Rule | Formula | Tag |
|---|---|---|
| Common HP per mile | × (1 + 0.025 × mile) → ×2.0 at mile 40 | [guess] |
| Common damage per mile | × (1 + 0.0125 × mile) → ×1.5 at mile 40 | [guess] |
| Common count per players | via `playerMult` above | [guess] |
| Boss HP per players | × (1 + 0.6 × (players − 1)) → 1 / 1.6 / 2.2 / 2.8 | [guess] |
| Boss damage | not scaled | [guess] |
| Hard Mode (update) | HP ×1.5, budget ×1.5, Fossils +50% | [guess] |

### 7.3 Common enemies (base stats at mile 0)

Speed in studs/s (truck at 60 MPH = 96). Points = director cost.

| Enemy | Looks like | HP | Damage | Speed | Group | Behavior | Pts | From mile | Drops |
|---|---|---|---|---|---|---|---|---|---|
| **Scuttler** | Tiny chicken-size dino | 20 | 3 (nibble 0.6 s) | 20 | 6–10 | Swarm, roadkill fodder | 1 | 0 | — |
| **Snapper** | Small raptor-like | 60 | 8 (bite 0.8 s) | 24 | 3–6 | **Climbs truck** if within 10 studs and truck < 40 MPH; attacks riders | 2 | 0 | Amber Chunk, Dino Tooth 15% |
| **Hornback** | Small 3-horn | 220 (front −50%) | 25 player / 60 truck (charge) | 18, charge 34 | 1–2 | Lines up, charges truck/players; stunned 2 s after miss | 5 | 4 | Big Amber |
| **Spitter** | Frilled spitter | 90 | 12 + slow 30% 3 s | 16 | 1–3 | Keeps 40–60 studs away, arcs spit | 3 | 8 | Amber Chunk |
| **Glider** | Small pterosaur | 50 | 10 dive + knock-off | 40 (fly) | 2–4 | Dives riders on bed | 3 | 8 | Amber Chunk |

### 7.4 Special enemies

| Enemy | HP | Damage | Speed | Behavior | Pts | From | Drops |
|---|---|---|---|---|---|---|---|
| **Gnasher** (medium theropod) | 600 | 35 bite; ram bed 40 truck | 26 | Elite chaser, can't climb; roars to call 2 Snappers | 12 | mi 10 | Big Amber, $40 |
| **Clubtail** (armored club-tail) | 900 (belly ×2, rest −50%) | 40 tail + knockback; 80 to truck | 12 | Stands on road; truck must stop or ram (Bull Bar) | 15 | mi 12 | Big Amber, scrap 10 |
| **Longneck herd** (neutral) | 5,000 | 80 truck if hit | 8 | Stampede crossing event, 20 s; turns hostile 10 s if shot | event | mi 4 | — |
| **Rift Raptor** (glowing elite) | 250 | 15 | 30, blinks 15 studs every 4 s | Elite pack | 8 | mi 24 | Rift Crystal 20% |

### 7.5 Branch special enemies

| Enemy | Branch | HP | Damage | Speed | Behavior | Pts |
|---|---|---|---|---|---|---|
| Mire Lurker | Bayou | 300 | 20 grab + drag 3 s | swim 22 | Hides in water by road, grabs players on foot | 6 |
| Rock Leaper | Ridge | 120 | 18 pounce + knock-off | 28, 30-stud leaps | Jumps from cliffs onto truck | 4 |
| Leafback | Jungle | 140 | 16 | 26 | Camouflaged until 25 studs | 4 |
| River Snapper | River | 70 | 10 | swim 28 | Leaps onto ferry/bridges | 2 |
| Ember Spitter | Ashfall | 110 | 10 + burn 5/s 3 s | 16 | Fire spit, leaves burning patch 4 s | 4 |
| Cave Crawler | Glowcave | 90 | 12 | 22 | Drops from ceiling onto bed | 3 |

### 7.6 Night-only enemies (also allowed in Glowcave)

| Enemy | HP | Damage | Speed | Behavior | Pts |
|---|---|---|---|---|---|
| Shadowclaw | 120 | 14 | 30 | Pack 4–8, dark body, only eyes glow until 30 studs; climbs truck at any speed < 55 MPH | 4 |
| Screecher | 80 | Screech: screen blur 1.5 s (camera-shake setting respected) | fly 36 | Calls 3 Snappers per screech (cooldown 12 s) | 5 |
| Glowback | 300 | 30 (lunge 40 studs) | 22 | Ambusher near stops | 8 |

### 7.7 Branch mini-bosses (one fixed per branch)

HP is solo; × boss player mult. Each drops: **Rift Shard** (carry item, 1 per crew), 40 scrap, $50 per player, 1 boss trophy (sell $150), 10 Fossils each.

| Mini-boss | Branch | HP | Main attacks | Weak spot / trick | Fight length |
|---|---|---|---|---|---|
| **Bog Queen** (sail-back fish-eater) | Bayou | 4,000 | Submerges, bursts up beside truck (100 truck dmg), tail splash knocks riders | Glowing sail when surfaced (×3) | 90 s |
| **Cliffcrusher** (dome-head) | Ridge | 3,500 | Headbutts truck sideways toward cliff (150 truck), rock throws | Stunned 4 s after hitting rock wall → head ×3 | 75 s |
| **Vinefang** (alpha camo raptor) | Jungle | 3,000 | Vanishes, calls 2 Leafback packs, pounces riders | Visible only when red crest flashes (×3) | 90 s |
| **Deepjaw** (long-neck sea reptile) | River | 3,500 | Snaps from river at bridge riders, wave splash | Shoot glowing gill sacs (×3) when neck rises | 75 s, on the Ferry |
| **Magma Horn** (lava-crusted 3-horn) | Ashfall | 4,500 | Charges leave lava trail (10/s), ash roar slows | Crust breaks after 3 dynamite/explosive hits → back ×3 | 90 s |
| **Cave Mother** (giant cave pterosaur) | Glowcave | 3,500 | Dives through tunnel, drops Cave Crawlers, screech | Glowing chest when perched (×3) | 75 s |

### 7.8 Road bosses (pool of 12)

Random picks per run (§3.2) from those whose biome tags match; night-only ones only at night. Each drops: 50 scrap, $60 per player, boss trophy (sell $200 [L Alien Specimen $200]), 30% chance T2/T3 weapon, 15 Fossils each. Named health bar at top [L].

| # | Boss | Where | HP (solo) | Attacks | Weak spot | Tag |
|---|---|---|---|---|---|---|
| 1 | **Old Stomper** (armored 3-horn giant) | Fixed, mile 6.5 | 2,500 | Ground slam (red lines warn 1.2 s), charge truck 120 | Glowing belly when rearing (×3) | [L Ironback role] |
| 2 | Twin Terrors (two theropods) | Any day | 1,800 each | Flank both sides of truck | Mouth when roaring | [guess] |
| 3 | Sky Tyrant (huge pterosaur) | Ridge, Rim | 2,500 | Grabs a rider, drops them 40 studs away | Wings (2 hits ×3 → grounded 6 s) | [guess] |
| 4 | Thunderfoot (angry long-neck) | River, Flats, Rim | 6,000 | Stomps (shockwave), tail sweep road | Back crystals ×3 | [guess] |
| 5 | Scarjaw (big tyrant) | Any day | 4,000 | Chases truck, bites trailer/bed (150 truck) | Scarred eye ×3 | [guess] |
| 6 | Spike King (plate-back) | Jungle, Ashfall | 4,500 | Spike volley rain, tail spikes | Plates break → back ×3 | [guess] |
| 7 | Quillback (giant spiny) | Bayou, Jungle | 3,500 | Rolls into ball, rams | Belly when uncurling | [guess] |
| 8 | Brood Mother (huge raptor mom) | Any day | 3,000 | Endless Snappers until she falls | Crest ×3 | [guess] |
| 9 | Boulderhead (giant dome-head) | Ridge, Ashfall | 4,000 | Rolls boulders down road | Head after crashing into boulder | [guess] |
| 10 | **Moonstalker** (night) | Any night | 3,500 | Invisible except eyes; pounces | Eyes ×3 | [guess] |
| 11 | **Nightwing** (night) | Any night, Glowcave | 3,000 | Darkness aura (HUD dims), dive bombs | Glowing tail ×3 | [guess] |
| 12 | **Shriekmaw** (night) | Any night | 3,500 | Screech stun 1 s, calls Shadowclaws | Throat sac ×3 | [guess] |

### 7.9 Final bosses

**The Valley King** (colossal crowned tyrant with Rift crystals). Total HP 12,000 solo × boss player mult (4 players = 33,600). [guess]

| Phase | Where | HP band | What happens | Player job |
|---|---|---|---|---|
| P1 Chase | Road, mile 38–40 | 100% → 75% | King chases truck, slams road (craters slow truck), roars knock riders | Driver dodges craters; gunners shoot 4 shoulder crystals (each 750 solo, ×1) or body (×0.5) |
| (Cutscene) | Beacon Peak gate | — | King rams truck; **truck crashes at the gate** (always) [L truck crash at checkpoint] | — |
| P2 Beacons | Peak plateau, on foot | King invulnerable, circles | Light 3 signal beacons (hold 8 s each) while Shadowclaw/Rift Raptor waves attack; ammo crates in arena [L] | Split up, cover each other |
| P3 Arena | Summit | 75% → 0% | Ground slams, tail sweep, bite. Every 25%: breaks 1 of 3 Rift Pylons → shoot pylon core (800) → King stunned 8 s, mouth weak spot ×3. Under 25%: enraged (+20% speed, calls Shadowclaws every 20 s) | DPS during stuns |
| Escape | Summit | — | Airship drops rope ladder; 60 s timer; mountain cracks, small dinos swarm | Everyone reach ladder = Airlift. Players who miss it still count as winners if 1+ crew made it (but no "Airlifted" badge) |

- DPS check: solo P3 9,000 HP at ~100 effective DPS + stun windows ≈ 3–4 min. 4 players 25,200 at ~400 DPS + turrets ≈ 3–4 min. [calc]
- Drops: none to sell (run ends). Rewards via results.

**The Rift Mother** (alt final, Rift Scar) — 10,000 solo. P1: crew places 3 Rift Shards (hold 5 s each) while she attacks; P2: she floats above Rift Core, shoot 6 tendrils (600 each); P3: core exposed, ×3 damage, she pulls players toward rift (walk against pull). Win → **Rift Sealed** ending (+100 Fossils win bonus instead of 75).

### 7.10 Enemy budget (tech)

- Server: no Humanoid, 1 anchored part or data row per enemy, 10 Hz brain, 20 Hz position batch (Blink), client renders + lerps (tech notes §3).
- Bosses: server-side state machine; up to 1 boss + 40 commons active.

---

## 8. Loot & economy

### 8.1 In-run currencies (reset every run)

| Currency | Who owns | Start | Tag |
|---|---|---|---|
| **Cash $** | Each player | $50 | [L] |
| **Scrap** | Crew pool (truck) | 0 (+20 from Basecamp engine) | [L] |
| **Fuel** | Truck | 33 | [L] |

- Selling from backpack → cash to seller. Selling from truck cargo → split evenly among living crew ("Crew Split") [guess]. Encourages hauling to the truck.

### 8.2 Inventory

| Thing | Value | Tag |
|---|---|---|
| Backpack | 5 slots | [L] |
| Explorer Pack | +5 (10); $120 town or rare drop (Snapper-size elite 2%) | [L Hiking Pack $120] |
| Big Backpack pass | +5 (max 15) | [L] |
| Scavenger class | Starts with Explorer Pack | [L] |
| Stacks | Coins ×5 per slot; consumables ×3; valuables ×1 | [guess] |
| Hand-carry | Amber Chunk (1-hand, no slot), big items (2-hand) | [L carry bodies] |
| Truck cargo | 12 slots (+6 trailer); 2-hand items use 2 slots | [guess] |
| Fuel Hopper | Toss amber within 8 studs or throw it (15 studs) | [guess] |

### 8.3 Item list

Rarity weights: Common 60 · Uncommon 25 · Rare 11 · Epic 3.5 · Mythic 0.5. Biome mods change these (§3.4). Sell = town Trading Post value.

**Valuables (1 slot unless noted)**

| Item | Rarity | Sell $ | Found | Tag |
|---|---|---|---|---|
| Lawn Flamingo | Common | 5 | Yards, Fern Flats | [L gnome $5] |
| Tin Lunchbox | Common | 10 | Houses, camps | [guess] |
| Dino Tooth | Common | 15 | Snapper drop 15% | [guess] |
| Pocket Watch | Uncommon | 25 | Houses | [guess] |
| Old Coins (stack 5) | Uncommon | 30 | Towns, houses | [L silver dollars $30] |
| Field Camera | Uncommon | 35 | Camps, research stations | [guess] |
| Framed Painting | Uncommon | 40 | Houses, shops | [L $40] |
| Fossil Claw | Uncommon | 50 | Ridge, mines | [guess] |
| Gold Nugget | Rare | 60 | River, Ridge | [guess] |
| Obsidian Blade | Rare | 70 | Ashfall | [guess] |
| Amber with Bug | Rare | 80 | Bayou, Jungle | [L alien alloy $80] |
| Rift Crystal | Rare | 80 | Rift Raptor 20%, Glowcave, Rim | [guess] |
| Speckled Dino Egg | Rare | 120 | Egg nests (angry mother spawns) | [guess] |
| Raptor Skull | Epic | 150 | Jungle ruins, Treehouse Lab | [guess] |
| Boss Trophy (horn/claw/crest) | Epic | 150 mini / 200 road boss | Boss drops | [L specimen $200] |
| Golden Egg | Mythic | 400 | Rare nest (2% per nest) | [L mythical loot] |
| Rift Heart | Mythic | 500 | Rift Rim rare POI | [guess] |

**Big carry items (2-handed, 2 cargo slots)**

| Item | Sell $ | Alt use | Tag |
|---|---|---|---|
| Arcade Cabinet | 90 | — | [L jukebox/piano $90] |
| Jukebox | 90 | — | [L] |
| Old Safe | 70 | Open with code found on a note in the same POI → $100–300 inside | [L Dead Town safe] |
| Generator | 60 | Dismantle at workbench → 15 scrap | [guess] |
| Scrap Engine | 30 | Dismantle → 20 scrap | [L engine block 20] |
| Fossil Crate | 150 | — | [guess] |
| Big Amber | 25 | +25 fuel | [guess] |
| Rift Shard | can't sell | Rift Sealed ending | [guess] |

**Consumables**

| Item | Effect | Town $ | Tag |
|---|---|---|---|
| Bandage | +25 HP, 2 s | 15 | [guess] |
| Medkit | Full heal, 5 s | 60 | [L First Aid] |
| Energy Drink | Stamina full + speed +15% 10 s | 20 | [guess] |
| Gas Can | +33 fuel | 40 | [L] |
| Repair Kit | +250 truck HP | 50 | [guess] |
| Dino Repellent | Small dinos flee 15 s, r20 | 35 | [guess] |
| Dynamite | 200 splash | 40 | [guess] |
| Flare | Light 20 s, small dinos avoid r15 | 10 | [guess] |

**Gear (town or pre-run)**

| Item | Effect | Town $ | Tier | Pre-run Fossils | Tag |
|---|---|---|---|---|---|
| Light Helmet | +10% armor | 100 | T1 | 30 | [L] |
| Ranger Vest | +20% armor | 200 | T2 | 40 | [L] |
| Heavy Helmet | +20% armor | 250 | T2 | 50 | [L] |
| Heavy Vest | +30% armor | 400 | T3 | 90 | [L] |
| Explorer Pack | +5 slots | 120 | T1 | — | [L] |
- Armor stacks to max 50%.

### 8.4 Loot sources per segment (base, ×biome mods)

| Source | Per segment | Contents | Tag |
|---|---|---|---|
| Houses / shacks (search 1.5 s per container, 3–5 containers) | 3–4 | Valuables, consumables, ammo | [guess] |
| Cars / wrecks | 4–6 | Fuel (siphon 2 guaranteed), scrap pile 50% | [guess] |
| Scrap piles | 3 guaranteed + 0–2 random | 15–35 scrap each | [L 14–35] |
| Fuel jugs | 2 | +5 | [guess] |
| Landmark set piece | 1 | Rare+ guaranteed, big carry item | [guess] |
| Random POIs | 1–2 | Mixed | [guess] |
| Hard cases (locked, need Crowbar or 3 s pry) | 1 | Weapon T1–T3 + ammo | [L hard case] |

### 8.5 Scrap sources (full run)

| Source | Scrap (full run potential) |
|---|---|
| Basecamp engine | 20 [L] |
| Scrap piles: avg 4 × 25 × 5 segments | 500 |
| Bosses: Stomper 40 + 3 minis × 40 + 2.5 road × 50 | 285 |
| Spike Ram roadkill (~30 × 2) | 60 |
| Dismantle Generator/Scrap Engine (~3) | 50 |
| **Total potential** | **~915** |
| Typical crew (~70%) | **~640** |

### 8.6 Shop prices (town, cash)

See §6.2 (weapons/ammo), §8.3 (consumables/gear), §3.5 (fuel). Mechanic repair $100. Selling is 100% of list (Trader class ×1.5) [L Hustler 1.5x].

### 8.7 Economy checks (do the numbers add up?)

**Fuel (base truck, no Trucker, typical crew)**

| Seg | Need | Typical road fuel (2 siphons 40 + jugs 5 + 4 amber 40) | Gap → pump | Pump cost | Notes |
|---|---|---|---|---|---|
| 1 | 80 | 33 start + 33 free can + 85 = 151 (tank cap 100) | 0 | $0 | Tutorial easy |
| 2 | 88 | 85 + leftover ~20 | ~0–10 | $0–10 | |
| 3 | 96 | 85 | ~10–20 | $15–30 | |
| 4 | 104 | 85 | ~20 | $30 | |
| 5 | 112 (> 100 base tank) | 85 | ~30, needs Extra Tank I or mid-road top-up | $55 | Gate on tank upgrade |
- Fuel per crew run from pumps: ~$100–125 total (~$30 per player). Crews that skip stops pay more; crews that rush pay ~$300. Pressure = stops cost time and night comes. [guess]

**Scrap**

| | Scrap |
|---|---|
| All 17 upgrades | 930 |
| Typical full run earned | ~640 (≈ 69% of upgrades) |
| Mechanic class (−25% cost, +25 scrap) | Needs 698; has ~665 → ≈ 95% |
| Run reaching Town 2 only | ~250 → Bed Turret, Bull Bar, Tank I, Turbo, Trailer, Tank II, Roof Turret (~225) |

**Cash per player (typical full run)**

| In | $ | Out | $ |
|---|---|---|---|
| Start | 50 | Ammo (~$35 × 5 segments) | 175 |
| Loot sold (~$150 × 5 segments) | 750 | 1 gun upgrade (e.g., Carbine) | 600 |
| Boss cash (Stomper 50 + 3 × 50 + 2.5 × 60) | 350 | 2 Medkits | 120 |
| Cargo crew split | ~100 | Fuel share | 30 |
| **Total** | **~1,250** | Explorer Pack | 120 |
| | | **Total** | **~1,045** |
- Leaves ~$200 slack for vests/dynamite. Pro Pack (+$300) is comfort, not required. [guess]

**Fossils (meta) — see §9.11.**

---

## 9. Meta progression

### 9.1 Fossils (persistent currency)

Per run rewards (each player):

| Source | Fossils | Tag |
|---|---|---|
| Per mile driven | 1 (max 40) | [guess] |
| Per town reached | 10 (max 40) | [guess] |
| Mini-boss defeated | 10 each | [guess] |
| Road boss defeated | 15 each | [guess] |
| Final boss defeated | 50 | [guess] |
| Win bonus | Airlift 75 · Rift Sealed 100 · King's Rider 100 | [guess] |
| First-ever run bonus | 50 (one time) | [guess] |
| Survived a night outside town | 5 | [guess] |
| VIP | +10% of run total | [L] |
| Checkpoint start | Miles/towns only for what you drove; win bonus −50% | [guess] |

- Typical full win ≈ 40 + 40 + 30 + (15 + 2.5 × 15) + 50 + 75 ≈ **280** (VIP 308).
- Typical lost run (dies ~mile 18): 18 + 20 + 15 + 10 ≈ **63**.

### 9.2 Classes (15; one per run; each has one perk + small kit)

| Class | Cost (Fossils) | Perk | Kit | Launch? | Leader equivalent |
|---|---|---|---|---|---|
| Ranger | Free | None | — | Yes | Survivor [L] |
| Medic | 75 | Revive/heal 2× faster; 1 Field Defib (bring back dead crewmate) | 2 Medkits | Yes | Medic 75 [L] |
| Mechanic | 75 | Upgrades −25% scrap; +25 scrap at start | — | Yes | Mechanic 75 [L] |
| Scavenger | 175 | Sees loot glow through walls; searches 2× faster | Explorer Pack, Crowbar | Yes | Scavenger 175 [L] |
| Pyro | 175 | 2× fire damage | Flare Thrower (3 refilling fire bombs) | Yes | Firebug 175 [L] |
| Trader | 250 | Sells for 1.5×; +$100 start | — | Yes | Hustler 250 [L] |
| Trucker | 250 | −30% fuel burn; +10 MPH top speed (driving only) | Gas Can | Yes | Trucker 250 [L] |
| Tracker | 250 | Headshots ×2.5 (vs ×2) | Hunting Rifle 4× zoom | Yes | Sharpshooter 250 [L] |
| Dino Whisperer | 250 | Sees dinos through walls 40 studs; −25% dino damage taken; small dinos target others first | — | Yes | Tinfoil 250 [L] |
| Night Owl | 375 | Night: +15% speed & damage, night vision; Day: −10% damage | Hiking Staff (melee 30) | Yes | Vampire 375 [L] |
| Racer | 400 | Truck +10% top speed, +15% accel; sprint +10%; faster reload; +20% fuel burn | — | Update 1 | Speedster 400 [L] |
| Bruiser | 500 | −50% damage taken, no knockback/knock-off; −10% speed | — | Yes | Juggernaut 500 [L] |
| Second Wind | 500 | 1 extra self get-up per run + shockwave (knocks back dinos r15) | — | Yes | Lazarus 500 [L] |
| Paleontologist | 750 | Finds egg nests (+50% egg value); can calm one non-boss dino (it fights for you 30 s); unlocks King's Rider ending | Tranq Rifle (stuns 2 s), Calm Flute | Update 4 (Mar 13) | Rocket Scientist 750 [L] |
| Rift Walker | Win once (Airlift or Rift Sealed) | Dinos ignore you until you attack (resets after 10 s no attacks); night vision | — | Yes | Grey [L] |

- Total paid at launch: 2,875 Fossils. All 15 incl. updates: **4,025** [calc] (leader ~4,475 [L]).
- Classes are bought **only** with Fossils (never directly for Robux) [L; Cross Country's Robux classes → 82.7% likes].

### 9.3 Other unlocks

| Unlock | How |
|---|---|
| Town Checkpoints | Reach a town in any run → leader can start runs from it (start kit: fuel 100, scrap 120 × town#, $200 × town# per player) |
| Sunburst Jeep skin | 300 Fossils [L Engine 51 ~300] |
| Field Crate (Fossil version) | 100 Fossils, cosmetics only, odds shown [L UFO Salvage 100] |
| Pre-run supplies | §9.4 |
| Hard Mode | Win once (Update 6) |
| Level cosmetics | Every 5 levels (§9.9) |

### 9.4 Pre-run supply store (Fossils; items load into next run) [L exact]

| Item | Effect | Fossils | Max |
|---|---|---|---|
| Pistol Ammo | 24 rds | 20 | 3 |
| Shells | 8 | 20 | 3 |
| Rifle Ammo | 30 rds | 30 | 3 |
| Gas Can | +33 fuel | 30 | 3 |
| Sniper Ammo | 5 rds | 35 | 2 |
| Light Helmet | +10% armor | 30 | 1 |
| Ranger Vest | +20% armor | 40 | 1 |
| Heavy Helmet | +20% armor | 50 | 1 |
| Medkit | Full heal | 50 | 3 |
| Heavy Vest | +30% armor | 90 | 1 |

### 9.5 Badges (Roblox badges; leader had only 4 — cheap engagement)

| Badge | How |
|---|---|
| Engine Start | Leave Basecamp Zero |
| First Town | Reach Fernhollow |
| Halfway There | Reach mile 20 |
| Last Lantern | Reach Town 4 |
| Airlifted | Airlift ending |
| Rift Sealed | Rift Sealed ending |
| Crash Landing | Crash ending |
| King's Rider | King's Rider ending (update) |
| Stomped | Beat Old Stomper |
| Giant Slayer | Beat 10 road bosses (lifetime) |
| Every Road | Drive all 6 branches (lifetime) |
| Full Crew | Rescue all 8 survivors |
| Night Driver | Survive a full night outside a town |
| No Pit Stop | Win without buying pump fuel |
| Junkyard King | Buy all 17 upgrades in one run |
| Lone Ranger | Win solo |
| Journal Half | Dino Journal 50% |
| Journal Complete | Dino Journal 100% |
| Golden Egg | Find a Golden Egg |
| Gap Jumper | Clear the Broken Gap |

### 9.6 Dino Journal (collection) + Field Finds

- 38 entries = every enemy in §7: 9 common/special (incl. Longneck), 6 branch specials, 3 night-only, 6 mini-bosses, 12 road bosses, 2 final bosses [guess].
- Tiers per entry: **Spotted** 5 · **First Defeat** 10 · **Expert** (100 commons or 5 bosses) 25 → 40 Fossils per entry → ~1,520 lifetime [guess] (leader Index "up to ~770" [L]).
- **Field Finds:** 24 sellable items; first find each = 5 Fossils (120 total) + museum shelf in lobby.
- Lobby "Journal Wall" shows silhouettes for unknowns (clip bait: "what is this one?").

### 9.7 Survivor rescues (8)

| Survivor | Branch / place | Rescue task |
|---|---|---|
| Old Gus (trapper) | Fern Flats, Gus's Farmhouse | Clear 2 Snapper packs around the house (tutorial) |
| Dr. June Holloway (vet) | Bayou, Bait Shop | Escort to truck through Mire Lurker water |
| Rosa Vega (pilot) | Ridge, Fire Lookout | Bring 1 Gas Can up the tower ladder |
| Prof. Pip Fernsby (paleontologist) | Jungle, Treehouse Lab | Defend lab 60 s |
| Kip (camp cook) | River, Ferry diner | Ride the Ferry with him (survive wave) |
| Big Moe (mechanic) | Ashfall, Observatory | Repair his jeep (10 scrap) |
| Nova Reyes (radio operator) | Glowcave, Radio Relay | Restore power (3 fuses) |
| Sheriff Dot Mayfield | Rift Rim, roadblock | Beat 1 Gnasher |

- Radio calls announce them (leader CB radio pattern [L]).
- First rescue each = **50 Fossils** [L]. All 8 → Full Crew badge + truck flag [L].
- Rescued survivors ride and man turrets (max 2 riding; extra wait at next town bench).
- Branch-locked survivors push players to try every road (replay driver).

### 9.8 Login streak (7 days) [L adj]

| Day | Reward |
|---|---|
| 1 | 25 Fossils |
| 2 | 25 Fossils |
| 3 | 1 Get Up token |
| 4 | 50 Fossils |
| 5 | 2 Gas Cans (next run) |
| 6 | 50 Fossils |
| 7 | 100 Fossils + Field Crate (cosmetic) |
- Week = 250 Fossils + items [L 250]. Miss a day = reset (Fix My Streak 49 R$, §11). Use Roblox Engagement Rewards package if it fits (money notes §3).

### 9.9 Daily / weekly jobs

Daily: 3 random from pool, reset 00:00 UTC; 1 free reroll/day; paid reroll 19 R$ [L].

| Daily job | Goal | Fossils |
|---|---|---|
| Dino Hunter | Beat 40 / 60 / 80 dinos | 25 / 35 / 50 [L] |
| Road Warrior | Drive 10 / 15 / 25 miles | 25 / 35 / 50 [L] |
| Finish Line | Finish 1 run (any end after Town 1) | 35 [L] |
| Giant Down | Beat 1 road boss or mini-boss | 50 [L] |
| Rescuer | Rescue 1 survivor | 35 [L] |
| New Road | Take a branch you didn't take last run | 30 [guess] |
| Big Seller | Sell $500 of loot | 25 [guess] |
| Medic Duty | Revive a crewmate | 25 [guess] |

Weekly: 3 fixed, reset Monday 00:00 UTC.

| Weekly job | Goal | Fossils |
|---|---|---|
| Extinction Week | Beat 500 dinos | 200 [L] |
| Long Haul | Drive 150 miles | 200 [L] |
| Reach the Peak | Reach Beacon Peak | 250 [L] |

### 9.10 Levels [guess]

- **Expedition Level** 1–50 shown on name tag.
- XP per run: 10 per mile + 1 per dino + 25 per boss. Full win ≈ 725 XP; typical run ≈ 350.
- Level n → n+1 needs 400 + 100n XP (level 50 ≈ 142,100 XP ≈ 200–400 runs).
- Each level +10 Fossils; every 5 levels a cosmetic (flag, horn, name color, trail).

### 9.11 Fossil economy check

| Player type | Per day | Fossils/day | Days to all launch classes (2,875) | Days to all 15 (4,025) |
|---|---|---|---|---|
| Casual | 1 run (~63) + 1 daily job (~35) + streak (~36 avg) + levels (~5) | ~140 | ~21 | ~29 |
| Engaged | 3 runs (~100 avg) + 3 daily (~110) + streak (36) + weekly (~93/day) + levels (~20) | ~560 | ~5 | ~7 |
| First session | First run (~63) + first-run bonus 50 + streak day 1 (25) | ~138 | Medic or Mechanic (75) after run 1 ✔ | — |

- Rule check: first run always ends with an affordable unlock (playbook, money notes §3). ✔
- Journal (~1,520), Field Finds (120) and survivors (400) are one-time extras on top. [calc]

---

## 10. Social

### 10.1 Crew forming (lobby)

- Lobby has **6 Expedition Pads** (a parked jeep with 4 glowing seats each). Walk onto a pad = join that crew. First on pad = **crew leader** (crown icon).
- Leader picks: vehicle skin (Garage), start point (Basecamp or an unlocked Town Checkpoint), mode (Normal; Hard after Update 6).
- Each player picks own class at the Class Tent before or while on pad.
- Countdown: 20 s once 1+ player is on pad and leader presses READY; skips to 5 s when 4/4 or all press READY.
- **Party API:** players in the same Roblox party (`Player.PartyId`) are placed on the same pad automatically (tech notes §7).
- **New players:** auto-placed on a pad with other new players, 15 s countdown (§2.1).
- **Quick Play** button (UI): joins the fullest pad that isn't locked. Leader can lock pad (friends only).
- Solo is allowed and balanced (player-count scaling, §7.2).

### 10.2 Invites and join-in-progress

- **Invite** button on pad and in run pause menu → `SocialService:PromptGameInvite`.
- **Join friend mid-run:** if crew < 4, a friend in lobby taps "Join [name]'s expedition" → teleported into run server, spawns on truck with starter kit + $100 per town passed. Run server access code stored in MemoryStore keyed by crew id (TTL 2 h).
- Invites count as co-play days (Roblox 2026 ranking signal, money notes §3).

### 10.3 Fork voting

- Happens at the Map Board in each town (also on screen for everyone, including spectators).
- Vote card per road: name, art, danger (1–3 dino heads), loot icon, fuel icon (more/less), mini-boss silhouette, "NEW!" tag if the player never drove it, survivor icon if an unrescued survivor is there.
- Timer 20 s (starts when truck parks in town; pauses while shop menus open, max 90 s total).
- Majority wins. Tie → driver's pick. No votes → the road the crew drove less.
- Changing vote allowed until timer ends. Result banner: "CREW CHOSE: TANGLEWOOD JUNGLE 🌿 (3–1)".
- Only the chosen branch is spawned. The other road is a closed stub at the town exit (decor: sign + barricade).

### 10.4 Gifting

- Every paid product has a GIFT copy at the same price [L]; gift to any player in the same server (lobby or run).
- Gift popup shows sender name; receiver gets a thank-you emote button.

### 10.5 Voice and chat

- Roblox voice chat on (eligible users only). Lobby = proximity; run server = crew only (only crew is there).
- Text chat on. Quick-chat wheel: "Fuel!", "Help!", "Loot here", "Boss!", "Get in!", "Thanks!".
- **Ping** (Q / PING button): marks a spot/enemy/item for crew for 8 s with an icon.

### 10.6 Private servers

- Lobby place private servers **on**, 99 R$/month [guess] (leader had them off [L]; private servers count as co-play).
- Run servers are always reserved (private per crew) anyway.

---

## 11. Monetization

### 11.1 Game passes (4)

| Pass | Price R$ | What | Tag |
|---|---|---|---|
| VIP | 399 | Gold name tag, +10% Fossils from runs, Gold Trailmaster skin + trailer skin, crown flag, gold shovel skin, VIP lounge | [L 399] |
| Pro Pack | 199 | Every run: +$300, Pump Shotgun + 16 shells, 1 Medkit, 1 Gas Can | [L 199; L gave +$500, ours +$300 for our smaller economy] |
| Big Backpack | 79 | +5 backpack slots every run | [L 79] |
| Dino Buddy | 249 | Cosmetic baby dino pet on shoulder (3 colors, 3 emotes). No stats | [guess] |

### 11.2 Developer products

| Group | Product | Price R$ | Notes | Tag |
|---|---|---|---|---|
| Revives | Get Up (self, full HP) | 45 | After the free one | [L 45] |
| | Revive Crewmate (downed) | 45 | | [L 45] |
| | Bring Back Crewmate (dead) | 67 | | [L 67] |
| | Revive Whole Crew | 149 | On Crew Down screen | [L adj 200] |
| Run help | Emergency Fuel (+33) | 25 | Max 2 per run | [guess; notes 15–25] |
| | Supply Drop (crew: full ammo + 1 Medkit each) | 99 | Max 1 per segment | [guess] |
| Fossils | 60 / 150 / 325 / 700 / 1,800 / 4,500 | 49 / 99 / 199 / 399 / 899 / 1,999 | 6 sizes | [L exact] |
| | Top-up packs (exact Fossils you lack for a class, 25–500) | 25–292 | Add week 5 | [L] |
| Starter Pack | 1 Get Up token + Pump Shotgun for 2 runs + 100 Fossils | 49 | One time | [L 49] |
| One-run weapons | Lightning Rod (chain zap, 50 charges) | 79 | Gone after run | [L Ray Gun 79] |
| | Golden Carbine (Carbine +15% dmg, 120 rds) | 99 | | [L Gold AK 99] |
| | Stun Prod (melee, 1-hit small dinos) | 99 | | [L Plasma Saber 99] |
| | Boom Tube (28 grenades) | 129 | | [L Quad Launcher 129] |
| | Amber Lance (piercing rail, 40 shots) | 149 | | [L Railgun 149] |
| | Thunder Gatling (handheld, 300 rds) | 199 | | [L Minigun 199] |
| Forever | Gold-Trim Field Pistol (red-dot, same dmg) | 49 | | [L Engraved Pistol 49] |
| | Shotgun Forever (Pump Shotgun at every run start) | 99 | Same gun sold in town $250 | [L 99] |
| Crates (odds shown) | Field Crate ×1 / ×3 / ×10 | 39 / 99 / 299 | Cosmetics only: weapon skins, truck decals, flags, horns, trails | [L 39/99/299] |
| | Rift Crate ×1 / ×3 / ×10 (rarer cosmetics) | 49 / 129 / 399 | | [L 49/129/399] |
| Vehicle skins (same stats) | Safari Stripe Trailmaster (Limited 500 copies) | 999 | | [L 999] |
| | Monster Wheels Trailmaster | 1,999 | | [L 1,999] |
| | Fossil Express (bone-armored, animated tail, unique horn) | 3,499 | | [L 3,499] |
| Social | GIFT copy of every product above | same | Same-server target | [L] |
| | Ice Pops for Everyone (lobby: everyone +$100 start cash next run + confetti) | 249 | Server-wide flex | [money notes: Hideout "for everyone"] |
| Retention | Daily Jobs Reroll | 19 | 1 free/day first | [L 19] |
| | Fix My Streak | 49 | Restores a broken streak within 48 h | [guess; Evade 50] |

Crate odds (shown in UI before buying; hidden where `PolicyService:GetPolicyInfoForPlayerAsync().ArePaidRandomItemsRestricted`):

| Rarity | Field Crate | Rift Crate |
|---|---|---|
| Common | 60% | 40% |
| Rare | 30% | 38% |
| Epic | 9% | 18% |
| Legendary | 1% | 4% |
- Pity: Legendary guaranteed by the 50th Field Crate / 25th Rift Crate without one [guess]. Duplicates → 10/25/60/150 Fossils by rarity [guess].

**Launch shop vs later** (money notes §6):
- Launch: VIP, Pro Pack, Big Backpack, revives, Emergency Fuel, Fossil packs, Starter Pack, 3 one-run weapons, Forever pistol, gifts, Safari Stripe skin (Valentine variant "Sweetheart" 999 limited).
- Week 2: Supply Drop, Shotgun Forever, Field Crate.
- Week 3–5: Dino Buddy, Rift Crate, 1,999 + 3,499 skins, Top-up packs, Fix My Streak, Ice Pops.
- Add one new paid thing most weeks (leader added almost daily [L]); always cosmetic or one-run.

### 11.3 Never sold (pay-to-win line)

- Classes directly for Robux (only via Fossils) [L].
- Route shortcuts, barricade breakers, ending unlocks, boss skips, "skip to town".
- Permanent stat boosts (HP, damage, speed, fuel efficiency). No 2× Health / 2× Cash passes (leader pulled theirs [L]).
- Vehicles with gameplay edges (leader's hovercraft broke a barricade — we don't).
- Anything that makes another crew's run worse (no PvP).
- One-run weapons never beat the best town gun by more than ~25% DPS; each has a free same-tier equivalent.
- Safe line: sell speed, comfort, looks, revives, gifts (money notes §1).

### 11.4 Price Optimization / Managed Pricing

- All prices come from `MarketplaceService:GetProductInfo` at runtime; config holds only product IDs. No hard-coded prices in UI.
- Opt into **Managed Pricing** (regional prices + price tests, incl. dev products) when the owner is ready.
- **Price Optimization** needs 60K+ transactions in 30 days → revisit at that point; until then test manually (one change per 2 weeks, watch conversion).

### 11.5 Codes plan

| Code | When | Reward | Tag |
|---|---|---|---|
| LAUNCH | Launch day | 75 Fossils | [L LAUNCH30 75] |
| Like goals | 1K, 2.5K, 5K, 10K, 25K, 50K, 100K likes | 50 Fossils each | [L 50] |
| UPDATE1, UPDATE2, ... | Each Saturday update | 50 Fossils | [L UPD51] |
| GROUPFLAG | Join group | Group flag (cosmetic) | [L group UFO flag] |
| Event codes | Each event | Event currency or flag | [guess] |
- Codes require group membership [L]. Each code expires after 14 days (except GROUPFLAG). Show "Next code at X likes" in lobby (progress bar) [L].
- Codes terminal at the bottom of the Shop [L].

### 11.6 Revenue estimate (from money notes §2)

`USD/month = DAU × ARPDAU(R$) × 30 × 0.70 × 0.0038` → 2,000 DAU at 5 R$ ≈ $800/month; 10,000 DAU at 10 R$ ≈ $8,000/month. [money notes]

---

## 12. Retention & live-ops

### 12.1 Targets

| Metric | Stop | Go | Great | Benchmark |
|---|---|---|---|---|
| D1 | < 15% | ≥ 20% | ≥ 25% | median 10.3%, top 1% 22.2% (money notes §3) |
| D7 | < 3% | ≥ 6% | ≥ 8% | median 1.6%, top 1% 9.1% |
| D30 | < 1% | ≥ 2% | ≥ 3% | median 0.5%, top 1% 4.7% |
| Avg session | < 9 min | ≥ 13 min | ≥ 18 min | leader 13.5 [L] |
| First-play bounce (< 60 s) | > 25% | ≤ 15% | ≤ 10% | |
| Like % | < 80% | ≥ 88% | ≥ 92% | leader 94.5% [L] |

### 12.2 First-week calendar (launch week)

| Day | Date | Do |
|---|---|---|
| Fri | 2027-02-12 3 PM ET | Go public. Code LAUNCH. Valentine login gift (Heart Flag, free Feb 12–15). Sweetheart skin 999 limited. Title tag `[💘NEW]` |
| Sat | 02-13 | Watch funnel; hotfix if first-60-s bounce > 20%. Post 2 clips. Like code if 1K |
| Sun | 02-14 | Valentine day: 2× Fossils 24 h |
| Mon | 02-15 | Presidents' Day: double daily job rewards. Review D1 of launch cohort |
| Tue–Wed | 02-16/17 | Bug fixes; prepare Update 1; contact 10 small creators with codes |
| Thu | 02-18 | Freeze Update 1; test on phone |
| Fri | 02-19 | Tease Update 1 in group/Discord |

### 12.3 8-week update calendar (Saturdays 10 AM PT)

| Wk | Date | Update | Title tag |
|---|---|---|---|
| 0 | Fri 2027-02-12 | **Launch**: full route (6 branches), 13 classes, 3 endings, Valentine gift | `[💘NEW]` |
| 1 | Sat 02-20 | **Lunar New Year / Lantern Night event** (2 weeks, ends Mar 6): lantern-lit road, collect Lucky Envelopes in runs → event shop (Red Dragon jeep skin 1,999 limited, firecracker flag, lantern trail); Racer class; fixes; Sweetheart skin off sale | `[🏮LANTERN]` |
| 2 | Sat 02-27 | **New road:** Sky Bridge (3rd option at Fork 2, unlocks after crew reached Town 2 twice): rope bridges over canyon, new mini-boss Gale Crest; new road boss; Supply Drop, Shotgun Forever, Field Crate | `[🌉UPD 2]` |
| 3 | Sat 03-06 | Lantern event ends. New enemy (Tail Whipper), daily jobs v2, Top-up packs, **2× Fossils weekend** | `[🦖UPD 3]` |
| 4 | Sat 03-13 | **Paleontologist class + King's Rider ending** (+ badge); 1,999/3,499 skins | `[👑NEW ENDING]` |
| 5 | Sat 03-20 | St Patrick's (Wed Mar 17) "Lucky Clover" mini-event (clover hunt, green jeep); new branch **Sunken Highway** (3rd option at Fork 1) | `[🍀UPD 5]` |
| 6 | Sat 03-27 | **Easter (Sun Mar 28 2027 [verify]) Egg Hunt event** — dino eggs fit our theme: hidden painted eggs in every branch, Egg Basket trail, Easter Hatchling buddy skin | `[🥚EGG HUNT]` |
| 7 | Sat 04-03 | **Hard Mode** (unlock: win once; HP ×1.5, +50% Fossils), fastest-win leaderboards, 2 new road bosses | `[🔥HARD MODE]` |
| 8 | Sat 04-10 | Review numbers (§19). Endless "Rift Run" or new fork. Move to every 2 weeks if team stretched (99 Nights did) | `[🦖UPD 8]` |

- Dates to verify: LNY 2027 = Feb 6, Lantern Festival = Feb 20, Easter = Mar 28 (money notes flag LNY as unverified).
- Add one new paid item most weeks (§11.2). Thumbnails refreshed with each big update, then untouched ≥ 7 days.

### 12.4 Event templates

| Template | Length | Parts | Effort |
|---|---|---|---|
| **Holiday reskin** | 2 weeks | Road decor swap per biome (lights/props), collectible currency in runs (10–20/run), event shop (3–5 cosmetics), 1 limited skin off sale after, title emoji, event code, 1 badge | 3–4 agent tasks |
| **New road** | 1 update | New branch (kit palette swap + landmark + special enemy + mini-boss + survivor or collectible), badge, code | 6–8 tasks |
| **New boss / enemy** | 1 update | 1 road boss or common + journal entry + job | 2–3 tasks |
| **Class drop** | 1 update | 1–2 classes + kit item + balance | 2 tasks |
| **2× weekend** | Fri–Mon | Fossils or XP ×2 flag in config | 0.5 task |
| **Community goal** | 1 week | Server-wide total (e.g., 1M dinos) tracked in MemoryStore/DataStore → unlocks a code for everyone | 2 tasks |
| **Ending drop** | 1 update | New ending path + cutscene + badge | 4–5 tasks |

---

## 13. Launch & discovery

### 13.1 Title, tags, description

- Title: **Escape Dino Valley** (+ tag on update days, e.g., `[🌉UPD 2] Escape Dino Valley`; holiday tag during events). Leader keeps a plain title; followers use emoji tags (money notes §5).
- Genre: Adventure (same as leader [L]).
- Description (draft, our words): "A Rift cracked open under the valley overnight. Dinosaurs everywhere. The last rescue airship leaves Beacon Peak at dawn — 40 miles away. Load your crew into the old Trailmaster and drive. Keep it fueled with amber, loot ranches and ruins, sell in safe towns, upgrade your truck, and VOTE on your road: swamp or canyon, jungle or river, volcano or caves. Survive the night. Beat the Valley King. 1–4 players per truck. No crew has made it yet. Will yours?"
- Maturity questionnaire: fantasy violence, no blood (dinos crumble to amber) → aim for mildest rating.

### 13.2 Icon + thumbnails

- **Icon** (512×512, reads at 150×150): scared avatar face close-up, huge dino jaw behind, bright yellow-green background, no text.
- **Thumbnails** (1920×1080, 16:9, < 3 MB, text away from bottom edge; upload 4 for Thumbnail Personalization; no guns aimed at viewer, no crosshairs, no gore; must match real game) (art notes §6):

| # | Concept | Words |
|---|---|---|
| 1 | Truck full of screaming avatars, giant crowned Valley King behind, sunset, road sign "BEACON PEAK 40 MI" | "40 MILES" |
| 2 | Fork sign "JUNGLE ← → VOLCANO", crew pointing different ways, lava glow vs green jungle split | "PICK YOUR ROAD" |
| 3 | Night: headlights cut through jungle, dozens of glowing eyes | none |
| 4 | Truck mid-air over Broken Gap, canyon below, Cliffcrusher looking up | "JUMP IT?" |
| 5 (week 2+) | Baby Dino Buddy on avatar shoulder + golden egg (cute angle for younger players) | none |
- Make in Studio: agents pose avatars + truck, capture via MCP `screen_capture`; AI image tools only for glow/contrast touch-ups (art notes §6).
- Video thumbnail: 30 s gameplay montage (3 free uploads/month).

### 13.3 Trailer / clip plan

- Pre-launch (weeks −3 to 0): 3 vertical 15–30 s clips/week on TikTok + YouTube Shorts + group: (a) truck vs boss chase, (b) fork vote reveal "we picked the volcano", (c) funny Crash ending, (d) night jump-scare eyes, (e) amber-into-fuel-hopper "fossil fuel" joke.
- Record with Roblox recorder/OBS, cut in CapCut. Music: Creator Store library only (no lyrics in Roblox video thumbnails).
- Launch trailer 45 s: hook in 2 s (King roar), loop montage, branches, "No crew has made it yet".

### 13.4 Group and community

- Roblox group "Dino Valley Expedition" created week −3. Group join = code access + Group Flag.
- Discord: #announcements, #codes, #bugs, #clips, #suggestions. Link in game description (allowed formats only).
- Pin like-goal progress in lobby.

### 13.5 16+ gating plan

- New games reach only age-checked 16+ until **100 Highly Engaged Players in 60 days**, or **Expedited Review 50,000 R$ (refundable after 90 days)** (money notes §5).
- Dinos skew young → the core audience is under 16. Recommendation: **owner pays the 50K R$ Expedited Review at launch** if affordable (it comes back). Otherwise:
  1. Invite 10 early testers (age-checked friends/group) from week −1.
  2. Launch to 16+; push group, codes, Discord, creators.
  3. If HEP < 60 by day 14 → owner decides on Expedited Review.
- Keep the 25 HEP / 60 days floor afterwards.

### 13.6 Ads rule

- No paid ads until **D1 ≥ 25%** on a cohort of ≥ 1,000 new players (money notes §5).
- Then: Engagement objective, 7–14 day burst, ~5K R$/day floor, 5–10K R$ test first.
- Ad players play ~5 min vs ~12 for recommended — judge ads by HEP gained, not plays.

### 13.7 YouTuber / TikTok outreach

- Codes are the main reason creators cover a game (money notes §5). Give each creator a personal code (e.g., creator name → 75 Fossils + creator flag).
- Week −1: private-server early access for 10–20 small creators (1K–100K subs); clips allowed day 0.
- Shoutouts: small creators $5–20 each (money notes); clip campaign (~$1/1K views, $1K min) only after D1 ≥ 25%.
- Target leader's audience: creators who posted Road to Area 51 / Dead Rails videos in Nov–Dec 2026 (many countries: US, Brazil, Vietnam, Indonesia, Philippines, Thailand [L]).
- Creator Rewards share links: 35% of new user's first $100 once game averages 100+ DAU (money notes).
- Apply to **Roblox Jumpstart** in week −1 (free).

---

## 14. UI / UX

### 14.1 Global rules

- Phone first. Scale not Offset; `UIAspectRatioConstraint`; AnchorPoint 0.5,0.5 (playbook).
- Nothing in bottom-left (thumbstick) or bottom-right (jump) corners (art notes §5).
- ≤ 5–6 action buttons per mode; touch targets ≥ 44 px (main buttons ≥ 88 px).
- Text ≥ 18 px on phone, stroke on HUD numbers; icons + color (never color alone).
- One `Theme` module: colors, fonts (Fredoka One for titles, Gotham for body), corner radius 12.
- One pop-up at a time. Every press: tween pop + click sound. Number count-ups on rewards.
- Theme colors: amber #FFB020 (primary buttons), jungle green #2F7D3B, danger red #E8423F, night navy #1B2140, paper #FFF4DC.

### 14.2 Screens

| Screen | Contents | Phone layout notes |
|---|---|---|
| **Lobby HUD** | Top: Fossils, level bar. Right column: Shop, Classes, Daily, Jobs, Journal, Settings icons. Center bottom: big PLAY (Quick Play). Like-goal bar near codes terminal | Right column above jump button zone |
| **Crew pad panel** | 4 seat portraits + classes, leader crown, READY buttons, countdown, Invite, Lock, start point picker (Basecamp / Town N), vehicle skin (leader) | Bottom-center sheet |
| **Class select** | Card grid (icon, name, perk 1 line, kit icons, price / OWNED / EQUIPPED), "Try it" tooltip | 2 columns phone, 4 PC |
| **Daily rewards (streak)** | 7 tiles, today glowing, CLAIM, Fix My Streak if broken | Opens once per day on join |
| **Jobs** | 3 daily (progress bars, reroll), 3 weekly, timer | |
| **Shop** | Tabs: Featured · Passes · Fossils · Revives & Help · Weapons · Skins · Crates (odds button) · Gifts · Codes (bottom) | Price on every button (playbook) |
| **Pre-run supplies** | Item tiles with Fossil price and max count, cart shown on pad panel | |
| **Journal** | Grid of 38 silhouettes/portraits, tiers, claim buttons; Field Finds tab; Survivors tab | |
| **Driving HUD** | Top-center: mile bar (Basecamp → towns → Peak, branch name), "FERNHOLLOW 3 MI". Top-left: fuel gauge + % + LOW FUEL. Top-right: truck HP, scrap, cash. Left: ◀ ▶ steer. Right: GAS (big), BRAKE, CRUISE, GET OUT, PING. Speedometer above GAS | 5 right-side buttons max |
| **On-foot HUD** | Top: HP bar, stamina, fuel %, distance to truck arrow. Right: FIRE (big), context USE (big, shows icon of target: pour/siphon/search/sit), RELOAD, SPRINT. Bottom-center: hotbar 4 slots + bag icon. Hand-carry shows DROP / TOSS | Hotbar above thumb zones |
| **Turret HUD** | Ammo belt, heat bar, FIRE (hold), GET OUT | Auto-aim on touch |
| **Inventory** | Full-screen panel: backpack slots, hotbar, ammo pouch, truck cargo (if within 15 studs) with drag/tap-to-move, value shown per item, total value | No game pause (co-op) |
| **Trading Post** | Two lists (Backpack / Truck Cargo), SELL ALL buttons, total $ preview, crew split preview | |
| **Town shop (gun/general)** | Tiles with price, owned, tier lock icon | |
| **Upgrade bench** | Tree of 17 upgrade cards (icon, effect, cost, lock reason "Unlocks at Copperpine"), crew scrap pool, hold-to-buy 3 s | Scroll horizontally on phone |
| **Fuel pump** | Hold button, units counter, $ cost live, "Fill to full: $X" | |
| **Vote screen** | 2–3 road cards (art, danger, loot/fuel icons, mini-boss silhouette, NEW!, survivor icon), vote counts with avatars, 20 s timer | Cards stacked on small phones |
| **Downed** | Big timer ring "DOWN 0:30", GET UP (FREE) or GET UP — 45 R$, "Crawl to crew" arrow | |
| **Dead / spectate** | "Respawn at [Town] in 2.1 mi", ◀ ▶ teammate switch, Bring Back 67 R$ (crewmates see a buy-for-friend button) | |
| **Crew Down** | 15 s timer, Revive Whole Crew 149 R$, End Expedition | |
| **Boss bar** | Name + HP bar top center, phase pips, weak spot hint icon | |
| **Results** | Ending art/name, miles, time, kills, bosses, survivors; Fossils breakdown with count-up; XP bar; new journal entries; job progress; buttons: PLAY AGAIN (same crew), LOBBY | PLAY AGAIN first |
| **Settings** | Music/SFX sliders, camera shake off, low graphics (no particles), aim assist strength, auto-fire, left-hand mode, language | |

### 14.3 Onboarding

- First 60 s scripted markers (§2.1). Then contextual tips only once each: first amber, first siphon, first town (sell → buy ammo → vote), first night, first downed, first boss weak spot.
- Tips: one line + arrow; disappear on action. Saved in `tutorial` flags.
- New player's first run: Fork 1 vote shows a "Recommended" badge on Redrock Ridge (danger 2).
- After first run: results → lobby with arrow to Class Tent ("You can buy Medic now!").

---

## 15. Art & audio

### 15.1 Style guide

- **Stylized low-poly, flat colors**, chunky silhouettes, toy-like (art notes §1). Color parts with `Color` + `Material`; few textures.
- Dinos: bold readable silhouettes, big eyes, slightly cartoony (goofy, not gory). Weak spots and Rift parts glow (Neon, emissive purple/amber). Night enemies: dark body + glowing eyes.
- Amber: warm orange #FFB020 translucent Glass/Neon mix; every beaten dino crumbles to amber shards (particle + chunk).
- Rift: purple #8A4FFF cracks, floating rocks — the visual thread across biomes.
- Truck: mustard yellow #E0A526 + rust + green canvas; readable from far.
- Per-biome palettes: §3.4. Keep 4–5 colors per biome. One poly level everywhere (biggest risk is mixed styles).
- Lighting: `LightingStyle = Soft`, `PrioritizeLightingQuality = true`; Atmosphere + ColorCorrection per biome and time of day; headlights `SpotLight` with shadows on own truck only; town lights shadowless.

### 15.2 Asset sourcing

| Need | Source | Rule |
|---|---|---|
| Roads, props, buildings kit, cars | **Kenney** (CC0) + own modular kit | Recolor to biome palette |
| Nature, animals base, characters | **Quaternius** (CC0) | Test import + retarget early (M0) |
| Dinos, bosses, hero props | Roblox **`generate_mesh`** via Studio MCP + Blender cleanup; or Meshy paid (private license) | ≤ 20,000 tris per mesh; rescale m → studs (1 stud ≈ 0.28 m) |
| Materials | Roblox Material Generator (`generate_material`) | |
| Truck | Built by agents from parts/meshes (hero asset, own design) | Few parts, welded, Massless decor |
| Free Creator Store models | **Placeholders only, never shipped unscanned** | Delete all scripts inside; scan for `require(`, `getfenv`, `setfenv`, `loadstring` before every publish |
| Uploads | Open Cloud Assets API batch upload; asset IDs in `assets/manifest.json` | Owner provides API key outside repo |

- Never use dino-film assets or lookalikes; never a leader/Dead Rails asset.
- Owner approves hero assets (truck, King, 6 mini-bosses) from `review/` screenshots.

### 15.3 Audio list (Creator Store library first; own uploads private, granted to the experience)

| Category | Sounds |
|---|---|
| Truck | Engine loop (pitch by speed via `AudioPlayer`), idle, start, horn (+ paid horn variants), tire crunch, impact light/heavy, limp-mode sputter, fuel pour glug, siphon slurp, hopper "clunk" + ding |
| Weapons | One fire sound per weapon type (shovel swing/hit, pistol, revolver, shotgun, rifle, sniper, flare, launcher, dynamite fuse + boom, turret loop, overheat hiss), reload per type, dry fire |
| Dinos | Per family 3–5: chirp/call, attack, hurt, crumble-to-amber chime; boss roars (unique per boss), King roar (signature) |
| Ambient | Wind + birds (day), crickets + distant roars (night), swamp frogs, jungle birds, river water, lava rumble, cave drips, rift hum |
| UI | Click, buy, sell cash register, level up, badge, job complete, vote tick, countdown beeps |
| Stingers | Night falls, boss appears, town arrival, crew down, ending fanfare ×4 |
| Music | Lobby (adventure, light), driving (upbeat), night (tense), boss (drums), finale (epic), results |

### 15.4 Animations (R15)

| Who | Animations |
|---|---|
| Players | Idle-aim, walk/run (default), shoot per weapon class (pistol, long gun, shotgun pump), reload ×4, melee swing ×2, throw, carry 1-hand, carry 2-hand, pour fuel, siphon, search, revive, downed crawl, get up, sit driver, sit turret, ride stance, wave/emotes ×3 |
| Small dinos (shared rig) | Idle, walk, run, leap/climb onto truck, attack, hit, crumble |
| Medium dinos | Idle, walk, charge, attack ×2, hit, stunned, crumble |
| Bosses | Each: idle, move, 3 attacks, telegraph pose, stunned, death; King: + roar, phase change |
| NPC survivors | Idle-scared, wave, sit turret, cheer |
- Tools: Animation Editor/Moon Animator; Animation Capture (owner can film reload/throw); Quaternius animations for dino bases.
- Server Authority limit: max 8 animation tracks per Animator (tech notes §1) — keep ≤ 6 playing.

---

## 16. Technical architecture

### 16.1 Places and server sizes (decision)

| Place | Max players | Purpose |
|---|---|---|
| **Lobby** | 50 | Social hub, shop, classes, pads, showroom, journal |
| **Run** | 4 (reserved server per crew) | One crew, one road |

Why not one 50-player place like the leader:
- Leader's #1 complaint is lag [L]; a run server with 1 crew keeps NPCs (≤ 80) and parts per server small.
- Branch votes need one road per crew; the ring road (§16.2) assumes one crew per server.
- Lobby keeps the "big busy server" feel and social flex (skins, pets).
- Cost: teleport between places (~5–10 s). Mitigate with a loading screen showing tips + crew portraits.

Flow: pad countdown → `TeleportService:ReserveServer(runPlaceId)` → `TeleportAsync(runPlaceId, players, options)` with `ReservedServerAccessCode` + teleport data `{crewId, leaderId, startTown, mode, skinId, seed, classes}` → retry 3× on `TeleportInitFailed` → run ends → results → `TeleportAsync(lobbyPlaceId)` (tech notes §7).

### 16.2 Map streaming + origin distance

- **Ring road:** road center line follows a circle radius 4,000 studs around origin with gentle wiggles (±150 studs) and hills (±40 studs). 80,000 studs ≈ 3.2 laps. Never further than ~4,200 studs from origin (float shake starts ~6,000–8,000) (tech notes §2).
- `RoadPath.luau` (pure): `distance → CFrame`, `laneOffset`, seeded wiggles; continuous across tiles.
- **Tiles:** 500-stud chunks from `ServerStorage/Tiles/<Biome>/` (straight, curve, bridge, POI pad, ambush, boss arena, landmark, town, fork stub). Placed by seed `Random.new(seed)`.
- Keep 4 chunks ahead, 2 behind (~3,000 studs live). Chunks older than that are destroyed; a lap is 25,100 studs so no overlap.
- Players > 600 studs behind for 30 s → teleport to truck (§4.2).
- Streaming: `StreamingEnabled` on; MinRadius 64; TargetRadius 1,024; `StreamOutBehavior = Opportunistic`; buildings `ModelStreamingMode = Atomic`; truck `Persistent`; `RequestStreamAroundAsync` ahead of the truck (tech notes §2).
- Terrain: none at runtime; parts/meshes + fog + skybox.

### 16.3 Vehicle approach (path-follow v1)

- Truck state on server: `distance`, `laneOffset`, `speed`, `hp`, `fuel`. Driver sends only inputs (throttle −1..1, steer −1..1, cruise, horn) via Blink, 20 Hz.
- Server integrates speed (accel/brake/top speed/limp) and distance at 60 Hz; clamps laneOffset; can't leave road (pull-off spurs at POI tiles are part of the path).
- **M0 picks one of 3 movers by measured jitter** (tech notes §1):
  - A. Server Authority (`Workspace.AuthorityMode = Server`) + physics truck pulled along spline by `LinearVelocity` + `AlignOrientation`.
  - B. Driver-owned physics (fallback only; cheat risk).
  - C. Anchored truck moved by CFrame on every client from shared `distance` + server time; local platform-carry script adds truck delta to own `HumanoidRootPart`.
- Default if A passes the M0 test: **A**. Otherwise **C**.
- Pass test: 4 players on bed at 74 MPH for 120 s on curves: no player falls off without a knock-off event; other players' visual jitter < 0.5 stud RMS; driver input → visible response < 150 ms on 200 ms ping.

### 16.4 Platform carry + passengers

- Bed has invisible knee-high rails + floor collision. Camera follows truck-relative CFrame (no shake).
- Climbing enemies attach to truck "climb points" (vehicle-relative positions), not physics.

### 16.5 Enemy system budget

| Budget | Value |
|---|---|
| Active enemies | 40 normal / 60 soft / 80 hard cap per run server |
| Server brain | One loop, 10 Hz, simple steering (seek + separation + ground ray); no PathfindingService except bosses inside landmarks |
| Server representation | Data row + 1 anchored hitbox part; no Humanoid |
| Replication | Blink packed buffer at 20 Hz, only enemies within 400 studs of each player; client lerps |
| Client render | Pooled models (no Clone/Destroy per spawn); LOD: > 200 studs = low-poly + no anims |
| Server step time | Enemy loop ≤ 4 ms per tick at 80 enemies (`debug.profilebegin("Enemies")`) |

### 16.6 Netcode (Blink)

- `net.blink` IDL → generated `src/shared/Net`. All remotes typed, rate-limited, range-checked.
- Main channels (reliable unless noted):

| Name | Dir | Payload |
|---|---|---|
| DriveInput | C→S unreliable 20 Hz | throttle i8, steer i8, cruise bool, horn bool |
| VehicleState | S→C unreliable 20 Hz | distance f64, lane f32, speed f32, hp u16, fuel u16 |
| EnemyBatch | S→C unreliable 20 Hz | array {id u16, kind u8, x/y/z f32 (truck-relative if attached), yaw u8, state u8, hpPct u8} |
| Fire | C→S | weaponId u8, origin vec3, dir vec3, hitId u16?, hitPart u8, t f64 |
| Melee | C→S | weaponId u8, t f64 |
| Interact | C→S | targetUid string, action u8 |
| InventoryMove | C→S | uid, from u8, to u8, slot u8 |
| Vote | C→S | forkIndex u8, choice u8 |
| BuyUpgrade / BuyShop / Sell | C→S | id u8 / ids |
| RunState | S→C | state u8, mile f32, segment u8, branch u8, timeOfDay f32 |
| Notify | S→C | key u16, args |
| BossState | S→C | bossId u8, hpPct u8, phase u8 |

### 16.7 Anti-exploit

| Exploit | Counter |
|---|---|
| Speed/fly/teleport | Server Authority (if A); else server checks distance moved vs truck-relative max per tick |
| Fly the truck | Server owns speed/distance (guided) |
| Kill aura / silent aim | Hit validation: origin, fire rate, ammo, range, LOS, alive |
| Loot vacuum | Range ≤ 10 studs per pickup; one action per 0.2 s |
| Item/cash dupe | Server-made uid per item, one location at a time, per-player lock per action; run items never saved |
| Remote spam | Token bucket per remote per player; flood → drop + kick |
| Fake purchases | `ProcessReceipt` idempotent with purchase id history in profile |
| Fake rewards | Fossils granted only by server `RewardService` from server-side run stats |
| Free-model backdoor | Scan for `require(`, `getfenv`, `setfenv`, `loadstring` before every publish |

### 16.8 Save schema (ProfileStore)

Saved: meta only. Never saved: run inventory, position, cash, scrap, enemies.

```luau
--!strict
-- src/shared/Types.luau
export type JobState = { id: string, goal: number, progress: number, claimed: boolean }

export type SaveV1 = {
	version: number, -- 1

	-- currency
	fossils: number,
	lifetimeFossils: number,
	robuxSpent: number,

	-- level
	level: number,
	xp: number,

	-- classes & loadout
	classesOwned: { [string]: boolean }, -- classId -> true
	selectedClass: string, -- "ranger"
	preRunCart: { [string]: number }, -- supplyId -> count (spent when run starts)
	tokens: { getUp: number, gasCans: number }, -- from streak/products, getUp max 3

	-- cosmetics
	vehiclesOwned: { [string]: boolean },
	selectedVehicle: string, -- "trailmaster"
	cosmetics: { [string]: boolean }, -- flags, horns, trails, weapon skins, buddies
	equipped: { flag: string?, horn: string?, trail: string?, buddy: string?, nameColor: string? },
	forever: { [string]: boolean }, -- "goldPistol", "shotgunForever"
	passesCache: { [string]: boolean }, -- refreshed on join via UserOwnsGamePassAsync

	-- retention
	streak: { day: number, lastClaimDay: number, best: number, brokenOnDay: number? }, -- days = floor(unix/86400)
	daily: { dayKey: number, jobs: { JobState }, freeRerollUsed: boolean },
	weekly: { weekKey: number, jobs: { JobState } },
	codes: { [string]: boolean },

	-- collection
	journal: { [string]: { seen: boolean, defeated: number, tierClaimed: number } }, -- enemyId
	finds: { [string]: boolean }, -- itemId
	survivors: { [string]: boolean }, -- survivorId
	badgesGiven: { [string]: boolean }, -- local mirror to avoid repeat awards

	-- progress
	townsReached: { [string]: boolean }, -- "fernhollow" ... (checkpoint unlocks)
	branchesDriven: { [string]: number }, -- branchId -> times
	endings: { [string]: number }, -- endingId -> times
	stats: {
		runs: number, wins: number, miles: number, kills: number, bossKills: number,
		downs: number, deaths: number, bestMiles: number, fastestWinSec: number?,
	},

	-- safety
	purchaseHistory: { string }, -- last 200 purchase ids (ring buffer)
	pendingRunReward: { runId: string, fossils: number, xp: number }?, -- written before teleport, cleared on grant
	firstRunBonusClaimed: boolean,
	tutorial: { done: boolean, tips: { [string]: boolean } },
	settings: {
		music: number, sfx: number, shake: boolean, lowGfx: boolean,
		aimAssist: number, autoFire: boolean, leftHand: boolean,
	},
	firstJoin: number,
	lastJoin: number,
}
```

- ProfileStore key `Player_<UserId>`, store name `EDV_Profiles_v1`. Same store in both places; lobby releases on teleport (`PlayerRemoving`), run server loads with session lock (test the handoff in M0).
- Migrations: `Migrate.luau` keyed on `version`. Load fail → kick with "try again" (never save over).
- Run rewards granted in run server at run end AND on early leave/disconnect (partial).

### 16.9 Config module layout (every tunable lives here)

```
src/shared/Config/
  Game.luau        -- place ids, version, feature flags, event flags, 2x multipliers
  Route.luau       -- segments, miles, forks, branches, towns, studs per mile, ring radius
  Biomes.luau      -- palettes, weather odds, loot/fuel/scrap mods, special enemy, mini-boss, landmarks
  DayNight.luau    -- cycle lengths, night multipliers
  Vehicle.luau     -- speeds, accel, hp, tank, seats, knock-off, limp mode
  Fuel.luau        -- burn per segment, source amounts, pump prices
  Upgrades.luau    -- 17 upgrades: cost, effect, requires, unlockTown
  Weapons.luau     -- damage, rate, mag, ammo, range, price, tier
  Ammo.luau
  Enemies.luau     -- stats, points, fromMile, drops
  Bosses.luau      -- HP, phases, weak spots, drops, pools, tags
  Director.luau    -- budget formula constants, caps, spawn ring
  Items.luau       -- every item: category, rarity, sell, slots, carry type
  LootTables.luau  -- per container type, rarity weights
  Shops.luau       -- town stock by tier
  Classes.luau     -- cost, perk values, kit
  Rewards.luau     -- Fossils per mile/town/boss/win, XP, level curve
  Streak.luau, Jobs.luau, Journal.luau, Badges.luau (badge ids), Codes.luau, Survivors.luau
  Products.luau    -- pass/product ids only (prices fetched at runtime)
  Supplies.luau    -- pre-run store
```
- Every number in the Appendix maps to one field here.

### 16.10 Source folder / module list

```
<game>/
  CLAUDE.md, design.md (= this spec, trimmed), NOTES.md
  lobby.project.json, run.project.json   -- both map the same src/, boot by PlaceId
  net.blink
  assets/manifest.json
  src/
    shared/
      Config/ (above)
      Net/ (Blink output)
      Types.luau
      Road/RoadPath.luau, Road/TileCatalog.luau
      Combat/HitValidate.luau, Combat/Damage.luau
      Loot/Roll.luau
      Economy/Rewards.luau, Economy/Fuel.luau
      Director/Budget.luau
      Vote/Tally.luau
      Util/ (Signal, Trove from RbxUtil)
    server/
      main.server.luau            -- boots Common + Lobby or Run services by PlaceId (Init/Start)
      Common/  DataService, Migrate, ProductService (ProcessReceipt), Telemetry, Badges, CodeService, AntiCheat, RateLimit
      Lobby/   LobbyService, CrewPadService, MatchService (teleport), ClassShopService, SupplyShopService,
               StreakService, JobsService, JournalService, GarageService, LeaderboardService, GiftService
      Run/     RunStateService, RoadService, VehicleService, SeatService, FuelService, UpgradeService,
               EnemyDirector, EnemyService, BossService, CombatService, InventoryService, LootService,
               TownService, VoteService, ReviveService, DayNightService, WeatherService, SurvivorService,
               RewardService, EndingService, ReturnService (teleport back)
    client/
      main.client.luau
      Controllers/ Input, Camera, VehicleView, PlatformCarry, DriveHUD, FootHUD, TurretHUD,
                   WeaponController, AimAssist, EnemyRenderer, BossBar, Pings, StreamingHelper, Audio
      UI/ Theme.luau, Components/, Screens/ (one module per screen in §14.2)
  tests/
    lune/  (pure logic)
    jest/  (in-engine)
```
- Plain ModuleScripts with `Init()`/`Start()`; no Knit (archived). Utils: RbxUtil. UI optional: Vide.
- Toolchain: Rojo, Rokit, Wally, selene, StyLua, Lune, Jest-Roblox (+ jest-roblox-cli).

### 16.11 Analytics events (Roblox `AnalyticsService`)

**Onboarding funnel** (`LogOnboardingFunnelStepEvent`): 1 joined_lobby · 2 on_pad · 3 teleported_run · 4 picked_gas_can · 5 poured_fuel · 6 salvaged · 7 built_turret · 8 truck_moving · 9 first_kill · 10 first_amber_hopper · 11 reached_mile_3 · 12 first_boss_down · 13 reached_town_1 · 14 first_sell · 15 first_vote · 16 run_end · 17 bought_first_class.

**Run funnel** (`LogFunnelStepEvent`, funnel "run", session = runId): start · mile_8 · town_1 · mile_16 · town_2 · mile_24 · town_3 · mile_32 · town_4 · finale_start · king_p3 · win.

**Progression** (`LogProgressionEvent`): segment start/complete/fail with branchId; boss start/complete/fail with bossId.

**Economy** (`LogEconomyEvent`, source/sink):
- Fossils: sources run_miles, run_towns, run_bosses, win_bonus, streak, job_daily, job_weekly, journal, survivor, code, level, purchase; sinks class, supply, crate, skin.
- Cash (in-run): sources sell_backpack, sell_cargo, boss_cash, start; sinks gun, ammo, consumable, gear, fuel, repair.
- Scrap: sources pile, boss, roadkill, dismantle, start; sinks upgrade, repair.

**Custom** (`LogCustomEvent`): run_end {reason: win/wipe/leave/crash, miles, minutes, crewSize, classIds, branches}, downed, revived {free/paid/teammate}, fork_vote {fork, choice, unanimous}, stranded_minutes, knocked_off, fps_bucket (every 60 s: <20/20–30/30–45/45+), device_type, product_prompt_shown/bought {productId, context}.

### 16.12 Performance budgets (phones)

| Budget | Target | Source |
|---|---|---|
| Client FPS | ≥ 30 on 3 GB Android; ≥ 60 PC | [guess] |
| Draw calls in view | < 500 | tech notes §2 (community) |
| Triangles in view | < 500K | tech notes §2 |
| Parts streamed per client | ≤ 12K | tech notes §2 |
| Client memory | < 900 MB on 3 GB phone | [guess] |
| Server heartbeat | ≥ 45 Hz (step < 22 ms) at 80 enemies + 4 players | tech notes §9 (fail > 1/30 s) |
| Network to client | < 60 KB/s average | [guess] |
| Dynamic shadowed lights | 1 (own headlights) | art notes §8 |
| Particles | Pool; off with low-gfx setting | |
| Decor parts | `CanCollide/CanQuery/CanTouch = false`, `CastShadow = false` for small parts; reuse MeshIds | tech notes §2 |

---

## 17. Testing plan

### 17.1 Automated (Lune, pure logic; run on every change)

| Test | Checks |
|---|---|
| RoadPath | distance→CFrame continuous across tiles; max distance from origin ≤ 4,200 over 0–80,000 studs; lane clamp |
| Fuel economy sim | 10,000 simulated runs with "typical crew" policy: % runs reaching each town without pump fuel; pump spend in $30–150 band |
| Scrap sim | Typical run scrap 550–700; all-in run ≤ 915 |
| Cash sim | Typical per-player income $1,000–1,400 |
| Fossils | Reward calc matches table (§9.1) for 20 fixed cases; VIP +10%; checkpoint rule |
| Loot rolls | 1,000,000 rolls: each rarity within ±0.2% of config |
| Crate odds | 1,000,000 rolls match shown odds; pity triggers at 50/25 |
| Damage/HitValidate | Rejects far origin, too-fast fire, no ammo, out of range, dead target |
| Director | Budget formula; caps respected; no spawns in town radius |
| Vote tally | Majority, tie → driver, no votes → less-driven road |
| Migrate | v0 → v1 fills defaults, never loses fossils |
| Config lint | Every item/enemy/weapon referenced exists; every upgrade's `requires` exists; prices > 0 |

### 17.2 In-engine (Jest-Roblox)

- Services with mocks: InventoryService (no dupes under 100 parallel moves), ReviveService (free once, then paid), RewardService (grants once per runId), ProductService (idempotent receipts), UpgradeService (requires + unlock town), TownService (sell all, crew split).

### 17.3 Studio MCP playtests (agents)

| Recipe | Steps | Pass |
|---|---|---|
| Drive test | Play → `execute_luau` server autopilot 10,000 studs | Truck upright (UpVector.Y > 0.9), speed in band, no chunk gaps, players on board |
| Full-route bot | Autopilot through all 5 segments with forced votes for each branch combo (8) | Every branch spawns, towns load, finale triggers |
| Horde soak | Spawn 80 enemies, 120 s, 4 test players | Heartbeat ≥ 45 Hz, memory stable (< +50 MB drift) |
| Moving-truck crew | 4 local test players on bed at 74 MPH, 120 s curves + boss knock-offs | No unexplained fall-offs; jitter < 0.5 stud RMS |
| Exploit test | Fire remotes with bad data (far origin, 100 shots/s, foreign uid, buy without cash) | All rejected, no state change |
| Onboarding timer | Fresh save, follow markers | Truck moving ≤ 60 s from run spawn |
| Visual check | `screen_capture` per biome day + night, each screen at phone size | Saved to `review/` |
| Console | After every playtest `get_console_output` | 0 errors |

### 17.4 Phone checks (owner + agents, weekly from M1)

- Device Simulator: iPhone SE, mid Android, iPad, 1080p PC.
- Real devices: one cheap Android (2–3 GB RAM) + one iPhone. Run 15 min: FPS ≥ 30, no crash, buttons reachable, text readable.
- Post-launch: Roblox Performance Dashboard by device weekly.

### 17.5 Acceptance per milestone

See "Done checks" in §18.

---

## 18. Build milestones

Week numbers from Mon 2026-12-21. Tasks sized for one agent run each (≈ 1–3 h of agent work). Agents never publish, spend or message players; owner does those (todos).

### M0 — Tech spike (week 1: Dec 21–27)

| # | Task | Agent |
|---|---|---|
| 0.1 | Game folder: CLAUDE.md, design.md (from this spec), NOTES.md; Rojo projects for lobby + run; toolchain (Rokit, Wally: ProfileStore, Blink, RbxUtil) | builder |
| 0.2 | `RoadPath.luau` ring math + Lune tests | builder |
| 0.3 | RoadService: chunk spawn ahead/delete behind with 3 grey placeholder tiles | builder |
| 0.4 | Vehicle mover A (Server Authority) prototype | builder |
| 0.5 | Vehicle mover C (anchored + platform carry) prototype | builder |
| 0.6 | 4-player moving-truck jitter test for A and C; pick one; write result in NOTES.md | tester |
| 0.7 | Blink setup + EnemyService loop with 80 cube enemies + client renderer | builder |
| 0.8 | Horde soak + phone sim FPS test | tester |
| 0.9 | DataService (ProfileStore) + lobby→run→lobby teleport handoff with session lock | builder |
| 0.10 | Quaternius + Kenney import test (1 dino rig with walk anim, 1 car) | builder |
| Owner | Create 2 places in one experience; open both in Studio; create group | todo |

**Done when:** truck drives 10,000 studs on ring with 4 players aboard (pass test §16.3), 80 enemies at ≥ 45 Hz, profile survives 3 teleports, mover chosen.

### M1 — Vertical slice (weeks 2–3: Dec 28 – Jan 10)

Scope: Basecamp → Fern Flats → Old Stomper → Fernhollow; truck, fuel, 3 enemies (Scuttler, Snapper, Hornback), 1 town, 1 boss.

| # | Task |
|---|---|
| 1.1 | Config modules skeleton (§16.9) with slice values |
| 1.2 | Trailmaster model (own design) + seats + bed rails + workbench + fuel hopper |
| 1.3 | Drive controls PC/phone/console (Input Action System) + Drive HUD |
| 1.4 | FuelService (burn, sources, warnings, out-of-fuel) |
| 1.5 | Fern Flats tile kit (6 tiles) + biome palette + lighting |
| 1.6 | Basecamp Zero set piece + first-60-s marker flow |
| 1.7 | InventoryService (uid items, backpack 5, hand-carry, cargo, hopper) |
| 1.8 | LootService + containers + 15 items |
| 1.9 | WeaponController + CombatService: shovel, pistol, pump shotgun + HitValidate + aim assist |
| 1.10 | Enemies: Scuttler, Snapper (truck climb), Hornback (charge) + director v1 |
| 1.11 | UpgradeService + bench UI: first 6 upgrades |
| 1.12 | Bed Turret |
| 1.13 | Old Stomper boss (telegraphs, weak spot, drops) + boss bar |
| 1.14 | Fernhollow town: pump, Trading Post, gun shop, general store, gate |
| 1.15 | Downed/revive (free once + product stub) + spectate |
| 1.16 | Day/night cycle v1 |
| 1.17 | Results screen + return to lobby; RewardService v1 |
| 1.18 | Lobby v1: pads, countdown, Party API grouping |
| 1.19 | Tester: full slice playtest PC + phone sim; exploit test; console clean |

**Done when:** a new player goes from lobby to Fernhollow in ≤ 9 min with no help; truck moving ≤ 60 s from run spawn; 0 console errors; ≥ 30 FPS phone sim; owner plays it on a real phone and says "fun".

### M2 — Full route (weeks 4–5: Jan 11–24)

| # | Task |
|---|---|
| 2.1 | Shared modular building kit (walls/roofs/doors) + per-biome recolor rules |
| 2.2–2.7 | One task per branch (6): tiles, palette, weather, landmark, special enemy, survivor spot |
| 2.8–2.13 | One task per mini-boss (6) |
| 2.14 | Towns 2–4 (reuse town layout, new decor) + shop tiers |
| 2.15 | VoteService + vote UI |
| 2.16 | Rift Rim segment + Rift Scar side road |
| 2.17 | Valley King P1–P3 + escape + Airlift ending |
| 2.18 | Rift Mother + Rift Sealed ending; Broken Gap + Crash ending |
| 2.19 | Remaining enemies: Spitter, Glider, Gnasher, Clubtail, Longneck event, Rift Raptor, night-only 3 |
| 2.20 | Road boss pool: 6 at launch minimum (Twin Terrors, Sky Tyrant, Scarjaw, Brood Mother, Moonstalker, Shriekmaw); rest in updates |
| 2.21 | All 17 upgrades, trailer, roof/trailer/auto turrets |
| 2.22 | Full weapon list + ammo + consumables + gear |
| 2.23 | Survivors 8 + radio calls + NPC gunners |
| 2.24 | Director v2 scaling (mile, players, night, stranded) |
| 2.25 | Tester: full-route bot for 8 branch combos; horde soak per biome; timing check |

**Done when:** a 4-player crew can win in 35–45 min; every branch combo completes in the bot test; solo win possible; all economy sims (§17.1) in band. Fallback: Glowcave + 6 road bosses may slip to updates.

### M3 — Meta + monetization (weeks 6–7: Jan 25 – Feb 7; starts in parallel from week 5)

| # | Task |
|---|---|
| 3.1 | Fossils + RewardService final + levels |
| 3.2 | Classes (13 launch) + class tent UI + kits |
| 3.3 | Pre-run supply store |
| 3.4 | Streak + daily/weekly jobs + rerolls |
| 3.5 | Dino Journal + Field Finds + lobby wall |
| 3.6 | Badges (20 ids by owner) |
| 3.7 | ProductService: passes + products + gifts + ProcessReceipt idempotency |
| 3.8 | Shop UI (tabs, runtime prices, odds view, PolicyService checks) |
| 3.9 | Garage + skins (Safari Stripe, Sweetheart, Sunburst) |
| 3.10 | Codes + like-goal bar + group check |
| 3.11 | Town Checkpoints start |
| 3.12 | Join-in-progress + invites |
| 3.13 | Telemetry (all events §16.11) |
| 3.14 | Tester: purchase flows in Studio test mode; fresh-save run; first-run unlock check |
| Owner | Create passes/products/badges on Creator Hub; paste ids into `Products.luau`/`Badges.luau` via agent | todo |

**Done when:** fresh save → first run → can buy Medic; all products grant once (tested twice each); odds shown; no Robux path to classes except Fossils.

### M4 — Polish + launch (week 8: Feb 8–12; testers from Feb 1)

| # | Task |
|---|---|
| 4.1 | Audio pass (§15.3) |
| 4.2 | Animation pass (§15.4) |
| 4.3 | Juice: hit sparks, amber crumble, screen shake (setting), haptics on phone |
| 4.4 | Onboarding tips + settings screen |
| 4.5 | Phone layout pass on 4 sim devices; real-phone test |
| 4.6 | Performance pass to budgets (§16.12) |
| 4.7 | Thumbnails (4) + icon + video thumbnail from Studio captures |
| 4.8 | Backdoor scan + exploit test + final console clean |
| 4.9 | Valentine gift + LAUNCH code + title/description |
| Owner | Early testers (10), Jumpstart application, Expedited Review decision, publish public Fri Feb 12 3 PM ET | todo |

**Done when:** 10 testers' D1 ≥ 30% or ≥ 7/10 say they'd play again; avg tester session ≥ 15 min; 0 errors; FPS budget met on cheap Android.

### Timeline summary

| Milestone | Weeks | Dates |
|---|---|---|
| M0 Tech spike | 1 | Dec 21–27 |
| M1 Vertical slice | 2 | Dec 28 – Jan 10 |
| M2 Full route | 2 | Jan 11–24 |
| M3 Meta + money | 2 (overlaps) | Jan 18 – Feb 7 |
| M4 Polish + launch | 1 (+ tester week) | Feb 1–12 |
| **Launch** | | **Fri 2027-02-12** |

- **Faster option (owner choice):** "Launch cut" Fri **Jan 29** = M1 + Fork 1 & 2 only (4 branches, Fork 3 as one road), 8 classes, 3 road bosses; rest weekly. Risk: weaker first impression. Benefit: 2 weeks closer to the leader's peak.

---

## 19. Risks & mitigations; kill / go

| Risk | Impact | Mitigation |
|---|---|---|
| Trend fades before Feb 12 (leader peaked 12-13 [L]) | Fewer searchers | Fast launch cut option (Jan 29); dino theme has its own demand; weekly updates |
| Moving-truck jitter / lag (leader's #1 complaint) | Bad reviews | M0 mover test with numbers; 4-player run servers; strict budgets; phone test weekly |
| Seen as "just a copy" | Low likes | Branching roads + theme + polish are front and center in thumbnails/description |
| Scope too big for 8 weeks | Late launch | M2 fallbacks (Glowcave, road bosses to updates); faster cut option |
| AI meshes look mismatched | Cheap look | One palette/poly rule, owner approves hero assets, CC0 kits as base |
| Under-16 gate blocks main audience | Slow start | Expedited Review 50K R$ (refundable) or HEP plan (§13.5) |
| Pay-to-win backlash | Like % drop | §11.3 line; classes Fossils-only; cosmetics as big-ticket |
| Server Authority bugs (new tech) | Desync | Mover C fallback ready; mobile clients lag updates by days [tech notes] |
| ProfileStore teleport handoff | Lost saves | M0 test; pendingRunReward field; never save over failed load |
| Backdoored free models | Game taken over | Meshes only from free models; scan before publish |
| Codes leak / exploit | Inflation | Server-side code table, one claim per account, expiry |
| Too-long runs again | Session drop | 40-min target enforced in M2 bot test; checkpoints |

**Kill / go metrics** (judge on launch cohort after 14 days, with ≥ 2,000 new players):

| Signal | Stop | Fix (2 more weeks) | Go | Scale |
|---|---|---|---|---|
| D1 | < 15% | 15–20% | ≥ 20% | ≥ 25% → ads + creators |
| D7 | < 3% | 3–6% | ≥ 6% | ≥ 8% |
| Avg session | < 9 min | 9–13 | ≥ 13 | ≥ 18 |
| First-play bounce < 60 s | > 25% | 15–25% | ≤ 15% | ≤ 10% |
| Like % | < 80% | 80–88% | ≥ 88% | ≥ 92% |
| CCU after week 4 | < 50 | 50–300 | ≥ 300 | ≥ 2,000 |
- "Stop" = stop new content; either rework the first 10 minutes once (2 weeks) or move to the next pick (1-vs-all horror, from Which hit to follow).

---

## 20. Open questions for the owner

1. **Title:** Escape Dino Valley — OK, or one of: Dino Road Trip · Road to Rex Peak · 40 Miles of Dinos · Rift Valley Run?
2. **Expedited Review:** pay 50,000 R$ (refundable after 90 days) at launch to reach under-16 players? (Recommended: yes, if you can.)
3. **Launch date:** Fri Feb 12 (full) or Fri Jan 29 (smaller cut)?
4. **Private servers:** on at 99 R$/month (recommended) or off like the leader?
5. **Budget for creators/ads** after D1 ≥ 25%: how much (suggest 10–20K R$ first test)?
6. **Paid tools:** OK to buy Meshy (paid plan for private license) if Roblox mesh gen isn't good enough for bosses?

---

## Appendix A — All tunable numbers (config)

| Config file | Key | Value | Tag |
|---|---|---|---|
| Route | studsPerMile | 2,000 | [guess] |
| Route | totalMiles | 40 | [guess] |
| Route | ringRadius | 4,000 studs | tech notes |
| Route | chunkLength / ahead / behind | 500 / 4 / 2 | tech notes adj |
| Route | townMiles | 8, 16, 24, 32 | [guess] |
| Route | forks | after towns 1, 2, 3 (2 branches each) | [guess] |
| Route | randomRoadBossChance seg2/3/4/5 | 0.5 / 0.5 / 0.5 / 1.0 | [guess] |
| Route | townSafeRadius / townSpeedCap | 300 studs / 15 MPH | [guess] / [L ~6] |
| Route | leftBehindDistance / time / penalty | 600 studs / 30 s / −10 HP | [guess] |
| DayNight | day / dusk / night / dawn | 9 / 1 / 5 / 1 min | [guess] |
| DayNight | nightSpawnMult / nightSpeedMult | 1.6 / 1.15 | [guess] |
| Vehicle | hp / armorPlatesMult | 1,000 / 1.5 | [guess] |
| Vehicle | topSpeedMPH / mphPerStudPerSec | 60 / 1/1.6 | [L] / [guess] |
| Vehicle | accel0to60 / brake60to0 / reverseMax | 8 s / 3 s / 15 MPH | [guess] |
| Vehicle | laneHalfWidth / steerRate | 16 / 20 studs/s | [guess] |
| Vehicle | cargoSlots / trailerCargo | 12 / 6 | [guess] |
| Vehicle | knockOffChance no rails / rails | 1.0 / 0.25 | [guess] |
| Vehicle | limpSpeed | 15 MPH | [guess] |
| Vehicle | repairScrap / repairHP / kitHP / mechanic$ / fieldRepairRegen | 15 / 500 / 250 / 100 / 5 HP/s | [guess] |
| Fuel | tankBase / tankUpgrade | 100 / +25 each (×2) | [guess] |
| Fuel | startFuel | 33 | [L] |
| Fuel | burnPerMile by segment | 10, 11, 12, 13, 14 | [guess] |
| Fuel | gasCan / amberChunk / bigAmber / jug / siphon / grinder | 33 / 10 / 25 / 5 / 15–25 / 3 | [L] / [L adj] / [guess] |
| Fuel | pumpPrice by town | 1.00 / 1.25 / 1.50 / 1.75 | [L adj] |
| Fuel | lowWarn / beep | 25% / 10% | [guess] |
| Fuel | truckerMult / racerMult | 0.7 / 1.2 | [L] |
| Upgrades | 17 costs | 20, 20, 25, 35, 35, 40, 40, 45, 45, 50, 55, 60, 60, 70, 80, 90, 160 (=930) | [L adj] |
| Upgrades | turbo / nitro | +8 / +6 MPH | [L] |
| Turrets | dmg / rate / belt / overheat / cool | 12 / 12/s / 200 / 6 s / 2 s | [guess] |
| Turrets | autoTurret dmg / rate / range | 10 / 6/s / 120 | [guess] |
| Player | hp / regenCap / regenDelay | 100 / 50 / 10 s | [guess] |
| Player | walk / sprint / carry | 16 / 24 / 11 | [guess] |
| Player | stamina / drain / regen / delay | 100 / 12/s / 20/s / 1.5 s | [guess] |
| Player | backpack / explorer / pass | 5 / +5 / +5 | [L] |
| Player | armorCap | 50% | [guess] |
| Revive | downedTime / repeatPenalty / min | 30 / −5 / 15 s | [L] / [guess] |
| Revive | holdTime / medic / reviveHP | 4 / 2 s / 30 | [guess] / [L 2×] |
| Revive | freeSelfPerRun | 1 | [L] |
| Revive | crewDownWindow / allDownGrace | 15 / 3 s | [guess] |
| Combat | headshot / trackerHeadshot / weakSpot | 2 / 2.5 / 3 | [guess] / [L +25%] |
| Combat | aimCone / friction / magnetism | 6° / 0.4 / 0.3 | tech notes / [guess] |
| Weapons | all weapon rows | §6.2 | [guess] |
| Ammo | prices pistol/shells/rifle/sniper/explosive/flares/belt | 15/20/30/25/40/20/25 | [guess] |
| Ammo | carry max pistol/shells/rifle/sniper/explosive | 120/48/180/30/18 | [guess] |
| Director | baseBudget per 10 s | 4 | [guess] |
| Director | playerMult 1–4 | 1.0/1.4/1.8/2.2 | [guess] |
| Director | dangerMult 1–3 | 0.9/1.0/1.2 | [guess] |
| Director | strandedPerMin / cap | +0.1 / 2.0 | [guess] |
| Director | caps normal/soft/hard | 40/60/80 | tech notes |
| Director | spawnRing / despawnBehind / unseen | 150–300 / 400 studs / 20 s | tech notes |
| Director | calm after boss / after town | 45 / 20 s | [guess] |
| Enemies | hpPerMile / dmgPerMile | +2.5% / +1.25% | [guess] |
| Enemies | bossPlayerHP | 1 + 0.6×(n−1) | [guess] |
| Enemies | all enemy rows | §7.3–7.9 | [guess] |
| Loot | rarity weights C/U/R/E/M | 60/25/11/3.5/0.5 | [guess] |
| Loot | items rows | §8.3 | [L] / [guess] |
| Economy | startCash | $50 | [L] |
| Economy | basecampScrap | 20 | [L] |
| Economy | scrapPile | 15–35 | [L] |
| Economy | bossScrap mini/road/stomper | 40/50/40 | [guess] |
| Economy | bossCashPerPlayer mini/road/stomper | 50/60/50 | [guess] |
| Economy | spikeRamScrap | 2 | [L] |
| Economy | traderSell / traderStart | 1.5 / $100 | [L] |
| Economy | proPackCash | $300 | [L adj] |
| Rewards | perMile / perTown / mini / road / final | 1 / 10 / 10 / 15 / 50 | [guess] |
| Rewards | win airlift / riftSealed / kingsRider | 75 / 100 / 100 | [guess] |
| Rewards | firstRunBonus / nightSurvived / vipMult | 50 / 5 / 1.1 | [guess] / [L] |
| Rewards | checkpointWinMult | 0.5 | [guess] |
| Rewards | survivorFirstRescue | 50 | [L] |
| Levels | xp per mile / kill / boss | 10 / 1 / 25 | [guess] |
| Levels | xpToNext(n) / perLevelFossils | 400 + 100n / 10 | [guess] |
| Classes | costs | §9.2 | [L] |
| Streak | days 1–7 | 25, 25, GetUp, 50, 2 GasCans, 50, 100 + crate | [L adj] |
| Jobs | daily/weekly rows | §9.9 | [L] |
| Journal | tiers | 5 / 10 / 25 | [guess] |
| Supplies | rows | §9.4 | [L] |
| Products | prices | §11 (ids only in config) | [L] / [guess] |
| Crates | odds Field / Rift | 60/30/9/1 · 40/38/18/4 | [guess] |
| Crates | pity Field / Rift | 50 / 25 | [guess] |
| Codes | expiryDays / likeGoals | 14 / 1K, 2.5K, 5K, 10K, 25K, 50K, 100K | [L adj] |
| Vote | timer / maxPause | 20 / 90 s | [guess] |
| Lobby | padCount / countdown / fullCountdown / newPlayerCountdown | 6 / 20 / 5 / 15 s | [guess] |
| Lobby | maxPlayers / runMaxPlayers | 50 / 4 | [L] / [guess] |
| Perf | budgets | §16.12 | tech notes / [guess] |

## Appendix B — Sources

All evidence is in `research_notes/Road trip game spec/` (read 2026-12-19):
- `road_to_area51_teardown.md` — leader loop, truck, 17 upgrades, fuel, towns, bosses, classes, endings, revives, shop, badges, updates, player complaints. Source of every **[L]** tag.
- `genre_followers_and_theme.md` — follower results, why branching routes, theme scoring (dino 20/20), runner-up themes.
- `technical_build.md` — guided vehicle, Server Authority, ring road, chunking, streaming, NPC budget, Blink, hit validation, lobby/run teleport, ProfileStore, testing tools, Rojo layout.
- `money_retention_launch.md` — genre price lists, revenue math, retention benchmarks, algorithm signals, live-ops cadence, 16+ gate, ads rule, calendar, shop v1.
- `art_audio_ux_content.md` — low-poly style, asset sources and safety, Roblox AI tools, audio, R15, phone HUD rules, first 60 s, thumbnails, content volume, lighting.
- `app/agents/playbook.md`, `app/agents/_protocol.md` — agent rules (never publish/spend; config in one module; first 60 s; fair money).
- `reports/Which hit to follow.md` — why Road to Area 51 is the target; kill/go context.
