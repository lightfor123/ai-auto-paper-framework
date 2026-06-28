Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$root = Split-Path (Split-Path $PSScriptRoot -Parent) -Parent
$source = Join-Path $root "journal_access_lab\manifests\a1_acquisition_manifest_2018_2026.json"
$outDir = Join-Path $root "journal_access_lab\manifests\a1_batches"
$batchSize = 10

if (-not (Test-Path -LiteralPath $outDir)) {
    New-Item -ItemType Directory -Path $outDir -Force | Out-Null
}

$items = Get-Content -LiteralPath $source -Raw | ConvertFrom-Json
$summary = New-Object System.Collections.Generic.List[object]

for ($i = 0; $i -lt $items.Count; $i += $batchSize) {
    $upper = [Math]::Min($i + $batchSize - 1, $items.Count - 1)
    $batch = @($items[$i..$upper])
    $index = "{0:D2}" -f (($i / $batchSize) + 1)
    $batchName = "A1_batch_$index"
    $outPath = Join-Path $outDir "$batchName.json"
    ($batch | ConvertTo-Json -Depth 8) | Set-Content -LiteralPath $outPath -Encoding UTF8
    $summary.Add([pscustomobject]@{
        batch      = $batchName
        path       = $outPath
        count      = $batch.Count
        firstTitle = [string]$batch[0].title
        lastTitle  = [string]$batch[$batch.Count - 1].title
    }) | Out-Null
}

($summary | ConvertTo-Json -Depth 6) | Set-Content -LiteralPath (Join-Path $outDir "batch_summary.json") -Encoding UTF8
$summary | ConvertTo-Json -Depth 6
