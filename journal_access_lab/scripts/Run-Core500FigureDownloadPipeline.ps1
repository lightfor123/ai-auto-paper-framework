param(
    [int]$StartIndex = 0,
    [int]$BatchSize = 20,
    [int]$TotalCount = 500,
    [switch]$RefreshIndexes
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$root = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
$scriptDir = Join-Path $root "journal_access_lab\scripts"
$manifestDir = Join-Path $root "journal_access_lab\manifests\core500_figure_batches"
$figureLibraryRoot = Join-Path $root "AI-Auto-Paper-Framework\04_Visualization\figure_library"
$paperPackagesRoot = Join-Path $figureLibraryRoot "01_paper_packages"
$rawFiguresRoot = Join-Path $figureLibraryRoot "02_raw_figures"
$reviewRoot = Join-Path $figureLibraryRoot "06_review_sheets"
$nodeExe = "F:\Program Files\nodejs\node.exe"
$progressUiScript = Join-Path $scriptDir "Build-Core500FigureProgressUiData.mjs"

if (-not (Test-Path -LiteralPath $reviewRoot)) {
    New-Item -ItemType Directory -Path $reviewRoot -Force | Out-Null
}

$runStamp = Get-Date -Format "yyyyMMdd_HHmmss"
$pipelineLogPath = Join-Path $reviewRoot "core500_pipeline_$runStamp.log"
$pipelineSummaryPath = Join-Path $reviewRoot "core500_pipeline_$runStamp.summary.json"

function Write-Log {
    param([string]$Message)
    $line = "[{0}] {1}" -f (Get-Date -Format "yyyy-MM-dd HH:mm:ss"), $Message
    $line | Tee-Object -FilePath $pipelineLogPath -Append
}

if ($RefreshIndexes) {
    Write-Log "REFRESH_INDEXES begin"
    & $nodeExe (Join-Path $scriptDir "Build-Core500FigureLibraryIndexes.mjs") | Out-Null
    & $nodeExe $progressUiScript | Out-Null
    Write-Log "REFRESH_INDEXES done"
}

$summary = New-Object System.Collections.Generic.List[object]
$batchNumber = [int]($StartIndex / $BatchSize) + 1
$endExclusive = [Math]::Min($StartIndex + $TotalCount, 500)

for ($index = $StartIndex; $index -lt $endExclusive; $index += $BatchSize) {
    $batchId = "core500_batch{0:D2}" -f $batchNumber
    $manifestPath = Join-Path $manifestDir "$batchId.json"
    $packageRoot = Join-Path $paperPackagesRoot $batchId
    $rawRoot = Join-Path $rawFiguresRoot $batchId
    $currentBatchSize = [Math]::Min($BatchSize, $endExclusive - $index)

    Write-Log "BEGIN $batchId startIndex=$index batchSize=$currentBatchSize"

    try {
        & $nodeExe (Join-Path $scriptDir "Build-Core500FigureAcquisitionBatch.mjs") $manifestPath $index $currentBatchSize | Out-Null

        & (Join-Path $scriptDir "Acquire-PaperPackage.ps1") `
            -ManifestPath $manifestPath `
            -OutputRoot $packageRoot `
            -SkipExisting | Out-Null

        & (Join-Path $scriptDir "Download-ImageManifestToFigureLibrary.ps1") `
            -BatchRoot $packageRoot `
            -RawFigureRoot $rawRoot `
            -SkipExisting | Out-Null

        $batchSummaryText = & $nodeExe (Join-Path $scriptDir "Summarize-Core500FigureBatch.mjs") $packageRoot
        $batchSummary = $batchSummaryText | ConvertFrom-Json

        $record = [pscustomobject]@{
            batch = $batchId
            start_index = $index
            html_saved = $batchSummary.html_saved
            pdf_saved = $batchSummary.pdf_saved
            image_manifest_saved = $batchSummary.image_manifest_saved
            image_count_total = $batchSummary.image_count_total
            failed_count = @($batchSummary.failed_titles).Count
            status = "completed"
        }
        $summary.Add($record) | Out-Null
        & $nodeExe (Join-Path $scriptDir "Build-Core500FigureLibraryIndexes.mjs") | Out-Null
        & $nodeExe $progressUiScript | Out-Null
        Write-Log ("DONE {0} html={1} pdf={2} image_manifests={3} images={4} failed={5}" -f `
            $batchId, $batchSummary.html_saved, $batchSummary.pdf_saved, $batchSummary.image_manifest_saved, `
            $batchSummary.image_count_total, @($batchSummary.failed_titles).Count)
    }
    catch {
        $record = [pscustomobject]@{
            batch = $batchId
            start_index = $index
            html_saved = 0
            pdf_saved = 0
            image_manifest_saved = 0
            image_count_total = 0
            failed_count = $currentBatchSize
            status = "error"
            error = $_.Exception.Message
        }
        $summary.Add($record) | Out-Null
        & $nodeExe (Join-Path $scriptDir "Build-Core500FigureLibraryIndexes.mjs") | Out-Null
        & $nodeExe $progressUiScript | Out-Null
        Write-Log ("ERROR {0} {1}" -f $batchId, $_.Exception.Message)
    }

    ($summary | ConvertTo-Json -Depth 6) | Set-Content -LiteralPath $pipelineSummaryPath -Encoding UTF8
    $batchNumber += 1
}

Write-Log "PIPELINE_COMPLETE"

