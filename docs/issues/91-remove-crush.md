# #91 — Remove crush from the catalog and the setup processes

**Issue:** https://github.com/Anant/tekt.md/issues/91
**Layer:** `layer:03-software` (tekt.iris)
**Decision:** Remove it. The maintainer deferred crush because access can wait ("it requires a waitlist and it can wait"). [#92](https://github.com/Anant/tekt.md/issues/92) already plans agent-thread monitoring with crush excluded. [#73](https://github.com/Anant/tekt.md/issues/73) reports that `tekt connect` writes a Bash `crushrc` that crush 0.90.0 never acts on, so the connect path is not worth keeping.

As of December 2026 the Crush binary is still published (`brew`, `npm`, `winget`). Charm's waitlist thread ([crush#2851](https://github.com/charmbracelet/crush/discussions/2851)) is about the Hyper private beta, not about the binary vanishing. That does not reopen this issue. Do not "fix" #91 by leaving crush installed.

## Remove

Search `crush` / `Crush` / `crushrc` / `@charmland/crush` / `charmbracelet.crush` and delete the live wiring. Leave historical notes in `CHANGELOG.md` (v0.8.0 already shipped crush) and in `.manage/` alone.

| File | What to delete |
| --- | --- |
| `tekt.catalog.yaml` | The `key: crush` entry under `tekt.iris` |
| `install.sh` | `install_crush`, `crush_quote`, `mcp_crush`, `crush_config`, `connect_crush`; the `crush` arms in connect/dispatch/status; `crush` in the `claude-code claude-desktop codex opencode crush` lists; the `catalog_is_managed crush \|\| install_crush` call; help text |
| `install.ps1` | `Install-Crush`, `Get-CrushConfig`, `ConvertTo-CrushArg`, crush connect/remove/status; `crush` in `$McpApps`; the `Main` call that runs `Install-Crush`; help text |
| `README.md` | The crush row in the Tekt.Iris table |
| `spaces.md` | The `crush` example on `tekt connect`, and the crush row in the connect table |

`03-software.md` does not mention crush. Do not add a section in order to delete it.

After the deletion, `rg -n -i 'crush' install.sh install.ps1 tekt.catalog.yaml README.md spaces.md` should print nothing.

## Keep working

- `tekt connect` still accepts `claude-code`, `claude-desktop`, `codex`, `opencode`, and `all`. Unknown-app errors list that set and not crush.
- opencode, pi, and omp install and connect as they do today.
- A machine that already has crush installed is left alone. Tekt stops installing it and stops writing `~/.config/crush/crushrc`. Do not uninstall the binary and do not delete an existing `crushrc`.

## Acceptance

- [ ] Default `install.sh` / `install.ps1` never invokes a crush installer.
- [ ] `tekt connect` and `tekt connect all` do not read or write a crush config.
- [ ] `status` has no crush row.
- [ ] The catalog page no longer lists crush (it renders from `tekt.catalog.yaml`).
- [ ] `npm run catalog:check` passes. Removing `install_crush()` without removing `installer: install_crush` fails the check, and the reverse fails it too. Delete both in the same change.
- [ ] `npm run profile:check` and `npm run build` pass.
- [ ] Note on the PR that #73 is retired by this removal.

## Out of scope

Re-adding crush later is a new catalog entry, not a revert of the connect code. Do not change other agents in this PR.
