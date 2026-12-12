# #89 — tty consoles: tmux, gpm, and lynx

**Issue:** https://github.com/Anant/tekt.md/issues/89
**Layer:** `layer:01-infrastructure` (tekt.dev)
**Goal:** On a machine with no GUI, the operator can run a CLI and a text browser at the same time, and can select/paste on a real Linux console.

The concrete job is OAuth and other auth pages (rclone, `gh auth login`, agent logins). Today Spaces already tells a headless user to run `rclone authorize` on some other computer. On a tty-only box, lynx is that browser, tmux keeps it beside the CLI, and gpm is the mouse for copy/paste on the Linux virtual console.

## What to install

| Tool | macOS | Linux, including WSL2 | Windows |
| --- | --- | --- | --- |
| tmux | `brew install tmux` | `apt` / `dnf` / `pacman` package `tmux` | no |
| lynx | `brew install lynx` | package `lynx` | no |
| gpm | no (there is no console mouse daemon) | package `gpm` | no |

Three catalog entries under `tekt.dev`, after Homebrew in the file, each with `key`, `cmd`, `upstream`, and `platforms`.

```yaml
- name: tmux
  key: tmux
  cmd: tmux
  install_macos: "brew install tmux"
  install_linux: "sudo apt-get install -y -q tmux || sudo dnf install -y tmux || sudo pacman -S --noconfirm tmux"
  platforms: [macos, linux]
  managed: script
  installer: install_tmux
  upstream: "Nicholas Marriott & contributors — https://github.com/tmux/tmux"
  docs: https://github.com/tmux/tmux/wiki
  note: "Splits a text console so a CLI and lynx can run together."
```

lynx matches tmux (`install_lynx`, package `lynx`, docs https://lynx.invisible-island.net/). gpm is Linux only:

```yaml
- name: gpm
  key: gpm
  cmd: gpm
  install_linux: "sudo apt-get install -y -q gpm || sudo dnf install -y gpm || sudo pacman -S --noconfirm gpm"
  platforms: [linux]
  managed: script
  installer: install_gpm
  upstream: "Alessandro Rubini & contributors — console mouse"
  note: "Mouse select and paste on a Linux virtual console. The installer does not start the daemon."
```

`managed: script`, not `catalog`. The catalog loop runs at the start of each layer, before `install_homebrew()`. A `brew install` from that loop fails on a fresh Mac. Call `install_tmux`, `install_lynx`, and `install_gpm` from `main()` immediately after Homebrew (and after `install_system_deps` on Linux, so `sudo` and the package manager exist). The functions do the install, the same way `install_git` does, using `$SUDO` and the distro `case`. The `install_macos` / `install_linux` lines above are what `catalog plan` prints; the script loop will not run them.

`gpm` is often `/usr/sbin/gpm`, which a non-root `PATH` misses. Treat it as installed when `command -v gpm` succeeds or either `/usr/sbin/gpm` or `/usr/bin/gpm` is executable. Do not run `gpm` and do not `systemctl enable gpm`. The daemon only helps a real virtual console; over SSH or inside WSL it has nothing to attach to, and a failed start would look like a failed install.

On macOS, `install_gpm` returns immediately. On Windows, `install.ps1` does not install any of the three and does not mark them missing in the summary. `install.sh` status prints a `?` / "not on Windows" line only when `os_type` is macOS or Linux and the command is absent; gpm is Linux-only there too.

## Docs

Add a short subsection to `01-infrastructure.md`, after the editor section:

1. `tmux` new session.
2. One pane runs the CLI that is waiting for a code or a URL.
3. The other pane runs `lynx` on that URL.
4. On a Linux virtual console, gpm selects and pastes. In tmux over SSH, use tmux copy mode instead. gpm is not started for you.

Do not change the Spaces "no browser" paragraph except to point at this section as the on-box option.

## Acceptance

- [ ] Ubuntu (or Debian) and Fedora-or-Arch: `tmux -V`, `lynx -version`, and `command -v gpm` succeed after install. gpm's service is not enabled by Tekt.
- [ ] macOS: tmux and lynx install via Homebrew; gpm is skipped with no error.
- [ ] Windows `install.ps1` is unchanged for these tools and still completes.
- [ ] A second run is a no-op (`already installed`).
- [ ] `npm run catalog:check` passes, including the new `installer:` names matching real functions. No `installer_windows` (there is no Windows function).
- [ ] `01-infrastructure.md` shows the tmux + lynx auth layout.

## Out of scope

A `tekt auth` wrapper, clipboard managers other than gpm, and installing a GUI browser.
