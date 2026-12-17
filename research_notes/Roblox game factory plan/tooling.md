# Roblox Code-First Tooling (late 2026): git repo to Studio to CI publish, plus AI agents

## 1. Rojo: what it does, current version, project.json, limits

### Takeaway
Rojo is still the standard community tool for syncing files on disk into Studio and building .rbxl/.rbxm files. Latest release is v7.8.0 (dated 16 Dec, almost certainly 2026). v7.7.0 added "syncback" (place file to files on disk). Rojo works best for code. Maps, terrain, meshes and art are usually still made in Studio, and the "partially managed" setup (git owns code, Roblox owns the place) is what Roblox's docs recommend for most teams.

### Cited Findings
- Roblox docs: "Rojo is the most common tool for syncing files with Studio." It runs a local server that talks to a Studio plugin. — [Roblox external tools](https://create.roblox.com/docs/projects/external-tools)
- Rojo is a community tool and "is not maintained by Roblox and can change or stop working at any time." — [Roblox Rojo page](https://create.roblox.com/docs/projects/rojo)
- Official setup flow: put Rojo, Wally and Lune in `rokit.toml`, then run `rokit install`. Install the plugin from the Creator Store or with `rojo plugin install`. Then run `rojo init my-new-experience`, `rojo build -o my-new-experience.rbxl`, `rojo serve`, open the .rbxl in Studio and connect the plugin. — [Roblox Rojo page](https://create.roblox.com/docs/projects/rojo)
- **Partially managed:** Rojo manages code and git is the source of truth for code. Places and assets stay on Roblox, where artists use Team Create and packages. Recommended for most git teams. **Fully managed:** Rojo manages the whole game, including models and images. CI builds and publishes the place. — [Roblox Rojo page](https://create.roblox.com/docs/projects/rojo)
- Release history from the GitHub releases page:
  - v7.6.0 (11 Oct): `rojo init` can skip git setup. Adds a fallback to sync instances that can't sync normally (MeshParts, Unions), using delete-and-recreate, which can break references. Adds plugin auto-reconnect and yml/yaml support.
  - v7.6.1 (7 Nov): JSON comments and trailing commas allowed.
  - v7.7.0 (2 Jul): **syncback** (`rojo syncback path/to/project --input file.rbxl`) turns an existing place file into a Rojo project. `rojo serve` moves to WebSockets and MessagePack. Adds `.jsonc` and `syncbackRules` (`ignoreTrees`, `ignorePaths`, `ignoreProperties`, `syncCurrentCamera`, `syncUnscriptable`, `ignoreReferents`).
  - v7.7.1 (2 Oct): patch release.
  - v7.8.0 (16 Dec, latest): `rojo upload` moves to newer asset endpoints, which **changes the API key scopes needed**. Places need `universe:publish` (user-owned key) or `universe-places:write` for `--skip-publish`. Models need `asset:write`. `--universe-id` is no longer required.
  - No 8.0 release exists.
  - Source: [Rojo GitHub releases](https://github.com/rojo-rbx/rojo/releases); 7.6.0 detail also from [newreleases.io v7.6.0](https://newreleases.io/project/github/rojo-rbx/rojo/release/v7.6.0)
- Roblox hosts its own docs page for Rojo syncback. — [Roblox: Rojo Syncback](https://create.roblox.com/docs/id-id/projects/rojo/syncback)
- The project file maps the Roblox instance tree to paths using `$className`, `$path`, `$properties` and `$ignoreUnknownInstances`. The docs example syncs Terrain from a binary model file (`"Terrain": { "$path": "Terrain.rbxm" }`). — [rojo.space project format](https://rojo.space/docs/v7/project-format/)
- Rojo's template project shape (from `rojo init`) maps `src/shared` to ReplicatedStorage, `src/server` to ServerScriptService and `src/client` to StarterPlayer.StarterPlayerScripts. File-suffix rules are on Rojo's sync-details page (not fetched). — [rojo.space project format](https://rojo.space/docs/v7/project-format/)
- Typical layout, shown for illustration only:
  ```json
  {
    "name": "my-game",
    "tree": {
      "$className": "DataModel",
      "ReplicatedStorage": { "Shared": { "$path": "src/shared" }, "Packages": { "$path": "Packages" } },
      "ServerScriptService": { "Server": { "$path": "src/server" } },
      "StarterPlayer": { "StarterPlayerScripts": { "Client": { "$path": "src/client" } } }
    }
  }
  ```
- **Built-in alternative, Studio Script Sync:** Roblox's own beta mirrors scripts as files on local disk, in both directions. To start it, right-click a folder and choose "Start Sync". File suffixes are `name.luau` (ModuleScript), `name.server.luau`, `name.client.luau` and `name.local.luau`. It works with language servers. Early versions capped sync at 64 scripts, and Roblox warns against several people syncing the same script in Team Create. — [Roblox Script Sync docs](https://create.roblox.com/docs/scripting/sync); [DevForum: Script Sync now in beta](https://devforum.roblox.com/t/studio-script-sync-now-in-beta/4065468)
- Roblox describes Script Sync as "a great choice" if "you just want to use an external text editor or keep code in version control." — [Roblox external tools](https://create.roblox.com/docs/projects/external-tools)
- Other tools: Tarmac uploads images and generates a module that maps file paths to asset IDs. rbx-merge gives readable diffs and merges for place and model files. — [Roblox external tools](https://create.roblox.com/docs/projects/external-tools)

### Inferences
- For a game factory, use Rojo in partially managed mode. Code lives in git. Each game's map and art live in its Roblox place, or as .rbxm files in git for fully managed games.
- Maps, terrain, meshes, UI layout and visual tuning are realistically still built in Studio, by hand or through AI/MCP tools. They can then be pulled into git with syncback or saved as .rbxm. Binary .rbxm files are hard to diff.
- Script Sync is simpler for a non-coder, but it is in beta, only syncs scripts and has no build or publish step. Rojo is needed for CI builds.

### Gaps
- Exact release years: the releases page shows days without years. The inferred years are 7.7.0 Jul 2026, 7.7.1 Oct 2026, 7.8.0 Dec 2026.
- Rojo's sync-details page (full file suffix list, what fails to sync) was not fetched.
- Whether Script Sync is now generally available (out of beta) as of Dec 2026 is not confirmed.

## 2. Toolchain managers, packages, lint/format, types, Lune, testing

### Takeaway
Use **Rokit** (it replaces Aftman and Foreman), **Wally** for packages, **selene** to find code problems, **StyLua** to format code, **luau-lsp** for type checking, and **Lune** for scripts. For tests, use **Jest-Lua**, not TestEZ: TestEZ is archived.

### Cited Findings
- Rokit is the replacement for Aftman. Its README says Aftman's maintainer is "no longer interested in Roblox". Rokit is a drop-in replacement: it reads `aftman.toml` and `foreman.toml`. — [Rokit GitHub](https://github.com/rojo-rbx/rokit); [rokit README on docs.rs](https://docs.rs/crate/rokit/1.1.0/source/README.md)
- Rokit on macOS: `curl -sSf https://raw.githubusercontent.com/rojo-rbx/rokit/main/scripts/install.sh | bash`. Then `rokit add <tool>` adds a tool, and `rokit install` installs all tools the project lists. — [Rokit GitHub](https://github.com/rojo-rbx/rokit)
- Roblox docs list Rokit (with `rokit.toml`), Wally, Lune, selene, StyLua and luau-lsp. Roblox says this "shouldn't be taken as a strict recommendation". — [Roblox external tools](https://create.roblox.com/docs/projects/external-tools)
- Lune is a standalone Luau runtime that "many teams use" for build, deploy and automation scripts. — [Roblox external tools](https://create.roblox.com/docs/projects/external-tools)
- Wally is the established package registry. Alternatives:
  - **pesde** (v0.7.3) has its own registry and can also pull from Wally and git.
  - **Forest** is a newer DevForum project. It claims Wally's link modules break type resolution unless you run `wally-package-types`.
  - Sources: [pesde docs.rs](https://docs.rs/crate/pesde/latest); [Forest DevForum](https://devforum.roblox.com/t/forest-package-manager-the-modern-package-platform-for-roblox/4766024)
- TestEZ is archived. Roblox moved to its Luau port of Jest. The community fork jsdotlua/jest-lua is at v3.10.0 and installs via Wally (`jsdotlua/jest-globals@3.10.0`). It needs the `EnableLoadModule` fast flag. Roblox's internal jest-roblox uses the rotriever package tool instead of Wally. — [Jest-Lua TestEZ migration](https://jsdotlua.github.io/jest-lua/testez-migration); [DevForum "you need more tests"](https://devforum.roblox.com/t/you-yes-you-need-more-tests/3622442); [jest-lua GitHub](https://github.com/jsdotlua/jest-lua)
- Jest-Lua `runCLI` has a `ci` option: new snapshots fail instead of being written. — [Jest-Lua CLI](https://jsdotlua.github.io/jest-lua/cli)
- Roblox's own CI demo uses selene to lint and StyLua to check formatting. — [Roblox/place-ci-cd-demo](https://github.com/Roblox/place-ci-cd-demo)

### Inferences
- Example `rokit.toml` for a factory repo: rojo, wally, lune, selene, stylua, luau-lsp, plus optionally rbxcloud. Pin exact versions so the agent and CI use the same tools.
- Put `--!strict` at the top of each file and run `luau-lsp analyze` in CI. This gives an AI agent fast type feedback without opening Studio.

### Gaps
- No current version numbers were fetched for Wally, selene, StyLua, luau-lsp or Lune.
- No source fetched on whether Roblox Studio's new type solver changes luau-lsp usage.

## 3. Publishing and testing from CI (Open Cloud)

### Takeaway
1. Build the place with `rojo build`.
2. PATCH it to the Open Cloud Assets API with a user-owned API key that has `universe:publish`.
3. Run tests headlessly with the Open Cloud **Luau Execution** API against a separate test place.

Roblox's archived `place-ci-cd-demo` is the reference pattern.

### Cited Findings
- **Publish endpoint (current):** `PATCH https://apis.roblox.com/assets/v1/assets/{placeId}`.
  - Header: `x-api-key`.
  - Form field `request`: `{"assetId": placeId, "assetType": "Place", "published": true}`.
  - Form field `fileContent`: the .rbxl (`application/octet-stream`) or .rbxlx (`application/xml`).
  - Returns `operations/{id}`. Poll `GET /assets/v1/operations/{id}` until `done`; the result includes `revisionId`.
  - Source: [Roblox place publishing guide](https://create.roblox.com/docs/cloud/guides/usage-place-publishing)
- **Scopes:** `universe:publish` to publish; `universe-places:write` to save without publishing. Group-owned keys **can't** get publish permission, so create the key under a user account. `published` must be set to `true` explicitly. — [Roblox place publishing guide](https://create.roblox.com/docs/cloud/guides/usage-place-publishing)
- The API does **not** update EditableImage, EditableMesh, PartOperation (unions), SurfaceAppearance or BaseWrap. Publish from Studio after changing those. — [Roblox place publishing guide](https://create.roblox.com/docs/cloud/guides/usage-place-publishing)
- Rojo 7.8.0's `rojo upload` uses these newer endpoints and scopes. — [Rojo releases](https://github.com/rojo-rbx/rojo/releases)
- Deprecated or older: the original 2021 place-publishing API (universes/places versions endpoint, `universe-places` scope). A 4MB size limit was mentioned in 2021 and may be outdated. — [DevForum 2021 launch thread](https://devforum.roblox.com/t/open-cloud-publishing-your-places-with-api-keys-is-now-live/1485135?page=6)
- **Luau Execution API** (marked Stable):
  - `POST /cloud/v2/universes/{u}/places/{p}/luau-execution-session-tasks`, or the `/versions/{v}/` variant.
  - Poll task status, then read logs with `GET .../tasks/{t}/logs`.
  - A "Game Runtime" API for live game servers is Experimental.
  - Source: [Roblox Luau Execution reference](https://create.roblox.com/docs/cloud/reference/features/luau-execution)
- Luau Execution scopes: `universe.place.luau-execution-session:write` (plus `:read`). Search snippets show conflicting rate limits: 45/min per key owner or IP, and 5/min for the versioned endpoint. Roblox announced it would strip the `:write` scope from existing keys unless owners opt back in, tied to a script.Source access change. — [Luau execution md](https://create.roblox.com/docs/cloud/reference/features/luau-execution.md); [DevForum beta thread](https://devforum.roblox.com/t/beta-open-cloud-engine-api-for-executing-luau/3172185?page=3)
- **Roblox/place-ci-cd-demo** (archived, "not battle-tested"):
  - GitHub Actions workflow `cicd.yml` with Rojo, selene, StyLua and Foreman.
  - Builds the .rbxl, uploads it to a **test place**, runs tests with Luau Execution, and deploys to production when commits land on the `production` branch.
  - Uses a concurrency group, because Luau Execution allows only **2 concurrent requests per universe**.
  - Secret `ROBLOX_API_KEY` needs `universe.places:write` and `universe.place.luau-execution-session:write`.
  - Repo variables: production and test universe and place IDs.
  - Source: [Roblox/place-ci-cd-demo](https://github.com/Roblox/place-ci-cd-demo)
- Community CLIs: **rbxcloud** (sleitnick) wraps place publishing and Luau execution. **jestir** and **jest-rodeo** run Jest tests through Luau Execution in CI mode. **SaveToRoblox** is a GitHub Action for publishing. — [rbxcloud luau execution](https://sleitnick.github.io/rbxcloud/cli/cli-luau-execution); [jest-rodeo](https://gh.r-mj.com/revvy02/jest-rodeo); [SaveToRoblox DevForum](https://devforum.roblox.com/t/savetoroblox-continuous-delivery-to-roblox-using-github-actions/2270997)
- Nevermore's deploy and test tooling also supports Open Cloud execution. — [Nevermore deploy docs](https://quenty.github.io/NevermoreEngine/docs/deploy)

### Inferences
- Factory CI shape:
  1. On PR: run StyLua check, selene and `luau-lsp analyze`. Then `rojo build`, upload to the test place and run Jest via Luau Execution.
  2. On merge to main: `rojo upload` (or PATCH) to the production place.
  3. Make one GitHub Actions matrix entry per game.
- Each game needs its own universe and place IDs and a test place. One user-owned API key can cover several universes if each is added to the key.

### Gaps
- Exact current rate and size limits for place publishing were not found.
- Whether the Luau Execution scope removal has taken effect is unconfirmed.

## 4. AI agents controlling Studio; Roblox's own AI tools

### Takeaway
Studio now has a **built-in MCP server**, so Claude Code, Cursor, Codex and others can run Luau, edit scripts, insert assets, generate meshes and materials, and playtest with screenshots. Roblox's own **Assistant** has Planning Mode and a playtesting agent (beta). **Cube** powers 3D and "4D" generation. The old open-source `studio-rust-mcp-server` is now only a reference.

### Cited Findings
- "The Roblox Studio MCP server is built into Roblox Studio."
  - Turn it on under Assistant Settings > MCP Servers (Quick connect).
  - Generic macOS command: `/Applications/RobloxStudio.app/Contents/MacOS/StudioMCP`.
  - Source: [Roblox Studio MCP docs](https://create.roblox.com/docs/studio/mcp)
- MCP tools by category ([Roblox Studio MCP docs](https://create.roblox.com/docs/studio/mcp)):
  - Code: `execute_luau` (Edit, Client or Server context).
  - Scripts: `script_read`, `multi_edit`, `script_search`, `script_grep`.
  - Assets: `insert_asset`, `search_asset`.
  - Generation: `generate_mesh`, `generate_material`, `generate_procedural_model`, `generate_animation` (up to 10s), `generate_avatar`, `upload_image`.
  - Playtest: `start_stop_play`, `get_console_output`, `screen_capture`, `character_navigation`, `user_keyboard_input`, `user_mouse_input`.
  - Places: `list_place`, `open_place`, `save_place`, `close_place`.
  - Data model: `search_game_tree`, `inspect_instance`, `subagent`.
- Security note: MCP clients can read and modify **any place you can open**, not only the one that is open. — [Roblox Studio MCP docs](https://create.roblox.com/docs/studio/mcp)
- Claude Code can register the server as a stdio server, for example `claude mcp add --transport stdio Roblox_Studio -- /Applications/RobloxStudio.app/Contents/MacOS/StudioMCP`. This command was adapted from the old repo's instructions plus the docs' macOS path, so check it.
- The old open-source reference: [Roblox/studio-rust-mcp-server](https://github.com/Roblox/studio-rust-mcp-server); [DevForum intro](https://devforum.roblox.com/t/introducing-the-open-source-studio-mcp-server/3649365)
- Community MCP servers (not vetted): boshyxd/robloxstudio-mcp, weppy roblox-mcp, Roblox MCP Pro, kolvian/roblox-mcp-server. — [mcpservers.org robloxstudio-mcp](https://mcpservers.org/en/servers/boshyxd/robloxstudio-mcp); [weppy](https://mcpservers.org/servers/hope1026/weppy-roblox-mcp); [kolvian](https://github.com/kolvian/roblox-mcp-server)
- "Roblox Studio is Going Agentic" (Apr 2026):
  - 44% of the top 1,000 creators use Assistant or third-party AI via MCP.
  - New: Planning Mode; a Playtesting Agent (beta) that tests against the plan using the player character as QA.
  - Mesh Generation is available. Procedural Models are "soon".
  - Roblox is "making sure creators can seamlessly use Claude, Cursor, Codex".
  - Planned: parallel agents and long cloud agent workflows.
  - Sources: [Roblox newsroom Apr 2026](https://about.roblox.com/newsroom/2026/04/roblox-studio-going-agentic); [TechCrunch](https://techcrunch.com/2026/04/16/robloxs-ai-assistant-gets-new-agentic-tools-to-plan-build-and-test-games/)
- Cube timeline:
  - Mar 2025: Cube 3D launched (open-sourced; beta mesh generation in Studio plus an in-experience API).
  - Feb 2026: 4D generation beta (generated objects that are interactive).
  - Sources: [Roblox Cube intro](https://corp.roblox.com/newsroom/2025/03/introducing-roblox-cube); [Roblox Feb 2026](https://about.roblox.com/newsroom/2026/02/accelerating-creation-powered-roblox-cube-foundation-model)

### Inferences
- Best split for Claude Code:
  - Write and test code in the git repo (Rojo plus CLI tools).
  - Use the Studio MCP for things that need Studio: building maps, inserting assets, generating meshes, and playtesting with screenshots and console output.
- The MCP can save places, but syncback or .rbxm export is needed to get Studio-made content into git.

### Gaps
- No pricing or quota info found for Assistant, Cube or MCP generation tools.
- The exact date the MCP server became built into Studio was not found.

## 5. Templates and monorepo patterns for many games

### Takeaway
No official "game factory" template exists. The practical pattern:
- One repo with shared packages for data, UI and utilities.
- One Rojo project file per game.
- ProfileStore for player data.

Knit is archived, so avoid it for new code.

### Cited Findings
- Knit: "Knit has been archived and will no longer receive updates". The repo was archived on Jul 31, 2024. — [Sleitnick/Knit](https://github.com/Sleitnick/Knit)
- ProfileStore (loleris) replaces ProfileService. ProfileService is "stable but no longer supported". ProfileStore uses session locking per DataStore key and is not meant for global data or leaderboards. Existing ProfileService profiles load with the same keys. — [ProfileStore DevForum](https://devforum.roblox.com/t/profilestore/3190543); [ProfileService thread](https://devforum.roblox.com/t/667805)
- Nevermore (Quenty) is a large monorepo of Roblox packages with its own deploy and test tooling. — [Nevermore deploy](https://quenty.github.io/NevermoreEngine/docs/deploy)
- Roblox's dev container template switched its default toolchain manager from Aftman to Rokit. — [DevForum Roblox/Rojo dev containers](https://devforum.roblox.com/t/robloxrojo-for-dev-containers-start-developing-instantly-on-any-device/3043417)

### Inferences
- Suggested repo layout:
  - `packages/` for shared Luau modules, referenced by each game via Rojo `$path` (no publishing needed).
  - `games/<name>/default.project.json` plus `games/<name>/src`.
  - A root `rokit.toml`, `wally.toml`, `selene.toml` and `stylua.toml`.
  - A `.github/workflows` matrix over games.
- Write shared services as plain ModuleScripts with no framework. Without Knit, a simple service/controller pattern is enough and easier for AI agents to read.

### Gaps
- No source found on a maintained Knit successor, or on widely used 2026 frameworks (e.g. Flamework is roblox-ts only).
- No official Roblox multi-game template found.

## 6. What a non-coder needs to install on a Mac

### Takeaway
Minimum install:
- Roblox Studio
- git (via Xcode Command Line Tools)
- Rokit (it installs Rojo, Wally, Lune, selene and StyLua)
- VS Code with the Luau LSP extension (optional for a non-coder)
- Claude Code, connected to Studio's built-in MCP

Plus a Roblox account and an Open Cloud API key stored in GitHub secrets.

### Cited Findings
- Rokit installs with one curl command on macOS. — [Rokit GitHub](https://github.com/rojo-rbx/rokit)
- Rojo flow: `rokit install`, `rojo plugin install`, `rojo serve`, then connect the plugin. — [Roblox Rojo page](https://create.roblox.com/docs/projects/rojo)
- Studio MCP on Mac uses `/Applications/RobloxStudio.app/Contents/MacOS/StudioMCP` and needs the latest Studio. — [Roblox Studio MCP docs](https://create.roblox.com/docs/studio/mcp)
- The API key must be user-owned to publish. — [Place publishing guide](https://create.roblox.com/docs/cloud/guides/usage-place-publishing)

### Inferences
- Suggested order:
  1. Xcode CLT (`xcode-select --install`, gives git)
  2. Roblox Studio
  3. Claude Code
  4. Rokit
  5. `rokit install` in the repo
  6. `rojo plugin install`
  7. Turn on MCP in Studio
- Claude Code can run steps 4 onward for the user.

### Gaps
- Homebrew vs. no Homebrew, and Node needs for Claude Code installs, were not researched here.
