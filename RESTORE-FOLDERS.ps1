$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$moved = 0
Get-ChildItem -LiteralPath $root -File -Force | Where-Object { $_.Name -like '*__*' } | ForEach-Object {
    $rel = $_.Name -replace '__', '\'
    $target = Join-Path $root $rel
    $dir = Split-Path -Parent $target
    if (-not (Test-Path -LiteralPath $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
    Move-Item -LiteralPath $_.FullName -Destination $target -Force
    $moved++
}
Write-Host "Restored files: $moved"
Write-Host "Structure restored. Now run: npm install, then npm run dev"
