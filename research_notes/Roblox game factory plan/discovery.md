# Roblox Game Discovery & Player Growth (as of Dec 2026)

## 1. How the discovery / recommendation algorithm works now

### Takeaway
Home "Recommended for You" (RFY) is a two-stage system: retrieval, then personalized ranking. It ranks games on per-user averages of play-through, bounce, multi-day retention (D1, D2-7, D8-28), capped playtime, co-play and spend. These are measured only for players who arrived organically from RFY. In Aug 2026 Roblox moved from 7-day retention proxies to a 28-day window. CTR alone is not listed as a signal. Play-through rate (impression to play) is the closest equivalent.

### Cited Findings
- **Two stages.** Retrieval picks candidate games using engagement, retention and monetization. Ads, curation, search, charts, friends, teleports, notifications and social sharing can all get a game "considered." Ranking then orders games per user. — [Roblox Docs: Discovery](https://create.roblox.com/docs/discovery)
- **Ranking counts only organic RFY users.** Players from ads, search or other sources do not count toward ranking. — [Roblox Docs: Discovery](https://create.roblox.com/docs/discovery)
- **Most important signals:**
  - play-through rate from RFY impressions
  - first-play bounce rate, a negative signal (segments: <60s and 61-180s)
  - play days per user (D1, D2-7, D8-28)
  - playtime per user, capped at 60 min per user per game per day
  — [Roblox Docs: Discovery](https://create.roblox.com/docs/discovery)
- **Important signals:**
  - intentional co-play days (joins, invites, private servers)
  - qualified play sessions per user (filters out accidental clicks and bounces)
  - spend days per user
  - Robux spent per user
  — [Roblox Docs: Discovery](https://create.roblox.com/docs/discovery)
- **Averages, not totals.** All signals are per-user averages, so small games with very engaged players are "not penalized." — [Roblox Docs: Discovery](https://create.roblox.com/docs/discovery)
- **June 2026 change: 7-day to 28-day view.** RFY moved from a 7-day view to a 28-day view of long-term retention. Roblox said the 7-day proxies "overvalued short-term engagement," which favored games with eye-catching thumbnails over games with lasting value. The old "qualified play-through rate" was split into separate play-through, session-quality and spend signals. — [Roblox Newsroom, Jun 2026](https://about.roblox.com/newsroom/2026/06/optimizing-discovery-great-games-reach-millions-players-roblox)
- **Rollout.** Chief Growth Officer post dated Aug 6, 2026. The change was live for all players the week of Aug 20, 2026. Games strong in both retention and monetization get broader distribution. Games strong in only one still get impressions. — [DevForum: Boost Your Discovery](https://devforum.roblox.com/t/boost-your-discovery-by-building-games-people-want-to-play/4779042)
- **What drives impression volume:**
  - your own updates
  - algorithm changes
  - overall Home traffic and seasonality (Saturday peaks, summer, back-to-school, holidays)
  - competing games
  — [DevForum](https://devforum.roblox.com/t/boost-your-discovery-by-building-games-people-want-to-play/4779042)
- **Analytics and benchmarks.** Analytics > Acquisition > Home Recommendations tab shows these signals next to benchmark games. Benchmarks are for comparison only and do not affect ranking. — [Roblox Docs: Discovery](https://create.roblox.com/docs/discovery)
- **Eligibility and quality rules:**
  - A custom thumbnail is required for Home impressions. A default thumbnail makes the game ineligible.
  - These get reduced exposure: metadata that leads with rewards or giveaways, metadata that does not match the content, and non-unique games.
  - The Creator Dashboard shows a reduced-exposure banner.
  — [Roblox Docs: Discovery](https://create.roblox.com/docs/discovery)
- **Other Home surfaces:** Continue Playing, Friends, Sponsored, Curated sorts, Standout Games, Live Events. Search is semantic, so natural-language queries work. The Discover page has charts and trending sorts, but eligibility rules for charts are not published. — [Roblox Docs: Discovery](https://create.roblox.com/docs/discovery)
- **Charts.** Top Trending is described as the fastest-growing games. It was introduced with sorts like Top Revisited and Fun with Friends. — [DevForum: Enhanced Discover Page](https://devforum.roblox.com/t/testing-an-enhanced-discover-page-top-charts-and-new-sorts/2954676); [Roblox Charts](https://roblox.com/charts/top-trending)
- **"Up-and-Coming" complaints.** Developers say it features games with 10K to 200K+ CCU and favors large games. No official criteria found. — [DevForum: Ads Manager updates thread](https://devforum.roblox.com/t/ads-manager-updates-acquire-new-users-continuous-campaigns-and-more/3862159)
- **Standout Games (curated Home sort, 2026).** Picks novel games, judged on genre, gameplay depth/replayability and visual style.
  - Wanted genres: underrepresented RPG, strategy, puzzle, shooter, and mash-ups.
  - Copies or reskins of popular games are "a hard sell."
  - Apply via a nomination survey with gameplay footage.
  — [Roblox Docs: Standout Games](https://create.roblox.com/docs/creator-programs/standout-games)
- **Measurement change, Oct 12, 2026.** Impression, click and play logging became more reliable. Counts went up and PTR went slightly down. Ranking is not affected. Compare data before and after this date with care. — [DevForum: Improved Discovery Measurement](https://devforum.roblox.com/t/improved-discovery-measurement-in-creator-analytics/4930122)
- **Publishing gate, from May 19, 2026.** Publishing for all ages requires:
  - ID verification
  - 2FA
  - Roblox Plus/Premium, or a one-time refundable 1,000 Robux fee per game
  - passing an evaluation
  New games are first trialed with age-checked users over 16, and Roblox checks for bot or fake engagement. No fixed duration or threshold is given. Roblox offered no specific exposure mechanism for new games. — [DevForum: New Publishing Requirements](https://devforum.roblox.com/t/new-publishing-requirements-evaluation-process-for-games/4573166)

### Inferences
- **Thumbnail clickbait is weaker now.** Since the 28-day window, D8-28 retention and multi-day return matter more than first-click appeal.
- **Ads do not feed ranking directly.** Paid or off-platform traffic can get a game into retrieval, but ranking depends on organic RFY users. The game itself must hold those users.
- **Small games can compete per user.** Signals are per-user averages, so small games can compete on quality, but they still need enough impressions to produce data.
- **Plan for the over-16 trial.** New games must pass it before reaching under-16s, the core Roblox audience. Early marketing should target 16+ players.

### Gaps
- No official numeric weights or thresholds for RFY, Charts or Up-and-Coming.
- No official info on how many "exploration" impressions a brand-new game gets.
- Rowatcher claims discovery weighs CCU-to-like ratio in the first 24-48h. This is unverified and conflicts with the official signal list, which does not include likes.

## 2. Benchmarks: D1/D7/D30 retention, session length, CTR

### Takeaway
Roblox publishes no official "good" numbers. Its dashboard compares you to similar games as a 50th-90th percentile band, and only at 100+ DAU. Third-party rules of thumb say D1 20% is OK, 30% healthy, 40% exceptional, with sessions of 15+ min. Real medians are far lower: D1 around 10%, D7 around 1.6%.

### Cited Findings
- **Official definitions.** D1 means users who return the next day. D7 means users who return after a week. Benchmark scorecards against similar games need 100+ DAU. — [Roblox Docs: Retention](https://create.roblox.com/docs/production/analytics/retention.md)
- **Third-party rule of thumb:** D1 20% good, 30% great, 40% excellent. A critic says D1 of 30-40% is above the 99th percentile of games with 1M monthly players. The same source gives a median D1 of 10.3% and median D7 of 1.6%. It also warns that the 12.11% figure in Roblox docs is only an illustration. — [Earnaldo, via search snippet; page returned 403](https://earnaldo.com/blog/roblox-day-1-day-7-retention)
- **Session length tiers (GameAnalytics 2025 Roblox report):**
  - 0-6 min sessions: fragile, D1 <10%.
  - 7-18 min: holds attention but not frequency.
  - 19+ min: hits, with double-digit D1.
  - Most players sample and bounce.
  — [GameAnalytics 2025 Roblox Report](https://www.gameanalytics.com/cn/reports/2025-roblox-report)
- **Rowatcher 72-hour launch targets:**
  - D1: <20% is a warning, 30%+ healthy, 40%+ exceptional.
  - Session: <8 min is a problem, target 15+ min.
  - Like ratio: <65% investigate.
  - Favorites/DAU: >10%.
  - Script error rate: >1% investigate.
  - Gate: retention >25% and likes >70% means a full marketing push.
  — [Rowatcher: Pre-Launch Playbook](https://rowatcher.com/news/how-to-launch-a-roblox-game-in-2026-the-pre-launch-playbook)
- **Rowatcher suggests D3 retention >15%** before buying ads. — [Rowatcher: Ads ROI floor](https://rowatcher.com/news/the-roblox-ads-manager-roi-floor-small-devs-can-t-clear)
- **CTR and impression-to-play.** Rowatcher cites 1-3% ad CTR and about 1.5% impression-to-play. These are not official. — [Rowatcher](https://rowatcher.com/news/the-roblox-ads-manager-roi-floor-small-devs-can-t-clear)
- **Playtime cap.** The algorithm counts playtime only up to 60 min per user per day. — [Roblox Docs: Discovery](https://create.roblox.com/docs/discovery)

### Inferences
- **Practical targets for a small dev:**
  - D1 ≥ 20-25% (aim 30%)
  - D7 ≥ 5-8%
  - sessions ≥ 15 min
  - low <60s bounce
  These are inferred from third-party data, not official.

### Gaps
- No reliable published D30 benchmark found.
- No official Home thumbnail CTR/PTR benchmark found. Use your dashboard's benchmark band instead.

## 3. Sponsored Experiences / Ads Manager: costs and small-dev viability

### Takeaway
Ads Manager is the only official ad system. It runs a CPM-style auction paid with ad credits, and offers objectives: Maximize Plays, Drive Retention, Reactivate, Acquire New Users. Roblox's stated average cost per play is about $0.007-0.011, roughly $7-11 per 1,000 plays. Ads are cheap per play but only pay off if retention is already good. Many small devs say they are expensive or low-ROI.

### Cited Findings
- **Roblox-reported average cost per play:** Maximize Plays $0.008, Drive Retention $0.007, Reactivate Users $0.011. — [DevForum: Ads Manager Updates](https://devforum.roblox.com/t/ads-manager-updates-acquire-new-users-continuous-campaigns-and-more/3862159)
- **No stated minimum budget.** Ads Manager auto-recommends a daily budget and duration. Campaigns can run continuously until credits run out. — [same](https://devforum.roblox.com/t/ads-manager-updates-acquire-new-users-continuous-campaigns-and-more/3862159)
- **Placement and creatives:**
  - The Sponsored sort is personalized and can appear on Home rows 2-10. Roblox says this raised quality plays by 13.4%+.
  - Up to 10 custom 16:9 thumbnails per campaign.
  - Sponsored placements in Search are planned.
  — [same](https://devforum.roblox.com/t/ads-manager-updates-acquire-new-users-continuous-campaigns-and-more/3862159)
- **Objective choice.** Roblox recommends Maximize Plays for small creators and new launches. Acquire New Users targets people who never visited or have not visited in 180 days. — [same](https://devforum.roblox.com/t/ads-manager-updates-acquire-new-users-continuous-campaigns-and-more/3862159)
- **Developer reports (unverified):**
  - About 2,850 Robux per ad-credit purchase (~$10).
  - "$80 buys ~10,000 plays."
  - Many small and younger devs call it too expensive and ask for a 1,000 Robux entry point.
  - Requests for CTR/PTR metrics in the dashboard.
  — [same thread comments](https://devforum.roblox.com/t/ads-manager-updates-acquire-new-users-continuous-campaigns-and-more/3862159)
- **Other cost reports:**
  - One dev: ~37k Robux for 400k impressions. — [search snippet, DevForum Sponsored Experiences thread](https://devforum.roblox.com/t/sponsored-experiences-moving-to-ads-manager/2661756/171)
  - Rowatcher: CPM ~80-200 Robux (~$0.28-0.70). Derived cost about 6.7 Robux per player, or ~$0.29 per player retained to D3 at 8% D3. Its view: "not a growth tool for most small developers" under ~500 CCU without solved retention. Page undated.
  — [Rowatcher](https://rowatcher.com/news/the-roblox-ads-manager-roi-floor-small-devs-can-t-clear)
- **Not the same thing:** the 2027 brand-integration CPM fees ($0.05-0.20) are a different product, not sponsored-game ads. — [Outlook Respawn](https://respawn.outlookindia.com/gaming/gaming-news/roblox-reveals-2027-pricing-model-for-brand-integrations)

### Inferences
- **Small budget, after retention is solved.** Ads are cheap enough for small tests ($10-100) once D1 is ≥25-30%. Paid users do not count in RFY ranking, so ads mainly buy data, social or friend spillover, and retrieval eligibility.
- **Use ads to test thumbnails and the first session** on a capped budget, not to scale a weak game.

### Gaps
- No official current CPM or CPC table.
- Minimum ad-credit purchase size is unconfirmed from an official page.

## 4. Social marketing: TikTok/Shorts/YouTubers, codes, Discord, update cadence

### Takeaway
Off-platform marketing feeds retrieval and brings friends in. The usual playbook:
- TikTok/Shorts devlogs to build awareness
- YouTube "codes" videos for staying power
- micro-creator deals or paid-per-view campaigns
- a Discord for testers
Track each channel with share links. Roblox pays 35% on new users' first-60-day spend via Creator Rewards share links.

### Cited Findings
- **Creator Rewards (Audience Expansion, from Jul 2025).** You get a 35% revenue share on the first $100 of a new or lapsed user's qualifying purchases in their first 60 days, when they join via your share link. The game must average 100+ DAU over those 60 days. Share Links analytics are under Analytics. — [Roblox Docs: Creator Rewards](https://create.roblox.com/docs/creator-rewards); [DevForum announcement](https://devforum.roblox.com/t/introducing-creator-rewards-earn-more-by-growing-the-community/3777628)
- **Unlimited trackable share URLs.** You can make one per channel or creator. — [Earnaldo (search snippet)](https://earnaldo.com/blog/how-to-promote-roblox-game)
- **Paid UGC-style campaigns** pay creators per 1,000 views, about $1.00-1.50 CPM on TikTok, Shorts and Reels, capped near $150 per video. Source is a vendor. — [Content Rewards](https://contentrewards.com/articles/how-to-promote-a-roblox-game)
- **Rowatcher influencer price ranges:**
  - Micro (50k-500k subs): $100-500, or exclusive items.
  - Mid (500k-10M): $500-5,000 per dedicated video.
  - Mega (10M+): $5k-50k+.
  - Creator codes via the Star Program pay 10-20%.
  - Personalized outreach converts 3-5x better than templates.
  - Start outreach 4-6 weeks before launch.
  — [Rowatcher](https://rowatcher.com/news/how-to-launch-a-roblox-game-in-2026-the-pre-launch-playbook)
- **"Codes" videos** are the most reliable driver of YouTube coverage. TikTok gives the awareness spike, then YouTube sustains it. Treat with caution. — [RoLearn trend report](https://rolearn.dev/trend-reports/roblox-youtube-tiktok-content-trends-2026)
- **Discord and devlogs.** Start Discord 2-4 months before launch with a target of 1,000+ members. Use roles Tester, Beta, Launch Crew. Post TikTok/Shorts devlogs 3-5 times a week. — [Rowatcher](https://rowatcher.com/news/how-to-launch-a-roblox-game-in-2026-the-pre-launch-playbook)
- **Update cadence.** Roblox lists your own updates as a driver of impression volume. Staff advise keeping a thumbnail test running at least 7 days or until the next content update. — [DevForum](https://devforum.roblox.com/t/boost-your-discovery-by-building-games-people-want-to-play/4779042); [DevForum: 5 tips thumbnail personalization](https://devforum.roblox.com/t/5-tips-from-roblox-staff-to-get-the-most-out-of-thumbnail-personalization/3471689)
- **Co-play is a ranked signal.** Joins, invites and private servers count. — [Roblox Docs: Discovery](https://create.roblox.com/docs/discovery)

### Inferences
- **Build in sharing.** Add invite and friend-join features in-game. They help the co-play signal and Creator Rewards.
- **Use codes.** In-game codes give YouTubers a reason to cover the game.
- **Ship weekly at first.** Weekly updates in the early weeks look like the norm, but no official cadence was found.

### Gaps
- No official guidance on update frequency.
- Influencer pricing comes from vendor or blog sources only.

## 5. Thumbnail / icon / title A/B testing tools

### Takeaway
Creator Hub has **Thumbnail Personalization** for Home thumbnails. It uses a multi-armed bandit, tests about 5 thumbnails, and picks per audience segment. Average lift was +8.5% qPTR. The separate **Experiments** tool A/B tests in-game config values and matchmaking, not icons or titles. No native icon or title A/B tester was found.

### Cited Findings
- **Thumbnail personalization:**
  - Location: Creator Hub > Creations > Places > Thumbnails > Home Page tab.
  - Upload about 5 thumbnails. A bandit finds winners "in hours" per user group.
  - Average +8.5% qualified PTR, some games +50%.
  — [DevForum: Live now](https://devforum.roblox.com/t/live-now-personalize-your-thumbnails-to-attract-more-users/3257233); [GamesBeat](https://gamesbeat.com/roblox-will-let-game-devs-personalize-thumbnails-to-attract-more-players/)
- **New tests keep the current winner** when it is included in the new set. — [DevForum](https://devforum.roblox.com/t/thumbnail-personalization-now-remembers-your-existing-winning-thumbnails/3793665)
- **Staff advice:** do not restart tests often. Wait ≥7 days or until the next update. — [DevForum: 5 tips](https://devforum.roblox.com/t/5-tips-from-roblox-staff-to-get-the-most-out-of-thumbnail-personalization/3471689)
- **Open Cloud API** (experimental) for thumbnail personalization variants and audience assignment. — [Roblox Cloud API ref](https://create.roblox.com/docs/cloud/reference/features/thumbnail-personalization.md)
- **Experiments tool:**
  - Tests config values: 1 control and up to 2 variants, or matchmaking.
  - Runs 14-60 days.
  - No formal DAU minimum, but games under 1,000 DAU "may struggle" to get useful data.
  - Supports custom metrics.
  — [Roblox Docs: Experiments](https://create.roblox.com/docs/production/experiments)
- **Ad creatives:** Ads Manager allows up to 10 16:9 thumbnails per campaign, with auto-optimization planned. — [DevForum](https://devforum.roblox.com/t/ads-manager-updates-acquire-new-users-continuous-campaigns-and-more/3862159)

### Inferences
- **Lean on thumbnail bandit and ads** to test images. At low DAU, in-game Experiments will be underpowered.
- **Test icons and titles by hand.** Swap one at a time and compare PTR week over week.

### Gaps
- No native icon or title A/B test found.
- Thumbnail personalization eligibility (any minimum traffic) is not confirmed.

## 6. Launch strategy for a small dev

### Takeaway
Run a staged launch. Each step has a pass/fail gate:
- closed alpha, then open beta, then quiet public soft launch
- measure D1, session length, bounce and likes
- fix, and only then spend on influencers and ads
Also plan for the 2026 publishing gate: ID, 2FA, Plus or a 1,000 Robux fee, and the 16+ evaluation.

### Cited Findings
- **Three phases (Rowatcher):**
  1. Closed alpha with 50-200 Discord testers. Goal: first session 15+ min.
  2. Open beta. Goal: D1 >30%, light monetization.
  3. Public soft launch for 1-2 weeks with no influencer push, to stress-test.
  Keep the tutorial under 3 min. Mobile is 90%+ of players.
  — [Rowatcher](https://rowatcher.com/news/how-to-launch-a-roblox-game-in-2026-the-pre-launch-playbook)
- **72-hour decision gate:**
  - Full push: retention >25% and likes >70%.
  - Tune and hold: patch, then spend.
  - Soft pivot: retention <20% or likes <60%, go back to beta.
  — [Rowatcher](https://rowatcher.com/news/how-to-launch-a-roblox-game-in-2026-the-pre-launch-playbook)
- **Timing:** launch Friday 3-5 PM EST, before the weekend peak of 4-8 PM EST. Avoid Mon-Wed and exam periods. Saturday is the Home traffic peak. — [Rowatcher](https://rowatcher.com/news/how-to-launch-a-roblox-game-in-2026-the-pre-launch-playbook); [DevForum](https://devforum.roblox.com/t/boost-your-discovery-by-building-games-people-want-to-play/4779042)
- **Roblox's advice for low-retention games:** focus on the first session, the core loop and reasons to return. — [DevForum](https://devforum.roblox.com/t/boost-your-discovery-by-building-games-people-want-to-play/4779042)
- **For the evaluation phase:** update regularly and promote to 16+ users. — [DevForum: Publishing Requirements](https://devforum.roblox.com/t/new-publishing-requirements-evaluation-process-for-games/4573166)
- **Use ads to learn first.** Test ads with a capped budget to learn about creatives, not to scale, until retention is fixed. — [Rowatcher](https://rowatcher.com/news/the-roblox-ads-manager-roi-floor-small-devs-can-t-clear)
- **Developers complain** that new or small games struggle to get discovered at all. Roblox has not said how new games get initial exposure. — [DevForum comments](https://devforum.roblox.com/t/boost-your-discovery-by-building-games-people-want-to-play/4779042)

### Inferences
- **"Game factory" loop:**
  1. Ship small.
  2. Get a first burst of traffic: Discord, TikTok, ~$20-50 of Maximize Plays ads.
  3. Read D1, bounce and session length within 72h.
  4. Kill games that miss the bar. Iterate on the ones that pass, then scale.
- **Prefer novel or underrepresented genres** (RPG, strategy, puzzle, shooter). They fit Standout Games curation and the anti-clone policy.

### Gaps
- No official data on soft-launch exposure for new games.
- Rowatcher figures (Discord size, CCU targets) are a single non-official source.
