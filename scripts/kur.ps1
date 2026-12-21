# Installs this repo into ~/.claude. Takes a dated backup of every file it replaces.
# Never touches settings.json, sessions, projects or history.
# -SadeceCekirdek: install only the core agents (departments.json "core") and move every other
#   repo agent out of ~/.claude/agents into the backup folder. Load departments per project
#   with scripts/departman.ps1.
param([switch]$WhatIf, [switch]$SadeceCekirdek)
$ErrorActionPreference = 'Stop'

$repo   = Split-Path -Parent $PSScriptRoot
$target = Join-Path $env:USERPROFILE '.claude'
$stamp  = Get-Date -Format 'yyyyMMdd-HHmmss-fff'
$backup = Join-Path $target "backups\ekip-$stamp"

$map = @(
  @{ From = 'agents';    To = 'agents' },
  @{ From = 'commands';  To = 'commands' },
  @{ From = 'templates'; To = 'templates' },
  @{ From = 'hooks';     To = 'hooks'; Filter = 'ekip-*.js'; Exclude = '*.test.js' }
)

$core = $null
if ($SadeceCekirdek) {
  $deps = Get-Content (Join-Path $repo 'departments.json') -Raw -Encoding UTF8 | ConvertFrom-Json
  $core = @($deps.core)
}

foreach ($m in $map) {
  $src = Join-Path $repo $m.From
  $dst = Join-Path $target $m.To
  if (-not $WhatIf) { New-Item -ItemType Directory -Force $dst | Out-Null }
  $filter = if ($m.Filter) { $m.Filter } else { '*.md' }
  Get-ChildItem $src -Filter $filter | Where-Object { -not $m.Exclude -or $_.Name -notlike $m.Exclude } | ForEach-Object {
    $out = Join-Path $dst $_.Name
    if ($core -and $m.From -eq 'agents' -and $core -notcontains $_.BaseName) {
      if (Test-Path $out) {
        $bdir = Join-Path $backup $m.To
        Write-Host "$($m.To)/$($_.Name) -> backup (not core)"
        if (-not $WhatIf) { New-Item -ItemType Directory -Force $bdir | Out-Null; Move-Item $out $bdir -Force }
      }
      return
    }
    if (Test-Path $out) {
      $bdir = Join-Path $backup $m.To
      if (-not $WhatIf) { New-Item -ItemType Directory -Force $bdir | Out-Null; Copy-Item $out $bdir }
    }
    Write-Host "$($m.To)/$($_.Name)"
    if (-not $WhatIf) { Copy-Item $_.FullName $out -Force }
  }
}

$g = Join-Path $repo 'global\CLAUDE.md'
$gOut = Join-Path $target 'CLAUDE.md'
if ((Test-Path $gOut) -and -not $WhatIf) { New-Item -ItemType Directory -Force $backup | Out-Null; Copy-Item $gOut $backup }
Write-Host 'CLAUDE.md'
if (-not $WhatIf) { Copy-Item $g $gOut -Force }

Write-Host "Backup: $backup"
