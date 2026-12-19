# Roblox Game Factory

A small team of AI agents that plans, builds and tests Roblox games. You run it from a dashboard on your own computer.

## How a game gets made

Read each row left to right. **Yellow boxes are you.** Agents do the numbered steps.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/diagrams/1-workflow-dark.svg">
  <img alt="Three rows. Plan: you ask, find ideas, you pick, write the plan. Build: you start, split the work, build it, test it. Check and launch: you review, you publish, watch numbers, improve it." src="docs/diagrams/1-workflow-light.svg" width="100%">
</picture>

- **The Build row repeats.** A plan has steps, such as M0, M1 and M2. After your review, you start the next one.
- **Already have a plan?** Put it in `reports/`, click **+ New game** and pick it. That skips steps 1 and 2.

## How one job runs

Every button you click turns into a job. Follow the arrows around.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/diagrams/2-one-job-dark.svg">
  <img alt="A loop: you, dashboard, job line, agent. The agent works in the game folder and Roblox Studio. Results come back to you as reviews, questions, new jobs and notes." src="docs/diagrams/2-one-job-light.svg" width="100%">
</picture>

- **One build job per game at a time**, so two agents never change the same game at once. A planning or research job can run beside it.
- **It waits for you when it has to.** If a job fails twice or has a question, that game's build stops until you act.
- **Two agents at most** across all games. You can change this in Settings.

## The six agents

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/diagrams/3-agents-dark.svg">
  <img alt="Lead splits the work. Scout pitches games. Designer writes the plan. Builder writes the code. Tester plays it. Liveops reads the live numbers." src="docs/diagrams/3-agents-light.svg" width="100%">
</picture>

**The planning agents do real research first.** Scout and Designer use the Roblox research skills in `.claude/skills/`, with live data and sources. Builder and Tester just follow the plan.

**Agents are told never to** publish, spend money, change prices or message players. Those are your jobs.

## What is in this project

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/diagrams/4-parts-dark.svg">
  <img alt="Six parts: start buttons, research, the dashboard, agent rules, the new game kit, and a folder for each game." src="docs/diagrams/4-parts-light.svg" width="100%">
</picture>

**`studio/` is not in this repo.** It stays on your computer, and each game in it has its own separate git folder.

## More detail

Click a line to open it.

<details><summary><b>▶️ Start it</b></summary>

1. Open Roblox Studio and the game's place.
2. Double-click `Start Factory.command`. To leave it running with the lid closed, use `Night Mode.command` and plug in the charger.
3. Open http://localhost:4317.

Keep the Terminal window open. Closing it stops the factory.

</details>

<details><summary><b>🎮 Make a new game</b></summary>

1. **Games > + New game.** Type a name and pick a plan if you have one.
2. In Roblox Studio: **File > Save to Roblox As**. Use the same name and keep it private.
3. On the game's page: **Find open windows**, then **Use "…"**.
4. In Studio: **File > Experience Settings > Security**. Turn on **Enable Studio Access to API Services** and click **Save**.
5. If the game has a lobby, make that place too.
6. Click **Start building** last.
7. Check **Home** and **Review** for anything waiting for you.

Want it done for you? Open Claude Code in this folder and say **"set up my new game"** before step 6.

</details>

<details><summary><b>🖥️ Where to look in the dashboard</b></summary>

| Page | What it is for |
|---|---|
| Home | What needs you now: questions, to-dos, finished work |
| Lead & team | Chat with any agent |
| Tasks | Every job: waiting, working, done |
| Review | Screenshots to approve or send back |
| Games | One page per game, with the Start building button |
| Pitches | New game ideas |
| Live numbers | Players and likes after launch |

</details>

<details><summary><b>💬 Dashboard or Claude Code?</b></summary>

| Job | Where |
|---|---|
| Build, change or test a game | Dashboard |
| Approve work, answer questions | Dashboard |
| Deep research or a long plan | Claude Code, in this folder |
| Fix or improve the factory itself | Claude Code, in this folder |

Don't change the same game in both at once.

</details>

<details><summary><b>🎨 Change these pictures</b></summary>

Edit the words in `docs/diagrams/build.py`, then run:

```
python3 docs/diagrams/build.py
```

It needs a Mac and Pillow (`pip install pillow`). It stops if any text doesn't fit its box. Layout rules follow the MIT-licensed diagram-design skill by Cathryn Lavery.

</details>

For how the code works, see [app/README.md](app/README.md).
