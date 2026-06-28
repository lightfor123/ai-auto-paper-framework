param(
    [Parameter(Mandatory = $true)]
    [string]$Url,
    [string]$ConfigPath = ""
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

function Get-Config {
    param([string]$ConfigPath)
    if ([string]::IsNullOrWhiteSpace($ConfigPath)) {
        $ConfigPath = Join-Path (Split-Path -Parent $PSScriptRoot) "config.json"
    }
    if (-not (Test-Path -LiteralPath $ConfigPath)) {
        throw "config not found: $ConfigPath"
    }
    return (Get-Content -LiteralPath $ConfigPath -Raw | ConvertFrom-Json)
}

function Invoke-CdpHttp {
    param(
        [int]$Port,
        [string]$Path,
        [string]$Method = "GET"
    )
    $uri = "http://127.0.0.1:$Port$Path"
    return Invoke-WebRequest -UseBasicParsing -Uri $uri -Method $Method -TimeoutSec 15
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
    } | ConvertTo-Json -Compress -Depth 8

    $bytes = [System.Text.Encoding]::UTF8.GetBytes($payload)
    $segment = [System.ArraySegment[byte]]::new($bytes)
    [void]$Socket.SendAsync($segment, [System.Net.WebSockets.WebSocketMessageType]::Text, $true, [Threading.CancellationToken]::None).GetAwaiter().GetResult()
}

function Receive-CdpMessage {
    param([System.Net.WebSockets.ClientWebSocket]$Socket)

    $buffer = New-Object byte[] 65536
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
        [int]$TimeoutSeconds = 20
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

$cfg = Get-Config -ConfigPath $ConfigPath
$port = [int]$cfg.cdp_port
$target = New-Target -Port $port -Url $Url

$ws = [System.Net.WebSockets.ClientWebSocket]::new()
[void]$ws.ConnectAsync([Uri]$target.webSocketDebuggerUrl, [Threading.CancellationToken]::None).GetAwaiter().GetResult()

try {
    Send-CdpCommand -Socket $ws -Id 1 -Method "Page.enable" -Params @{}
    [void](Wait-CdpResponse -Socket $ws -TargetId 1)

    Start-Sleep -Seconds 6

    $expr = @'
(() => {
  const text = document.body ? document.body.innerText : "";
  const html = document.documentElement ? document.documentElement.outerHTML : "";
  const pdfLinks = Array.from(document.querySelectorAll('a')).map(a => a.href).filter(h => /\.pdf($|\?)/i.test(h) || /\/pdf\/|\/pdf($|\?)/i.test(h));
  const sectionNames = Array.from(document.querySelectorAll('h1,h2,h3,[data-title]')).map(x => (x.innerText || x.textContent || "").trim()).filter(Boolean);
  return JSON.stringify({
    title: document.title,
    href: location.href,
    hasPreview: text.includes('preview of subscription content'),
    hasInstitution: text.includes('Access through your institution'),
    hasBuyOrSubscribe: text.includes('Buy or subscribe'),
    hasBuyThisArticle: text.includes('Buy this article'),
    hasDownloadPdfText: text.includes('Download PDF'),
    hasViewPdfText: text.includes('View PDF'),
    hasAbstractOnlyText: text.includes('Abstract only'),
    hasMainSection: text.includes('Main'),
    hasIntroduction: text.includes('Introduction'),
    hasResults: text.includes('Results'),
    hasDiscussion: text.includes('Discussion'),
    hasMethods: text.includes('Methods'),
    hasFullTextPhrase: text.includes('Full text'),
    pdfLinks: pdfLinks.slice(0, 10),
    sectionNames: sectionNames.slice(0, 20),
    textLength: text.length,
    htmlLength: html.length
  });
})()
'@

    Send-CdpCommand -Socket $ws -Id 2 -Method "Runtime.evaluate" -Params @{
        expression    = $expr
        returnByValue = $true
    }
    $resp = Wait-CdpResponse -Socket $ws -TargetId 2
    $json = $resp.result.result.value
    $obj = $json | ConvertFrom-Json
    $obj | ConvertTo-Json -Depth 6
}
finally {
    $ws.Dispose()
}
