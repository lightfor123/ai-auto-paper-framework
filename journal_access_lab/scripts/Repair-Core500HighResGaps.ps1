param(
    [string[]]$BatchIds = @(),
    [int]$Limit = 0
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$root = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
$scriptDir = Join-Path $root "journal_access_lab\scripts"
$figureLibraryRoot = Join-Path $root "AI-Auto-Paper-Framework\04_Visualization\figure_library"
$paperPackagesRoot = Join-Path $figureLibraryRoot "01_paper_packages"
$reviewRoot = Join-Path $figureLibraryRoot "06_review_sheets"
$paperManifestPath = Join-Path $figureLibraryRoot "05_indexes\paper_manifest_core500.csv"
$manifestDir = Join-Path $root "journal_access_lab\manifests\core500_figure_batches"
$tmpManifestDir = Join-Path $reviewRoot "tmp_repair_manifests"
$nodeExe = "F:\Program Files\nodejs\node.exe"
$stamp = Get-Date -Format "yyyyMMdd_HHmmss"
$logPath = Join-Path $reviewRoot "core500_highres_repair_$stamp.log"

if (-not (Test-Path -LiteralPath $reviewRoot)) {
    New-Item -ItemType Directory -Path $reviewRoot -Force | Out-Null
}
if (-not (Test-Path -LiteralPath $tmpManifestDir)) {
    New-Item -ItemType Directory -Path $tmpManifestDir -Force | Out-Null
}

function Write-Log {
    param([string]$Message)
    $line = "[{0}] {1}" -f (Get-Date -Format "yyyy-MM-dd HH:mm:ss"), $Message
    $line | Tee-Object -FilePath $logPath -Append
}

function Rebuild-Indexes {
    & $nodeExe (Join-Path $scriptDir "Build-Core500FigureLibraryIndexes.mjs") | Out-Null
    & $nodeExe (Join-Path $scriptDir "Build-Core500FigureProgressUiData.mjs") | Out-Null
}

Write-Log "HIGHRES_REPAIR begin"
Rebuild-Indexes
$rows = Import-Csv -LiteralPath $paperManifestPath

$targets = @(
    $rows | Where-Object {
        ($_.download_status -eq 'review_required' -or $_.download_status -eq 'not_started' -or $_.download_status -eq 'partial') -and
        ($BatchIds.Count -eq 0 -or $BatchIds -contains $_.batch_id)
    } | Sort-Object batch_index
)

if ($Limit -gt 0) {
    $targets = @($targets | Select-Object -First $Limit)
}

Write-Log ("HIGHRES_REPAIR targets={0}" -f @($targets).Count)

foreach ($row in $targets) {
    $paperId = [string]$row.paper_id
    $batchId = [string]$row.batch_id
    $batchIndex = [int]$row.batch_index
    $year = [string]$row.year
    $journal = [string]$row.journal
    $title = [string]$row.title
    $packageRoot = [string]$row.package_root
    $rawRoot = [string]$row.raw_figure_dir
    $manifestPath = Join-Path $tmpManifestDir ("{0}.json" -f $paperId)
    $batchOutputRoot = Join-Path $paperPackagesRoot $batchId

    Write-Log ("PAPER begin {0} | {1} | {2}" -f $paperId, $journal, $title)
    try {
        & $nodeExe (Join-Path $scriptDir "Build-Core500FigureAcquisitionBatch.mjs") $manifestPath ($batchIndex - 1) 1 | Out-Null
        & powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $scriptDir "Acquire-PaperPackage.ps1") -ManifestPath $manifestPath -OutputRoot $batchOutputRoot | Out-Null

        if (Test-Path -LiteralPath $packageRoot) {
            & powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $scriptDir "Download-ImageManifestToFigureLibrary.ps1") -BatchRoot $packageRoot -RawFigureRoot $rawRoot | Out-Null
        }

        if ($journal -eq "Earth's Future") {
            & $nodeExe (Join-Path $scriptDir "Download-WileyImagesViaCdp.mjs") $paperId | Out-Null
        }

        Rebuild-Indexes

        $refreshed = Import-Csv -LiteralPath $paperManifestPath | Where-Object { $_.paper_id -eq $paperId } | Select-Object -First 1
        Write-Log ("PAPER done {0} status={1} figures={2} downloaded={3} failed={4} issue={5}" -f $paperId, $refreshed.download_status, $refreshed.figure_count, $refreshed.raw_downloaded_count, $refreshed.raw_failed_count, $refreshed.page_issue)
    }
    catch {
        Write-Log ("PAPER fail {0} error={1}" -f $paperId, $_.Exception.Message)
    }
}

Rebuild-Indexes
Write-Log "HIGHRES_REPAIR complete"
