param(
    [string]$ConfigPath = ""
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

if ([string]::IsNullOrWhiteSpace($ConfigPath)) {
    $ConfigPath = Join-Path (Split-Path -Parent $PSScriptRoot) "config.json"
}

if (-not (Test-Path -LiteralPath $ConfigPath)) {
    throw "config not found: $ConfigPath"
}

$cfg = Get-Content -LiteralPath $ConfigPath -Raw | ConvertFrom-Json
$cdpPort = [int]$cfg.cdp_port

$response = Invoke-WebRequest -UseBasicParsing -Uri "http://127.0.0.1:$cdpPort/json/list" -TimeoutSec 3
$targets = $response.Content | ConvertFrom-Json

$targets | Select-Object id, type, title, url
