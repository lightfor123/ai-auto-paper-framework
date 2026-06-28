param(
    [Parameter(Mandatory = $true)]
    [string]$ManifestPath,
    [Parameter(Mandatory = $true)]
    [string]$OutDir,
    [int]$BatchSize = 10,
    [string]$BatchPrefix = "batch"
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

if (-not (Test-Path -LiteralPath $OutDir)) {
    New-Item -ItemType Directory -Path $OutDir -Force | Out-Null
}

$items = Get-Content -LiteralPath $ManifestPath -Raw | ConvertFrom-Json
$summary = New-Object System.Collections.Generic.List[object]

for ($i = 0; $i -lt $items.Count; $i += $BatchSize) {
    $upper = [Math]::Min($i + $BatchSize - 1, $items.Count - 1)
    $batch = @($items[$i..$upper])
    $index = "{0:D2}" -f (($i / $BatchSize) + 1)
    $batchName = "${BatchPrefix}_$index"
    $outPath = Join-Path $OutDir "$batchName.json"
    ($batch | ConvertTo-Json -Depth 8) | Set-Content -LiteralPath $outPath -Encoding UTF8
    $summary.Add([pscustomobject]@{
        batch      = $batchName
        path       = $outPath
        count      = $batch.Count
        firstTitle = [string]$batch[0].title
        lastTitle  = [string]$batch[$batch.Count - 1].title
    }) | Out-Null
}

($summary | ConvertTo-Json -Depth 6) | Set-Content -LiteralPath (Join-Path $OutDir "batch_summary.json") -Encoding UTF8
$summary | ConvertTo-Json -Depth 6
