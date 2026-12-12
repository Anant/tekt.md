# #83 — Drive installs from `tekt.catalog.yaml`

**Issue:** https://github.com/Anant/tekt.md/issues/83
**Layer:** `layer:01-infrastructure`
**Proposed title:** Drive installs from tekt.catalog.yaml
**Labels:** keep `enhancement` and `layer:01-infrastructure`.

The investigation this issue asked for is written in [`.manage/2026.09.11.install-strategy.md`](../../.manage/2026.09.11.install-strategy.md). This spec records the decision and the work still left. It is not a request to rewrite either installer in one PR.

## Decision

Keep `install.sh` and `install.ps1` as the bootstrap. Drive the boring per-tool installs from the catalog.

The entry point stays:

```
curl -fsSL https://tekt.md/install.sh | bash
irm https://tekt.md/install.ps1 | iex
```

on a machine with no runtime and no package manager. Ansible, Nix, mise, devbox, and devcontainers all need something installed first, so none of them can be the bootstrap. mise may come later as an opt-in runtime manager on macOS, Linux, and WSL2 only (`TEKT_RUNTIME_MANAGER=mise`). Windows stays on winget. That follow-up is not this issue's next PR.

Each catalog entry declares who owns it:

| `managed` | Meaning |
| --- | --- |
| `catalog` | Generic loop runs `install` / `install_<os>`. `winget:<Package.Id>` goes through `Install-Winget`. |
| `script` | Named `installer` / `installer_windows` function. `install_steps*` is documentation and is never executed. |

Branchy or security-sensitive installers stay `script`: Homebrew, pyenv, nvm, Docker's repo setup, the VS Code apt key, Claude Desktop's fingerprint check, rclone, Tailscale.

## Already on `dev`

Do not rebuild these. The install-strategy note's "what this PR implements" list is in the tree:

- Install schema comment and `install_order` at the top of `tekt.catalog.yaml`.
- `catalog_pin_rows` / `catalog_rows` / `catalog_install_one` / `catalog_install_layer` / `catalog plan` in `install.sh`.
- `Get-CatalogPins` / `Get-CatalogInstallEntries` / `Install-CatalogEntry` / `Install-CatalogLayer` in `install.ps1`.
- `scripts/check-catalog.js` via `npm run catalog:check`.
- Catalog-managed examples in tekt.iris (opencode, pi, omp; crush until [#91](91-remove-crush.md) removes it).

The readers only parse flat 8-space scalars. A new install command has to be one line.

## Remaining work

Move one tool, or one obvious family, from `script` to `catalog` per PR.

1. The entry already has `cmd` or `detect`, and a one-line `install` / `install_<os>` (or `winget:`).
2. Flip `managed` to `catalog`.
3. Delete the `install_*` / `Install-*` function in the same change, and drop `installer` / `installer_windows`. `catalog:check` fails if only one side moves.
4. Confirm `main()` / `Main` no longer calls the old function. `catalog_install_layer` already runs catalog entries at the start of the layer.
5. Idempotent rerun: already installed, successful install, command still missing after a zero exit (Windows reports Pending, not success).

Do not move a tool whose command needs `brew` if that layer's catalog loop still runs before `install_homebrew()`. [#89](89-tty-console-tools.md) stays `script` for that reason.

Tools that are still `script` on purpose are listed in the decision above. Leave them until a later PR can show the branchy steps are gone, not merely hidden in a longer shell string.

## GitHub hygiene

Whoever next edits the GitHub issue should rename it to the title above and point the body at this file and at `.manage/2026.09.11.install-strategy.md`. This planning change does not edit the issue.

## Acceptance for each migration PR

- [ ] `npm run catalog:check` passes.
- [ ] `bash install.sh catalog plan` and `.\install.ps1 catalog plan` show the tool as `catalog`.
- [ ] A second install does not reinstall it.
- [ ] The curl and irm entry points are unchanged.
- [ ] No new prerequisite before the script runs.

## Out of scope

Replacing the scripts with another config tool, pinning every package, and the mise opt-in.
