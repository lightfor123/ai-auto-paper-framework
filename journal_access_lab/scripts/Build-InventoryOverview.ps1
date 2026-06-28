param(
    [Parameter(Mandatory = $true)]
    [string]$InventoryRoot,
    [Parameter(Mandatory = $true)]
    [string]$OutputJsonPath
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$rows = New-Object System.Collections.Generic.List[object]

Get-ChildItem -LiteralPath $InventoryRoot -Directory | Sort-Object Name | ForEach-Object {
    $yearDir = $_.FullName
    $year = [int]$_.Name
    Get-ChildItem -LiteralPath $yearDir -Filter '*_inventory.json' | Sort-Object Name | ForEach-Object {
        $j = Get-Content -LiteralPath $_.FullName -Raw | ConvertFrom-Json
        $rows.Add([pscustomobject]@{
            year = $year
            journal = [string]$j.journal
            article_count = [int]$j.article_count
            suspicious_cap = if ($j.PSObject.Properties.Name -contains 'suspicious_cap') { [bool]$j.suspicious_cap } else { (($j.article_count -eq 1000) -or ($j.article_count -eq 2000)) }
            until_date = if ($j.PSObject.Properties.Name -contains 'until_date') { [string]$j.until_date } else { "" }
            inventory_path = $_.FullName
        }) | Out-Null
    }
}

$dir = Split-Path -Parent $OutputJsonPath
if (-not (Test-Path -LiteralPath $dir)) {
    New-Item -ItemType Directory -Path $dir -Force | Out-Null
}

[System.IO.File]::WriteAllText($OutputJsonPath, ($rows | ConvertTo-Json -Depth 6), [System.Text.Encoding]::UTF8)
$rows | ConvertTo-Json -Depth 6
