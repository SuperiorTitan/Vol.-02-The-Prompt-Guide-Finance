param(
    [int]$Port = 4175,
    [string]$Root = $PSScriptRoot
)

$ErrorActionPreference = "Stop"

$mimeMap = @{
    ".html"  = "text/html; charset=utf-8"
    ".css"   = "text/css; charset=utf-8"
    ".js"    = "application/javascript; charset=utf-8"
    ".json"  = "application/json; charset=utf-8"
    ".svg"   = "image/svg+xml"
    ".png"   = "image/png"
    ".jpg"   = "image/jpeg"
    ".jpeg"  = "image/jpeg"
    ".webp"  = "image/webp"
    ".pdf"   = "application/pdf"
    ".txt"   = "text/plain; charset=utf-8"
    ".md"    = "text/markdown; charset=utf-8"
    ".woff2" = "font/woff2"
}

$rootFull = [System.IO.Path]::GetFullPath($Root)
$rootPrefix = $rootFull.TrimEnd('\', '/') + [System.IO.Path]::DirectorySeparatorChar
$listener = [System.Net.HttpListener]::new()
$listener.Prefixes.Add("http://127.0.0.1:$Port/")
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Output "Serving $rootFull at http://localhost:$Port/ (local-only, zero outbound)"

$allowedOrigins = @("http://localhost:$Port", "http://127.0.0.1:$Port")

try {
    while ($listener.IsListening) {
        $ctx = $listener.GetContext()
        $req = $ctx.Request
        $res = $ctx.Response

        $res.Headers["X-Content-Type-Options"] = "nosniff"
        $res.Headers["X-Frame-Options"] = "DENY"
        $res.Headers["Referrer-Policy"] = "no-referrer"
        $res.Headers["Permissions-Policy"] = "camera=(), microphone=(), geolocation=()"
        $res.Headers["Content-Security-Policy"] = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'"

        try {
            $rawPath = $req.Url.AbsolutePath

            if ($req.HttpMethod -eq "POST" -and $rawPath -eq "/save-pdf") {
                $origin = $req.Headers["Origin"]
                $secFetchSite = $req.Headers["Sec-Fetch-Site"]
                $localHeader = $req.Headers["X-FPG-Local"]

                $originOk = ($origin -and ($allowedOrigins -contains $origin.TrimEnd('/')))
                $fetchSiteOk = ($secFetchSite -eq "same-origin")
                $tokenOk = ($localHeader -eq "1")

                if (-not ($originOk -and $fetchSiteOk -and $tokenOk)) {
                    $res.StatusCode = 403
                    $msg = [System.Text.Encoding]::UTF8.GetBytes('{"ok":false,"error":"Forbidden: same-origin local request required"}')
                    $res.ContentType = "application/json; charset=utf-8"
                    $res.OutputStream.Write($msg, 0, $msg.Length)
                    $res.OutputStream.Close()
                    continue
                }

                $nameParam = $req.QueryString["name"]
                if (-not $nameParam) { $nameParam = "The-Prompt-Guide-Finance.pdf" }
                $safeName = [System.IO.Path]::GetFileName($nameParam).Trim()
                if ($safeName -notmatch '^The-Prompt-Guide-Finance(-[a-zA-Z0-9]{1,20})?\.pdf$') {
                    $res.StatusCode = 400
                    $res.OutputStream.Close()
                    continue
                }

                $maxBytes = 52428800
                $ms = New-Object System.IO.MemoryStream
                $buf = New-Object byte[] 65536
                $tooLarge = $false
                while (($read = $req.InputStream.Read($buf, 0, $buf.Length)) -gt 0) {
                    if (($ms.Length + $read) -gt $maxBytes) { $tooLarge = $true; break }
                    $ms.Write($buf, 0, $read)
                }
                $pdfBytes = $ms.ToArray()
                $ms.Dispose()

                if ($tooLarge -or $pdfBytes.Length -lt 100) {
                    $res.StatusCode = if ($tooLarge) { 413 } else { 400 }
                    $res.OutputStream.Close()
                    continue
                }

                $magic = [System.Text.Encoding]::ASCII.GetString($pdfBytes, 0, 5)
                if ($magic -ne "%PDF-") {
                    $res.StatusCode = 400
                    $res.OutputStream.Close()
                    continue
                }

                $destPath = [System.IO.Path]::GetFullPath((Join-Path $rootFull $safeName))
                if (-not $destPath.StartsWith($rootPrefix, [System.StringComparison]::OrdinalIgnoreCase)) {
                    $res.StatusCode = 403
                    $res.OutputStream.Close()
                    continue
                }

                [System.IO.File]::WriteAllBytes($destPath, $pdfBytes)
                $res.StatusCode = 200
                $res.ContentType = "application/json; charset=utf-8"
                $json = '{"ok":true,"file":"' + $safeName + '","bytes":' + $pdfBytes.Length + '}'
                $out = [System.Text.Encoding]::UTF8.GetBytes($json)
                $res.OutputStream.Write($out, 0, $out.Length)
                $res.OutputStream.Close()
                continue
            }

            if ($req.HttpMethod -ne "GET" -and $req.HttpMethod -ne "HEAD") {
                $res.StatusCode = 405
                $res.OutputStream.Close()
                continue
            }

            $rel = [System.Uri]::UnescapeDataString($rawPath.TrimStart('/'))
            if ([string]::IsNullOrWhiteSpace($rel)) { $rel = "index.html" }

            # Block NTFS Alternate Data Streams (e.g. serve.ps1::$DATA), wildcards, dotfiles, and traversal
            if ($rel.Contains(":") -or $rel.Contains("*") -or $rel.Contains("?")) {
                $res.StatusCode = 404
                $res.OutputStream.Close()
                continue
            }
            $segments = $rel -split '[\\/]'
            if ($segments | Where-Object { $_ -eq '..' -or $_.StartsWith('.') }) {
                $res.StatusCode = 404
                $res.OutputStream.Close()
                continue
            }

            $fullPath = [System.IO.Path]::GetFullPath((Join-Path $rootFull $rel))
            if (-not $fullPath.StartsWith($rootPrefix, [System.StringComparison]::OrdinalIgnoreCase)) {
                $res.StatusCode = 404
                $res.OutputStream.Close()
                continue
            }

            if (-not (Test-Path -LiteralPath $fullPath -PathType Leaf)) {
                $res.StatusCode = 404
                $res.OutputStream.Close()
                continue
            }

            $ext = [System.IO.Path]::GetExtension($fullPath).ToLowerInvariant()
            if (-not $mimeMap.ContainsKey($ext)) {
                $res.StatusCode = 404
                $res.OutputStream.Close()
                continue
            }

            $ctype = $mimeMap[$ext]
            $bytes = [System.IO.File]::ReadAllBytes($fullPath)
            $res.StatusCode = 200
            $res.ContentType = $ctype
            $res.Headers["Cache-Control"] = "no-cache"
            $res.ContentLength64 = $bytes.Length
            if ($req.HttpMethod -eq "GET") {
                $res.OutputStream.Write($bytes, 0, $bytes.Length)
            }
            $res.OutputStream.Close()
        } catch {
            try { $res.StatusCode = 500; $res.OutputStream.Close() } catch {}
        }
    }
} finally {
    $listener.Stop()
}
