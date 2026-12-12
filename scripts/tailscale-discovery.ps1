# Tailscale package discovery for the Windows installer (#98).
#
# WinGet --exact is case-sensitive. The upstream id is Tailscale.Tailscale;
# a lowercase id returns 0x8A150014 (no package found) even when the package exists.
#
# This file is the testable half of that path. install.ps1 dot-sources it and
# calls Invoke-TailscaleInstall. Nothing here joins a tailnet, passes an auth
# key, or resets winget sources. Winget is tried at most twice; the official
# signed MSI is a single fallback when the package id is absent, not when the
# source or the network is down.
#
# MSI flags are the documented ones from
# https://tailscale.com/docs/install/windows/msi
#   /qn /norestart TS_NOLAUNCH=1
# TS_NOLAUNCH (any non-empty value) stops the GUI, which is what would start login.

$script:TailscaleWingetId = 'Tailscale.Tailscale'
$script:TailscaleMaxWingetAttempts = 2
$script:TailscaleMsiIndex = 'https://pkgs.tailscale.com/stable/'

function ConvertTo-SignedHResult {
    param($Value)
    # Hex literals above 0x7FFFFFFF are not a stable Int32 across Windows PowerShell 5.1
    # and PowerShell 7, so callers may pass a hex string.
    if ($Value -is [string]) {
        $unsigned = [uint32]::Parse($Value, [Globalization.NumberStyles]::AllowHexSpecifier)
    } else {
        $unsigned = [uint32]$Value
    }
    $bytes = [BitConverter]::GetBytes($unsigned)
    return [BitConverter]::ToInt32($bytes, 0)
}

# kind -> signed exit codes. Hex values are WinGet's APPINSTALLER_CLI_ERROR_*
# and the MSI codes Windows actually returns (3010, 1641, 1602, 5, 740).
$script:TailscaleExitKinds = @{}
function Add-TailscaleExitKind {
    param([string]$Hex, [string]$Kind)
    $script:TailscaleExitKinds[(ConvertTo-SignedHResult $Hex)] = $Kind
}

Add-TailscaleExitKind '8A150061' 'ok'          # PACKAGE_ALREADY_INSTALLED
Add-TailscaleExitKind '8A15002B' 'ok'          # UPDATE_NOT_APPLICABLE
Add-TailscaleExitKind '8A15010D' 'ok'          # INSTALL_ALREADY_INSTALLED
Add-TailscaleExitKind '8A150109' 'restart'     # INSTALL_REBOOT_REQUIRED_TO_FINISH
Add-TailscaleExitKind '8A15010A' 'restart'     # INSTALL_REBOOT_REQUIRED_FOR_INSTALL
Add-TailscaleExitKind '8A15010B' 'restart'     # INSTALL_REBOOT_INITIATED
Add-TailscaleExitKind '8A150014' 'absent'      # NO_APPLICATIONS_FOUND
Add-TailscaleExitKind '8A15004D' 'absent'      # MISSING_PACKAGE
Add-TailscaleExitKind '8A15000F' 'source'      # SOURCE_DATA_MISSING
Add-TailscaleExitKind '8A150008' 'source'      # DOWNLOAD_FAILED
Add-TailscaleExitKind '8A150107' 'source'      # INSTALL_NO_NETWORK
Add-TailscaleExitKind '8A150045' 'source'      # SOURCE_OPEN_FAILED
Add-TailscaleExitKind '8A15004B' 'source'      # FAILED_TO_OPEN_ALL_SOURCES
Add-TailscaleExitKind '8A150015' 'source'      # NO_SOURCES_DEFINED
Add-TailscaleExitKind '8A150019' 'privilege'   # COMMAND_REQUIRES_ADMIN
Add-TailscaleExitKind '8A15010C' 'privilege'   # INSTALL_CANCELLED_BY_USER (UAC)
Add-TailscaleExitKind '8A150006' 'privilege'   # SHELLEXEC_INSTALL_FAILED / cancelled

function Get-TailscaleExitKind {
    param([int]$Code)
    switch ($Code) {
        0    { return 'ok' }
        3010 { return 'restart' }    # ERROR_SUCCESS_REBOOT_REQUIRED
        1641 { return 'restart' }    # ERROR_SUCCESS_REBOOT_INITIATED
        5    { return 'privilege' }  # ERROR_ACCESS_DENIED
        740  { return 'privilege' }  # ERROR_ELEVATION_REQUIRED
        1602 { return 'privilege' }  # ERROR_INSTALL_USEREXIT
    }
    if ($script:TailscaleExitKinds.ContainsKey($Code)) {
        return [string]$script:TailscaleExitKinds[$Code]
    }
    return 'failed'
}

function Format-TailscaleExitCode {
    param([int]$Code)
    return '0x{0:X8}' -f $Code
}

function Get-TailscaleWingetShowArgs {
    return @(
        'show',
        '--id', $script:TailscaleWingetId,
        '--exact',
        '--source', 'winget'
    )
}

function Get-TailscaleWingetInstallArgs {
    return @(
        'install',
        '--id', $script:TailscaleWingetId,
        '--exact',
        '--source', 'winget',
        '--accept-source-agreements',
        '--accept-package-agreements'
    )
}

function Get-TailscaleShowCommand {
    return 'winget show --id Tailscale.Tailscale --exact --source winget'
}

function Get-TailscaleInstallCommand {
    return 'winget install --id Tailscale.Tailscale --exact --source winget --accept-source-agreements --accept-package-agreements'
}

function Get-TailscaleCpuArch {
    param([string]$Architecture = $env:PROCESSOR_ARCHITECTURE)
    switch -Regex ([string]$Architecture) {
        '^(?i)ARM64$'              { return 'arm64' }
        '^(?i)(AMD64|x64|x86_64)$' { return 'amd64' }
        '^(?i)X86$'                { return 'x86' }
        default                    { return 'amd64' }
    }
}

function Select-TailscaleMsiName {
    param(
        [string]$IndexHtml,
        [string]$Arch
    )
    if ($Arch -notin @('amd64', 'arm64', 'x86')) { return $null }
    $match = [regex]::Match([string]$IndexHtml, "tailscale-setup-[0-9]+(?:\.[0-9]+)+-$Arch\.msi")
    if (-not $match.Success) { return $null }
    return $match.Value
}

function Get-TailscaleMsiUrl {
    param([string]$FileName)
    if ($FileName -notmatch '^tailscale-setup-[0-9]+(?:\.[0-9]+)+-(amd64|arm64|x86)\.msi$') {
        return $null
    }
    return ($script:TailscaleMsiIndex + $FileName)
}

function Get-TailscaleMsiArgumentList {
    param([string]$MsiPath)
    # Documented silent install. TS_NOLAUNCH skips the GUI login prompt.
    # No auth key property is set.
    # Start-Process joins an argument array with spaces and does not quote
    # elements, so a TEMP path like "C:\Users\Alex Smith\..." must already
    # contain the quotes Windows Installer expects after /i.
    $quoted = '"' + ($MsiPath -replace '"', '') + '"'
    return @(
        '/i',
        $quoted,
        '/qn',
        '/norestart',
        'TS_NOLAUNCH=1'
    )
}

function New-TailscaleDecision {
    param(
        [string]$Status,
        [bool]$Retry,
        [bool]$UseMsiFallback,
        [string]$Message
    )
    return [pscustomobject]@{
        Status          = $Status
        Retry           = [bool]$Retry
        UseMsiFallback  = [bool]$UseMsiFallback
        ResetSources    = $false
        Authenticates   = $false
        Message         = $Message
    }
}

function Get-TailscaleDownloadFailureDecision {
    param([string]$Detail)
    $why = if ($Detail) { $Detail } else { 'download failed' }
    $msg = "Couldn't download the official Tailscale MSI ($why). Winget sources were left unchanged and no login was attempted. Packages: $($script:TailscaleMsiIndex)"
    return New-TailscaleDecision -Status 'SourceFailure' -Retry $false -UseMsiFallback $false -Message $msg
}

function Resolve-TailscaleOutcome {
    param(
        [Parameter(Mandatory = $true)]
        [ValidateSet('present', 'winget', 'msi')]
        [string]$Phase,
        [int]$ExitCode = 0,
        [bool]$CommandVisible = $false,
        [int]$Attempt = 1,
        [int]$MaxAttempts = 2
    )

    if ($Phase -eq 'present') {
        return New-TailscaleDecision -Status 'AlreadyInstalled' -Retry $false -UseMsiFallback $false -Message 'Tailscale already installed'
    }

    $kind = Get-TailscaleExitKind $ExitCode
    $hex = Format-TailscaleExitCode $ExitCode
    $show = Get-TailscaleShowCommand
    $install = Get-TailscaleInstallCommand

    if ($kind -eq 'ok' -and $CommandVisible) {
        return New-TailscaleDecision -Status 'Installed' -Retry $false -UseMsiFallback $false -Message "Tailscale installed ($($script:TailscaleWingetId)). Joining a tailnet was not run."
    }
    if ($kind -eq 'ok' -and -not $CommandVisible) {
        return New-TailscaleDecision -Status 'Pending' -Retry $false -UseMsiFallback $false -Message "Tailscale installed, but 'tailscale' isn't on PATH in this window yet. Open a new PowerShell window, then run .\install.ps1 status."
    }
    if ($kind -eq 'restart') {
        return New-TailscaleDecision -Status 'RestartPending' -Retry $false -UseMsiFallback $false -Message "Tailscale's installer asked for a restart before the client can be used (exit $hex). This is not a failed install. Reboot, then run .\install.ps1 status. No login was attempted."
    }

    $retry = $false
    $msi = $false
    $status = 'Failed'
    $message = "Tailscale didn't install (exit $hex). Try: $install"

    if ($kind -eq 'absent') {
        $status = 'Absent'
        $message = "No package matched $($script:TailscaleWingetId) (exit $hex). Confirm with: $show"
        if ($Phase -eq 'winget') {
            $msi = $true
            $message = "$message Trying the official signed MSI once. It will not log in."
        }
    } elseif ($kind -eq 'source') {
        $status = 'SourceFailure'
        $message = "Tailscale lookup failed because the winget source or the network failed (exit $hex). Sources were not reset. After connectivity is back, run: winget source update"
        if ($Phase -eq 'winget' -and $Attempt -lt $MaxAttempts) {
            $retry = $true
            $message = "$message Retrying once ($Attempt of $MaxAttempts)."
        }
    } elseif ($kind -eq 'privilege') {
        $status = 'Privilege'
        $message = "Tailscale didn't install because this session can't install software (exit $hex). Re-run in an elevated PowerShell and approve the prompt."
    }

    return New-TailscaleDecision -Status $status -Retry $retry -UseMsiFallback $msi -Message $message
}

function Invoke-NativeCaptureExit {
    param([Parameter(Mandatory = $true)][scriptblock]$Command)
    # A PowerShell function returns every success-stream object, not only the
    # value after return. Winget progress and errors on stdout would otherwise
    # ride along with the exit code and break -ExitCode's int parameter.
    & $Command | Out-Host
    $code = $LASTEXITCODE
    if ($null -eq $code) { $code = 0 }
    return [int]$code
}

function Invoke-TailscaleWingetOnce {
    # $LASTEXITCODE is captured before any other native command can replace it.
    $argList = @(Get-TailscaleWingetInstallArgs)
    $command = { & winget @argList }.GetNewClosure()
    return Invoke-NativeCaptureExit $command
}

function Invoke-TailscaleMsiFallback {
    $arch = Get-TailscaleCpuArch
    $html = $null
    try {
        $resp = Invoke-WebRequest -UseBasicParsing -Uri $script:TailscaleMsiIndex
        $html = [string]$resp.Content
    } catch {
        return Get-TailscaleDownloadFailureDecision -Detail $_.Exception.Message
    }

    $name = Select-TailscaleMsiName -IndexHtml $html -Arch $arch
    if (-not $name) {
        return Get-TailscaleDownloadFailureDecision -Detail "no $arch MSI listed at $($script:TailscaleMsiIndex)"
    }
    $url = Get-TailscaleMsiUrl -FileName $name
    if (-not $url) {
        return Get-TailscaleDownloadFailureDecision -Detail "refusing MSI name $name"
    }

    $dest = Join-Path $env:TEMP $name
    try {
        Invoke-WebRequest -UseBasicParsing -Uri $url -OutFile $dest
    } catch {
        return Get-TailscaleDownloadFailureDecision -Detail $_.Exception.Message
    }

    $argList = @(Get-TailscaleMsiArgumentList -MsiPath $dest)
    $proc = Start-Process -FilePath 'msiexec.exe' -ArgumentList $argList -Wait -PassThru
    $code = 0
    if ($proc -and $null -ne $proc.ExitCode) { $code = [int]$proc.ExitCode }
    Refresh-SessionPath
    $visible = $false
    if (Test-Cmd 'tailscale') { $visible = $true }
    return Resolve-TailscaleOutcome -Phase msi -ExitCode $code -CommandVisible $visible -Attempt 1 -MaxAttempts 1
}

function Invoke-TailscaleInstall {
    Section 'Tailscale'
    if (Test-Cmd 'tailscale') {
        $ready = Resolve-TailscaleOutcome -Phase present -CommandVisible $true
        Success $ready.Message
        Add-InstallResult 'Tailscale' $true
        return
    }
    if (-not (Test-Cmd 'winget')) {
        Warn "winget not found - install 'App Installer' from the Microsoft Store, then re-run."
        Warn "Official signed MSI (no login): $($script:TailscaleMsiIndex)"
        Add-InstallResult 'Tailscale' $false
        return
    }

    $max = $script:TailscaleMaxWingetAttempts
    $attempt = 1
    $decision = $null
    while ($attempt -le $max) {
        $code = Invoke-TailscaleWingetOnce
        Refresh-SessionPath
        $visible = $false
        if (Test-Cmd 'tailscale') { $visible = $true }
        $decision = Resolve-TailscaleOutcome -Phase winget -ExitCode $code -CommandVisible $visible -Attempt $attempt -MaxAttempts $max
        if (-not $decision.Retry) { break }
        Warn $decision.Message
        $attempt++
    }

    if ($decision.UseMsiFallback) {
        Warn $decision.Message
        $decision = Invoke-TailscaleMsiFallback
    }

    switch ($decision.Status) {
        'Installed' {
            Success $decision.Message
            Add-InstallResult 'Tailscale' $true
        }
        'Pending' {
            Warn $decision.Message
            Add-InstallResult 'Tailscale' $true -Pending
        }
        'RestartPending' {
            Warn $decision.Message
            Add-InstallResult 'Tailscale' $true -Pending
        }
        default {
            Warn $decision.Message
            Add-InstallResult 'Tailscale' $false
        }
    }
}
