param(
    [Parameter(Mandatory = $true)]
    [string]$ManifestPath,
    [Parameter(Mandatory = $true)]
    [string]$OutputRoot,
    [string]$ConfigPath = "",
    [switch]$SkipExisting,
    [switch]$UseNaturePdfFallback,
    [switch]$DownloadNatureHighResFigures,
    [switch]$OverwriteNatureHighResFigures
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

function Get-Config {
    param([string]$ConfigPath)
    if ([string]::IsNullOrWhiteSpace($ConfigPath)) {
        $ConfigPath = Join-Path (Split-Path -Parent $PSScriptRoot) "config.json"
    }
    if (-not (Test-Path -LiteralPath $ConfigPath)) {
        throw "config not found: $ConfigPath"
    }
    $cfg = Read-JsonFile -Path $ConfigPath
    $cfg | Add-Member -NotePropertyName config_path -NotePropertyValue $ConfigPath -Force
    return $cfg
}

function Invoke-CdpHttp {
    param(
        [int]$Port,
        [string]$Path,
        [string]$Method = "GET"
    )
    $uri = "http://127.0.0.1:$Port$Path"
    return Invoke-WebRequest -UseBasicParsing -Uri $uri -Method $Method -TimeoutSec 20
}

function Test-CdpReady {
    param([int]$Port)
    try {
        $resp = Invoke-CdpHttp -Port $Port -Path "/json/version" -Method "GET"
        return ($null -ne $resp -and -not [string]::IsNullOrWhiteSpace($resp.Content))
    }
    catch {
        return $false
    }
}

function Get-CdpTargets {
    param([int]$Port)
    $resp = Invoke-CdpHttp -Port $Port -Path "/json/list" -Method "GET"
    return ($resp.Content | ConvertFrom-Json)
}

function Cleanup-CdpTargets {
    param(
        [int]$Port,
        [string[]]$KeepTargetIds = @(),
        [switch]$BlankOnly
    )

    try {
        $targets = Get-CdpTargets -Port $Port
        foreach ($target in @($targets)) {
            $type = [string]$target.type
            $id = [string]$target.id
            $url = [string]$target.url
            if ($type -ne "page") { continue }
            if ($KeepTargetIds -contains $id) { continue }
            $isBlankTab = $url -match '^(about:blank|edge://newtab/?|chrome://newtab/?)$'
            if ($BlankOnly -and -not $isBlankTab) { continue }
            Close-Target -Port $Port -TargetId $id
        }
    }
    catch {
        # best effort
    }
}

function Ensure-CdpReady {
    param(
        [psobject]$Config,
        [string]$OpenUrl = ""
    )

    $port = [int]$Config.cdp_port
    if (Test-CdpReady -Port $port) {
        return
    }

    $resolvedConfigPath = if ($Config.PSObject.Properties.Name -contains 'config_path' -and -not [string]::IsNullOrWhiteSpace([string]$Config.config_path)) {
        [string]$Config.config_path
    } else {
        Join-Path (Split-Path -Parent $PSScriptRoot) "config.json"
    }
    $rootDir = Split-Path -Parent $resolvedConfigPath
    $browserExe = [string]$Config.browser_exe
    $profileDir = if (
        $Config.PSObject.Properties.Name -contains 'profile_dir' -and
        -not [string]::IsNullOrWhiteSpace([string]$Config.profile_dir)
    ) {
        Join-Path $rootDir ([string]$Config.profile_dir)
    } else {
        Join-Path $env:LOCALAPPDATA "Microsoft\Edge\User Data"
    }
    $startUrl = "about:blank"

    if (-not (Test-Path -LiteralPath $profileDir)) {
        New-Item -ItemType Directory -Path $profileDir -Force | Out-Null
    }

    Start-Process -FilePath $browserExe -WindowStyle Hidden -ArgumentList @(
        "--remote-debugging-port=$port",
        "--user-data-dir=""$profileDir""",
        "--no-proxy-server",
        "--no-first-run",
        "--no-startup-window"
    ) | Out-Null

    for ($i = 0; $i -lt 20; $i++) {
        Start-Sleep -Milliseconds 750
        if (Test-CdpReady -Port $port) {
            Cleanup-CdpTargets -Port $port -BlankOnly
            return
        }
    }

    throw "CDP did not become ready on port $port"
}

function New-Target {
    param(
        [int]$Port,
        [string]$Url
    )
    $encoded = [System.Uri]::EscapeDataString($Url)
    $resp = Invoke-CdpHttp -Port $Port -Path "/json/new?$encoded" -Method "PUT"
    return ($resp.Content | ConvertFrom-Json)
}

function Close-Target {
    param(
        [int]$Port,
        [string]$TargetId
    )
    try {
        Invoke-CdpHttp -Port $Port -Path "/json/close/$TargetId" -Method "GET" | Out-Null
    }
    catch {
        # best effort
    }
}

function Test-ChallengeOrPlaceholderSnapshot {
    param([psobject]$Snapshot)

    if ($null -eq $Snapshot) { return $true }
    $title = [string]$Snapshot.title
    $html = [string]$Snapshot.html
    $textLength = [int]$Snapshot.textLength
    $imageCount = @($Snapshot.images).Count
    $combined = ($title + "`n" + $html)

    if ([string]::IsNullOrWhiteSpace($html)) { return $true }
    if ($combined -match 'Radware Bot Manager Captcha|__cf_chl_|Cloudflare|turnstile|please can you confirm you are a human|正在进行安全验证|请稍候|Enable JavaScript and cookies to continue') { return $true }
    if ($html -match '^\s*<html><head></head><body></body></html>\s*$') { return $true }
    if ($textLength -lt 200 -and $imageCount -eq 0) { return $true }
    return $false
}

function Test-SnapshotLooksUsable {
    param([psobject]$Snapshot)

    if (Test-ChallengeOrPlaceholderSnapshot -Snapshot $Snapshot) {
        return $false
    }

    $html = [string]$Snapshot.html
    $textLength = [int]$Snapshot.textLength
    $imageCount = @($Snapshot.images).Count
    if ($textLength -gt 5000 -or $imageCount -gt 0) { return $true }
    if ($html -match 'citation_(doi|title|journal_title)|og:title|<article\b|<figure\b|science/article/pii|onlinelibrary\.wiley\.com|nature\.com/articles/') { return $true }
    return $false
}

function Test-PublisherNeedsEnhancedFigureCapture {
    param(
        [string]$Url = "",
        [string]$Html = ""
    )

    $safeUrl = if ($null -ne $Url) { [string]$Url } else { "" }
    $safeHtml = if ($null -ne $Html) { [string]$Html } else { "" }
    $combined = ($safeUrl + "`n" + $safeHtml).ToLowerInvariant()
    return (
        $combined -match 'sciencedirect\.com|ars\.els-cdn\.com|onlinelibrary\.wiley\.com|agupubs\.onlinelibrary\.wiley\.com|iopscience\.iop\.org|content\.cld\.iop\.org'
    )
}

function Send-CdpCommand {
    param(
        [System.Net.WebSockets.ClientWebSocket]$Socket,
        [int]$Id,
        [string]$Method,
        [hashtable]$Params
    )
    $payload = @{
        id     = $Id
        method = $Method
        params = $Params
    } | ConvertTo-Json -Compress -Depth 10
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($payload)
    $segment = [System.ArraySegment[byte]]::new($bytes)
    [void]$Socket.SendAsync($segment, [System.Net.WebSockets.WebSocketMessageType]::Text, $true, [Threading.CancellationToken]::None).GetAwaiter().GetResult()
}

function Receive-CdpMessage {
    param([System.Net.WebSockets.ClientWebSocket]$Socket)
    $buffer = New-Object byte[] 131072
    $stream = New-Object System.IO.MemoryStream
    do {
        $segment = [System.ArraySegment[byte]]::new($buffer)
        $result = $Socket.ReceiveAsync($segment, [Threading.CancellationToken]::None).GetAwaiter().GetResult()
        if ($result.Count -gt 0) {
            $stream.Write($buffer, 0, $result.Count)
        }
    } while (-not $result.EndOfMessage)
    $text = [System.Text.Encoding]::UTF8.GetString($stream.ToArray())
    $stream.Dispose()
    return $text
}

function Wait-CdpResponse {
    param(
        [System.Net.WebSockets.ClientWebSocket]$Socket,
        [int]$TargetId,
        [int]$TimeoutSeconds = 30
    )
    $deadline = (Get-Date).AddSeconds($TimeoutSeconds)
    while ((Get-Date) -lt $deadline) {
        $text = Receive-CdpMessage -Socket $Socket
        if ([string]::IsNullOrWhiteSpace($text)) {
            continue
        }
        $obj = $text | ConvertFrom-Json
        $hasId = $obj.PSObject.Properties.Name -contains 'id'
        if ($hasId -and $null -ne $obj.id -and [int]$obj.id -eq $TargetId) {
            return $obj
        }
    }
    throw "Timed out waiting for CDP response id=$TargetId"
}

function Get-PageSnapshot {
    param(
        [int]$Port,
        [string]$Url
)

    $direct = $null
    try {
        $direct = Get-DirectPageSnapshot -Url $Url
        $needsEnhancedFigureCapture = $false
        if ($null -ne $direct) {
            $needsEnhancedFigureCapture = Test-PublisherNeedsEnhancedFigureCapture -Url ([string]$direct.href) -Html ([string]$direct.html)
        }
        if (($null -ne $direct) -and -not $needsEnhancedFigureCapture -and (Test-SnapshotLooksUsable -Snapshot $direct)) {
            return $direct
        }
    }
    catch {
        $direct = $null
    }

    Ensure-CdpReady -Config $cfg -OpenUrl $Url
    Cleanup-CdpTargets -Port $Port -BlankOnly
    $target = New-Target -Port $Port -Url $Url
    $ws = [System.Net.WebSockets.ClientWebSocket]::new()
    [void]$ws.ConnectAsync([Uri]$target.webSocketDebuggerUrl, [Threading.CancellationToken]::None).GetAwaiter().GetResult()
    try {
        Send-CdpCommand -Socket $ws -Id 1 -Method "Page.enable" -Params @{}
        [void](Wait-CdpResponse -Socket $ws -TargetId 1)
                        $imageExpr = Get-HighResImageExpr
        $expr = @'
(() => {
  const html = document.documentElement ? document.documentElement.outerHTML : "";
  const text = document.body ? document.body.innerText : "";
  const title = document.title || "";
  const href = location.href;
  const readyState = document.readyState || "";
  const images = __IMAGE_EXPR__;
  const figureCount = document.querySelectorAll("figure, img").length;
  const challengeDetected = /cloudflare|turnstile|radware bot manager captcha|please can you confirm you are a human|正在进行安全验证|请稍候|enable javascript and cookies/i.test(`${title}\n${html}`);
  return JSON.stringify({
    title,
    href,
    html,
    textLength: text.length,
    images,
    readyState,
    figureCount,
    challengeDetected
  });
})()
'@
        $expr = $expr.Replace('__IMAGE_EXPR__', $imageExpr)
        $best = $null
        for ($attempt = 0; $attempt -lt 8; $attempt++) {
            if ($attempt -gt 0) {
                Start-Sleep -Seconds 4
            } else {
                Start-Sleep -Seconds 4
            }

            $commandId = 200 + $attempt
            Send-CdpCommand -Socket $ws -Id $commandId -Method "Runtime.evaluate" -Params @{
                expression    = $expr
                returnByValue = $true
            }
            $resp = Wait-CdpResponse -Socket $ws -TargetId $commandId
            $snapshot = $null
            try {
                $snapshot = ($resp.result.result.value | ConvertFrom-Json)
            }
            catch {
                $snapshot = $null
            }

            if ($null -eq $snapshot) { continue }
            $best = $snapshot
            if (Test-SnapshotLooksUsable -Snapshot $snapshot) {
                return $snapshot
            }
        }

        if ($null -ne $best) {
            return $best
        }
    }
    finally {
        $ws.Dispose()
        if ($null -ne $target -and $target.PSObject.Properties.Name -contains 'id' -and -not [string]::IsNullOrWhiteSpace([string]$target.id)) {
            Close-Target -Port $Port -TargetId ([string]$target.id)
        }
        Cleanup-CdpTargets -Port $Port -BlankOnly
    }

    if ($null -ne $direct) {
        return $direct
    }
}

function Save-TextFile {
    param(
        [string]$Path,
        [string]$Content
    )
    $dir = Split-Path -Parent $Path
    if (-not (Test-Path -LiteralPath $dir)) {
        New-Item -ItemType Directory -Path $dir -Force | Out-Null
    }
    [System.IO.File]::WriteAllText($Path, $Content, [System.Text.Encoding]::UTF8)
}

function Save-JsonFile {
    param(
        [string]$Path,
        [object]$Value,
        [switch]$SkipIfExists
    )
    if ($SkipIfExists -and (Test-Path -LiteralPath $Path)) {
        return
    }
    $dir = Split-Path -Parent $Path
    if (-not (Test-Path -LiteralPath $dir)) {
        New-Item -ItemType Directory -Path $dir -Force | Out-Null
    }
    ($Value | ConvertTo-Json -Depth 6) | Set-Content -LiteralPath $Path -Encoding UTF8
}

function Test-PdfFile {
    param([string]$Path)

    if ([string]::IsNullOrWhiteSpace($Path) -or -not (Test-Path -LiteralPath $Path)) {
        return [pscustomobject]@{
            ok     = $false
            header = ""
            bytes  = 0
        }
    }

    $item = Get-Item -LiteralPath $Path
    if ($item.Length -lt 8) {
        return [pscustomobject]@{
            ok     = $false
            header = ""
            bytes  = $item.Length
        }
    }

    $stream = [System.IO.File]::OpenRead($Path)
    try {
        $buffer = New-Object byte[] 8
        [void]$stream.Read($buffer, 0, $buffer.Length)
        $header = [System.Text.Encoding]::ASCII.GetString($buffer)
        return [pscustomobject]@{
            ok     = $header.StartsWith("%PDF")
            header = $header
            bytes  = $item.Length
        }
    }
    finally {
        $stream.Dispose()
    }
}

function Test-NatureArticle {
    param([psobject]$Item)

    $journal = [string]$Item.journal
    $articleUrl = [string]$Item.article_url
    return (
        $articleUrl -match 'https?://(www\.)?nature\.com/articles/' -or
        $journal -match '^Nature(\s|$)'
    )
}

function Invoke-NodeJsonCommand {
    param(
        [string]$ScriptPath,
        [string[]]$Arguments
    )

    if (-not (Test-Path -LiteralPath $ScriptPath)) {
        throw "node script not found: $ScriptPath"
    }
    $node = Get-Command node -ErrorAction SilentlyContinue
    if ($null -eq $node) {
        throw "node executable not found; cannot run $ScriptPath"
    }

    $output = & node $ScriptPath @Arguments 2>&1
    $exitCode = $LASTEXITCODE
    $text = ($output | Out-String).Trim()
    if ($exitCode -ne 0) {
        throw "node script failed ($exitCode): $text"
    }
    if ([string]::IsNullOrWhiteSpace($text)) {
        throw "node script returned empty output: $ScriptPath"
    }
    try {
        return ($text | ConvertFrom-Json)
    }
    catch {
        throw "node script returned non-JSON output: $text"
    }
}

function Invoke-NaturePdfFallback {
    param(
        [string]$ManifestPath,
        [string]$LibraryRoot,
        [int]$Port,
        [string]$Slug
    )

    $scriptPath = Join-Path $PSScriptRoot "Download-NaturePdfsViaEdgeViewer.mjs"
    return Invoke-NodeJsonCommand -ScriptPath $scriptPath -Arguments @(
        "--manifest", $ManifestPath,
        "--library-root", $LibraryRoot,
        "--port", [string]$Port,
        "--suffix", ".pdf",
        "--method", "auto",
        "--only-slug", $Slug
    )
}

function Invoke-NatureHighResFigures {
    param(
        [string]$ManifestPath,
        [string]$LibraryRoot,
        [int]$Port,
        [string]$Slug,
        [switch]$Overwrite
    )

    $scriptPath = Join-Path $PSScriptRoot "Download-NatureFiguresViaEdgeCdp.mjs"
    $args = @(
        "--manifest", $ManifestPath,
        "--library-root", $LibraryRoot,
        "--port", [string]$Port,
        "--only-slug", $Slug
    )
    if ($Overwrite) {
        $args += "--overwrite"
    }
    return Invoke-NodeJsonCommand -ScriptPath $scriptPath -Arguments $args
}

function Get-HighResFigureStatus {
    param([string]$PaperRoot)

    $summaryPath = Join-Path (Join-Path $PaperRoot "figures_highres") "highres_figure_manifest.json"
    if (-not (Test-Path -LiteralPath $summaryPath)) {
        return [pscustomobject]@{
            manifest_path = ""
            figure_count  = 0
            ok_count      = 0
        }
    }

    try {
        $figures = @(Read-JsonFile -Path $summaryPath)
        return [pscustomobject]@{
            manifest_path = $summaryPath
            figure_count  = $figures.Count
            ok_count      = @($figures | Where-Object { $_.ok -eq $true }).Count
        }
    }
    catch {
        return [pscustomobject]@{
            manifest_path = $summaryPath
            figure_count  = 0
            ok_count      = 0
        }
    }
}

function Resolve-AbsoluteUrl {
    param(
        [string]$BaseUrl,
        [string]$Candidate
    )
    if ([string]::IsNullOrWhiteSpace($Candidate)) {
        return ""
    }
    try {
        $baseUri = [Uri]$BaseUrl
        $uri = [Uri]::new($baseUri, $Candidate)
        return $uri.AbsoluteUri
    }
    catch {
        return $Candidate
    }
}

function Get-HighResImageExpr {
    return @'
(() => {
  function abs(url) {
    if (!url) return "";
    try { return new URL(url, location.href).href; } catch { return url; }
  }

  function cleanText(value) {
    return String(value || "").replace(/\s+/g, " ").trim();
  }

  function isImageLike(url) {
    const lower = String(url || "").toLowerCase();
    return (
      lower.startsWith("data:image/") ||
      /\.(png|jpe?g|gif|webp|svg|tif|tiff|bmp)(?:$|\?)/.test(lower) ||
      /\/content\/image\/|\/cms\/asset\/|content\.cld\.iop\.org/.test(lower)
    );
  }

  function parseSrcset(value) {
    if (!value) return [];
    return String(value)
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => {
        const segs = part.split(/\s+/).filter(Boolean);
        const url = abs(segs[0] || "");
        const descriptor = segs[1] || "";
        let score = 0;
        if (/^\d+w$/i.test(descriptor)) score = parseInt(descriptor, 10) || 0;
        else if (/^\d+(\.\d+)?x$/i.test(descriptor)) score = Math.round((parseFloat(descriptor) || 0) * 1000);
        return { url, descriptor, score };
      })
      .filter((item) => item.url);
  }

  function buildFigureLinkCandidates(figure) {
    if (!figure) return [];
    const links = [];
    for (const anchor of figure.querySelectorAll("a[href]")) {
      const href = abs(anchor.getAttribute("href") || anchor.href || "");
      if (!href) continue;
      const label = cleanText([
        anchor.textContent || "",
        anchor.getAttribute("title") || "",
        anchor.getAttribute("aria-label") || "",
      ].join(" "));
      let score = 0;
      if (/high[-\s]?res|hi[-\s]?res|original/.test(label)) score += 26000;
      else if (/full[-\s]?size|full[-\s]?image|view larger|open in figure viewer|download/.test(label)) score += 18000;
      links.push({ url: href, score, text: label });
    }
    return links;
  }

  function buildElsevierCandidates(url) {
    const out = [];
    const absolute = abs(url);
    if (!absolute) return out;
    if (/\/content\/image\/.+-(?:gr|fx)\d+\.sml(?:$|\?)/i.test(absolute)) {
      out.push({ url: absolute.replace(/\.sml(?=$|\?)/i, ".jpg"), score: 17000, text: "elsevier-full-size" });
      out.push({ url: absolute.replace(/-((?:gr|fx)\d+)\.sml(?=$|\?)/i, "-$1_lrg.jpg"), score: 22000, text: "elsevier-high-res" });
    }
    if (/\/content\/image\/.+-(?:gr|fx)\d+\.jpg(?:$|\?)/i.test(absolute) && !/-(?:gr|fx)\d+_lrg\.jpg/i.test(absolute)) {
      out.push({ url: absolute.replace(/-((?:gr|fx)\d+)\.jpg(?=$|\?)/i, "-$1_lrg.jpg"), score: 20000, text: "elsevier-high-res" });
    }
    return out;
  }

  function choosePreferred(candidates) {
    function mediaHint(url) {
      const lower = String(url || "").toLowerCase();
      let hint = 0;
      if (/\.(png|jpe?g|gif|webp|svg|tif|tiff|bmp)(?:$|\?)/.test(lower)) hint += 5000;
      if (/\/content\/image\/|\/cms\/asset\/|content\.cld\.iop\.org/.test(lower)) hint += 4000;
      if (/(_lrg|[._-]lrg|_hr|[._-]hr)\.(jpg|jpeg|png|webp|tif|tiff)(?:$|\?)/.test(lower)) hint += 22000;
      if (/(high[-_\s]?res|hires|full[-_\s]?size|full[-_\s]?image|original)(?:[./?_-]|$)/.test(lower)) hint += 16000;
      if (/data:image\//.test(lower)) hint += 12000;
      if (/\.sml(?:$|\?)/.test(lower)) hint -= 12000;
      if (/(?:^|[._-])(thumb|thumbnail|preview)(?:[._-]|$)/.test(lower)) hint -= 7000;
      if ((/(?:[#?&]fig\d+\b)|\/science\/article\/pii\//.test(lower)) && !isImageLike(lower)) hint -= 6000;
      if (!isImageLike(lower)) hint -= 10000;
      return hint;
    }

    const ranked = [];
    for (const candidate of candidates) {
      if (!candidate) continue;
      const items = Array.isArray(candidate) ? candidate : [candidate];
      for (const item of items) {
        const url = typeof item === "string" ? abs(item) : abs(item.url || item.href || "");
        if (!url) continue;
        const label = typeof item === "string" ? "" : cleanText(item.text || item.title || item.label || "");
        let score = (typeof item === "string" ? 0 : Number(item.score || 0)) + mediaHint(url);
        if (/high[-\s]?res|hi[-\s]?res|original/.test(label)) score += 24000;
        else if (/full[-\s]?size|full[-\s]?image|view larger|open in figure viewer|download/.test(label)) score += 16000;
        ranked.push({ url, score });
      }
    }
    const unique = [];
    const seen = new Set();
    for (const item of ranked.sort((a, b) => b.score - a.score || b.url.length - a.url.length)) {
      if (seen.has(item.url)) continue;
      seen.add(item.url);
      unique.push(item);
    }
    return {
      preferred: unique.length ? unique[0].url : "",
      candidates: unique.map((item) => item.url),
    };
  }

  return Array.from(document.images || []).map((img, idx) => {
    const parentLink = img.closest("a[href]")?.getAttribute("href") || "";
    const parentLinkText = cleanText([
      img.closest("a[href]")?.textContent || "",
      img.closest("a[href]")?.getAttribute("title") || "",
      img.closest("a[href]")?.getAttribute("aria-label") || "",
    ].join(" "));
    const figure = img.closest("figure");
    const srcsetCandidates = [
      ...parseSrcset(img.getAttribute("srcset")),
      ...parseSrcset(img.getAttribute("data-srcset")),
      ...parseSrcset(img.currentSrc ? `${img.currentSrc} ${(img.naturalWidth || img.width || 0)}w` : "")
    ];
    const preferred = choosePreferred([
      { url: img.getAttribute("data-lg-src"), score: 28000, text: "data-lg-src" },
      { url: img.getAttribute("data-zoom-image"), score: 26000, text: "data-zoom-image" },
      { url: img.getAttribute("data-zoom"), score: 25000, text: "data-zoom" },
      { url: img.getAttribute("data-full"), score: 24000, text: "data-full" },
      { url: img.getAttribute("data-original"), score: 23000, text: "data-original" },
      { url: img.getAttribute("data-hires"), score: 22000, text: "data-hires" },
      { url: img.getAttribute("data-large"), score: 21000, text: "data-large" },
      { url: img.getAttribute("data-src-large"), score: 20000, text: "data-src-large" },
      buildFigureLinkCandidates(figure),
      buildElsevierCandidates(img.currentSrc || img.src || ""),
      srcsetCandidates,
      { url: img.currentSrc, score: 4000, text: "currentSrc" },
      { url: img.src, score: 3000, text: "src" },
      { url: parentLink, score: 12000, text: parentLinkText || "parent-link" }
    ]);
    return {
      index: idx + 1,
      src: abs(img.currentSrc || img.src || ""),
      preferred_src: preferred.preferred,
      parent_href: abs(parentLink),
      parent_text: parentLinkText,
      data_lg_src: abs(img.getAttribute("data-lg-src") || ""),
      candidate_urls: preferred.candidates,
      srcset: srcsetCandidates,
      alt: img.alt || "",
      width: img.naturalWidth || img.width || 0,
      height: img.naturalHeight || img.height || 0
    };
  }).filter((x) => x.src || x.preferred_src);
})()
'@
}

function Get-DirectPageSnapshot {
    param([string]$Url)

    $resp = Invoke-WebRequest -UseBasicParsing -Uri $Url -MaximumRedirection 10 -TimeoutSec 90 -Headers @{
        "User-Agent"      = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36 Edg/148.0.0.0"
        "Accept-Language" = "en-US,en;q=0.9"
    }

    $html = [string]$resp.Content
    $title = ""
    $titleMatch = [regex]::Match($html, '<title[^>]*>(.*?)</title>', 'IgnoreCase,Singleline')
    if ($titleMatch.Success) {
        $title = [System.Net.WebUtility]::HtmlDecode($titleMatch.Groups[1].Value.Trim())
    }

    $images = New-Object System.Collections.Generic.List[object]
    $imgMatches = [regex]::Matches($html, '<img\b[^>]*?\bsrc=["''](?<src>[^"''>]+)["''][^>]*?(?:\bsrcset=["''](?<srcset>[^"''>]*)["''])?[^>]*?(?:\balt=["''](?<alt>[^"''>]*)["''])?[^>]*>', 'IgnoreCase,Singleline')
    $i = 0
    foreach ($m in $imgMatches) {
        $src = Resolve-AbsoluteUrl -BaseUrl $resp.BaseResponse.ResponseUri.AbsoluteUri -Candidate $m.Groups['src'].Value
        $srcsetCandidate = ""
        $srcsetRaw = $m.Groups['srcset'].Value
        if (-not [string]::IsNullOrWhiteSpace($srcsetRaw)) {
            $parts = $srcsetRaw -split ','
            $bestScore = -1
            foreach ($part in $parts) {
                $trimmed = $part.Trim()
                if ([string]::IsNullOrWhiteSpace($trimmed)) { continue }
                $segs = $trimmed -split '\s+'
                $candidateUrl = Resolve-AbsoluteUrl -BaseUrl $resp.BaseResponse.ResponseUri.AbsoluteUri -Candidate $segs[0]
                $score = 0
                if ($segs.Length -ge 2 -and $segs[1] -match '^(?<w>\d+)w$') {
                    $score = [int]$Matches['w']
                }
                elseif ($segs.Length -ge 2 -and $segs[1] -match '^(?<x>\d+(?:\.\d+)?)x$') {
                    $score = [int]([double]$Matches['x'] * 1000)
                }
                if ($score -ge $bestScore) {
                    $bestScore = $score
                    $srcsetCandidate = $candidateUrl
                }
            }
        }
        if ([string]::IsNullOrWhiteSpace($src)) { continue }
        $i++
        $images.Add([pscustomobject]@{
            index  = $i
            src    = $src
            preferred_src = $(if (-not [string]::IsNullOrWhiteSpace($srcsetCandidate)) { $srcsetCandidate } else { $src })
            alt    = $m.Groups['alt'].Value
            width  = 0
            height = 0
        }) | Out-Null
    }

    return [pscustomobject]@{
        title      = $title
        href       = $resp.BaseResponse.ResponseUri.AbsoluteUri
        html       = $html
        textLength = $html.Length
        images     = @($images)
    }
}

function Find-PdfUrlInHtml {
    param(
        [string]$BaseUrl,
        [string]$Html
    )
    $patterns = @(
        '<meta[^>]+name=["'']citation_pdf_url["''][^>]+content=["''](?<u>[^"''>]+)["'']',
        '<meta[^>]+content=["''](?<u>[^"''>]+)["''][^>]+name=["'']citation_pdf_url["'']',
        '"pdfUrl"\s*:\s*"(?<u>[^"]+)"',
        'href=["''](?<u>[^"''>]*\.pdf(?:\?[^"''>]*)?)["'']',
        'href=["''](?<u>[^"''>]*/pdf(?:/|\?)[^"''>]*)["'']'
    )
    foreach ($pattern in $patterns) {
        $match = [regex]::Match($Html, $pattern, 'IgnoreCase,Singleline')
        if ($match.Success) {
            $candidate = $match.Groups['u'].Value -replace '\\u002F','/' -replace '\\/','/' -replace '&amp;','&'
            $resolved = Resolve-AbsoluteUrl -BaseUrl $BaseUrl -Candidate $candidate
            if (-not [string]::IsNullOrWhiteSpace($resolved)) {
                return $resolved
            }
        }
    }
    return ""
}

if (-not (Test-Path -LiteralPath $ManifestPath)) {
    throw "manifest not found: $ManifestPath"
}

$cfg = Get-Config -ConfigPath $ConfigPath
$port = [int]$cfg.cdp_port
$items = Read-JsonFile -Path $ManifestPath
$runAt = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
$results = New-Object System.Collections.Generic.List[object]

foreach ($item in $items) {
    $journalSafe = ($item.journal -replace '[\\/:*?"<>|]', '_')
    $paperRoot = Join-Path $OutputRoot "$($item.year)\$journalSafe\$($item.slug)"
    if (-not (Test-Path -LiteralPath $paperRoot)) {
        New-Item -ItemType Directory -Path $paperRoot -Force | Out-Null
    }

    $metadataPath = Join-Path $paperRoot "metadata.json"
    $statusPath = Join-Path $paperRoot "acquisition_status.json"
    $articleUrlPath = Join-Path $paperRoot "article_url.txt"
    $pdfPath = Join-Path $paperRoot "$($item.slug).pdf"
    $htmlPath = Join-Path $paperRoot "page_snapshot.html"
    $imageManifestPath = Join-Path $paperRoot "image_manifest.json"

    if ($SkipExisting -and (Test-Path -LiteralPath $statusPath) -and (Test-Path -LiteralPath $metadataPath)) {
        try {
            $existing = Read-JsonFile -Path $statusPath
            $needsPdf = ([string]$item.source_type) -match 'pdf'
            $needsHtml = ([string]$item.source_type) -match 'html'
            $existingPdfPath = Join-Path $paperRoot "$($item.slug).pdf"
            $existingPdfValidation = Test-PdfFile -Path $existingPdfPath
            $pdfReady = (-not $needsPdf) -or $existingPdfValidation.ok
            $htmlReady = (-not $needsHtml) -or ($existing.html_saved -eq $true)
            $figureReady = $true
            if ($DownloadNatureHighResFigures -and (Test-NatureArticle -Item $item)) {
                $existingFigureStatus = Get-HighResFigureStatus -PaperRoot $paperRoot
                $figureReady = ([int]$existingFigureStatus.figure_count -gt 0 -and [int]$existingFigureStatus.ok_count -eq [int]$existingFigureStatus.figure_count)
            }
            if ((-not $pdfReady) -and $UseNaturePdfFallback -and (Test-NatureArticle -Item $item)) {
                $pdfReady = $false
            }
            if ($pdfReady -and $htmlReady -and -not $UseNaturePdfFallback -and -not $DownloadNatureHighResFigures) {
                if ($figureReady) {
                    $results.Add([pscustomobject]$existing) | Out-Null
                    continue
                }
            }
        }
        catch {
            # If an existing status file is unreadable, fall through and try a fresh acquisition pass.
        }
    }

    $meta = [ordered]@{
        year             = $item.year
        journal          = $item.journal
        title            = $item.title
        slug             = $item.slug
        article_url      = $item.article_url
        pdf_url          = $item.pdf_url
        source_type      = $item.source_type
        deconstruction_md = $item.deconstruction_md
        notes            = $item.notes
        acquired_at      = $runAt
    }
    Save-JsonFile -Path $metadataPath -Value $meta -SkipIfExists:$SkipExisting
    if ((-not $SkipExisting) -or (-not (Test-Path -LiteralPath $articleUrlPath))) {
        Save-TextFile -Path $articleUrlPath -Content $item.article_url
    }

    $pdfSaved = $false
    $pdfValidation = Test-PdfFile -Path $pdfPath
    if ($pdfValidation.ok) {
        $pdfSaved = $true
    }
    $htmlSaved = $false
    $imageCount = 0
    $highResFigureManifestPath = ""
    $highResFigureCount = 0
    $highResFigureOkCount = 0
    $postProcessResults = @()
    $warnings = @()
    $errors = @()
    $resolvedPdfUrl = [string]$item.pdf_url

    if (-not ([string]::IsNullOrWhiteSpace($resolvedPdfUrl))) {
        try {
            if ((-not $SkipExisting) -or (-not $pdfValidation.ok)) {
                Invoke-WebRequest -UseBasicParsing -Uri $resolvedPdfUrl -OutFile $pdfPath -TimeoutSec 120
            }
            $pdfValidation = Test-PdfFile -Path $pdfPath
            if ($pdfValidation.ok) {
                $pdfSaved = $true
            }
            elseif ((Test-Path -LiteralPath $pdfPath) -and $pdfValidation.bytes -gt 0) {
                $warnings += "pdf_download_invalid: header=$($pdfValidation.header) bytes=$($pdfValidation.bytes)"
            }
        }
        catch {
            $errors += "pdf_download_failed: $($_.Exception.Message)"
        }
    }

    try {
        if ((-not $SkipExisting) -or (-not (Test-Path -LiteralPath $htmlPath))) {
            $snapshot = Get-PageSnapshot -Port $port -Url $item.article_url
            Save-TextFile -Path $htmlPath -Content $snapshot.html
            ($snapshot.images | ConvertTo-Json -Depth 6) | Set-Content -LiteralPath $imageManifestPath -Encoding UTF8
            $htmlSaved = (Test-Path -LiteralPath $htmlPath) -and ((Get-Item -LiteralPath $htmlPath).Length -gt 0)
            $imageCount = @($snapshot.images).Count
            if (-not $pdfSaved) {
                $discoveredPdf = Find-PdfUrlInHtml -BaseUrl $snapshot.href -Html $snapshot.html
                if (-not [string]::IsNullOrWhiteSpace($discoveredPdf)) {
                    try {
                        if ((-not $SkipExisting) -or (-not $pdfValidation.ok)) {
                            Invoke-WebRequest -UseBasicParsing -Uri $discoveredPdf -OutFile $pdfPath -TimeoutSec 120
                        }
                        $pdfValidation = Test-PdfFile -Path $pdfPath
                        if ($pdfValidation.ok) {
                            $pdfSaved = $true
                            $resolvedPdfUrl = $discoveredPdf
                        }
                        elseif ((Test-Path -LiteralPath $pdfPath) -and $pdfValidation.bytes -gt 0) {
                            $warnings += "pdf_discovery_download_invalid: header=$($pdfValidation.header) bytes=$($pdfValidation.bytes)"
                        }
                    }
                    catch {
                        $errors += "pdf_discovery_download_failed: $($_.Exception.Message)"
                    }
                }
            }
        }
        else {
            $htmlSaved = $true
            if (Test-Path -LiteralPath $imageManifestPath) {
                $imageCount = @((Read-JsonFile -Path $imageManifestPath)).Count
            }
        }
    }
    catch {
        $errors += "html_snapshot_failed: $($_.Exception.Message)"
    }

    if ((-not $pdfSaved) -and $UseNaturePdfFallback -and (Test-NatureArticle -Item $item)) {
        try {
            $fallback = Invoke-NaturePdfFallback -ManifestPath $ManifestPath -LibraryRoot $OutputRoot -Port $port -Slug ([string]$item.slug)
            $postProcessResults += [pscustomobject]@{
                step   = "nature_pdf_fallback"
                result = $fallback
            }
            $pdfValidation = Test-PdfFile -Path $pdfPath
            if ($pdfValidation.ok) {
                $pdfSaved = $true
            }
            else {
                $errors += "nature_pdf_fallback_invalid: header=$($pdfValidation.header) bytes=$($pdfValidation.bytes)"
            }
        }
        catch {
            $errors += "nature_pdf_fallback_failed: $($_.Exception.Message)"
        }
    }

    if ($DownloadNatureHighResFigures -and (Test-NatureArticle -Item $item)) {
        try {
            $existingHighResStatus = Get-HighResFigureStatus -PaperRoot $paperRoot
            $existingHighResComplete = (
                [int]$existingHighResStatus.figure_count -gt 0 -and
                [int]$existingHighResStatus.ok_count -eq [int]$existingHighResStatus.figure_count
            )
            if ($existingHighResComplete -and -not $OverwriteNatureHighResFigures) {
                $postProcessResults += [pscustomobject]@{
                    step   = "nature_highres_figures"
                    result = [pscustomobject]@{
                        skipped       = $true
                        reason        = "existing_highres_manifest_complete"
                        manifest_path = $existingHighResStatus.manifest_path
                        figure_count  = $existingHighResStatus.figure_count
                        ok_count      = $existingHighResStatus.ok_count
                    }
                }
            }
            else {
                $figureResult = Invoke-NatureHighResFigures -ManifestPath $ManifestPath -LibraryRoot $OutputRoot -Port $port -Slug ([string]$item.slug) -Overwrite:$OverwriteNatureHighResFigures
                $postProcessResults += [pscustomobject]@{
                    step   = "nature_highres_figures"
                    result = $figureResult
                }
            }
        }
        catch {
            $errors += "nature_highres_figures_failed: $($_.Exception.Message)"
        }
    }

    $highResStatus = Get-HighResFigureStatus -PaperRoot $paperRoot
    $highResFigureManifestPath = [string]$highResStatus.manifest_path
    $highResFigureCount = [int]$highResStatus.figure_count
    $highResFigureOkCount = [int]$highResStatus.ok_count

    $status = [ordered]@{
        journal       = $item.journal
        title         = $item.title
        year          = $item.year
        article_url   = $item.article_url
        paper_root    = $paperRoot
        pdf_saved     = $pdfSaved
        pdf_path      = $(if ($pdfSaved) { $pdfPath } else { "" })
        pdf_validation = $pdfValidation
        resolved_pdf_url = $resolvedPdfUrl
        html_saved    = $htmlSaved
        html_path     = $(if ($htmlSaved) { $htmlPath } else { "" })
        image_manifest_path = $(if (Test-Path -LiteralPath $imageManifestPath) { $imageManifestPath } else { "" })
        image_count   = $imageCount
        highres_figure_manifest_path = $highResFigureManifestPath
        highres_figure_count = $highResFigureCount
        highres_figure_ok_count = $highResFigureOkCount
        postprocess_results = $postProcessResults
        warnings      = $warnings
        errors        = $errors
        checked_at    = $runAt
    }
    Save-JsonFile -Path $statusPath -Value $status
    $results.Add([pscustomobject]$status) | Out-Null
}

$runSummaryPath = Join-Path $OutputRoot "acquisition_run_$(Get-Date -Format 'yyyyMMdd_HHmmss').json"
try {
    ($results | ConvertTo-Json -Depth 6) | Set-Content -LiteralPath $runSummaryPath -Encoding UTF8
}
catch {
    Write-Warning "run summary save failed: $($_.Exception.Message)"
}
$results | ConvertTo-Json -Depth 6
