param(
    [Parameter(Mandatory = $true)]
    [string]$BaseTargetsPath,
    [Parameter(Mandatory = $true)]
    [int]$YearFrom,
    [Parameter(Mandatory = $true)]
    [int]$YearTo,
    [Parameter(Mandatory = $true)]
    [string]$OutputPath
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$base = Get-Content -LiteralPath $BaseTargetsPath -Raw | ConvertFrom-Json
$rows = New-Object System.Collections.Generic.List[object]

foreach ($year in $YearFrom..$YearTo) {
    foreach ($item in $base) {
        $row = [ordered]@{}
        foreach ($p in $item.PSObject.Properties) {
            $row[$p.Name] = $p.Value
        }
        $row["year"] = $year
        $rows.Add([pscustomobject]$row) | Out-Null
    }
}

$dir = Split-Path -Parent $OutputPath
if (-not (Test-Path -LiteralPath $dir)) {
    New-Item -ItemType Directory -Path $dir -Force | Out-Null
}

[System.IO.File]::WriteAllText($OutputPath, ($rows | ConvertTo-Json -Depth 8), [System.Text.Encoding]::UTF8)
Write-Output $OutputPath
