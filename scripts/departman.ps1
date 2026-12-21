# Copies one or more departments' agents from this repo into a project's .claude/agents,
# and their skills from ~/.claude/skills-depo into the project's .claude/skills.
# Agent departments: departments.json. Skill departments: skill-departments.json. Existing files are kept unless -Force is given.
# Usage: scripts/departman.ps1 -Proje C:\path\to\project -Departman backend,dokuman [-Force] [-WhatIf]
#        scripts/departman.ps1 -Liste
param(
  [string]$Proje,
  [string[]]$Departman,
  [switch]$Force,
  [switch]$WhatIf,
  [switch]$Liste
)
$ErrorActionPreference = 'Stop'

$repo = Split-Path -Parent $PSScriptRoot
$deps = Get-Content (Join-Path $repo 'departments.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$skillDeps = Get-Content (Join-Path $repo 'skill-departments.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$depo = Join-Path $HOME '.claude\skills-depo'

if ($Liste) {
  foreach ($p in $deps.PSObject.Properties) { Write-Host ("{0}: {1}" -f $p.Name, ($p.Value -join ', ')) }
  foreach ($p in $skillDeps.PSObject.Properties) { Write-Host ("{0} (skills): {1} skills" -f $p.Name, @($p.Value).Count) }
  return
}
if (-not $Proje -or -not $Departman) { throw 'Give -Proje and -Departman (or -Liste).' }
if (-not (Test-Path $Proje -PathType Container)) { throw "Project folder not found: $Proje" }

# Accept "a,b" as one argument as well as an array.
$names = $Departman | ForEach-Object { $_ -split ',' } | ForEach-Object { $_.Trim() } | Where-Object { $_ }
$agents = @()
$skills = @()
foreach ($n in $names) {
  $list = $deps.PSObject.Properties[$n]
  $sk = $skillDeps.PSObject.Properties[$n]
  if (-not $list -and -not $sk) { throw "Unknown department: $n. Use -Liste." }
  if ($n -eq 'core') { Write-Host 'core is global; skipped.'; continue }
  if ($list) { $agents += $list.Value }
  if ($sk) { $skills += $sk.Value }
}
$agents = @($agents | Sort-Object -Unique)
$skills = @($skills | Sort-Object -Unique)

$dst = Join-Path $Proje '.claude\agents'
if (-not $WhatIf) { New-Item -ItemType Directory -Force $dst | Out-Null }
foreach ($a in $agents) {
  $src = Join-Path $repo "agents\$a.md"
  $out = Join-Path $dst "$a.md"
  if ((Test-Path $out) -and -not $Force) { Write-Host "keep  $a (exists)"; continue }
  Write-Host "copy  $a"
  if (-not $WhatIf) { Copy-Item $src $out -Force }
}
Write-Host "Target: $dst"

if ($skills.Count -gt 0) {
  $sdst = Join-Path $Proje '.claude\skills'
  if (-not $WhatIf) { New-Item -ItemType Directory -Force $sdst | Out-Null }
  foreach ($k in $skills) {
    $src = Join-Path $depo $k
    $out = Join-Path $sdst $k
    if (-not (Test-Path $src -PathType Container)) { Write-Host "miss  $k (not in $depo)"; continue }
    if ((Test-Path $out) -and -not $Force) { Write-Host "keep  skill $k (exists)"; continue }
    Write-Host "copy  skill $k"
    if (-not $WhatIf) { if (Test-Path $out) { Remove-Item $out -Recurse -Force }; Copy-Item $src $out -Recurse -Force }
  }
  Write-Host "Skills target: $sdst"
}
