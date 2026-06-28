param(
    [Parameter(Mandatory = $true)]
    [string]$Journal,
    [Parameter(Mandatory = $true)]
    [int]$Year,
    [Parameter(Mandatory = $true)]
    [string]$OutputPath,
    [string]$PublisherFamily = "",
    [string]$SourceUrl = ""
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$dir = Split-Path -Parent $OutputPath
if (-not (Test-Path -LiteralPath $dir)) {
    New-Item -ItemType Directory -Path $dir -Force | Out-Null
}

$payload = [ordered]@{
    journal          = $Journal
    year             = $Year
    publisher_family = $PublisherFamily
    inventory_status = "initialized"
    source_url       = $SourceUrl
    generated_at     = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
    selection_notes  = ""
    articles         = @()
}

$payload | ConvertTo-Json -Depth 6 | Set-Content -LiteralPath $OutputPath -Encoding UTF8
Write-Output $OutputPath
