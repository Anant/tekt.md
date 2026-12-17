# #127 — Ori, RustCode and Rakazo: evaluation memo (Phase A)

**Issue:** https://github.com/Anant/tekt.md/issues/127
**Scope:** Phase A only. This memo is docs only. It changes no catalog entry, installer or page. A later phase acts on the decisions below.
**Date researched:** 2026-12-17.

## How this was researched, and what could not be read

The research session's network could not reach `openrouter.ai`, `rustcode.download` or `rakazo.com`, so **none of the three vendor pages linked from the issue was read**. Every fact below comes from the public GitHub repositories, read at a pinned commit:

| Tool | Repository | Commit read |
| --- | --- | --- |
| RustCode | https://github.com/LHagfoss/rustcode | [`c9b5786`](https://github.com/LHagfoss/rustcode/tree/c9b57862953a541d7ca8bfa19198ce5f77bfc96a) |
| Rakazo | https://github.com/elie222/rakazo | [`5983b00`](https://github.com/elie222/rakazo/tree/5983b009d17b377a0b4979a10c5472637abb0740) |
| Ori | No official repository found (see below) | — |

Anything that only the vendor page would show (prices in dollars, Ori's platforms and install) is marked **not verified**. Someone with access to those pages should confirm them before Phase B.

---

## 1. Ori (OpenRouter)

Source page in the issue: https://openrouter.ai/ori (not read; see above).

| Check | Finding | Source |
| --- | --- | --- |
| Licence | **Unknown.** The issue notes the page states no licence. A GitHub search of the `OpenRouterTeam` organisation found no repository named Ori. | https://github.com/OpenRouterTeam (org repository list) |
| Source availability | **Unknown.** No official source repository found. | as above |
| Pricing | Not verified. Ori runs on OpenRouter, which Tekt already lists as a hosted, key-based provider. | [`tekt.catalog.yaml` L720–L725](https://github.com/Anant/tekt.md/blob/dbe6c76d7e6c62856b519f2a4801766ca6388a8e/tekt.catalog.yaml#L720-L725) |
| Platforms | Not verified. | — |
| Install method | Not verified. A third-party GitHub repository is named after the command `curl -fsSL https://openrouter.ai/labs/ori/install.sh \| bash`. That is a hint, not documentation: it is **not** OpenRouter's repository. If this is the official installer, it is a **`curl \| bash` install**. | https://github.com/thousandreasonswhy904-tech/curl--fsSL-https-openrouter.ai-labs-ori-install.sh-bash |
| Maintainer / company | OpenRouter (the page is on OpenRouter's domain). | https://openrouter.ai/ori |
| Name collision | `auroxion/ori` ("OpenRouter Interactive Assistant", GPL-3.0) is an unrelated community project, not OpenRouter's Ori. Do not catalog it by mistake. | https://github.com/auroxion/ori |
| Keys and data | Not verified. Assume prompts go to OpenRouter and on to the model provider it routes to, as with any OpenRouter client, until the page says otherwise. | https://github.com/Anant/tekt.md/blob/dbe6c76d7e6c62856b519f2a4801766ca6388a8e/tekt.catalog.yaml#L720-L725 |

**Upstream credit text (proposed):** `upstream: "OpenRouter (licence not stated)"`

**Recommendation: hold, then catalog-only.** We cannot confirm the licence, the platforms or the installer, so nothing should be installed. Once someone reads the Ori page and confirms the installer URL, add a catalog-only entry (link and credit, no install function). Revisit managed install only if OpenRouter publishes a licence and source.

---

## 2. RustCode

Source page in the issue: https://rustcode.download/#install (not read). The GitHub repository lists `rustcode.download` as its homepage. The README, though, points to `rustcode.lhagfoss.com`, and every installer URL uses that host. Phase B should confirm which domain is canonical.

| Check | Finding | Source |
| --- | --- | --- |
| What it is | "An agentic development environment (ADE)": one desktop app plus a `rustcode` command that run Claude Code, Codex, Gemini CLI, OpenCode, Pi or its own built-in harness. | [README.md](https://github.com/LHagfoss/rustcode/blob/c9b57862953a541d7ca8bfa19198ce5f77bfc96a/README.md) |
| Licence | **Apache-2.0** (`LICENSE`; `license = "Apache-2.0"` in `Cargo.toml`). | [LICENSE](https://github.com/LHagfoss/rustcode/blob/c9b57862953a541d7ca8bfa19198ce5f77bfc96a/LICENSE), [Cargo.toml](https://github.com/LHagfoss/rustcode/blob/c9b57862953a541d7ca8bfa19198ce5f77bfc96a/Cargo.toml) |
| Source availability | Public. Rust engine and CLI, plus a Tauri desktop app under `apps/desktop`. | [docs/install.md](https://github.com/LHagfoss/rustcode/blob/c9b57862953a541d7ca8bfa19198ce5f77bfc96a/docs/install.md) |
| Pricing | No price in the repository. Model costs go to whatever provider the user signs in to. | [docs/provider-auth.md](https://github.com/LHagfoss/rustcode/blob/c9b57862953a541d7ca8bfa19198ce5f77bfc96a/docs/provider-auth.md) |
| Platforms | Release binaries for Linux x86_64, Linux ARM64, macOS Apple Silicon and Windows x86_64. Linux needs glibc; Alpine/musl must build from source. **Intel macOS is not supported.** The desktop app is not shipped for Linux ARM64 or Intel macOS (CLI only there). | [docs/install.md § Supported platforms](https://github.com/LHagfoss/rustcode/blob/c9b57862953a541d7ca8bfa19198ce5f77bfc96a/docs/install.md#supported-platforms) |
| Install method | **Third-party `curl \| bash`:** `curl -fsSL https://rustcode.lhagfoss.com/install.sh \| bash` (macOS, Linux) and **`irm \| iex`:** `irm https://rustcode.lhagfoss.com/install.ps1 \| iex` (Windows). The site redirects both to `scripts/install.sh` / `install.ps1` on the repo's `main`, so the script can change without a release. Mitigation: the installers check each download against the release's `SHA256SUMS` and refuse an unverified archive. Alternatives: Homebrew tap `lhagfoss/tap/rustcode` (app CLI) and `lhagfoss/tap/rustcode-cli` (harness), or `cargo install --path rustcode/cli`. | [README.md § Install](https://github.com/LHagfoss/rustcode/blob/c9b57862953a541d7ca8bfa19198ce5f77bfc96a/README.md#install), [docs/install.md](https://github.com/LHagfoss/rustcode/blob/c9b57862953a541d7ca8bfa19198ce5f77bfc96a/docs/install.md), [scripts/install.sh](https://github.com/LHagfoss/rustcode/blob/c9b57862953a541d7ca8bfa19198ce5f77bfc96a/scripts/install.sh) |
| Install side effects | The installer is interactive by default (reads `/dev/tty`). It installs to `/Applications` or `~/Applications` on macOS, `~/.local/bin` or `/usr/local/bin` for the CLI, and can install a `.deb` with sudo. A background service is involved. The macOS app is **ad-hoc signed, not notarized**, and the installer clears the quarantine flag. A managed install would need `--yes` plus explicit product flags. | [docs/install.md](https://github.com/LHagfoss/rustcode/blob/c9b57862953a541d7ca8bfa19198ce5f77bfc96a/docs/install.md) |
| Maintainer | GitHub user `LHagfoss`. `SECURITY.md` is written in the first person, so this looks like a single maintainer. | [SECURITY.md](https://github.com/LHagfoss/rustcode/blob/c9b57862953a541d7ca8bfa19198ce5f77bfc96a/SECURITY.md) |
| Keys and data | Provider credentials go in the OS credential store, with no plaintext fallback. ChatGPT sign-in uses OAuth. **Claude subscription sign-in is "currently unavailable"**, so Claude models need an `ANTHROPIC_API_KEY` billed apart from Claude plans. Threads and settings live in `~/.config/rustcode`. | [docs/provider-auth.md](https://github.com/LHagfoss/rustcode/blob/c9b57862953a541d7ca8bfa19198ce5f77bfc96a/docs/provider-auth.md), [docs/install.md § Uninstalling](https://github.com/LHagfoss/rustcode/blob/c9b57862953a541d7ca8bfa19198ce5f77bfc96a/docs/install.md#uninstalling) |
| Fit with Tekt | Tekt already installs Claude Code through a vendor `curl \| bash` (`managed: catalog`), so RustCode would sit on top of agents Tekt already ships. | [`tekt.catalog.yaml` L341–L350](https://github.com/Anant/tekt.md/blob/dbe6c76d7e6c62856b519f2a4801766ca6388a8e/tekt.catalog.yaml#L341-L350) |

**Upstream credit text (proposed):** `upstream: "LHagfoss & contributors (Apache-2.0)"`, `repo: https://github.com/LHagfoss/rustcode`

**Recommendation: catalog-only for now.** The licence is fine. Against a managed install: there is one maintainer; the installer is `curl | bash` from a personal domain that serves `main`; the macOS app is not notarized; and Intel macOS is not covered. Phase B can list it with the Homebrew and `cargo install` lines. Consider `managed: script` later (status and download hint only, like Open Design in [#44](https://github.com/Anant/tekt.md/blob/dbe6c76d7e6c62856b519f2a4801766ca6388a8e/docs/issues/44-open-design.md)) if Rahul accepts the `curl | bash` question below.

---

## 3. Rakazo

Source pages in the issue: https://rakazo.com/ and https://rakazo.com/pricing/ (neither read).

| Check | Finding | Source |
| --- | --- | --- |
| What it is | "An open source, self-hosted alternative to Grok Bot." Each bot has its own memory, routines, apps and computer. It runs on web, desktop, iPhone and Android against one server. | [README.md](https://github.com/elie222/rakazo/blob/5983b009d17b377a0b4979a10c5472637abb0740/README.md) |
| Licence | **Apache-2.0** (`LICENSE`, `package.json`). `NOTICE` carries third-party credits (OpenMausBot, Apache-2.0; Nous Research hermes-official-plugins, MIT) that a redistribution must keep. | [LICENSE](https://github.com/elie222/rakazo/blob/5983b009d17b377a0b4979a10c5472637abb0740/LICENSE), [NOTICE](https://github.com/elie222/rakazo/blob/5983b009d17b377a0b4979a10c5472637abb0740/NOTICE), [package.json](https://github.com/elie222/rakazo/blob/5983b009d17b377a0b4979a10c5472637abb0740/package.json) |
| Source availability | Public monorepo: API, worker, web, desktop, mobile, CLI. | [README.md](https://github.com/elie222/rakazo/blob/5983b009d17b377a0b4979a10c5472637abb0740/README.md) |
| Pricing | Self-hosting is free under the licence. Hosted rakazo.com: "free to try", then two plan types: bring your own subscription or key, or use Rakazo credits. Both come monthly or yearly with computer hours included. **Dollar amounts not verified** (pricing page not read). | [docs/account.md](https://github.com/elie222/rakazo/blob/5983b009d17b377a0b4979a10c5472637abb0740/docs/account.md), https://rakazo.com/pricing/ |
| Platforms | Server: Docker Compose images for `linux/amd64` and `linux/arm64`, plus one-click DigitalOcean, Railway and Render. Desktop app: macOS, Windows and Linux. Mobile: iPhone, iPad, Android. | [README.md § Quick start](https://github.com/elie222/rakazo/blob/5983b009d17b377a0b4979a10c5472637abb0740/README.md#quick-start-published-images), [docs/desktop-app.md](https://github.com/elie222/rakazo/blob/5983b009d17b377a0b4979a10c5472637abb0740/docs/desktop-app.md) |
| Install method | Server: `curl -fsSLO https://raw.githubusercontent.com/elie222/rakazo/main/infra/compose/install-images.sh && bash install-images.sh`. This is **download-then-run of a script from upstream's `main`**, which is the same risk as `curl \| bash`. **When run as root on Linux it also installs Docker.** Desktop: download from rakazo.com, `winget install Rakazo.Rakazo` on Windows, Snap Store on Linux (the AppImage needs FUSE 2). | [README.md](https://github.com/elie222/rakazo/blob/5983b009d17b377a0b4979a10c5472637abb0740/README.md), [docs/desktop-app.md § Install](https://github.com/elie222/rakazo/blob/5983b009d17b377a0b4979a10c5472637abb0740/docs/desktop-app.md#install) |
| Maintainer | GitHub user `elie222`. No company name was found in the repository. | https://github.com/elie222/rakazo |
| Keys and data | Self-hosted: data stays in the operator's Postgres. Connector credentials are "encrypted on the server and are never returned by the API". Model keys are the operator's (default provider OpenRouter). Hosted: data goes to rakazo.com. A bot computer can run in Docker, on a cloud sandbox provider (e2b, daytona and others, each with its own API key) or **directly on the user's machine** ("Use this computer"). Local stdio MCP servers are off until an admin allow-lists them. | [README.md](https://github.com/elie222/rakazo/blob/5983b009d17b377a0b4979a10c5472637abb0740/README.md), [docs/self-host-models.md](https://github.com/elie222/rakazo/blob/5983b009d17b377a0b4979a10c5472637abb0740/docs/self-host-models.md), [docs/desktop-app.md](https://github.com/elie222/rakazo/blob/5983b009d17b377a0b4979a10c5472637abb0740/docs/desktop-app.md) |

**Upstream credit text (proposed):** `upstream: "elie222 & contributors (Apache-2.0)"`, `repo: https://github.com/elie222/rakazo`. Keep the `NOTICE` credits with any redistribution.

**Recommendation: catalog-only on tekt.md. Evaluate as a Konotree hosted service, not a laptop install.** Rakazo is a server stack (Postgres, workers, sandboxes), not a CLI tool. A laptop bootstrap should not stand it up, and its installer can install Docker as root. List it in the catalog (desktop app via winget/Snap, plus a link to self-hosting). Decide whether Konotree hosts it after the separate "run it for Anant" evaluation tracked in Notion (RD).

---

## What Rakazo's catalog and integrations could teach Konotree and intelcraft

These are patterns in Rakazo's design that Tekt, Konotree and intelcraft could borrow. None of them is a commitment.

1. **Pluggable managed catalogs.** Rakazo does not keep its own connector list. An operator turns on Composio, Pipedream Connect or DigitalOcean Action Gateway with a key, or points `INTEGRATIONS_CATALOG_URL` at an integrations.sh-compatible mirror. A Konotree distribution could do the same: one catalog interface, with the backing provider chosen per customer. ([docs/self-host-integrations.md § Apps and connectors](https://github.com/elie222/rakazo/blob/5983b009d17b377a0b4979a10c5472637abb0740/docs/self-host-integrations.md#apps-and-connectors))
2. **Allow-listed local MCP.** Remote HTTPS MCP and OpenAPI tools work everywhere. Local stdio MCP needs `MCP_STDIO_ENABLED=true` plus an explicit `MCP_STDIO_ALLOWED_COMMANDS`. That default-deny maps onto Tekt's MCPHub layer. ([README.md](https://github.com/elie222/rakazo/blob/5983b009d17b377a0b4979a10c5472637abb0740/README.md), [docs/self-host-integrations.md](https://github.com/elie222/rakazo/blob/5983b009d17b377a0b4979a10c5472637abb0740/docs/self-host-integrations.md))
3. **Skills as instructions only.** Skills added from GitHub or plugins "are instructions only. Any scripts they include are not run." Plugins are two JSON files that point at a hosted MCP server, and Rakazo "never runs code from the repository". This backs intelcraft's trusted-skills direction (Tekt v0.14 plan: hash-pinned review, install only from skills.intelcraft). ([docs/skills.md](https://github.com/elie222/rakazo/blob/5983b009d17b377a0b4979a10c5472637abb0740/docs/skills.md), [docs/build-a-plugin.md](https://github.com/elie222/rakazo/blob/5983b009d17b377a0b4979a10c5472637abb0740/docs/build-a-plugin.md), [.manage/2026.09.10.iterations.plan.md](https://github.com/Anant/tekt.md/blob/dbe6c76d7e6c62856b519f2a4801766ca6388a8e/.manage/2026.09.10.iterations.plan.md))
4. **One client, three server choices.** The desktop app asks "Rakazo Cloud / This computer / Existing instance". That is the Konotree story ("Host with Konotree") as a first-run screen. ([docs/desktop-app.md § Choose a server](https://github.com/elie222/rakazo/blob/5983b009d17b377a0b4979a10c5472637abb0740/docs/desktop-app.md#choose-a-server), [README.md](https://github.com/Anant/tekt.md/blob/dbe6c76d7e6c62856b519f2a4801766ca6388a8e/README.md))
5. **Swappable sandbox providers.** Docker is the default. e2b, daytona, boat, DigitalOcean, Railway and others can be chosen by key. That gives a model for where Tekt's cloud "computers" run. ([README.md](https://github.com/elie222/rakazo/blob/5983b009d17b377a0b4979a10c5472637abb0740/README.md), [docs/self-host-sandbox-providers.md](https://github.com/elie222/rakazo/blob/5983b009d17b377a0b4979a10c5472637abb0740/docs/self-host-sandbox-providers.md))
6. **Fork distribution is documented.** A fork can ship its own signed, notarized macOS desktop releases and update feed. That is relevant if Konotree ever ships a branded build. ([docs/fork-desktop-distribution.md](https://github.com/elie222/rakazo/blob/5983b009d17b377a0b4979a10c5472637abb0740/docs/fork-desktop-distribution.md))
7. **Intelcraft content.** Community catalogs already target Rakazo with bot prompts (`elie222/botdirectory.ai`, MIT) and paste-ready bot setups (`PramodDutta/botskills`, MIT). Intelcraft skills could be published in a form Rakazo can import from GitHub. (https://github.com/elie222/botdirectory.ai, https://github.com/PramodDutta/botskills, [docs/skills.md](https://github.com/elie222/rakazo/blob/5983b009d17b377a0b4979a10c5472637abb0740/docs/skills.md))

---

## Summary

| Tool | Licence | Platforms | Install | Recommendation |
| --- | --- | --- | --- | --- |
| Ori | Unknown | Not verified | Not verified (possible `curl \| bash`) | **Hold**, then catalog-only once the page is confirmed |
| RustCode | Apache-2.0 | Linux x64/ARM64, macOS Apple Silicon, Windows x64 | Third-party `curl \| bash` / `irm \| iex`; Homebrew tap; cargo | **Catalog-only** |
| Rakazo | Apache-2.0 | Server: Docker amd64/arm64. Desktop: macOS, Windows, Linux. Mobile | Script from upstream `main` (may install Docker); winget; Snap | **Catalog-only**; Konotree hosting decided separately |

## Decisions for Rahul

1. **tekt.md catalog or a separate Konotree distribution?** Should these three go into `tekt.catalog.yaml` (tekt.md, free and open), or into a separate Konotree managed distribution, as the issue's wording and W5-TEKT-04 suggest? Rakazo in particular looks like a Konotree-hosted service, not a laptop tool.
2. **Ori catalog-only until its licence is known?** Recommended: yes. No managed install until OpenRouter publishes a licence (and ideally source) and someone confirms the installer.
3. **Is `curl | bash` acceptable?** The catalog already carries vendor `curl | bash` installs (Claude Code, Hermes, Devin and others). RustCode's comes from a single maintainer's domain that serves the repo's `main` branch, though it does verify downloads against checksums. Do we accept third-party `curl | bash` in a managed install, or only Homebrew, winget and checksum-pinned release assets?
4. **Should the Rakazo "run it for Anant" evaluation (Notion, RD) come first?** Recommended: yes, before any Konotree packaging decision, since running it answers the hosting, cost and data-handling questions this memo cannot.
5. **(Housekeeping) Confirm the vendor pages.** This memo could not read openrouter.ai/ori, rustcode.download or rakazo.com/pricing. Someone should confirm Ori's platforms and installer, RustCode's canonical domain, and Rakazo's prices before Phase B.
