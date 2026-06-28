param(
    [switch]$IncludeBatch11Only,
    [switch]$ReacquireReviewRequired,
    [string]$ConfigPath = "",
    [switch]$SkipBatch11Bootstrap,
    [string]$BatchId = ""
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$root = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
$scriptDir = Join-Path $root "journal_access_lab\scripts"
$figureLibraryRoot = Join-Path $root "AI-Auto-Paper-Framework\04_Visualization\figure_library"
$paperPackagesRoot = Join-Path $figureLibraryRoot "01_paper_packages"
$rawFiguresRoot = Join-Path $figureLibraryRoot "02_raw_figures"
$reviewRoot = Join-Path $figureLibraryRoot "06_review_sheets"
$nodeExe = "F:\Program Files\nodejs\node.exe"
$manifestDir = Join-Path $root "journal_access_lab\manifests\core500_figure_batches"

if (-not (Test-Path -LiteralPath $reviewRoot)) {
    New-Item -ItemType Directory -Path $reviewRoot -Force | Out-Null
}

$runStamp = Get-Date -Format "yyyyMMdd_HHmmss"
$logPath = Join-Path $reviewRoot "core500_gap_retry_$runStamp.log"

function Write-Log {
    param([string]$Message)
    $line = "[{0}] {1}" -f (Get-Date -Format "yyyy-MM-dd HH:mm:ss"), $Message
    $line | Tee-Object -FilePath $logPath -Append
}

function Read-Json {
    param([string]$Path)
    if (-not (Test-Path -LiteralPath $Path)) { return $null }
    $text = [System.IO.File]::ReadAllText($Path)
    if ($text.Length -gt 0 -and $text[0] -eq [char]0xFEFF) {
        $text = $text.Substring(1)
    }
    return ($text | ConvertFrom-Json)
}

function Remove-IfExists {
    param([string]$Path)
    if (Test-Path -LiteralPath $Path) {
        Remove-Item -LiteralPath $Path -Recurse -Force -ErrorAction SilentlyContinue
    }
}

function Rebuild-Indexes {
    & $nodeExe (Join-Path $scriptDir "Build-Core500FigureLibraryIndexes.mjs") | Out-Null
    & $nodeExe (Join-Path $scriptDir "Build-Core500FigureProgressUiData.mjs") | Out-Null
}

function Invoke-AcquireBatch {
    param(
        [string]$ManifestPath,
        [string]$PackageRoot,
        [string[]]$SelectedPaperRoots = @()
    )

    $acquireArgs = @{
        ManifestPath = $ManifestPath
        OutputRoot = $PackageRoot
    }
    if (-not [string]::IsNullOrWhiteSpace($ConfigPath)) {
        $acquireArgs["ConfigPath"] = $ConfigPath
    }

    & (Join-Path $scriptDir "Acquire-PaperPackage.ps1") @acquireArgs | Out-Null

    if (@($SelectedPaperRoots).Count -gt 0) {
        $downloadArgs = @{
            BatchRoot = $PackageRoot
            RawFigureRoot = (Join-Path $rawFiguresRoot (Split-Path $PackageRoot -Leaf))
            PaperRoots = $SelectedPaperRoots
        }
        & (Join-Path $scriptDir "Download-ImageManifestToFigureLibrary.ps1") @downloadArgs | Out-Null
    }
}

Write-Log "RETRY_GAPS begin"

$paperManifestPath = Join-Path $figureLibraryRoot "05_indexes\paper_manifest_core500.csv"
Rebuild-Indexes
$rows = Import-Csv -LiteralPath $paperManifestPath
$selectedBatchIds = if (-not [string]::IsNullOrWhiteSpace($BatchId)) { @($BatchId) } else { @() }

function Apply-RowFilters {
    param([object[]]$InputRows)

    $filtered = @($InputRows)
    if ($IncludeBatch11Only) {
        $filtered = @($filtered | Where-Object { $_.batch_id -eq 'core500_batch11' })
    }
    if (@($selectedBatchIds).Count -gt 0) {
        $filtered = @($filtered | Where-Object { $selectedBatchIds -contains $_.batch_id })
    }
    return $filtered
}

$rows = Apply-RowFilters -InputRows $rows

$batch11Rows = @($rows | Where-Object { $_.batch_id -eq 'core500_batch11' -and $_.acquisition_status -eq 'not_started' })
if ((-not $SkipBatch11Bootstrap) -and @($batch11Rows).Count -gt 0) {
    Write-Log ("RETRY batch11 count={0}" -f @($batch11Rows).Count)
    $manifestPath = Join-Path $manifestDir "core500_batch11.json"
    & $nodeExe (Join-Path $scriptDir "Build-Core500FigureAcquisitionBatch.mjs") $manifestPath 200 20 | Out-Null
    $packageRoot = Join-Path $paperPackagesRoot "core500_batch11"
    Invoke-AcquireBatch -ManifestPath $manifestPath -PackageRoot $packageRoot
    & (Join-Path $scriptDir "Download-ImageManifestToFigureLibrary.ps1") -BatchRoot $packageRoot -RawFigureRoot (Join-Path $rawFiguresRoot "core500_batch11") | Out-Null
    Rebuild-Indexes
    Write-Log "RETRY batch11 complete"
}

$rows = Apply-RowFilters -InputRows (Import-Csv -LiteralPath $paperManifestPath)
if (-not $IncludeBatch11Only) {
    if ($ReacquireReviewRequired) {
        $reviewRows = @($rows | Where-Object {
            $_.acquisition_status -eq 'acquired' -and
            $_.download_status -eq 'review_required'
        })
        $reviewBatchIds = @($reviewRows | Group-Object batch_id | ForEach-Object { $_.Name } | Sort-Object -Unique)
        Write-Log ("RETRY review_required reacquire count={0}" -f @($reviewRows).Count)
        foreach ($batchId in $reviewBatchIds) {
            $batchRows = @($reviewRows | Where-Object { $_.batch_id -eq $batchId })
            if (@($batchRows).Count -eq 0) { continue }

            $batchNo = [int]($batchId -replace '^core500_batch', '')
            $firstIndex = ($batchNo - 1) * 20
            $batchSize = 20
            $manifestPath = Join-Path $manifestDir "$batchId.json"
            $packageRoot = Join-Path $paperPackagesRoot $batchId
            $rawRoot = Join-Path $rawFiguresRoot $batchId
            $selectedPaperRoots = @($batchRows | ForEach-Object { [string]$_.package_root } | Where-Object { -not [string]::IsNullOrWhiteSpace($_) })

            Write-Log ("RETRY reacquire batch {0} startIndex={1} batchSize={2} target_review_rows={3}" -f $batchId, $firstIndex, $batchSize, @($batchRows).Count)
            try {
                & $nodeExe (Join-Path $scriptDir "Build-Core500FigureAcquisitionBatch.mjs") $manifestPath $firstIndex $batchSize | Out-Null
                Invoke-AcquireBatch -ManifestPath $manifestPath -PackageRoot $packageRoot -SelectedPaperRoots $selectedPaperRoots
                Rebuild-Indexes
                $batchRowsRefreshed = Import-Csv -LiteralPath $paperManifestPath | Where-Object { $_.batch_id -eq $batchId }
                $reviewRemaining = @($batchRowsRefreshed | Where-Object { $_.download_status -eq 'review_required' }).Count
                $manifestOnly = @($batchRowsRefreshed | Where-Object { $_.download_status -eq 'manifest_only' }).Count
                $downloaded = @($batchRowsRefreshed | Where-Object { $_.download_status -eq 'downloaded' }).Count
                $partial = @($batchRowsRefreshed | Where-Object { $_.download_status -eq 'partial' }).Count
                Write-Log ("RETRY reacquire batch {0} complete downloaded={1} partial={2} manifest_only={3} review_required={4}" -f $batchId, $downloaded, $partial, $manifestOnly, $reviewRemaining)
            }
            catch {
                Write-Log ("RETRY reacquire batch {0} failed: {1}" -f $batchId, $_.Exception.Message)
            }
        }

        $rows = Apply-RowFilters -InputRows (Import-Csv -LiteralPath $paperManifestPath)
    }

    $retryRows = @($rows | Where-Object {
        $_.acquisition_status -eq 'acquired' -and
        ($_.download_status -eq 'partial' -or $_.download_status -eq 'manifest_only')
    })

    Write-Log ("RETRY partial_or_manifest_only count={0}" -f @($retryRows).Count)

    $retryBatchIds = @($retryRows | Group-Object batch_id | ForEach-Object { $_.Name } | Sort-Object -Unique)
    foreach ($batchId in $retryBatchIds) {
        $packageRoot = Join-Path $paperPackagesRoot $batchId
        $rawRoot = Join-Path $rawFiguresRoot $batchId
        $batchRetryRows = @($retryRows | Where-Object { $_.batch_id -eq $batchId })
        $selectedPaperRoots = @($batchRetryRows | ForEach-Object { [string]$_.package_root } | Where-Object { -not [string]::IsNullOrWhiteSpace($_) })
        if (-not (Test-Path -LiteralPath $packageRoot)) { continue }
        Write-Log ("RETRY raw batch {0}" -f $batchId)
        try {
            $downloadArgs = @{
                BatchRoot = $packageRoot
                RawFigureRoot = $rawRoot
            }
            if (@($selectedPaperRoots).Count -gt 0) {
                $downloadArgs["PaperRoots"] = $selectedPaperRoots
            }
            & (Join-Path $scriptDir "Download-ImageManifestToFigureLibrary.ps1") @downloadArgs | Out-Null
            Rebuild-Indexes
            $batchRows = Import-Csv -LiteralPath $paperManifestPath | Where-Object { $_.batch_id -eq $batchId }
            $downloaded = @($batchRows | Where-Object { $_.download_status -eq 'downloaded' }).Count
            $partial = @($batchRows | Where-Object { $_.download_status -eq 'partial' }).Count
            $manifestOnly = @($batchRows | Where-Object { $_.download_status -eq 'manifest_only' }).Count
            Write-Log ("RETRY raw batch {0} complete downloaded={1} partial={2} manifest_only={3}" -f $batchId, $downloaded, $partial, $manifestOnly)
        }
        catch {
            Write-Log ("RETRY raw batch {0} failed: {1}" -f $batchId, $_.Exception.Message)
        }
    }
}

Rebuild-Indexes

Write-Log "RETRY_GAPS complete"
