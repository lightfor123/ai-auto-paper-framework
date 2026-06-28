param(
    [string]$TargetsPath = "",
    [string]$OutputPath = ""
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

if ([string]::IsNullOrWhiteSpace($TargetsPath)) {
    $TargetsPath = Join-Path (Split-Path -Parent $PSScriptRoot) "journal_targets_2026-05-18.json"
}

if ([string]::IsNullOrWhiteSpace($OutputPath)) {
    $OutputPath = Join-Path (Split-Path -Parent $PSScriptRoot) "results\journal_access_results_2026-05-18.jsonl"
}

$root = Split-Path -Parent $PSScriptRoot
$testScript = Join-Path $PSScriptRoot "Test-JournalArticleAccess.ps1"

if (-not (Test-Path -LiteralPath $TargetsPath)) {
    throw "targets not found: $TargetsPath"
}

$outDir = Split-Path -Parent $OutputPath
if (-not (Test-Path -LiteralPath $outDir)) {
    New-Item -ItemType Directory -Path $outDir | Out-Null
}

$targets = Get-Content -LiteralPath $TargetsPath -Raw | ConvertFrom-Json
if (Test-Path -LiteralPath $OutputPath) {
    Remove-Item -LiteralPath $OutputPath -Force
}

foreach ($t in $targets) {
    try {
        $raw = powershell -ExecutionPolicy Bypass -File $testScript -Url $t.url
        $obj = $raw | ConvertFrom-Json
        $row = [ordered]@{
            journal = $t.journal
            url = $t.url
            ok = $true
            checked_at = (Get-Date).ToString("s")
            title = $obj.title
            href = $obj.href
            hasPreview = $obj.hasPreview
            hasInstitution = $obj.hasInstitution
            hasBuyOrSubscribe = $obj.hasBuyOrSubscribe
            hasBuyThisArticle = $obj.hasBuyThisArticle
            hasDownloadPdfText = $obj.hasDownloadPdfText
            hasViewPdfText = $obj.hasViewPdfText
            hasAbstractOnlyText = $obj.hasAbstractOnlyText
            hasMainSection = $obj.hasMainSection
            hasIntroduction = $obj.hasIntroduction
            hasResults = $obj.hasResults
            hasDiscussion = $obj.hasDiscussion
            hasMethods = $obj.hasMethods
            hasFullTextPhrase = $obj.hasFullTextPhrase
            pdfLinks = @($obj.pdfLinks)
            sectionNames = @($obj.sectionNames)
            textLength = $obj.textLength
            htmlLength = $obj.htmlLength
        }
    }
    catch {
        $row = [ordered]@{
            journal = $t.journal
            url = $t.url
            ok = $false
            checked_at = (Get-Date).ToString("s")
            error = $_.Exception.Message
        }
    }

    ($row | ConvertTo-Json -Compress -Depth 8) | Add-Content -LiteralPath $OutputPath -Encoding UTF8
}

Get-Item -LiteralPath $OutputPath | Select-Object FullName, Length, LastWriteTime
