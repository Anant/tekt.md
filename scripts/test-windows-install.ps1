# Tests for the Windows installer fixes:
#   #101 - irm | iex must not call Join-Path/Test-Path with an empty $PSScriptRoot
#   #97  - unattended Main defers RcloneView; tekt space gui stays explicit and bounded
#
#   pwsh -NoProfile -File scripts/test-windows-install.ps1
#Requires -Version 5.1
$ErrorActionPreference = "Stop"

$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$install = Join-Path $root "install.ps1"
if (-not (Test-Path -LiteralPath $install)) { throw "install.ps1 not found at $install" }

. $install
$ErrorActionPreference = "Stop"
Set-StrictMode -Version Latest

$failures = New-Object System.Collections.Generic.List[string]

function Save-Fn([string]$name) {
    $cmd = Get-Command $name -ErrorAction SilentlyContinue
    if ($cmd -and $cmd.CommandType -eq "Function") { return $cmd.ScriptBlock }
    return $null
}

$savedFns = @{
    Warn = (Save-Fn "Warn")
    Log = (Save-Fn "Log")
    Success = (Save-Fn "Success")
    Section = (Save-Fn "Section")
    "Test-RcloneViewInstalled" = (Save-Fn "Test-RcloneViewInstalled")
    "Find-RcloneViewExe" = (Save-Fn "Find-RcloneViewExe")
    "Install-RcloneView" = (Save-Fn "Install-RcloneView")
    "Start-Process" = (Save-Fn "Start-Process")
    "Invoke-WebRequest" = (Save-Fn "Invoke-WebRequest")
}

function Restore-Overrides {
    foreach ($name in @($savedFns.Keys)) {
        $block = $savedFns[$name]
        if ($block) { Set-Item -Path "function:$name" -Value $block }
        else { Remove-Item -Path "function:$name" -ErrorAction SilentlyContinue }
    }
}

function Reset-Captures {
    $script:Warns = New-Object System.Collections.Generic.List[string]
    $script:Logs = New-Object System.Collections.Generic.List[string]
    $script:Starts = New-Object System.Collections.Generic.List[string]
    $script:Downloads = 0
    $script:SawWait = $false
}

function Use-CapturingOutput {
    Reset-Captures
    function script:Warn($m) { [void]$script:Warns.Add([string]$m) }
    function script:Log($m) { [void]$script:Logs.Add([string]$m) }
    function script:Success($m) { [void]$script:Logs.Add("OK $($m)") }
    function script:Section($m) { }
}

function Set-WebRequestStub([scriptblock]$body) {
    $script:WebRequestStub = $body
    function script:Invoke-WebRequest {
        [CmdletBinding()]
        param([string]$Uri, [string]$OutFile, [switch]$UseBasicParsing)
        & $script:WebRequestStub $Uri $OutFile
    }
}

function Set-StartProcessStub([scriptblock]$body) {
    $script:StartProcessStub = $body
    function script:Start-Process {
        [CmdletBinding()]
        param([string]$FilePath, [switch]$PassThru, [switch]$Wait)
        & $script:StartProcessStub $FilePath ([bool]$Wait)
    }
}

function Clear-PublishedCatalog {
    $script:TektPublishedCatalog = $null
    $tmp = Join-Path ([IO.Path]::GetTempPath()) "tekt.catalog.$PID.yaml"
    if (Test-Path -LiteralPath $tmp) { Remove-Item -LiteralPath $tmp -Force }
}

function Assert-Eq($actual, $expected, [string]$what) {
    if ($actual -ne $expected) { throw "$what : expected [$expected] but got [$actual]" }
}

function Assert-True($cond, [string]$what) {
    if (-not $cond) { throw $what }
}

function Assert-Match([string]$text, [string]$pattern, [string]$what) {
    if ($text -notmatch $pattern) { throw "$what : [$text] did not match /$pattern/" }
}

function Check([string]$name, [scriptblock]$body) {
    try {
        & $body
        Write-Host "ok   $name"
    } catch {
        $msg = $_.Exception.Message
        [void]$failures.Add("${name} :: $msg")
        Write-Host "FAIL $name :: $msg"
    } finally {
        Restore-Overrides
        Clear-PublishedCatalog
    }
}

function Get-FnAst([string]$name) {
    $fn = $script:InstallAst.FindAll({
        param($node)
        $node -is [System.Management.Automation.Language.FunctionDefinitionAst] -and $node.Name -eq $name
    }, $true) | Select-Object -First 1
    if (-not $fn) { throw "function $name not found" }
    return $fn
}

function Assert-NoKill([string]$name) {
    $fn = Get-FnAst $name
    $hits = @($fn.Body.FindAll({
        param($node)
        ($node -is [System.Management.Automation.Language.CommandAst] -and $node.GetCommandName() -eq "Stop-Process") -or
        ($node -is [System.Management.Automation.Language.InvokeMemberExpressionAst] -and [string]$node.Member -eq "Kill")
    }, $true))
    if ($hits.Count -gt 0) { throw "$name stops or kills a process" }
}

$tokens = $null
$parseErrors = $null
$script:InstallAst = [System.Management.Automation.Language.Parser]::ParseFile($install, [ref]$tokens, [ref]$parseErrors)

Check "install.ps1 parses" {
    if ($parseErrors -and @($parseErrors).Count -gt 0) {
        throw (@($parseErrors | ForEach-Object { $_.ToString() }) -join "; ")
    }
}

Check "Join-Path is never given `$PSScriptRoot" {
    $joins = @($script:InstallAst.FindAll({
        param($node)
        $node -is [System.Management.Automation.Language.CommandAst] -and $node.GetCommandName() -eq "Join-Path"
    }, $true))
    foreach ($cmd in $joins) {
        foreach ($el in $cmd.CommandElements) {
            if ($el -is [System.Management.Automation.Language.VariableExpressionAst] -and $el.VariablePath.UserPath -eq "PSScriptRoot") {
                throw "Join-Path receives `$PSScriptRoot at line $($el.Extent.StartLineNumber)"
            }
        }
    }
}

Check "Test-Path is never given `$catalogPath" {
    $tests = @($script:InstallAst.FindAll({
        param($node)
        $node -is [System.Management.Automation.Language.CommandAst] -and $node.GetCommandName() -eq "Test-Path"
    }, $true))
    foreach ($cmd in $tests) {
        foreach ($el in $cmd.CommandElements) {
            if ($el -is [System.Management.Automation.Language.VariableExpressionAst] -and $el.VariablePath.UserPath -eq "catalogPath") {
                throw "Test-Path receives `$catalogPath at line $($el.Extent.StartLineNumber)"
            }
        }
    }
}

Check "empty script root does not throw and does not invent a path" {
    $saved = $env:TEKT_CATALOG
    $env:TEKT_CATALOG = $null
    Remove-Item Env:TEKT_CATALOG -ErrorAction SilentlyContinue
    try {
        $got = Get-LocalTektCatalogFile -ScriptRoot ""
        if ($null -ne $got) { throw "expected no local catalog, got $got" }
        Assert-True (-not (Test-TektCatalogPresent $null)) "null catalog path must not be tested as a path"
        Assert-True (-not (Test-TektCatalogPresent "")) "empty catalog path must not be tested as a path"
    } finally {
        if ($saved) { $env:TEKT_CATALOG = $saved } else { Remove-Item Env:TEKT_CATALOG -ErrorAction SilentlyContinue }
    }
}

Check "quoted pins keep the value and drop the trailing comment" {
    $dir = Join-Path ([IO.Path]::GetTempPath()) "tekt-pins-$PID"
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
    $file = Join-Path $dir "tekt.catalog.yaml"
    [IO.File]::WriteAllText($file, "pins:`n  RCLONEVIEW_WINDOWS_VERSION: `"9.9.9`"   # setup exe`n  MCPHUB_IMAGE: `"example/mcphub:test`" # use `"stable`" #123`n  N8N_IMAGE: `"say \`"hi\`"`"`n")
    try {
        $pins = Get-CatalogPins $file
        Assert-Eq $pins["RCLONEVIEW_WINDOWS_VERSION"] "9.9.9" "commented pin"
        Assert-Eq $pins["MCPHUB_IMAGE"] "example/mcphub:test" "quote inside the comment"
        Assert-Eq $pins["N8N_IMAGE"] "say `"hi`"" "escaped quote"
        $live = Get-CatalogPins (Join-Path $root "tekt.catalog.yaml")
        Assert-Eq $live["RCLONEVIEW_WINDOWS_VERSION"] "1.5.32" "repo windows pin"
        Assert-Eq $live["MCPHUB_IMAGE"] "samanhappy/mcphub:latest" "repo mcphub pin"
    } finally {
        Remove-Item -LiteralPath $dir -Force -Recurse -ErrorAction SilentlyContinue
    }
}

Check "catalog beside the script root is used" {
    $saved = $env:TEKT_CATALOG
    Remove-Item Env:TEKT_CATALOG -ErrorAction SilentlyContinue
    try {
        $got = Get-LocalTektCatalogFile -ScriptRoot $root
        $expected = (Get-Item -LiteralPath (Join-Path $root "tekt.catalog.yaml")).FullName
        Assert-Eq $got $expected "catalog next to the script"
    } finally {
        if ($saved) { $env:TEKT_CATALOG = $saved }
    }
}

Check "relative TEKT_CATALOG is read from the shell location" {
    $savedEnv = $env:TEKT_CATALOG
    $savedLoc = (Get-Location).Path
    $proc = [Environment]::CurrentDirectory
    $dir = Join-Path ([IO.Path]::GetTempPath()) "tekt-rel-$PID"
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
    $file = Join-Path $dir "pins.yaml"
    [IO.File]::WriteAllText($file, "pins:`n  RCLONEVIEW_WINDOWS_VERSION: `"8.8.8`"`n  MCPHUB_IMAGE: `"example/from-shell:test`"`n")
    $decoy = Join-Path $proc "pins.yaml"
    $decoyExisted = Test-Path -LiteralPath $decoy
    if (-not $decoyExisted) {
        [IO.File]::WriteAllText($decoy, "pins:`n  RCLONEVIEW_WINDOWS_VERSION: `"0.0.1`"`n  MCPHUB_IMAGE: `"example/from-process:wrong`"`n")
    }
    try {
        Set-Location -LiteralPath $dir
        $env:TEKT_CATALOG = ".\pins.yaml"
        $got = Get-LocalTektCatalogFile -ScriptRoot ""
        Assert-True ([IO.Path]::IsPathRooted($got)) "catalog path is absolute"
        $pins = Get-CatalogPins $got
        Assert-Eq $pins["RCLONEVIEW_WINDOWS_VERSION"] "8.8.8" "shell location, not the process directory"
        Assert-Eq $pins["MCPHUB_IMAGE"] "example/from-shell:test" "image pin"
    } finally {
        Set-Location -LiteralPath $savedLoc
        if (-not $decoyExisted -and (Test-Path -LiteralPath $decoy)) { Remove-Item -LiteralPath $decoy -Force }
        Remove-Item -LiteralPath $dir -Force -Recurse -ErrorAction SilentlyContinue
        if ($savedEnv) { $env:TEKT_CATALOG = $savedEnv } else { Remove-Item Env:TEKT_CATALOG -ErrorAction SilentlyContinue }
    }
}

Check "missing script root directory yields no catalog" {
    $saved = $env:TEKT_CATALOG
    Remove-Item Env:TEKT_CATALOG -ErrorAction SilentlyContinue
    $dir = Join-Path ([IO.Path]::GetTempPath()) "tekt-nocatalog-$PID"
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
    try {
        $got = Get-LocalTektCatalogFile -ScriptRoot $dir
        if ($null -ne $got) { throw "expected null, got $got" }
    } finally {
        Remove-Item -LiteralPath $dir -Force -Recurse -ErrorAction SilentlyContinue
        if ($saved) { $env:TEKT_CATALOG = $saved }
    }
}

Check "TEKT_CATALOG wins over the script directory" {
    $saved = $env:TEKT_CATALOG
    $dir = Join-Path ([IO.Path]::GetTempPath()) "tekt-envcat-$PID"
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
    $file = Join-Path $dir "pins.yaml"
    [IO.File]::WriteAllText($file, "pins:`n  RCLONEVIEW_WINDOWS_VERSION: `"9.9.9`"`n")
    $env:TEKT_CATALOG = $file
    try {
        $got = Get-LocalTektCatalogFile -ScriptRoot $root
        Assert-Eq $got $file "TEKT_CATALOG"
    } finally {
        Remove-Item -LiteralPath $dir -Force -Recurse -ErrorAction SilentlyContinue
        if ($saved) { $env:TEKT_CATALOG = $saved } else { Remove-Item Env:TEKT_CATALOG -ErrorAction SilentlyContinue }
    }
}

Check "one-liner with a failed catalog download keeps built-in pins" {
    $savedVersion = $RcloneViewWinVersion
    $saved = $env:TEKT_CATALOG
    Remove-Item Env:TEKT_CATALOG -ErrorAction SilentlyContinue
    Clear-PublishedCatalog
    Set-WebRequestStub { param($Uri, $OutFile) throw "offline" }
    try {
        $ok = Import-TektCatalogPins -ScriptRoot ""
        Assert-True (-not $ok) "import should report that no catalog was loaded"
        Assert-Eq $RcloneViewWinVersion $savedVersion "built-in pin kept"
        Assert-True (-not (Test-TektCatalogPresent $catalogPath)) "catalogPath stays unset"
    } finally {
        $script:RcloneViewWinVersion = $savedVersion
        if ($saved) { $env:TEKT_CATALOG = $saved } else { Remove-Item Env:TEKT_CATALOG -ErrorAction SilentlyContinue }
    }
}

Check "one-liner loads pins from the published catalog URL" {
    $savedVersion = $RcloneViewWinVersion
    $savedImage = $McpHubImage
    $saved = $env:TEKT_CATALOG
    Remove-Item Env:TEKT_CATALOG -ErrorAction SilentlyContinue
    Clear-PublishedCatalog
    Set-WebRequestStub {
        param($Uri, $OutFile)
        if ($Uri -ne $TektCatalogUrl) { throw "unexpected url $Uri" }
        [IO.File]::WriteAllText($OutFile, "pins:`n  RCLONEVIEW_WINDOWS_VERSION: `"9.9.9`"`n  MCPHUB_IMAGE: `"example/mcphub:test`"`n")
    }
    try {
        $ok = Import-TektCatalogPins -ScriptRoot ""
        Assert-True $ok "published catalog should load"
        Assert-Eq $RcloneViewWinVersion "9.9.9" "windows pin"
        Assert-Eq $McpHubImage "example/mcphub:test" "mcphub pin"
        Assert-True (Test-TektCatalogPresent $catalogPath) "downloaded catalog is readable"
    } finally {
        $script:RcloneViewWinVersion = $savedVersion
        $script:McpHubImage = $savedImage
        if ($saved) { $env:TEKT_CATALOG = $saved } else { Remove-Item Env:TEKT_CATALOG -ErrorAction SilentlyContinue }
    }
}

Check "one invocation shares the published catalog and the next fetches again" {
    $savedVersion = $RcloneViewWinVersion
    $saved = $env:TEKT_CATALOG
    Remove-Item Env:TEKT_CATALOG -ErrorAction SilentlyContinue
    Clear-PublishedCatalog
    $script:Downloads = 0
    $script:CatalogBody = "pins:`n  RCLONEVIEW_WINDOWS_VERSION: `"1.0.0`"`n"
    Set-WebRequestStub {
        param($Uri, $OutFile)
        $script:Downloads++
        [IO.File]::WriteAllText($OutFile, $script:CatalogBody)
    }
    try {
        $first = Get-PublishedTektCatalog
        Assert-True (Test-TektCatalogPresent $first) "first download"
        $second = Get-PublishedTektCatalog
        Assert-Eq $second $first "same path within the run"
        Assert-True (Import-TektCatalogPins -ScriptRoot "") "pins use the fetch"
        Assert-Eq $script:Downloads 1 "pin load does not download again"
        Assert-Eq $RcloneViewWinVersion "1.0.0" "first pin"
        $script:TektPublishedCatalog = $null
        $script:CatalogBody = "pins:`n  RCLONEVIEW_WINDOWS_VERSION: `"2.0.0`"`n"
        Assert-True (Import-TektCatalogPins -ScriptRoot "") "next invocation"
        Assert-Eq $script:Downloads 2 "next invocation downloads"
        Assert-Eq $RcloneViewWinVersion "2.0.0" "updated pin"
    } finally {
        $script:RcloneViewWinVersion = $savedVersion
        $script:TektPublishedCatalog = $null
        if ($saved) { $env:TEKT_CATALOG = $saved } else { Remove-Item Env:TEKT_CATALOG -ErrorAction SilentlyContinue }
    }
}

Check "file-based run without a sibling catalog does not download" {
    $saved = $env:TEKT_CATALOG
    Remove-Item Env:TEKT_CATALOG -ErrorAction SilentlyContinue
    $dir = Join-Path ([IO.Path]::GetTempPath()) "tekt-offline-$PID"
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
    $script:Downloads = 0
    Set-WebRequestStub { param($Uri, $OutFile) $script:Downloads++; throw "should not download" }
    try {
        $ok = Import-TektCatalogPins -ScriptRoot $dir
        Assert-True (-not $ok) "no sibling catalog"
        Assert-Eq $script:Downloads 0 "no network on a file-based run"
    } finally {
        Remove-Item -LiteralPath $dir -Force -Recurse -ErrorAction SilentlyContinue
        if ($saved) { $env:TEKT_CATALOG = $saved } else { Remove-Item Env:TEKT_CATALOG -ErrorAction SilentlyContinue }
    }
}

Check "Main defers RcloneView and still installs later tools" {
    $main = Get-FnAst "Main"
    $calls = @($main.Body.FindAll({
        param($node)
        $node -is [System.Management.Automation.Language.CommandAst]
    }, $true) | ForEach-Object { $_.GetCommandName() })
    if ($calls -contains "Install-RcloneView") { throw "Main still calls Install-RcloneView" }
    if ($calls -notcontains "Show-RcloneViewDeferred") { throw "Main does not defer RcloneView" }
    $text = $main.Extent.Text
    $deferAt = $text.IndexOf("Show-RcloneViewDeferred")
    # Tailscale's id is Tailscale.Tailscale (#98). Either the direct WinGet
    # fallback or Invoke-TailscaleInstall shows the install still follows deferral.
    $laterAt = $text.IndexOf("Invoke-TailscaleInstall")
    if ($laterAt -lt 0) { $laterAt = $text.IndexOf("Tailscale.Tailscale") }
    if ($deferAt -lt 0 -or $laterAt -lt 0 -or $deferAt -gt $laterAt) {
        throw "deferring RcloneView must not stop Tailscale and the rest of Main"
    }
}

Check "explicit gui command still installs, and does not use an unbounded wait" {
    $gui = Get-FnAst "Tekt-Gui"
    $calls = @($gui.Body.FindAll({
        param($node)
        $node -is [System.Management.Automation.Language.CommandAst]
    }, $true) | ForEach-Object { $_.GetCommandName() })
    if ($calls -notcontains "Install-RcloneView") { throw "tekt space gui no longer installs RcloneView" }

    $installer = Get-FnAst "Install-RcloneView"
    $starts = @($installer.Body.FindAll({
        param($node)
        $node -is [System.Management.Automation.Language.CommandAst] -and $node.GetCommandName() -eq "Start-Process"
    }, $true))
    if ($starts.Count -lt 1) { throw "explicit install no longer starts the setup" }
    foreach ($sp in $starts) {
        if ($sp.Extent.Text -match '(^|\s)-Wait(\s|$)') { throw "Start-Process -Wait is still unbounded: $($sp.Extent.Text)" }
    }
    $waits = @($installer.Body.FindAll({
        param($node)
        $node -is [System.Management.Automation.Language.CommandAst] -and $node.GetCommandName() -eq "Wait-RcloneViewSetup"
    }, $true))
    if ($waits.Count -lt 1) { throw "explicit install does not bound the setup wait" }
}

Check "RcloneView helpers never terminate the app" {
    foreach ($name in @("Install-RcloneView", "Wait-RcloneViewSetup", "Show-RcloneViewDeferred", "Tekt-Gui", "Publish-RcloneViewOutcome")) {
        Assert-NoKill $name
    }
}

Check "install outcomes stay distinct" {
    Assert-Eq (Get-RcloneViewInstallOutcome -DownloadFailed $true) "download-failed" "download"
    Assert-Eq (Get-RcloneViewInstallOutcome -StartFailed $true) "start-failed" "start"
    Assert-Eq (Get-RcloneViewInstallOutcome -DetectFailed $true) "detect-unavailable" "detect"
    Assert-Eq (Get-RcloneViewInstallOutcome -Installed $true -TimedOut $true -ProcessExited $false) "installed" "tray still running"
    Assert-Eq (Get-RcloneViewInstallOutcome -ProcessExited $true -ExitCode 2 -TimedOut $true) "cancelled" "cancel beats the clock"
    Assert-Eq (Get-RcloneViewInstallOutcome -ProcessExited $true -ExitCode 1223) "cancelled" "ERROR_CANCELLED"
    Assert-Eq (Get-RcloneViewInstallOutcome -ProcessExited $true -ExitCode 1) "failed" "other exit"
    Assert-Eq (Get-RcloneViewInstallOutcome -ProcessExited $true -ExitCode 0) "not-detected" "exit 0 unseen"
    Assert-Eq (Get-RcloneViewInstallOutcome -TimedOut $true -ProcessExited $false) "timeout" "still open"
    Assert-Eq (Get-RcloneViewInstallOutcome -ProcessExited $false -TimedOut $false) "waiting" "still working"
}

Check "wait returns installed while the setup process is still alive" {
    function script:Test-RcloneViewInstalled { return $true }
    $proc = [pscustomobject]@{ HasExited = $false; ExitCode = $null }
    $result = Wait-RcloneViewSetup -Process $proc -TimeoutSec 0
    Assert-Eq $result.Outcome "installed" "outcome"
    Assert-True (-not $proc.HasExited) "process was left running"
}

Check "wait reports timeout without a false cancellation" {
    function script:Test-RcloneViewInstalled { return $false }
    $proc = [pscustomobject]@{ HasExited = $false; ExitCode = $null }
    $result = Wait-RcloneViewSetup -Process $proc -TimeoutSec 0
    Assert-Eq $result.Outcome "timeout" "outcome"
    Assert-True (-not $proc.HasExited) "process was left running"
}

Check "wait reports cancel, failure, and a clean exit that did not register" {
    function script:Test-RcloneViewInstalled { return $false }
    $cancel = Wait-RcloneViewSetup -Process ([pscustomobject]@{ HasExited = $true; ExitCode = 2 }) -TimeoutSec 0
    $fail = Wait-RcloneViewSetup -Process ([pscustomobject]@{ HasExited = $true; ExitCode = 7 }) -TimeoutSec 0
    $missing = Wait-RcloneViewSetup -Process ([pscustomobject]@{ HasExited = $true; ExitCode = 0 }) -TimeoutSec 0
    Assert-Eq $cancel.Outcome "cancelled" "cancel"
    Assert-Eq $fail.Outcome "failed" "fail"
    Assert-Eq $missing.Outcome "not-detected" "not detected"
}

Check "wait reports detection failure instead of guessing" {
    function script:Test-RcloneViewInstalled { throw "registry unavailable" }
    $result = Wait-RcloneViewSetup -Process ([pscustomobject]@{ HasExited = $false; ExitCode = $null }) -TimeoutSec 30
    Assert-Eq $result.Outcome "detect-unavailable" "outcome"
}

Check "outcome messages and summary flags do not collapse into one failure" {
    Use-CapturingOutput
    $cases = @(
        @{ Name = "download-failed"; Pending = $false; Ok = $false; Pattern = "Couldn't download" },
        @{ Name = "start-failed"; Pending = $false; Ok = $false; Pattern = "Couldn't start" },
        @{ Name = "cancelled"; Pending = $false; Ok = $false; Pattern = "was cancelled" },
        @{ Name = "failed"; Pending = $false; Ok = $false; Pattern = "didn't install \(installer exit code" },
        @{ Name = "timeout"; Pending = $false; Ok = $false; Pattern = "left it running" },
        @{ Name = "not-detected"; Pending = $true; Ok = $true; Pattern = "can't find RcloneView" },
        @{ Name = "detect-unavailable"; Pending = $false; Ok = $false; Pattern = "couldn't check whether RcloneView" },
        @{ Name = "installed"; Pending = $false; Ok = $true; Pattern = "RcloneView installed" }
    )
    foreach ($case in $cases) {
        $TektResults.Clear()
        $script:Warns.Clear()
        $script:Logs.Clear()
        Publish-RcloneViewOutcome $case.Name 2 "https://downloads.example/setup.exe"
        $row = @($TektResults) | Select-Object -Last 1
        Assert-Eq $row.Label "RcloneView" $case.Name
        Assert-Eq ([bool]$row.Ok) ([bool]$case.Ok) "$($case.Name) ok"
        Assert-Eq ([bool]$row.Pending) ([bool]$case.Pending) "$($case.Name) pending"
        Assert-True (-not $row.Deferred) "$($case.Name) is not the unattended deferral"
        $text = (@($script:Warns) + @($script:Logs)) -join "`n"
        Assert-Match $text $case.Pattern $case.Name
    }
}

Check "unattended deferral does not download, start, or fail the summary" {
    Use-CapturingOutput
    function script:Test-RcloneViewInstalled { return $false }
    Set-WebRequestStub { param($Uri, $OutFile) throw "must not download" }
    Set-StartProcessStub { param($FilePath, $Wait) throw "must not start the installer" }
    $TektResults.Clear()
    Add-InstallResult "Git" $true
    Show-RcloneViewDeferred
    Add-InstallResult "Tailscale" $false
    $row = @($TektResults | Where-Object { $_.Label -eq "RcloneView" }) | Select-Object -First 1
    Assert-True ([bool]$row.Deferred) "deferred"
    Assert-True (-not $row.Ok) "not counted as installed"
    $text = (@($script:Warns) + @($script:Logs)) -join "`n"
    Assert-Match $text "tekt space gui" "tells the person how to install it"
    $TektResults.Clear()
    Add-InstallResult "Git" $true
    Add-InstallResult "RcloneView" $false -Deferred
    Add-InstallResult "Nope" $false
    Write-InstallSummary
    $summary = (@($script:Warns) + @($script:Logs)) -join "`n"
    Assert-Match $summary "1 installed, 1 failed" "counts"
    Assert-Match $summary "failed: Nope" "rcloneview is not a failure"
    if ($summary -match "failed:.*RcloneView") { throw "deferred RcloneView was reported as failed" }
    Assert-Match $summary "tekt space gui" "summary points at the explicit command"
}

Check "unattended path leaves an existing install untouched" {
    Use-CapturingOutput
    function script:Test-RcloneViewInstalled { return $true }
    Set-WebRequestStub { param($Uri, $OutFile) throw "must not download" }
    Set-StartProcessStub { param($FilePath, $Wait) throw "must not start or stop RcloneView" }
    $TektResults.Clear()
    Show-RcloneViewDeferred
    $row = @($TektResults) | Select-Object -Last 1
    Assert-True ([bool]$row.Ok) "already installed"
    Assert-True (-not $row.Deferred) "present install is not deferred"
}

Check "explicit install does nothing when RcloneView is already present" {
    Use-CapturingOutput
    function script:Test-RcloneViewInstalled { return $true }
    $script:Downloads = 0
    Set-WebRequestStub { param($Uri, $OutFile) $script:Downloads++; throw "must not download" }
    Set-StartProcessStub { param($FilePath, $Wait) throw "must not start the installer" }
    $TektResults.Clear()
    Install-RcloneView
    Install-RcloneView
    Assert-Eq $script:Downloads 0 "repeat invocation does not download"
    $rows = @($TektResults)
    Assert-Eq $rows.Count 2 "two opens worth of results"
    foreach ($row in $rows) { Assert-True ([bool]$row.Ok) "already installed" }
}

Check "explicit gui opens an existing app and does not reinstall" {
    Use-CapturingOutput
    function script:Test-RcloneViewInstalled { return $true }
    function script:Find-RcloneViewExe { return "C:\Program Files\RcloneView\RcloneView.exe" }
    $script:Downloads = 0
    $script:Starts = New-Object System.Collections.Generic.List[string]
    Set-WebRequestStub { param($Uri, $OutFile) $script:Downloads++; throw "must not download" }
    Set-StartProcessStub {
        param($FilePath, $Wait)
        if ($Wait) { throw "opened with -Wait" }
        [void]$script:Starts.Add([string]$FilePath)
    }
    Tekt-Gui
    Tekt-Gui
    Assert-Eq $script:Downloads 0 "no reinstall"
    Assert-Eq $script:Starts.Count 2 "opened twice"
    Assert-Eq $script:Starts[0] "C:\Program Files\RcloneView\RcloneView.exe" "opened the app"
}

Check "failed download is not reported as a cancel or a timeout" {
    Use-CapturingOutput
    function script:Test-RcloneViewInstalled { return $false }
    Set-WebRequestStub { param($Uri, $OutFile) throw "404" }
    Set-StartProcessStub { param($FilePath, $Wait) throw "must not start" }
    $TektResults.Clear()
    Install-RcloneView
    $text = @($script:Warns) -join "`n"
    Assert-Match $text "Couldn't download" "download"
    if ($text -match "cancelled|left it running|Couldn't start") { throw "download failure was mislabeled: $text" }
    Assert-True (-not @($TektResults)[-1].Ok) "failed"
}

Check "installer that will not start is not reported as a download failure" {
    Use-CapturingOutput
    function script:Test-RcloneViewInstalled { return $false }
    Set-WebRequestStub {
        param($Uri, $OutFile)
        [IO.File]::WriteAllText($OutFile, "not a real installer")
    }
    Set-StartProcessStub {
        param($FilePath, $Wait)
        if ($Wait) { throw "Start-Process was passed -Wait" }
        throw "access denied"
    }
    $TektResults.Clear()
    Install-RcloneView
    $text = @($script:Warns) -join "`n"
    Assert-Match $text "Couldn't start" "start"
    if ($text -match "Couldn't download|was cancelled|left it running") { throw "start failure was mislabeled: $text" }
}

Check "detection failure on the unattended path does not run the installer" {
    Use-CapturingOutput
    function script:Test-RcloneViewInstalled { throw "no registry" }
    Set-WebRequestStub { param($Uri, $OutFile) throw "must not download" }
    Set-StartProcessStub { param($FilePath, $Wait) throw "must not start" }
    $TektResults.Clear()
    Show-RcloneViewDeferred
    $row = @($TektResults) | Select-Object -Last 1
    Assert-True ([bool]$row.Deferred) "left alone"
    $text = (@($script:Warns) + @($script:Logs)) -join "`n"
    Assert-Match $text "couldn't check whether RcloneView" "honest detection failure"
    Assert-Match $text "tekt space gui" "next step"
}

if ($failures.Count -gt 0) {
    Write-Host ""
    Write-Host "$($failures.Count) failed"
    exit 1
}
Write-Host ""
Write-Host "windows install tests passed"
exit 0
