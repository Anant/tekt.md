# Track B: Hermes Agent & OpenClaw Tool and CLI Surface

- **Issue:** [#135](https://github.com/Anant/tekt.md/issues/135) (MCP-04, sub-issue of epic [#131](https://github.com/Anant/tekt.md/issues/131))
- **Structured data:** [`data/track-b.hermes-openclaw.yaml`](./data/track-b.hermes-openclaw.yaml)
- **Snapshot date:** `2026-12-17`
- **Pinned commits audited (read-only, docs & source only — no installers or harnesses executed):**
  - Hermes Agent: [`NousResearch/hermes-agent@5fc5c88`](https://github.com/NousResearch/hermes-agent/tree/5fc5c88a30a22165b250b86b05bd68db483fa38f) (MIT; 273,785 stars; already on Tekt shelf)
  - OpenClaw: [`openclaw/openclaw@7da08a5`](https://github.com/openclaw/openclaw/tree/7da08a5324d4039c8885b60f46500623808723d4) (MIT; 396,351 stars; already on Tekt shelf)
- **Schema validation note:** `docs/issues/131-mcp-cli/schema.json` and `docs/issues/131-mcp-cli/tools/check-candidates.js` (from #132) are not yet present on `dev`; `data/track-b.hermes-openclaw.yaml` conforms to the #132 specification by hand and was checked with a standalone YAML/schema validation script.

---

## 1. Per-Harness Surface Summary

### Hermes Agent (`NousResearch/hermes-agent@5fc5c88`)

| Surface type | Count | Default vs. opt-in | Key source |
| --- | --- | --- | --- |
| Built-in core tools | 40 (`_HERMES_CORE_TOOLS`) | Default on in `hermes-cli` (further gated by OS, config, credentials) | [`tools/toolsets.py`](https://github.com/NousResearch/hermes-agent/blob/5fc5c88a30a22165b250b86b05bd68db483fa38f/tools/toolsets.py) |
| Named toolsets | 50 total (8 default-off) | 42 default-eligible (`hermes-cli` default); 8 opt-in (`_DEFAULT_OFF_TOOLSETS`: `spotify`, `discord`, `discord_admin`, `video`, `video_gen`, `x_search`, `a2a`, `kanban`) | [`toolsets-reference.md`](https://github.com/NousResearch/hermes-agent/blob/5fc5c88a30a22165b250b86b05bd68db483fa38f/apps/docs/content/en/reference/toolsets-reference.md) |
| MCP client | 1 built-in client | Default available; **0 MCP servers enabled out of the box** | [`mcp-config-reference.md`](https://github.com/NousResearch/hermes-agent/blob/5fc5c88a30a22165b250b86b05bd68db483fa38f/apps/docs/content/en/reference/mcp-config-reference.md) |
| Bundled / internal MCP | 1 internal server + 2 remote backends | Opt-in: `hermes-tools` stdio bridge for Codex runtime; keyless remote MCP backends (`mcp.exa.ai/mcp`, `search.parallel.ai/mcp`) in `plugins/web/keyless_mcp.py` | [`hermes_tools_mcp_server.py`](https://github.com/NousResearch/hermes-agent/blob/5fc5c88a30a22165b250b86b05bd68db483fa38f/agent/transports/hermes_tools_mcp_server.py), [`keyless_mcp.py`](https://github.com/NousResearch/hermes-agent/blob/5fc5c88a30a22165b250b86b05bd68db483fa38f/plugins/web/keyless_mcp.py) |
| Skills | 185 total | **43 bundled** (synced to `~/.hermes/skills/` on startup unless `.no-bundled-skills` is set); **142 optional** (`optional-skills/`, inactive until installed) | [`skills-catalog.md`](https://github.com/NousResearch/hermes-agent/blob/5fc5c88a30a22165b250b86b05bd68db483fa38f/apps/docs/content/en/reference/skills-catalog.md), [`optional-skills-catalog.md`](https://github.com/NousResearch/hermes-agent/blob/5fc5c88a30a22165b250b86b05bd68db483fa38f/apps/docs/content/en/reference/optional-skills-catalog.md) |
| Plugins (`plugin-catalog/`) | 3,171 manifests | **1 default-on** (`hermes-mobile-app-connector`, 16 mobile tools once paired); **3,170 opt-in** | [`hermes_cli/default_plugins.py`](https://github.com/NousResearch/hermes-agent/blob/5fc5c88a30a22165b250b86b05bd68db483fa38f/hermes_cli/default_plugins.py) |
| Harness CLI | 25+ top-level subcommands | Default on (`hermes` / `hermes-agent`); headless mode built in | [`cli-commands.md`](https://github.com/NousResearch/hermes-agent/blob/5fc5c88a30a22165b250b86b05bd68db483fa38f/apps/docs/content/en/reference/cli-commands.md) |
| Direct external CLIs | 6 host binaries | Opt-in / opportunistic: `rg`, `git`, `docker`, `pdftotext`, `ffmpeg`, `cua-driver` | [`tools/builtin/files/search.py`](https://github.com/NousResearch/hermes-agent/blob/5fc5c88a30a22165b250b86b05bd68db483fa38f/tools/builtin/files/search.py) |

### OpenClaw (`openclaw/openclaw@7da08a5`)

| Surface type | Count | Default vs. opt-in | Key source |
| --- | --- | --- | --- |
| Built-in core tools | 64 core definitions + 9 runtime-only | Default unfiltered under local onboarding (`tools.profile: "full"`) | [`src/agents/core-tool-facts.ts`](https://github.com/openclaw/openclaw/blob/7da08a5324d4039c8885b60f46500623808723d4/src/agents/core-tool-facts.ts) |
| Tool profiles & groups | 4 profiles, 14 groups | Profiles: `minimal`, `coding`, `messaging`, `full` (local onboarding default); 12 section groups + `group:openclaw` + `group:plugins` | [`tool-policy.md`](https://github.com/openclaw/openclaw/blob/7da08a5324d4039c8885b60f46500623808723d4/docs/gateway/config-tools/tool-policy.md) |
| MCP client | 1 built-in client | Default available (`mcp.servers`); **0 MCP servers enabled out of the box** | [`docs/tools/mcp.md`](https://github.com/openclaw/openclaw/blob/7da08a5324d4039c8885b60f46500623808723d4/docs/tools/mcp.md) |
| Bundled MCP server / plugins | 1 inbound server + 1 declared remote MCP + 2 MCP plugins | All opt-in: `openclaw mcp serve`, `huggingface` extension's `https://huggingface.co/mcp` (`enabled: false`), `mcp-events`, `mcp-relay` | [`docs/cli/mcp.md`](https://github.com/openclaw/openclaw/blob/7da08a5324d4039c8885b60f46500623808723d4/docs/cli/mcp.md), [`extensions/huggingface/openclaw.plugin.json`](https://github.com/openclaw/openclaw/blob/7da08a5324d4039c8885b60f46500623808723d4/extensions/huggingface/openclaw.plugin.json) |
| Skills (`skills/`) | 52 bundled skills | **51 default-loaded** (runtime-gated by `requires.bins`/env/OS); **1 opt-in** (`coding-agent`, requires `skills.entries.coding-agent.enabled: true`) | [`docs/tools/skills.md`](https://github.com/openclaw/openclaw/blob/7da08a5324d4039c8885b60f46500623808723d4/docs/tools/skills.md) |
| Bundled extensions (`extensions/`) | 186 manifests | **94 `enabledByDefault: true`** (65 model providers, 8 voice, 7 media, 3 docs/files, 2 infra, 2 web incl. `browser`, 2 orchestration, 1 dev-tools `github`, 1 security, 1 memory, 1 runtime, 1 `cua-computer`); **92 opt-in** (all 25 channels, `mcp-events`, `mcp-relay`, `lobster`, `diffs`, `tokenjuice`, etc.) | [`extensions/browser/openclaw.plugin.json`](https://github.com/openclaw/openclaw/blob/7da08a5324d4039c8885b60f46500623808723d4/extensions/browser/openclaw.plugin.json), [`extensions/mcp-events/openclaw.plugin.json`](https://github.com/openclaw/openclaw/blob/7da08a5324d4039c8885b60f46500623808723d4/extensions/mcp-events/openclaw.plugin.json) |
| Harness CLI | 40+ top-level subcommands | Default on (`openclaw`); dedicated headless `agent exec` mode | [`docs/cli/index.md`](https://github.com/openclaw/openclaw/blob/7da08a5324d4039c8885b60f46500623808723d4/docs/cli/index.md), [`docs/cli/agent.md`](https://github.com/openclaw/openclaw/blob/7da08a5324d4039c8885b60f46500623808723d4/docs/cli/agent.md) |
| Direct external CLIs | 7 host binaries | Opt-in / feature-gated: `git`, `docker`, `podman`, `tailscale`, `llama-server`, `cua-driver` (npm-bundled in `cua-computer`), `chromium`/`chrome` | [`docs/cli/index.md`](https://github.com/openclaw/openclaw/blob/7da08a5324d4039c8885b60f46500623808723d4/docs/cli/index.md) |

---

## 2. Harness CLIs & Headless / Agent-Drivable Modes

Both harnesses expose first-class non-interactive CLIs that another coding agent can drive directly from the shell:

- **Hermes Agent (`hermes` / `hermes-agent`)** ([`cli-commands.md`](https://github.com/NousResearch/hermes-agent/blob/5fc5c88a30a22165b250b86b05bd68db483fa38f/apps/docs/content/en/reference/cli-commands.md)):
  - **Headless one-shot:** `hermes -z "<prompt>"` emits pure response output with no banner, spinner, or tool previews and returns distinct exit codes.
  - **Structured / programmatic:** `hermes chat --oneshot -q "<prompt>" --format stream-json` streams machine-readable JSON events; `hermes acp` speaks Agent Client Protocol for editors; `hermes serve` exposes an HTTP API (`hermes-api-server` toolset).
  - **Surface inspection:** `hermes tools`, `hermes skills`, `hermes plugins`, `hermes mcp`, `hermes connectors`, `hermes status`, `hermes cron`, `hermes kanban`.
- **OpenClaw (`openclaw`)** ([`docs/cli/agent.md`](https://github.com/openclaw/openclaw/blob/7da08a5324d4039c8885b60f46500623808723d4/docs/cli/agent.md), [`docs/cli/index.md`](https://github.com/openclaw/openclaw/blob/7da08a5324d4039c8885b60f46500623808723d4/docs/cli/index.md)):
  - **Headless one-shot:** `openclaw agent exec` is documented as the recommended CI and coding-automation entry point, supporting `--json`, `--cwd`, `--isolated`, `--state-dir`, `--message-file`, `--config`, `--config-override`, `--auth-env-only`, and `--code-mode`.
  - **Structured / programmatic:** `openclaw agents --non-interactive --json`, `openclaw acp`, `openclaw mcp serve`, and global `--container` (Docker/Podman) isolation.
  - **Surface inspection:** `openclaw mcp`, `openclaw skills`, `openclaw plugins`, `openclaw models`, `openclaw status`, `openclaw health`, `openclaw doctor`, `openclaw audit`, `openclaw sandbox`.

---

## 3. MCP Client, Server & Filtering Support

| Capability | Hermes Agent | OpenClaw |
| --- | --- | --- |
| **Config location** | `mcp_servers:` in `~/.hermes/config.yaml` | `mcp.servers` in `openclaw.json` (`openclaw mcp set`) |
| **Transports** | `stdio`, Streamable HTTP (`url`/`headers`), SSE (`transport: sse`) | `stdio`, Streamable HTTP, SSE |
| **Auth** | Env var passthrough + `auth: oauth` (device/OAuth login) | Env var passthrough + `openclaw mcp login` (OAuth) |
| **Allow-listing / filtering** | Per-server `tools.include` / `tools.exclude`; dynamic `mcp-<server>` toolsets; `mcp__<server>__<tool>` naming | Per-server allow/deny filtering; exposed under plugin id `bundle-mcp`; gated by `tools.profile`, `tools.allow`/`tools.deny`, and `tools.sandbox.tools` |
| **Diagnostics / reload** | `hermes mcp` subcommands | `openclaw mcp list/show/status/doctor/probe` + runtime reload |
| **Inbound MCP server** | Internal `hermes-tools` stdio bridge for Codex runtime only | General-purpose `openclaw mcp serve` + opt-in `mcp-relay` (`mcp.openclaw.ai`) and `mcp-events` webhook plugin |
| **Default-on MCP servers** | **None (0)** | **None (0)** (only `huggingface` extension declares `https://huggingface.co/mcp`, with `enabled: false`) |

---

## 4. Accounts, API Keys & Environment Variables

Neither harness requires paid third-party accounts to inspect or run purely local tools (`fs`, `terminal`/`exec`, `git`, `rg`, `tmux`, `jq`, `curl`, `whisper`, `llama.cpp`), **except** that LLM inference requires at least one model provider key (or a local `llama.cpp`/Ollama server). Environment variable **names only**:

- **Hermes Agent:** Model providers (`OPENROUTER_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`); optional web/extraction keys (`FIRECRAWL_API_KEY`, `EXA_API_KEY`, `PARALLEL_API_KEY`, `KEENABLE_API_KEY` — Exa and Parallel also offer keyless MCP endpoints with rate limits); messaging gateway tokens for opt-in platform plugins; companion mobile pairing for `hermes-mobile-app-connector`.
- **OpenClaw:** Gateway remote auth (`OPENCLAW_GATEWAY_TOKEN`, `OPENCLAW_GATEWAY_PASSWORD`); model providers (`OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `GOOGLE_API_KEY`, `ZAI_API_KEY`, `AI_GATEWAY_API_KEY`); optional web/media tools (`BRAVE_API_KEY`, `PERPLEXITY_API_KEY`, `FIRECRAWL_API_KEY`, `ELEVENLABS_API_KEY`, `DEEPGRAM_API_KEY`); opt-in channel tokens (`TELEGRAM_BOT_TOKEN`, `DISCORD_BOT_TOKEN`, `SLACK_BOT_TOKEN`, `SLACK_APP_TOKEN`, `MATTERMOST_BOT_TOKEN`); OAuth account required for opt-in Hugging Face MCP (`HF_TOKEN`).
- **Wrapped external CLIs requiring accounts/keys:** `gh` (`GH_TOKEN` / `GITHUB_TOKEN`), `himalaya` (IMAP/SMTP account), `xurl` (X developer account), `gogcli` (Google Workspace OAuth), `goplaces` (`GOOGLE_PLACES_API_KEY`), `spotify_player` (Spotify Premium), `summarize` (LLM API key), `tailscale` (Tailscale account), `codex`/`opencode`/`gemini-cli` (provider API keys or login).

---

## 5. Skills, Plugins & External CLI / MCP Candidates

Rather than itemizing hundreds of pure-prompt skills or provider plugins, the grouped totals are captured in Section 1 and `data/track-b.hermes-openclaw.yaml`. Below are the **open-source external CLIs and MCP servers** (≥100 stars, OSI-licensed) that Hermes and/or OpenClaw directly invoke or wrap via skills/plugins — prime candidates for Track A / Track C evaluation:

| Candidate | Repo | Stars (2026-12-17) | License | Kind | Seen in | On Tekt shelf? | Tracks |
| --- | --- | ---: | --- | --- | --- | --- | --- |
| **OpenCode** | `anomalyco/opencode` | 233,766 | MIT | Harness CLI / MCP | hermes, openclaw | Yes | B, C |
| **llama.cpp** | `ggml-org/llama.cpp` | 139,540 | MIT | CLI (`llama-server`) | hermes, openclaw | No | B, C |
| **OpenAI Codex CLI** | `openai/codex` | 138,912 | Apache-2.0 | Harness CLI / MCP | hermes, openclaw | Yes | B, C |
| **Sherlock** | `sherlock-project/sherlock` | 123,235 | MIT | CLI | hermes | No | B, C |
| **OpenAI Whisper** | `openai/whisper` | 114,973 | MIT | CLI | openclaw | No | B, C |
| **Gemini CLI** | `google-gemini/gemini-cli` | 110,035 | Apache-2.0 | Harness CLI / MCP | openclaw | No | B, C |
| **Scrapling** | `D4Vinci/Scrapling` | 109,731 | BSD-3-Clause | CLI + MCP server | hermes | No | A, B, C |
| **ripgrep** | `BurntSushi/ripgrep` | 71,064 | Unlicense | CLI (`rg`) | hermes | No | B, C |
| **FFmpeg** | `FFmpeg/FFmpeg` | 69,704 | LGPL-2.1-or-later | CLI | hermes | No | B, C |
| **Git** | `git/git` | 64,812 | GPL-2.0-only | CLI | hermes, openclaw | No | B, C |
| **tmux** | `tmux/tmux` | 50,945 | ISC | CLI | openclaw | No | B, C |
| **GitHub CLI (`gh`)** | `cli/cli` | 47,594 | MIT | CLI | hermes, openclaw | Yes | B, C |
| **curl** | `curl/curl` | 43,843 | curl | CLI | hermes, openclaw | No | B, C |
| **Tailscale** | `tailscale/tailscale` | 40,996 | BSD-3-Clause | CLI | openclaw | No | B, C |
| **jq** | `jqlang/jq` | 36,609 | MIT | CLI | hermes, openclaw | No | B, C |
| **CUA (`cua-driver`)** | `trycua/cua` | 36,184 | MIT | CLI + MCP driver | hermes, openclaw | No | A, B, C |
| **Podman** | `podman-container-tools/podman` | 33,538 | Apache-2.0 | CLI | openclaw | No | B, C |
| **FastMCP** | `PrefectHQ/fastmcp` | 29,042 | Apache-2.0 | CLI / MCP framework | hermes | No | B, C |
| **ast-grep** | `ast-grep/ast-grep` | 17,120 | MIT | CLI (`sg`) | hermes | No | B, C |
| **gogcli (`gog`)** | `openclaw/gogcli` | 8,666 | MIT | CLI | openclaw | No | B, C |
| **Himalaya** | `pimalaya/himalaya` | 7,870 | Apache-2.0 | CLI | hermes, openclaw | No | B, C |
| **spotify_player** | `aome510/spotify-player` | 7,354 | MIT | CLI | openclaw | No | B, C |
| **summarize** | `steipete/summarize` | 6,910 | MIT | CLI | openclaw | No | B, C |
| **Docker CLI** | `docker/cli` | 6,174 | Apache-2.0 | CLI | hermes, openclaw | No | B, C |
| **Peekaboo** | `openclaw/Peekaboo` | 5,635 | MIT | CLI + MCP (macOS) | openclaw | No | A, B, C |
| **Exa MCP Server** | `exa-labs/exa-mcp-server` | 5,344 | MIT | MCP server | hermes | No | A, B |
| **mcporter** | `openclaw/mcporter` | 5,173 | MIT | MCP-to-CLI bridge | hermes, openclaw | No | B, C |
| **imsg** | `openclaw/imsg` | 1,438 | MIT | CLI (macOS) | hermes | No | B, C |
| **xurl** | `xdevplatform/xurl` | 1,415 | MIT | CLI | hermes, openclaw | No | B, C |
| **remindctl** | `openclaw/remindctl` | 439 | MIT | CLI (macOS) | hermes, openclaw | No | B, C |
| **memo** | `antoniorodr/memo` | 375 | Apache-2.0 | CLI (macOS) | hermes, openclaw | No | B, C |
| **Hugging Face MCP** | `huggingface/hf-mcp-server` | 332 | MIT | MCP server | openclaw | No | A, B |
| **goplaces** | `openclaw/goplaces` | 268 | MIT | CLI | openclaw | No | B, C |
| **openhue-cli** | `openhue/openhue-cli` | 165 | Apache-2.0 | CLI | hermes, openclaw | No | B, C |
| **blogwatcher** | `Hyaxia/blogwatcher` | 151 | MIT | CLI | openclaw | No | B, C |
| **gifgrep** | `steipete/gifgrep` | 141 | MIT | CLI | openclaw | No | B, C |

### Excluded from Candidates (documented in `excluded:`)

- **Claude Code CLI** (`anthropics/claude-code`, 159,506 stars): proprietary commercial license (Anthropic Commercial Terms of Service; already on Tekt shelf).
- **songsee** (`openclaw/songsee`, 89 stars) and **blogwatcher-cli** (`JulienTant/blogwatcher-cli`, 36 stars): below the 100-star threshold.
- **things3-cli** (`ossianhempel/things3-cli`, 127 stars): no SPDX license detected (`license: "not verified"`), macOS-only wrapper for a proprietary app.

---

## 6. Decisions for Rahul

1. **Cross-harness CLI short-list for Track C:** Both Hermes and OpenClaw converge on the same pattern — keeping the core small and leaning on composable, JSON-capable CLIs (`ripgrep`, `ast-grep`, `jq`, `gh`, `git`, `tmux`, `mcporter`, `himalaya`, `llama.cpp`, `cua-driver`). Confirm whether `mcporter` (CLI bridge to MCP servers) and `ast-grep`/`ripgrep` should be prioritized in Track C's top-10 CLI shortlist.
2. **macOS-only companion CLIs:** Five wrapped CLIs (`Peekaboo`, `imsg`, `remindctl`, `memo`, and `things3-cli`) are macOS-only. Decide whether Track C's top-10 picks should require cross-platform (`linux` + `macos` + `windows`/`wsl2`) support or allow OS-specific productivity CLIs.
3. **Zero default-on MCP servers:** Neither Hermes nor OpenClaw turns on any MCP server by default; both treat MCP as user-configured client plumbing (with OpenClaw additionally offering `openclaw mcp serve`). Tekt's MCP catalog additions therefore complement rather than duplicate what these harnesses ship out of the box.
