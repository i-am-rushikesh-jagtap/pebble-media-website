# Generate reel poster frames with ffmpeg (run when ffmpeg is installed)
# Output: public/reels/posters/*.webp

$ErrorActionPreference = "Stop"
$root = Join-Path $PSScriptRoot "..\public\reels"
$posters = Join-Path $root "posters"
New-Item -ItemType Directory -Force -Path $posters | Out-Null

$map = @{
  "70-30.mov" = "70-30.webp"
  "boldfit.mov" = "boldfit.webp"
  "chebel.mov" = "chebel.webp"
  "go-zero.m4v" = "go-zero.webp"
  "gudgum.m4v" = "gudgum.webp"
  "not-funny.mov" = "not-funny.webp"
  "superyou.m4v" = "superyou.webp"
  "two-brothers.mp4" = "two-brothers.webp"
}

foreach ($entry in $map.GetEnumerator()) {
  $input = Join-Path $root $entry.Key
  $output = Join-Path $posters $entry.Value
  if (-not (Test-Path $input)) { Write-Warning "Missing: $input"; continue }
  ffmpeg -y -ss 00:00:01 -i $input -frames:v 1 -q:v 80 $output
  Write-Host "Created $($entry.Value)"
}
