---
name: roblox-game-setup
description: Steps to set up a new Roblox game before pressing Start building. Use for "set up my new game".
---

# Set up a new game

Show the owner this list first. Offer to do the clicking. Finish it all before **Start building**.

1. Dashboard: **Games > + New game**.
2. Studio: **File > Save to Roblox As**. New game, private.
3. Dashboard game page: **Find open windows > Use "..."**.
4. Studio: **File > Experience Settings > Security**. Turn on **Enable Studio Access to API Services**. **Save**.
5. Only if the game has a lobby: open a blank map in a second Studio window, then **File > Publish As** > the game > **Add as a new place** > **Create** (never **Overwrite**). Rename it on create.roblox.com to `<Game> Lobby`.
6. Run `python3 .claude/skills/roblox-game-setup/scripts/check.py`. Saving should be ON and every place listed.
7. Plug in the charger. Press **Start building**.

## If you do the clicking

- Ask first. The owner must switch on Accessibility for this app in System Settings.
- Pause the factory if agents are working, and resume it after.
- Use `scripts/ui.swift`, not AppleScript (it can hit the wrong Studio window). Look at the window before each click.
- "Fetch failed" means that Studio window is signed out. Open a new one.
- Never name a button you haven't seen.
