# Proves the production loader leaves Invoke-TailscaleInstall in the caller's scope.
# A normal call defines the helper only inside Import-TailscaleDiscovery, so Main
# would report that Invoke-TailscaleInstall is not recognized and skip WinGet.
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
Set-Location $root

$installer = Get-Content -Raw -LiteralPath (Join-Path $root 'install.ps1')
if ($installer -notmatch 'if \(\. Import-TailscaleDiscovery\)') {
    throw 'Main does not dot-source Import-TailscaleDiscovery'
}

. ./install.ps1

$loadedNormally = Import-TailscaleDiscovery
if (-not $loadedNormally) { throw 'local helper did not load' }
if (Get-Command Invoke-TailscaleInstall -ErrorAction SilentlyContinue) {
    throw 'Invoke-TailscaleInstall leaked from a normal loader call'
}

function Test-Cmd($name) { return ($name -eq 'tailscale') }
$script:TailscaleEntryRan = $false
function Success($m) { $script:TailscaleEntryRan = $true; $script:TailscaleEntryMessage = [string]$m }

function Invoke-AsMain {
    if (. Import-TailscaleDiscovery) {
        Invoke-TailscaleInstall
    } else {
        throw 'dot-sourced loader returned false'
    }
}

Invoke-AsMain
if (-not $script:TailscaleEntryRan) { throw 'Invoke-TailscaleInstall was not callable from the caller scope' }
if ($script:TailscaleEntryMessage -notmatch 'already installed') {
    throw "unexpected entry result: $script:TailscaleEntryMessage"
}
$recorded = @($TektResults | Where-Object { $_.Label -eq 'Tailscale' -and $_.Ok })
if ($recorded.Count -lt 1) { throw 'caller-scope entry point did not record Tailscale' }
Write-Host 'tailscale loader scope test passed'
