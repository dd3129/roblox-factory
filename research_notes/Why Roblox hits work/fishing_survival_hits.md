# Why fishing and co-op survival Roblox hits worked

Researched 2026-12-18. Mechanics and business only.

**Read this first**
- [TP] means a third-party tracker number (RoWatcher, Bloxodes, Rotrends), not Roblox data. Trackers often disagree, sometimes by 5-10x on peaks.
- [OFFICIAL] means Roblox itself said it (newsroom, shareholder letter).
- Bloxodes monthly tables only start in Nov 2025. Its "peak" column looks spiky (e.g. Fisch avg 91K vs peak 669K). Trust its averages more than its peaks.
- Already-known Dec 2026 snapshot: `../Roblox idea scout Dec 2026/top_games.md` and `crowding.md`.

## Sources (short keys)
- [DF-Fisch] DevForum Creator Spotlight, WoozyNate / Fisch, 2024-11-22: https://devforum.roblox.com/t/creator-spotlight-woozynate-makes-a-splash-with-fisch/3269481
- [DF-99N] DevForum Creator Spotlight, 99 Nights, 2025-10-31: https://devforum.roblox.com/t/creator-spotlight-the-story-behind-99-nights-in-the-forest/4036940
- [RBX-Infra] Roblox newsroom, 2025-06-24: https://about.roblox.com/newsroom/2025/06/roblox-infrastructure-supporting-record-breaking-games
- [RBX-Q2-25] Roblox Q2 2025 shareholder letter (Jul 2025): https://s27.q4cdn.com/984876518/files/doc_financials/2025/q2/Q2-25-SH-Letter.pdf
- [RBX-Q3-25] Roblox Q3 2025 shareholder letter (Oct 2025): https://s27.q4cdn.com/984876518/files/doc_financials/2025/q3/Q3-2025-Shareholder-Letter.pdf
- [RBX-Q4-25] Roblox Q4 2025 shareholder letter (Feb 2026): https://s27.q4cdn.com/984876518/files/doc_financials/2025/q4/Q4-2025-Shareholder-Letter.pdf
- [PCG-99N] PC Gamer, 2026-05-07: https://www.pcgamer.com/games/survival-crafting/with-a-peak-player-count-of-14-2-million-99-nights-in-the-forest-has-an-audience-other-multiplayer-games-would-kill-for-to-find-these-behemoth-playerbases-you-need-to-be-on-a-platform-like-roblox/
- [GG-FishIt] games.gg (Chinese), 2025-12-11: https://games.gg/news/fish-it-意外登顶-roblox-榜首/
- [GG-Oct25] games.gg Oct 2025 top games: https://games.gg/news/roblox-top-games-october-2025/
- [MPG-DR] Max Power Gaming, Dead Rails, 2025-03-10: https://www.maxpowergaming.co/post/how-dead-rails-became-hottest-roblox-game
- [GA-DR] GameAnalytics, Dead Rails + Hit Makers (page updated 2026-09-03): https://gameanalytics.com/blog/dead-rails-and-the-hit-makers-formula
- [RW-Horror] RoWatcher horror article (undated, ~Apr 2026): https://rowatcher.com/news/the-golden-age-of-roblox-horror-how-three-games-are-redefining-survival-on-the-platform
- [RW-Fors] RoWatcher Forsaken Floral update (undated, ~Mar 2026): https://rowatcher.com/news/forsaken-s-floral-update-drives-the-survival-horror-hit-past-86k-players
- [RB-Fisch] RosenBerry Rooms, Fisch comeback (updated 2025-09-23; low-quality source): https://rosenberryrooms.com/roblox-fisch-fishing-comeback/
- Bloxodes game pages, fetched 2026-12-18 [TP]: [BX-FishIt](https://bloxodes.com/stats/games/fish-it-6701277882), [BX-Fisch](https://bloxodes.com/stats/games/fisch-5750914919), [BX-99N](https://bloxodes.com/stats/games/99-nights-in-the-forest-7326934954), [BX-Fors](https://bloxodes.com/stats/games/forsaken-6331902150), [BX-DR](https://bloxodes.com/stats/games/dead-rails-7018190066), [BX-Bake](https://bloxodes.com/stats/games/build-a-bakery-9469309118)
- RoWatcher game pages, fetched 2026-12-18 [TP]: [RW-FishIt](https://rowatcher.com/games/6701277882), [RW-Fisch](https://rowatcher.com/games/5750914919/fisch-fischmas/dying), [RW-99N](https://rowatcher.com/games/7326934954), [RW-Fors-page](https://rowatcher.com/games/6331902150), [RW-DR](https://rowatcher.com/games/7018190066/dead-rails/dying)

## Quick table (all CCU = players online at once)

| Game | Studio / team | Launch | Peak CCU (date) | Now (Dec 2026) | Trend |
|---|---|---|---|---|---|
| Fisch | WoozyNate, solo at launch [DF-Fisch]; Do Big Studios ran it Nov 2024-Aug 2025 [RB-Fisch] | 2024-10-05 [RB-Fisch] | ~470K (by 2024-11-22) [DF-Fisch]; 750K on 2026-12-12 [RW-Fisch][TP] | 96.2K live, 91.1K 30-day avg [BX-Fisch][TP] | Fell, then came back. Growing now |
| Fish It! | Fish Atelier (founder "Wildes") [RW-FishIt][TP]; team size not found | 2024-10-21 [BX-FishIt] | ~2.7M (undated) [GG-FishIt][RW-FishIt][TP] | 86.9K live, 75K 30-day avg [BX-FishIt][TP] | Down ~93% from 1M avg (Dec 2025) |
| 99 Nights in the Forest | Grandma's Favourite Games; 3 co-creators + 1 artist + 1 animator [DF-99N] | Jun 2025 (built from Mar 2025) [DF-99N] | 14.2M [PCG-99N] (date not given; RoWatcher says 11.2M Sep 2025 [TP]) | 131K live, 174K 30-day avg [BX-99N][TP] | Down ~76% from Dec 2025 avg (717K) |
| Dead Rails | RCM Games, lead RiccoMiller [MPG-DR]; team size not found | Created 2025-01-01 [BX-DR][TP] | 1M in Mar 2025 [RBX-Infra][OFFICIAL] | 21.8K live, 20K Nov avg [BX-DR][TP] | Down ~98% from peak; flat for a year |
| Forsaken | Forsaken Dev Team; owners Hytoko + Basil since 2025-05-27 [RW-Horror] | Created 2024-07-28 [BX-Fors]; launched ~2024-12-25 [RW-Horror] | Conflicting: 138K [RW-Fors], 561K Jul 2026 [BX-Fors], 1.1M Jul 2025 [RW-Fors-page] — all [TP] | 31.3K live, 44.1K 30-day avg [BX-Fors][TP] | Slow fade (104K avg Dec 2025) |
| DIG | WoozyNate (Fisch creator) [Beebom](https://beebom.com/roblox-dig-gameplay-guide) | 2025-06-28 [Beebom] | Not found | Not found | Not found |
| Build a Bakery | "Baking Community" [Rotrends](https://www.rotrends.com/game/9469309118/Build-a-Bakery)[TP] | 2025-12-30 [Rotrends] | 70K (undated) [Rotrends][TP] | 39.7K live [BX-Bake][TP] | Steady, small |
| Dandy's World (similar) | Qwelver + BlushCrunch Studio [RW-Horror] | Jun 2024 [RW-Horror] | 866,577 [RW-Horror][TP] | 119K (2026-12-16, top_games.md) [TP] | Up in Dec 2026 |

---

## 1. Fisch (fishing)

- **Core loop:** Cast, win a timing minigame (Stardew-style catch bar), sell or log fish, buy better rods, unlock islands. [DF-Fisch]
- **Retention hooks:**
  - Bestiary (fish log) and many fish. [DF-Fisch]
  - ~25 mutations per fish; fish weight is random. Rare + big = chase. [DF-Fisch]
  - Rods each have a special ability; "no single best rod". [DF-Fisch]
  - Seasonal fish only during events (e.g. FischFright Halloween 2024). [DF-Fisch]
  - NPC quests, hidden areas (7 islands + 2 hidden at launch). [DF-Fisch]
  - Later: Personal Aquarium (passive income, level 25), Rod Mastery quests for 24 rods. [RB-Fisch]
- **Social/viral:** Showing off rare/mutated catches; trailer + X/YouTube posts; FischFright got it onto Roblox front page. [DF-Fisch]
- **Monetization:** Gamepasses (6 in 2024 per [Sportskeeda](https://sportskeeda.com/roblox-news/roblox-fisch-all-official-links-gamepasses); 10 in Nov 2025, Supporter 169 Robux, per [Pocket Tactics](https://www.pockettactics.com/fisch-shop)). Fischmas 2024 bundle 799 Robux drew complaints ("pay-to-fast"). Revenue: ~$358K/month estimate [RW-Fisch search snippet][TP, modeled, low confidence].
- **Update cadence:** Big seasonal events (FischFright, Fischmas 1-3). Fischmas 2026 ran 2026-12-12 to 2027-01-09 ([Beebom](https://beebom.com/fisch-fischmas-2026-update-countdown/)). Creator advice: "quality over quantity". [DF-Fisch]
- **Growth story:**
  - Solo dev, 4 months to build; launched Oct 2024; ~470K CCU within ~6 weeks. [DF-Fisch]
  - Sold to Do Big Studios 2024-11-02. [RB-Fisch]
- **Decline + comeback:**
  - Under Do Big: more pay-to-win items, cosmetics, lower quality; CCU fell "to about 10K" (claim, low-quality source). [RB-Fisch]
  - WoozyNate got it back 2025-08-21; said pay-to-win "gone". [RB-Fisch]
  - Avg CCU: 29.9K (Apr 2026) → 91.1K (last 30 days, Dec 2026). [BX-Fisch][TP]
  - Fischmas 2026 peak 750K on 2026-12-12. [RW-Fisch][TP]
- **Lesson:** Fishing players punish greedy monetization; the original creator's return + gameplay updates revived it.

## 2. Fish It! (fishing)

- **Core loop:** Fish (near-automatic), sell, upgrade rod/bait, unlock islands. [GG-FishIt]
- **Retention hooks:**
  - Rarity shown as simple "1 in X" odds (easier for kids than Fisch's weight system). [GG-FishIt]
  - AFK auto-fishing mode (unlocked later) → ~30-minute sessions. [GG-FishIt]
  - Gear equips itself; little punishment for mistakes. [GG-FishIt]
  - Weekly Sunday updates. [RW-FishIt][TP]
- **Social/viral:** Big in Indonesia (Roblox CEO said so on the Q3 2025 earnings call, per [search snippet of transcript](https://www.benzinga.com/markets/earnings/25/10/48531317/roblox-q3-2025-earnings-call-transcript); page blocked, not read directly). Roblox's own letter says regional pricing (Jun 2025) drove payer growth in Indonesia [RBX-Q3-25][OFFICIAL] — link to Fish It is my inference.
- **Monetization:** Luck items for Robux, e.g. Gold Bobber 445 Robux (+25% luck) ([Gamezebo](https://www.gamezebo.com/walkthroughs/fish-it-bobbers/)), Hyper Bait 999 Robux (+40% luck) ([Duniagames](https://duniagames.co.id/amp/discover/article/bait-fish-it-roblox/en)). Resale listing says 8 gamepasses ([PlayerAuctions](https://www.playerauctions.com/roblox-items/291915917i!fish-it--all-8-gamepass-2315r/)). Revenue: ~$2.97M/month estimate [RW-FishIt][TP, modeled].
- **Growth story:**
  - Created 2024-10-21; a few thousand CCU until summer 2025. [BX-FishIt][GG-FishIt]
  - Avg CCU: ~50K Aug 2025 → 186K Sep → 389K Oct → 839K Nov → 1M+ early Dec 2025. [GG-FishIt][TP]
  - Passed Grow a Garden and Brookhaven in Oct 2025 engagement ranks. [GG-Oct25]
  - Peak ~2.7M (date not given). [GG-FishIt][TP]
- **Decline:**
  - Avg CCU 1M (Dec 2025) → 505K (Feb 2026) → 164K (Apr) → 66K (Nov 2026). [BX-FishIt][TP]
  - Bot/AFK doubts: a creator video (Holygrail75) flagged flat CCU curve, multi-account AFK, black-market trading. games.gg says weekend peaks show real players. [GG-FishIt]
  - Cause of decline: **no source found.** My guess: AFK-heavy players leave fast once novelty and seasonal push end; Fisch's comeback pulled the deeper players back.
- **Lesson:** Simplest, most forgiving version of a hot genre won the mass/younger/emerging-market audience. Fast to rise, fast to fall.

## 3. 99 Nights in the Forest (co-op survival horror)

- **Core loop:** Up to 4 friends gather, hunt, build, keep the campfire alive, rescue 4 lost kids, survive 99 nights vs "The Deer". [RW-Horror][DF-99N]
- **Retention hooks:**
  - Survive-N-days goal (inspired by Dead Rails). [DF-99N]
  - Classes (7 by ~Apr 2026), diamonds from a repeatable Cultist Stronghold dungeon. [RW-Horror][DF-99N]
  - Events: 3-part Halloween 2025 update (candy, classes, limited items). [DF-99N]
  - New biomes: Fishing update 2025-08-15 ([Sportskeeda](https://www.sportskeeda.com/roblox-news/99-nights-forest-fishing-update-guide)), Volcano 2025-09-20 ([TechBriefly](https://techbriefly.com/2025/09/22/99-nights-in-the-forest-releases-first-promo-code/)), Jungle 2026-03-01 ([Game8](https://game8.co/games/Roblox/archives/580024)).
- **Social/viral:**
  - Co-op with friends is the core appeal, per devs. [DF-99N]
  - Scary-but-kid-safe mascot (a deer on two legs). [DF-99N]
  - Horror = most-streamed and clipped Roblox genre. [RW-Horror]
  - Weekly 45-min "Update Party" live session before each update: devs play with fans, hand out items. [DF-99N]
- **Monetization:** "Stocks" system (Jul 2025) rotates class availability; Robux to reroll → petitions and backlash. [RW-Horror] Gamepass list/prices: not found. Revenue: ~$1.27M/month estimate [RW-99N][TP, modeled, conflicts with other trackers].
- **Update cadence:** Weekly. [DF-99N] Weekly updates paused in spring 2026 for a maintenance phase ([TechWiser](https://techwiser.com/countdowns/99-nights-in-the-forest/)).
- **Growth story:**
  - ~3 months to build (vs 6 for their earlier games). [DF-99N]
  - Viral in Jul 2025. [RBX-Q2-25][OFFICIAL]
  - Peak 14.2M CCU [PCG-99N]; Roblox says its peak beat the whole platform's peak of the year before. [RBX-Q3-25][OFFICIAL]
  - Still among top games by DAU/hours in Q4 2025. [RBX-Q4-25][OFFICIAL]
  - 20th Century Studios film rights reported ([AV Club](https://www.avclub.com/roblox-99-nights-in-the-forest-movie)).
- **Decline:** Avg CCU 717K (Dec 2025) → 315K (Jul 2026) → 160K (Nov 2026). [BX-99N][TP] Likely causes (inferred): update pause, Stocks backlash, natural fade of a mega-hit. Still #8 on Roblox (Dec 16, top_games.md).
- **Lesson:** Small team, tight 3-month build, friend co-op + light scare + weekly live updates.

## 4. Dead Rails (co-op survival)

- **Core loop:** Ride a train 80 km through a zombie Wild West (1899); scavenge fuel and loot at stops; fight; reach the end. Roguelike: random events each run. [MPG-DR][Gameranx](https://gameranx.com/updates/id/533597/article/roblox-dead-rails-hits-million-mark-with-players)
- **Retention hooks:** Classes unlocked with Bonds (earned or bought); co-op roles (driver, defenders, scavengers, builders); 18-min avg session (early 2025). [MPG-DR]
- **Social/viral:**
  - Roblox's own TikTok/IG/X posted it; big YouTubers (Flamingo 2M+ views, KreekCraft, Thinknoodles). [GA-DR]
  - Familiar mechanics + new setting (Wild West + zombies). [GA-DR]
- **Monetization:** Revive 45 Robux; class unlocks via Bonds (buyable); weapon promo boards at spawn; no cosmetics yet (Mar 2025). [MPG-DR] Top 10 on Roblox by Robux spend in Jun 2025. [RBX-Q2-25][OFFICIAL]
- **Update cadence:** "Regular" new classes, enemies, events; no fixed schedule found. [MPG-DR]
- **Growth story:**
  - Created 2025-01-01. [BX-DR][TP]
  - 1M CCU in Mar 2025; used all CPU capacity Roblox had. [RBX-Infra][OFFICIAL]
  - RCM Games has ~70 games; this one far outdoes the rest. [RW-DR search snippet][TP]
- **Decline:** Avg ~25-30K Dec 2025-Jan 2026; ~20K Nov 2026. [BX-DR][TP] Cause: **no source found.** Guess: a run has a fixed end, so content gets "beaten"; 99 Nights copied the format with deeper base-building.
- **Lesson:** A short, clear goal ("reach the end") + friends + Roblox's own social push = fast spike. Needs long-term goals to keep players.

## 5. Forsaken (asymmetric horror, 8 vs 1)

- **Core loop:** 8 survivors fix generators and stun the killer, then escape; 1 player is the killer. [RW-Horror]
- **Retention hooks:** Unlock many survivors/killers with Player Points (a grind); prestige skins; lore documents; quest-only characters (Jane Doe, Mar 2026). [RW-Fors][RW-Horror]
- **Social/viral:** Killer characters drive fan art and memes; KreekCraft covered the owner drama. [RW-Horror] Won Best Survival Experience, Roblox Innovation Awards 2025. [RW-Fors]
- **Monetization:** Prestige skins; characters mainly via Player Points; prices not found. Revenue ~$544K/month estimate [RW-Fors-page][TP, 59% confidence].
- **Update cadence:** Frequent version updates (v4.0.0 on 2026-03-18), new killers/survivors, timed events, new modes (2-killer mode planned). [RW-Fors]
- **Growth:** Launched ~2024-12-25; ownership dispute, then owners Hytoko + Basil from 2025-05-27. [RW-Horror] Peak numbers conflict (138K to 1.1M) [TP].
- **Decline:** Avg 104K (Dec 2025) → 44K (Dec 2026, 30-day). [BX-Fors][TP] Cause not found.

## 6. Digging games

- **DIG (WoozyNate, 2025-06-28):** Open-world dig for loot, quests, bosses, levels. Mutations + item sizes; weather events (2x luck, Meteor Shower, Blood Moon) give limited items. "Shovel Club" gamepass. [Beebom](https://beebom.com/roblox-dig-gameplay-guide) **Peak/current CCU not found** (RoWatcher's DIG page shows a 286 peak, likely a different listing).
- **Dig to Escape (Breakout Funs, Nov 2025):** peak 81-85K, Dec 2025 [TP] ([Rotrends](https://www.rotrends.com/game/9145063979/Dig-to-Escape)).
- **Dig to Earth's CORE! (Slime Mine Studios, 2025-03-31):** peak 60.1K [Rotrends][TP]; ~70 CCU now [RW](https://rowatcher.com/games/7468338447)[TP].
- **Dig the Backyard (Feb 2025):** peak 36.1K [Rotrends](https://www.rotrends.com/game/7261493599/Dig-the-Backyard)[TP].
- **Pattern:** Digging = Fisch formula with a shovel (rarity + mutations + events). None got near fishing-game scale. Most faded to near zero within a year.

## 7. Build a Bakery (cooking/shop tycoon)

- **Core loop:** Bake treats at stations (mixer, oven), put them in a display case, customers buy, spend cash on machines, recipes, helpers, decor. [All Things How](https://allthings.how/build-a-bakery-upgrades-and-customization-roblox-guide/)
- **Retention hooks:** Recipe discovery (first bake gives a one-time reward); hire helpers; build mode for decorating. [All Things How](https://allthings.how/build-a-bakery-how-to-get-new-machines-and-furniture-and-hire-workers/)
- **Social:** Decorating your shop = show-off; no trading found.
- **Monetization:** 0 gamepasses, 26 developer products (one-time buys); #73 top earning (no $ figure). [Rotrends][TP]
- **Update cadence:** Last update 2026-10-31 [Rotrends][TP]; schedule not found.
- **Growth:** Released 2025-12-30; peak 70K (undated); 98% like rate on ~102K votes; 41.6M visits. [Rotrends][TP] 39.7K live on 2026-12-18. [BX-Bake][TP]
- **Studio/team:** "Baking Community" group; team size not found.

## 8. Similar hit: Dandy's World (co-op horror)
- Core loop: up to 8 players fix machines with timing checks while avoiding monsters, going down floors. [RW-Horror]
- Hooks: Research system, trinkets, new characters ("Toons"), seasonal events. [RW-Horror]
- Peak 866,577 [RW-Horror][TP]; 119K on 2026-12-16 (#9) [top_games.md][TP].

---

## Patterns across these games

| Pattern | Seen in |
|---|---|
| Tiny team, fast build (solo / 3-5 people, 3-4 months) | Fisch, 99 Nights |
| Rarity chase: "1 in X", mutations, sizes, event-only catches | Fisch, Fish It, DIG |
| Collection log (bestiary, recipes, characters) | Fisch, Build a Bakery, Forsaken |
| Co-op with friends + light horror + clear goal (N nights / N km) | 99 Nights, Dead Rails, Dandy's World |
| Weekly updates + seasonal events cause spikes | Fish It, 99 Nights, Fisch, Forsaken |
| Roblox's own channels / discovery push early | Dead Rails [GA-DR], Fish It (CEO comment) |
| Greedy monetization → backlash and drop | Fisch (Do Big era), 99 Nights (Stocks) |
| Simpler/AFK version of a hit can out-grow the original, but fades fast | Fish It vs Fisch |

## Could not find
- Official Roblox CCU charts (JS-only page). All per-game CCU is [TP], except Dead Rails 1M (Mar 2025) and 99 Nights' "beat last year's platform peak".
- Real revenue for any of these games. Only modeled tracker estimates.
- Exact dates of 99 Nights' 14.2M peak and Fish It's 2.7M peak.
- Fish It team size; why Fish It dropped 93%.
- Why Dead Rails and Forsaken declined (no source; guesses marked).
- DIG peak or current CCU.
- Forsaken's true peak (sources range 138K to 1.1M).
- Build a Bakery team, update cadence, peak date.
- Full gamepass lists and prices for Fish It, 99 Nights, Dead Rails, Forsaken (store pages are JS-only).
- Deconstructor of Fun / GameRefinery coverage of any of these games (searched; none found).
- RoMonitor and Rolimons pages (not fetched). Roblox Wiki (fandom) blocked (HTTP 402).
- Q3 2025 earnings call transcript (Benzinga 403); Fish It/Indonesia quote is from a search snippet only.
