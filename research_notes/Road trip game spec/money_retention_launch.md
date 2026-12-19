# Road trip game: money, retention, launch plan (Dec 2026 / Jan 2027)

Researched 2026-12-19. Model game: **Road to Area 51** (RtA51).
Builds on earlier notes. Facts there are cited, not re-researched:
- `../Roblox game factory plan/monetization.md` (fees, DevEx, Creator Rewards, ads, pricing tools)
- `../Roblox game factory plan/discovery.md` (RFY algorithm, thumbnails, socials)
- `../Which hit to follow/launch_success.md` (HEP gate, Expedited Review, ads results, odds)

Tags: **[R]** Roblox official. **[API]** pulled by me from public Roblox APIs on 2026-12-19. **[3P]** tracker/news/guide. **[Dev]** one developer's story. **[inferred]** my guess.

---

## 0. Bottom line

- RtA51 is **one month old** (created 2026-11-15) and already ~111K CCU, earning rank #35. [API] [3P rotrends 2026-12-19]
- It sells mostly **dev products**, not passes: 95 products vs 3 passes. Big money items are **vehicle skins at 999–3,499 R$** and **gift versions of everything**. [API]
- Followers already exist: **Cross Country** (2026-11-20, ~21K CCU) and **Hideout** (2026-11-04, ~25K CCU). The window is open but filling. [API]
- Genre update rhythm: **Saturday, 10 AM PT**, weekly early, then every 2 weeks. 99 Nights did this for 16 months. [3P Bloxodes]
- New-game gate: 16+ only until **100 Highly Engaged Players (HEP) in 60 days**, or pay **50K R$ refundable Expedited Review**. [R 2026-10-12, 2026-09-11]
- Recommended launch: **Fri 2027-01-15** (US long weekend). Valentine event **Sat 2027-02-06**. [inferred]

---

## 1. What the genre sells (live price lists, pulled 2026-12-19)

Source for all tables: `apis.roblox.com/game-passes/v1/universes/{id}/game-passes` and `apis.roblox.com/developer-products/v2/universes/{id}/developerproducts`. [API]
Note: the old `games.roblox.com/v1/games/{id}/game-passes` endpoint now returns an error (checked 2026-12-19). [API]

### Game snapshot (2026-12-19) [API]
| Game | Universe | Created | CCU | Visits | Like % | Group/creator |
|---|---|---|---|---|---|---|
| Road to Area 51 | 10776816185 | 2026-11-15 | 110,574 | 104.4M | 94.5% | group "Road to Area 51" (985,736 members) |
| 99 Nights in the Forest | 7326934954 | 2025-03-04 | 198,600 | 31.0B | 90.5% | Grandma's Favourite Games |
| Evade | 3647333358 | 2022-06-10 | 95,722 | 9.6B | — | Hexagon Dev Community |
| Dead Rails | 7018190066 | 2025-01-01 | 36,386 | 6.7B | 92.5% | RCM Games |
| Hideout | 10774617307 | 2026-11-04 | 25,214 | 21.3M | 88.1% | SleepyGiant Games |
| Cross Country | 10777975337 | 2026-11-20 | 20,999 | 23.9M | 82.7% | Albie's Arcade |
| a dusty trip | 5650396773 | 2024-02-16 | 10,993 | 2.7B | 90.0% | Jandel's Road Trip |
| DOORS | 2440500124 | 2021-03-14 | 9,775 | 8.1B | — | LSPLASH |

### Road to Area 51 (the one we follow)
Passes (on sale): VIP 399 · Pro Pack 199 · Big Backpack 79. Off sale: Limited Tank, Shotgun, 2x Health, 2x Money, Supply Pass. [API]
Dev products (95 on sale, all made 2026-11-22 → 2026-12-17): [API]
| Type | Prices (R$) | First added |
|---|---|---|
| Crew Revive (1 / x2 / x3 / x4) | 200 / 129 / 189 / 249 | 2026-11-22 |
| Stamps (meta currency for classes) | 49=60 · 99=150 · 199=325 · 399=700 · 899=1,800 · 1,999=4,500 | 2026-11-22 |
| "Top-up" stamps (exact amount you lack, 25–500) | 25 → 292 | 2026-11-28 |
| Per-run weapons (Gold AK, Minigun, Railgun, Plasma Saber, Ray Gun) | 49–199 | 2026-12-01 → 12-12 |
| Crates, odds shown in game (Covert / Top Secret) | 39 / 99 / 299 (x1/x3/x10) | 2026-12-03 |
| Vehicle skins, "Limited" (missile tank) | 999 | 2026-12-07 |
| Vehicle skins (racer) | 1,999 | 2026-12-12 |
| Hovercraft vehicle + skins | 3,499 | 2026-12-12 |
| Christmas Wheel spins | 49 (1) / 199 (5) | 2026-12-17 |
| Daily Quests Re-Spin | 19 | 2026-12-17 |
| GIFT version of nearly every item | same price | 2026-11-25 on |

Read: they added a new paid thing almost every day for 4 weeks. Gifting was added in week 2. Expensive vehicle skins came in week 3. [inferred from Created dates]

### Other genre games (dev products / passes, on sale) [API]
| Game | Revives | Currency | Big ticket | Other |
|---|---|---|---|---|
| Dead Rails | Self 45, Team 200, Grave 67 | Bonds 65 (5) → 565 (200) | Christmas Bundle 275 / 499 | Starter Pack 149; Mastery XP boost 100 (3 runs); passes: guns 148–175, +5 storage 95 |
| 99 Nights | Self 70 → 120 again; Everyone 290 | Diamonds 99 (20) → 2,500 (700) | Skip to Level 3: 480 | Class reroll 99–400; Starter Kit 299; single-life guns 40/80; Decorator Pass 199 |
| Cross Country | Revive 11, All 41 | Cash 29 → 299 | Hunter Bundle 699 ("only 1,000 made") | Classes as passes 119–299; class levels 4–239; care packages 8–24; Jeep skin 119; per-run loadout 3–6; 2x Cash 119 / 2x XP 149 |
| Hideout | 30 / 40 / 45 (rising), Crew 50 | Embers 10 → 1,000 | Aurora train paint 1,500; Complete Collection 1,500 (900–1,200 for owners); Patron pass 3,000 | Fuel Can 15; Daily Deal 15; crate keys 25/65/200; "Feast for everyone" 250–1,250; VIP 300 |
| a dusty trip | — | Bottle Caps 37 → 450 | Vehicles/guns as passes 450–699 | Skips 30 each (1–19); car/crate spins 30–300; "Claim all day rewards" 750 |
| DOORS | 40 (1) → 479 (25) | Knobs 49 → 1,799 | Admin Panel 499 | Knob boost 59–129; +1 save slot 50 |
| Evade | Revive 15 | Tokens/Points/Tickets 30 → 1,280 | Cosmetic sets 350–600 passes, auras up to 1,200 | Return Streak 50; seasonal sets go off sale (Valentine, Lunar NY, St Patrick's) |

### Patterns that repeat [inferred from the tables]
- **Revive** is in every run game. Price 11–290. Team revive costs ~3–5× self revive.
- **Soft currency packs** with 5–6 tiers, ~49 → ~899+.
- **Classes**: either bought with soft currency (RtA51, Dead Rails, 99 Nights reroll) or sold as passes (Cross Country 119–299).
- **Gift copies** of all items (RtA51, DOORS, Evade, Hideout). Cheap to add.
- **Server-wide gifts** ("Cocoa for Everyone" 250–1,250 in Hideout). Social flex.
- **Vehicle/cosmetic skins** are the top price tier (999–3,499) and are not pay-to-win.
- **Per-run power items** are cheap (14–199) and gone after the run.
- **Holiday items go off sale** after the event (Evade, DOORS "Halloween '26" pass). Scarcity.

### Roblox tools (from earlier notes, still current as found)
| Tool | Rule | Source |
|---|---|---|
| Rewarded video ads | Open to all ads-eligible games since 2026-02-18: 13+ ID-verified owner, public game, ≥2K monthly unique visitors | [R DevForum](https://devforum.roblox.com/t/rewarded-video-ads-are-now-available-to-all-ads-eligible-creators/4063278) |
| Rewarded video size | "up to 3%" of earnings early; goal +5–10% from all ad products | [R 2025-08](https://devforum.roblox.com/t/more-creators-can-now-use-rewarded-video-ads/3838678) |
| Rewarded video eCPM | $5–15 per 1K views (third party, not official) | [3P RoLearn](https://rolearn.dev/insights/rewarded-video-ads-new-revenue-stream) |
| Pre-roll ads test | started 2026-12-15 on a few mobile users | [3P Outlook Respawn](https://respawn.outlookindia.com/gaming/gaming-news/roblox-introduces-pre-roll-ads-with-70-creator-revenue-share) |
| Price Optimization | needs 60K+ transactions in 30 days; scripted prices only | [R docs](https://create.roblox.com/docs/production/monetization/price-optimization) |
| Regional pricing | passes, since 2025-04; VPN sees top price | [R newsroom](https://about.roblox.com/newsroom/2025/04/roblox-launches-regional-pricing-for-in-experience-items) |
| Managed Pricing | 2026: one opt-in for price tests + regional, incl. dev products | [R docs](https://create.roblox.com/docs/production/monetization/managed-pricing) |
| Experience subscriptions | monthly, local currency; no 2026 per-sub payout number found | [R docs](https://create.roblox.com/docs/get-started/monetization) |
| Roblox Plus in-game sign-up | 250 R$/month for 3 months per new subscriber via `PromptRobloxSubscriptionPurchase` | [R 2026-04](https://about.roblox.com/newsroom/2026/04/introducing-roblox-plus-subscription) |
| Paid random items (crates/wheels) | must show exact odds; block where `ArePaidRandomItemsRestricted` | [R docs](https://create.roblox.com/docs/production/monetization/paid-random-items) |
| Cross-game pass sales | ended 2026-05-29; Transfers API added | [3P PiunikaWeb 2026-05-05](https://piunikaweb.com/2026/05/05/roblox-disable-gamepasses-sales-players-furious/) |

- None of the 8 games uses a season / battle pass as of 2026-12-19. [API]
- None sells an experience subscription visible in these APIs (subs use another API; not checked). [gap]

### Pay-to-win backlash (what to avoid)
- Anime Defenders (2026): players called summon-currency grind pay-to-win; devs apologized. [3P, web search summary only; no page link kept, date unclear — verify]
- The Veil (2026-09): bundles with rare weapons removed before launch after backlash. [3P Roonby](https://roonby.com/2026/09/02/the-veil-is-saved-new-roblox-terraria-rpg-update-explained/)
- Egg Hunt 2026 ($30 paid access, launched 2026-07-29): only ~40% likes week 1. [3P GamesBeat](https://gamesbeat.com/robloxs-30-egg-hunt-is-testing-how-much-players-will-pay-for-premium-games/)
- Like % in our genre: RtA51 94.5%, Cross Country 82.7% (sells class levels + OP guns as cheap products). [API] Link to pricing is my guess. [inferred]
- Roblox's Aug 2026 algorithm update rewards **"purchases that feel worthwhile"**. [R](https://devforum.roblox.com/t/boost-your-discovery-by-building-games-people-want-to-play/4779042)
- Safe line [inferred]: sell **speed, comfort, looks, revives, gifts**. Don't sell the **only** best gun, or a way past the final boss.

---

## 2. Revenue math

### Fees and cash-out (from earlier notes)
| Item | Value | Date | Source |
|---|---|---|---|
| Creator share of in-game Robux sales | ~70% | current docs | [R](https://create.roblox.com/docs/production/monetization/economics) |
| DevEx rate | $0.0038 / earned Robux | since 2025-09-05 | [R](https://create.roblox.com/docs/production/monetization/developer-exchange) |
| DevEx US 18+ rate | $0.0054 (R15-only games, verified US adults) | since 2026-06-08 | [R](https://create.roblox.com/docs/production/monetization/18-plus-devex-rate) |
| DevEx minimum | 30,000 earned R$ (= $114) | current | [R](https://create.roblox.com/docs/production/monetization/developer-exchange) |
| Premium Payouts | **gone**; replaced by Creator Rewards 2025-07-24 | 2025 | [R](https://devforum.roblox.com/t/introducing-creator-rewards-earn-more-by-growing-the-community/3777628) |
| Creator Rewards | 5 R$ per Active Spender per day (10+ min, one of first 3 games launched) | 2025-07 | [R](https://create.roblox.com/docs/creator-rewards) |
| Platform bookings per DAU | $12.29 / quarter (~$0.13/day) | Q3 2026 | [3P GamesBeat](https://gamesbeat.com/roblox-grows-revenues-in-q3-by-16-but-stock-falls-in-after-hours-trading/) |

### Genre benchmarks found
- No public survival/co-op ARPDAU exists. [gap]
- Daily ARPPU (per payer), 2025: median $0.72; games with 25+ min sessions median $2.12. [3P GameAnalytics](https://www.gameanalytics.com/reports/2025-roblox-report)
- Payer share 3.8% (1M+ MAU games, Aug 2025–Jul 2026). [3P GameAnalytics 2026, via launch_success.md]
- RtA51 avg session 13.5 min (92nd percentile), earning rank #35. [3P rotrends 2026-12-19](https://www.rotrends.com/game/10776816185/Road-to-Area-51)
- 99 Nights est. ~$1.27M/month (tracker, confidence 0.6). [3P RoWatcher](https://rowatcher.com/games/7326934954)

### Our math [inferred]
Formula: `USD/month = DAU × ARPDAU(R$) × 30 × 0.70 × 0.0038`

| DAU | 2 R$ ARPDAU (weak) | 5 R$ (ok) | 10 R$ (strong, RtA51-style shop) |
|---|---|---|---|
| 500 | $80 | $200 | $400 |
| 2,000 | $320 | $800 | $1,600 |
| 10,000 | $1,600 | $4,000 | $8,000 |
| 50,000 | $8,000 | $20,000 | $40,000 |

- Plus Creator Rewards: ~10% of DAU as Active Spenders → 2,000 DAU ≈ 30K R$ ≈ $114/month. [inferred]
- Rewarded video: plan as +1–3% on top. [R estimate]
- Rule of thumb: avg CCU × ~20–40 ≈ DAU for 15–20 min session games. [inferred, not sourced]
- First $114 DevEx needs ~43K R$ of player spend. [inferred from rates]

---

## 3. Retention

### Benchmarks (games with 1M+ MAU, Aug 2025–Jul 2026)
| | p25 | Median | p99 |
|---|---|---|---|
| D1 | 8.4% | 10.3% | 22.2% |
| D7 | 1.0% | 1.6% | 9.1% |
| D30 | 0.3% | 0.5% | 4.7% |
| Session | 7.3 min | 9.8 min | 21.1 min |
Source: [3P GameAnalytics 2026 report](https://www.gameanalytics.com/reports/2026-roblox-report) (via launch_success.md). Not verified against the PDF this session.
- Ad-gate rule: D1 > 25–30% before paying for ads. [3P RoWatcher](https://rowatcher.com/news/roblox-ads-in-2026-the-break-even-math-small-devs-ignore) Definitions differ from GameAnalytics.

### What Roblox's 2026 algorithm rewards [R]
- Since June 2026: 28-day view, not 7-day. Signals: play-through, **first-play bounce** (<60 s and 61–180 s), **play days** D1 / D2–7 / D8–28, playtime, spend, co-play days (invites, private servers). [R newsroom 2026-06](https://about.roblox.com/newsroom/2026/06/optimizing-discovery-great-games-reach-millions-players-roblox); [R DevForum](https://devforum.roblox.com/t/recommended-for-you-algorithm-improvements-that-better-value-long-term-retention/4684575)
- Aug 2026 (2026-08-06 post, live ~08-20): more weight on games players return to + worthwhile purchases. [R](https://devforum.roblox.com/t/boost-your-discovery-by-building-games-people-want-to-play/4779042)
- Meaning for us [inferred]:
  - First 60 s: player is in the truck with friends, not in a menu.
  - First run must end with an unlock (class/stamps) so day 2 has a goal.
  - Party/invite flow counts as co-play. Make it one tap.

### Retention features seen in the genre (2026-12-19) [API + 3P]
| Feature | Who has it | Note |
|---|---|---|
| Classes bought with meta currency | RtA51 (Stamps), Dead Rails (Bonds), 99 Nights, Hideout (Embers), Cross Country | Main long-term goal |
| Class levels 1–10 | Cross Country | Sells levels too |
| Daily quests (+ paid re-spin 19 R$) | RtA51 (added 2026-12-17) | |
| Daily deal | Hideout (15 R$) | |
| Login streak (+ paid "Return Streak" 50 R$) | Evade | Streak save as product |
| Like-goal codes (5K → 60K likes, 50 Stamps each) | RtA51 | Code needs group join → group hit 985K |
| Mastery XP | Dead Rails | |
| Endless mode | Hideout (Dec 2026) | Replay after "win" |
| Multiple endings (rocket ending) | RtA51 | [3P Bloxodes](https://bloxodes.com/articles/road-to-area-51-rocket-ending) |
| Save slots | Cross Country, DOORS (paid) | Long runs need saving |
| Home base decorating | Hideout, 99 Nights | Cozy side-loop |
| Badges / achievements | all (not checked in detail) | [gap] |

- Roblox ships a free **Engagement Rewards** package: daily login, streaks, time played. [R docs](https://create.roblox.com/docs/resources/feature-packages/engagement-rewards)
- Daily rewards alone may not lift playtime (one dev A/B test). Tie them to play. [Dev](https://devforum.roblox.com/t/do-daily-rewards-actually-keep-players-retention/3556728)
- "+40% D7 from daily rewards" claim has no primary source. [3P RoLearn, unverified](https://rolearn.dev/guidance/player-engagement-retention)

---

## 4. Live-ops cadence

### 99 Nights in the Forest: 48 events, 2025-07-11 → 2026-10-17 [3P Bloxodes](https://bloxodes.com/events/99-nights-in-the-forest)
- Jul–Aug 2025: **weekly, Friday 8 AM PT** (launch growth phase).
- Sep 2025–Apr 2026: **weekly, Saturday 10 AM PT**.
- Jun–Oct 2026: **every 2 weeks, Saturday 10 AM PT**.
- Mix: new biome, new enemy/boss, new classes, crafting, holiday, "2x Diamonds weekend" (cheap filler).
- Holidays: Christmas weeks (Dec 2025, 1 Wed drop on Dec 24), **Valentine's Flowers Sat 2026-02-14**, Easter Part 1–2, Trick or Treat, Thanksgiving challenge.
- Xmas update 2026: Sat 2026-12-12, 1 PM ET. [3P StealthyGaming](https://stealthygaming.com/99-nights-in-the-forest-christmas-update/)

### Others
- Dead Rails: Halloween event 2025-10-18 → 11-03; Spectating update 2025-12-06 → 12-20; 2-week event windows. [3P AllThingsHow](https://allthings.how/dead-rails-halloween-event/)
- RtA51 update effect: Dec 13 update −34.7% avg players (24h before vs 48h after, falling off a peak); Dec 16 +3.2%. [3P Bloxodes](https://bloxodes.com/stats/games/road-to-area-51-10776816185)
- Hideout Dec 16 update: +12–14%. Cross Country Dec 15–16: −0.4% to −13.8%. [3P Bloxodes](https://bloxodes.com/stats/games/hideout-10774617307)
- Valentine 2026 across Roblox: most events started **Fri–Sat Feb 6–7**, ran 1–2 weeks. [3P ProGameGuides](https://progameguides.com/roblox/roblox-valentines-day-2026-events-full-updates-list/)
- Saturday is the Home-traffic peak; launch Friday 3–5 PM ET. [3P RoWatcher via discovery.md](https://rowatcher.com/news/how-to-launch-a-roblox-game-in-2026-the-pre-launch-playbook)

### What brings players back [inferred from above]
1. New route / biome (= new stretch of road for us).
2. New boss or enemy.
3. New classes.
4. Holiday re-skin + limited item that goes off sale.
5. 2x currency weekend (cheap, fills gaps).
6. Endless / hard mode after people beat the ending.

---

## 5. Launch and discovery (2026 rules)

### Gates [R, from launch_success.md]
| Gate | Rule | Date | Source |
|---|---|---|---|
| Publish | ID + 2FA; Plus/Premium or 1,000 R$ refundable fee per game | 2026-06-16 | [R](https://devforum.roblox.com/t/roblox-kids-and-select-global-launch-upcoming-updates-to-eligibility-ads-manager-and-expedited-review/4685717) |
| 16+ reach | 1-question publish ("Content May Vary") | 2026-10-12 | [R](https://devforum.roblox.com/t/a-simpler-path-to-publish-plus-invite-early-testers/4930524) |
| Under-16 reach (Kids & Select) | **100 HEP in last 60 days** (was 500 → 250 → 100) | 2026-10-12 | [R](https://devforum.roblox.com/t/a-simpler-path-to-publish-plus-invite-early-testers/4930524) |
| Keep under-16 reach | 25 HEP / 60 days | 2026-07-16 | [R] |
| Expedited Review | **50,000 R$ refundable** (was 100K), ≤48 h, refund after 90 days if in good standing + HEP reached | 2026-09-11 | [R](https://devforum.roblox.com/t/making-publishing-easier-our-vision-and-whats-coming/4865780) |
| Early testers | invite up to 10 age-checked friends / group members before public | 2026-10-12 | [R] |
| Home eligibility | custom thumbnail required | current | [R docs](https://create.roblox.com/docs/production/promotion/thumbnails) |

- HEP = age-checked, has tenure, playtime, and **a purchase anywhere on Roblox in last 60 days**. [3P ZehnStudio](https://zehn-studio26.com/news/highly-engaged-player-threshold-100/)
- 50K price confirmed again by a dev who got 100K refunded and 50K re-charged (resets 90-day clock). [Dev](https://devforum.roblox.com/t/roblox-select-refund-request-for-full-100k/4873550)
- No Nov–Dec 2026 change to HEP found (searched 2026-12-19). [gap]

### Title and thumbnail patterns (2026-12-19) [API]
- Holiday emoji tag in brackets: `[❄️] Dead Rails`, `[🎄ENDLESS] Hideout`, `a dusty trip [🎄GAMEMODE]`, `🎄Evade🎁`.
- Genre tag for followers: `Cross Country 🚗 [Road Trip]`.
- Leader keeps a plain title: `Road to Area 51`.
- Use [inferred]: `Road to X` + `[🚚 UPDATE 2]` style tag on update days; swap to holiday tag during events.
- Thumbnails: run 3–5 in Thumbnail Personalization; wait ≥7 days between changes. [R](https://devforum.roblox.com/t/5-tips-from-roblox-staff-to-get-the-most-out-of-thumbnail-personalization/3471689)
- Genre thumbnail look [inferred, not image-checked]: vehicle full of friends, big monster behind, distance sign ("51 MILES").

### Ads
- Avg cost/play 2025: $0.007–0.011. [R via Naavik](https://naavik.co/deep-dives/the-state-of-ugc-games-2026/)
- Real dev results 2026: $1,300 → 30K plays, <250 HEP; ad players play ~5.4 vs ~12 min. [Dev](https://devforum.roblox.com/t/a-simpler-path-to-publish-plus-invite-early-testers/4930524?page=2)
- Use the **Engagement objective** to reach HEP-type players. [R 2026]
- Run only when D1 > ~25%; 7–14 day burst; ~5K R$/day floor. [3P RoWatcher](https://rowatcher.com/news/roblox-ads-in-2026-the-minimum-budget-that-actually-works)

### Creators, community, programs
- Codes + like goals: RtA51 used 13+ codes in 5 weeks (5K, 7.5K, 10K … 60K likes, LAUNCH30, 100KLAUNCH, UPD51). Codes need group join. [3P RobloxDen 2026-12-19](https://robloxden.com/game-codes/road-to-area-51)
- Codes are the main reason YouTubers cover a game. [3P RoLearn via discovery.md](https://rolearn.dev/trend-reports/roblox-youtube-tiktok-content-trends-2026)
- Small Roblox creator shoutouts ~$1.50–20 each; clip campaigns ~$1/1K views, $1,000 min. [3P via launch_success.md]
- Creator Rewards share links: 35% of new user's first $100 if game averages 100+ DAU. [R](https://devforum.roblox.com/t/introducing-creator-rewards-earn-more-by-growing-the-community/3777628)
- Jumpstart: free, rolling, small teams, 1 member 18+. [R docs](https://create.roblox.com/docs/creator-programs/jumpstart)
- Incubator: selective, next kickoff ~2027-01-11 (too soon for us). [R docs](https://create.roblox.com/docs/creator-programs/incubator)
- Discord + group before launch. Group is where codes live. [inferred from RtA51]

---

## 6. Calendar: launch + first 8 weeks [inferred]

Assumes build is playable end to end by 2027-01-08. All updates **Saturday 10 AM PT** unless noted.

| Week | Dates | Do |
|---|---|---|
| -3 | Dec 19–27 | Make group + Discord. Post 3 TikTok/Shorts clips (truck, monster, crew). Skip Christmas content: too late. |
| -2 | Dec 28–Jan 3 | 10 early testers (new tester invite). Fix first-60-seconds bounce. Make 4 thumbnails + icon. Script all prices (no hard-coded). |
| -1 | Jan 4–10 | Ship shop v1 (below). Turn on Engagement Rewards (daily login). Apply to Jumpstart. Decide on 50K R$ Expedited Review. |
| **0** | **Fri Jan 15** 3 PM ET | Public launch (US MLK weekend, Mon Jan 18). Codes: LAUNCH + like goals at 1K/2.5K/5K. Ads: Engagement objective, small, 7 days, only if D1 >25%. |
| 1 | Sat Jan 23 | Update 1: bug fixes + new class + like-goal code. |
| 2 | Sat Jan 30 | Update 2: new road stretch / biome + boss. Add gift versions of products. |
| 3 | Sat Feb 6 | **Valentine + Lunar New Year event** (LNY 2027 = Feb 6 [verify]). Limited heart truck skin, off sale after. Holiday title tag. |
| 4 | Sat Feb 13 | Valentine part 2 (Feb 14 is Sunday). 2x Stamps weekend over Presidents' Day (Mon Feb 15). |
| 5 | Sat Feb 20 | Valentine items leave. Add daily quests + expensive vehicle skins (999–1,999). |
| 6 | Sat Feb 27 | New class pack + new enemy. |
| 7 | Sat Mar 6 | Ending / hard mode or endless mode. |
| 8 | Sat Mar 13 | Review numbers. Move to every-2-weeks if team is stretched (99 Nights did). Spring/St Patrick's (Wed Mar 17) skin. |

### Shop v1 at launch (copy RtA51, price slightly under) [inferred]
| Item | Type | Price R$ |
|---|---|---|
| VIP (name tag, small cash bonus) | pass | 299–399 |
| Big Backpack | pass | 79 |
| Starter / Pro Pack (cash + gun at run start) | pass | 149–199 |
| Self revive / crew revive | product | 25–49 / 129–199 |
| Meta currency, 5 tiers | product | 49 / 99 / 199 / 399 / 899 |
| Per-run power gun | product | 49–99 |
| Fuel can (emergency) | product | 15–25 |
| Gift version of each | product | same |
| Later (week 5+): vehicle skins | product | 999–1,999 |
| Later: crate with odds shown + PolicyService block | product | 39 / 99 / 299 |

---

## 7. Gaps (could not find or verify)
- Any public ARPDAU or revenue for RtA51 (only "earning rank #35"). Own estimate only.
- Genre-level D1/D7 for survival/co-op. Only all-genre numbers.
- GameAnalytics 2026 PDF not opened this session; numbers come from earlier notes.
- Experience subscription payout % and whether any genre game sells one.
- Rewarded video real eCPM from Roblox (only third-party $5–15).
- RtA51 update-day pattern (Bloxodes events page 404). Dec 13 and Dec 16 were Sat and Tue.
- How RtA51 grew to 985K group members in 5 weeks (YouTubers? ads?). Not found.
- Any Nov–Dec 2026 change to HEP / Expedited Review rules.
- Lunar New Year 2027 date (Feb 6) not checked against a source.
- Thumbnails/icons not viewed as images.
- Dev-products API returns max 100 items per call; paging param didn't work, so lists may be cut off (RtA51 shows 95 for sale of 100 returned).
