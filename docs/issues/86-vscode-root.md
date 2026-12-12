# #86 — VS Code refuses to start as root

**Issue:** https://github.com/Anant/tekt.md/issues/86
**Layer:** `layer:01-infrastructure` (tekt.dev)
**Bug:** As root, `code` exits with the superuser warning ("You are trying to start Visual Studio Code as a super user") and tells you to pass `--no-sandbox` and an alternate `--user-data-dir`. `install.sh` hits this on every version probe:

- `install_vscode()` — `code --version` when `code` is already on `PATH`
- `status` — the `code` arm in `check()` and in `check_tool()`

The apt/rpm/Homebrew install itself is fine. Windows `install.ps1` only checks that `code` exists (`Test-Cmd`); it does not launch Electron. Leave `install.ps1` alone.

## Change

One helper in `install.sh`, used by those three probes and by nothing else:

```bash
code_cmd() {
  if [ "$(id -u)" -eq 0 ]; then
    local dir="${TEKT_CODE_USER_DATA:-$TEKT_SPACES/.vscode-root}"
    mkdir -p "$dir"
    code --no-sandbox --user-data-dir "$dir" "$@"
  else
    code "$@"
  fi
}
```

Version lines become `ver="$(code_cmd --version | head -1)"`.

Rules:

- Pass both flags only when `id -u` is 0. A normal user keeps today's `code --version` with no sandbox change.
- Default data dir is `$TEKT_SPACES/.vscode-root` (`TEKT_SPACES` defaults to `$HOME/Tekt/Spaces`). That path sits beside Spaces, not inside one, so `tekt space sync` will not upload the editor profile. `TEKT_CODE_USER_DATA` overrides it.
- Do not hard-code host path `/spaces`. That path is the in-container mount of `TEKT_SPACES` (`install.sh` maps it in the MCPHub compose file). Creating `/spaces` on the host as root is not what the issue is asking for. Operators who keep Spaces at `/spaces` already have `TEKT_SPACES=/spaces`, and the default above follows that.
- `mkdir -p` the data dir before the probe. If `mkdir` fails, warn and skip the version string; do not fail the whole install.
- Do not launch the GUI (`code .`) from the installer. Do not write a `code` wrapper onto `PATH`.

## Acceptance

- [ ] As root, with `code` installed, `bash install.sh` prints a VS Code version and does not print the superuser warning. A second run still does.
- [ ] As root, `bash install.sh status` does the same for the VS Code row.
- [ ] As a normal user, the `code` command line is unchanged (`code --version` only).
- [ ] The data dir is `$TEKT_SPACES/.vscode-root` unless `TEKT_CODE_USER_DATA` is set, and it is not inside a Space directory that syncs.
- [ ] `install.ps1` has no diff from this issue.
- [ ] `npm run catalog:check`, `npm run profile:check`, and `npm run build` pass.

## Out of scope

Installing VS Code a different way, `--user-data-dir` for non-root users, and documenting a daily "run the editor as root" workflow. Root remains a bad way to edit code; this only stops the installer and `status` from crashing on the probe.
