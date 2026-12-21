# Installs this repo into ~/.claude. Takes a dated backup of every file it replaces.
# Never touches settings.json, sessions, projects or history.
param([switch]$WhatIf)
$ErrorActionPreference = 'Stop'

$repo   = Split-Path -Parent $PSScriptRoot
$target = Join-Path $env:USERPROFILE '.claude'
$stamp  = Get-Date -Format 'yyyyMMdd-HHmmss'
$backup = Join-Path $target "backups\ekip-$stamp"

$map = @(
  @{ From = 'agents';    To = 'agents' },
  @{ From = 'commands';  To = 'commands' },
  @{ From = 'templates'; To = 'templates' },
  @{ From = 'hooks';     To = 'hooks'; Filter = 'ekip-*.js'; Exclude = '*.test.js' }
)

foreach ($m in $map) {
  $src = Join-Path $repo $m.From
  $dst = Join-Path $target $m.To
  New-Item -ItemType Directory -Force $dst | Out-Null
  $filter = if ($m.Filter) { $m.Filter } else { '*.md' }
  Get-ChildItem $src -Filter $filter | Where-Object { -not $m.Exclude -or $_.Name -notlike $m.Exclude } | ForEach-Object {
    $out = Join-Path $dst $_.Name
    if (Test-Path $out) {
      $bdir = Join-Path $backup $m.To
      New-Item -ItemType Directory -Force $bdir | Out-Null
      if (-not $WhatIf) { Copy-Item $out $bdir }
    }
    Write-Host "$($m.To)/$($_.Name)"
    if (-not $WhatIf) { Copy-Item $_.FullName $out -Force }
  }
}

$g = Join-Path $repo 'global\CLAUDE.md'
$gOut = Join-Path $target 'CLAUDE.md'
if (Test-Path $gOut) { New-Item -ItemType Directory -Force $backup | Out-Null; if (-not $WhatIf) { Copy-Item $gOut $backup } }
Write-Host 'CLAUDE.md'
if (-not $WhatIf) { Copy-Item $g $gOut -Force }

Write-Host "Backup: $backup"
