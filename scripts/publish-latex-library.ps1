param(
    [string]$SourceRepository = (Join-Path $PSScriptRoot '..\..\LaTeXfiles')
)

$ErrorActionPreference = 'Stop'
$sourceRoot = (Resolve-Path -LiteralPath $SourceRepository).Path
$converter = Get-Command quarto -ErrorAction Stop
$repositoryFiles = @(& git -C $sourceRoot ls-files -co --exclude-standard)
if ($LASTEXITCODE -ne 0) {
    throw "Unable to list files in the LaTeX repository: $sourceRoot"
}

$texFiles = @($repositoryFiles | Where-Object { [IO.Path]::GetExtension($_) -ieq '.tex' })
$imageFiles = @(
    $repositoryFiles | Where-Object {
        [IO.Path]::GetExtension($_).ToLowerInvariant() -in @('.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp')
    }
)

if ($texFiles.Count -eq 0) {
    throw "No TeX sources were found in $sourceRoot"
}

$convertedCount = 0
$failedConversions = [Collections.Generic.List[string]]::new()
$unresolvedImageReferences = [Collections.Generic.List[string]]::new()

function Embed-HtmlImages([string]$HtmlPath, [string]$RelativeSourcePath) {
    $htmlDirectory = Split-Path -Parent $HtmlPath
    $content = Get-Content -LiteralPath $HtmlPath -Raw
    $images = [regex]::Matches($content, '<img\b[^>]*\bsrc="([^"]+)"', 'IgnoreCase')

    foreach ($image in $images) {
        $originalSource = $image.Groups[1].Value
        $source = [Net.WebUtility]::HtmlDecode($originalSource)
        if ($source -match '^(https?:|data:)') {
            continue
        }

        $decodedSource = [Uri]::UnescapeDataString($source)
        $localPath = [IO.Path]::GetFullPath((Join-Path $htmlDirectory $decodedSource.Replace('/', [IO.Path]::DirectorySeparatorChar)))
        $sourcePrefix = $sourceRoot.TrimEnd([IO.Path]::DirectorySeparatorChar) + [IO.Path]::DirectorySeparatorChar
        if (-not $localPath.StartsWith($sourcePrefix, [StringComparison]::OrdinalIgnoreCase)) {
            $unresolvedImageReferences.Add("$RelativeSourcePath => $source")
            continue
        }

        if (-not (Test-Path -LiteralPath $localPath -PathType Leaf)) {
            $imageName = [IO.Path]::GetFileName($decodedSource)
            $candidates = @(
                $imageFiles | Where-Object { [IO.Path]::GetFileName($_) -ieq $imageName } |
                    ForEach-Object { Join-Path $sourceRoot $_ }
            )
            if ($candidates.Count -gt 1) {
                $sourceSuffix = $decodedSource.Replace('/', '\').TrimStart('\')
                $suffixMatches = @($candidates | Where-Object {
                    $_.Substring($sourceRoot.Length + 1).EndsWith($sourceSuffix, [StringComparison]::OrdinalIgnoreCase)
                })
                if ($suffixMatches.Count -gt 0) {
                    $candidates = $suffixMatches
                }
            }

            if ($candidates.Count -ne 1) {
                $unresolvedImageReferences.Add("$RelativeSourcePath => $source")
                continue
            }
            $localPath = $candidates[0]
        }

        $mimeType = switch ([IO.Path]::GetExtension($localPath).ToLowerInvariant()) {
            '.png' { 'image/png' }
            '.jpg' { 'image/jpeg' }
            '.jpeg' { 'image/jpeg' }
            '.gif' { 'image/gif' }
            '.svg' { 'image/svg+xml' }
            '.webp' { 'image/webp' }
            default { 'application/octet-stream' }
        }
        $base64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes($localPath))
        $content = $content.Replace($originalSource, "data:$mimeType;base64,$base64")
    }

    Set-Content -LiteralPath $HtmlPath -Value $content -Encoding UTF8
}

foreach ($relativePath in $texFiles) {
    $windowsPath = $relativePath.Replace('/', [IO.Path]::DirectorySeparatorChar)
    $texPath = Join-Path $sourceRoot $windowsPath
    $htmlPath = [IO.Path]::ChangeExtension($texPath, '.html')
    $tempHtmlPath = "$htmlPath.tmp"
    $texDirectory = Split-Path -Parent $texPath
    $texFileName = Split-Path -Leaf $texPath
    $title = [IO.Path]::GetFileNameWithoutExtension($texPath)

    if ((Get-Item -LiteralPath $texPath).Length -eq 0) {
        if (Test-Path -LiteralPath $htmlPath -PathType Leaf) {
            Remove-Item -LiteralPath $htmlPath -Force
        }
        $failedConversions.Add($relativePath)
        continue
    }

    Push-Location -LiteralPath $texDirectory
    try {
        & $converter.Source pandoc `
            --from=latex `
            --to=html5 `
            --mathjax `
            --standalone `
            "-M" "title=$title" `
            "--output=$tempHtmlPath" `
            $texFileName
        $conversionExitCode = $LASTEXITCODE
    }
    finally {
        Pop-Location
    }

    if ($conversionExitCode -ne 0 -or -not (Test-Path -LiteralPath $tempHtmlPath -PathType Leaf)) {
        $failedConversions.Add($relativePath)
        if (Test-Path -LiteralPath $htmlPath -PathType Leaf) {
            Remove-Item -LiteralPath $htmlPath -Force
        }
        if (Test-Path -LiteralPath $tempHtmlPath -PathType Leaf) {
            Remove-Item -LiteralPath $tempHtmlPath -Force
        }
        continue
    }

    Embed-HtmlImages -HtmlPath $tempHtmlPath -RelativeSourcePath $relativePath
    Move-Item -LiteralPath $tempHtmlPath -Destination $htmlPath -Force
    $convertedCount++
}

Write-Output "Generated $convertedCount HTML conversions from $($texFiles.Count) TeX sources in $sourceRoot."

if ($failedConversions.Count -gt 0) {
    Write-Warning "$($failedConversions.Count) TeX sources could not be converted (empty source files or converter errors):"
    $failedConversions | ForEach-Object { Write-Warning "  $_" }
}

if ($unresolvedImageReferences.Count -gt 0) {
    Write-Warning "$($unresolvedImageReferences.Count) HTML image references could not be embedded:"
    $unresolvedImageReferences | ForEach-Object { Write-Warning "  $_" }
}
