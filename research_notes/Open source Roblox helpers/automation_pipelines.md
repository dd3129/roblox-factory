# Open-source automation pipelines for Roblox games

Researched 2026-12-18. Stars and last-push dates were pulled from the GitHub API and release feeds on that day.
Builds on `../Roblox game factory plan/tooling.md` and does not repeat it. That file already covers Rojo 7.8 `rojo upload`, the publish endpoint and scopes, Luau Execution, place-ci-cd-demo, Jest-Lua and Rokit.

"Last push" means the last push to any branch (GitHub `pushed_at`). It is not always a code commit.

## Top picks (short version)

| Need | Pick | Why |
|---|---|---|
| Publish places from CI | `rojo upload` (7.8.0) or raw `curl` PATCH | Already in our stack, no new tool needed |
| Build + test + deploy in one CLI | **@quenty/nevermore-cli** | Very active (v4.56.0, 2026-12-08): deploy, Luau Execution tests, asset upload |
| Upload images/audio, generate ID code | **Asphalt** | Maintained Tarmac successor that writes Luau/TS ID modules |
| Scripts that call Open Cloud | **Lune + `net.request`** against the official OpenAPI spec | No Lune Open Cloud lib exists; Roblox publishes `openapi.json` |
| Node/TS dashboard backend | **openblox** | Widest Open Cloud + classic API coverage, about 650 downloads/week |
| Python scripts | **rblx-open-cloud** | Maintained; covers dev products, game passes, datastores, messaging |
| Icons, thumbnails, passes, products as config | Write our own thin Lune script | Mantle is unmaintained; the official APIs now cover this |
| Analytics for the dashboard | **Analytics Query API (BETA)** | Official DAU/revenue/retention by universe; no OSS dashboard found |

## 1. Open Cloud client libraries

| Tool | Link | Stars | Last push / release | License | What it does for us | Verdict |
|---|---|---|---|---|---|---|
| rbxcloud (Sleitnick) | [GitHub](https://github.com/Sleitnick/rbxcloud) | 144 | push 2025-03-23; v0.17.0 2025-03-21 | MIT | Rust CLI and library. v1: assets, datastores, messaging, place publish. v2: universes, places, user restrictions, notifications, Luau Execution. No v2 datastores. | **MAYBE**: good one-line CLI, but no updates in 21 months. It may lag new scopes, as Rojo 7.8 did. |
| openblox | [GitHub](https://github.com/MightyPart/openblox) (redirects; mirror/docs at [cameronpcampbell/openblox](https://github.com/cameronpcampbell/openblox), 42★) | ~42 | npm v1.0.62 published 2025-05-17; repo push 2025-06-19 | MIT | Typed TS wrapper for Open Cloud and classic APIs; runs on Node and Bun. About 653 npm downloads/week (Dec 10–16, 2026). | **KEEP** (for a Node dashboard). Most complete TS option. It has had no release in 19 months, so new 2026 APIs (analytics, ads) are probably missing. |
| @relatiohq/opencloud | [GitHub](https://github.com/relatiocc/opencloud) | 24 | v1.10.2 2025-11-20 | MIT | Small, zero-dependency TS SDK. Not every endpoint is covered. About 258 downloads/week. | **MAYBE**: newer and lighter than openblox, but less coverage. |
| rblx-open-cloud (Python) | [GitHub](https://github.com/treeben77/rblx-open-cloud) | 40 | push 2026-09-15; PyPI v2.3.0 2025-12-30 | MIT | Python wrapper: datastores, messaging, assets, dev products, game passes. | **KEEP** if we script in Python; it is the most active Python option. |
| ro.py | [GitHub](https://github.com/ro-py/ro.py) | 131 | push 2025-09-02 | MIT | Classic web API wrapper (cookie-based), not Open Cloud. | **SKIP**: uses cookie auth and the wrong API family. |
| opencloud.js, dynablox_opencloud | [opencloud.js](https://github.com/ItsRune/opencloud.js), [dynablox](https://github.com/dynabloxjs/dynablox_opencloud) | 0 / 14 | 2023-04 / 2022-12 (archived) | MIT | Old JS/Deno wrappers. | **SKIP**: dead. |
| Lune Open Cloud lib | none found | n/a | n/a | n/a | No Lune or pesde Open Cloud package was found in searches. | **Write our own**: a thin `net.request` wrapper in `tools/opencloud.luau`. |
| Official OpenAPI spec | [docs page](https://create.roblox.com/docs/cloud/reference/openapi), raw [`openapi.json`](https://create.roblox.com/docs/cloud/openapi.json), also in [Roblox/creator-docs](https://github.com/Roblox/creator-docs) (957★, push 2026-12-17, CC-BY-4.0) | n/a | live | CC-BY-4.0 | OpenAPI 3.0.4 for all of v2 and parts of v1. Can generate clients. Docs warn the `x-roblox-*` extensions are experimental. | **KEEP**: the source of truth. Have the agent read it before writing API calls. |
| Lune | [GitHub](https://github.com/lune-org/lune) | 1,020 | v0.11.2 2026-11-30 | MPL-2.0 | Luau runtime with HTTP, fs, process and rbxl read/write. | **KEEP**: already in our stack; it will host our Open Cloud scripts. |

## 2. CI: build, test, publish

| Tool | Link | Stars | Last push / release | License | What it does for us | Verdict |
|---|---|---|---|---|---|---|
| Nevermore CLI | [docs](https://quenty.github.io/NevermoreEngine/docs/deploy), [repo](https://github.com/Quenty/NevermoreEngine) | 654 (monorepo) | npm `@quenty/nevermore-cli` v4.56.0 2026-12-08; repo push 2026-12-17 | MIT | `nevermore deploy run --publish` builds with Rojo and uploads. `nevermore test` runs tests through Luau Execution. `nevermore deploy asset upload` uploads assets. `batch deploy` handles many packages. Reads `ROBLOX_OPEN_CLOUD_API_KEY`. About 2,879 downloads/week. | **KEEP** (to try): the most active all-in-one tool. Needs Node 18+. It is unclear how well it works without Nevermore packages; docs suggest `--place-file` works with any .rbxl. |
| Roblox/place-ci-cd-demo | [GitHub](https://github.com/Roblox/place-ci-cd-demo) | 45 | push 2024-09-17, **archived** | MIT | Reference workflow (covered in tooling.md). | **KEEP as a pattern** to copy into our own `.github/workflows`. Do not depend on it. |
| save-to-roblox action | [GitHub](https://github.com/tenx29/save-to-roblox) | 3 | not verified | Apache-2.0 | GitHub Action that uploads an .rbxl. Unclear which endpoint it uses (README links the old universes v1). | **SKIP**: `rojo upload` or curl does the same with fewer unknowns. |
| run-in-roblox | [GitHub](https://github.com/rojo-rbx/run-in-roblox) | 80 | last release v0.3.0 2020-07-20; push 2024-03 | MIT | Runs a script in a local Studio. Needs Studio installed on the CI machine. | **SKIP**: dead, and replaced by Luau Execution. |
| jest-rodeo | [GitHub](https://github.com/revvy02/jest-rodeo) | 1 | push 2025-11-24 | none stated | Runs Jest-Lua through Luau Execution. | **SKIP**: tiny, no license. Use Nevermore test or our own Lune script. |
| jestir | not found | n/a | n/a | n/a | Named in tooling.md, but no repo, npm or crates.io entry found. | **Could not verify.** |
| Jest-Lua | [GitHub](https://github.com/jsdotlua/jest-lua) | not fetched (rate limit) | v3.10.0 2024-12-23 | MIT | Test framework (in tooling.md). | **KEEP** (already chosen). Note: no release in about 2 years. |

**Our own CI plan (no new deps):** `rokit install` → `stylua --check`, `selene`, `luau-lsp analyze` → `rojo build` → upload to test place → Luau Execution runs Jest → on `main`, `rojo upload` to prod → optional `POST /cloud/v2/universes/{u}:restartServers`.

## 3. Assets: images, audio, meshes, icons, thumbnails

| Tool | Link | Stars | Last push / release | License | What it does for us | Verdict |
|---|---|---|---|---|---|---|
| Asphalt | [GitHub](https://github.com/jackTabsCode/asphalt) | 174 | v2.0.2 2026-07-13; push 2026-07-28 | MIT | Uploads images (including SVG converted to PNG), audio, video, animations and models, then writes Luau/TS ID modules. Config is `asphalt.toml`. Uploads as a user or a group. Needs `asset:read` and `asset:write`. Advises against using it for FBX/GLTF (use the 3D Importer). | **KEEP**: the standard asset pipeline for AI-made art and sound. |
| Tarmac | [GitHub](https://github.com/Roblox/tarmac) | 144 | v0.8.2 2025-01-31; push 2025-07-23 | MIT | Original asset sync tool (images only). | **SKIP**: Asphalt replaced it. |
| rojo-rbx/tarmac | [GitHub](https://github.com/rojo-rbx/tarmac) | 35 | push 2024-03 | MIT | Old fork. | **SKIP**. |
| Icons and thumbnails (official API, no OSS tool) | [guide](https://create.roblox.com/docs/cloud/guides/experience-icons-and-thumbnails) (updated 2026-12-18) | n/a | live | n/a | Upload the image with `POST /assets/v1/assets`. Set the icon with `PATCH /assets/v1/assets/{placeId}?updateMask=icon`. Set detail thumbnails with `?updateMask=previews` (send the whole list). Homepage A/B thumbnails use `thumbnail-personalization-api/v1/universes/{u}/...` (experimental; scopes `universe.thumbnail:read/write`; up to 5). | **KEEP**: write about 60 lines of Lune for this. No OSS tool covers it today. |

## 4. Localization

- **No OSS tool found** that syncs Roblox localization tables from git. Checked 2026-12-18.
- Official API (legacy family, API-key OK, scope `legacy-universe:manage`): [docs](https://create.roblox.com/docs/cloud/reference/features/localization)
  - `GET /legacy-localization-tables/v1/localization-table/tables/{tableId}/entries`
  - `PATCH /legacy-localization-tables/v1/localization-table/tables/{tableId}` updates entries
  - Auto-translate toggles: `PATCH .../autolocalization/games/{gameId}/settings` and `legacy-game-internationalization/.../automatic-translation-status`
  - Limit: 100/min per key owner
- Translated icons go through the legacy game-internationalization route ([guide](https://create.roblox.com/docs/cloud/guides/experience-icons-and-thumbnails)).
- **Verdict: KEEP the API; build our own.** Store `locales/*.csv` in git, have the agent translate, and PATCH the table from a Lune script.

## 5. Analytics, liveops, data

| Tool / API | Link | Stars | Last push | License | What it does for us | Verdict |
|---|---|---|---|---|---|---|
| Analytics Query API (official, **BETA**) | [guide](https://create.roblox.com/docs/cloud/guides/analytics), [DevForum test post 2026-07-24](https://devforum.roblox.com/t/open-cloud-analytics-query-api-is-live-beta-%E2%80%94-tested-documented-with-a-client/4753664) | n/a | live | n/a | `POST /analytics-query-api/v1/universes/{u}/metrics` returns DAU, revenue, retention and more, in buckets from 1 minute to 1 month. Long queries are polled. Scope `universe.analytics:read`. | **KEEP**: feeds our factory dashboard directly. Beta, so the schema may change. |
| OSS analytics dashboard | none found | n/a | n/a | n/a | No open-source Roblox analytics dashboard was found. | Build it into our `app/`. |
| MessagingService publish (official) | [universes ref](https://create.roblox.com/docs/cloud/reference/features/universes) | n/a | live | n/a | `POST /cloud/v2/universes/{u}:publishMessage` with `topic` and `message` (scope `universe-messaging-service:publish`). Use it to start live events or broadcast to all servers. | **KEEP**. |
| Restart servers (official) | same | n/a | live | n/a | `POST /cloud/v2/universes/{u}:restartServers` (scope `universe:write`). Restarts old-version servers after a publish. | **KEEP**: add it as a deploy step. |
| OpenCloudTools | [GitHub](https://github.com/jlwitthuhn/OpenCloudTools) | 60 | push 2025-04-12 | GPL-3.0 | Desktop app (Win/mac) for browsing DataStores and sending MessagingService messages via Open Cloud. | **MAYBE**: handy for a person to inspect data by hand. GPL is fine for a tool we only run. |
| DataStoria | [GitHub](https://github.com/this-fifo/DataStoria) | 3 | push 2026-03-19 | Apache-2.0 | VS Code extension: DataStore v2 explorer with revision diffs. | **MAYBE**: tiny project. |
| DataDelve | [GitHub](https://github.com/pinehappi/DataDelve) | 53 | push 2026-02-05 | GPL-3.0 | Studio plugin DataStore editor. | **SKIP** for automation (Studio only). Fine for hand debugging. |
| DataScope | [GitHub](https://github.com/Pyseph/DataScope) | 21 | push 2026-07-21 | none stated | Studio plugin with search and version history. | **SKIP**: Studio only, no license. |

## 6. Experience config as code, monetization, ads

| Tool / API | Link | Stars | Last push / release | License | What it does for us | Verdict |
|---|---|---|---|---|---|---|
| Mantle | [GitHub](https://github.com/blake-mealey/mantle) | 119 | v0.11.18 2025-03-14; push 2026-05-28 | MIT | Infra-as-code for places, passes, products, icons and more. README says "**Mantle is no longer maintained.**" | **SKIP**: unmaintained and largely cookie-based. Copy the YAML idea, not the tool. |
| Universe settings (official) | [ref](https://create.roblox.com/docs/cloud/reference/features/universes) | n/a | live | n/a | `PATCH /cloud/v2/universes/{u}` sets voice chat, private server price, device toggles and social links (`universe:write`). Name and description go on `PATCH .../places/{placeId}`. | **KEEP**: back it with a `game.toml` in each repo. |
| Game passes API (official, **BETA**) | [ref](https://create.roblox.com/docs/cloud/reference/features/game-passes) | n/a | live | n/a | `/game-passes/v1/universes/{u}/game-passes`: create, update and list, with icon and price. Limit 5 req/s. | **KEEP**: generate passes from config. |
| Developer products API (official, **BETA**) | [ref](https://create.roblox.com/docs/cloud/reference/features/developer-products) | n/a | live | n/a | `/developer-products/v2/universes/{u}/developer-products`: create, update and list, with icon. Limit 10 req/s. | **KEEP**. |
| Ads Manager API (official, **experimental**) | [guide](https://create.roblox.com/docs/cloud/guides/advertising), [DevForum](https://devforum.roblox.com/t/test-ads-manager-api-now-on-open-cloud/4766543) | n/a | live | n/a | `apis.roblox.com/ads-management/v1`: list experiences you can advertise, then create, update and check campaigns. Scopes `ad.campaign:read/write`, `ad.billing:read`. No reporting in v1. Billing setup is manual. To change a creative, make a new campaign. Roblox says not for production-critical use yet. | **MAYBE**: fine for launching test campaigns from a script. Read results in Ads Manager. |
| Studio MCP + Open Cloud | [docs](https://create.roblox.com/docs/studio/mcp-open-cloud) (no date; ©2026) | n/a | live | n/a | Lets Claude call Open Cloud through Studio with **no API key**: settings, publishing, server restarts, assets, thumbnails, passes, products, ads, analytics and messaging. Permissions are set per game in the MCP Permissions tab. Some scopes are excluded. | **KEEP** for local agent work. CI still needs an API key. |
| Roblox/studio-rust-mcp-server | [GitHub](https://github.com/Roblox/studio-rust-mcp-server) | not fetched | last release titled "**Product discontinued**", 2026-04-03 | n/a | Old open-source MCP. | **SKIP**: replaced by the MCP built into Studio. |

## Couldn't verify

- jestir: no repo or package found.
- Jest-Lua and studio-rust-mcp-server star counts: GitHub API rate limit hit.
- Last push date and full README details for save-to-roblox.
- Whether openblox covers the 2026 APIs (analytics, ads, thumbnail personalization). It is probably missing them, judging by the 2025-05 release date.
- Whether Nevermore CLI works cleanly on a plain Rojo repo without Nevermore packages. Needs a hands-on test.
- Whether developer-products v2 accepts OAuth: docs say yes, a DevForum post said no.
- Current Analytics Query API access for all accounts: a 2026-07 DevForum post said it was unconfirmed.
- Whether a universe-wide "server size" can be set by API: not found in the v2 universe docs.

## Suggested next steps for the factory

1. Add `asphalt` to `rokit.toml` (check whether it is published as a Rokit-installable GitHub release).
2. Write `tools/opencloud.luau` (Lune). Include: publish, restartServers, publishMessage, setIcon, setPreviews, upsertPass/Product, pushLocalization, queryMetrics.
3. Put a `game.toml` in each game repo (settings, passes, products, icon, thumbnails, locales). A CI job applies it, Mantle-style.
4. Have the dashboard (`app/`) read the Analytics Query API per universe.
5. Trial `nevermore deploy` and `nevermore test` on one game. Keep it only if it beats our own small script.
