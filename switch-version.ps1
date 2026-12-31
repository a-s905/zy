param(
  [string]$Version = '',
  [switch]$List
)
$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
git fetch --tags --quiet
if ($List -or -not $Version) {
  Write-Host '可用版本：'
  git tag -l 'v*' | Sort-Object { [version]($_ -replace '^v', '') } | ForEach-Object { Write-Host "  $_" }
  Write-Host '用法：.\switch-version.ps1 -Version 1.3.0'
  exit 0
}
$tag = if ($Version -like 'v*') { $Version } else { "v$Version" }
$exists = git tag -l $tag
if (-not $exists) { throw "版本 $tag 不存在，用 -List 查看可用版本" }
git checkout --quiet $tag
Write-Host "已切换到 $tag（ detached HEAD ）。"
Write-Host '请在 DSH 插件页把 dsh-xlnv 关闭再开启，或重启 DSH 生效。'
Write-Host '回到最新：git checkout main'
