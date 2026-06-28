param(
    [string]$ProjectRoot = "",
    [string]$OutputRoot = ""
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$scriptRoot = Split-Path -Parent $PSCommandPath
$workspaceRoot = [System.IO.Path]::GetFullPath((Join-Path $scriptRoot "..\.."))
if ([string]::IsNullOrWhiteSpace($ProjectRoot)) {
    $ProjectRoot = Join-Path $workspaceRoot "AI-Auto-Paper-Framework"
}
if ([string]::IsNullOrWhiteSpace($OutputRoot)) {
    $OutputRoot = Join-Path $ProjectRoot "10_Troubleshooting"
}

function Read-TextUtf8 {
    param([string]$Path)
    $text = [System.IO.File]::ReadAllText($Path)
    if ($text.Length -gt 0 -and $text[0] -eq [char]0xFEFF) {
        return $text.Substring(1)
    }
    return $text
}

function Read-JsonFile {
    param([string]$Path)
    return (Read-TextUtf8 -Path $Path | ConvertFrom-Json)
}

function Get-Bool {
    param([object]$Value)
    if ($null -eq $Value) { return $false }
    if ($Value -is [bool]) { return $Value }
    return [bool]$Value
}

function Get-PropString {
    param(
        [object]$Object,
        [string]$Name
    )
    if ($null -eq $Object) { return "" }
    if ($Object.PSObject.Properties.Name -contains $Name) {
        return [string]$Object.$Name
    }
    return ""
}

$indexPath = Join-Path $ProjectRoot "04_Visualization\figure_library\05_indexes\paper_manifest_core500.csv"
$rawRoot = Join-Path $ProjectRoot "04_Visualization\figure_library\02_raw_figures"
$packageRoot = Join-Path $ProjectRoot "04_Visualization\figure_library\01_paper_packages"
$outDir = Join-Path $OutputRoot "highres_audit_2026-06-11_v2"

New-Item -ItemType Directory -Force -Path $outDir | Out-Null

$papers = Import-Csv -LiteralPath $indexPath
$confirmed = New-Object System.Collections.Generic.List[object]
$suspectElsevier = New-Object System.Collections.Generic.List[object]

$manifests = Get-ChildItem -LiteralPath $rawRoot -Recurse -Filter download_manifest.json
foreach ($manifest in $manifests) {
    $rows = Read-JsonFile -Path $manifest.FullName
    if ($null -eq $rows) { continue }
    if ($rows -isnot [System.Collections.IEnumerable] -or $rows -is [string]) {
        $rows = @($rows)
    } else {
        $rows = @($rows)
    }

    $rel = $manifest.DirectoryName.Substring($rawRoot.Length).TrimStart('\')
    $parts = $rel -split '\\'
    if ($parts.Length -lt 4) { continue }
    $batchId, $year, $journal, $slug = $parts[0], $parts[1], $parts[2], $parts[3]
    $paper = $papers | Where-Object {
        $_.batch_id -eq $batchId -and $_.year -eq $year -and $_.journal -eq $journal -and $_.slug -eq $slug
    } | Select-Object -First 1
    if (-not $paper) { continue }

    $withError = @($rows | Where-Object {
        $err = Get-PropString -Object $_ -Name "error"
        $err.Trim() -ne ""
    }).Count
    $reusedFail = @($rows | Where-Object {
        (Get-PropString -Object $_ -Name "status") -eq "reused_existing_after_download_failure" -or
        (Get-PropString -Object $_ -Name "error") -eq "no_network_response"
    }).Count
    $jpgPreferredPngSaved = @($rows | Where-Object {
        (Get-PropString -Object $_ -Name "preferred_src").ToLower().EndsWith(".jpg") -and
        (Get-PropString -Object $_ -Name "path").ToLower().EndsWith(".png")
    }).Count

    if ($withError -gt 0 -or $reusedFail -gt 0 -or $jpgPreferredPngSaved -gt 0) {
        $confirmed.Add([pscustomobject]@{
            paper_id = $paper.paper_id
            journal = $paper.journal
            year = $paper.year
            doi = $paper.doi
            title = $paper.title
            with_error = $withError
            reused_fail = $reusedFail
            jpg_preferred_png_saved = $jpgPreferredPngSaved
            manifest_path = $manifest.FullName
        }) | Out-Null
        continue
    }

    if (-not (("" + $paper.doi).StartsWith("10.1016/"))) {
        continue
    }

    $packageDir = Join-Path $packageRoot $rel
    $pageSnapshotPath = Join-Path $packageDir "page_snapshot.html"
    $hasExplicitFullSizeEvidence = $false
    if (Test-Path -LiteralPath $pageSnapshotPath) {
        $html = Read-TextUtf8 -Path $pageSnapshotPath
        if ($html -match 'Download full-size image') {
            $hasExplicitFullSizeEvidence = $true
        }
    }

    $srcSml = @($rows | Where-Object {
        (Get-PropString -Object $_ -Name "src") -match '\.sml(\?|$)' -or
        (Get-PropString -Object $_ -Name "preferred_src") -match '\.sml(\?|$)'
    }).Count
    $plainElsevierJpg = @($rows | Where-Object {
        $pref = Get-PropString -Object $_ -Name "preferred_src"
        $resolved = Get-PropString -Object $_ -Name "resolved_src"
        ($pref -match 'ars\.els-cdn\.com/content/image/.+-(?:gr|fx)\d+\.jpg' -or
         $resolved -match 'ars\.els-cdn\.com/content/image/.+-(?:gr|fx)\d+\.jpg')
    }).Count

    if (-not $hasExplicitFullSizeEvidence -and ($srcSml -gt 0 -or $plainElsevierJpg -gt 0)) {
        $suspectElsevier.Add([pscustomobject]@{
            paper_id = $paper.paper_id
            journal = $paper.journal
            year = $paper.year
            doi = $paper.doi
            title = $paper.title
            src_sml = $srcSml
            plain_elsevier_jpg = $plainElsevierJpg
            page_snapshot_path = $pageSnapshotPath
            manifest_path = $manifest.FullName
        }) | Out-Null
    }
}

$confirmedUnique = $confirmed | Sort-Object paper_id -Unique
$suspectUnique = $suspectElsevier | Sort-Object paper_id -Unique

$confirmedCsv = Join-Path $outDir "confirmed_not_highres.csv"
$suspectCsv = Join-Path $outDir "suspect_elsevier_not_highres.csv"

$confirmedUnique | Export-Csv -LiteralPath $confirmedCsv -NoTypeInformation -Encoding UTF8
$suspectUnique | Export-Csv -LiteralPath $suspectCsv -NoTypeInformation -Encoding UTF8

[pscustomobject]@{
    confirmed_count = @($confirmedUnique).Count
    suspect_elsevier_count = @($suspectUnique).Count
    confirmed_csv = $confirmedCsv
    suspect_csv = $suspectCsv
} | ConvertTo-Json -Depth 4
