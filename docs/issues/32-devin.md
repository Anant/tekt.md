# #32 — Install Devin CLI on macOS, Linux, and Windows

**Issue:** https://github.com/Anant/tekt.md/issues/32
**Layer:** `layer:03-software` (tekt.iris)
**Milestone:** I3 · Agent Runner Expansion
**Goal:** `devin` is on `PATH` after the normal install and shows up in `status`, on all three operating systems. Install the CLI, not Devin Desktop and not the cloud product at app.devin.ai. Desktop bundling is an enterprise toggle and is out of scope.

Upstream: Cognition. Repo: https://github.com/CognitionAI/devin-cli. Docs: https://docs.devin.ai/cli.

## Catalog

One `tekt.iris` entry, `managed: catalog`, next to the other terminal agents (after opencode is a fine place; crush may already be gone via [#91](91-remove-crush.md)). No `install_devin` function. The generic loop runs one-line commands, which is what [#83](83-catalog-driven-install.md) is for.

```yaml
- name: Devin CLI
  key: devin
  cmd: devin
  upstream: "Cognition — https://devin.ai"
  repo: https://github.com/CognitionAI/devin-cli
  docs: https://docs.devin.ai/cli
  install: "curl -fsSL https://cli.devin.ai/install.sh | bash"
  install_alt: "npm install -g devin"
  install_windows: "irm https://static.devin.ai/cli/setup.ps1 | iex"
  install_alt_windows: "npm install -g devin"
  platforms: [macos, linux, windows]
  managed: catalog
  post_install: "Sign in with the Devin CLI's own login. Tekt does not store the key."
  note: "Local terminal agent. Devin Cloud and Devin Desktop are separate products and are not installed."
```

`install` is the macOS, Linux, and WSL2 path (official curl script, including Homebrew-less Linux). `install_windows` is the official PowerShell installer; `Install-CatalogEntry` already runs non-winget commands in a child PowerShell process. `npm install -g devin` is the fallback on every OS when the first command leaves `devin` missing. Do not set `install_macos` to `brew install --cask devin-cli`: that would replace the curl path on Mac and drop the Linux-equivalent command. Brew cask can be mentioned in the docs as a manual alternative.

The curl script must stay a single quoted scalar. The catalog readers do not execute folded YAML blocks.

Do not require `DEVIN_API_KEY` at install time. Authenticated or pinned builds are an upstream feature for people who already have a key. Tekt installs the public latest. Key fan-out is [#87](https://github.com/Anant/tekt.md/issues/87), not this issue.

## Installers and docs

- `status` in `install.sh` and `install.ps1`: a Devin CLI row under Tekt.Iris, same shape as opencode. Missing `devin` is a normal missing row, not a failed bootstrap (the loop already warns and continues).
- `03-software.md`: a short subsection beside the other terminal agents. State that Devin CLI is local, that Devin Cloud is a different product, and that sign-in is upstream's command. Link the docs. Say Tekt does not write a config or an API key.
- README Tekt.Iris table: one row, upstream Cognition.
- Do not add `devin` to `tekt connect` in this change. Connect knows Claude Code, Claude Desktop, Codex, and opencode (crush leaves in #91). Add Devin to connect only in a follow-up that has the CLI's real MCP config path from upstream docs, not a guessed filename.

## Acceptance

- [ ] macOS and Ubuntu: `devin` is on `PATH` after `bash install.sh`, or the npm fallback ran because the curl script did not provide it. A second run reports already installed.
- [ ] Windows PowerShell 5.1: `irm` install (or the npm fallback) leaves `devin` visible to `status` in a new window. Pending versus failed stays distinct if the command exists only after a new session.
- [ ] No Devin Desktop install, no cloud VM, no API key read or written.
- [ ] `tekt connect` behavior is unchanged.
- [ ] `npm run catalog:check` passes with no `install_devin` / `Install-Devin` function.
- [ ] `npm run profile:check` and `npm run build` pass.
- [ ] Catalog `upstream` is set.

## Out of scope

`tekt connect` for Devin, model-provider keys, and pinning a CLI version. The public installer tracks upstream's latest on purpose.

Sources: [Devin CLI quickstart](https://docs.devin.ai/cli), [CognitionAI/devin-cli](https://github.com/CognitionAI/devin-cli).
