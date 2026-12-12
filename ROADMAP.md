# Tekt roadmap

Waves are the current execution order on `dev`. The older two-week buckets (I1–I6) and the v0.1–v0.13 release train stay in [`.manage/2026.09.10.iterations.plan.md`](.manage/2026.09.10.iterations.plan.md). This file says what to build next, and where the implementation contract for each Wave 1 issue lives.

Wave 3 is not assigned in this pass. The numbers below match work that is already named, so the gap stays empty rather than getting a placeholder.

These files are excluded from the Eleventy site (`.eleventyignore`). The public page keeps the framework image in the README Roadmap section.

```mermaid
flowchart LR
  W1["Wave 1 · Planning<br/>specs for #91 #89 #86 #83 #44 #32"] --> W2["Wave 2 · Install and catalog<br/>Windows · catalog · Tailscale · Linux"]
  W2 --> W4["Wave 4 · Spaces rclone<br/>#88 part 2"]
```

## Wave 1 — Planning (`W1-TEKT`)

Docs only. Each spec is the contract for a later code change. This wave does not edit `install.sh`, `install.ps1`, or `tekt.catalog.yaml`.

| Issue | Spec | Layer | Outcome |
| --- | --- | --- | --- |
| [#91](https://github.com/Anant/tekt.md/issues/91) | [docs/issues/91-remove-crush.md](docs/issues/91-remove-crush.md) | 03 | Drop crush from the catalog, both installers, `tekt connect`, status, README, and Spaces |
| [#89](https://github.com/Anant/tekt.md/issues/89) | [docs/issues/89-tty-console-tools.md](docs/issues/89-tty-console-tools.md) | 01 | Install tmux and lynx on macOS and Linux, and gpm on Linux, for text-only machines |
| [#86](https://github.com/Anant/tekt.md/issues/86) | [docs/issues/86-vscode-root.md](docs/issues/86-vscode-root.md) | 01 | `code` version checks work when the installer runs as root |
| [#83](https://github.com/Anant/tekt.md/issues/83) | [docs/issues/83-catalog-driven-install.md](docs/issues/83-catalog-driven-install.md) | 01 | Decision is locked: hybrid catalog loop. Remaining work is per-tool migration |
| [#44](https://github.com/Anant/tekt.md/issues/44) | [docs/issues/44-open-design.md](docs/issues/44-open-design.md) | 04 | Open Design as a catalog entry and a documented MCP hint, not a bootstrap dependency |
| [#32](https://github.com/Anant/tekt.md/issues/32) | [docs/issues/32-devin.md](docs/issues/32-devin.md) | 03 | Devin CLI on macOS, Linux, and Windows |

## Wave 2 — Windows install, catalog, Tailscale, Linux

Code for this wave is already in flight on other branches. A second patch against the same files will collide. Use the Wave 1 specs where they exist, and the issue bodies otherwise.

| Track | Issues | What changes |
| --- | --- | --- |
| Windows install | [#101](https://github.com/Anant/tekt.md/issues/101), [#97](https://github.com/Anant/tekt.md/issues/97) | `irm \| iex` leaves `$PSScriptRoot` empty, so the catalog path must not depend on it. RcloneView stays off the default unattended `Main` path (`tekt space gui` remains the explicit install). Parents: [#85](https://github.com/Anant/tekt.md/issues/85), [#74](https://github.com/Anant/tekt.md/issues/74). |
| Catalog | [#111](https://github.com/Anant/tekt.md/issues/111), [#91](https://github.com/Anant/tekt.md/issues/91), [#32](https://github.com/Anant/tekt.md/issues/32) | Point the GitHub MCP shelf at [`github/github-mcp-server`](https://github.com/github/github-mcp-server). Remove crush ([spec](docs/issues/91-remove-crush.md)). Add Devin CLI ([spec](docs/issues/32-devin.md)). |
| Tailscale | [#98](https://github.com/Anant/tekt.md/issues/98) | Windows package id is `Tailscale.Tailscale` (exact, case-sensitive), with install kept separate from `tailscale up`. |
| Linux | [#86](https://github.com/Anant/tekt.md/issues/86), [#89](https://github.com/Anant/tekt.md/issues/89) | Root VS Code launch ([spec](docs/issues/86-vscode-root.md)). Console tools for tty-only boxes ([spec](docs/issues/89-tty-console-tools.md)). [#89](https://github.com/Anant/tekt.md/issues/89) is specified here and is not part of the in-flight Tailscale patch. |

## Wave 4 — Spaces rclone adoption ([#88](https://github.com/Anant/tekt.md/issues/88))

Two halves, already separated on the issue.

**Part 1 is done** in [#90](https://github.com/Anant/tekt.md/pull/90): `tekt space add <name> <remote>` can ride a remote the machine already has, `tekt space remotes` lists them, and `space remove` does not delete a remote Tekt did not create. Linux validation of that behavior is [#93](https://github.com/Anant/tekt.md/issues/93).

**Part 2 is the remaining work.** Carry remote *definitions*, not secrets.

- Add `tekt space export-config <space>` and `tekt space import-config <space>`.
- The exported file may contain `type`, `team_drive`, `endpoint`, `region`, and bucket. It must not contain tokens, passwords, or `rclone obscure` blobs. `rclone obscure` is reversible with `rclone reveal`.
- Do not copy `rclone.conf` into a Space. On Windows that file is `%APPDATA%\rclone\rclone.conf`. On macOS and Linux it is `~/.config/rclone/rclone.conf`.
- `tekt space sync` refuses a file that looks like a credential store (`rclone.conf`, or a file `rclone reveal` would turn back into a secret) unless the user opts in on that invocation.
- Import recreates the remotes and then runs that machine's own auth. A remote Tekt did not create stays marked adopted, so remove still will not delete it.
- [#87](https://github.com/Anant/tekt.md/issues/87) (one AI key, many tools) is the same class of problem and should share a mechanism later. Part 2 does not wait on it. Passphrase encryption of the whole config is a later option, not the default.

## Shipping a spec

1. One issue per PR, onto `dev`.
2. Keep `curl -fsSL https://tekt.md/install.sh | bash` and `irm https://tekt.md/install.ps1 | iex` working on a machine with nothing else installed.
3. `npm run catalog:check`, `npm run profile:check`, and `npm run build` pass. `catalog:check` fails if an `install_*` / `Install-*` function and its catalog `installer` field drift apart.
4. Catalog install commands stay single-line scalars. The installer readers ignore nested YAML.
5. Upstream credits stay on every new catalog entry.
