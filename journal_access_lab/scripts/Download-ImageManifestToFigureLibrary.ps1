param(
    [Parameter(Mandatory = $true)]
    [string]$BatchRoot,
    [Parameter(Mandatory = $true)]
    [string]$RawFigureRoot,
    [switch]$SkipExisting,
    [string[]]$PaperRoots = @()
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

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

function Invoke-ImageDownload {
    param(
        [string]$Uri,
        [string]$OutFile,
        [string]$Referer = ""
    )

    $headers = @{
        "User-Agent"      = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36 Edg/148.0.0.0"
        "Accept"          = "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8"
        "Accept-Language" = "en-US,en;q=0.9"
    }
    if (-not [string]::IsNullOrWhiteSpace($Referer)) {
        $headers["Referer"] = $Referer
    }

    $lastError = $null
    for ($attempt = 1; $attempt -le 3; $attempt++) {
        try {
            Invoke-WebRequest -UseBasicParsing -Uri $Uri -OutFile $OutFile -TimeoutSec 60 -Headers $headers
            if ((Test-Path -LiteralPath $OutFile) -and ((Get-Item -LiteralPath $OutFile).Length -gt 0)) {
                return
            }
            $lastError = "empty_file_after_download"
        }
        catch {
            $lastError = $_.Exception.Message
        }

        if (Test-Path -LiteralPath $OutFile) {
            Remove-Item -LiteralPath $OutFile -Force -ErrorAction SilentlyContinue
        }
        Start-Sleep -Seconds ([Math]::Min($attempt * 2, 6))
    }

    throw $lastError
}

function Save-Json {
    param(
        [string]$Path,
        [object]$Value
    )
    $dir = Split-Path -Parent $Path
    if (-not (Test-Path -LiteralPath $dir)) {
        New-Item -ItemType Directory -Path $dir -Force | Out-Null
    }
    $jsonValue = $Value
    if (
        $null -ne $Value -and
        $Value -is [System.Collections.IEnumerable] -and
        -not ($Value -is [string]) -and
        -not ($Value -is [hashtable]) -and
        -not ($Value -is [pscustomobject])
    ) {
        $jsonValue = @($Value)
    }
    (ConvertTo-Json -InputObject $jsonValue -Depth 8) | Set-Content -LiteralPath $Path -Encoding UTF8
}

function Get-ExtensionFromUrl {
    param([string]$Url)
    if ($Url -match '^data:image/(?<mime>[^;]+);base64,') {
        $mime = $Matches['mime'].ToLowerInvariant()
        switch ($mime) {
            "jpeg" { return ".jpg" }
            "jpg" { return ".jpg" }
            "png" { return ".png" }
            "gif" { return ".gif" }
            "svg+xml" { return ".svg" }
            "webp" { return ".webp" }
            default { return ".bin" }
        }
    }
    try {
        $uri = [Uri]$Url
        $ext = [System.IO.Path]::GetExtension($uri.AbsolutePath)
        if (-not [string]::IsNullOrWhiteSpace($ext)) {
            return $ext.ToLowerInvariant()
        }
    }
    catch {
    }
    return ".bin"
}

function Save-DataUriImage {
    param(
        [string]$Uri,
        [string]$OutFile
    )

    if ($Uri -notmatch '^data:image/[^;]+;base64,(?<data>.+)$') {
        throw "unsupported_data_uri"
    }
    $bytes = [Convert]::FromBase64String($Matches['data'])
    [System.IO.File]::WriteAllBytes($OutFile, $bytes)
}

function Test-UsefulImage {
    param([psobject]$Image)

    $src = [string](Resolve-PreferredImageUrl -Image $Image)
    $originalSrc = [string]$(if ($Image.PSObject.Properties.Name -contains 'src') { $Image.src } else { "" })
    $alt = [string]$Image.alt
    $srcLower = $src.ToLowerInvariant()
    $originalSrcLower = $originalSrc.ToLowerInvariant()
    $altLower = $alt.ToLowerInvariant()
    $width = [int]$Image.width
    $height = [int]$Image.height

    if ([string]::IsNullOrWhiteSpace($src)) { return $false }
    if (($srcLower + " " + $originalSrcLower) -match 'logo|plumx|relx|elsevier-non-solus|spinner|scite|altmetric|journal-banners|pdf-icon|mobilehublogo|logo-header|feedback|crossmark|cookieyes|physicsworld|iopscience_header|erl-banner|peer-reviewer-reports|bat\.bing\.com/action|\.bin($|\?)') { return $false }
    if (($srcLower + " " + $originalSrcLower) -match '/pb-assets/|/releasedassets/|/specs/products/') { return $false }
    if (($srcLower + " " + $originalSrcLower) -match 'cov\d+h\.(gif|jpg|jpeg|png|webp)(?:$|\?)|(?:^|[\/._-])cover\.(gif|jpg|jpeg|png|webp)(?:$|\?)|\.cover\.(gif|jpg|jpeg|png|webp)(?:$|\?)') { return $false }
    if ($altLower -match 'qr code|loading|altmetric|logo|scite|agu journals|earth''s future|sciencedirect home page|relx group home page|feedback|crossmark|revisit consent button|cookieyes|peer reviewer reports|physics world jobs|iop publishing|iopscience header|erl banner') { return $false }
    if ($width -gt 0 -and $width -lt 80 -and $height -gt 0 -and $height -lt 80) { return $false }
    if ($srcLower.StartsWith('data:image/')) { return $true }
    return $true
}

function Get-SourceCandidateValue {
    param([object]$Value)

    if ($null -eq $Value) {
        return ""
    }

    if ($Value -is [string]) {
        return [string]$Value
    }

    if ($Value.PSObject.Properties.Name -contains 'url') {
        return [string]$Value.url
    }

    if ($Value.PSObject.Properties.Name -contains 'href') {
        return [string]$Value.href
    }

    return [string]$Value
}

function Add-ResolvedSourceCandidate {
    param(
        [System.Collections.Generic.List[object]]$Candidates,
        [System.Collections.Generic.HashSet[string]]$Seen,
        [string]$Url,
        [int]$Score = 0
    )

    if ([string]::IsNullOrWhiteSpace($Url)) {
        return
    }

    $candidate = [string]$Url
    if ($Seen.Contains($candidate)) {
        return
    }

    $Seen.Add($candidate) | Out-Null
    $Candidates.Add([pscustomobject]@{
        url = $candidate
        score = $Score
    }) | Out-Null
}

function Test-ImageLikeUrl {
    param([string]$Url)

    if ([string]::IsNullOrWhiteSpace($Url)) { return $false }
    $lower = $Url.ToLowerInvariant()
    return (
        $lower.StartsWith('data:image/') -or
        $lower -match '\.(png|jpe?g|gif|webp|svg|tif|tiff|bmp)(?:$|\?)' -or
        $lower -match '/content/image/|/cms/asset/|content\.cld\.iop\.org'
    )
}

function Get-ImageSourceScore {
    param(
        [string]$Url,
        [int]$BaseScore = 0
    )

    if ([string]::IsNullOrWhiteSpace($Url)) { return [int]::MinValue }
    $lower = $Url.ToLowerInvariant()
    $score = $BaseScore

    if ($lower -match '\.(jpg|jpeg|png|tif|tiff|webp)(?:$|\?)') { $score += 5000 }
    elseif ($lower -match '\.gif(?:$|\?)') { $score += 2000 }
    elseif ($lower -match '\.svg(?:$|\?)') { $score += 1000 }

    if ($lower -match '/content/image/|/cms/asset/|content\.cld\.iop\.org') { $score += 4000 }
    if ($lower -match '(_lrg|[._-]lrg)\.(jpg|jpeg|png|webp|tif|tiff)(?:$|\?)') { $score += 22000 }
    if ($lower -match '(_hr|[._-]hr)\.(jpg|jpeg|png|webp|tif|tiff)(?:$|\?)') { $score += 22000 }
    if ($lower -match '(high[-_\s]?res|hires|full[-_\s]?size|full[-_\s]?image|original)(?:[./?_-]|$)') { $score += 16000 }
    if ($lower.StartsWith('data:image/')) { $score += 12000 }

    if ($lower -match '\.sml(?:$|\?)') { $score -= 12000 }
    if ($lower -match '(?:^|[._-])(thumb|thumbnail|preview)(?:[._-]|$)') { $score -= 7000 }
    if ($lower -match '-m\.(png|jpg|jpeg)(?:$|\?)') { $score -= 2000 }
    if (-not (Test-ImageLikeUrl -Url $Url)) { $score -= 10000 }

    return $score
}

function Resolve-PreferredImageSourceInfo {
    param([psobject]$Image)

    $candidates = New-Object 'System.Collections.Generic.List[object]'
    $seen = New-Object 'System.Collections.Generic.HashSet[string]' ([System.StringComparer]::OrdinalIgnoreCase)

    Add-ResolvedSourceCandidate -Candidates $candidates -Seen $seen -Url ([string]$(if ($Image.PSObject.Properties.Name -contains 'data_lg_src') { $Image.data_lg_src } else { "" })) -Score 28000
    Add-ResolvedSourceCandidate -Candidates $candidates -Seen $seen -Url ([string]$(if ($Image.PSObject.Properties.Name -contains 'preferred_src') { $Image.preferred_src } else { "" })) -Score 18000
    Add-ResolvedSourceCandidate -Candidates $candidates -Seen $seen -Url ([string]$(if ($Image.PSObject.Properties.Name -contains 'parent_href') { $Image.parent_href } else { "" })) -Score 14000
    Add-ResolvedSourceCandidate -Candidates $candidates -Seen $seen -Url ([string]$(if ($Image.PSObject.Properties.Name -contains 'src') { $Image.src } else { "" })) -Score 4000

    if ($Image.PSObject.Properties.Name -contains 'candidate_urls' -and $null -ne $Image.candidate_urls) {
        foreach ($candidate in @($Image.candidate_urls)) {
            Add-ResolvedSourceCandidate -Candidates $candidates -Seen $seen -Url (Get-SourceCandidateValue -Value $candidate) -Score 16000
        }
    }

    if ($Image.PSObject.Properties.Name -contains 'download_candidates' -and $null -ne $Image.download_candidates) {
        foreach ($candidate in @($Image.download_candidates)) {
            Add-ResolvedSourceCandidate -Candidates $candidates -Seen $seen -Url (Get-SourceCandidateValue -Value $candidate) -Score 16000
        }
    }

    if ($Image.PSObject.Properties.Name -contains 'srcset' -and $null -ne $Image.srcset) {
        foreach ($candidate in @($Image.srcset)) {
            $url = Get-SourceCandidateValue -Value $candidate
            $score = 10000
            if ($candidate -isnot [string] -and $candidate.PSObject.Properties.Name -contains 'score') {
                $score += [int]$candidate.score
            }
            Add-ResolvedSourceCandidate -Candidates $candidates -Seen $seen -Url $url -Score $score
        }
    }

    $baseSrc = [string]$(if ($Image.PSObject.Properties.Name -contains 'preferred_src' -and -not [string]::IsNullOrWhiteSpace([string]$Image.preferred_src)) { $Image.preferred_src } else { $Image.src })
    if ($baseSrc -match '/content/image/.+-(?:gr|fx)\d+\.sml(?:$|\?)') {
        Add-ResolvedSourceCandidate -Candidates $candidates -Seen $seen -Url ($baseSrc -replace '\.sml(?=$|\?)', '.jpg') -Score 17000
        Add-ResolvedSourceCandidate -Candidates $candidates -Seen $seen -Url ($baseSrc -replace '-((?:gr|fx)\d+)\.sml(?=$|\?)', '-$1_lrg.jpg') -Score 22000
    }
    if ($baseSrc -match '/content/image/.+-(?:gr|fx)\d+\.jpg(?:$|\?)' -and $baseSrc -notmatch '-(?:gr|fx)\d+_lrg\.jpg(?:$|\?)') {
        Add-ResolvedSourceCandidate -Candidates $candidates -Seen $seen -Url ($baseSrc -replace '-((?:gr|fx)\d+)\.jpg(?=$|\?)', '-$1_lrg.jpg') -Score 20000
    }
    if ($baseSrc -match 'content\.cld\.iop\.org/.+?_online\.(jpg|jpeg|png|gif|webp)(?:$|\?)') {
        Add-ResolvedSourceCandidate -Candidates $candidates -Seen $seen -Url ($baseSrc -replace '_online\.', '_hr.') -Score 22000
    }

    $bestUrl = ""
    $bestScore = [int]::MinValue
    foreach ($candidate in $candidates.ToArray()) {
        $candidateUrl = [string]$candidate.url
        $candidateScore = [int]$candidate.score
        $score = Get-ImageSourceScore -Url $candidateUrl -BaseScore $candidateScore
        if ($score -gt $bestScore -or ($score -eq $bestScore -and $candidateUrl.Length -gt $bestUrl.Length)) {
            $bestScore = $score
            $bestUrl = $candidateUrl
        }
    }

    if ([string]::IsNullOrWhiteSpace($bestUrl)) {
        $bestUrl = [string]$baseSrc
    }

    return [pscustomobject]@{
        preferred_src = $bestUrl
        candidate_urls = @($candidates | ForEach-Object { [string]$_.url })
    }
}

function Resolve-PreferredImageUrl {
    param([psobject]$Image)

    return [string](Resolve-PreferredImageSourceInfo -Image $Image).preferred_src
}

function Get-ImageCanonicalKey {
    param([psobject]$Image)

    $src = [string](Resolve-PreferredImageUrl -Image $Image)
    $srcLower = $src.ToLowerInvariant()
    if ($srcLower -match '^(?<base>.+?-(?:gr|fx)\d+)\.(?:sml|jpg|jpeg|png|gif|webp)(?:$|\?)') {
        return $Matches['base']
    }

    $alt = [string]$Image.alt
    if ($alt -match '^Fig\.\s*(?<num>\d+)\b') {
        return ('fig_{0}' -f $Matches['num'])
    }

    return $srcLower
}

function Get-ImagePreferenceScore {
    param([psobject]$Image)

    $width = [int]$Image.width
    $height = [int]$Image.height
    $score = Get-ImageSourceScore -Url (Resolve-PreferredImageUrl -Image $Image)
    if ($score -eq [int]::MinValue) { $score = 0 }
    return ($score + ($width * $height))
}

function Get-EffectiveImages {
    param([object[]]$Images)

    $byKey = @{}
    foreach ($image in @($Images)) {
        if (-not (Test-UsefulImage -Image $image)) { continue }
        $key = Get-ImageCanonicalKey -Image $image
        $candidate = [pscustomobject]@{
            image = $image
            score = Get-ImagePreferenceScore -Image $image
        }

        if (-not $byKey.ContainsKey($key) -or $candidate.score -gt $byKey[$key].score) {
            $byKey[$key] = $candidate
        }
    }

    return @($byKey.Values | Sort-Object { [int]$_.image.index } | ForEach-Object { $_.image })
}

function Get-SafeImageName {
    param(
        [int]$Index,
        [string]$Alt,
        [string]$Ext
    )
    $altPart = [regex]::Replace([string]$Alt, '[\\/:*?"<>|]+', '_')
    $altPart = [regex]::Replace($altPart, '\s+', '_').Trim('_')
    if ([string]::IsNullOrWhiteSpace($altPart)) {
        $altPart = "image"
    }
    if ($altPart.Length -gt 64) {
        $altPart = $altPart.Substring(0, 64)
    }
    return ("img_{0:D3}_{1}{2}" -f $Index, $altPart, $Ext)
}

function Test-ValidFile {
    param([string]$Path)
    return ((Test-Path -LiteralPath $Path) -and ((Get-Item -LiteralPath $Path).Length -gt 0))
}

$batchRootFull = [System.IO.Path]::GetFullPath($BatchRoot).TrimEnd('\')
$rawFigureRootFull = [System.IO.Path]::GetFullPath($RawFigureRoot).TrimEnd('\')
$statusFiles = Get-ChildItem -Path $batchRootFull -Recurse -Filter acquisition_status.json
$selectedPaperRoots = @($PaperRoots | Where-Object { -not [string]::IsNullOrWhiteSpace($_) } | ForEach-Object { [System.IO.Path]::GetFullPath($_).TrimEnd('\') })
$downloadRows = New-Object System.Collections.Generic.List[object]

foreach ($statusFile in $statusFiles) {
    $status = Read-JsonFile -Path $statusFile.FullName
    $paperRoot = [System.IO.Path]::GetFullPath((Split-Path -Parent $statusFile.FullName)).TrimEnd('\')
    $imageManifestPath = [string]$status.image_manifest_path
    if ([string]::IsNullOrWhiteSpace($imageManifestPath) -or -not (Test-Path -LiteralPath $imageManifestPath)) {
        $imageManifestPath = Join-Path $paperRoot "image_manifest.json"
    }
    if (-not (Test-Path -LiteralPath $imageManifestPath)) {
        continue
    }

    if (@($selectedPaperRoots).Count -gt 0) {
        if ($selectedPaperRoots -notcontains $paperRoot) {
            continue
        }
    }
    if (-not $paperRoot.StartsWith($batchRootFull, [System.StringComparison]::OrdinalIgnoreCase)) {
        continue
    }
    $relativePaperRoot = $paperRoot.Substring($batchRootFull.Length).TrimStart('\')
    $rawDir = Join-Path $rawFigureRootFull $relativePaperRoot
    if (-not (Test-Path -LiteralPath $rawDir)) {
        New-Item -ItemType Directory -Path $rawDir -Force | Out-Null
    }

    $images = Read-JsonFile -Path $imageManifestPath
    $effectiveImages = Get-EffectiveImages -Images @($images)
    $downloaded = 0
    $failed = 0
    $imageRows = @()
    $expectedNames = New-Object 'System.Collections.Generic.HashSet[string]' ([System.StringComparer]::OrdinalIgnoreCase)

    foreach ($image in @($effectiveImages)) {
        $sourceInfo = Resolve-PreferredImageSourceInfo -Image $image
        $src = [string]$sourceInfo.preferred_src
        $alt = [string]$image.alt

        $ext = Get-ExtensionFromUrl -Url $src
        if ($ext -eq ".sml") { $ext = ".jpg" }
        $name = Get-SafeImageName -Index ([int]$image.index) -Alt $alt -Ext $ext
        $outPath = Join-Path $rawDir $name
        $expectedNames.Add($name) | Out-Null
        $hadExistingValid = Test-ValidFile -Path $outPath
        $row = [ordered]@{
            index = $image.index
            src = $src
            original_src = [string]$image.src
            preferred_src = [string]$(if ($image.PSObject.Properties.Name -contains 'preferred_src') { $image.preferred_src } else { "" })
            resolved_src = $src
            candidate_urls = $sourceInfo.candidate_urls
            alt = $alt
            width = $image.width
            height = $image.height
            saved = $false
            path = $outPath
            error = ""
        }

        try {
            if ($SkipExisting -and $hadExistingValid) {
                $row.saved = $true
                $downloaded++
            }
            else {
                $tempOutPath = "$outPath.part"
                if (Test-Path -LiteralPath $tempOutPath) {
                    Remove-Item -LiteralPath $tempOutPath -Force -ErrorAction SilentlyContinue
                }
                if ($src -like 'data:image/*') {
                    Save-DataUriImage -Uri $src -OutFile $tempOutPath
                }
                else {
                    Invoke-ImageDownload -Uri $src -OutFile $tempOutPath -Referer ([string]$status.article_url)
                }
                if (Test-ValidFile -Path $tempOutPath) {
                    Move-Item -LiteralPath $tempOutPath -Destination $outPath -Force
                }
                elseif (Test-Path -LiteralPath $tempOutPath) {
                    Remove-Item -LiteralPath $tempOutPath -Force -ErrorAction SilentlyContinue
                }

                if (Test-ValidFile -Path $outPath) {
                    $row.saved = $true
                    $downloaded++
                }
                else {
                    $row.error = "empty_file"
                    $failed++
                }
            }
        }
        catch {
            $downloadError = $_.Exception.Message
            if (Test-Path -LiteralPath "$outPath.part") {
                Remove-Item -LiteralPath "$outPath.part" -Force -ErrorAction SilentlyContinue
            }
            if (Test-ValidFile -Path $outPath) {
                $row.saved = $true
                $row.error = "reused_existing_after_download_failure: $downloadError"
                $downloaded++
            }
            else {
                $row.error = $downloadError
                $failed++
            }
        }

        $imageRows += [pscustomobject]$row
    }

    Get-ChildItem -LiteralPath $rawDir -Filter 'img_*' -File -ErrorAction SilentlyContinue |
        Where-Object { -not $expectedNames.Contains($_.Name) } |
        Remove-Item -Force -ErrorAction SilentlyContinue

    Save-Json -Path (Join-Path $rawDir "download_manifest.json") -Value $imageRows
    $downloadRows.Add([pscustomobject]@{
        journal = $status.journal
        title = $status.title
        year = $status.year
        paper_root = $paperRoot
        raw_dir = $rawDir
        downloaded = $downloaded
        failed = $failed
        source_image_count = @($effectiveImages).Count
    }) | Out-Null
    Write-Output ([pscustomobject]@{
        journal = $status.journal
        title = $status.title
        year = $status.year
        paper_root = $paperRoot
        raw_dir = $rawDir
        downloaded = $downloaded
        failed = $failed
        source_image_count = @($effectiveImages).Count
    })
}

$summaryPath = Join-Path $RawFigureRoot ("raw_download_summary_{0}.json" -f (Get-Date -Format "yyyyMMdd_HHmmss"))
Save-Json -Path $summaryPath -Value $downloadRows
$downloadRows | ConvertTo-Json -Depth 6
