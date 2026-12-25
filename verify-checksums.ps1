param(
    [switch]$Generate
)

$ErrorActionPreference = "Stop"
$root = $PSScriptRoot
$manifestPath = Join-Path $root "SHA256SUMS.txt"
$trackedExts = @(".html", ".css", ".js", ".jpg", ".jpeg", ".png", ".webp", ".svg", ".json", ".woff2")

function Get-TrackedFiles {
    Get-ChildItem -Path $root -Recurse -File | Where-Object {
        $rel = $_.FullName.Substring($root.Length + 1)
        (-not $rel.StartsWith(".git")) -and ($trackedExts -contains $_.Extension.ToLowerInvariant())
    } | Sort-Object { $_.FullName.Substring($root.Length + 1).Replace('\', '/') }
}

if ($Generate) {
    $lines = foreach ($f in (Get-TrackedFiles)) {
        $rel = $f.FullName.Substring($root.Length + 1).Replace('\', '/')
        $hash = (Get-FileHash -LiteralPath $f.FullName -Algorithm SHA256).Hash.ToLowerInvariant()
        "$hash  $rel"
    }
    [System.IO.File]::WriteAllText($manifestPath, ($lines -join "`n") + "`n", [System.Text.UTF8Encoding]::new($false))
    Write-Output ("Generated SHA256SUMS.txt covering " + $lines.Count + " files.")
    exit 0
}

if (-not (Test-Path -LiteralPath $manifestPath)) {
    Write-Error "SHA256SUMS.txt not found. Run with -Generate first."
    exit 1
}

$expected = @{}
foreach ($line in (Get-Content -LiteralPath $manifestPath)) {
    $t = $line.Trim()
    if (-not $t) { continue }
    $parts = $t -split '\s+', 2
    if ($parts.Count -eq 2) {
        $expected[$parts[1]] = $parts[0].ToLowerInvariant()
    }
}

$failures = 0
$checked = 0
foreach ($kv in $expected.GetEnumerator()) {
    $rel = $kv.Key
    $full = Join-Path $root ($rel.Replace('/', '\'))
    if (-not (Test-Path -LiteralPath $full)) {
        Write-Output "MISSING: $rel"
        $failures++
        continue
    }
    $actual = (Get-FileHash -LiteralPath $full -Algorithm SHA256).Hash.ToLowerInvariant()
    if ($actual -ne $kv.Value) {
        Write-Output "MISMATCH: $rel"
        $failures++
    }
    $checked++
}

if ($failures -gt 0) {
    Write-Error "INTEGRITY CHECK FAILED: $failures file(s) missing or modified."
    exit 1
}

Write-Output "INTEGRITY VERIFIED: All $checked files match SHA256SUMS.txt cleanly."
