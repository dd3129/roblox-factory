## Quick Council Verdict

### Problem
- Pick the numbers for the Noodle Market quit rule: "After N players try it, if fewer than X% come back the next day, stop — no fixing."
- D1 = the share of players who come back the next day.
- Also set: a grey-zone rule, a time limit, and a second check.

### Panel
- Kahneman (decision bias; domain seat, 1.5x vote weight)
- Munger (mental models, money)
- Aurelius (discipline, commitment)

### Chairman
- **Split on N only (500 vs 300). You choose N.** Everything else is agreed.
- The math backed the 500 side on cost; the 300 side was right that 300 rarely kills a good game.
- Both sides lock the rule before launch. That matters more than which N you pick.

### Recommended Action
Agreed rule (all 3 members):

| Part | Rule |
|---|---|
| Who counts | New players from ads who actually played (past first screen) |
| Stop | D1 under 15% → stop. No fixing. |
| Go | D1 of 20% or more → keep going |
| Grey zone | 15–19.9% → one retest only (see below) |
| Retest | Same N of new players, same game. Only crash or lost-save fixes. No new features. |
| Retest result | Judge both batches together: 18% or more → go; under 18% → stop. No third try. |
| Time limit | 14 days from first ad to reach N. Not reached → stop. |
| Second check | Typical (median) first play under 5 min → stop, even if D1 is good. |
| Likes % | Watch only. Never used to save the game. |
| Locking | Write, date and sign before launch. Never edit after. |

Notes on choices where members differed slightly:
- Retest bar 18%: 2 of 3 (Kahneman, Aurelius). Munger wanted 20%.
- 14 days: 2 of 3. Aurelius wanted 21.
- Session floor: 2 of 3 used median under 5 min. Aurelius wanted average under 8 min.

### Kill Criteria
- If Noodle Market's core loop (cook, sell, upgrade, save) does not run without errors by 2027-01-27, the verdict is invalidated and we should stop and review the plan before buying any ads.
- If the first $50 of ads has not brought 300 real players by 2027-03-01, the verdict is invalidated and we should re-pick N with the real cost per player.
- If D1 is under 15% after N players by 2027-03-31, the verdict is invalidated for Noodle Market and we should drop it — no fixing.

### Concrete Next Step
Sign and date the quit rule card below by 2026-12-19.

### Acceptable Compromises (optional)
- Pick 500 but cap retest spend at $50 total.
- Pick 300 but keep the 14-day limit (not 21), so a weak game can't hang on.

### Positions
| Member | N | Stop | Go | Grey zone | Time | Second check |
|---|---|---|---|---|---|---|
| Kahneman | 500 | <15% | ≥20% | +500 same game; all 1,000 ≥18% | 14 days | median <5 min = stop |
| Munger | 500 | <15% | ≥20% | +500 same game; all 1,000 ≥20% | 14 days | median <5 min = stop |
| Aurelius | 300 | <15% | ≥20% | +300 same game; all 600 ≥18% | 21 days | average <8 min = stop |

### Consensus
- Stop under 15%. Go at 20%+.
- One grey-zone retest, same game, bug fixes only.
- No new features to "save" a failing game.
- A hard time limit.
- A play-time floor.
- Likes never rescue the game.
- Lock the rule before launch.

### Vote Tally
- Weight total 3.5; win needs 2.33.
- N = 500: 1.875 (Kahneman 1.125, Munger 0.75). Did not clear.
- N = 300: 0.75 (Aurelius).
- Result: **Split on N.** All other parts agreed.

### Key Disagreement
**N = 500 vs N = 300**

| | N = 500 | N = 300 |
|---|---|---|
| Best argument | Error range about ±3 points vs ±4. Fewer false grey-zone results. With "no fixing", a cleaner read is worth it. | Already enough: a truly good game (20% D1) reads under 15% only ~1.5% of the time. Grey retest catches close calls. Faster answer. |
| Cost | ~$5–18 (retest total ~$10–36) | ~$3–11 (retest total ~$6–22) |
| Weak spot | Takes longer to fill in 14 days | 300 can't reliably tell 15% from 20%, so more retests |

Which math held up:
- Error range: ±3 at 500 and ±4 at 300 are correct. Munger's ±1.5–2 was too small.
- Cost: 1,000 players fit your $50–100 budget. Aurelius's "too expensive" point was wrong.
- Aurelius's "300 rarely kills a good game" (~1.5%) is correct.
- Net: cost doesn't force 300. Pick 300 only if speed matters more to you than a cleaner read.

### Follow-Up
- Re-run the council after real D1 data (target March 2027).
- Log real cost per player from the first ad run. Use it to check the budget.

---

### Session Metadata
```
schema_version: 1
mode: quick
panel_size: 3
rounds_run: 2
enforcement_calls: 0
enforcement_breakdown: none
tools_used: yes
input_tokens_estimate: ~unknown
output_tokens_estimate: ~unknown
duration_seconds: ~unknown
provider_count: 2
fallbacks_triggered: none — panel routed Claude-only because Codex (OpenAI) is not logged in
```

## Quit rule (ready to sign)

**Noodle Market quit rule — locked before launch. Never edit after.**

1. **N = ___ (500 or 300 — your choice)** new ad players who actually play.
2. Deadline: reach N within **14 days** of the first ad. Not reached → **stop**.
3. Check D1 (players who come back the next day):
   - Under **15%** → **stop. No fixing.**
   - **20% or more** → **keep going.**
   - **15–19.9%** → grey zone, go to step 4.
4. Grey zone: buy **N more** new players. Same game. Only crash or lost-save fixes.
   - Both batches together **18% or more** → **keep going.**
   - Under **18%** → **stop.** No third try.
5. Typical (median) first play under **5 minutes** → **stop**, even if D1 is good.
6. Likes %: watch only. Never saves the game.
7. Someone else reads the numbers out to me.

Signed: ____________  Date: ____________
