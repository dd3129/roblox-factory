---
name: roblox-deep-research
description: Deep research on any Roblox business or dev question (tools, monetization, discovery, rules, a genre, a competitor, a launch result). Splits the question into topics, researches them in parallel with sources, and writes a short plain-words report to reports/. Use for "deep dive", "research", "look into", or /roblox-deep-research about anything Roblox.
---

# Roblox deep research

Reader is a non-coder: plain words, bullets, tables, short lines, lead with the answer.

## Steps

1. **Check past work.** List `reports/` and `research_notes/`. If the topic was covered, build on it and only research what's new or older than 60 days.
2. **Pick a title**: 3-6 words, sentence case, letters/numbers/spaces only, not already used.
   Create `research_notes/<title>/`.
3. **Split the question into 3-5 non-overlapping topics.**
   Common Roblox splits: tools/workflow, genres/trends, money, getting players, rules/legal, costs/odds.
4. **Research all topics in parallel** with the Agent tool (`general-purpose`, all in one message). Tell each researcher:
   - the exact topic and 3-6 key questions
   - sources to prefer: create.roblox.com/docs, Roblox DevForum, Roblox newsroom / investor reports, RoWatcher, Statroblox, RoMonitor, Deconstructor of Fun, news
   - date every number; mark third-party data; note what it could not find
   - save notes to `research_notes/<title>/<topic>.md` with a source link per claim
5. **Write the report** (one more agent, or yourself if short) to `reports/<title>.md`:
   - 3-5 line answer at top
   - one section per topic, bullets + tables, source links
   - flag conflicts between notes and resolve them by checking the source
   - "Bottom line" + numbered "Next steps" at the end
6. **Reply in chat**: 5-8 bullets max + file path + suggested commit message. Don't commit.

## Rules

- Original games only: research genres and mechanics, never how to clone a specific game's name, art, code or content.
- Numbers need dates and sources. Say plainly when something isn't known.
