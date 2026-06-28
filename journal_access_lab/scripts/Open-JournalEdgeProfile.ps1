param(
    [string]$ConfigPath = "",
    [string]$StartUrl = ""
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

function Test-CdpPort {
    param([int]$Port)

    try {
        $client = [System.Net.Sockets.TcpClient]::new()
        $async = $client.BeginConnect("127.0.0.1", $Port, $null, $null)
        $ok = $async.AsyncWaitHandle.WaitOne(1500, $false)
        $client.Close()
        return $ok
    } catch {
        return $false
    }
}

function Get-CdpTargets {
    param([int]$Port)

    try {
        $response = Invoke-WebRequest -UseBasicParsing -Uri "http://127.0.0.1:$Port/json/list" -TimeoutSec 3
        return ($response.Content | ConvertFrom-Json)
    } catch {
        return @()
    }
}

function Invoke-CdpAction {
    param(
        [int]$Port,
        [string]$Action,
        [string]$TargetId
    )

    try {
        Invoke-WebRequest -UseBasicParsing -Uri "http://127.0.0.1:$Port/json/$Action/$TargetId" -TimeoutSec 3 | Out-Null
        return $true
    } catch {
        return $false
    }
}

if ([string]::IsNullOrWhiteSpace($ConfigPath)) {
    $ConfigPath = Join-Path (Split-Path -Parent $PSScriptRoot) "config.json"
}

if (-not (Test-Path -LiteralPath $ConfigPath)) {
    throw "config not found: $ConfigPath"
}

$cfg = Get-Content -LiteralPath $ConfigPath -Raw | ConvertFrom-Json
$rootDir = Split-Path -Parent $ConfigPath
$browserExe = [string]$cfg.browser_exe
$cdpPort = [int]$cfg.cdp_port
$profileDir = Join-Path $rootDir ([string]$cfg.profile_dir)
$defaultUrl = [string]$cfg.start_url

if ([string]::IsNullOrWhiteSpace($StartUrl)) {
    $StartUrl = $defaultUrl
}

if (-not (Test-Path -LiteralPath $browserExe)) {
    throw "browser exe not found: $browserExe"
}

if (-not (Test-Path -LiteralPath $profileDir)) {
    New-Item -ItemType Directory -Path $profileDir | Out-Null
}

if (Test-CdpPort -Port $cdpPort) {
    $targets = @(Get-CdpTargets -Port $cdpPort)
    $page = @($targets | Where-Object { $_.type -eq "page" } | Select-Object -First 1)
    if ($page.Count -gt 0) {
        Invoke-CdpAction -Port $cdpPort -Action "activate" -TargetId ([string]$page[0].id) | Out-Null
        Write-Output "Reused existing journal Edge profile."
        Write-Output "CDP port: $cdpPort"
        Write-Output "Profile dir: $profileDir"
        Write-Output "Primary URL: $($page[0].url)"
        return
    }
}

Start-Process -FilePath $browserExe -ArgumentList @(
    "--remote-debugging-port=$cdpPort",
    "--user-data-dir=""$profileDir""",
    "--no-proxy-server",
    "--no-first-run",
    "--new-window",
    """$StartUrl"""
)

for ($i = 0; $i -lt 12; $i++) {
    Start-Sleep -Seconds 1
    if (Test-CdpPort -Port $cdpPort) {
        break
    }
}

$targets = @(Get-CdpTargets -Port $cdpPort)
$page = @($targets | Where-Object { $_.type -eq "page" } | Select-Object -First 1)

Write-Output "Opened journal Edge profile."
Write-Output "CDP port: $cdpPort"
Write-Output "Profile dir: $profileDir"
Write-Output "Start URL: $StartUrl"
if ($page.Count -gt 0) {
    Write-Output "Primary URL: $($page[0].url)"
}
