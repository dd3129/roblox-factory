# Studio playbook (short)

Add lessons here over time. Keep each one to a line or two.

## What Roblox rewards (2026)
- Home ranking signals: play-through rate from the thumbnail, first-play bounce (sessions under 60 s hurt), play days per user, and playtime per user.
- Players who come back over 4 weeks matter more than flashy thumbnails.
- New games first reach age-checked 16+ players. Reaching under-16 players needs engaged plays plus a safety review.

## First 60 seconds
- The player does the core action within 10 seconds of spawning.
- A first reward arrives in under 5 minutes. The next goal is always visible and 10-15 minutes away.
- No wall of text. Show, then let them do it.

## Core systems
- **Server authority:** the client asks, the server checks and grants. Never trust a price, an amount or a position sent by the client.
- **Saving:** DataStoreService inside pcall. Save on PlayerRemoving, on BindToClose and on a 60-120 s timer. If a load fails, do not save over it; kick or retry instead.
- **Config:** every number (prices, rates, odds) lives in one shared config module.
- **Pacing:** upgrades cost about 1.3-1.5x the previous one; zones about 10x.
- **RNG:** roll on the server. Walk items rarest first; luck divides the odds. Show real odds for anything bought with Robux. Add pity after a long dry streak. Test with a million simulated rolls.
- **Tycoons:** every system checks the plot owner on the server. Cap the parts dropped per plot.
- **Obbies:** default jump is about 7.2 studs high and a running jump about 9 studs long. Early gaps 4-6 studs. Checkpoints accept only the next stage, on the server.

## UI
- Scale, not Offset. UIAspectRatioConstraint on windows. AnchorPoint 0.5, 0.5.
- Phone first: big buttons, nothing in the bottom corners, one pop-up at a time, respect the safe area.
- One Theme module for colours, fonts and corner radius.
- Feedback: a TweenService pop on press, counting numbers, a reward burst.

## Money (fair)
- 2-5 items: an auto/2x pass, VIP, and a small developer product. Everything earnable by playing is allowed and liked.
- Shop buttons show the price on the button.

## Testing
- Test from a fresh save. Test at phone size (Device Simulator) and PC size.
- Read the console output after every playtest. Zero errors before calling it done.

## Never
- Use a hit's name, art, characters, items, exact look or code. Following its gameplay closely is fine.
- Publish, make public, spend, or message players. The dev does that.
