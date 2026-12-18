# Council verdict: which games, in what order (2026-12-18)

> **In short**
> 1. Keep: **Noodle Market** (build + launch 1st) and **Convoy** (small test version now, full game only if it passes).
> 2. Drop: **Deep Cast** (5 of 5 agree). Park: **Hatch & Grow** and **Reverse Defense** (council split; neither gets built now).
> 3. Order: 4 of 5 say Noodle first; 1 says Convoy first. Not the 2/3 weighted win needed, so **you decide**. Our pick: Noodle first.
> 4. Max live: **2 games** (5 of 5 agree). Third slot opens only after one game passes.
> 5. Rule: never kill a game on one ad test. Retest 15–25% "come back next day" results. Also check day-7 return and play time.
> 6. Next step: pick the order and write down your guesses (build weeks, % who come back next day) for both games by **2026-12-20**.

## Council Verdict

### Problem
- Are these 5 Roblox games right for the AI factory to build, and in what order?
- Goal: a hit. Copy proven play closely; own name, art, characters, items.
- Team: you + Claude Code agents. Max 3 live. ~$50–100 ads per game.
- Candidates: Convoy run, Midnight Noodle Market, Hatch & Grow, Deep Cast, Reverse Defense.
- Decide: keep/drop each, order, what runs side by side, what is missing.

### Council Composition
- Mode: full (3 rounds; round 2 hid who said what).
- Members: Sun Tzu (market choice, 1.5x vote), Munger, Kahneman, Torvalds, Taleb.
- Why: market timing, cost of each bet, bias check, build reality, risk of ruin.

### Chairman
- Chairman: Claude (Anthropic · claude-opus-5-5). Assigned by the session runner.
- Shares a provider with 3 members (Sun Tzu, Kahneman, Taleb).

### Provider Routing
| Member | Provider | Model |
|---|---|---|
| Sun Tzu | Anthropic | default subagent |
| Kahneman | Anthropic | default subagent |
| Taleb | Anthropic | default subagent |
| Munger | OpenAI Codex | gpt-6.3-astra |
| Torvalds | OpenAI Codex | gpt-6.3-astra |

- Fallback: Munger and Torvalds first tried openai/gpt-5.4. It was rejected on the ChatGPT account, so they ran again on gpt-6.3-astra.

### Acceptable Compromises
- Noodle has a smaller ceiling than Convoy. We trade upside for a fast, cheap first test of the whole factory.
- Convoy ships as a small test version (one truck, one town, one night) first. It may feel thin and test worse than the full game would.
- Only 2 live games. Fewer shots, but each gets weekly updates and your attention.
- Hatch and Reverse Defense are parked. If garden or twist-defense games come back, we may be late.
- Nobody looked for new ideas beyond the 5 given. A better game may exist.

### Kill Criteria
- If Noodle is not live with ad players by **2027-01-29**, our build-time guesses are wrong: stop new games and fix the factory first.
- If the Convoy test version (drive + one night with 4 players, works on phone) is not playable by **2027-01-08**, park Convoy and put all effort on Noodle.
- If Convoy's test version scores under 15% "come back next day" on two tests by **2027-02-26**, do not build the full Convoy.
- If Noodle scores under 15% "come back next day" on two tests (and day-7 return and play time are also weak) by **2027-02-26**, drop it and open the slot.
- If you cannot play both games yourself every week by **2027-01-15**, cut to one game in progress.
- If "co-op road-trip survival" drops off the rising lists by **2027-01-31**, stop Convoy work after the test version.

### Concrete Next Step
- Pick the order (our pick: Noodle first) and write your guesses for both games (build weeks, % who come back next day) by **2026-12-20**.

### Unresolved Questions
- **What the council does not know:**
  - Can the factory ship a whole game? It has never done it. Every build-time guess is untested.
  - Do ad players act like players Roblox recommends? Probably not. Unknown by how much.
  - How many players does $50–100 really buy? It may be under 300.
  - Do the rising trends last until our launch? Tracker data lags 1–2 weeks.
  - Can AI make Convoy's enemies and driving feel good?
  - Is there a better game than these 5? Nobody checked "co-op racing" or other ideas.
- **Needed from you:**
  - Order: Noodle first or Convoy first?
  - How many hours a week can you play-test?
  - Hatch: park or drop? Reverse Defense: park or drop?

### Recommended Next Steps
1. Build Noodle (aim 2–3 weeks; plan for 4–5). Let friends run one stall together.
2. Same week: start the Convoy test version (one truck, one town, one night, up to 4 players).
3. Before Noodle launch: have 2–3 Saturday updates ready to go.
4. Add tracking: first-minute drop-off, come back next day, day 7, play time, friend invites.
5. Add safety: off switch, save-data backups, undo a bad update, cheat guard.
6. Check real cost per player on the first ad test before planning the next.
7. When one game wins: freeze new builds; put everything into weekly updates.
8. Ask the idea scout for 1–2 fresh ideas (e.g. co-op racing) to fill the reserve slot.

### Consensus & Agreement
- Keep Noodle and Convoy (5 of 5).
- Drop Deep Cast (5 of 5).
- Max 2 live; third slot stays empty until one passes (5 of 5).
- Never kill on one noisy ad test (5 of 5). At ~400 players, 17% has about ±4 points of noise.
- The real edge is the weekly-update machine, not the game pick.
- Test Convoy small before the full build (all 5, incl. Munger's "one truck, one town, one night").
- Order: 4 of 5 say Noodle first. Not a formal win (see tally).

### Vote Tally
- `noodle first, convoy slice — 3.375 (Sun Tzu [1.5× domain, med → 1.125], Kahneman [med → 0.75], Torvalds [med → 0.75], Taleb [med → 0.75])` — did not clear 3.667
- `convoy first — 0.75 (Munger [med → 0.75])`
- W_total 5.5 · threshold 3.667 · **no option carries → escalated to you**
- Why it missed: every member voted "medium" confidence, so even 4 of 5 fell short.
- Side votes (head count):

| Question | Result |
|---|---|
| Deep Cast | Drop 5/5 |
| Max live | 2 — 5/5 |
| Hatch & Grow | Park 3 (Munger, Torvalds, Taleb) vs drop 2 (Sun Tzu, Kahneman) |
| Reverse Defense | Drop 3 (Munger, Torvalds, Taleb) vs park 2 (Sun Tzu, Kahneman) |

### Key Insights by Member
- **Sun Tzu**: The edge is a machine that ships a Saturday update in a day. Big studios can copy a game, not your speed.
- **Munger**: Your scarce thing is attention, not code. Convoy brings friends in for free, which matters on a $100 budget.
- **Kahneman**: All examples are winners, so upside is overstated. First-time builds run 1.5–2x late; plan Noodle 4–5 weeks, Convoy 8–12.
- **Torvalds**: Build order and launch order can differ. Start the hard Convoy test now; launch Noodle first.
- **Taleb**: Each test costs little; a hit pays a lot. Danger is a hit that crashes in public with no backups or off switch.

### Points of Disagreement
- **Order**: Noodle first (4) vs Convoy first (1).
- **How much safety work up front**: Taleb wanted most effort on reusable safety tools. Munger and Torvalds said build games first; reuse after two games.
- **Convoy test length**: 2-week slice (Sun Tzu, Taleb) vs a few days of prototype then decide (Torvalds, Munger). Munger and Torvalds warned a too-thin slice could kill a good idea.
- **Hatch**: park, launch without trading (3) vs drop, garden wave is over (2).
- **Reverse Defense**: drop (3) vs park behind a 1-week fun test (2).

### Minority Report
- **Munger — Convoy first.**
  - Highest upside of the 5; proven demand and rising.
  - Players invite friends, so it spreads without more ad money.
  - Hardest parts (driving, fighting, 4-player) should be tested first, not last.
  - Agreed launch can still go to whichever game passes play-testing first.
- Strongest pushback: Convoy may land after the trend peaks, and the team has never shipped.

### Epistemic Diversity Scorecard
- Perspective spread: 4/5 — market, money, bias, build, risk all covered.
- Provider spread: 3/5 — 2 providers (3 Anthropic, 2 OpenAI).
- Evidence mix: ~25% empirical / 20% mechanistic / 35% strategic / 0% ethical / 20% heuristic.
- Convergence risk: Medium — all stuck to the 5 given ideas and leaned on the same tracker data.

### Follow-Up
After acting on this verdict, revisit: Was this verdict useful? Was the recommended action taken? What happened?

---

### Session Metadata
```
schema_version: 1
mode: full
panel_size: 5
rounds_run: 3
enforcement_calls: 0
enforcement_breakdown: none
chairman_failed_fallback: no
tools_used: yes
input_tokens_estimate: ~unknown
output_tokens_estimate: ~unknown
duration_seconds: ~unknown
provider_count: 2
fallbacks_triggered: munger→openai/gpt-5.4 (rejected, rerun on codex default gpt-6.3-astra), torvalds→openai/gpt-5.4 (rejected, rerun on codex default gpt-6.3-astra)
```
