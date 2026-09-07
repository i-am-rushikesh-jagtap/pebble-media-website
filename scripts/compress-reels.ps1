# Compress reel masters into web-optimized H.264 MP4s WITH audio.
# Prefers public/reels/masters/ when present, else local .mov/.m4v/.mp4.
# Usage: npm run reels:compress

$ErrorActionPreference = "Continue"
$root = Split-Path -Parent $PSScriptRoot
$reelsDir = Join-Path $root "public\reels"
$mastersDir = Join-Path $reelsDir "masters"

if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) {
  Write-Error "ffmpeg not found. Install ffmpeg and retry."
  exit 1
}

$searchDirs = @()
if (Test-Path $mastersDir) { $searchDirs += $mastersDir }
$searchDirs += $reelsDir

$all = @()
foreach ($dir in $searchDirs) {
  $all += @(Get-ChildItem $dir -File -ErrorAction SilentlyContinue | Where-Object {
    $_.Extension -match '\.(mov|m4v|mp4)$' -and $_.Name -notmatch '\.web\.tmp\.mp4$'
  })
}

# One source per basename — prefer masters dir, then .mov > .m4v > .mp4, then largest
$sources = @($all | Group-Object { [System.IO.Path]::GetFileNameWithoutExtension($_.Name) } | ForEach-Object {
  $_.Group | Sort-Object {
    $inMasters = if ($_.DirectoryName -eq $mastersDir) { 0 } else { 1 }
    $extRank = switch ($_.Extension.ToLower()) {
      ".mov" { 0 }
      ".m4v" { 1 }
      default { 2 }
    }
    "{0}-{1}" -f $inMasters, $extRank
  }, { -$_.Length } | Select-Object -First 1
})

if ($sources.Count -eq 0) {
  Write-Host "No reel sources found"
  exit 0
}

Write-Host "Compressing $($sources.Count) reels to 720p H.264 MP4 (with audio, faststart)"
Write-Host ""

foreach ($src in $sources) {
  $base = [System.IO.Path]::GetFileNameWithoutExtension($src.Name)
  $dest = Join-Path $reelsDir ($base + ".mp4")
  $temp = Join-Path $reelsDir ($base + ".web.tmp.mp4")
  $errLog = Join-Path $reelsDir ($base + ".ffmpeg.err.log")
  $outLog = Join-Path $reelsDir ($base + ".ffmpeg.out.log")
  $inMb = [math]::Round($src.Length / 1MB, 1)

  Write-Host ">> $base from $($src.Name) ($inMb MB) ..."

  $ffArgs = @(
    "-y", "-i", $src.FullName,
    "-vf", "scale=720:-2:flags=lanczos",
    "-c:v", "libx264", "-profile:v", "main", "-level", "4.0",
    "-pix_fmt", "yuv420p", "-crf", "28", "-preset", "medium",
    "-c:a", "aac", "-b:a", "128k", "-ac", "2",
    "-movflags", "+faststart",
    $temp
  )

  $proc = Start-Process -FilePath "ffmpeg" -ArgumentList $ffArgs -Wait -PassThru -NoNewWindow `
    -RedirectStandardError $errLog -RedirectStandardOutput $outLog

  if ($null -eq $proc -or $proc.ExitCode -ne 0 -or -not (Test-Path $temp)) {
    Write-Host "   retry without audio (source may have no audio track)..."
    $ffArgsNoAudio = @(
      "-y", "-i", $src.FullName,
      "-vf", "scale=720:-2:flags=lanczos",
      "-c:v", "libx264", "-profile:v", "main", "-level", "4.0",
      "-pix_fmt", "yuv420p", "-crf", "28", "-preset", "medium",
      "-an", "-movflags", "+faststart",
      $temp
    )
    $proc = Start-Process -FilePath "ffmpeg" -ArgumentList $ffArgsNoAudio -Wait -PassThru -NoNewWindow `
      -RedirectStandardError $errLog -RedirectStandardOutput $outLog
  }

  if ($null -eq $proc -or $proc.ExitCode -ne 0 -or -not (Test-Path $temp)) {
    Write-Warning "Failed: $($src.Name) - see $errLog"
    Remove-Item $temp -ErrorAction SilentlyContinue
    continue
  }

  Move-Item -Force $temp $dest
  Remove-Item $errLog, $outLog -ErrorAction SilentlyContinue

  $outMb = [math]::Round((Get-Item $dest).Length / 1MB, 1)
  $hasAudio = ffprobe -v error -select_streams a:0 -show_entries stream=codec_name -of csv=p=0 $dest 2>$null
  if ($hasAudio) {
    Write-Host "   -> $base.mp4 ($outMb MB, audio=$hasAudio)"
  } else {
    Write-Host "   -> $base.mp4 ($outMb MB, no audio track)"
  }
  Write-Host ""
}

Write-Host "Done."
Get-ChildItem $reelsDir -File -Filter *.mp4 | ForEach-Object {
  $mb = [math]::Round($_.Length / 1MB, 1)
  Write-Host ("{0}`t{1} MB" -f $_.Name, $mb)
}
