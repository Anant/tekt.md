# #136 (MCP-05): what OpenMausBot and Rakazo bring out of the box

**Issue:** https://github.com/Anant/tekt.md/issues/136 (lane MCP-05 of epic https://github.com/Anant/tekt.md/issues/131)
**Data:** [`data/track-b.openmausbot-rakazo.yaml`](data/track-b.openmausbot-rakazo.yaml): 274 `surface` items, 25 `candidates`, 2 `excluded` (hosted dependencies)
**Date researched:** 2026-12-17. **Status:** research artifact only. It changes no catalog entry, installer or page.

## How this was researched

| Repository | Commit read | Licence |
| --- | --- | --- |
| `milind-soni/OpenMausBot` | [`7272536`](https://github.com/milind-soni/OpenMausBot/tree/7272536473671d58babe5bc4b557d2dd73ef65c4) | Apache-2.0, except `enterprise/` (source-available) |
| `elie222/rakazo` | [`3eae382`](https://github.com/elie222/rakazo/tree/3eae382bfe082ec9d552476c7aada6805a5408fc) | Apache-2.0 |

- **Source only.** Both repositories were fetched at the pinned commits and read. Nothing was built, installed or run. `install-images.sh` and every engine installer were left alone.
- **Other sources.** Stars, fork flags and dates come from the GitHub search API. Package metadata for `openmausbot` and `@rakazo/cli` comes from registry.npmjs.org. Each external component's licence was read from its own licence file at `HEAD`.
- **Citations.** Every source link in this page and in the data file is pinned to the commit read. Anything that could not be confirmed is marked **not verified**.
- **Validator.** `docs/issues/131-mcp-cli/schema.json` and `tools/check-candidates.js` (MCP-01, #132) are not on `dev` yet. The data file was checked by hand against the #132 spec: required fields, enums, track A stars above 100, no future dates, `not verified` fields listed in `not_verified`, env names only, no token-like strings, and surface items pinned to a SHA. Run `check-candidates.js` on it once #132 merges.

## Upstream, not mirrors

| Check | OpenMausBot | Rakazo |
| --- | --- | --- |
| GitHub `fork` flag | `false` | `false` |
| Created | 2026-08-11 | 2026-08-13 |
| Stars / forks (2026-12-17) | 32,650 / 4,719 | 12,020 / 2,160 |
| Repositories with the same name | 116 by name search. The next-largest is the same owner's `openmausbot-teams` (156 stars). The rest are copies with 0 to 14 stars, created from 2026-08-14 onwards (e.g. `evoclock/OpenMausBot`, `OpenMausBot-app/OpenMausBot`, `yangshun2005/OpenMausBot-cn`). | 140 by name search. Every other result has 0 stars and was created from 2026-09 onwards. |
| Points back to it | Rakazo's [`NOTICE`](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/NOTICE#L3-L7) links `https://github.com/milind-soni/OpenMausBot`. [`package.json`](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/package.json#L6-L10) and the npm package `openmausbot` (latest 0.1.209) both name that repository. | [`apps/cli/package.json`](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/apps/cli/package.json#L8-L12), npm `@rakazo/cli` (latest 0.1.3) and [`server.json`](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/server.json) all name `github.com/elie222/rakazo`. Homepage: rakazo.com. |

Both pinned repositories are the upstreams. The copies carry no `fork` link, so `fork=false` alone does not prove anything. The proof is the age, the star counts, and the NOTICE and npm back-links above.

---

## Summary tables

Counts are rows in the data file's `surface` list. "Not verified" means the code or docs read did not settle the default.

### OpenMausBot

| Type | Items | On | Opt-in | Not verified | Notes |
| --- | ---: | ---: | ---: | ---: | --- |
| `cli-command` | 39 | 39 | 0 | 0 | `openmausbot` launcher plus about 30 headless verbs |
| `bundled-mcp` | 14 | 2 | 1 | 11 | `agents` (on), `composio` (on in packaged builds), its own MCP server (opt-in), 11 other reserved server names |
| `mcp-client` | 5 | 3 | 2 | 0 | stdio, Streamable HTTP, SSE; org allowlist; inheriting Claude Code's servers |
| `builtin-tool` | 76 | 61 | 15 | 0 | the `agents` tool catalog; on means it is in the catalog's `default` profile |
| `toolset` | 2 | 0 | 2 | 0 | tool bridge, per-bot tool selection |
| `skill` | 16 | 2 | 2 | 12 | 12 skills in the repo's `skills/` folder; whether they are on by default is not verified |
| `external-cli` | 44 | 19 | 25 | 0 | 24 engine CLIs (opt-in), 19 CLIs in the server image, the `ENGINES` build arg |

### Rakazo

| Type | Items | On | Opt-in | Not verified | Notes |
| --- | ---: | ---: | ---: | ---: | --- |
| `cli-command` | 8 | 8 | 0 | 0 | 7 `rakazo` commands, plus the server admin CLI |
| `bundled-mcp` | 3 | 2 | 1 | 0 | Rakazo's own MCP server (`/api/mcp`); Parallel MCP web search (on in new `.env` templates); Keenable |
| `mcp-client` | 7 | 2 | 5 | 0 | remote HTTPS and OpenAPI on; private endpoints and stdio opt-in |
| `builtin-tool` | 25 | 2 | 4 | 19 | 130 built-in tool names in 23 groups, plus code mode |
| `toolset` | 6 | 2 | 4 | 0 | tool bridge (always on); 4 managed catalogs (opt-in) |
| `skill` | 4 | 3 | 0 | 1 | library, bot-saved skills, teach-by-showing; no bundled bot skills found |
| `plugin` | 2 | 2 | 0 | 0 | plugins; OpenAI-compatible endpoint |
| `external-cli` | 23 | 16 | 7 | 0 | 16 CLIs in the bot computer image; 4 model CLIs, `deno`, `npx`, `ssh` (opt-in) |

---

## OpenMausBot

OpenMausBot is "a local-first chat app for running a team of AI agents" ([`package.json`](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/package.json#L5)). It ships as a desktop app, an npm CLI, a Docker server image and a hosted "MausBot Cloud". A bot runs on an **engine**. An engine is either an external agent CLI (Claude Code, Codex, Gemini CLI and others) or an API model.

### Its own CLI and headless mode

`npm install -g openmausbot` (Node.js 24 or newer) installs the `openmausbot` command. The npm build declares it as `bin: { openmausbot: "cli.js" }` ([`scripts/build-npm-package.mjs` L51](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/scripts/build-npm-package.mjs#L51)).

- **Launcher** ([`docs/cli-onboarding.md` L59–L67](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/docs/cli-onboarding.md#L59-L67)): bare `openmausbot` (first run starts a setup wizard), `setup`, `--no-open`, `--local`, `--no-pair`, `pair`, `devices`, `serve`, `account login`. The setup wizard needs an interactive terminal. **`openmausbot serve` starts with no prompts and no browser**, which makes it the headless server.
- **Headless verbs** ([`docs/headless-cli.md` L129–L161](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/docs/headless-cli.md#L129-L161)): `login`, `logout`, `whoami`, `servers`, `use`, `connect`, `token create|list|revoke`, `doctor` (plus `--host` and `--data`), `status`, `bots`, `channels`, `models`, `bots get|delete|pause|resume`, `stop`, `threads …`, `computers …`, `messages`, `send`, `run`, `wait`, `interrupt`, `export`, `events`, `team apply|export`, `engine set|list`, `new-bot`, `new-channel`, `set-model`, `edit`, `mcp`.
- **Non-interactive options:**
  - **Output:** `--json` prints exactly one JSON document on stdout, failures included. Progress goes to stderr as JSON lines; `--quiet` drops it ([L108–L114](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/docs/headless-cli.md#L108-L114)).
  - **Exit codes:** documented: 0 done, 1 failed, 2 bad input or a missing `--yes`, 3 needs input, 4 needs sign-in or timed out, 5 not allowed or unreachable, 6 busy, 7 not found, 8 data problem, 130 Ctrl-C ([L116–L127](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/docs/headless-cli.md#L116-L127)).
  - **Destructive verbs:** need `--yes` in scripts; `--dry-run` only prints what would change. "There is no flag that skips a permission or an approval" ([L172–L177](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/docs/headless-cli.md#L172-L177)).
  - **Auth:** `OPENMAUSBOT_URL` / `--url`, `OMB_PORT` / `--port`, and `OPENMAUSBOT_TOKEN` / `--token-file`. There is deliberately **no `--token` flag**, because a command line can be read by other programs ([L62–L91](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/docs/headless-cli.md#L62-L91)). CI uses expiring tokens (`token create --expires 90d`).
  - **Long-running jobs:** `run … --timeout --on-input exit|wait|stop --on-timeout leave|stop --strict --export DIR` ([L234–L256](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/docs/headless-cli.md#L234-L256)), plus a GitHub Actions sketch ([L566–L587](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/docs/headless-cli.md#L566-L587)).
  - **Declarative setup:** `team apply FILE` makes a workspace match a YAML team file; `--check` exits 6 on drift ([L359–L400](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/docs/headless-cli.md#L359-L400)).
- **Per-bot HTTP API:** each bot can also take messages over HTTP. It is off by default, per bot ([`docs/bot-api.md` L1–L4](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/docs/bot-api.md#L1-L4)).

### OpenMausBot as an MCP server: yes (stdio)

`openmausbot mcp`, or `mcp-server.js` inside the desktop app, is a **local stdio MCP server** with 19 tools ([`docs/mcp-server.md` L125–L131](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/docs/mcp-server.md#L125-L131)):

- **Inspect:** `get_system_health`, `list_bots`, `list_channels`, `get_bot_messages`, `get_channel_messages`, `search_messages`, `list_available_models`
- **Create and organize:** `create_bot`, `update_bot_profile`, `create_channel`, `update_channel`, `create_task`, `switch_task`, `rename_task`
- **Run work:** `send_bot_message`, `send_channel_message`, `wait_for_conversation`, `interrupt_conversation`, `set_bot_model`

v1 cannot approve requests, delete data, import teams, change credentials or control computers ([L12–L14](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/docs/mcp-server.md#L12-L14)). Read-only tools work on loopback without a token. Tools that change anything need a paired session token (`OPENMAUSBOT_TOKEN`). The server finds the app on ports 8799, 18799 and 28799, or uses `OMB_PORT` / `OPENMAUSBOT_URL`.

It is recorded as `opt-in` because an MCP client has to be configured, and paired for any tool that changes something.

### Built-in tools (`agents` server)

Every bot turn is sent OpenMausBot's own tool server, `agents` ([`docs/agents-tool-bridge.md` L3–L4](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/docs/agents-tool-bridge.md#L3-L4)).

The pinned catalog golden [`full.tools-list.json`](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/server/drivers/agents-catalog-goldens/full.tools-list.json) has **76 tools**. Its `default` profile in [`profiles.json`](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/server/drivers/agents-catalog-goldens/profiles.json) lists **61**. The other 15 appear only in feature profiles (voice, shared computers, X, images, video, hosting, skills): `list_shared_computers`, `shared_computer`, `send_voice_note`, `x_search`, `research_search`, `research_endpoint`, `research_call`, `edit_image`, `generate_image`, `generate_video`, `generate_speech`, `publish_app`, `check_app_hosting`, `skills_list`, `skill_manage`.

The bridge doc says a turn is sent "27 to 39 tools". That does not match the golden's 61, and this lane did not reconcile the two. The data file follows the golden.

Highlights of the default set:

- **Coordination:** `coordinate_bots`, `swarm`, `run_workflow`
- **Computers:** `vm_exec`, `select_computer`
- **UI and publishing:** `show_html`, `publish_page`
- **Self-management:** `mcp_server` (lets a bot restart a custom MCP server), `trigger` / `wait_until` (scheduling), `memory_update`, `session_search`
- **Credentials:** `request_credential`, `fill_login`

Two switches change how the tools are offered:

- **Agents tool bridge** (`find_tool` / `use_tool`): **off by default**. It is on without the switch for bots on a local model, and `OMB_AGENTS_TOOL_BRIDGE=1` or `features.agentsToolBridge` turns it on ([L19–L23](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/docs/agents-tool-bridge.md#L19-L23)).
- **Per-bot tool selection** (`native:*`, `mcp:SERVER:TOOL`): opt-in. Claude, Codex and the other agent engines can only narrow MCP tools, not their own built-ins ([`docs/tool-selection.md` § Engine support](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/docs/tool-selection.md#L78-L90)).

### Bundled MCP servers

[`shared/mcp-name.ts` L2–L16](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/shared/mcp-name.ts#L2-L16) reserves 13 names for OpenMausBot's own servers: `ogb`, `computer`, `agents`, `composio`, `data`, `browser`, `email`, `icloudcalendar`, `device`, `phone`, `dweb`, `openmausbot_connectors`, `openmausbot_phone`.

Verified details:

- **`agents`:** on, on every turn.
- **`browser`:** starts **agent-browser as a stdio MCP server** (`agent-browser mcp --tools core --no-webmcp`, [`server/browser-engine.ts` L678](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/server/browser-engine.ts#L678)).
- **`composio`:** see [Hosted dependencies](#hosted-dependencies-not-open-source-candidates).

The default state of the other names was not verified.

### MCP client, and stdio behaviour

- **Server types.** Custom servers can be a command (stdio), a Streamable HTTP URL or an SSE URL, and every engine reaches all three ([`docs/custom-mcp-servers.md` L418–L424](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/docs/custom-mcp-servers.md#L418-L424)). Anyone with the app can add one by pasting a `claude mcp add` line, an `npx` / `uvx` / `docker run` line or an `mcpServers` block.
- **No default-deny for stdio.** OpenMausBot does **not** default-deny local stdio servers. Its protections are:
  - custom servers are "never pre-approved": each call raises an Allow/Deny card (Claude), the on-request policy (Codex) or the agent's own ask (ACP) ([L587–L591](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/docs/custom-mcp-servers.md#L587-L591));
  - reserved names and `OMB_*` env names are refused;
  - a test run is stopped after the handshake or 8 seconds;
  - a stdio "result gate" trims large results to `OMB_MCP_RESULT_BUDGET` (8,000 characters) ([L639–L648](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/docs/custom-mcp-servers.md#L639-L648)).
- **Org allowlist.** An allowlist applies only when the computer is connected to an organization whose Admin turns custom servers off ([L526–L534](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/docs/custom-mcp-servers.md#L526-L534)).
- **Claude Code's own setup.** Claude bots do **not** inherit the machine's Claude Code MCP servers, skills or hooks unless "Also use my Claude Code MCP servers" is turned on ([L460–L466](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/docs/custom-mcp-servers.md#L460-L466)).
- **Plaintext values.** MCP header and env values are stored as plaintext in a 0600 `config.json` ([`docs/cli-onboarding.md` § Credentials](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/docs/cli-onboarding.md#L80-L84)).

### Skills

- **Bot-written skills.** "Bots may write their own skills" is **on** by default; "Learn skills automatically" is **off**. The skills library is behind `features.skillsLibrary` ([`skills.mdx` L20–L55](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/apps/docs/content/docs/features/skills.mdx#L20-L55)).
- **Imported skills.** Imports arrive switched off. A pattern scan warns but never blocks.
- **Repo skills.** The repo ships 12 skills in [`skills/`](https://github.com/milind-soni/OpenMausBot/tree/7272536473671d58babe5bc4b557d2dd73ef65c4/skills): `animated-avatar`, `connected-app-pages`, `create-verification-skill`, `data-dashboards`, `openmausbot-docs`, `phone-connection`, `phone-harness`, `publish-to-netlify`, `script-burgers`, `social-posts`, `video-studio`, `wrap-api`. They are loaded as bundled skills at start (`server/index.ts` L1408), but whether each bot has them on by default was not verified. Three wrap external tools: `video-studio` (ffmpeg), `publish-to-netlify` (Netlify hosting) and `wrap-api` (writes a small MCP server).
- **Claude Code's skills.** Claude Code's own bundled skills are kept but listed by name only ([`claude-bundled-skills.ts` L9–L23](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/server/drivers/claude-bundled-skills.ts#L9-L23)).

### External CLIs it calls

**Engines (opt-in).** [`server/runtime/capabilities.ts` L17–L51](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/server/runtime/capabilities.ts#L17-L51) lists 24 agent engines and 9 API-model engines. The person picks the engine, and setup asks before installing a missing CLI ([`docs/cli-onboarding.md` L24](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/docs/cli-onboarding.md#L24)). Each driver records its install line:

| Engine CLI | Install line in the driver | Licence (read) | In `candidates` |
| --- | --- | --- | --- |
| `claude` (Claude Code) | `npm install -g @anthropic-ai/claude-code` ([claude.ts L409](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/server/drivers/claude.ts#L409)) | proprietary | no |
| `codex` | `npm install -g @openai/codex` ([codex.ts L200](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/server/drivers/codex.ts#L200)) | Apache-2.0 | yes |
| `gemini` | `npm install -g @google/gemini-cli` ([gemini.ts L51](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/server/drivers/acp/gemini.ts#L51)) | Apache-2.0 | yes |
| `pi` | `npm install -g @earendil-works/pi-coding-agent` ([pi.ts L84](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/server/drivers/pi.ts#L84)) | MIT | yes |
| `omp` (oh-my-pi) | `npm install -g @oh-my-pi/pi-coding-agent` ([omp.ts L49](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/server/drivers/acp/omp.ts#L49)) | MIT | yes |
| `opencode` | `npm install -g @opencode/cli` ([opencode-go.ts L778](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/server/drivers/acp/opencode-go.ts#L778)) | MIT | yes |
| `cline` | `npm install -g cline` ([cline.ts L110](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/server/drivers/acp/cline.ts#L110)) | Apache-2.0 | yes |
| `qwen` | vendor `curl \| bash` ([qwen.ts L221](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/server/drivers/acp/qwen.ts#L221)) | Apache-2.0 | yes |
| `kimi` | vendor `curl \| bash`; npm `@moonshot-ai/kimi-code` ([kimi.ts L574](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/server/drivers/acp/kimi.ts#L574)) | MIT | yes |
| `hermes` | vendor `curl \| bash` ([hermes.ts L509](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/server/drivers/acp/hermes.ts#L509)) | MIT | yes (surface in MCP-04) |
| `vibe-acp` (Mistral Vibe) | vendor `curl \| bash` ([mistral-vibe.ts L149](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/server/drivers/acp/mistral-vibe.ts#L149)) | Apache-2.0 | yes |
| `dsh` (DeepSeek) | `npm install -g @deepseek-ai/dsh` ([deepseek.ts L350](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/server/drivers/acp/deepseek.ts#L350)) | MIT | yes |
| `mcode` (MiniMax) | `npm install -g @minimax-ai/code` ([minimax-code.ts L117](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/server/drivers/acp/minimax-code.ts#L117)) | MIT | yes |
| `agy` (Antigravity), `grok`, `droid`, `copilot`, `kiro-cli`, `devin`, `qodercli`, `command-code`, Muse Code, Grok Build (`@cursor/sdk`), custom ACP | vendor installers or npm, see the data file | proprietary, unlicensed or not stated | no (surface only) |

Every external engine is `opt-in`. Several engines' listed installers are vendor `curl | bash` scripts. OpenMausBot runs those only when a person accepts the install.

**Self-hosted server image (on).** The image ships these for bots' shells ([`Dockerfile` L82–L86, L99–L119, L150–L164, L240–L261](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/Dockerfile#L240-L261)):

- **Source control and network:** `git`, `openssh-client`, `curl`
- **Browser:** `agent-browser` 0.45.0, with Chrome for Testing (amd64) or Debian Chromium (arm64)
- **Search and data:** `jq`, `ripgrep`, `fd`, `sqlite3`
- **Archives and files:** `zstd`, `xz`, `zip`, `unzip`, `file`, `less`, `procps`
- **Runtimes and media:** `python3`, `poppler-utils`, `ffmpeg`, `uv` / `uvx`, `pnpm`
- **Sandbox and display:** `bubblewrap` (the bot sandbox), `socat`, `tigervnc`

`--build-arg ENGINES="…"` bakes engine CLIs into the image. The Cloud home image bakes Claude Code and Codex.

### Keys and accounts

- **Model access.** Needs an AI provider: a CLI sign-in or an API key.
- **Where keys live.** API keys entered through the CLI setup are stored **plaintext** in the data folder's `config.json` (0600). The desktop app encrypts provider keys with the OS keychain ([`docs/cli-onboarding.md` L80–L84](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/docs/cli-onboarding.md#L80-L84)).
- **Phone access.** The optional managed phone access uses an OpenMausBot account and a Cloudflare tunnel.

---

## Rakazo

Rakazo is "an open source, self-hosted alternative to Grok Bot". It is a server stack (API, worker, Postgres, sandboxes) with web, desktop and mobile clients ([#127 memo § 3](../127-ori-rustcode-rakazo.md#3-rakazo)). Its bots run on Rakazo's own runtime, which is built on the Pi agent libraries (`@earendil-works/pi-agent-core`, `pi-ai`, `pi-codemode`; [`packages/adapters/package.json` L43–L46](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/packages/adapters/package.json#L43-L46)). Rakazo does not use external agent CLIs as engines.

### Its own CLI and headless mode

`npm install --global @rakazo/cli` (Node.js 24 or newer) installs `rakazo` ([`apps/cli/package.json` L19–L21](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/apps/cli/package.json#L19-L21); npm `@rakazo/cli` 0.1.3).

Commands ([`apps/cli/src/main.ts` L10–L21](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/apps/cli/src/main.ts#L10-L21)):

- `login [--url] [--key]`
- `bots`
- `chat <bot> <message>`
- `task create <bot> <message> [--wait] [--callback <https url>]`
- `task get`
- `task wait`
- `task send [--wait]`

Non-interactive options:

- **Auth:** `RAKAZO_URL` and `RAKAZO_API_KEY` override the saved login. `login --url … --key …` skips the prompts. Note that this puts the key on the command line, which OpenMausBot deliberately avoids.
- **Output:** `--json` gives machine output for `bots`, `chat` and `task`.
- **Exit codes:** **0 or 1 only**. A task that ends `failed` or `cancelled` exits 1, and errors go to stderr as `rakazo: …` ([L140–L153](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/apps/cli/src/main.ts#L140-L153)).

Two other control surfaces:

- **Admin CLI.** The server has an admin CLI, `node dist/cli/admin.js` (for example `messaging access grant|revoke`) ([`docs/self-host-integrations.md` L264–L269](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/docs/self-host-integrations.md#L264-L269)).
- **HTTP APIs.** An OpenAI-compatible endpoint at `/api/v1` treats bots as models, and a task API sends HTTPS callbacks ([`docs/bot-api.md` L29–L107](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/docs/bot-api.md#L29-L107)).

### Rakazo as an MCP server: yes (remote only)

`https://<server>/api/mcp` is a **Streamable HTTP** MCP server with OAuth or an API key. Its tools are `list_bots`, `create_task`, `get_task` and `send_task_message`. The task tools wait up to `wait_seconds` (60 by default) ([`docs/bot-api.md` L109–L132](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/docs/bot-api.md#L109-L132)).

It is published to the MCP registry as `com.rakazo/rakazo`, pointing at `https://app.rakazo.com/api/mcp` ([`server.json`](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/server.json)). There is **no stdio mode**.

### Built-in tools

[`packages/contracts/src/bots/builtin-tools.ts` L22–L148](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/packages/contracts/src/bots/builtin-tools.ts#L22-L148) lists **130 built-in tool names**: 123 plus 7 fleet tools. A bot may disable any of them. Many depend on deployment settings (a computer provider, email, payments, the desktop app), so the data file records them in 23 groups and marks a group "on" or "opt-in" only where a doc or code line says so:

- **On:**
  - `web_search` and `web_fetch`: DuckDuckGo HTML plus local Readability with no key; new `.env` templates try Parallel MCP first ([`docs/self-host-integrations.md` L8–L13](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/docs/self-host-integrations.md#L8-L13)).
  - The `skill_*` tools.
- **Opt-in:**
  - cloud coding agents: `CLOUD_AGENT_PROVIDER=none` by default ([L428](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/docs/self-host-integrations.md#L428));
  - payments;
  - desktop "This computer" tools;
  - code mode: needs `CODE_MODE_DENO` ([`docs/code-mode.md` L7](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/docs/code-mode.md#L7)).
- **Not verified:** the other groups, such as computer and browser, files and shell, memory, email, calls, fleet and agent connections.

**Lazy tool loading** is always on in code. Core tools are listed with full schemas, and the rest are reached through `find_tool` / `use_tool` ([`builtin-tool-bridge.ts` L27–L33](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/packages/adapters/src/tools/builtin-tool-bridge.ts#L27-L33)). No switch was found.

**Bots can manage MCP servers.** `add_mcp_server` and `remove_mcp_server` let a bot add **remote** MCP servers. Bots never add stdio servers.

### MCP client, and stdio default-deny

- **Remote servers.** Remote MCP servers and OpenAPI/GraphQL connectors must be on **public HTTPS**, and anyone can add one. `MCP_ALLOW_PRIVATE_ENDPOINT=true` allows localhost, LAN and Docker-network addresses ([L72–L76](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/docs/self-host-integrations.md#L72-L76)).
- **Local stdio MCP is default-deny** ([L148–L192](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/docs/self-host-integrations.md#L148-L192); [`README.md` L178](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/README.md#L178)). A stdio server needs all of the following:
  - `MCP_STDIO_ENABLED=true` **and** the command listed in `MCP_STDIO_ALLOWED_COMMANDS`, on both the API and the worker;
  - a server admin to add or edit it ("with no admins listed, nobody can"; "Bots never add stdio servers");
  - `npx` as the launcher: it is the only package launcher accepted (`npx [-y] <package>[@version]` or `npx -p <package> <bin>`), installed once **without install scripts** into `MCP_PACKAGES_DIR`. `uvx`, `pipx`, `bunx`, `deno` and the like are refused even when allowlisted.
  - The docs warn that allowlisting `node`, `python`, `sh` or `ssh` lets arbitrary code run.
  - A stdio server runs inside the API and worker, one process per user, and stops after 15 idle minutes.

### Skills and plugins

- **Instructions only.** Skills from GitHub or plugins "are instructions only. Any scripts they include are not run" ([`docs/skills.md` L27](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/docs/skills.md#L27)).
- **Plugins.** A plugin is skill sets plus a pointer to a hosted MCP server.
- **No bundled bot skills.** [`skills-lock.json`](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/skills-lock.json) is `{"version":1,"skills":{}}`. The `.agents/skills` folder holds contributor skills (release, translate and others), not bot skills. A built-in product-help skill is planned but unchecked ([`docs/settings-from-chat-tasks.md` L115–L120](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/docs/settings-from-chat-tasks.md#L115-L120)).

### External CLIs it calls

- **Bot computer image (on with `SANDBOX_PROVIDER=docker`, the default)** ([`infra/sandboxes/computer/Dockerfile`](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/infra/sandboxes/computer/Dockerfile#L68-L207)):
  - **Source control and network:** `git`, `gh` 2.104.0 (sha256-pinned), `openssh-client`, `curl`
  - **Search and data:** `jq`, `ripgrep`, `fd`, `sqlite3`
  - **Documents and images:** `pandoc`, `imagemagick`, `poppler-utils`
  - **Runtimes:** `python3`, `uv` / `uvx` 0.12.19 (sha256-pinned)
  - **Desktop control:** `xdotool`, `wmctrl`, `xterm`
  - **Browser:** `agent-browser` (sha256-pinned), with Google Chrome (amd64) or Chromium (arm64)
- **Model CLIs (opt-in).** These run only on a single-account server from a source checkout, and the CLI's **own tools are turned off** ([`docs/self-host-models.md` L157–L348](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/docs/self-host-models.md#L157-L348)):
  - `claude` (Claude Code as the deployment model);
  - `opencode acp`;
  - `agy acp` (Antigravity);
  - `kimi acp`.
- **Other (opt-in):** `deno` for code mode, `npx` for stdio MCP, and `ssh` to run a stdio server on another machine.

### Keys and accounts

- **Required.** A model provider (OpenRouter by default) and, for the CLI and MCP, a Rakazo API key.
- **Opt-in hosted services.** These each need their own key: cloud sandbox providers (e2b, daytona, boat, exe.dev and others, [`docs/self-host-sandbox-providers.md`](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/docs/self-host-sandbox-providers.md#L15-L21)), the Cursor cloud agent, and the managed catalogs below.

---

## Stdio MCP: the two defaults side by side

| | OpenMausBot | Rakazo |
| --- | --- | --- |
| Local stdio servers out of the box | **Allowed.** Anyone with the app adds one in Plugins → MCP servers. | **Denied** until `MCP_STDIO_ENABLED=true` plus `MCP_STDIO_ALLOWED_COMMANDS` |
| Who may add one | The person running the app; bots can restart one with the `mcp_server` tool | Server admins only; bots never |
| Launchers | Anything (`npx`, `uvx`, `docker run`, a binary) | `npx` only, installed without install scripts; other runners refused |
| Per-call control | Permission card on every call of a custom server | The usual action-approval rules |
| Where it runs | On the computer or in the bot box | Inside the API and worker processes, one per user |
| Org-level allowlist | Only when connected to an organization | The env allowlist *is* the control |

For Tekt's MCPHub layer, Rakazo's model (default-deny, admin-only, one pinned launcher, no install scripts) is the stricter template. OpenMausBot's per-call cards are a useful second layer.

## Hosted dependencies (not open-source candidates)

These ship in the products' tool surface but are **managed services**. They appear in the data file as `toolset` surface items and, where they have a repository, under `excluded` with `exclusion_reason: hosted connector catalog`.

| Service | OpenMausBot | Rakazo |
| --- | --- | --- |
| **Composio** | **On in packaged builds and the built image**: the app and image register with OpenMausBot's own managed Composio service (`mcp.mausbot.com`). The owner's own `ak_` key wins; `OMB_COMPOSIO_BROKER=off` turns it off; from source it is off unless a broker is named ([`docs/composio.md` L1–L28, L64](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/docs/composio.md#L18-L28)) | Opt-in: `COMPOSIO_API_KEY`; Composio Connect personal MCP ([L215–L227](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/docs/self-host-integrations.md#L215-L227)) |
| **Pipedream Connect** | not found | Opt-in: `PIPEDREAM_CLIENT_ID` / `_SECRET` / `_PROJECT_ID` / `_ENVIRONMENT` |
| **DigitalOcean Action Gateway** | not found | Opt-in: `DIGITALOCEAN_ACTION_GATEWAY_TOKEN` |
| **integrations.sh catalog** | not found | Opt-in: `INTEGRATIONS_CATALOG_URL`; on-demand public directory search |
| **Parallel MCP** (web search) | not found | **On in new `.env` templates** (`WEB_PROVIDER=parallel,keyless-http`); anonymous use allowed, `PARALLEL_API_KEY` optional |
| **Cursor cloud agents** | Grok Build engine runs Cursor's proprietary `@cursor/sdk` (NOTICE) | Opt-in: `CLOUD_AGENT_PROVIDER` (default `none`) |
| **Cloud computers** | MausBot Cloud (hosted plan) | e2b, daytona, boat, exe.dev, Novita, DigitalOcean and others, by key |

---

## Lineage: OpenMausBot → Rakazo

**Rakazo is not a fork of OpenMausBot.** The two repositories were created two days apart (2026-08-11 and 2026-08-13), both have `fork=false`, and they have separate monorepo layouts and runtimes: OpenMausBot is Electron plus `server/` with external engines, and Rakazo is `apps/*` plus `packages/*` on Pi libraries. The only code Rakazo credits to OpenMausBot is one module. OpenMausBot's repository does not mention Rakazo.

| | What happened | Source |
| --- | --- | --- |
| **Kept (code)** | Grok Bot import: the export prompt, reply repairs and export reading in `packages/core/src/agent-import/grok-bot.ts` adapt OpenMausBot's `shared/grok-import.ts` (Apache-2.0), which in turn adapts Nous Research's `hermes-official-plugins` agent-importers (MIT). Exports written for OpenMausBot's or Hermes' importers import into Rakazo too. | Rakazo [`NOTICE` L3–L10](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/NOTICE#L3-L10), [`grok-bot.ts` L1–L3](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/packages/core/src/agent-import/grok-bot.ts#L1-L3), [`docs/import-an-agent.md` L40–L41](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/docs/import-an-agent.md#L40-L41); OpenMausBot [`NOTICE` L43–L47](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/NOTICE#L43-L47) |
| **Kept (design)** | The `find_tool` / `use_tool` bridge: BM25 ranking, top 3 with full schemas, pinned tools always listed, the same checks as a direct call, and golden files pinning the visible list. Rakazo names OpenMausBot as prior art and uses the same tool names. | [`docs/settings-from-chat-tasks.md` L32–L35, L124–L136](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/docs/settings-from-chat-tasks.md#L22-L42) |
| **Changed** | The tool bridge: OpenMausBot keeps it **off** by default (on only for local models) after an eval showed no saving. Rakazo turns it **on** for every run. | OMB [`agents-tool-bridge.md` L19–L39](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/docs/agents-tool-bridge.md#L19-L39); Rakazo [`builtin-tool-bridge.ts` L27–L33](https://github.com/elie222/rakazo/blob/3eae382bfe082ec9d552476c7aada6805a5408fc/packages/adapters/src/tools/builtin-tool-bridge.ts#L27-L33) |
| **Changed** | Stdio MCP: allowed with per-call cards (OpenMausBot) became default-deny, admin-only and `npx`-only (Rakazo). | see the table above |
| **Changed** | Self as an MCP server: **stdio**, 19 tools (OpenMausBot) became **remote Streamable HTTP**, 4 task tools (Rakazo). | `docs/mcp-server.md`; `docs/bot-api.md` L109–L132 |
| **Changed** | Own CLI: OpenMausBot's ~30 verbs (team files, engines, export, events, rich exit codes 0–8) became Rakazo's 7 commands (bots, chat, tasks) with exit codes 0 and 1. | `docs/headless-cli.md`; `apps/cli/src/main.ts` |
| **Changed** | Skills: OpenMausBot ships 12 skills in the repo and scans imports for risky patterns. Rakazo ships no bot skills, and imported skill scripts are never run. | `skills/`; Rakazo `docs/skills.md` L27 |
| **Dropped** | External agent CLIs as engines: OpenMausBot runs 24 agent CLIs with their own tools. Rakazo runs its own Pi-based runtime and uses only four CLIs (Claude Code, OpenCode, Antigravity, Kimi) as **model backends with their tools off**, on single-account source checkouts. | OMB `server/runtime/capabilities.ts` L17–L51; Rakazo `docs/self-host-models.md` L157–L348 |
| **Dropped** | OpenMausBot's managed Composio service (on by default in OpenMausBot) has no Rakazo counterpart. Rakazo makes every managed catalog opt-in by key and adds Pipedream and DigitalOcean. | OMB `docs/composio.md`; Rakazo `docs/self-host-integrations.md` L213–L247 |
| **Licence** | Both Apache-2.0. OpenMausBot has a source-available `enterprise/` carve-out; Rakazo has none. Both NOTICEs carry the Nous Research MIT text, which a redistribution must keep. | OMB [`LICENSING.md` L6–L12](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/LICENSING.md#L6-L12); Rakazo `NOTICE` |

Both products credit the same Nous Research code. That also makes **Hermes Agent** a shared ancestor for the import feature (Hermes' surface is MCP-04, #135).

## What changed since the #127 memo

The #127 memo read Rakazo at `5983b00`; this lane reads `3eae382`. Across the whole repository, 248 files changed. Among the files this lane cites, only two changed:

- `packages/contracts/src/bots/builtin-tools.ts` gained `stop_subagent`;
- `docs/self-host-clients.md` gained a note on answering calls on a locked iPhone.

`NOTICE`, `LICENSE`, `README.md`, `apps/cli`, `skills-lock.json`, `server.json`, `docs/skills.md`, `docs/self-host-integrations.md`, `docs/self-host-models.md` and `docs/bot-api.md` are unchanged. The memo's points still stand:

- Apache-2.0;
- the NOTICE credits;
- stdio MCP off until allowlisted;
- skills are instructions only;
- `install-images.sh` can install Docker as root.

## Candidates emitted

All 25 records have `track: [B, C]`, with `A` added where the component is itself an MCP server with more than 100 stars. The full records are in the data file.

| Candidate | Seen in | Licence | Stars (2026-12-17) | Track |
| --- | --- | --- | ---: | --- |
| OpenMausBot | openmausbot | Apache-2.0 (+ source-available `enterprise/`) | 32,650 | A, B, C |
| Rakazo | rakazo | Apache-2.0 | 12,020 | A, B, C |
| agent-browser | both | Apache-2.0 | 56,439 | A, B, C |
| Pi coding agent | both (OMB engine; Rakazo runtime libs) | MIT | 127,513 | B, C |
| OpenCode | both | MIT | 233,765 | B, C |
| Kimi Code CLI | both | MIT | 8,459 | B, C |
| git, ripgrep, fd, jq, uv | both | GPL-2.0-only; Unlicense OR MIT; MIT OR Apache-2.0; MIT; MIT OR Apache-2.0 | 64,812 / 71,064 / 45,412 / 36,609 / 93,367 | B, C |
| GitHub CLI, pandoc, ImageMagick | rakazo | MIT; GPL-2.0-or-later; ImageMagick | 47,594 / 47,313 / 18,106 | B, C |
| FFmpeg, bubblewrap | openmausbot | LGPL-2.1-or-later; not verified | 69,703 / 9,926 | B, C |
| Codex CLI, Gemini CLI, oh-my-pi, MiniMax Code, DeepSeek harness, Cline, Mistral Vibe, Qwen Code, Hermes Agent | openmausbot | Apache-2.0 or MIT (each read) | see data file | B, C |

**Not candidates:**

- **Proprietary or unlicensed engines** (Claude Code, Copilot CLI, Devin CLI, Kiro, Grok CLI, Droid, Antigravity, Muse Code, Qoder, Command Code, Cursor SDK) are surface items only.
- **Hosted catalogs** go under `excluded`.
- **`sqlite3`** has no official GitHub repository, so it is a surface item only.
- **Repo name for git.** `github.com/git/git` is the project's GitHub mirror (noted in the record).

## Decisions for Rahul

Defaults from the epic apply until you say otherwise: the docs stay unpublished, and source-available licences are listed with a label.

1. **OpenMausBot's `enterprise/` folder:** label the whole repository `osi` with a note (as recorded), or split the label? The OSS edition builds without `enterprise/` ([`LICENSING.md`](https://github.com/milind-soni/OpenMausBot/blob/7272536473671d58babe5bc4b557d2dd73ef65c4/LICENSING.md#L6-L19)).
2. **Default-on hosted services:** OpenMausBot's packaged builds and image phone home to a managed Composio service, and new Rakazo installs send web searches to Parallel. If either is ever packaged for Tekt or Konotree, should those defaults be switched off (`OMB_COMPOSIO_BROKER=off`, `WEB_PROVIDER=keyless-http`)?
3. **A stdio MCP policy for MCPHub:** adopt Rakazo's model (default-deny, admin allowlist, `npx` only, no install scripts) as the reference for MCP-07's recommendation?
4. **Engine CLIs as track C:** OpenMausBot drives 24 agent CLIs. Should MCP-06 and MCP-07 treat the open-source ones (Codex, Gemini CLI, Pi, OpenCode, Cline, Qwen Code, Kimi Code and others) as one "agent CLIs" category, or rank each one?
5. **Reconcile tool counts (housekeeping):** OpenMausBot's bridge doc says a turn gets 27–39 tools; the pinned golden's default profile lists 61. Someone running the app can settle which one is current.
