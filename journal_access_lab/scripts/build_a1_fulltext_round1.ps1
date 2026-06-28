param(
    [string]$ManifestPath = "",
    [string]$LibraryRoot = "",
    [string]$OutputDir = ""
)


# Derive default paths from script location if not provided
param(
    [string]$ManifestPath = "",
    [string]$LibraryRoot = "",
    [string]$OutputDir = ""
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

function Read-RelaxedJson {
    param([string]$Path)
    $raw = Get-Content -LiteralPath $Path -Raw
    if ($raw.Length -gt 0 -and [int][char]$raw[0] -eq 0xFEFF) {
        $raw = $raw.Substring(1)
    }
    $raw = [regex]::Replace($raw, "[\x00-\x08\x0B\x0C\x0E-\x1F]", " ")
    return ($raw | ConvertFrom-Json)
}

function Clean-Text {
    param([string]$Text)
    if ($null -eq $Text) { return "" }
    $t = $Text
    $t = $t -replace "[\x00-\x1F]", " "
    $t = $t -replace "&nbsp;", " "
    $t = $t -replace "&amp;", "&"
    $t = $t -replace "&lt;", "<"
    $t = $t -replace "&gt;", ">"
    $t = $t -replace "&#39;", "'"
    $t = $t -replace "&quot;", '"'
    $t = $t -replace "\s+", " "
    return $t.Trim()
}

function Strip-HtmlToText {
    param([string]$Html)
    $t = $Html -replace "(?is)<script.*?</script>", " "
    $t = $t -replace "(?is)<style.*?</style>", " "
    $t = $t -replace "(?is)<noscript.*?</noscript>", " "
    $t = $t -replace "(?is)<[^>]+>", " "
    return (Clean-Text -Text $t)
}

function Sanitize-FilePart {
    param([string]$Text)
    return (($Text -replace '[\\/:*?"<>|]', '_') -replace '\s+', '_')
}

function Detect-Sections {
    param([string]$Text)
    $candidates = @(
        "Abstract",
        "Introduction",
        "Background",
        "Results",
        "Discussion",
        "Methods",
        "Materials and methods",
        "Conclusion",
        "Data availability",
        "Code availability",
        "References"
    )
    $found = New-Object System.Collections.Generic.List[string]
    foreach ($c in $candidates) {
        if ($Text.ToLower().Contains($c.ToLower())) {
            $found.Add($c) | Out-Null
        }
    }
    return @($found)
}

function Pick-Snippet {
    param([string]$Text, [int]$MaxLength = 3000)
    $lower = $Text.ToLower()
    $idx = $lower.IndexOf("abstract")
    if ($idx -lt 0) { $idx = 0 }
    $len = [Math]::Min($MaxLength, [Math]::Max(0, $Text.Length - $idx))
    if ($len -le 0) { return "" }
    return $Text.Substring($idx, $len)
}

New-Item -ItemType Directory -Path $OutputDir -Force | Out-Null

$items = Read-RelaxedJson -Path $ManifestPath
$index = New-Object System.Collections.Generic.List[object]

foreach ($item in $items) {
    $journalSafe = ($item.journal -replace '[\\/:*?"<>|]', '_')
    $paperRoot = Join-Path $LibraryRoot "$($item.year)\$journalSafe\$($item.slug)"
    $statusPath = Join-Path $paperRoot "acquisition_status.json"
    $metaPath = Join-Path $paperRoot "metadata.json"
    $htmlPath = Join-Path $paperRoot "page_snapshot.html"

    if (-not ((Test-Path -LiteralPath $statusPath) -and (Test-Path -LiteralPath $metaPath) -and (Test-Path -LiteralPath $htmlPath))) {
        continue
    }

    $status = Read-RelaxedJson -Path $statusPath
    $meta = Read-RelaxedJson -Path $metaPath
    $html = Get-Content -LiteralPath $htmlPath -Raw
    if ($html.Length -gt 0 -and [int][char]$html[0] -eq 0xFEFF) {
        $html = $html.Substring(1)
    }
    $text = Strip-HtmlToText -Html $html
    $sections = Detect-Sections -Text $text
    $snippet = Pick-Snippet -Text $text -MaxLength 3000

    $level = if ($status.pdf_saved -eq $true) {
        "全文级精拆（HTML+PDF）自动初版"
    } else {
        "全文级精拆（HTML）自动初版"
    }

    $fileName = "{0}_{1}_{2}.md" -f $item.year, (Sanitize-FilePart -Text $item.journal), $item.slug
    $outPath = Join-Path $OutputDir $fileName

    $content = @(
        "# 论文拆解：$(Clean-Text -Text $meta.title)",
        "",
        "## 拆解深度",
        "",
        "- 当前版本：$level",
        "- 状态说明：本轮已完成真实论文资产入库，并基于保存的页面内容生成拆解初版。",
        "",
        "## 基本信息",
        "",
        "- 标题：$(Clean-Text -Text $meta.title)",
        "- 年份：$($meta.year)",
        "- 期刊：$($meta.journal)",
        "- 原文链接：$($meta.article_url)",
        "- PDF：$(if ($status.pdf_saved -eq $true) { '已获取' } else { '未获取' })",
        "- HTML 页面：$(if ($status.html_saved -eq $true) { '已获取' } else { '未获取' })",
        "- 图片数量：$($status.image_count)",
        "- 资产目录：`$paperRoot`",
        "",
        "## 一句话总结",
        "",
        "- 这篇论文已完成真实资产入库，当前拆解重点应放在研究问题、数据对象、方法逻辑、关键图表和可回填条目。",
        "",
        "## 自动识别到的正文章节线索",
        "",
        "- $(if ($sections.Count -gt 0) { $sections -join ' / ' } else { '未自动识别到标准章节名，建议人工复核页面结构。' })",
        "",
        "## 获取状态",
        "",
        "- PDF 路径：$(if ($status.pdf_path) { $status.pdf_path } else { '无' })",
        "- HTML 路径：$(if ($status.html_path) { $status.html_path } else { '无' })",
        "- 图片清单：$(if ($status.image_manifest_path) { $status.image_manifest_path } else { '无' })",
        "- 获取错误：$(if ($status.errors.Count -gt 0) { $status.errors -join ' | ' } else { '无' })",
        "",
        "## 正文证据摘录（自动整理）",
        "",
        "```text",
        $snippet,
        "```",
        "",
        "## 后续人工精拆重点",
        "",
        "- 研究问题与叙事主线",
        "- 数据来源、空间尺度与时间范围",
        "- 方法设计、机制识别与稳健性",
        "- 图表如何服务主结论",
        "- 可回填到 `02_Story` / `03_Methods` / `04_Visualization` / `05_Writing` / `06_Standards` 的条目",
        ""
    )

    [System.IO.File]::WriteAllText($outPath, ($content -join "`n"), [System.Text.Encoding]::UTF8)

    $index.Add([pscustomobject]@{
        Year    = $item.year
        Journal = $item.journal
        Title   = (Clean-Text -Text $meta.title)
        Pdf     = [bool]$status.pdf_saved
        Html    = [bool]$status.html_saved
        Images  = [int]$status.image_count
        File    = $fileName
    }) | Out-Null
}

$sorted = $index | Sort-Object Year, Journal, Title
$header = @(
    "# A1 首轮全文资产拆解索引",
    "",
    "- 生成时间：2026-05-18",
    "- 总条目：$($sorted.Count)",
    "- HTML 已获取：$(($sorted | Where-Object Html).Count)",
    "- PDF 已获取：$(($sorted | Where-Object Pdf).Count)",
    "",
    "| 年份 | 期刊 | 标题 | PDF | HTML | 图片数 | 拆解文件 |",
    "|---|---|---|---|---|---:|---|"
)
$rows = foreach ($row in $sorted) {
    "| $($row.Year) | $($row.Journal) | $($row.Title -replace '\|','/') | $(if ($row.Pdf) { 'Y' } else { 'N' }) | $(if ($row.Html) { 'Y' } else { 'N' }) | $($row.Images) | ``$($row.File)`` |"
}
[System.IO.File]::WriteAllText((Join-Path $OutputDir "INDEX.md"), (($header + $rows) -join "`n"), [System.Text.Encoding]::UTF8)

[pscustomobject]@{
    generated = $sorted.Count
    output_dir = $OutputDir
} | ConvertTo-Json -Depth 4
ProjectRoot = Split-Path (Split-Path $PSScriptRoot -Parent) -Parent
param(
    [string]$ManifestPath = "",
    [string]$LibraryRoot = "",
    [string]$OutputDir = ""
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

function Read-RelaxedJson {
    param([string]$Path)
    $raw = Get-Content -LiteralPath $Path -Raw
    if ($raw.Length -gt 0 -and [int][char]$raw[0] -eq 0xFEFF) {
        $raw = $raw.Substring(1)
    }
    $raw = [regex]::Replace($raw, "[\x00-\x08\x0B\x0C\x0E-\x1F]", " ")
    return ($raw | ConvertFrom-Json)
}

function Clean-Text {
    param([string]$Text)
    if ($null -eq $Text) { return "" }
    $t = $Text
    $t = $t -replace "[\x00-\x1F]", " "
    $t = $t -replace "&nbsp;", " "
    $t = $t -replace "&amp;", "&"
    $t = $t -replace "&lt;", "<"
    $t = $t -replace "&gt;", ">"
    $t = $t -replace "&#39;", "'"
    $t = $t -replace "&quot;", '"'
    $t = $t -replace "\s+", " "
    return $t.Trim()
}

function Strip-HtmlToText {
    param([string]$Html)
    $t = $Html -replace "(?is)<script.*?</script>", " "
    $t = $t -replace "(?is)<style.*?</style>", " "
    $t = $t -replace "(?is)<noscript.*?</noscript>", " "
    $t = $t -replace "(?is)<[^>]+>", " "
    return (Clean-Text -Text $t)
}

function Sanitize-FilePart {
    param([string]$Text)
    return (($Text -replace '[\\/:*?"<>|]', '_') -replace '\s+', '_')
}

function Detect-Sections {
    param([string]$Text)
    $candidates = @(
        "Abstract",
        "Introduction",
        "Background",
        "Results",
        "Discussion",
        "Methods",
        "Materials and methods",
        "Conclusion",
        "Data availability",
        "Code availability",
        "References"
    )
    $found = New-Object System.Collections.Generic.List[string]
    foreach ($c in $candidates) {
        if ($Text.ToLower().Contains($c.ToLower())) {
            $found.Add($c) | Out-Null
        }
    }
    return @($found)
}

function Pick-Snippet {
    param([string]$Text, [int]$MaxLength = 3000)
    $lower = $Text.ToLower()
    $idx = $lower.IndexOf("abstract")
    if ($idx -lt 0) { $idx = 0 }
    $len = [Math]::Min($MaxLength, [Math]::Max(0, $Text.Length - $idx))
    if ($len -le 0) { return "" }
    return $Text.Substring($idx, $len)
}

New-Item -ItemType Directory -Path $OutputDir -Force | Out-Null

$items = Read-RelaxedJson -Path $ManifestPath
$index = New-Object System.Collections.Generic.List[object]

foreach ($item in $items) {
    $journalSafe = ($item.journal -replace '[\\/:*?"<>|]', '_')
    $paperRoot = Join-Path $LibraryRoot "$($item.year)\$journalSafe\$($item.slug)"
    $statusPath = Join-Path $paperRoot "acquisition_status.json"
    $metaPath = Join-Path $paperRoot "metadata.json"
    $htmlPath = Join-Path $paperRoot "page_snapshot.html"

    if (-not ((Test-Path -LiteralPath $statusPath) -and (Test-Path -LiteralPath $metaPath) -and (Test-Path -LiteralPath $htmlPath))) {
        continue
    }

    $status = Read-RelaxedJson -Path $statusPath
    $meta = Read-RelaxedJson -Path $metaPath
    $html = Get-Content -LiteralPath $htmlPath -Raw
    if ($html.Length -gt 0 -and [int][char]$html[0] -eq 0xFEFF) {
        $html = $html.Substring(1)
    }
    $text = Strip-HtmlToText -Html $html
    $sections = Detect-Sections -Text $text
    $snippet = Pick-Snippet -Text $text -MaxLength 3000

    $level = if ($status.pdf_saved -eq $true) {
        "全文级精拆（HTML+PDF）自动初版"
    } else {
        "全文级精拆（HTML）自动初版"
    }

    $fileName = "{0}_{1}_{2}.md" -f $item.year, (Sanitize-FilePart -Text $item.journal), $item.slug
    $outPath = Join-Path $OutputDir $fileName

    $content = @(
        "# 论文拆解：$(Clean-Text -Text $meta.title)",
        "",
        "## 拆解深度",
        "",
        "- 当前版本：$level",
        "- 状态说明：本轮已完成真实论文资产入库，并基于保存的页面内容生成拆解初版。",
        "",
        "## 基本信息",
        "",
        "- 标题：$(Clean-Text -Text $meta.title)",
        "- 年份：$($meta.year)",
        "- 期刊：$($meta.journal)",
        "- 原文链接：$($meta.article_url)",
        "- PDF：$(if ($status.pdf_saved -eq $true) { '已获取' } else { '未获取' })",
        "- HTML 页面：$(if ($status.html_saved -eq $true) { '已获取' } else { '未获取' })",
        "- 图片数量：$($status.image_count)",
        "- 资产目录：`$paperRoot`",
        "",
        "## 一句话总结",
        "",
        "- 这篇论文已完成真实资产入库，当前拆解重点应放在研究问题、数据对象、方法逻辑、关键图表和可回填条目。",
        "",
        "## 自动识别到的正文章节线索",
        "",
        "- $(if ($sections.Count -gt 0) { $sections -join ' / ' } else { '未自动识别到标准章节名，建议人工复核页面结构。' })",
        "",
        "## 获取状态",
        "",
        "- PDF 路径：$(if ($status.pdf_path) { $status.pdf_path } else { '无' })",
        "- HTML 路径：$(if ($status.html_path) { $status.html_path } else { '无' })",
        "- 图片清单：$(if ($status.image_manifest_path) { $status.image_manifest_path } else { '无' })",
        "- 获取错误：$(if ($status.errors.Count -gt 0) { $status.errors -join ' | ' } else { '无' })",
        "",
        "## 正文证据摘录（自动整理）",
        "",
        "```text",
        $snippet,
        "```",
        "",
        "## 后续人工精拆重点",
        "",
        "- 研究问题与叙事主线",
        "- 数据来源、空间尺度与时间范围",
        "- 方法设计、机制识别与稳健性",
        "- 图表如何服务主结论",
        "- 可回填到 `02_Story` / `03_Methods` / `04_Visualization` / `05_Writing` / `06_Standards` 的条目",
        ""
    )

    [System.IO.File]::WriteAllText($outPath, ($content -join "`n"), [System.Text.Encoding]::UTF8)

    $index.Add([pscustomobject]@{
        Year    = $item.year
        Journal = $item.journal
        Title   = (Clean-Text -Text $meta.title)
        Pdf     = [bool]$status.pdf_saved
        Html    = [bool]$status.html_saved
        Images  = [int]$status.image_count
        File    = $fileName
    }) | Out-Null
}

$sorted = $index | Sort-Object Year, Journal, Title
$header = @(
    "# A1 首轮全文资产拆解索引",
    "",
    "- 生成时间：2026-05-18",
    "- 总条目：$($sorted.Count)",
    "- HTML 已获取：$(($sorted | Where-Object Html).Count)",
    "- PDF 已获取：$(($sorted | Where-Object Pdf).Count)",
    "",
    "| 年份 | 期刊 | 标题 | PDF | HTML | 图片数 | 拆解文件 |",
    "|---|---|---|---|---|---:|---|"
)
$rows = foreach ($row in $sorted) {
    "| $($row.Year) | $($row.Journal) | $($row.Title -replace '\|','/') | $(if ($row.Pdf) { 'Y' } else { 'N' }) | $(if ($row.Html) { 'Y' } else { 'N' }) | $($row.Images) | ``$($row.File)`` |"
}
[System.IO.File]::WriteAllText((Join-Path $OutputDir "INDEX.md"), (($header + $rows) -join "`n"), [System.Text.Encoding]::UTF8)

[pscustomobject]@{
    generated = $sorted.Count
    output_dir = $OutputDir
} | ConvertTo-Json -Depth 4
LabRoot     = Split-Path $PSScriptRoot -Parent
if (-not $ManifestPath) { $ManifestPath = Join-Path param(
    [string]$ManifestPath = "",
    [string]$LibraryRoot = "",
    [string]$OutputDir = ""
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

function Read-RelaxedJson {
    param([string]$Path)
    $raw = Get-Content -LiteralPath $Path -Raw
    if ($raw.Length -gt 0 -and [int][char]$raw[0] -eq 0xFEFF) {
        $raw = $raw.Substring(1)
    }
    $raw = [regex]::Replace($raw, "[\x00-\x08\x0B\x0C\x0E-\x1F]", " ")
    return ($raw | ConvertFrom-Json)
}

function Clean-Text {
    param([string]$Text)
    if ($null -eq $Text) { return "" }
    $t = $Text
    $t = $t -replace "[\x00-\x1F]", " "
    $t = $t -replace "&nbsp;", " "
    $t = $t -replace "&amp;", "&"
    $t = $t -replace "&lt;", "<"
    $t = $t -replace "&gt;", ">"
    $t = $t -replace "&#39;", "'"
    $t = $t -replace "&quot;", '"'
    $t = $t -replace "\s+", " "
    return $t.Trim()
}

function Strip-HtmlToText {
    param([string]$Html)
    $t = $Html -replace "(?is)<script.*?</script>", " "
    $t = $t -replace "(?is)<style.*?</style>", " "
    $t = $t -replace "(?is)<noscript.*?</noscript>", " "
    $t = $t -replace "(?is)<[^>]+>", " "
    return (Clean-Text -Text $t)
}

function Sanitize-FilePart {
    param([string]$Text)
    return (($Text -replace '[\\/:*?"<>|]', '_') -replace '\s+', '_')
}

function Detect-Sections {
    param([string]$Text)
    $candidates = @(
        "Abstract",
        "Introduction",
        "Background",
        "Results",
        "Discussion",
        "Methods",
        "Materials and methods",
        "Conclusion",
        "Data availability",
        "Code availability",
        "References"
    )
    $found = New-Object System.Collections.Generic.List[string]
    foreach ($c in $candidates) {
        if ($Text.ToLower().Contains($c.ToLower())) {
            $found.Add($c) | Out-Null
        }
    }
    return @($found)
}

function Pick-Snippet {
    param([string]$Text, [int]$MaxLength = 3000)
    $lower = $Text.ToLower()
    $idx = $lower.IndexOf("abstract")
    if ($idx -lt 0) { $idx = 0 }
    $len = [Math]::Min($MaxLength, [Math]::Max(0, $Text.Length - $idx))
    if ($len -le 0) { return "" }
    return $Text.Substring($idx, $len)
}

New-Item -ItemType Directory -Path $OutputDir -Force | Out-Null

$items = Read-RelaxedJson -Path $ManifestPath
$index = New-Object System.Collections.Generic.List[object]

foreach ($item in $items) {
    $journalSafe = ($item.journal -replace '[\\/:*?"<>|]', '_')
    $paperRoot = Join-Path $LibraryRoot "$($item.year)\$journalSafe\$($item.slug)"
    $statusPath = Join-Path $paperRoot "acquisition_status.json"
    $metaPath = Join-Path $paperRoot "metadata.json"
    $htmlPath = Join-Path $paperRoot "page_snapshot.html"

    if (-not ((Test-Path -LiteralPath $statusPath) -and (Test-Path -LiteralPath $metaPath) -and (Test-Path -LiteralPath $htmlPath))) {
        continue
    }

    $status = Read-RelaxedJson -Path $statusPath
    $meta = Read-RelaxedJson -Path $metaPath
    $html = Get-Content -LiteralPath $htmlPath -Raw
    if ($html.Length -gt 0 -and [int][char]$html[0] -eq 0xFEFF) {
        $html = $html.Substring(1)
    }
    $text = Strip-HtmlToText -Html $html
    $sections = Detect-Sections -Text $text
    $snippet = Pick-Snippet -Text $text -MaxLength 3000

    $level = if ($status.pdf_saved -eq $true) {
        "全文级精拆（HTML+PDF）自动初版"
    } else {
        "全文级精拆（HTML）自动初版"
    }

    $fileName = "{0}_{1}_{2}.md" -f $item.year, (Sanitize-FilePart -Text $item.journal), $item.slug
    $outPath = Join-Path $OutputDir $fileName

    $content = @(
        "# 论文拆解：$(Clean-Text -Text $meta.title)",
        "",
        "## 拆解深度",
        "",
        "- 当前版本：$level",
        "- 状态说明：本轮已完成真实论文资产入库，并基于保存的页面内容生成拆解初版。",
        "",
        "## 基本信息",
        "",
        "- 标题：$(Clean-Text -Text $meta.title)",
        "- 年份：$($meta.year)",
        "- 期刊：$($meta.journal)",
        "- 原文链接：$($meta.article_url)",
        "- PDF：$(if ($status.pdf_saved -eq $true) { '已获取' } else { '未获取' })",
        "- HTML 页面：$(if ($status.html_saved -eq $true) { '已获取' } else { '未获取' })",
        "- 图片数量：$($status.image_count)",
        "- 资产目录：`$paperRoot`",
        "",
        "## 一句话总结",
        "",
        "- 这篇论文已完成真实资产入库，当前拆解重点应放在研究问题、数据对象、方法逻辑、关键图表和可回填条目。",
        "",
        "## 自动识别到的正文章节线索",
        "",
        "- $(if ($sections.Count -gt 0) { $sections -join ' / ' } else { '未自动识别到标准章节名，建议人工复核页面结构。' })",
        "",
        "## 获取状态",
        "",
        "- PDF 路径：$(if ($status.pdf_path) { $status.pdf_path } else { '无' })",
        "- HTML 路径：$(if ($status.html_path) { $status.html_path } else { '无' })",
        "- 图片清单：$(if ($status.image_manifest_path) { $status.image_manifest_path } else { '无' })",
        "- 获取错误：$(if ($status.errors.Count -gt 0) { $status.errors -join ' | ' } else { '无' })",
        "",
        "## 正文证据摘录（自动整理）",
        "",
        "```text",
        $snippet,
        "```",
        "",
        "## 后续人工精拆重点",
        "",
        "- 研究问题与叙事主线",
        "- 数据来源、空间尺度与时间范围",
        "- 方法设计、机制识别与稳健性",
        "- 图表如何服务主结论",
        "- 可回填到 `02_Story` / `03_Methods` / `04_Visualization` / `05_Writing` / `06_Standards` 的条目",
        ""
    )

    [System.IO.File]::WriteAllText($outPath, ($content -join "`n"), [System.Text.Encoding]::UTF8)

    $index.Add([pscustomobject]@{
        Year    = $item.year
        Journal = $item.journal
        Title   = (Clean-Text -Text $meta.title)
        Pdf     = [bool]$status.pdf_saved
        Html    = [bool]$status.html_saved
        Images  = [int]$status.image_count
        File    = $fileName
    }) | Out-Null
}

$sorted = $index | Sort-Object Year, Journal, Title
$header = @(
    "# A1 首轮全文资产拆解索引",
    "",
    "- 生成时间：2026-05-18",
    "- 总条目：$($sorted.Count)",
    "- HTML 已获取：$(($sorted | Where-Object Html).Count)",
    "- PDF 已获取：$(($sorted | Where-Object Pdf).Count)",
    "",
    "| 年份 | 期刊 | 标题 | PDF | HTML | 图片数 | 拆解文件 |",
    "|---|---|---|---|---|---:|---|"
)
$rows = foreach ($row in $sorted) {
    "| $($row.Year) | $($row.Journal) | $($row.Title -replace '\|','/') | $(if ($row.Pdf) { 'Y' } else { 'N' }) | $(if ($row.Html) { 'Y' } else { 'N' }) | $($row.Images) | ``$($row.File)`` |"
}
[System.IO.File]::WriteAllText((Join-Path $OutputDir "INDEX.md"), (($header + $rows) -join "`n"), [System.Text.Encoding]::UTF8)

[pscustomobject]@{
    generated = $sorted.Count
    output_dir = $OutputDir
} | ConvertTo-Json -Depth 4
LabRoot "manifests\a1_acquisition_manifest_2018_2026.json" }
if (-not $OutputDir)    { $OutputDir    = Join-Path param(
    [string]$ManifestPath = "",
    [string]$LibraryRoot = "",
    [string]$OutputDir = ""
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

function Read-RelaxedJson {
    param([string]$Path)
    $raw = Get-Content -LiteralPath $Path -Raw
    if ($raw.Length -gt 0 -and [int][char]$raw[0] -eq 0xFEFF) {
        $raw = $raw.Substring(1)
    }
    $raw = [regex]::Replace($raw, "[\x00-\x08\x0B\x0C\x0E-\x1F]", " ")
    return ($raw | ConvertFrom-Json)
}

function Clean-Text {
    param([string]$Text)
    if ($null -eq $Text) { return "" }
    $t = $Text
    $t = $t -replace "[\x00-\x1F]", " "
    $t = $t -replace "&nbsp;", " "
    $t = $t -replace "&amp;", "&"
    $t = $t -replace "&lt;", "<"
    $t = $t -replace "&gt;", ">"
    $t = $t -replace "&#39;", "'"
    $t = $t -replace "&quot;", '"'
    $t = $t -replace "\s+", " "
    return $t.Trim()
}

function Strip-HtmlToText {
    param([string]$Html)
    $t = $Html -replace "(?is)<script.*?</script>", " "
    $t = $t -replace "(?is)<style.*?</style>", " "
    $t = $t -replace "(?is)<noscript.*?</noscript>", " "
    $t = $t -replace "(?is)<[^>]+>", " "
    return (Clean-Text -Text $t)
}

function Sanitize-FilePart {
    param([string]$Text)
    return (($Text -replace '[\\/:*?"<>|]', '_') -replace '\s+', '_')
}

function Detect-Sections {
    param([string]$Text)
    $candidates = @(
        "Abstract",
        "Introduction",
        "Background",
        "Results",
        "Discussion",
        "Methods",
        "Materials and methods",
        "Conclusion",
        "Data availability",
        "Code availability",
        "References"
    )
    $found = New-Object System.Collections.Generic.List[string]
    foreach ($c in $candidates) {
        if ($Text.ToLower().Contains($c.ToLower())) {
            $found.Add($c) | Out-Null
        }
    }
    return @($found)
}

function Pick-Snippet {
    param([string]$Text, [int]$MaxLength = 3000)
    $lower = $Text.ToLower()
    $idx = $lower.IndexOf("abstract")
    if ($idx -lt 0) { $idx = 0 }
    $len = [Math]::Min($MaxLength, [Math]::Max(0, $Text.Length - $idx))
    if ($len -le 0) { return "" }
    return $Text.Substring($idx, $len)
}

New-Item -ItemType Directory -Path $OutputDir -Force | Out-Null

$items = Read-RelaxedJson -Path $ManifestPath
$index = New-Object System.Collections.Generic.List[object]

foreach ($item in $items) {
    $journalSafe = ($item.journal -replace '[\\/:*?"<>|]', '_')
    $paperRoot = Join-Path $LibraryRoot "$($item.year)\$journalSafe\$($item.slug)"
    $statusPath = Join-Path $paperRoot "acquisition_status.json"
    $metaPath = Join-Path $paperRoot "metadata.json"
    $htmlPath = Join-Path $paperRoot "page_snapshot.html"

    if (-not ((Test-Path -LiteralPath $statusPath) -and (Test-Path -LiteralPath $metaPath) -and (Test-Path -LiteralPath $htmlPath))) {
        continue
    }

    $status = Read-RelaxedJson -Path $statusPath
    $meta = Read-RelaxedJson -Path $metaPath
    $html = Get-Content -LiteralPath $htmlPath -Raw
    if ($html.Length -gt 0 -and [int][char]$html[0] -eq 0xFEFF) {
        $html = $html.Substring(1)
    }
    $text = Strip-HtmlToText -Html $html
    $sections = Detect-Sections -Text $text
    $snippet = Pick-Snippet -Text $text -MaxLength 3000

    $level = if ($status.pdf_saved -eq $true) {
        "全文级精拆（HTML+PDF）自动初版"
    } else {
        "全文级精拆（HTML）自动初版"
    }

    $fileName = "{0}_{1}_{2}.md" -f $item.year, (Sanitize-FilePart -Text $item.journal), $item.slug
    $outPath = Join-Path $OutputDir $fileName

    $content = @(
        "# 论文拆解：$(Clean-Text -Text $meta.title)",
        "",
        "## 拆解深度",
        "",
        "- 当前版本：$level",
        "- 状态说明：本轮已完成真实论文资产入库，并基于保存的页面内容生成拆解初版。",
        "",
        "## 基本信息",
        "",
        "- 标题：$(Clean-Text -Text $meta.title)",
        "- 年份：$($meta.year)",
        "- 期刊：$($meta.journal)",
        "- 原文链接：$($meta.article_url)",
        "- PDF：$(if ($status.pdf_saved -eq $true) { '已获取' } else { '未获取' })",
        "- HTML 页面：$(if ($status.html_saved -eq $true) { '已获取' } else { '未获取' })",
        "- 图片数量：$($status.image_count)",
        "- 资产目录：`$paperRoot`",
        "",
        "## 一句话总结",
        "",
        "- 这篇论文已完成真实资产入库，当前拆解重点应放在研究问题、数据对象、方法逻辑、关键图表和可回填条目。",
        "",
        "## 自动识别到的正文章节线索",
        "",
        "- $(if ($sections.Count -gt 0) { $sections -join ' / ' } else { '未自动识别到标准章节名，建议人工复核页面结构。' })",
        "",
        "## 获取状态",
        "",
        "- PDF 路径：$(if ($status.pdf_path) { $status.pdf_path } else { '无' })",
        "- HTML 路径：$(if ($status.html_path) { $status.html_path } else { '无' })",
        "- 图片清单：$(if ($status.image_manifest_path) { $status.image_manifest_path } else { '无' })",
        "- 获取错误：$(if ($status.errors.Count -gt 0) { $status.errors -join ' | ' } else { '无' })",
        "",
        "## 正文证据摘录（自动整理）",
        "",
        "```text",
        $snippet,
        "```",
        "",
        "## 后续人工精拆重点",
        "",
        "- 研究问题与叙事主线",
        "- 数据来源、空间尺度与时间范围",
        "- 方法设计、机制识别与稳健性",
        "- 图表如何服务主结论",
        "- 可回填到 `02_Story` / `03_Methods` / `04_Visualization` / `05_Writing` / `06_Standards` 的条目",
        ""
    )

    [System.IO.File]::WriteAllText($outPath, ($content -join "`n"), [System.Text.Encoding]::UTF8)

    $index.Add([pscustomobject]@{
        Year    = $item.year
        Journal = $item.journal
        Title   = (Clean-Text -Text $meta.title)
        Pdf     = [bool]$status.pdf_saved
        Html    = [bool]$status.html_saved
        Images  = [int]$status.image_count
        File    = $fileName
    }) | Out-Null
}

$sorted = $index | Sort-Object Year, Journal, Title
$header = @(
    "# A1 首轮全文资产拆解索引",
    "",
    "- 生成时间：2026-05-18",
    "- 总条目：$($sorted.Count)",
    "- HTML 已获取：$(($sorted | Where-Object Html).Count)",
    "- PDF 已获取：$(($sorted | Where-Object Pdf).Count)",
    "",
    "| 年份 | 期刊 | 标题 | PDF | HTML | 图片数 | 拆解文件 |",
    "|---|---|---|---|---|---:|---|"
)
$rows = foreach ($row in $sorted) {
    "| $($row.Year) | $($row.Journal) | $($row.Title -replace '\|','/') | $(if ($row.Pdf) { 'Y' } else { 'N' }) | $(if ($row.Html) { 'Y' } else { 'N' }) | $($row.Images) | ``$($row.File)`` |"
}
[System.IO.File]::WriteAllText((Join-Path $OutputDir "INDEX.md"), (($header + $rows) -join "`n"), [System.Text.Encoding]::UTF8)

[pscustomobject]@{
    generated = $sorted.Count
    output_dir = $OutputDir
} | ConvertTo-Json -Depth 4
ProjectRoot "AI-Auto-Paper-Framework\08_Case_Deconstruction\A1_fulltext_round1" }
if (-not $LibraryRoot) {
    $localCfg = Join-Path param(
    [string]$ManifestPath = "",
    [string]$LibraryRoot = "",
    [string]$OutputDir = ""
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

function Read-RelaxedJson {
    param([string]$Path)
    $raw = Get-Content -LiteralPath $Path -Raw
    if ($raw.Length -gt 0 -and [int][char]$raw[0] -eq 0xFEFF) {
        $raw = $raw.Substring(1)
    }
    $raw = [regex]::Replace($raw, "[\x00-\x08\x0B\x0C\x0E-\x1F]", " ")
    return ($raw | ConvertFrom-Json)
}

function Clean-Text {
    param([string]$Text)
    if ($null -eq $Text) { return "" }
    $t = $Text
    $t = $t -replace "[\x00-\x1F]", " "
    $t = $t -replace "&nbsp;", " "
    $t = $t -replace "&amp;", "&"
    $t = $t -replace "&lt;", "<"
    $t = $t -replace "&gt;", ">"
    $t = $t -replace "&#39;", "'"
    $t = $t -replace "&quot;", '"'
    $t = $t -replace "\s+", " "
    return $t.Trim()
}

function Strip-HtmlToText {
    param([string]$Html)
    $t = $Html -replace "(?is)<script.*?</script>", " "
    $t = $t -replace "(?is)<style.*?</style>", " "
    $t = $t -replace "(?is)<noscript.*?</noscript>", " "
    $t = $t -replace "(?is)<[^>]+>", " "
    return (Clean-Text -Text $t)
}

function Sanitize-FilePart {
    param([string]$Text)
    return (($Text -replace '[\\/:*?"<>|]', '_') -replace '\s+', '_')
}

function Detect-Sections {
    param([string]$Text)
    $candidates = @(
        "Abstract",
        "Introduction",
        "Background",
        "Results",
        "Discussion",
        "Methods",
        "Materials and methods",
        "Conclusion",
        "Data availability",
        "Code availability",
        "References"
    )
    $found = New-Object System.Collections.Generic.List[string]
    foreach ($c in $candidates) {
        if ($Text.ToLower().Contains($c.ToLower())) {
            $found.Add($c) | Out-Null
        }
    }
    return @($found)
}

function Pick-Snippet {
    param([string]$Text, [int]$MaxLength = 3000)
    $lower = $Text.ToLower()
    $idx = $lower.IndexOf("abstract")
    if ($idx -lt 0) { $idx = 0 }
    $len = [Math]::Min($MaxLength, [Math]::Max(0, $Text.Length - $idx))
    if ($len -le 0) { return "" }
    return $Text.Substring($idx, $len)
}

New-Item -ItemType Directory -Path $OutputDir -Force | Out-Null

$items = Read-RelaxedJson -Path $ManifestPath
$index = New-Object System.Collections.Generic.List[object]

foreach ($item in $items) {
    $journalSafe = ($item.journal -replace '[\\/:*?"<>|]', '_')
    $paperRoot = Join-Path $LibraryRoot "$($item.year)\$journalSafe\$($item.slug)"
    $statusPath = Join-Path $paperRoot "acquisition_status.json"
    $metaPath = Join-Path $paperRoot "metadata.json"
    $htmlPath = Join-Path $paperRoot "page_snapshot.html"

    if (-not ((Test-Path -LiteralPath $statusPath) -and (Test-Path -LiteralPath $metaPath) -and (Test-Path -LiteralPath $htmlPath))) {
        continue
    }

    $status = Read-RelaxedJson -Path $statusPath
    $meta = Read-RelaxedJson -Path $metaPath
    $html = Get-Content -LiteralPath $htmlPath -Raw
    if ($html.Length -gt 0 -and [int][char]$html[0] -eq 0xFEFF) {
        $html = $html.Substring(1)
    }
    $text = Strip-HtmlToText -Html $html
    $sections = Detect-Sections -Text $text
    $snippet = Pick-Snippet -Text $text -MaxLength 3000

    $level = if ($status.pdf_saved -eq $true) {
        "全文级精拆（HTML+PDF）自动初版"
    } else {
        "全文级精拆（HTML）自动初版"
    }

    $fileName = "{0}_{1}_{2}.md" -f $item.year, (Sanitize-FilePart -Text $item.journal), $item.slug
    $outPath = Join-Path $OutputDir $fileName

    $content = @(
        "# 论文拆解：$(Clean-Text -Text $meta.title)",
        "",
        "## 拆解深度",
        "",
        "- 当前版本：$level",
        "- 状态说明：本轮已完成真实论文资产入库，并基于保存的页面内容生成拆解初版。",
        "",
        "## 基本信息",
        "",
        "- 标题：$(Clean-Text -Text $meta.title)",
        "- 年份：$($meta.year)",
        "- 期刊：$($meta.journal)",
        "- 原文链接：$($meta.article_url)",
        "- PDF：$(if ($status.pdf_saved -eq $true) { '已获取' } else { '未获取' })",
        "- HTML 页面：$(if ($status.html_saved -eq $true) { '已获取' } else { '未获取' })",
        "- 图片数量：$($status.image_count)",
        "- 资产目录：`$paperRoot`",
        "",
        "## 一句话总结",
        "",
        "- 这篇论文已完成真实资产入库，当前拆解重点应放在研究问题、数据对象、方法逻辑、关键图表和可回填条目。",
        "",
        "## 自动识别到的正文章节线索",
        "",
        "- $(if ($sections.Count -gt 0) { $sections -join ' / ' } else { '未自动识别到标准章节名，建议人工复核页面结构。' })",
        "",
        "## 获取状态",
        "",
        "- PDF 路径：$(if ($status.pdf_path) { $status.pdf_path } else { '无' })",
        "- HTML 路径：$(if ($status.html_path) { $status.html_path } else { '无' })",
        "- 图片清单：$(if ($status.image_manifest_path) { $status.image_manifest_path } else { '无' })",
        "- 获取错误：$(if ($status.errors.Count -gt 0) { $status.errors -join ' | ' } else { '无' })",
        "",
        "## 正文证据摘录（自动整理）",
        "",
        "```text",
        $snippet,
        "```",
        "",
        "## 后续人工精拆重点",
        "",
        "- 研究问题与叙事主线",
        "- 数据来源、空间尺度与时间范围",
        "- 方法设计、机制识别与稳健性",
        "- 图表如何服务主结论",
        "- 可回填到 `02_Story` / `03_Methods` / `04_Visualization` / `05_Writing` / `06_Standards` 的条目",
        ""
    )

    [System.IO.File]::WriteAllText($outPath, ($content -join "`n"), [System.Text.Encoding]::UTF8)

    $index.Add([pscustomobject]@{
        Year    = $item.year
        Journal = $item.journal
        Title   = (Clean-Text -Text $meta.title)
        Pdf     = [bool]$status.pdf_saved
        Html    = [bool]$status.html_saved
        Images  = [int]$status.image_count
        File    = $fileName
    }) | Out-Null
}

$sorted = $index | Sort-Object Year, Journal, Title
$header = @(
    "# A1 首轮全文资产拆解索引",
    "",
    "- 生成时间：2026-05-18",
    "- 总条目：$($sorted.Count)",
    "- HTML 已获取：$(($sorted | Where-Object Html).Count)",
    "- PDF 已获取：$(($sorted | Where-Object Pdf).Count)",
    "",
    "| 年份 | 期刊 | 标题 | PDF | HTML | 图片数 | 拆解文件 |",
    "|---|---|---|---|---|---:|---|"
)
$rows = foreach ($row in $sorted) {
    "| $($row.Year) | $($row.Journal) | $($row.Title -replace '\|','/') | $(if ($row.Pdf) { 'Y' } else { 'N' }) | $(if ($row.Html) { 'Y' } else { 'N' }) | $($row.Images) | ``$($row.File)`` |"
}
[System.IO.File]::WriteAllText((Join-Path $OutputDir "INDEX.md"), (($header + $rows) -join "`n"), [System.Text.Encoding]::UTF8)

[pscustomobject]@{
    generated = $sorted.Count
    output_dir = $OutputDir
} | ConvertTo-Json -Depth 4
LabRoot "config.local.json"
    if (Test-Path $localCfg) {
        $LibraryRoot = (Get-Content $localCfg -Raw | ConvertFrom-Json).paperLibraryPath
    }
    if (-not $LibraryRoot -and $env:PAPER_LIBRARY_PATH) { $LibraryRoot = $env:PAPER_LIBRARY_PATH }
    if (-not $LibraryRoot) { throw "LibraryRoot not set. Pass -LibraryRoot or configure config.local.json / PAPER_LIBRARY_PATH." }
}

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

function Read-RelaxedJson {
    param([string]$Path)
    $raw = Get-Content -LiteralPath $Path -Raw
    if ($raw.Length -gt 0 -and [int][char]$raw[0] -eq 0xFEFF) {
        $raw = $raw.Substring(1)
    }
    $raw = [regex]::Replace($raw, "[\x00-\x08\x0B\x0C\x0E-\x1F]", " ")
    return ($raw | ConvertFrom-Json)
}

function Clean-Text {
    param([string]$Text)
    if ($null -eq $Text) { return "" }
    $t = $Text
    $t = $t -replace "[\x00-\x1F]", " "
    $t = $t -replace "&nbsp;", " "
    $t = $t -replace "&amp;", "&"
    $t = $t -replace "&lt;", "<"
    $t = $t -replace "&gt;", ">"
    $t = $t -replace "&#39;", "'"
    $t = $t -replace "&quot;", '"'
    $t = $t -replace "\s+", " "
    return $t.Trim()
}

function Strip-HtmlToText {
    param([string]$Html)
    $t = $Html -replace "(?is)<script.*?</script>", " "
    $t = $t -replace "(?is)<style.*?</style>", " "
    $t = $t -replace "(?is)<noscript.*?</noscript>", " "
    $t = $t -replace "(?is)<[^>]+>", " "
    return (Clean-Text -Text $t)
}

function Sanitize-FilePart {
    param([string]$Text)
    return (($Text -replace '[\\/:*?"<>|]', '_') -replace '\s+', '_')
}

function Detect-Sections {
    param([string]$Text)
    $candidates = @(
        "Abstract",
        "Introduction",
        "Background",
        "Results",
        "Discussion",
        "Methods",
        "Materials and methods",
        "Conclusion",
        "Data availability",
        "Code availability",
        "References"
    )
    $found = New-Object System.Collections.Generic.List[string]
    foreach ($c in $candidates) {
        if ($Text.ToLower().Contains($c.ToLower())) {
            $found.Add($c) | Out-Null
        }
    }
    return @($found)
}

function Pick-Snippet {
    param([string]$Text, [int]$MaxLength = 3000)
    $lower = $Text.ToLower()
    $idx = $lower.IndexOf("abstract")
    if ($idx -lt 0) { $idx = 0 }
    $len = [Math]::Min($MaxLength, [Math]::Max(0, $Text.Length - $idx))
    if ($len -le 0) { return "" }
    return $Text.Substring($idx, $len)
}

New-Item -ItemType Directory -Path $OutputDir -Force | Out-Null

$items = Read-RelaxedJson -Path $ManifestPath
$index = New-Object System.Collections.Generic.List[object]

foreach ($item in $items) {
    $journalSafe = ($item.journal -replace '[\\/:*?"<>|]', '_')
    $paperRoot = Join-Path $LibraryRoot "$($item.year)\$journalSafe\$($item.slug)"
    $statusPath = Join-Path $paperRoot "acquisition_status.json"
    $metaPath = Join-Path $paperRoot "metadata.json"
    $htmlPath = Join-Path $paperRoot "page_snapshot.html"

    if (-not ((Test-Path -LiteralPath $statusPath) -and (Test-Path -LiteralPath $metaPath) -and (Test-Path -LiteralPath $htmlPath))) {
        continue
    }

    $status = Read-RelaxedJson -Path $statusPath
    $meta = Read-RelaxedJson -Path $metaPath
    $html = Get-Content -LiteralPath $htmlPath -Raw
    if ($html.Length -gt 0 -and [int][char]$html[0] -eq 0xFEFF) {
        $html = $html.Substring(1)
    }
    $text = Strip-HtmlToText -Html $html
    $sections = Detect-Sections -Text $text
    $snippet = Pick-Snippet -Text $text -MaxLength 3000

    $level = if ($status.pdf_saved -eq $true) {
        "全文级精拆（HTML+PDF）自动初版"
    } else {
        "全文级精拆（HTML）自动初版"
    }

    $fileName = "{0}_{1}_{2}.md" -f $item.year, (Sanitize-FilePart -Text $item.journal), $item.slug
    $outPath = Join-Path $OutputDir $fileName

    $content = @(
        "# 论文拆解：$(Clean-Text -Text $meta.title)",
        "",
        "## 拆解深度",
        "",
        "- 当前版本：$level",
        "- 状态说明：本轮已完成真实论文资产入库，并基于保存的页面内容生成拆解初版。",
        "",
        "## 基本信息",
        "",
        "- 标题：$(Clean-Text -Text $meta.title)",
        "- 年份：$($meta.year)",
        "- 期刊：$($meta.journal)",
        "- 原文链接：$($meta.article_url)",
        "- PDF：$(if ($status.pdf_saved -eq $true) { '已获取' } else { '未获取' })",
        "- HTML 页面：$(if ($status.html_saved -eq $true) { '已获取' } else { '未获取' })",
        "- 图片数量：$($status.image_count)",
        "- 资产目录：`$paperRoot`",
        "",
        "## 一句话总结",
        "",
        "- 这篇论文已完成真实资产入库，当前拆解重点应放在研究问题、数据对象、方法逻辑、关键图表和可回填条目。",
        "",
        "## 自动识别到的正文章节线索",
        "",
        "- $(if ($sections.Count -gt 0) { $sections -join ' / ' } else { '未自动识别到标准章节名，建议人工复核页面结构。' })",
        "",
        "## 获取状态",
        "",
        "- PDF 路径：$(if ($status.pdf_path) { $status.pdf_path } else { '无' })",
        "- HTML 路径：$(if ($status.html_path) { $status.html_path } else { '无' })",
        "- 图片清单：$(if ($status.image_manifest_path) { $status.image_manifest_path } else { '无' })",
        "- 获取错误：$(if ($status.errors.Count -gt 0) { $status.errors -join ' | ' } else { '无' })",
        "",
        "## 正文证据摘录（自动整理）",
        "",
        "```text",
        $snippet,
        "```",
        "",
        "## 后续人工精拆重点",
        "",
        "- 研究问题与叙事主线",
        "- 数据来源、空间尺度与时间范围",
        "- 方法设计、机制识别与稳健性",
        "- 图表如何服务主结论",
        "- 可回填到 `02_Story` / `03_Methods` / `04_Visualization` / `05_Writing` / `06_Standards` 的条目",
        ""
    )

    [System.IO.File]::WriteAllText($outPath, ($content -join "`n"), [System.Text.Encoding]::UTF8)

    $index.Add([pscustomobject]@{
        Year    = $item.year
        Journal = $item.journal
        Title   = (Clean-Text -Text $meta.title)
        Pdf     = [bool]$status.pdf_saved
        Html    = [bool]$status.html_saved
        Images  = [int]$status.image_count
        File    = $fileName
    }) | Out-Null
}

$sorted = $index | Sort-Object Year, Journal, Title
$header = @(
    "# A1 首轮全文资产拆解索引",
    "",
    "- 生成时间：2026-05-18",
    "- 总条目：$($sorted.Count)",
    "- HTML 已获取：$(($sorted | Where-Object Html).Count)",
    "- PDF 已获取：$(($sorted | Where-Object Pdf).Count)",
    "",
    "| 年份 | 期刊 | 标题 | PDF | HTML | 图片数 | 拆解文件 |",
    "|---|---|---|---|---|---:|---|"
)
$rows = foreach ($row in $sorted) {
    "| $($row.Year) | $($row.Journal) | $($row.Title -replace '\|','/') | $(if ($row.Pdf) { 'Y' } else { 'N' }) | $(if ($row.Html) { 'Y' } else { 'N' }) | $($row.Images) | ``$($row.File)`` |"
}
[System.IO.File]::WriteAllText((Join-Path $OutputDir "INDEX.md"), (($header + $rows) -join "`n"), [System.Text.Encoding]::UTF8)

[pscustomobject]@{
    generated = $sorted.Count
    output_dir = $OutputDir
} | ConvertTo-Json -Depth 4
