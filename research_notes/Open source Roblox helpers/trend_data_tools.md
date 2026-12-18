# Trend data tools for picking Roblox ideas

Researched 2026-12-18. "Tested" = I called it live from this Mac on 2026-12-18 (no login).

## Short answer

- Roblox's own public endpoints still work without login and give everything we need for today (players now, visits, favorites, likes, chart lists).
- Roblox does NOT keep history for us. We must snapshot daily ourselves, or borrow history.
- Best free history: **RoWatcher** CSV (daily avg/min/max players, up to 730 days, CC BY 4.0, no key).
- No serious open-source tracker exists (all GitHub repos are 0-1 stars). Build our own: ~80 lines of Node.
- No useful Kaggle/HuggingFace history dataset exists.

## 1. Roblox's own public endpoints (no login)

| Endpoint | Gives | Tested 2026-12-18 | Verdict |
|---|---|---|---|
| `GET https://apis.roblox.com/explore-api/v1/get-sorts?sessionId=<uuid>&device=computer&country=all` | Chart lists: `top-trending` (98 games), `up-and-coming` (96), `top-playing-now` (99), `fun-with-friends` (97), `top-revisited` (92). Each game: universeId, name, playerCount, up/down votes, genreL1, maturity | Works. Page 2 via `nextSortsPageToken` | **KEEP** – this is the Charts page; one call = 5 ranked lists |
| `GET https://apis.roblox.com/explore-api/v1/get-sort-content?sessionId=<uuid>&sortId=top-trending&device=computer&country=all` | One chart list. Roblox's own text: "largest relative increase in daily active users over the past week" | Works | **KEEP** |
| `GET https://games.roblox.com/v1/games?universeIds=<up to 50, comma list>` | playing, visits, favoritedCount, created, updated, maxPlayers, genre_l1/genre_l2, creator | Works. Max 50 ids (51 = error code 9 "Too many universe IDs") | **KEEP** – core daily snapshot |
| `GET https://games.roblox.com/v1/games/votes?universeIds=...` | upVotes, downVotes | Works | **KEEP** |
| `GET https://games.roblox.com/v1/games/{id}/favorites/count` | favoritesCount | Works (also in the call above, so skip) | SKIP – duplicate |
| `GET https://apis.roblox.com/universes/v1/places/{placeId}/universe` | placeId to universeId | Works | **KEEP** – needed to convert game links |
| `GET https://apis.roblox.com/search-api/omni-search?searchQuery=<words>&sessionId=<uuid>&pageType=all` | Search results with playerCount, votes, creator | Works | **KEEP** – lets us count copycats of a keyword |
| `GET https://games.roblox.com/v1/games/list` (old Discover list) | — | Dead: HTTP 404 | SKIP – replaced by explore-api |
| Open Cloud (API key) | Only YOUR OWN games' data | Not tested | MAYBE – later, for our own game's stats |

Rate limits (tested + sources):
- games.roblox.com header on 2026-12-18: `x-ratelimit-limit: 300, 300;w=60` = **300 calls per minute per IP**. Plenty: a daily run needs ~10 calls.
- Explore/search: no limit header seen. Keep it to a few calls a day.

What changed recently:
- 2026-04-15 DevForum "Data Stewardship Principles & Cookie-based API Update": Roblox is "progressively reducing" scraping, removing unauthenticated access on many endpoints (badges, groups, friends, marketplace). Says web APIs are "for humans only" and "not recommended for production". Game-stats endpoints not named. https://devforum.roblox.com/t/roblox-data-stewardship-principles-cookie-based-api-update/4579220
- 2026-09-30 DevForum "API Rate Limit Tuning", effective after Oct 19: cuts for badges, inventory, users (e.g. users-api 1,000 to 100/sec). **games-api and explore-api NOT included.** https://devforum.roblox.com/t/api-update-api-rate-limit-tuning/4906160
- Risk: these endpoints are undocumented and Roblox is tightening. Expect one to break someday. Keep a fallback (RoWatcher/Rolimons).

Terms:
- roblox.com/robots.txt (read 2026-12-18): does not block `/games`, `apis.`, or `games.` paths; blocks `/badges/`, `/reports/`, etc.
- Could NOT verify Roblox Terms of Use wording on scraping (page is JavaScript; search didn't surface the clause). Stay small: one run a day, no user data, honest User-Agent.

## 2. Third-party stats sites

| Site | Free | Paid | Terms / robots | Verdict |
|---|---|---|---|---|
| **RoWatcher** https://rowatcher.com/developers | Public API, no key: 500 calls/day/IP; free key: 1,000/day. CSV history: `/api/v1/games/{universeId}/history.csv?days=N` (daily playing avg/min/max, up to 730 days). `/api/v1/games` list includes ccuDelta24h, breakoutScore, revenue estimate, 7-day CCU history | Not checked | robots.txt says scripted calls "welcome within its rate limits, including internal commercial research". CSV is CC BY 4.0: credit "RoWatcher (rowatcher.com)" + link. Tested CSV on Adopt Me: works | **KEEP** – free history + backfill |
| **Rolimons** `https://api.rolimons.com/games/v1/gamelist` | One call = 8,249 games with name + players now (tested). Keyed by placeId | No | No published terms found. robots: `Crawl-delay: 2`. Unofficial wrapper (roli crate) warns heavy use can get your IP banned | **MAYBE** – great 1-call "every game with players" list; call max a few times/day |
| **Statroblox** https://statroblox.com/pricing | Website: live stats, 30 days history, full history for 3 games | Pro $9/mo or $69/yr: API + CSV export + full history + revenue estimates | robots.txt disallows `/api/` for crawlers. No free API | **MAYBE** – $69/yr if we want revenue estimates; skip for now |
| **Rotrends** rotrends.com | Website only (no API found) | Not checked | robots.txt blocks ClaudeBot/anthropic-ai and `ai-train=no`. I did not read further | **SKIP** – blocks us; don't scrape |
| **RoMonitor Stats** romonitorstats.com | Unknown | Unknown | Cloudflare challenge blocks automated access; no API docs found | **SKIP** – can't verify anything |
| **Bloxodes** https://bloxodes.com/stats | Website + monthly "Top 100" reports (e.g. Nov 2026) | Not checked | robots disallows `/api/` | MAYBE – read the monthly reports by hand |
| **Apify "Roblox Game Scraper"** https://apify.com/justfeel/roblox-game-scraper | — | Paid per run | Wraps the same public endpoints | SKIP – we can call them free |

## 3. Open-source trackers on GitHub

All checked 2026-12-18 via GitHub API. None are mature. Stars = 0-1 except one suspicious repo.

| Repo | Stars | Last push | License | What it does | Verdict |
|---|---|---|---|---|---|
| https://github.com/BoBlaire/roblox-ccu-tracker | 0 | 2026-12-16 | none | Python stdlib, SQLite, 15-min polling, local dashboard, imports RoWatcher history, bot-traffic score | **MAYBE** – best design to copy ideas from; no license = can't reuse code |
| https://github.com/Sirrseals03/roblox-trend-tracker (was Smoove061) | 1 | 2026-12-18 | none | Hourly GitHub Action logs every game >= 300 CCU with genre + trend signals | **MAYBE** – good idea (commit data to repo); no license |
| https://github.com/mxvnns/mxf-ccu-log | 0 | 2026-12-18 | none | GitHub Action every 15 min, JSON, ~90-day window | MAYBE – same pattern, simpler |
| https://github.com/Chawewo/robloxPopularityTracker | 0 | 2026-12-18 | none | Python + GitHub Pages; monthly CSV of games >= 500 players, from Rolimons | MAYBE – shows Rolimons route |
| https://github.com/ibrahiimmuhamud/roblox-experience-tracker | 0 | 2026-12-18 | none | CLI, every 6 h via Actions, "momentum" report | SKIP – no edge over own build |
| https://github.com/Geethann/roblox-game-tracker | 0 | 2026-12-11 | none | Cloudflare Worker, 1,500 games, CSV export | SKIP – heavier than needed |
| https://github.com/tangpoko/bloxradar-site | 0 | 2026-11-23 | none | Code for bloxradar.net, 10-min polling | SKIP |
| https://github.com/jackzhouqd/roblox-game-stats | 0 | 2026-09-13 | MIT | One-file CLI, live stats only, no history | SKIP – no history |
| https://github.com/dinevolence/roblox-stats-tracker | 1 | 2026-09-03 | MIT | Game + group stats tracker | SKIP – not checked in depth |
| https://github.com/mmegasuporte/roblox-experience-pulse | 70 | 2026-12-18 | none | SEO-style title "2026: No API Key Needed" | **SKIP – do not run.** Stars vs. zero-star peers + keyword title look like a fake/bait repo (common malware pattern). Not verified either way |

Takeaway: everyone uses the same 2-3 public endpoints + GitHub Actions. Copy the pattern, write our own.

## 4. Open datasets

| Dataset | Updated | License | Gives | Verdict |
|---|---|---|---|---|
| https://huggingface.co/datasets/sajuworlds/roblox-by-the-numbers | 2026-12-09 | CC BY 4.0 | Top 40 games snapshot 2026-11-10: players, visits, maturity label, every game pass + price | **KEEP** – handy for "what to sell, at what price" |
| https://huggingface.co/datasets/ihhereanth/Roblox_Games | 2026-05-04 | CC BY 4.0 | <1K games, one snapshot + genre summary | SKIP – old, no history |
| https://huggingface.co/datasets/hexbuild/roblox-top-games-visuals-2026 | 2026-11-26 | not checked | Top game visuals (thumbnails?) | MAYBE – not opened |
| Kaggle | — | — | No Roblox game-history dataset found | SKIP |
| Statista charts | — | paywall | Headline only | SKIP |

## 5. Idea-generation / game-design tools

| Tool | Stars | Last update | License | Gives | Verdict |
|---|---|---|---|---|---|
| https://github.com/Roobyx/awesome-game-design | 737 | 2026-12-04 | CC BY 4.0 | Big curated list: GDD templates, design books, tools | **KEEP** – the one well-kept resource |
| https://github.com/tom-schultz/game-mechanic-database (itch: katnamag.itch.io/game-mechanic-database) | 10 | 2023-09-17 | MIT | Playable mechanics with tunable settings (Godot) | MAYBE – inspiration for loops; stale |
| https://github.com/wanghaisheng/openagenticgame-gdd | 38 | 2026-03-16 | unclear (NOASSERTION) | Markdown GDD template built for AI agents, 8 game types | **KEEP** – fits our agent flow; copy structure, not text, until license is clear |
| https://github.com/itoleck/gamedev-designdoc-template | 0 | 2026-12-15 | none | GDD form that outputs an AI build prompt | MAYBE – idea only |
| https://github.com/kosinaz/game-design-document-template-for-beginners | 43 | 2020-06-09 | MIT | Beginner GDD with tips | MAYBE – simple, old |
| LLM "game idea generator" repos (GitHub search) | 0 | 2025-2026 | none | Toy bots | SKIP – our scout skill already does this better |

No open "Roblox mechanics database" or good LLM ideation prompt kit found. Our own skill rubric is already stronger than what's out there.

## 6. Build our own daily tracker

Plan (fits the Node app in `app/`):
1. Once a day: `get-sorts` (+ page 2) to get the 5 chart lists, ~480 games.
2. Add our watchlist (games/keywords we care about).
3. `games/v1/games` in batches of 50 + `games/v1/games/votes` = ~20 calls.
4. Append rows to `data/snapshots/YYYY-MM-DD.csv`.
5. New game on the list? Backfill its history from RoWatcher CSV (credit them).
6. Weekly report: biggest 7-day / 28-day gain in players, new games < 90 days old in top lists, copy count per keyword via `omni-search`.

Note: `playing` is a single moment. Run at the same UTC hour daily, or use RoWatcher's daily avg.

Sketch (Node 18+, no packages; not run yet):

```js
// app/lib/track.mjs  — run once a day
import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
const UA = { 'User-Agent': 'roblox-factory-tracker/0.1' };
const get = async (u) => (await fetch(u, { headers: UA })).json();
const sid = randomUUID();

const lists = await get(`https://apis.roblox.com/explore-api/v1/get-sorts?sessionId=${sid}&device=computer&country=all`);
const rank = {};
for (const s of lists.sorts) (s.games || []).forEach((g, i) => (rank[g.universeId] ??= {})[s.sortId] = i + 1);

const ids = Object.keys(rank);
const rows = [];
for (let i = 0; i < ids.length; i += 50) {
  const batch = ids.slice(i, i + 50).join(',');
  const [info, votes] = await Promise.all([
    get(`https://games.roblox.com/v1/games?universeIds=${batch}`),
    get(`https://games.roblox.com/v1/games/votes?universeIds=${batch}`),
  ]);
  const v = Object.fromEntries(votes.data.map((x) => [x.id, x]));
  for (const g of info.data) rows.push([
    new Date().toISOString(), g.id, JSON.stringify(g.name), g.playing, g.visits, g.favoritedCount,
    v[g.id]?.upVotes, v[g.id]?.downVotes, g.genre_l1, g.created.slice(0, 10),
    rank[g.id]['top-trending'] ?? '', rank[g.id]['up-and-coming'] ?? '', rank[g.id]['top-playing-now'] ?? '',
  ].join(','));
  await new Promise((r) => setTimeout(r, 500)); // be gentle
}
const day = new Date().toISOString().slice(0, 10);
fs.mkdirSync('data/snapshots', { recursive: true });
fs.writeFileSync(`data/snapshots/${day}.csv`,
  'ts,universeId,name,playing,visits,favorites,up,down,genre,created,rank_trending,rank_upcoming,rank_top\n' + rows.join('\n'));
```

Scheduling: macOS `launchd`/cron on this Mac, or a GitHub Action that commits the CSV (the pattern every repo above uses).

## What I could not verify

- Roblox Terms of Use exact clause on scraping/automated access.
- Official rate limits for explore-api and search-api (no header returned).
- RoMonitor Stats: any API or terms (Cloudflare blocks automated reads).
- RoWatcher paid tiers and full terms page (JavaScript page; read developers page + robots.txt only).
- Rolimons official API terms (none published that I found).
- Whether the GitHub trackers actually run today (did not run any code).
- Third-party summary claim (The Frontier) of a "99% cut" in web API limits: not matched by Roblox's own table for games endpoints.
