# Launch success: what it takes for a NEW Roblox game to get players (late 2026)

Researched 2026-12-18. Builds on `../Roblox game factory plan/discovery.md` and `../Why Roblox hits work/hit_patterns.md`; facts there are not repeated.

Tags: **[R]** = Roblox official (docs, DevForum staff post, newsroom). **[3P]** = third party (tracker, blog, analyst). **[Dev]** = single developer anecdote. Every number has its date.

---

## 0. Bottom line (read this first)

- **The big gate in 2026 is not the algorithm. It is the under-16 gate.** A new game starts visible only to age-checked 16+ players. To reach kids (most hit audiences) it needs ~100 "Highly Engaged Players" (HEP) in 60 days. [R, 2026-10-12]
- **The "Oct 2026: no 28-day wait" claim could not be verified.** No Roblox post found says that. The Oct 12, 2026 post changed publishing and the HEP bar, not the 28-day RFY window (details §2).
- **Recent mega-hits came from groups with big existing fanbases.** Steal An Egg's group had ~4.65M members at launch time. [3P, 2026-08-18]
- **Ads buy a test, not success.** Devs report spending $1.3K–$8.5K with weak lasting results; ad players play ~half as long as organic ones. [Dev, 2026]
- **Realistic odds for a fresh solo/small creator copying a hit:** most get <10 CCU. Plan for ~1 in 10 reaching 100 CCU, ~1 in 50–100 reaching 1K, far fewer beyond (my estimate, §6).

---

## 1. Quality bar: what new games that break 1K / 10K / 100K CCU share

### Retention benchmarks (what "good" means)
| Metric | p25 | Median | p99 | Source |
|---|---|---|---|---|
| D1 retention | 8.4% | 10.3% | 22.2% | [3P] GameAnalytics, games with 1M+ MAU, Aug 2025–Jul 2026 |
| D7 | 1.0% | 1.6% | 9.1% | same |
| D30 | 0.3% | 0.5% | 4.7% | same |
| Avg session | 7.3 min | 9.8 min | 21.1 min (p90 14.7) | same |
| Payer share | — | 3.80% of all tracked players paid | — | same |

- Source: [GameAnalytics 2026 Roblox Benchmark](https://www.gameanalytics.com/reports/2026-roblox-report) (updated 2026-09-01).
- Note: these are *1M+ MAU games*, so already winners. GameAnalytics' D1 numbers look low versus the ">30% D1 before ads" rule of thumb from RoWatcher [3P, undated 2026]. Definitions likely differ (GA counts all new users incl. bounces). Treat ">25–30% D1" as an ad-gate rule, not a market median.

### Device
- Mobile ≈ 70–80% of sessions. [3P, Q4 2025–Q1 2026, several aggregators]
- By player: 44.0% play on mobile+PC, 40.8% PC-only, 11.6% mobile-only, console 3.7%. [3P] GameAnalytics, Aug 2025–Jul 2026.
- Takeaway: full mobile support (touch UI, small screens, low-end phones) is required. A desktop-only new game got 0 Home impressions in 9 days (one of several causes). [Dev, 2026-08-07] — [DevForum](https://devforum.roblox.com/t/new-public-experience-has-received-0-home-recommendation-impressions-after-9-days-is-this-normal/4780294)

### Content at launch / first 5 minutes
- Roblox's 2026 RFY ranks on play-through, **first-play bounce rate**, D1, D2-7, D8-28, playtime, spend. [R, 2026-06] — [DevForum RFY post](https://devforum.roblox.com/t/recommended-for-you-algorithm-improvements-that-better-value-long-term-retention/4684575)
- Aug 2026 update adds weight to "games players return to" AND "purchases that feel worthwhile". Strong in both = broader distribution. [R, 2026-08-06/20] — [DevForum](https://devforum.roblox.com/t/boost-your-discovery-by-building-games-people-want-to-play/4779042)
- So first-session bounce + a reason to come back tomorrow + early purchase value matter more than content volume.
- Hits launched thin and grew via weekly updates: Grow a Garden made in ~3 days; Cat Battles built in 3 days and shipped early on purpose. [R newsroom, 2026-11] — [Roblox](https://about.roblox.com/newsroom/2026/11/new-standout-games-to-check-out-on-roblox-this-month)
- **Could not find:** a public dataset of "content amount at launch" for 1K vs 10K vs 100K games. Any claim of "X hours of content needed" is unsupported.

### What 2026 breakout hits had in common (from Roblox's 2026 Replay)
- Four of 2026's top CCU games were created Dec 2025 or later: +1 Speed Keyboard Escape, Escape Tsunami for Brainrots!, Kick a Lucky Block, Steal An Egg. [R, 2026-12-15] — [Roblox Replay](https://about.roblox.com/newsroom/2026/12/the-2026-roblox-replay-what-players-searched-wore-and-watched-and-what-comes-next)
- All four are simple, one-mechanic, "brainrot"/luck/progression games following earlier hits (Steal a Brainrot pattern).
- Steal An Egg: launched 2026-07-25, peak >14M CCU on 2026-09-19 (~8 weeks). [R]
- Its biggest jump came from a crossover update with Sammy (Steal a Brainrot creator), 14.27M peak on 2026-09-19. [3P]
- Escape Tsunami for Brainrots: by sc7ry, group "Wave of Brainrots"; sc7ry also made Steal a Character (prior hit). ~5.7B visits. [3P fan wiki, late 2026]
- Kick a Lucky Block: credited to group "No More Flops". [3P] Launch date and group size **not verified**.
- Roblox claims teams <10 people "regularly" hit 25M+ CCU via social design (GDC talk). [R claim via 3P, 2026-03] Not independently verified; true only for a handful of games.

---

## 2. Discovery rules for a new game (late 2026)

### Gates a new game passes through
| Gate | Rule | Date | Source |
|---|---|---|---|
| Publish | ID + 2FA; Plus/Premium or 1,000 R$ refundable fee per game | 2026-06-16 | [R] [Kids/Select post](https://devforum.roblox.com/t/roblox-kids-and-select-global-launch-upcoming-updates-to-eligibility-ads-manager-and-expedited-review/4685717) |
| 16+ reach | Answer 1 question instead of ~30-question form ("Content May Vary" label) | 2026-09 announced, 2026-10-12 rolling out | [R] [Simpler Path post](https://devforum.roblox.com/t/a-simpler-path-to-publish-plus-invite-early-testers/4930524) |
| Under-16 reach (Kids & Select) | Highly Engaged Players: 500 → 250 (2026-08-19) → 100 ("starting today" 2026-10-12; announced for Nov) in last 60 days | 2026-10-12 | [R] same post; [R] [Making Publishing Easier, 2026-09-11](https://devforum.roblox.com/t/making-publishing-easier-our-vision-and-whats-coming/4865780) |
| HEP count | Now updates hourly, not daily | 2026-10-12 | [R] |
| Stay in Kids/Select | Maintenance bar 25 HEP / 60 days | 2026-07-16 | [R] |
| Skip the HEP wait | Expedited Review: 100K R$ → **50K R$** refundable, ≤48h review, no HEP needed first; refund after 90 days if in good standing + HEP reached | 2026-09-11 | [R] |
| Pre-launch testing | Invite up to 10 age-checked friends (or 10 group members) to test before public | 2026-10-12 | [R] |

- **Who counts as an HEP:** age-checked, with tenure, playtime and spend requirements, incl. "a minimum purchase anywhere on Roblox in the last 60 days." [R docs via 3P, 2026-09-29] — [ZehnStudio](https://zehn-studio26.com/news/highly-engaged-player-threshold-100/)
  - Meaning: you need ~100 *paying, age-checked, active* players to find you while you are 16+-only.
- **Ads "Engagement" objective** targets HEP-type players. Costs more per play than Plays objective. [R, 2026-06/10]
- **Dev pain:** "$1,300 in ads, 30,000 plays, still <250 engaged players." [Dev, 2026-10-13] — [DevForum p2](https://devforum.roblox.com/t/a-simpler-path-to-publish-plus-invite-early-testers/4930524?page=2)
- **Dev pain:** 100K R$ over 8 days → ~20 CCU; reply blamed the (then) 500-HEP gate. [Dev, 2026-07-27] — [DevForum](https://devforum.roblox.com/t/im-worried-that-my-ads-are-underperforming/4758963)

### "Oct 2026: no 28-day wait" — NOT verified
- Searched DevForum announcements and newsroom. No post says new games skip the 28-day RFY window.
- What did change in Oct 2026: the single-question publish, HEP 250→100, hourly HEP counts, early testers.
- 28-day RFY window still in effect (Jun 2026 change). Cold start for new games under it is officially unaddressed. [3P, 2026]
- Possible mix-up: HEP gate is measured over **60** days; the RFY looks at D8-28 retention. Neither was removed.
- Ask the source of that claim for a link before relying on it.

### Time to first Home recommendation (anecdotes)
- 0 Home impressions after 9 days; started on its own by ~day 30 ("I just needed some time"). [Dev, 2026-08] — [DevForum](https://devforum.roblox.com/t/new-public-experience-has-received-0-home-recommendation-impressions-after-9-days-is-this-normal/4780294)
- Replies: "~2 weeks of consistent players" (ads + small YouTubers); "1–3 weeks before Roblox recommends." [Dev, 2026]
- Ranking counts only organic RFY players; ads only get you "considered". [R docs] (see discovery.md)

### Thumbnails
- Thumbnail Personalization = multi-armed bandit, not classic A/B. Needs ≥2 thumbnails; keep several live; wait ≥7 days before changes. [R] — [Docs](https://create.roblox.com/docs/production/promotion/thumbnails), [Staff tips](https://devforum.roblox.com/t/5-tips-from-roblox-staff-to-get-the-most-out-of-thumbnail-personalization/3471689)
- Option to keep the current winner getting most traffic during new tests. [R, 2025]
- Thumbnail API still experimental (docs updated 2026-11-03). [R]
- Ads Manager: up to 10 thumbnails per campaign — cheapest way to test images at low traffic. [R, 2025]
- One dev claim: Home thumbnail test impressions doubled in an hour on 2026-10-28. [Dev] unverified.

---

## 3. Paid ads: budgets and results

### Official
| Number | Date | Source |
|---|---|---|
| Avg cost/play: $0.008 Max Plays, $0.007 Retention, $0.011 Reactivate | 2025 | [R] via Naavik 2026-03-01 |
| CPP down 40% vs 2024; 45K creators use Ads Manager (+70% YoY) | 2026-03-01 | [3P] [Naavik](https://naavik.co/deep-dives/the-state-of-ugc-games-2026/) citing Roblox |
| 21 incrementality studies: median +14% play sessions, +10% D7 retained users | 2026-10-02 | [R] [Ads RDC recap](https://devforum.roblox.com/t/ads-manager-rdc-recap-earnings-roas-reporting-incrementality/4909790) |
| Earnings objective: ~30K eligible games; ~2 of 3 games reinvesting ≤4% of earnings got ROAS >100% | 2026-10-02 | [R] same |
| Group ad accounts: groups can fund ads from group funds | 2026-10-02 | [R] same |
| "Highly retentive games get better ad distribution" | 2026-10-02 | [R] same |
| Ink Game "started small", later $250/day on Earnings at 277% return | 2026-10-02 | [R] same (cherry-picked case) |

### Developer reports (anecdotes, 2026)
| Dev / game | Spend | Result | Date |
|---|---|---|---|
| "Create a Keycap!" | 100K R$ / 8 days (+100K R$ "all ages" bypass) | ~20 CCU (est. ~200 under old system) | 2026-07-27 |
| wravager | $1,300 | 30K plays, <250 HEP | 2026-10-13 |
| wravager | $100 | used to give 10–50→500 CCU spikes; now <2 CCU | 2026-10 |
| BestRobloxRPG | >$8.5K in <1 yr | 0–3 Home recs/hour | 2026-10 |
| ScriptOn (3 games) | ~$4K on one | stopping ads *doubled* playtime; Home recs grew a week later | 2026-10 |
| UFRIDDU007 | — | ad players ~5.4 min vs ~12 min organic | 2026-10 |
| Twennieh | per $100 | ~$50 back (vs profit last year) | 2026-10-13 |
| Iliuminatis | — | runs ads at 8–12% CTR; kills anything <7% | 2026-10 |
| Galahart | 6 ad credits (~17K R$) | >1,200 plays | 2026-01-16 |
| One-day test (DevForum) | — | ~70 CCU spike → back to ~10 | 2026-03 |
| "New system" test | — | CPP ~$0.024 vs ~$0.01 classic (+140%) | 2025–26 |

- Sources: [RDC recap replies](https://devforum.roblox.com/t/ads-manager-rdc-recap-earnings-roas-reporting-incrementality/4909790), [Keycap thread](https://devforum.roblox.com/t/im-worried-that-my-ads-are-underperforming/4758963), [Launch spend thread](https://devforum.roblox.com/t/how-much-should-i-spend-on-advertising-when-i-launch-my-game/4146415), [Learning mode](https://devforum.roblox.com/t/learning-mode-in-ads-manager/4547027), [Underperforming](https://devforum.roblox.com/t/the-new-ad-manager-is-underperforming-and-i-am-considering-a-permanent-suspension-of-all-ad-spend/4269150).
- 1 ad credit ≈ 2,850 R$ ≈ $10 (2025). [Dev] — see discovery.md.

### Third-party rules of thumb (RoWatcher, undated 2026)
- Cost per visit 4–12 R$ (obby/tycoon high end). Test budget 5K–10K R$.
- "Floor" ~5,000 R$/day; competitive genres 7K–10K/day; top sims >20K/day. Run ≥7 days.
- Success = CCU stays 20–30% above baseline for 2 weeks after ads stop.
- Gate: D1 >30% before ads. Below 25–30% you get a spike only.
- Break-even needs payer rate ~5–6%+. — [RoWatcher break-even](https://rowatcher.com/news/roblox-ads-in-2026-the-break-even-math-small-devs-ignore), [minimum budget](https://rowatcher.com/news/roblox-ads-in-2026-the-minimum-budget-that-actually-works)

### Read-out
- Ads are cheap per play but low quality per player. They cannot make RFY rank you.
- Best use for a new game: (1) test thumbnails, (2) feed the 100-HEP gate with the Engagement objective, (3) a small 7–14 day burst once D1 is good.
- Typical "get noticed" spend people report: ~$100–$1,500. Many report nothing lasting.

---

## 4. Community, creators, Discord, updates

- **Breakouts were driven by YouTube/TikTok creators + community management + "TikTokable" moments + admin-abuse live events.** [3P, Naavik 2026-03-01]
- **Influencers follow the algorithm**, not the other way round; paid influencer videos "did little" vs organic. [3P, DoF 2026-04; Naavik podcast 2024] (see hit_patterns.md)
- **Prices (third-party, 2026):**
  - Pay-per-view clipping campaigns: ~$0.83–1.46 per 1K views, $150–500 cap/video, $1,000 minimum + 10% fee. [3P vendor] — [Content Rewards](https://contentrewards.com/articles/how-to-promote-a-roblox-game)
  - Small Roblox creators shoutouts: ~$1.50–20 each; ~$50 minimum. [3P marketplace] — [CollabPals](https://www.collabpals.com/hire/gaming/roblox-content)
  - General YouTube sponsorship: nano $20–200, micro $200–1K, mid $1K–10K per video. [3P] — [InfluencerMarketingHub](https://influencermarketinghub.com/influencer-rates/youtube-influencer-rates/)
- **Codes** give YouTubers a reason to cover the game; Escape Tsunami shares codes via group + Discord. [3P]
- **Discord:** start 2–4 months pre-launch, aim 1,000+ members. [3P RoWatcher] (see discovery.md)
- **Update cadence:** weekly, fixed-day updates + live events (Grow a Garden Saturdays; Steal An Egg numbered updates, Update 5 = peak). [3P]
- **Creator Rewards share links:** 35% of first $100 from new/lapsed users you bring, if game averages 100+ DAU. [R, 2025-07] (see discovery.md)
- **Could not find:** any 2026 case showing a paid TikTok/YouTube campaign alone made a new game break 1K CCU.

---

## 5. Studio backing: fanbase vs fresh creator

### Evidence
- **Steal An Egg (biggest 2026 newcomer):** group "and Collect Rare Pets" had **4,654,261 members on 2026-08-18** (3 weeks after launch). Owner verified. [3P tracker] — group size at launch day not verified.
- **Escape Tsunami for Brainrots:** made by sc7ry, who previously made Steal a Character → repeat creator with a prior audience. [3P]
- **Steal An Egg's peak** came via a crossover with Sammy (Steal a Brainrot) → borrowed reach from the #1 creator. [3P]
- **Grow a Garden (2025):** made by a teen in ~3 days; Splitting Point (Jandel) bought in at ~1K CCU, Do Big later took a minority share. [3P, 2025] — [Sportskeeda](https://www.sportskeeda.com/roblox-news/did-jandel-sell-grow-garden)
- **Market spreading out:** top-10 games' share of Roblox hours fell ~30% (Q2 2023) → ~20% (Q2 2026). [R claim via 3P]
- "Half of all revenue came from games made in 2025"; >half of spending growth is outside the top 10. [3P, Naavik 2026-03-01]
- 1,895 games averaged ≥1K CCU in Nov 2026 (up from 1,363 in May); 241 averaged ≥10K; 9 averaged ≥100K. [3P ROLearn, 2026-11] — [ROLearn](https://intelligence.rolearn.dev/reports/roblox-genre-ccu-benchmarks-2026)
- **Could not find:** a clean count of "hits from big groups vs fresh creators." My read of the 2026 top new games: most top-scale ones (10M+) had a known creator, a big group, or a crossover; fresh creators show up more in the 1K–10K tier.

### How a new creator can borrow reach
| Route | What it gives | Cost / terms | Status |
|---|---|---|---|
| Roblox **Jumpstart** | Experts, Robux-based ops support, on/off-platform user acquisition help, visibility tools | Free; rolling applications; small teams; 1 member 18+; English | [R] open — [Docs](https://create.roblox.com/docs/creator-programs/jumpstart) |
| Roblox **Incubator** | 6-month milestone program for novel 18+ games | Selective; next kickoff targeted 2027-01-11 | [R] — [Docs](https://create.roblox.com/docs/creator-programs/incubator) |
| Sell / partner with mid-size studio (Splitting Point, Do Big, Voldex, Gamefam) | Their groups, ads budget, cross-promo, live-ops staff | Terms private; usually only *after* you show traction (GaG at ~1K CCU) | [3P] [Tubefilter 2025-07](https://www.tubefilter.com/2025/07/14/indie-game-creators-are-making-millions-selling-their-roblox-worlds/) |
| Crossover / collab with a hit creator | Their players + creators covering it | Negotiated | [3P] Steal An Egg × Sammy |
| Group ad account | Fund ads from a partner's group funds | Ads Manager pricing | [R, 2026-10] |
| Pay big groups for shouts / in-game portals | Direct traffic | **No 2026 pricing found** | unverified |
| Ownership transfer | Studios can buy your game outright | Built-in transfer since late 2024 | [3P] |

- **Could not find:** public 2026 publishing-deal terms for Splitting Point, Do Big or Gamefam, or a 2026 open "submit your game" program from them.

---

## 6. Failures and odds

### Failures found
- "Steal An Ore" follower "miserably failed"; dev then made "Steal A Ball"; testers: "many games with 'Steal a'", "feels lifeless". [Dev, 2026-01] — [DevForum](https://devforum.roblox.com/t/again-test-my-roblox-game-like-steal-a-brainrot/4216656)
- Meccha Chameleon (Steam hit) got 26 Roblox clones within ~3 weeks. [3P, 2026-12] — shows how fast a trend floods.
- Ad-funded flops: "Create a Keycap!" (100K R$ → ~20 CCU), BestRobloxRPG (>$8.5K → 0–3 Home recs/hr). [Dev, 2026]
- Player counts for failed followers are rarely published. **Could not find** a postmortem with full spend + player numbers for a 2026 follower.

### Base rates
- ~2,000 new experiences per day; ~1 in 50,000 reached top 10 by spend even for a day (2024–25). [3P GameDiscoverCo, 2025-05-27]
- Oct 2026, 15,799 tracked active experiences: median avg CCU 45; 25% under 15; top 10% over 783; 8.5% at ≥1K; 100 avg CCU = top 35%. [3P ROLearn, 2026-10] (tracked set already excludes the dead majority)

### Realistic odds for one launched follower game — MY ESTIMATE, not sourced
Assumes: fresh creator, no big group, follows a proven hit, full mobile support, ~$100–500 ads, weekly updates for 4+ weeks.

| Tier (sustained avg CCU) | Fresh creator | With strong partner/group (500K+ members or studio deal) |
|---|---|---|
| >0 (some daily players) | ~70–90% | ~100% |
| 100 | ~10–20% | ~50–70% |
| 1K | ~2–5% | ~20–35% |
| 10K | ~0.3–1% | ~5–10% |
| 100K | <0.1% | ~1% |

- Basis: ROLearn distribution, dev anecdotes, the 2026 Replay hits pattern. Wide error bars.
- Biggest lever on these odds: being early to a rising trend (days/weeks, not months) + a better twist, not polish alone.

---

## 7. Launch playbook (2026, synthesized)

1. **Pre-launch (2–8 weeks):** Discord + TikTok/Shorts devlogs; group for your game; up to 10 early testers via new tester invite. [R/3P]
2. **Ship small but smooth:** mobile-first UI, low first-play bounce, a day-2 reason to return, one cheap worthwhile purchase. [R signals]
3. **Day 0–14:** 16+ only. Use Ads "Engagement" objective + creators to reach 100 HEP fast. Or pay the 50K R$ refundable Expedited Review if you can float it. [R]
4. **Thumbnails:** 3–5 thumbnails in personalization; test images in ads (≤10/campaign). Hold ≥7 days. [R]
5. **Weekly fixed-day updates** + codes + small live events. Expect Home recs after ~2–4 weeks if retention holds. [Dev/3P]
6. **Kill rule:** if D1 stays well under ~20% after 2 updates, stop spending; move to the next idea. [3P-derived]
7. **If you reach ~1K CCU:** that's when studios/publishers will talk; consider partner or sale. [3P, GaG precedent]

---

## 8. What I could not verify
- "Oct 2026: new games skip the 28-day wait" — no source found.
- HEP 100 bar exact go-live date (post says "starting today" 2026-10-12; earlier note said "this November").
- Group size of Steal An Egg on launch day (only 2026-08-18 figure).
- Group/creator history of Kick a Lucky Block and +1 Speed Keyboard Escape.
- Publishing deal terms of Splitting Point, Do Big, Gamefam (all private).
- Cost to buy shouts/portals from big groups in 2026.
- Any official content-amount-at-launch benchmark.
- Any official D1 benchmark for under-1M MAU games.
