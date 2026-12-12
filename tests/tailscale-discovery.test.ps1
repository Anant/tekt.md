# Focused tests for Windows Tailscale discovery (#98). No winget, no network, no login.
$ErrorActionPreference = 'Stop'
$helper = Join-Path $PSScriptRoot '..\scripts\tailscale-discovery.ps1'
. $helper

$failures = New-Object System.Collections.Generic.List[string]
function Assert-True {
    param([bool]$Condition, [string]$Label)
    if (-not $Condition) { $script:failures.Add($Label) }
}
function Assert-Equal {
    param($Actual, $Expected, [string]$Label)
    if ("$Actual" -ne "$Expected") {
        $script:failures.Add("$Label expected [$Expected] got [$Actual]")
    }
}

$absent = ConvertTo-SignedHResult '8A150014'
$source = ConvertTo-SignedHResult '8A15000F'
$download = ConvertTo-SignedHResult '8A150008'
$network = ConvertTo-SignedHResult '8A150107'
$admin = ConvertTo-SignedHResult '8A150019'
$reboot = ConvertTo-SignedHResult '8A150109'
$already = ConvertTo-SignedHResult '8A150061'

Assert-Equal $script:TailscaleWingetId 'Tailscale.Tailscale' 'canonical id'
Assert-True ($script:TailscaleWingetId -cne 'tailscale.tailscale') 'id is not the lowercase miss'
Assert-Equal (Get-TailscaleShowCommand) 'winget show --id Tailscale.Tailscale --exact --source winget' 'show command'
Assert-Equal ((Get-TailscaleWingetInstallArgs) -join ' ') 'install --id Tailscale.Tailscale --exact --source winget --accept-source-agreements --accept-package-agreements' 'install args'
Assert-Equal ((Get-TailscaleWingetShowArgs) -join ' ') 'show --id Tailscale.Tailscale --exact --source winget' 'show args'

$msiArgs = @(Get-TailscaleMsiArgumentList -MsiPath 'C:\Temp\tailscale-setup-1.106.5-amd64.msi')
Assert-Equal ($msiArgs -join '|') '/i|"C:\Temp\tailscale-setup-1.106.5-amd64.msi"|/qn|/norestart|TS_NOLAUNCH=1' 'msi args'
Assert-True (($msiArgs -join ' ') -notmatch 'AUTHKEY|auth-key|authkey') 'msi args carry no auth key'
$spacedMsi = 'C:\Users\Alex Smith\AppData\Local\Temp\tailscale-setup-1.106.5-amd64.msi'
$spacedArgs = @(Get-TailscaleMsiArgumentList -MsiPath $spacedMsi)
$spacedLine = $spacedArgs -join ' '
Assert-Equal $spacedLine "/i `"$spacedMsi`" /qn /norestart TS_NOLAUNCH=1" 'msi path with spaces stays one argument'

Assert-Equal (Get-TailscaleCpuArch -Architecture 'AMD64') 'amd64' 'amd64 arch'
Assert-Equal (Get-TailscaleCpuArch -Architecture 'ARM64') 'arm64' 'arm64 arch'
Assert-Equal (Get-TailscaleCpuArch -Architecture 'x86') 'x86' 'x86 arch'

$index = @'
<a href="tailscale-setup-1.106.5-amd64.msi">amd64</a>
<a href="tailscale-setup-1.106.5-arm64.msi">arm64</a>
<a href="tailscale-setup-1.106.5-x86.msi">x86</a>
'@
Assert-Equal (Select-TailscaleMsiName -IndexHtml $index -Arch 'amd64') 'tailscale-setup-1.106.5-amd64.msi' 'pick amd64'
Assert-Equal (Select-TailscaleMsiName -IndexHtml $index -Arch 'arm64') 'tailscale-setup-1.106.5-arm64.msi' 'pick arm64'
Assert-Equal (Select-TailscaleMsiName -IndexHtml $index -Arch 'x86') 'tailscale-setup-1.106.5-x86.msi' 'pick x86'
Assert-True ($null -eq (Select-TailscaleMsiName -IndexHtml $index -Arch 'ppc')) 'unknown arch is not a guess'
Assert-Equal (Get-TailscaleMsiUrl -FileName 'tailscale-setup-1.106.5-amd64.msi') 'https://pkgs.tailscale.com/stable/tailscale-setup-1.106.5-amd64.msi' 'msi url'
Assert-True ($null -eq (Get-TailscaleMsiUrl -FileName 'tailscale-setup-1.106.5-amd64.msi;calc')) 'reject unexpected msi name'
Assert-True ($null -eq (Get-TailscaleMsiUrl -FileName '../secret.msi')) 'reject path escape'

function Assert-Decision {
    param($Decision, [string]$Status, [bool]$Retry, [bool]$Msi, [string]$Label)
    Assert-Equal $Decision.Status $Status "$Label status"
    Assert-Equal $Decision.Retry $Retry "$Label retry"
    Assert-Equal $Decision.UseMsiFallback $Msi "$Label msi"
    Assert-Equal $Decision.ResetSources $false "$Label does not reset sources"
    Assert-Equal $Decision.Authenticates $false "$Label does not log in"
    Assert-True ($Decision.Message -notmatch 'winget source reset') "$Label message does not reset sources"
    Assert-True ($Decision.Message -notmatch '--auth-key|TS_AUTHKEY') "$Label message has no auth key"
}

$present = Resolve-TailscaleOutcome -Phase present -CommandVisible $true -ExitCode 999
Assert-Decision $present 'AlreadyInstalled' $false $false 'already installed'

$installed = Resolve-TailscaleOutcome -Phase winget -ExitCode 0 -CommandVisible $true
Assert-Decision $installed 'Installed' $false $false 'fresh install'

$stale = Resolve-TailscaleOutcome -Phase winget -ExitCode $already -CommandVisible $false
Assert-Decision $stale 'Pending' $false $false 'stale PATH stays pending, not failed'

$restart = Resolve-TailscaleOutcome -Phase msi -ExitCode 3010 -CommandVisible $true
Assert-Decision $restart 'RestartPending' $false $false 'msi 3010 is pending restart'
Assert-True ($restart.Status -ne 'Installed') 'reboot is not reported as a clean install'

$wingetReboot = Resolve-TailscaleOutcome -Phase winget -ExitCode $reboot -CommandVisible $false
Assert-Decision $wingetReboot 'RestartPending' $false $false 'winget reboot code'

$missing = Resolve-TailscaleOutcome -Phase winget -ExitCode $absent -CommandVisible $false -Attempt 1 -MaxAttempts 2
Assert-Decision $missing 'Absent' $false $true 'missing package falls back to MSI once'
Assert-True ($missing.Message -match '--exact --source winget') 'absence tells you the exact show command'

$missingAgain = Resolve-TailscaleOutcome -Phase msi -ExitCode $absent -CommandVisible $false
Assert-Decision $missingAgain 'Absent' $false $false 'msi absence does not loop'

$offline = Resolve-TailscaleOutcome -Phase winget -ExitCode $source -CommandVisible $false -Attempt 1 -MaxAttempts 2
Assert-Decision $offline 'SourceFailure' $true $false 'source failure retries once'
Assert-True (-not $offline.UseMsiFallback) 'source failure is not treated as a missing package'

$offline2 = Resolve-TailscaleOutcome -Phase winget -ExitCode $network -CommandVisible $false -Attempt 2 -MaxAttempts 2
Assert-Decision $offline2 'SourceFailure' $false $false 'second source failure stops'

$dl = Resolve-TailscaleOutcome -Phase winget -ExitCode $download -CommandVisible $false -Attempt 1 -MaxAttempts 2
Assert-Equal $dl.Status 'SourceFailure' 'download failure is a source/network failure'

$priv = Resolve-TailscaleOutcome -Phase winget -ExitCode $admin -CommandVisible $false -Attempt 1
Assert-Decision $priv 'Privilege' $false $false 'admin required'
$uac = Resolve-TailscaleOutcome -Phase msi -ExitCode 1602 -CommandVisible $false
Assert-Decision $uac 'Privilege' $false $false 'uac cancel'
$denied = Resolve-TailscaleOutcome -Phase winget -ExitCode 5 -CommandVisible $false
Assert-Decision $denied 'Privilege' $false $false 'access denied'

$fatal = Resolve-TailscaleOutcome -Phase winget -ExitCode 1603 -CommandVisible $false -Attempt 1 -MaxAttempts 2
Assert-Decision $fatal 'Failed' $false $false 'nonzero installer code is failed, not retried'

$down = Get-TailscaleDownloadFailureDecision -Detail 'offline'
Assert-Decision $down 'SourceFailure' $false $false 'msi download failure does not loop or log in'

function winget {
    Write-Output 'No package found matching input criteria'
    $global:LASTEXITCODE = 14
}
$captured = @(Invoke-TailscaleWingetOnce)
Assert-Equal $captured.Count 1 'winget stdout is not returned with the exit code'
Assert-Equal "$($captured[0])" '14' 'only the integer exit code is returned'
$decision = Resolve-TailscaleOutcome -Phase winget -ExitCode $captured[0] -CommandVisible $false -Attempt 1 -MaxAttempts 2
Assert-Equal $decision.Status 'Failed' 'stdout-stripped code still classifies'

$text = Get-Content -Raw -LiteralPath $helper
Assert-True ($text -notmatch 'tailscale up') 'helper never runs tailscale up'
Assert-True ($text -notmatch '--auth-key|TS_AUTHKEY') 'helper never passes an auth key'
Assert-True ($text -notmatch 'source reset') 'helper never resets winget sources'
Assert-True ($text -match '\$LASTEXITCODE') 'native exit code is captured'

if ($failures.Count -gt 0) {
    Write-Host "tailscale discovery tests failed:"
    foreach ($item in $failures) { Write-Host "  - $item" }
    exit 1
}
Write-Host "tailscale discovery tests passed ($($failures.Count) failures)"
