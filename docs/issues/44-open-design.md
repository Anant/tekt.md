# #44 — Open Design as a catalog entry

**Issue:** https://github.com/Anant/tekt.md/issues/44
**Layer:** `layer:04-interface` (tekt.cloud)
**Milestone:** I6 · Company Harness Surfaces
**Decision:** A plain catalog entry. The [maintainer note](https://github.com/Anant/tekt.md/issues/44#issuecomment-5627833764) marks this Explore, not core company-harness work. The knowledge piece is a `DESIGN.md` that can live in a Space's `docs/`. Upstream: [nexu-io/open-design](https://github.com/nexu-io/open-design) (Apache-2.0), https://open-design.ai.

Do not add a `tekt.design` layer. Do not build `tekt create company_harness`. [#43](https://github.com/Anant/tekt.md/issues/43) and [#42](https://github.com/Anant/tekt.md/issues/42) stay out of this change.

## Catalog

Add one `tekt.cloud` entry. Desktop install is too branchy for `managed: catalog`, and a missing GUI must not fail bootstrap, so use `managed: script` with prose `install_steps*` (never executed) and a function that only reports status.

```yaml
- name: Open Design
  key: open-design
  cmd: od
  upstream: "nexu-io & contributors (Apache-2.0)"
  repo: https://github.com/nexu-io/open-design
  docs: https://open-design.ai
  platforms: [macos, windows, linux]
  managed: script
  installer: install_open_design
  installer_windows: Install-OpenDesign
  install_steps_macos: "Desktop app from https://open-design.ai or GitHub Releases. /usr/bin/od is not Open Design."
  install_steps_windows: "Desktop app from https://open-design.ai or GitHub Releases."
  install_steps_linux: "No official Linux build yet (nexu-io/open-design#4368). From-source is optional and not run by the installer."
  post_install: "Keep DESIGN.md in a Space under docs/. Then: od mcp install claude"
  note: "Agent-native design studio. Optional. tekt status prints a download hint when it is absent."
```

Detection must not treat macOS `/usr/bin/od` (the octal-dump) as Open Design. `command -v od` is not enough. Treat it as installed only when `od` is not `/usr/bin/od` and `od --help` (or the upstream version flag) identifies Open Design. If that check is ambiguous, report "not installed" and the download hint.

`install_open_design` / `Install-OpenDesign`:

- If the check above passes, print the version and the `post_install` line.
- If it fails, print one yellow hint: download from https://open-design.ai. Return success. Same pattern as the optional RcloneView row.
- Do not `curl` the upstream `install.sh`, do not clone the repo, and do not download a DMG or exe inside `main` / `Main`.

## MCP

Document this in `04-interface.md`. Do not register Open Design inside MCPHub in this change. The server is a local stdio daemon started with the app (`od mcp install <agent>`), not a container Tekt should proxy.

Supported first-party hint, copied from upstream, for agents Tekt already installs:

```bash
od mcp install claude
od mcp install codex
od mcp install opencode
```

`curl -fsSL https://open-design.ai/install.sh | sh -s claude` is the hosted equivalent. Document it. Do not run it from the bootstrap. On macOS, tell the reader that `/usr/bin/od` can shadow the app, and that Settings → MCP server in the desktop app prints a snippet with absolute paths.

Space layout, one sentence in that section and in `spaces.md`: a team can keep `docs/DESIGN.md` in a Space so every machine sees the same brand contract after sync. The installer does not write that file.

## Surfaces

- README Tekt.Cloud table: one row, Apache-2.0, marked optional.
- `status` on both installers: installed version, or the yellow download hint. Never a red failure solely because Open Design is absent.
- `04-interface.md`: what it is, where to download it, the `od` shadowing trap, the three `od mcp install` lines, and `docs/DESIGN.md`.

## Acceptance

- [ ] Bootstrap on macOS, Linux, and Windows succeeds when Open Design is absent, with a single hint and a zero exit for that step.
- [ ] A machine whose `od` is `/usr/bin/od` is reported as not installed.
- [ ] When a real Open Design `od` is on `PATH`, `status` shows it and does not download anything.
- [ ] No MCPHub config change.
- [ ] `npm run catalog:check`, `npm run profile:check`, and `npm run build` pass.
- [ ] Catalog entry carries `upstream`.

## Out of scope

Linux-from-source automation, wiring Open Design through MCPHub, generating a `DESIGN.md`, and any company-harness CLI.

Sources: [nexu-io/open-design](https://github.com/nexu-io/open-design), [install guide](https://github.com/nexu-io/open-design/blob/main/docs/install-guide.md), [MCP help](https://open-design.ai/help/mcp/).
