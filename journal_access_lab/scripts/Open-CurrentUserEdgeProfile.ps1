param(
    [string]$ConfigPath = ""
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

function Get-Config {
    param([string]$ConfigPath)
    if ([string]::IsNullOrWhiteSpace($ConfigPath)) {
        $ConfigPath = Join-Path (Split-Path -Parent $PSScriptRoot) "config_current_user_edge.json"
    }
    if (-not (Test-Path -LiteralPath $ConfigPath)) {
        throw "config not found: $ConfigPath"
    }
    return (Get-Content -LiteralPath $ConfigPath -Raw | ConvertFrom-Json)
}

$cfg = Get-Config -ConfigPath $ConfigPath
$browserExe = $cfg.browser_exe
$port = [int]$cfg.cdp_port
$userDataDir = Join-Path $env:LOCALAPPDATA "Microsoft\Edge\User Data"
$startUrl = $cfg.start_url

if (-not (Test-Path -LiteralPath $browserExe)) {
    throw "browser exe not found: $browserExe"
}

$args = @(
    "--remote-debugging-port=$port"
    "--user-data-dir=""$userDataDir"""
    "--no-proxy-server"
    "--no-first-run"
    "--new-window"
    """$startUrl"""
)

Start-Process -FilePath $browserExe -ArgumentList $args -WindowStyle Normal | Out-Null
Start-Sleep -Seconds 4

Write-Output "Launched current-user Edge profile."
Write-Output "CDP port: $port"
Write-Output "User data dir: $userDataDir"
Write-Output "Primary URL: $startUrl"
