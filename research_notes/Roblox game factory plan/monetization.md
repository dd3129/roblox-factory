# Roblox Monetization and Small-Developer Economics (as of Dec 2026)

Research date: 2026-12-16. All numbers dated where the source dates them.

## 1. Monetization options (what each is, how it pays)

### Takeaway
Core in-game sales (passes, developer products, subscriptions, private servers) pay the creator about 70% of the Robux spent. Real-money sales such as paid access pay up to 90%. On top of that, Roblox pays platform rewards: Creator Rewards (replaced Premium Payouts/EBP in July 2025), Roblox Plus bonuses (from April 2026), and ad revenue. Avatar items pay only 30-40%.

### Cited Findings
- Official rule of thumb: creators "generally earn 70% of anything they sell in Robux in their game, 30% of anything they sell in the Marketplace, and up to 90% for things they sell in real money (such as plugins or paid access purchases)" — [Roblox Creator Hub: Economics](https://create.roblox.com/docs/production/monetization/economics)
- Official monetization methods listed: subscriptions (monthly, payable in Robux or local currency), passes (one-time Robux fee), developer products (repeatable purchases; dev must store purchase records itself, e.g. DataStoreService), paid access (Robux or local currency; USD fallback), private servers (monthly Robux fee or free), Roblox Plus earnings, immersive ads, avatar items, Creator Store. PolicyService decides whether a given user can buy subscriptions, see ads, use random items, or buy commerce products — [Creator Hub: Monetization](https://create.roblox.com/docs/production/monetization)
- Paid access: older Sept 2024 coverage gave tiered payouts of 50% at $9.99, 60% at $29.99, 70% at $49.99. This conflicts with current docs saying "up to 90%" for real-money sales. No source found that explains the gap — [Fortune, Sept 2024](https://fortune.com/2024/09/07/roblox-game-developers-revenue-share-paid-tiers-conference/); [TechCrunch, Sept 2024](https://techcrunch.com/2024/09/06/roblox-introduces-new-earning-opportunities-for-creators-teases-generative-ai-project/)
- Subscriptions got higher payouts in 2024 (DevForum announcement "Increased Payouts for Subscriptions Within Experiences") — [DevForum](https://devforum.roblox.com/t/increased-payouts-for-subscriptions-within-experiences/2963619)
- Avatar items: Marketplace sale gives the creator 30% at 1x the price floor, rising to 41% at 1.5x, 50% at 2x, 62% at 3x, and 70% at 6x+. In-game sale of avatar items (Inspect Menu / Avatar Editor Service / MarketplaceService): item creator 30% + game owner 40%. Limited resales: original creator gets 10% — [Creator Hub: Marketplace fees and commissions](https://create.roblox.com/docs/marketplace/marketplace-fees-and-commissions)
- Creator Store (plugins/models sold in USD): Roblox deducts only taxes and payment fees. Minimum prices: $4.99 plugins, $2.99 models. 30-day escrow — [Creator Hub: Monetization](https://create.roblox.com/docs/production/monetization)
- Commerce / physical goods: Roblox Commerce APIs let creators and brands sell physical products in-game. Shopify is the first integrated partner. It started as a pilot with select creators/brands — [Creator Hub: Get started with monetization](https://create.roblox.com/docs/get-started/monetization); [TechCrunch, Sept 2024](https://techcrunch.com/2024/09/06/roblox-introduces-new-earning-opportunities-for-creators-teases-generative-ai-project/)

#### Creator Rewards (replaced Engagement-Based Payouts / "Premium Payouts")
- Announced June 2025. It replaced Engagement-Based Payouts (EBP) and Creator Affiliate on July 24, 2025. EBP paid based on a game's share of Premium users' playtime — [DevForum: Introducing Creator Rewards](https://devforum.roblox.com/t/introducing-creator-rewards-earn-more-by-growing-the-community/3777628)
- Daily Engagement Reward: 5 Robux per qualifying user per day. The user must be an "Active Spender" (spent at least $9.99 in the past 60 days). They must play 10+ minutes, and the game must be one of the first 3 they launch that day. No cap — [DevForum](https://devforum.roblox.com/t/introducing-creator-rewards-earn-more-by-growing-the-community/3777628); [Creator Hub: Creator Rewards](https://create.roblox.com/docs/creator-rewards)
- Audience Expansion Reward: 35% of a new or returning user's first $100 of qualifying purchases anywhere on Roblox in their first 60 days, if attributed to the creator. A community wiki says this needs a Share Link join and 100+ average DAU — [DevForum](https://devforum.roblox.com/t/introducing-creator-rewards-earn-more-by-growing-the-community/3777628); [Roblox Wiki (fan wiki, lower reliability)](https://roblox.fandom.com/wiki/Creator_Rewards)

#### Roblox Plus (launched April 30, 2026)
- $4.99/month, global. Premium is closed to new sign-ups. Premium's 10% bonus on Robux purchases ended May 30, 2026 — [Roblox newsroom, Apr 2026](https://about.roblox.com/newsroom/2026/04/introducing-roblox-plus-subscription)
- Subscriber gets 10% off in-game items (20% from month 3). Roblox pays for the discount, so the creator earns the same per item — [same](https://about.roblox.com/newsroom/2026/04/introducing-roblox-plus-subscription)
- Plus subscribers get free private servers. The creator earns up to 100 Robux per Plus subscriber who spends 60+ minutes in the game's paid private server within 30 days (max 5 servers per user) — [same](https://about.roblox.com/newsroom/2026/04/introducing-roblox-plus-subscription)
- New-subscriber bonus: if a user subscribes in-game via `PromptRobloxSubscriptionPurchase`, the creator gets 250 Robux/month for the first 3 months (up to 750 Robux per subscriber) — [same](https://about.roblox.com/newsroom/2026/04/introducing-roblox-plus-subscription)

#### Ads
- Rewarded Video: opt-in, up to 30-second full-screen video. The player must watch 15+ seconds to get the reward — [Roblox newsroom, Apr 2025](https://about.roblox.com/newsroom/2025/04/roblox-scales-video-ads-partners-with-google); [DevForum](https://devforum.roblox.com/t/more-creators-can-now-use-rewarded-video-ads/3838678)
- Eligibility, Aug 2025: 100K+ average DAU over 28 days, minimal/mild content maturity — [DevForum, Aug 2025](https://devforum.roblox.com/t/more-creators-can-now-use-rewarded-video-ads/3838678)
- Eligibility widened in Feb 2026: any public, unrestricted game with 2,000+ unique monthly visitors, as long as it has no free-form user creation or AI interaction — [DevForum, 2026](https://devforum.roblox.com/t/rewarded-video-ads-are-now-available-to-all-ads-eligible-creators/4063278)
- Expected size: Roblox said Rewarded Video would be "up to 3%" of earnings early on. Its long-term goal is +5-10% creator revenue from ad products — [DevForum](https://devforum.roblox.com/t/more-creators-can-now-use-rewarded-video-ads/3838678)
- Immersive ads: anyone can place ad units, but ads are served only in eligible games. Eligibility is shown in the Creator Hub tab, and eligibility does not guarantee ads — [Creator Hub: Immersive ads](https://create.roblox.com/docs/production/monetization/immersive-ads)
- No ads are shown to under-13 users (as described by researchers) — [Eiger et al., IEEE ConPro 2025](https://ieee-security.org/TC/SPW2025/ConPro/papers/eiger-conpro25.pdf)

#### Pricing tools
- Price Optimization: tests prices on passes and developer products. It needs 60,000+ transactions in the last 30 days, works only on dynamically scripted prices (not hard-coded ones), and each test runs 2 weeks — [Creator Hub: Price optimization](https://create.roblox.com/docs/production/monetization/price-optimization); [DevForum launch](https://devforum.roblox.com/t/introducing-price-optimization-find-the-best-prices-for-in-experience-items-and-passes/3186081)
- Regional pricing for passes launched April 2025. The creator sets a default price and Roblox sets regional prices automatically. VPN users see the default (highest) price — [Roblox newsroom, Apr 2025](https://about.roblox.com/newsroom/2025/04/roblox-launches-regional-pricing-for-in-experience-items); [DevForum](https://devforum.roblox.com/t/introducing-regional-pricing-for-passes/3621382)
- Managed Pricing (newer, 2026): one opt-in that combines price optimization and regional pricing, including developer products. It can affect trading and gifting — [Creator Hub: Managed pricing](https://create.roblox.com/docs/production/monetization/managed-pricing); [DevForum](https://devforum.roblox.com/t/managed-pricing-one-system-for-better-pricing-and-earnings-growth/4684738)

### Inferences
- For a small game, the money that matters is passes + developer products (70%). Creator Rewards adds a bit for engaged spenders. Ads add only low single-digit %.
- Rewarded ads went from a 100K DAU threshold to 2K monthly visitors, so small games can now use them.
- Price Optimization (60K transactions/month) is out of reach for small games. Regional/Managed pricing is not.
- Script prices dynamically from day 1 so pricing tools can work later.

### Gaps
- No current official % for subscriptions, paid access, or commerce in the docs pages fetched.
- Commerce/Shopify: no data on how widely it is available in 2026 or what creators earn from it.
- No official Rewarded Video eCPM or per-view payout.

## 2. Revenue share and DevEx (Robux to USD)

### Takeaway
The developer keeps about 70% of in-game Robux spend. DevEx pays $0.0038 per earned Robux (since Sept 5, 2025, up 8.5% from $0.0035). A higher $0.0054 rate (+42%) has applied since June 8, 2026, but only to spend by verified US 18+ players in R15-only games. Cash-out needs 13+, a verified email, 30,000 earned Robux, a DevEx Portal account, and a W-9/W-8 tax form. Allow about 10 business days the first time and 5 after that; one request per month.

### Cited Findings
- Standard DevEx rate: 0.0038 USD per Earned Robux (30,000 R = $114). Robux earned before Sept 5, 2025 (10am PT) cash out at the old 0.0035 rate (30,000 R = $105), and must be cashed out first — [Creator Hub: Developer Exchange](https://create.roblox.com/docs/production/monetization/developer-exchange)
- The Sept 2025 increase was announced at RDC 2025 as "creators earning 8.5% more" — [Roblox newsroom: RDC 2025](https://about.roblox.com/newsroom/2025/09/roblox-rdc-2025); [GamesBeat](https://gamesbeat.com/roblox-unveils-new-ai-capabilities-for-game-creators-and-shares-more-revenue/)
- US 18+ rate: 0.0054 per Earned Robux from June 8, 2026. It applies to developer products, passes, subscriptions, and private servers bought by US residents verified 18+ (face age estimate or government ID) — [Creator Hub: U.S. 18+ exchange rate](https://create.roblox.com/docs/production/monetization/18-plus-devex-rate); [Roblox newsroom, Apr 30 2026](https://about.roblox.com/newsroom/2026/04/roblox-fuels-high-fidelity-games-over-18-players-increases-qualifying-devex-rate-42)
- 18+ rate game requirement: player characters must be R15 (or qualifying custom rigs) 100% of active playtime. Any R6 option makes the game ineligible. Animation packs must be R15 — [Creator Hub: 18+ rate](https://create.roblox.com/docs/production/monetization/18-plus-devex-rate)
- Roblox says the US 18-34 group is growing 50%+ per year and spends about 50% more than under-18 players (Q1 2026, estimated age data) — [Roblox newsroom, Apr 2026](https://about.roblox.com/newsroom/2026/04/roblox-fuels-high-fidelity-games-over-18-players-increases-qualifying-devex-rate-42)
- Eligibility: age 13+, Roblox-verified email, valid DevEx Portal account, IRS W-9 (US) or W-8 (non-US) on file, and compliance with the Terms of Use and Community Standards. Each request is reviewed, so approval is not guaranteed. The docs list no separate ID check for standard DevEx (ID is needed for name mismatches and for the 18+ buyer side) — [Creator Hub: DevEx](https://create.roblox.com/docs/production/monetization/developer-exchange)
- Minimum: 30,000 Earned Robux. One request per calendar month, and requests can't be canceled — [same](https://create.roblox.com/docs/production/monetization/developer-exchange)
- Timing: register on the DevEx Portal within 1 week of the invite email, or the request is declined. Processing takes about 10 business days the first time and about 5 for returning users, with no processing on weekends/holidays. Bank time is extra — [same](https://create.roblox.com/docs/production/monetization/developer-exchange)
- What counts as Earned Robux: sales, private servers, paid access, ads, Creator Store, Marketplace, and Creator Rewards. Excluded: bought Robux, Robux stipends, transfers, trading, gift cards, and passes in template games with no real visits — [same](https://create.roblox.com/docs/production/monetization/developer-exchange)
- Forum commenter estimate (pre-2025 rate): the developer gets about 29.4% of the player's dollar and Roblox about 70.6%. This is not official — [DevForum thread](https://devforum.roblox.com/t/monetization-foundations-playbook/2569495)

### Inferences
- Money math, standard rate: 1,000 Robux spent in-game becomes 700 earned Robux, worth 700 × $0.0038 = $2.66.
- 18+ rate: 700 × $0.0054 = $3.78 per 1,000 Robux of qualifying US-adult spend.
- The first payout needs 30,000 earned Robux, which is about 42,860 Robux of player spend ($114 out).
- Player-to-developer share: roughly 25-30% of each player dollar. This depends on the Robux pack price (unsourced here; see Gaps).

### Gaps
- The current price players pay per Robux (pack prices) was not confirmed from an official 2026 source. An unverified May 2026 FTC complaint claims Robux pricing varies by bundle size — [Instreamly (secondary)](https://instreamly.com/posts/loot-boxes-fomo-and-fake-scarcity-8-dark-patterns-brands-must-audit-before-launching-in-roblox/)
- Tax withholding amounts for non-US (W-8BEN) creators were not researched.

## 3. Example math: revenue per 1,000 daily players; ARPDAU benchmarks

### Takeaway
No official public ARPDAU benchmark exists. Platform-wide, Roblox books about $12.29 per DAU per quarter (Q3 2026), or about $0.13 per DAU per day across all spend. A typical small game earns far less per player. As a rough guide, 1,000 DAU earns a small game about $100-$1,000/month, depending on how well it monetizes.

### Cited Findings
- Q3 2026 (reported Oct 29, 2026): bookings $1.70B (-12% YoY), average DAU 138M (-9%), average bookings per DAU $12.29 (-3%), monthly unique payers 30.3M (-16%), bookings per payer +5%, revenue $1.57B (+16%). Q4 2026 bookings guidance: $1.89-2.00B (-10% to -15%) — [GamesBeat](https://gamesbeat.com/roblox-grows-revenues-in-q3-by-16-but-stock-falls-in-after-hours-trading/); [WN Hub](https://wnhub.io/news/finance/item-52549); [Securities.io](https://www.securities.io/roblox-q3-revenue-rises-16-as-bookings-fall-12-to-1-7-billion/)
- Secondary sources disagree on Q3 2026 DevEx fees: $363M per [Quartr](https://quartr.com/events/roblox-rblx-q3-2026_ozGBemPh) and $403M per [Securities.io](https://www.securities.io/roblox-q3-revenue-rises-16-as-bookings-fall-12-to-1-7-billion/)
- Roblox Analytics shows each game's ARPDAU, ARPPU, and payer conversion against "similar experience" benchmarks (50th-90th percentile) — [Creator Hub: Analytics](https://create.roblox.com/docs/production/analytics/get-started); [DevForum](https://devforum.roblox.com/t/analytics-similar-experience-benchmarks-broader-access/2210285)
- GameAnalytics 2025 Roblox report: daily ARPPU (per paying user) platform-level 2025 is P25 $0.13, P50 $0.72, P75 $3.00, P90 $9.91, P95 $20.65. Games with 25+ min sessions: P50 $2.12. Games with 0-3 min sessions: P50 $0.48 — [GameAnalytics 2025 Roblox report](https://www.gameanalytics.com/cn/reports/2025-roblox-report)
- Same report, retention: median D1 is 4-11% and median D7 is 0.4-1.8%, depending on session length. Longer sessions retain and monetize better — [GameAnalytics](https://www.gameanalytics.com/cn/reports/2025-roblox-report)
- DevForum anecdote: top games have ARPDAU "far higher than two, even as far up as eight" (unit likely Robux; unsourced) — [DevForum](https://devforum.roblox.com/t/is-it-possible-to-get-very-high-arpdaus/2950843)
- Case: *Hide or Die* (1Coal) hit 1M active users and makes about $45,000/month — [Creator Hub: Economics](https://create.roblox.com/docs/production/monetization/economics)
- Creator Rewards pays 5 Robux per Active Spender per qualifying day ($0.019 at the standard rate) — [DevForum](https://devforum.roblox.com/t/introducing-creator-rewards-earn-more-by-growing-the-community/3777628)

### Inferences (illustrative math, not sourced benchmarks)
- Formula: monthly USD = DAU × ARPDAU (Robux) × 30 × 0.70 × $0.0038.
- 1,000 DAU at 2 Robux ARPDAU: 1,000 × 2 × 30 × 0.7 × 0.0038 = about $160/month.
- 1,000 DAU at 5 Robux ARPDAU: about $400/month.
- 1,000 DAU at 10 Robux ARPDAU (strong): about $800/month.
- Creator Rewards add-on: if 10% of 1,000 DAU are qualifying Active Spenders, that is 100 × 5 × 30 = 15,000 R, or about $57/month.
- The Hide or Die case implies very low per-player money at the "1M active users" scale. That metric is vague (likely monthly, not daily).
- Small games hit the 30,000 R DevEx minimum slowly. At 1,000 DAU × 5 R ARPDAU, it takes about 9 days.

### Gaps
- No official or credible public ARPDAU by genre in Robux or USD. GameAnalytics gives ARPPU but not ARPDAU or payer conversion.
- No public data on revenue per CCU or per visit.

## 4. Earnings distribution

### Takeaway
Creators earned over $1.5B in 2025 (vs $923M in 2024), but the money is extremely concentrated. The top 1,000 creators averaged about $1.3M in 2025, while the median DevEx participant earned about $1,500/year. More than 100 developers earned $1M+ (as of the 12 months to Q1 2025). No public count of $10k+ earners was found.

### Cited Findings
- Total paid to creators: over $1.5B in 2025, up from $923M in 2024 — [Roblox newsroom, Sept 2026](https://about.roblox.com/newsroom/2026/09/global-impact-of-creation-on-roblox); [Roblox newsroom, Dec 2025](https://about.roblox.com/newsroom/2025/12/how-roblox-impacts-the-global-economy)
- Earlier window: over $1B in the 12 months to June 30, 2025 (RDC 2025) — [Roblox newsroom: RDC 2025](https://about.roblox.com/newsroom/2025/09/roblox-rdc-2025)
- Median DevEx participant by period (Roblox):
  - $1,575, 12 months to Dec 31, 2024 — [Roblox 2024 report via search summary](https://corp.roblox.com/newsroom/2025/09/roblox-annual-economic-impact-report)
  - $1,440, 12 months to June 30, 2025 — [Roblox Economic Impact Report, Sept 2025](https://about.roblox.com/newsroom/2025/09/roblox-annual-economic-impact-report)
  - $1,550, 12 months to Dec 31, 2025 — [Creator Hub: Economics](https://create.roblox.com/docs/production/monetization/economics)
  - About $1,500, 12 months to June 30, 2026 — [Roblox newsroom, Sept 2026](https://about.roblox.com/newsroom/2026/09/global-impact-of-creation-on-roblox)
- DevEx participants: 29,000+ (mid-2025), 35,000+ (end 2025), 42,000+ (Sept 2026) — [Sept 2025 report](https://about.roblox.com/newsroom/2025/09/roblox-annual-economic-impact-report); [Economics doc](https://create.roblox.com/docs/production/monetization/economics); [Sept 2026 report](https://about.roblox.com/newsroom/2026/09/global-impact-of-creation-on-roblox)
- Top 1,000 average earnings:
  - $820K (2024 report) — [Roblox Sept 2025 report](https://about.roblox.com/newsroom/2025/09/roblox-annual-economic-impact-report)
  - $1.3M (2025, +50% YoY) — [Creator Hub: Economics](https://create.roblox.com/docs/production/monetization/economics); [heise](https://heise.de/-11168409)
  - A Q3 2025 summary said $1.1M (+40%), a different period — [GameDev.net](https://gamedev.net/news/1555-the-biggest-roblox-creators-earned-an-average-of-13-million-in-2025/)
- Top 100 average $6M; top 10 average $33.9M (Sept 2025 report) — [Roblox report](https://about.roblox.com/newsroom/2025/09/roblox-annual-economic-impact-report); [Outlook Respawn](https://respawn.outlookindia.com/gaming/gaming-news/robloxs-top-developers-average-339-million-in-annual-earnings)
- $1M+ earners: "more than 100 developers earned $1 million or more" in the trailing 12 months (Q1 2025 reporting) — [Kidscreen](https://kidscreen.com/?p=222235); [search summary of Roblox Q1 2025](https://about.roblox.com/newsroom/2025/12/how-roblox-impacts-the-global-economy)
- The "millions of monetizing creators" vs about 35,000 in DevEx — [Creator Hub: Economics](https://create.roblox.com/docs/production/monetization/economics)

### Inferences
- The top 1,000 at about $1.3M average is about $1.3B, nearly all of the $1.5B paid out. Everyone else (41,000+ DevEx users plus millions of non-cashers) shares the remaining few hundred million.
- The median DevEx user (about $1,500/year) is already in the top slice, because reaching DevEx at all needs $114+ of earnings. Most creators never cash out.
- Plan for $0 as the most likely result for any one game. Treat earnings as a hit-driven portfolio.

### Gaps
- No public count of creators earning more than $10K or $100K in 2025/2026.
- No updated 2025/2026 count of $1M+ earners. The latest found is ">100" from early 2025.
- The 2025 10-K (filed Feb 11, 2026) DevEx section was not retrieved.

## 5. Best practices in top games and what is banned or limited

### Takeaway
The official playbook covers starter packs, shops, merchandising, and season passes. Paid random items (loot boxes/spins) are allowed only with exact numerical odds shown, and must be blocked via `PolicyService` (`ArePaidRandomItemsRestricted`) where required. Roblox warns against pushy or urgent sales prompts toward minors. Under-13 users don't see ads. Research finds manipulative designs are still common.

### Cited Findings
- Roblox's "Monetization Foundations" playbook (Aug 2023) covers in-experience items, the shop, merchandising, starter packs, and season passes — [DevForum announcement](https://devforum.roblox.com/t/monetization-foundations-playbook/2569495)
- Developer comments on the playbook: use PolicyService for chance-based items, state discounts/odds/advantages plainly, and show the real bundle saving — [same thread](https://devforum.roblox.com/t/monetization-foundations-playbook/2569495)
- Random items: you must show the actual numerical odds for randomized items bought with Robux or with in-game currency bought with Robux. Odds must add to 100%. Odds boosters must be explained before purchase, and the shown odds must update while boosted — [Creator Hub: Paid random items](https://create.roblox.com/docs/production/monetization/paid-random-items); [Randomized virtual items policy](https://create.roblox.com/docs/production/monetization/randomized-virtual-items-policy)
- If `ArePaidRandomItemsRestricted` is true, the user must not use paid random generators (Robux or Robux-bought currency). Example fix: replace the spin wheel with a direct-buy shop. Restricted users can't trade paid random outcomes either — [Creator Hub: Paid random items](https://create.roblox.com/docs/production/monetization/paid-random-items)
- The docs require transparency on chance-based monetization and advise avoiding "pushy or urgent messages when interacting with minors." PolicyService checks age, location, and platform — [Creator Hub: Monetization](https://create.roblox.com/docs/production/monetization)
- Audit of 82 popular Roblox games: 71.9% had at least one deceptive or manipulative monetization pattern, 51.8% had predatory monetization, and 40.7% had default-to-purchase designs (preliminary) — [Eiger et al., IEEE ConPro 2025](https://ieee-security.org/TC/SPW2025/ConPro/papers/eiger-conpro25.pdf)
- Academic patterns flagged: false hierarchy of options, choice overload, and hidden purchase info — [Song et al., SOUPS 2025](https://www.usenix.org/conference/soups2025/presentation/song)
- Ads are segmented by age: 18+, 13-17, under 13 — [DevForum: New Advertising Policies](https://devforum.roblox.com/t/new-advertising-policies-standards/4527365)
- Regulators are watching: Roblox files policy reports with the NY AG, and there was Senate testimony in Nov 2026 — [NY AG report](https://ag.ny.gov/sites/default/files/social-media-policy-report/2026-q1q2-roblox-corporation-policy-1.pdf); [Senate testimony](https://www.judiciary.senate.gov/imo/media/doc/7ee48461-d814-439c-b127-18439c1095b1/2026-11-17-PM_Testimony_James_ed7bc575-5003-475f-b4bf-6b9a58f4204b.pdf)
- Template-game passes with no legitimate visits are excluded from DevEx — [Creator Hub: DevEx](https://create.roblox.com/docs/production/monetization/developer-exchange)

### Inferences
- Safe core kit for a new game:
  - Cheap starter pack (dev product)
  - VIP and 2x currency/XP game passes
  - Repeatable boosts or restock skips (dev products)
  - Paid private servers
  - Optional subscription
  - Rewarded video for small free boosts
- Gate any spin/egg/crate behind PolicyService, show exact odds, and build a direct-buy fallback.
- Using R15-only avatars costs little and unlocks the +42% US-adult rate.

### Gaps
- The playbook's own concrete numbers (pricing tiers, conversion) were not retrieved.
- No official benchmark found on uplift from starter packs, 2x passes, or VIP.
- The exact under-13 purchase rules (beyond PolicyService and the no-ads rule) were not found in official text.
