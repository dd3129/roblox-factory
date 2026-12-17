---
name: roblox-idea-scout
description: Find what Roblox game idea is worth building right now. Researches live trends (rising genres, new hits, crowded copycat markets), scores candidate ideas on a fixed rubric, and returns the top 3 original game concepts a tiny team can ship in weeks. Use for "what should we build next", "what's hot on Roblox", "is X a good idea", "scout ideas", or /roblox-idea-scout.
---

# Roblox idea scout

Goal: pick the next game for this repo using fresh data, not memory.
Output is for a non-coder: plain words, bullets, tables, short lines.

## Hard rule: original games only

- OK: reuse a proven game *type* or loop (collect, grow, upgrade, trade, survive together).
- Not OK: a specific game's name, characters, art, UI layout, item list, map, code or leaked files.
- Every concept you propose must have its own theme, name and items.
- Never propose a reskin of one named game. Name hits only as evidence of a trend.

## Steps

1. **Read past work first.**
   - `reports/*.md` and `ideas/*.md` (if they exist) so you don't repeat old ideas or rejected ones.
2. **Gather live data (run searches in parallel; use web search, date everything).**
   - Top games now and 90 days ago: Roblox Charts, RoWatcher, Statroblox, RoMonitor, Rolimons.
   - Games launched in the last 90 days that broke into the top 100: how fast, team size.
   - Rising vs falling genres: Roblox newsroom / Replay posts, Deconstructor of Fun, DevForum, gaming news.
   - Copycat crowding: search Roblox for the trend's keyword; count copies and how many players the #2 copy has.
   - Platform rule changes in the last 6 months (discovery, age ratings, monetization, payouts).
3. **List 8-12 candidate ideas.** Each: genre, core loop in 1 line, original theme, social hook.
4. **Score each idea 1-5 on this rubric:**

| Criterion | 5 means | Weight |
|---|---|---|
| Trend | Genre rising for 3+ months, not a one-week meme | x2 |
| Room | Few copies, or the leader is weak/old | x2 |
| Returns | Built-in reason to come back daily (offline growth, timed restock, events) | x2 |
| Build size | Tiny team ships first version in 2-4 weeks | x2 |
| Money fit | Natural things to sell (boosts, VIP, skips) without being pushy to kids | x1 |
| Adult appeal | Appeals to 13+ / 18+ too (higher payout rate for US 18+) | x1 |
| Copy risk | Clearly original; no one could say it's a copy | x2 (score 1 = drop the idea) |

5. **Pick the top 3.** Kill any idea with Copy risk = 1.
6. **Save** to `ideas/YYYY-MM-DD idea scout.md` with: date, data sources with links, score table, top 3 concepts.
   - Each concept: name, one-line pitch, core loop, what makes it different, what to sell, first-version feature list (max 6 items), biggest risk.
7. **Reply in chat** with only: top 3 table (name, pitch, score) and a 1-line recommendation. Point to the saved file.

## Rules

- Every number needs a date and source link. Mark third-party tracker numbers as such.
- If data is thin or older than 60 days, say so in one line.
- Prefer slow-burn genres over meme spikes: Roblox recommends games by 28-day return visits.
- Don't commit. Suggest a commit message at the end.
