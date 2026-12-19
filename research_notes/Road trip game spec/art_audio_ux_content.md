# Art, audio, UI/UX and content: how a tiny AI team gets a polished road-trip survival game

Research date: 2026-12-19. Genre: co-op journey survival (Road to Area 51, Dead Rails).
Team: 1 non-coder + Claude Code agents. About 70-80% of players are on phones.
Tags: **[inferred]** = my guess, not from a source. Dates given where known.

---

## 0. Short version (top 10)

1. **Look:** stylized low-poly with simple flat colors. It is cheap, fast on phones, and easy to read. It is what the genre copies use. [inferred from packs + forum]
2. **Assets:** build from CC0 packs (Kenney, Quaternius) plus Roblox's own AI mesh generator. Treat free Creator Store models as placeholders only, because they can hide backdoors.
3. **Roblox AI (Dec 2026):** you can generate meshes, textures and materials in Studio. The agents can do it through the Studio MCP (`generate_mesh`, `generate_material`, `/generate_texture`).
4. **4D generation (beta, Feb 2026):** `GenerateModelAsync` with a `Car5` schema makes drivable cars from text. It is useful for vehicle variety.
5. **Audio:** use the free Creator Store library, which has more than 100k licensed SFX and music tracks. Your own uploads are private by default. ID-verified accounts can upload 2,000 audio files per 30 days.
6. **Rig:** choose R15. Animation Capture (video to animation) and the newer tools only support R15. [inferred lean]
7. **Phone HUD:** keep the bottom-left and bottom-right corners clear for Roblox's default controls. Show no more than 5-6 action buttons at once. Use the new Input Action System for touch buttons.
8. **Thumbnails:** use 16:9 at 1920x1080. Upload 2-5 so Roblox's thumbnail personalization tests them (about +8.5% qualified play-through on average). Do not show guns aimed at the viewer, crosshairs, or gore.
9. **Content at launch:** copy Dead Rails' structure. Put fixed safe towns every 8-10 km, then rare random points of interest (POIs) between them. Add biomes that recolor stretches of road. Assemble buildings from a modular kit.
10. **Lighting:** use `LightingStyle = Soft` with `PrioritizeLightingQuality = true` (this is the old ShadowMap). Add Atmosphere fog and a day/night cycle. Avoid many dynamic lights on phones.

---

## 1. Art style

| Style | Fits genre? | Phone cost | AI-team ease | Notes |
|---|---|---|---|---|
| Stylized low-poly, flat colors | Yes | Low | Easy (CC0 packs, AI mesh + simple texture) | Default Roblox look: "toylike, low-poly, plastic" ([DevForum](https://devforum.roblox.com/t/low-poly-mine-build-feedback/1658552)) |
| Semi-realistic PBR (SurfaceAppearance) | Possible | Medium-high | Hard (mixed styles clash) | Hits like Ecos, Frontlines use PBR, 4K textures ([Roblox newsroom, Jul 2026](https://about.roblox.com/newsroom/2026/07/roblox-studio-fidelity-creator-interviews-twin-atlas-fluorlite-maximillian-ecos)) |
| Realistic | No | High | Very hard | Not worth it for this team |

- **Dead Rails:** Wild West zombie setting in 1899, with "dusty frontier vibes" ([GameAnalytics, updated Sep 2026](https://www.gameanalytics.com/blog/dead-rails-and-the-hit-makers-formula)).
  - Copy packs on BuiltByBit are tagged "Low poly" ([Dead Rails pack](https://builtbybit.com/resources/dead-rails-pack.100568/)).
- **Road to Area 51** (released about 15 Nov 2026):
  - Setting: farm towns and highway, then pine forest, then alien desert.
  - Enemies: zombies, alien-infected cops, and a big armored boss with a glowing weak spot ([allthings.how guide](https://allthings.how/road-to-area-51-starter-guide-crash-site-to-the-ironback/)).
- **Rules for phones:**
  - Use big shapes and strong silhouettes.
  - Use high-contrast enemy colors. Glowing weak spots and emissive eyes stand out at night.
  - Keep the palette per biome small.
  - Use few textures. Color the parts instead of texturing them. [inferred]
- **Biggest risk:** mixing styles. Pick one palette and one poly level, then make every AI and pack asset match it. [inferred]
- **Tip:** recoloring parts with plain `Color` + `Material` (as Creatures of Sonaria does) is cheap and gives easy variety ([newsroom Jul 2026](https://about.roblox.com/newsroom/2026/07/roblox-studio-fidelity-creator-interviews-twin-atlas-fluorlite-maximillian-ecos)).

## 2. Asset sources

### 2a. Roblox Creator Store (Toolbox) free models
- **Risk:** backdoor scripts. One identical backdoor was found copied into many café free models (2025) ([DevForum](https://devforum.roblox.com/t/malicious-scripts-inside-cafe-models/3887121)).
- **Safety rules:**
  - Delete every Script and LocalScript inside an imported model unless you wrote it.
  - Search the whole game (Ctrl+Shift+F) for `require(`, `getfenv`, `setfenv`, `loadstring`.
  - Scanner plugins such as ShieldScan exist ([DevForum](https://devforum.roblox.com/t/shieldscan-anti-backdoor-scanner-for-roblox-studio/4736119)). They use pattern matching, so they are "not 100%".
  - Rule for the agents: use meshes only, no scripts from free models. Have an agent run a scan before every publish. [inferred]
- **License:**
  - Assets must follow the Terms of Use and IP rules ([Creator Store docs](https://create.roblox.com/docs/production/creator-store)).
  - No official attribution rule exists for free models. Forum users treat them as free to use on Roblox ([DevForum](https://devforum.roblox.com/t/free-models-outside-of-roblox/993501)). Not confirmed.
  - Do not use free models that copy known IP (brands, movie characters).
- **Official Synty packs** in the Toolbox (nature, city, dungeon) are free on Roblox ([DevForum](https://devforum.roblox.com/t/free-synty-asset-packs-released-in-the-marketplace/1283755)). The post is older (around 2021).

### 2b. Roblox AI tools (status Dec 2026)

| Tool | What it does | Status / date | Source |
|---|---|---|---|
| Cube 3D mesh gen (Assistant `/generate_mesh`) | Text or image to textured mesh, saved to inventory | Live in Studio; reachable by external AI over Studio MCP (`generate_mesh`) | [DevForum Assistant update](https://devforum.roblox.com/t/assistant-updates-mesh-generation-new-mcp-server-tools-screenshot-tool-and-more/4527258), [Assistant docs](https://create.roblox.com/docs/assistant/guide) |
| 4D generation `GenerateModelAsync` | Text to multi-part working object. Schemas: `Car5` (body + 4 wheels), `Body1` (single mesh). Scripts attach behaviors | Open beta since 4 Feb 2026; 10 requests/min per experience; in-game results not saved between sessions | [DevForum beta](https://devforum.roblox.com/t/beta-4d-generation-unlock-new-types-of-gameplay/4331818), [docs](https://create.roblox.com/docs/parts/model-generation) |
| Old `GenerateMeshAsync` | Old single-mesh API | Shut off 18 Mar 2026 | same DevForum post |
| Texture Generator | Text prompt to texture on a mesh (SurfaceAppearance); can take a style image | Beta; docs updated 18 Jun 2026; also `/generate_texture` + MCP | [docs](https://create.roblox.com/docs/studio/texture-generator) |
| Material Generator | Text to custom tiling material; "Organic" toggle | Live for all | [docs](https://create.roblox.com/docs/studio/material-generator), [DevForum](https://devforum.roblox.com/t/material-generator-is-now-available-for-everyone/3145555) |
| Procedural Models | Code-driven models with knobs (e.g. shelf count), made from text or image | Announced Apr 2026 "soon"; Assistant has `/generate_procedural_model` | [newsroom Apr 2026](https://about.roblox.com/newsroom/2026/04/roblox-studio-going-agentic) |
| Scene Generation | Prompt + image to scene layout | Announced RDC Sep 2026, "Late 2026" | [RDC26 post](https://devforum.roblox.com/t/rdc26-what-we-announced/4865880) |
| Instant asset moderation feedback | Faster moderation results while you build | "Late 2026" | RDC26 post |
| CubePart (part-aware 3D gen) | Research model; "soon" in Studio | May 2026, no date | [newsroom](https://about.roblox.com/newsroom/2026/05/cubepart-roblox-open-vocabulary-part-controllable-3d-generator) |

- **Best fit for us:** the Claude agents call `generate_mesh` and `generate_material` over the Studio MCP. The non-coder approves results from screenshots (the MCP has a `screen_capture` tool). [inferred workflow]
- **Gaps:** no official triangle or texture-size numbers for generated meshes. Quality for hero props (the truck, bosses) is unknown. Test before relying on it.

### 2c. Outside tools

| Source | License | Use for | Notes |
|---|---|---|---|
| [Kenney](https://kenney.nl) | CC0, credit optional | Cars, roads, city, props | Ships GLB/FBX/OBJ; Kenney documents Roblox import ([guide](https://kenney.nl/knowledge-base/game-assets-3d/importing-3d-models-into-game-engines)) |
| [Quaternius](https://quaternius.itch.io/quaternius-lowpoly-bundle) | CC0 | Zombies, animated characters, nature, guns | FBX/GLTF; Roblox import not tested [gap] |
| Synty (paid) | Commercial OK; Roblox game OK; can't share raw assets | Big themed kits (Apocalypse, Western, Town) | [Synty FAQ](https://syntystore.com/community/faq). Uploading a mesh to Roblox could count as "sharing" if the model is public, so keep uploads private [inferred] |
| Meshy | Free plan = CC BY 4.0 (credit Meshy); paid = private | Hero props, enemies | [Tripo blog on Meshy terms](https://www.tripo3d.ai/blog/meshy-capabilities-and-commercial-terms) (competitor source) |
| Tripo | Free plan said to be non-commercial; Pro = commercial | Same | Sources disagree, so check before use |
| Blender | Free | Cleanup, decimate, set scale, UV | Agents can script Blender in Python [inferred] |

- **Roblox mesh limits:**
  - Max **20,000 triangles per mesh** ([specs](https://create.roblox.com/docs/art/modeling/specifications)).
  - Rigs: max 4 bone influences per vertex; one animation per FBX.
- **Scale:** 1 stud ≈ 0.28 m. AI generators export in meters, so rescale after import.

### 2d. Upload via Open Cloud Assets API ([docs](https://create.roblox.com/docs/cloud/guides/usage-assets))
- **Supported types:**
  - Model: .fbx/.gltf/.glb/.rbxm. Becomes a Model with MeshParts. Only .fbx can be updated later.
  - Image/Decal: under 8000x8000.
  - Audio: up to 7 minutes.
  - Animation: .rbxm.
  - Video: up to 5 minutes.
- **Size:** 20 MB per call.
- **Key:** API key with the `asset:read`/`asset:write` scopes.
- **Moderation:** every response includes `moderationResult`. Expect a wait before an asset shows up.
- **Agent use:** batch-upload CC0 meshes, icons and SFX from a script. Store the returned asset IDs in a manifest file in the repo. [inferred]

## 3. Audio

- **Creator Store library:** "more than 100,000 professionally-produced sound effects and music tracks". Free to use on Roblox ([audio docs](https://create.roblox.com/docs/audio/assets)).
- **Partners:**
  - APM: big library since 2018, max 250 distinct tracks per experience (forum quote, check it).
  - Monstercat.
  - DistroKid: 180k tracks added since Sep 2024 ([DevForum](https://devforum.roblox.com/t/amplify-your-experiences-with-new-music/3164792)).
  - Epidemic Sound: licensed for Roblox only ([GamesBeat](https://gamesbeat.com/roblox-teams-up-with-epidemic-sound-to-bring-licensed-music-to-games-and-gameplay-clips/)).
  - Some APM and Monstercat tracks have been pulled for copyright, so keep backups.
- **Privacy (since the 2022 change, still current):**
  - New uploads are private. You grant use to specific experiences or friends.
  - Other people's private audio will not play in your game.
- **Upload limits (current docs):** ID-verified = 2,000 per 30 days; unverified = 100 per 30 days.
  - Files: .mp3/.ogg/.wav/.flac, max 20 MB, max 7 minutes, sample rate 48 kHz or lower.
  - The Open Cloud docs still say 100/10, which is an older figure, so use the audio docs number.
- **Where to get SFX:**
  - Creator Store first.
  - CC0 SFX: Kenney audio packs, Sonniss GDC bundles (royalty-free). [inferred, license not checked here]
  - AI SFX generators (e.g. ElevenLabs SFX): check each tool's license. [gap]
- **Use `AudioPlayer`** (the new audio API), not `Sound`, for dynamic effects such as engine pitch with speed and muffled indoor sound.
- **Must-have sounds** [inferred]:
  - Engine loop with pitch tied to speed.
  - Tire crunch and impact sounds.
  - Gun sounds, 1 per weapon type.
  - Zombie groans, 3-5 per enemy family.
  - Wind and crickets, changing by day and night.
  - A night stinger sound.
  - Pickup "ding", low-fuel beep, and UI clicks.
- **Polish idea:** Frontlines spent months on how weapon sounds react to surfaces. Audio feel matters ([newsroom Jul 2026](https://about.roblox.com/newsroom/2026/07/roblox-studio-fidelity-creator-interviews-twin-atlas-fluorlite-maximillian-ecos)).

## 4. Animations

- **R15 vs R6:**
  - R15 has more joints and smoother motion, and new Roblox tech targets it.
  - R6 has simpler hit boxes and is the "classic combat" feel ([DevForum](https://devforum.roblox.com/t/what-are-the-main-upsides-and-drawbacks-to-r15-and-r6/3086520)).
  - **Pick R15.**
    - Animation Capture only works on R15 rigs.
    - "New Default Movement" (motion matching, Early 2027) is coming ([RDC26](https://devforum.roblox.com/t/rdc26-what-we-announced/4865880)).
    - Use simple box hitboxes in code, not body parts. [inferred]
- **Tools:**
  - **Animation Editor** (built in) and **Moon Animator** (plugin) work with both rigs.
  - **Animation Capture:** video to animation, beta. Needs one well-lit person, a single shot under 15 s, and a still camera ([docs](https://create.roblox.com/docs/animation/capture)). The non-coder can film themself doing a reload or a throw, so no animator is needed.
  - **Quaternius** CC0 characters come with animations (walk, run, attack, death). Use them for zombies. [inferred: retargeting to Roblox not tested]
  - Roblox's free catalog animation packs can be loaded by ID for player movement. [inferred]
- **Animation budget at launch** [inferred]:
  - Players: idle-aim, shoot, reload, melee swing, revive, sit in seat, carry.
  - Each enemy: walk, run, attack, hit, death, climb onto the vehicle.

## 5. UI/UX for phones

### Rules (docs + forum)
- Roblox's default controls use the **bottom-left (thumbstick) and bottom-right (jump)** corners. Do not put key UI there ([docs](https://create.roblox.com/docs/ui/cross-platform-design)).
  - UI inside the thumbstick zone can be unclickable ([DevForum](https://devforum.roblox.com/t/mobile-navigation-thumbstick-covers-important-game-uis/205611)).
- Show **no more than 5-6 active controls** at a time ([Fortnite mobile guide](https://dev.epicgames.com/documentation/fortnite/designing-for-mobile-in-fortnite)).
- Touch target at least **44x44 px**, larger for the main buttons (third-party guide). Scale buttons with screen size. Small screens = `minAxis <= 500`.
- **Aim assist / auto-target is standard** on mobile action games (Fortnite guide). For us: auto-aim the bed turret at the nearest zombie on touch. [inferred]
- **Input:**
  - New **Input Action System** (`InputAction` + `InputBinding`) binds keyboard, gamepad and touch buttons to one action ([docs](https://create.roblox.com/docs/input/input-action-system)). It was in client beta in 2025; check its status.
  - Fallback: `ContextActionService:BindAction(..., true)` makes touch buttons automatically.
  - Check `PreferredInput` to show the right UI ([mobile docs](https://create.roblox.com/docs/input/mobile)).
- **Haptics:** `HapticEffect` (e.g. `GameplayExplosion`) works on most iPhone, Pixel and Galaxy phones. Use it for hits and crashes.
- **Coming Late 2026:** UI blur, text shadows, better gradients ([RDC26](https://devforum.roblox.com/t/rdc26-what-we-announced/4865880)).

### HUD by mode [inferred, based on R2A51 HUD]

| Mode | Left side | Right side | Top |
|---|---|---|---|
| Walking/looting | Thumbstick (Roblox) | Fire, Use/Interact (big), Reload, Jump (Roblox) | HP, fuel %, distance to next town |
| Driving | Steer (thumbstick or L/R buttons) | Gas, Brake, Get Out, Horn/Ping | Speedometer, fuel gauge, waypoint distance |
| Turret seat | Look/drag | Fire (hold), Get Out | Ammo |
| Inventory | Open as a full-screen panel with big tiles (pause-free in co-op) | Hotbar 1-5 bottom center, above the thumb zones | |

- **R2A51 HUD shows:**
  - Speedometer, GET OUT and PING buttons while driving.
  - LOW FUEL and OUT OF GAS warnings, and the distance to the waypoint.
  - Green chevrons for the path and yellow diamonds for objectives.
  - A 30 s downed timer with a revive button.
  - Source: [allthings.how](https://allthings.how/road-to-area-51-starter-guide-crash-site-to-the-ironback/).
- **Downed and revive:** first revive free, later ones cost 20 Robux. This is a proven mobile money hook.

### First 60 seconds (R2A51 pattern, copy it)
1. Spawn next to a dramatic set piece (a burning UFO) and the truck.
2. Pick up a gas can, which goes to hotbar slot 1.
3. Pour it into the tank ("FUELED UP").
4. Salvage an engine block for scrap.
5. Build the first upgrade (Bed Gun) at the workbench.
6. Drive out.
- Every step has one glowing marker and one prompt. You learn by doing, with no text wall.
- Players are moving within about 1 minute. [inferred timing]
- Dead Rails felt "instantly accessible" because it copied known formats ([GameAnalytics](https://www.gameanalytics.com/blog/dead-rails-and-the-hit-makers-formula)).

### Accessibility [inferred unless linked]
- Big text (at least 18 px on phones), with text strokes or shadows on HUD numbers.
- Do not rely on red/green alone. Add icons to warnings.
- Settings: camera shake off, music and SFX sliders, a "low graphics" toggle that turns off particles.
- Use icons rather than text so non-English players understand. Roblox auto-translation helps text ([RDC25](https://about.roblox.com/newsroom/2025/09/roblox-rdc-2025)).

## 6. Thumbnails, icon, trailer

- **Specs** ([docs](https://create.roblox.com/docs/production/publishing/thumbnails)):
  - Up to 10 images or videos, 16:9, 1920x1080, under 3 MB for personalization.
  - Keep text away from the bottom edge, where the player count covers it.
- **Icon:** square, at least 512x512. Make sure it still reads at 150x150 ([icon docs](https://create.roblox.com/docs/production/publishing/experience-icons)).
- **Thumbnail personalization:**
  - Needs 2-5 active thumbnails. Roblox's bandit system serves the best one per audience group.
  - Roblox reports an average **+8.5%** qualified play-through, and up to +50% for some games.
  - Upload new ones with each big update, then leave them alone until the next ([DevForum tips](https://devforum.roblox.com/t/5-tips-from-roblox-staff-to-get-the-most-out-of-thumbnail-personalization/3471689)).
- **Banned in thumbnails and video:**
  - Guns pointed at the viewer or at another character, crosshairs, heavy blood, horrifying or disfigured characters.
  - Anything not actually in the game, and graphics better than the real game.
  - Voice-over, music with lyrics, "Free UGC" style claims.
  - Source: same docs.
  - This matters for a zombie shooter: show guns aimed off-screen or at the horizon, and zombies goofy rather than gory.
- **What clicks** [partly inferred; face claim is forum anecdote]:
  - Avatar faces showing fear or excitement.
  - The truck big in frame, with a horde chasing it.
  - A clear goal (a UFO or "Area 51" sign).
  - A day/night split, bright warm sky against a dark threat.
  - Big contrast and 1-3 words max.
  - Dead Rails fan thumbs used in-Studio renders ([Reddit](https://axebps-redlib.hf.space/r/DeadRailsRoblox/comments/1kmjslq/i_made_some_thumbnails_for_dead_rails)).
- **Video thumbnails:**
  - 3 free uploads a month. Rejected uploads still count.
  - They show first on the game page and can appear on Home.
  - Not supported on consoles or VR.
- **How to make them with AI:**
  1. Agents pose avatars and the truck in Studio, set the camera and lighting, then capture with `screen_capture` or a render.
  2. Use an AI image tool only for touch-ups (glow, contrast). Do not add things that are not in the game.
  3. Record clips with the Roblox recorder or OBS, and cut them in CapCut.
  - [inferred; AI-image rules for thumbnails not found, so keep it honest to the game]

## 7. Content volume

### What the leaders have
- **Dead Rails** (after about 1.5 years of updates):
  - 50 weapons, 88 items, 39 entities ([Bloxodes wiki](https://bloxodes.com/wiki/dead-rails)).
  - Track 0-80 km with 17 biomes (many from events).
  - 25 building/stop types and 21 unique locations ([locations](https://bloxodes.com/wiki/dead-rails/locations)).
- **Dead Rails layout (the formula):**
  - **Guaranteed backbone:** a town every 8 km and a fortified safe town every 10 km. Banks, general stores and gunsmiths come with towns.
  - **Rare random stops:** barn, evil church, mine headframe, outlaw camp (1-79 km).
  - **Fixed set pieces at set distances:** Castle 38 km, Pyramid 70 km, Outlaw's Town 78.5 km. "Guaranteed somewhere 9-75 km" uniques: Fort, Tesla Lab, Prison.
  - **Biomes** recolor stretches of track and change spawns and loot (Blood, Acid, Fire, Werewolf Woods, rare Unicorn Woods).
- **Road to Area 51** (launch, Nov 2026):
  - 51 miles with about 4 named zones (Haskins County, Elder Creek safe town, Pine Gap Tunnel/Hollow Pines, desert).
  - 1 boss, 3+ enemy types, 3-4 weapons, about 11 truck upgrades.
  - Source: [guide](https://allthings.how/road-to-area-51-starter-guide-crash-site-to-the-ironback/).
  - So a launch can be small if the loop is fun.

### Suggested launch vs later [inferred]

| Thing | Launch (v1) | +1-2 months | Later |
|---|---|---|---|
| Biomes/zones | 3 (farmland, forest, desert) + final destination | +1 (swamp or city) | Event biomes (Halloween, Christmas) |
| Safe towns | 1 type, every about 10 miles | Add a vendor variety | |
| Building types (lootable) | 6-8 (house, gas station, barn, diner, motel, police, store, church) | +4 | |
| Unique POIs | 3-4 fixed set pieces (crash site, tunnel, military base, finale) | +3 | |
| Random stops | 4 (wrecks, camp, barricade, crashed truck) | +4 | |
| Enemies | 4 basic + 2 variants + 1-2 bosses | +2 basic + 1 boss | Event mobs |
| Weapons | 6-8 (melee 2, pistol 2, shotgun, rifle, mounted gun) | +4 | |
| Items | 20-30 (fuel, ammo, med, valuables to sell, scrap) | +15 | |
| Vehicle upgrades | 10-12 (like R2A51's table) | +6 | Vehicle skins |
| Day/night | Yes, with night = more and harder enemies | | Weather |

### Make 50 miles not feel the same
- **Modular kit:** one wall/floor/roof/door/window set per style, with a recolor per biome. Agents assemble houses from rules (rooms 1-3, a porch or not). [inferred]
  - Procedural Models (Roblox, "soon") could do this natively.
- **Spawn table per distance band:** each band has guaranteed, common and rare buildings, plus a spawn chance (like Dead Rails' 30% at 30-50 km, rising to 50%).
- **Fixed landmarks every few miles** give players goals to talk about ("we made it to the tunnel").
- Biome palette swaps with lighting and fog changes do a lot for very little cost.
- **Roadside storytelling:** wreck clusters, barricades, signs counting down "Area 51 — 23 mi".
- Rare stops (under 10% chance) give "did you see that?" moments for clips. [inferred]
- **Streaming:** turn on Instance streaming. Generate road chunks ahead of the vehicle and delete chunks behind it. [inferred]

## 8. Lighting and atmosphere

- **Unified Lighting is live:**
  - The old `Lighting.Technology` property is replaced by **`LightingStyle`** (Realistic/Soft) + **`PrioritizeLightingQuality`** ([DevForum](https://devforum.roblox.com/t/let-there-be-unified-light-unified-lighting-is-fully-live/3401512)).
  - Mapping: Future = Realistic + true. ShadowMap = Soft + true. Voxel = Soft + false.
  - Neither property can be set from scripts.
- **Phones:**
  - Future/Realistic can run on all Android phones, but it costs a lot. Not all phones hold a good frame rate ([DevForum 2024](https://devforum.roblox.com/t/progressive-rollout-of-future-lighting-on-android-devices-client-beta/3064250)).
  - Low graphics settings fall back to cheaper lighting automatically.
  - Each dynamic light with shadows is expensive (forum anecdote).
- **Coming Late 2026:** minimum draw distance rises to **500 studs** even on low-end Android (was 200) ([RDC26](https://devforum.roblox.com/t/rdc26-what-we-announced/4865880)). Good for seeing the road ahead.
- **Recommendation** [inferred]:
  - `LightingStyle = Soft`, `PrioritizeLightingQuality = true`. This matches the low-poly look and is cheaper than Realistic.
  - `Atmosphere`: density 0.3-0.45, with haze or dust in the desert. Fog hides the edge of the streaming range and adds mood.
  - Day/night: tween `ClockTime` on the server. Change `Atmosphere` color, `OutdoorAmbient`, `ColorCorrection` and `Bloom` per biome and time of day.
  - Night: a few lights only. Truck headlights as a `SpotLight` with shadows on the player's own vehicle only. Emissive/Neon on enemy eyes. Keep town lights shadowless or PointLights with a small range.
  - Test on a cheap Android phone (2-3 GB RAM). Add a graphics toggle in settings.
- **Terrain:** the Terrain Early Access Program (Jun 2026) improves terrain streaming and LOD. Scatter and splines are planned for Mid 2027 ([newsroom](https://about.roblox.com/newsroom/2026/07/roblox-studio-fidelity-creator-interviews-twin-atlas-fluorlite-maximillian-ecos), [RDC26](https://devforum.roblox.com/t/rdc26-what-we-announced/4865880)). A procedural road can use parts or meshes instead of terrain. [inferred]

---

## Gaps (not verified)
- Exact art style, rig (R6/R15) and UI layout of Dead Rails: no official source. Watch gameplay or play it.
- Triangle and texture limits of Roblox AI-generated meshes. Quality of `Car5` cars for a hero truck.
- Current status of the Input Action System (full release or still beta).
- Whether AI-made thumbnail art is allowed: no rule found. Rule of thumb: it must match the real game.
- Current APM and Monstercat catalog size and the 250-track cap.
- Whether Quaternius FBX files with animations import cleanly to an R15-compatible rig.
- Synty EULA wording for public Roblox mesh uploads.
- Whether the Open Cloud audio cap matches the audio docs' cap (docs conflict: 100/10 vs 2,000/100).
- Real click-through data for "face vs vehicle" thumbnails (only forum anecdotes).
