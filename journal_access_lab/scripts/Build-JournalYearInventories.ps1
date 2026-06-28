param(
    [Parameter(Mandatory = $true)]
    [string]$TargetsPath,
    [Parameter(Mandatory = $true)]
    [string]$OutputRoot,
    [string]$UntilDate = ""
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

function Normalize-Title {
    param([string]$Value)
    if ([string]::IsNullOrWhiteSpace($Value)) { return "" }
    $s = $Value.ToLowerInvariant()
    $s = $s -replace '&amp;', 'and'
    $s = $s -replace '&', 'and'
    $s = $s -replace '[^a-z0-9]+', ''
    return $s
}

function Title-Matches {
    param(
        [string]$Container,
        [object[]]$MatchTitles
    )
    $normalizedContainer = Normalize-Title $Container
    foreach ($candidate in $MatchTitles) {
        if ($normalizedContainer -eq (Normalize-Title ([string]$candidate))) {
            return $true
        }
    }
    return $false
}

function Get-DateParts {
    param($Item)
    foreach ($name in @('published-print','published-online','published')) {
        if ($Item.PSObject.Properties.Name -contains $name) {
            $part = $Item.$name
            if ($null -ne $part -and $part.'date-parts'.Count -gt 0) {
                $dp = $part.'date-parts'[0]
                $year = if ($dp.Count -ge 1) { [int]$dp[0] } else { $null }
                $month = if ($dp.Count -ge 2) { [int]$dp[1] } else { $null }
                $day = if ($dp.Count -ge 3) { [int]$dp[2] } else { $null }
                return [pscustomobject]@{
                    source = $name
                    year   = $year
                    month  = $month
                    day    = $day
                }
            }
        }
    }
    return $null
}

if (-not (Test-Path -LiteralPath $TargetsPath)) {
    throw "targets not found: $TargetsPath"
}

if (-not (Test-Path -LiteralPath $OutputRoot)) {
    New-Item -ItemType Directory -Path $OutputRoot -Force | Out-Null
}

$targets = Get-Content -LiteralPath $TargetsPath -Raw | ConvertFrom-Json
$summary = New-Object System.Collections.Generic.List[object]

foreach ($target in $targets) {
    $journal = [string]$target.journal
    $year = [int]$target.year
    $publisherFamily = [string]$target.publisher_family
    $normalizedJournal = Normalize-Title $journal
    $journalSafe = ($journal -replace '[\\/:*?"<>|]', '_')

    $queryTitle = if (($target.PSObject.Properties.Name -contains 'query_title') -and $target.query_title) { [string]$target.query_title } else { $journal }
    $matchTitles = if (($target.PSObject.Properties.Name -contains 'match_titles') -and $target.match_titles) { @($target.match_titles) } else { @($journal) }
    $queryJournal = [System.Uri]::EscapeDataString($queryTitle)
    $effectiveUntilDate = if ([string]::IsNullOrWhiteSpace($UntilDate)) { "$year-12-31" } else { $UntilDate }
    $baseUrl = "https://api.crossref.org/works?query.container-title=$queryJournal&filter=from-pub-date:$year-01-01,until-pub-date:$effectiveUntilDate,type:journal-article&rows=1000&select=DOI,title,URL,container-title,type,published-print,published-online,published,author,issue,volume,page&cursor="

    $articles = New-Object System.Collections.Generic.List[object]
    $seenDois = @{}
    $cursor = '*'
    while ($true) {
        $resp = Invoke-WebRequest -UseBasicParsing -Uri ($baseUrl + [System.Uri]::EscapeDataString($cursor)) -TimeoutSec 60
        $obj = $resp.Content | ConvertFrom-Json
        $batchItems = @($obj.message.items)
        foreach ($item in $batchItems) {
            $container = ""
            if ($item.'container-title'.Count -gt 0) {
                $container = [string]$item.'container-title'[0]
            }
            if (-not (Title-Matches -Container $container -MatchTitles $matchTitles)) {
                continue
            }
            $dateInfo = Get-DateParts -Item $item
            if ($null -eq $dateInfo -or $dateInfo.year -ne $year) {
                continue
            }
            $doiKey = if ($item.DOI) { [string]$item.DOI } else { "" }
            if (-not [string]::IsNullOrWhiteSpace($doiKey) -and $seenDois.ContainsKey($doiKey)) {
                continue
            }
            if (-not [string]::IsNullOrWhiteSpace($doiKey)) {
                $seenDois[$doiKey] = $true
            }
            $title = ""
            if (($item.PSObject.Properties.Name -contains 'title') -and $null -ne $item.title) {
                if ($item.title -is [System.Array]) {
                    if ($item.title.Count -gt 0) {
                        $title = [string]$item.title[0]
                    }
                }
                elseif (-not [string]::IsNullOrWhiteSpace([string]$item.title)) {
                    $title = [string]$item.title
                }
            }
            $authors = @()
            if (($item.PSObject.Properties.Name -contains 'author') -and $item.author) {
                foreach ($a in $item.author) {
                    $given = if (($a.PSObject.Properties.Name -contains 'given') -and $a.given) { [string]$a.given } else { "" }
                    $family = if (($a.PSObject.Properties.Name -contains 'family') -and $a.family) { [string]$a.family } else { "" }
                    $full = ($given + " " + $family).Trim()
                    if (-not [string]::IsNullOrWhiteSpace($full)) {
                        $authors += $full
                    }
                }
            }
            $articles.Add([ordered]@{
                title            = $title
                article_url      = [string]$item.URL
                doi              = [string]$item.DOI
                journal          = $container
                year             = $dateInfo.year
                month            = $dateInfo.month
                day              = $dateInfo.day
                article_type     = [string]$item.type
                volume           = if (($item.PSObject.Properties.Name -contains 'volume') -and $item.volume) { [string]$item.volume } else { "" }
                issue            = if (($item.PSObject.Properties.Name -contains 'issue') -and $item.issue) { [string]$item.issue } else { "" }
                page             = if (($item.PSObject.Properties.Name -contains 'page') -and $item.page) { [string]$item.page } else { "" }
                author_names     = $authors
                selected         = $false
                selection_reason = ""
                access_level     = "unverified"
                asset_status     = "not_started"
                paper_root       = ""
                deconstruction_md = ""
                notes            = ""
            }) | Out-Null
        }

        $nextCursor = [string]$obj.message.'next-cursor'
        if ([string]::IsNullOrWhiteSpace($nextCursor)) {
            break
        }
        if ($batchItems.Count -lt 1000) {
            break
        }
        if ($nextCursor -eq $cursor) {
            break
        }
        $cursor = $nextCursor
        Start-Sleep -Milliseconds 250
    }

    $articlesSorted = @($articles | Sort-Object `
        @{Expression='month';Ascending=$true},`
        @{Expression='day';Ascending=$true},`
        @{Expression='title';Ascending=$true})

    $inventory = [ordered]@{
        journal          = $journal
        year             = $year
        publisher_family = $publisherFamily
        inventory_status = "collected"
        source_url       = $baseUrl
        generated_at     = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
        selection_notes  = "Full journal-year metadata inventory collected before target article selection."
        until_date       = $effectiveUntilDate
        article_count    = $articlesSorted.Count
        suspicious_cap   = (($articlesSorted.Count -eq 1000) -or ($articlesSorted.Count -eq 2000))
        articles         = $articlesSorted
    }

    $outDir = Join-Path $OutputRoot $year
    if (-not (Test-Path -LiteralPath $outDir)) {
        New-Item -ItemType Directory -Path $outDir -Force | Out-Null
    }
    $outPath = Join-Path $outDir ($journalSafe + "_inventory.json")
    [System.IO.File]::WriteAllText($outPath, ($inventory | ConvertTo-Json -Depth 8), [System.Text.Encoding]::UTF8)

    $summary.Add([pscustomobject]@{
        journal       = $journal
        year          = $year
        publisher_family = $publisherFamily
        article_count = $articlesSorted.Count
        until_date    = $effectiveUntilDate
        suspicious_cap = (($articlesSorted.Count -eq 1000) -or ($articlesSorted.Count -eq 2000))
        inventory_path = $outPath
    }) | Out-Null

    Start-Sleep -Milliseconds 300
}

$summaryPath = Join-Path $OutputRoot "inventory_master_summary.json"
[System.IO.File]::WriteAllText($summaryPath, ($summary | ConvertTo-Json -Depth 5), [System.Text.Encoding]::UTF8)
$summary | ConvertTo-Json -Depth 5
