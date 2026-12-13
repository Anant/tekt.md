#!/usr/bin/env bash
# Installer checks for Tailscale discovery (#98) and the VS Code root warning (#86).
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$root"

bash -n install.sh
bash tests/vscode-root.test.sh

if grep -n 'tailscale\.tailscale' install.ps1; then
  echo "install.ps1 still passes the lowercase Tailscale id" >&2
  exit 1
fi
grep -q 'Tailscale.Tailscale' install.ps1
grep -q 'Import-TailscaleDiscovery' install.ps1
grep -q 'Invoke-TailscaleInstall' install.ps1
# Linux Tailscale install stays on the official script and does not log in for the user.
grep -q 'https://tailscale.com/install.sh' install.sh
grep -q 'Join your tailnet with: sudo tailscale up' install.sh

if command -v pwsh >/dev/null 2>&1; then
  pwsh -NoProfile -Command "
    \$errs = \$null
    [void][System.Management.Automation.Language.Parser]::ParseFile('install.ps1', [ref]\$null, [ref]\$errs)
    if (\$errs -and \$errs.Count) { \$errs | ForEach-Object { Write-Host \$_ }; exit 1 }
    \$errs = \$null
    [void][System.Management.Automation.Language.Parser]::ParseFile('scripts/tailscale-discovery.ps1', [ref]\$null, [ref]\$errs)
    if (\$errs -and \$errs.Count) { \$errs | ForEach-Object { Write-Host \$_ }; exit 1 }
    Write-Host 'powershell parse ok'
  "
  pwsh -NoProfile -File tests/tailscale-discovery.test.ps1
  pwsh -NoProfile -File tests/tailscale-loader.test.ps1
else
  echo "pwsh is not installed; PowerShell parse and Tailscale unit tests were not run" >&2
  exit 1
fi

echo "installer tests passed"
