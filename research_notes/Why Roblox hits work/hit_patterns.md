# Why Roblox hits work — common patterns (as of 2026-12-18)

Tags: **[R]** = Roblox official (docs, DevForum staff, newsroom, earnings). **[3P]** = third-party (press, trackers, analysts, dev anecdotes). **[Inf]** = my inference.
Builds on `../Roblox game factory plan/discovery.md`, `monetization.md` and `../Roblox idea scout Dec 2026/`. Facts already there (RFY signals, 28-day window, ads costs, PolicyService, publishing gate) are not repeated, only referenced.

---

## 0. The one-paragraph answer

Hits take a **proven mobile F2P loop** (farm, gacha, idle, tower defense) and make it **physical, social and visible** in a shared server. They are playable in under a minute, have **timed things to come back for** (restocks, offline growth, weekly events), and give players **something to show off or steal**. They ship **weekly**, run **live "admin" events** that spike concurrency, and sell **time skips, luck and rare items**, not entry. Since Aug 2026, Roblox ranks games on long-term retention and demotes "short-term monetization" games, so the 2025 viral-spike recipe alone now fades faster.

---

## 1. What top games share (first 5 minutes, goal, session length)

### Findings
- **Remix proven F2P loops for Roblox's format.** Naavik: hits "take tried-and-true free-to-play game patterns and redesign them to fit Roblox's unique format." Menu/idle-timer mechanics must become "things players can walk through, show off, and do together." [3P, 2025-07-06] — [Naavik](https://naavik.co/digest/predicting-the-next-big-hits-on-roblox/)
- **Grow a Garden = FarmVille/Hay Day loop**, familiar elsewhere but fresh to Roblox kids. [3P, 2025-07-06] — [Naavik](https://naavik.co/digest/predicting-the-next-big-hits-on-roblox/)
- **"Familiar + one surprise" (MAYA).** Dead Rails = Build A Boat + a dusty trip formats + Wild West zombies; "easy to pick up but still offered surprise." [3P, page updated 2026-09-03] — [GameAnalytics/Max Power](https://gameanalytics.com/blog/dead-rails-and-the-hit-makers-formula)
- **99 Nights in the Forest** = "survive # of days" trend + Dead Rails ideas + cozy forest; mascot deer "scary without alienating younger players." [R, 2025-10-31] — [DevForum Creator Spotlight](https://devforum.roblox.com/t/creator-spotlight-the-story-behind-99-nights-in-the-forest/4036940)
- **Strip to the core.** Dusty Trip was "refined down to the absolute core elements that make a game fun, and nothing else." Jandel left bugs in on purpose because jank was part of the appeal. [3P anecdote, 2024-05-22] — [Naavik podcast](https://naavik.co/podcast/mastering-the-roblox-meta/)
- **Non-competitive joy.** Jandel: "the whole joy in playing is centered around something that isn't inherently competitive." [3P quote, 2025-05-27] — [GameDiscoverCo](https://newsletter.gamediscover.co/p/what-grow-a-gardens-89-million-ccu)
- **First minutes (official).** "FTUEs that get users into the fun quickly tend to do better on Roblox"; "lengthy, detailed tutorials are liable to bore users and cause them to bounce." Use contextual (just-in-time) tips; end onboarding on a designed reward moment. [R, undated docs] — [Design for Roblox](https://create.roblox.com/docs/production/game-design/designing-for-roblox), [Onboarding](https://create.roblox.com/docs/production/game-design/onboarding), [Onboarding techniques](https://create.roblox.com/docs/en-us/production/game-design/onboarding-techniques)
- **Top short-session games** focus on "clarity, immediate rewards, and reduced friction in the first 60 seconds." [3P, GameAnalytics 2025 report, page updated 2026-08-24] — [GameAnalytics](https://www.gameanalytics.com/reports/2025-roblox-report)
- **Design for "session value," not session length.** Roblox stops rewarding extra playtime past a threshold. [3P quoting Roblox SVP Nick Tornow, 2026-04-06] — [Deconstructor of Fun](https://www.deconstructoroffun.com/blog/how-to-build-a-real-business-on-roblox-in-2026). Cap = 60 min/user/day (see discovery.md).
- **Session length vs retention (GameAnalytics, 2025 data, games >1M MAU) [3P]:** median D1 rises with session length: 0–3 min 4.3%, 7–12 min 7.9%, 19–24 min 11.5%, 25+ min 10.8%. P95 D1: 10.7% (0–3 min) vs 23.6–24.8% (19+ min). 19+ min games also get more daily sessions (median 1.8–2.2/day). — [GameAnalytics](https://www.gameanalytics.com/reports/2025-roblox-report)
  - Caveat: these D1 numbers are far lower than the "20/30/40% D1" rule of thumb in discovery.md. Different method/sample. Treat as relative, not absolute.
- **Average Roblox session ~12 min** (dev claim). [3P anecdote, 2024-05-22] — [Naavik podcast](https://naavik.co/podcast/mastering-the-roblox-meta/). Platform median session 6.6 min (2025). [3P] — [GameAnalytics](https://www.gameanalytics.com/reports/2025-roblox-report)

### Inferences [Inf]
- Pattern: **short loop (1–5 min) inside a long game.** Each loop pays out fast; timers pull the player back several times a day. That is the "many sessions" shape the 19+ min tier shows.
- First 60 s checklist: spawn next to the core action, one verb, first reward < 30 s, first "rare" thing visible (someone else's) in the first minute.

---

## 2. Retention hooks that work

### Findings
- **Offline progress.** Grow a Garden's icon said "Grows Offline"; GameDiscoverCo called it an innovative mechanic that brings players back to see what grew. [3P, 2025-05-27] — [GameDiscoverCo](https://newsletter.gamediscover.co/p/what-grow-a-gardens-89-million-ccu)
- **Timed global restocks.** Grow a Garden seed/gear shops restock ~every 5 min; egg shop ~30 min; stock is shared across servers. Players chase rare seeds on the timer. Robux "restock now" skip reported at 39–79 R$ (sources disagree). [3P fan guides, 2025–2026] — [AllThingsHow](https://allthings.how/grow-a-garden-2-stock-predictor-how-restock-timing-works/), [Nerdschalk](https://nerdschalk.com/grow-a-garden-2-shop-restock-times/), [DevForum Q](https://devforum.roblox.com/t/how-to-make-stock-system-like-grow-a-garden/3667791)
  - Restocks spawned an ecosystem of **Discord stock-tracker bots**, which is free marketing. [3P] — [PCGamesN](https://www.pcgamesn.com/grow-a-garden/stock-tracker)
- **Weekly scheduled events + limited items.** Grow a Garden: Saturday updates, attendance "has grown each week"; limited-time events, power-ups, rare plants/pets. [3P, 2025-05-27] — [GameDiscoverCo](https://newsletter.gamediscover.co/p/what-grow-a-gardens-89-million-ccu)
- **Limited event items that go away.** Pet Sim 99: events ~biweekly, event pets become permanently unobtainable after. Update 72 by Dec 2025. [3P, ~Mar 2026] — [RoWatcher](https://rowatcher.com/news/pet-simulator-99-inside-roblox-s-most-aggressive-monetization-machine)
- **Event grind is strong.** 99 Nights devs: "Always surprising how dedicated players are to grinding for the event." Halloween update: candy collection, unlockable classes, limited items. [R, 2025-10-31] — [DevForum](https://devforum.roblox.com/t/creator-spotlight-the-story-behind-99-nights-in-the-forest/4036940)
- **Weather.** Part of Grow a Garden's admin-event culture (weather boosts mutations). No design analysis or data found. [3P fan wiki] — [GaG wiki forum](https://growagarden.fandom.com/f/t/Weather)
- **Burnout risk.** Jandel said keeping weekly events fresh was getting hard; focus shifting to deeper farms. Reported: Grow a Garden 2 drops classic admin abuse for a rarer "Admin Party" (fan sites, unconfirmed). [3P, 2026] — [Roonby](https://roonby.com/2026/08/01/does-grow-a-garden-2-have-admin-abuse-everything-we-know-so-far/)
- **Official retention advice (Aug 2026):** low retention → fix "a strong first session, a satisfying core loop, reasons to return." [R, 2026-08-06] — [DevForum](https://devforum.roblox.com/t/boost-your-discovery-by-building-games-people-want-to-play/4779042)
- **Re-entry, offline/idle progress and co-play** are what top 19+ min games use to drive repeat sessions. [3P, GameAnalytics] — [GameAnalytics](https://www.gameanalytics.com/reports/2025-roblox-report)
- **Dev benchmark:** WonderWorks CEO: "As long as we're in the 90th percentile across all those metrics, we know we're going to have a hit." [3P quote, 2026-04-06] — [DoF](https://www.deconstructoroffun.com/blog/how-to-build-a-real-business-on-roblox-in-2026)
- **Spike-then-crash is real.** 2026 one-verb clones peak in 3–8 weeks then drop 90%+ (see `../Roblox idea scout Dec 2026/top_games.md` §4).

### Could not find
- Any hit's actual D1/D7 numbers (no public postmortem gives them).
- Data on daily streaks or collection books ("index") specifically. Both are common in hits (Steal a Brainrot index, Pet Sim) but no measured uplift found.

---

## 3. Viral and social mechanics

### Findings
- **Stealing = the hook.** Steal a Brainrot: buy/steal characters that earn passive money; base lock defends. "The real fun… lies in how you can steal from and screw over other players" (Kotaku). Visibility: "seeing someone's giant, goofy brainrot… is half the fun." [3P, 2025] — [Kotaku](https://kotaku.com/steal-a-brainrot-roblox-empire-review-popular-memes-1851787027), [Wikiwand](https://www.wikiwand.com/en/articles/Steal_a_Brainrot), [NicheGamer](https://nichegamer.com/this-meme-game-looks-like-total-nonsense-then-it-steals-your-whole-afternoon/)
- **Gifting / trading in a shared world.** In Grow a Garden, experienced players gift valuable fruit to newcomers (Jandel). [3P, 2025-05-27] — [GameDiscoverCo](https://newsletter.gamediscover.co/p/what-grow-a-gardens-89-million-ccu). Formal trading added 2025-08-02, gated by Trading Tickets (100k sheckles or 19 R$). [3P] — [TheriaGames](https://theriagames.com/grow-a-garden/updates/grow-a-garden-trading-update), [Deltia's](https://deltiasgaming.com/?p=304172)
- **Admin abuse = live server-wide events.** Devs join live servers and hand out limited items/weather to whoever is online. Normal ~1M CCU each; past weekend admin events ~15M; the "Admin War" on 2025-08-23 hit GaG 21.1M + SaB 20M, platform 47.4M. Hyped on TikTok/X/Discord; staged as a public feud with charity bets. [3P, 2025-08-25] — [Tubefilter](https://www.tubefilter.com/2025/08/25/roblox-grow-garden-steal-brainrot-admin-war-record/)
- **Crossovers.** Steal An Egg × Steal a Brainrot creator crossover 2026-09-19 → all-time peak ~14.3M. [3P] (see top_games.md §3)
- **Dev-hosted "Update Party".** 99 Nights runs a weekly 45-min sandbox session before each update; devs chat and give items. [R, 2025-10-31] — [DevForum](https://devforum.roblox.com/t/creator-spotlight-the-story-behind-99-nights-in-the-forest/4036940)
- **Co-play is ranked.** "Intentional co-play days per user" is an RFY signal, measured from Day 1. [R] — [Discovery FAQ](https://create.roblox.com/docs/discovery-faq)
- **Platform + social proof.** Dead Rails took off after Roblox's own TikTok/IG/X promoted it (late Feb 2025) and Flamingo (11M+ subs) played it; then Top Trending/Up-and-Coming fed a loop. "Distribution matters more than intrinsic quality" (author's claim). [3P] — [GameAnalytics/Max Power](https://gameanalytics.com/blog/dead-rails-and-the-hit-makers-formula)
- **Influencers follow the algorithm,** not the other way round. Studios help them with early update access and free passes. [3P, 2026-04-06] — [DoF](https://www.deconstructoroffun.com/blog/how-to-build-a-real-business-on-roblox-in-2026). Paid influencer videos "did little" vs organic (dev anecdote). [3P, 2024] — [Naavik podcast](https://naavik.co/podcast/mastering-the-roblox-meta/)
- **Roblox Moments** (in-app 30-s clip feed; tap clip → join game) announced RDC 2025-09-05, 13+ beta; creator upload/recommendation APIs "coming soon." Rollout status in late 2026 not confirmed. [R] — [Roblox newsroom](https://about.roblox.com/newsroom/2025/09/roblox-moments-user-generated-discovery), [TechCrunch](https://techcrunch.com/2025/09/05/roblox-announces-short-form-video-feed-for-gameplay-clips-new-ai-tools-for-creators-and-more)
- **Events tools.** Events/Updates with "Notify Me" RSVPs, follower notifications, in-game RSVP prompt API; Trending Events reportedly needs ≥1,000 RSVPs and start within 7 days (from a translated page, verify). [R] — [Experience events](https://create.roblox.com/docs/production/promotion/experience-events), [Event APIs](https://devforum.roblox.com/t/introducing-the-new-experience-event-apis/3754058)

### How the algorithm treats this now [R]
- **Aug 2026 shift.** CEO: "focus our discovery algorithms directly on measured long-term retention"; "a lower frequency of impressions with games that emphasize short-term monetization." CFO: engagement shifted away from "high-monetizing 2025 vintage viral games." Stock fell ~27% in a day (2026-07-31). [R quotes via 3P, 2026-08-05] — [Kotaku](https://kotaku.com/roblox-tanked-9-billion-in-a-single-day-after-the-company-admitted-it-was-directing-fewer-kids-toward-viral-games-that-emphasize-short-term-monetization-2000722002), [GamesRadar](https://www.gamesradar.com/games/roblox-value-tanks-72-percent-as-viral-hits-dry-up-and-execs-try-to-ditch-clickbait-y-or-kind-of-cash-grabby-type-games-for-babies-and-pursue-an-older-crowd/)
- Home update live 2026-08-20: rewards "long-term retention and sustainable monetization"; strong in both = most impressions. [R] — [DevForum](https://devforum.roblox.com/t/boost-your-discovery-by-building-games-people-want-to-play/4779042)
- New games are tested right away (no 28-day wait). Returning-user traffic via Continue doesn't count as RFY impressions, but later engagement of RFY-acquired users counts. [R] — [Discovery FAQ](https://create.roblox.com/docs/discovery-faq)
- No separate "Dec 2026 rule" found; latest changes are Oct 12 (measurement) and Oct 19 (custom thumbnail required, §6).

### Inferences [Inf]
- Admin events still spike CCU, but a spike is not retention. Under the 28-day view, events must bring players back over weeks (weekly schedule), not once.
- Best social features now: ones that create **intentional co-play** (invite-to-steal-back, trade, co-op survival), because that is a ranked signal.

---

## 4. Monetization patterns in hits

### Findings
- **What hits sell:** speed-ups and steal power (GaG: "pay to grow this faster… pay to steal this from someone's garden" — critic). [3P, 2025] — [GamesRadar](https://www.gamesradar.com/games/simulation/former-square-enix-exec-says-viral-roblox-hit-grow-a-garden-is-somewhat-evil-do-you-wanna-pay-to-grow-this-faster-do-you-wanna-pay-to-steal-this-from-someones-garden), [Naavik](https://naavik.co/digest/predicting-the-next-big-hits-on-roblox/)
- **Luck boosts** on spinners (Steal a Brainrot). [3P] — [Substack](https://freesystems.substack.com/p/the-algorithm-behind-steal-a-brainrot)
- **Pet Sim 99 price ladder [3P, ~2026]:** Lucky 275 R$, Ultra Lucky 800, Magic Eggs 1,200, Huge Hunter 3,250 (all ≈8,075 R$); exclusive eggs ~400 R$; "Forever Pack" bundles that rise in price with progress. Luck/probability passes > cosmetics. — [RoWatcher](https://rowatcher.com/news/pet-simulator-99-inside-roblox-s-most-aggressive-monetization-machine)
- **Small dev products:** GaG restock skip 39–79 R$; trade ticket 19 R$; one premium seed 1,150 R$ (~$14). [3P] — sources in §2/§3, [Scholastic](https://junior.scholastic.com/issues/2025-26/120125/is-roblox-really-free.html)
- **Top earners lean on cosmetics + layered systems** (permanent buys + rotating items + trading/events). Est. top 10 early 2026: RIVALS $8–15M/mo (skins, passes), Blox Fruits $8–14M, Brookhaven $6–12M, Adopt Me $5–10M, PS99 $4–8M, Steal a Brainrot $3–7M. [3P estimates, ~Q1 2026] — [RoWatcher](https://rowatcher.com/news/the-10-highest-earning-roblox-games-in-2026-and-what-they-mean-for-the-platform). RIVALS top-grossing Jan 2026. [3P] — [PCGamesN](https://www.pcgamesn.com/roblox/highest-revenue-jan-2026)
- **Revenue examples [all 3P, modeled]:**
  - GaG: $12M virtual-item revenue in May 2025 (Calcalist); "≥$148M profit in 8 months" (investor claim via Tubefilter); ~$316–395K/30 days in Oct–Dec 2026 (Profitable.app). — [GreyJournal summary](https://greyjournal.net/hustle/how-much-does-grow-a-garden-make/), [Profitable](https://profitable.app/roblox/games/grow-a-garden)
  - Steal a Brainrot: ~$11M/mo at Aug 2025 peak; $1.4–4.4M/mo Oct 2026. — [GreyJournal](https://greyjournal.net/how-much-does-steal-a-brainrot-make/)
  - Dusty Trip cars 5–25 R$ drove a spike; dev "didn't realize the intrinsic value I'd created by accident." [3P, 2024] — [Naavik podcast](https://naavik.co/podcast/mastering-the-roblox-meta/)
- **Spend benchmarks (GameAnalytics 2025) [3P]:** median ARPPU/day $0.72; median transaction $0.58–1.29 by tier. 19–24 min games: P95 ARPPU $27, linked to "well-crafted game passes, premium cosmetics, and high-value consumables." "25+ minutes… does not guarantee they'll spend big." — [GameAnalytics](https://www.gameanalytics.com/reports/2025-roblox-report)
- **Official direction:** offers "that fit into progression rather than interrupting play"; monetization "alone can't create a sustainable game"; improve monetization only once retention is strong. [R, 2026-08] — [DevForum](https://devforum.roblox.com/t/boost-your-discovery-by-building-games-people-want-to-play/4779042), [Discovery FAQ](https://create.roblox.com/docs/discovery-faq)
- **Brand deals rarely pay** vs good design (dev claim). [3P, 2024] — [Naavik podcast](https://naavik.co/podcast/mastering-the-roblox-meta/)

### Could not find
- Official gifting for game passes/dev products (only DIY systems on dev products). No 2026 launch found.
- Per-product sales splits for any hit (which product sells most).
- VIP/private-server revenue share in hits.

### Inferences [Inf]
- Safe "hit-style" set: restock skip (25–79 R$), small luck boost (~50–300 R$ timed), 2x pass, VIP server, limited event cosmetic. Show odds + PolicyService for anything random (see monetization.md §5).
- Price ladder from ~20 R$ to ~1,000+ R$; most volume is small impulse buys, revenue from a few whales.

---

## 5. Update cadence

### Findings
- **Weekly Saturday updates** were core to GaG's climb. [3P, 2025-05-27] — [GameDiscoverCo](https://newsletter.gamediscover.co/p/what-grow-a-gardens-89-million-ccu)
- **WonderWorks: SpongeBob TD shipped in 6 weeks with 4 people, then 52 straight weekly updates.** Launch in 5–8 weeks (down from 12–16). "Speed matters more than polish at launch." [3P, 2026-04-06] — [DoF](https://www.deconstructoroffun.com/blog/how-to-build-a-real-business-on-roblox-in-2026)
- **Not everyone is weekly:** UndoneBuilder ships every 2–3 weeks, Fridays. [3P, 2024] — [Naavik podcast](https://naavik.co/podcast/mastering-the-roblox-meta/). PS99 ~biweekly events. [3P]
- **Why it matters (official):** "updates to your game or changes to gameplay" influence Home signals; seasonality (weekly, summer, holiday) too. [R] — [Discovery FAQ](https://create.roblox.com/docs/discovery-faq)
- **Countdowns:** fan sites publish countdown timers for GaG updates (e.g., Trading update), showing anticipation is a traffic event. [3P] — [Beebom](https://beebom.com/grow-a-garden-trading-update-release-date-and-time). No official countdown UI found; Events "Notify Me" is the closest.
- **Update number in title** ("UPD3", "[DAY 13 🎁]") is common in charting games (see top_games.md §3).

### Inferences [Inf]
- Fixed weekly slot (e.g., Sat) trains a return habit, feeds the D8–28 window, and gives creators a "codes + new update" video each week.

---

## 6. Thumbnails, icons, titles

### Findings
- **Custom thumbnail now required** for Home recommendation impressions (from 2026-10-19). Up to 5; 16:9, 1920×1080. [R] — [DevForum](https://devforum.roblox.com/t/homepage-recommendation-eligibility-now-requires-a-custom-thumbnail/4945086)
- Icon ≥512×512; check legibility at ~150×150; must show theme/tone/genre. [R] — [Experience icons](https://create.roblox.com/docs/production/publishing/experience-icons)
- Thumbnail personalization: test more thumbnails, wait ≥7 days or next update between changes. [R] — [DevForum staff tips](https://devforum.roblox.com/t/5-tips-from-roblox-staff-to-get-the-most-out-of-thumbnail-personalization/3471689)
- Reusing an old thumbnail doesn't hurt discoverability. [R] — [Discovery FAQ](https://create.roblox.com/docs/discovery-faq)
- **Hook in the icon:** GaG icon said "Grows Offline." [3P] — [GameDiscoverCo](https://newsletter.gamediscover.co/p/what-grow-a-gardens-89-million-ccu)
- **Style seen in charts:** candy-bright, bold outlines, anime faces; brainrot characters dominant in 2025. [3P vendor/anecdotal] — [Simplified](https://simplified.com/blog/ai-design/roblox-thumbnail-trends)
- **Titles:** "[Verb] a [Noun]" pattern (Grow a Garden, Steal a Brainrot, Steal An Egg) + emoji/event tag prefix ("[🏖️] Grow a Garden 🌶️", "[🐷] Steal a Brainrot"). [3P, tracker listings] — [RoWatcher GaG](https://rowatcher.com/games/7436755782/grow-a-garden), [RoWatcher SaB](https://rowatcher.com/games/7709344486)
- Clickbait less useful since Aug 2026 (retention-weighted ranking). [R, see discovery.md]

### Could not find
- Any CTR study of title tags, emoji prefixes or art styles.

---

## 7. What a small team (1–3 + AI) can and can't match

### Small-team hits (team/time)
| Game | Team | Build time | Result | Source |
|---|---|---|---|---|
| Grow a Garden (orig.) | 1 teen (BMWLux) | "a few days" | Then bought/scaled by Splitting Point at ~1K CCU, ~12 people on it; 21.6M CCU peak | [3P] [PC Gamer](https://www.pcgamer.com/games/survival-crafting/a-roblox-farming-game-made-by-a-teenager-in-like-three-days-had-8-9-million-players-online-at-the-same-time-steam-peaked-at-11-5-million-across-all-games-on-the-same-day), [GameDiscoverCo](https://newsletter.gamediscover.co/p/what-grow-a-gardens-89-million-ccu) |
| 99 Nights in the Forest | 3 core + 2 (5) | 1-week jam → ~3 months (Jun 2025) | 14M CCU peak | [R] [DevForum](https://devforum.roblox.com/t/creator-spotlight-the-story-behind-99-nights-in-the-forest/4036940) |
| SpongeBob Tower Defense | 4 | 6 weeks | 52 weekly updates; 70% 18+ players | [3P] [DoF](https://www.deconstructoroffun.com/blog/how-to-build-a-real-business-on-roblox-in-2026) |
| Cat Battles | not stated | 3 days, with Roblox Assistant (AI) | Featured as Standout Game, Nov 2026 | [R] [Newsroom](https://about.roblox.com/newsroom/2026/11/new-standout-games-to-check-out-on-roblox-this-month) |
| Dusty Trip | core 4–5 | — | 4–5K → 70–80K CCU in 2 weeks after fixes; live ops grew to 20–30 people | [3P] [Naavik podcast](https://naavik.co/podcast/mastering-the-roblox-meta/) |

- Top Roblox teams often cap ~20; many successful studios run 10–15. WonderWorks went 90 → 13 people and did better. [3P, 2026-04-06] — [DoF](https://www.deconstructoroffun.com/blog/how-to-build-a-real-business-on-roblox-in-2026)
- "Without exception, all Roblox hits have been shipped by the platform natives." [3P] — same.
- Odds: ~2,000 new experiences/day; ~1 in 50,000 reached top 10 by spend even for one day (2024–25). [3P, 2025-05-27] — [GameDiscoverCo](https://newsletter.gamediscover.co/p/what-grow-a-gardens-89-million-ccu)

### Can match [Inf]
- Core loop prototype in days; launch in 2–6 weeks; weekly updates; timed restocks; offline progress; simple stealing/trading; event scheduling; codes.
- Spotting a rising format early and shipping a twist before the clone wave (first-mover matters: "No amount of money… can ever overcome that" — dev quote, [Naavik podcast](https://naavik.co/podcast/mastering-the-roblox-meta/)).

### Can't easily match [Inf]
- Scaling live ops once it hits (GaG needed ~12 people; Dusty Trip 20–30). Plan to partner/sell, as BMWLux did.
- Big crossovers, Roblox's own social promotion, cross-promo between a studio's games.
- Art volume for weekly pets/cosmetics without AI art pipeline; high-fidelity games.
- Economy balancing at millions of players (dupes, inflation; GaG economy "heavily inflated" [3P, Roonby](https://roonby.com/2026/01/13/grow-a-garden-is-losing-players-is-it-finally-dead/amp/)).

---

## 8. Not found (overall)
- No GameRefinery Roblox feature analysis surfaced.
- Deconstructor of Fun podcast transcripts ("Can You Build a Real Business on Roblox?", 2026-04-06) not read; only the blog.
- Jandel's GamesBeat interview blocked (403); Roblox Tech Talks ep. 29 (2025-09-05) has only chapter titles, no transcript.
- Dead Rails team size/build time (RCM Games / RiccoMiller).
- Any hit's official D1/D7/D28; streak or collection-book uplift data.
- Official gifting feature for passes/products.
- A specific "Dec 2026" algorithm rule; latest found = Oct 2026 changes.
