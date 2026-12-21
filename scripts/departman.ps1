# Copies one or more departments' agents from this repo into a project's .claude/agents.
# Departments are defined in departments.json. Existing files are kept unless -Force is given.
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

if ($Liste) {
  foreach ($p in $deps.PSObject.Properties) { Write-Host ("{0}: {1}" -f $p.Name, ($p.Value -join ', ')) }
  return
}
if (-not $Proje -or -not $Departman) { throw 'Give -Proje and -Departman (or -Liste).' }
if (-not (Test-Path $Proje -PathType Container)) { throw "Project folder not found: $Proje" }

# Accept "a,b" as one argument as well as an array.
$names = $Departman | ForEach-Object { $_ -split ',' } | ForEach-Object { $_.Trim() } | Where-Object { $_ }
$agents = @()
foreach ($n in $names) {
  $list = $deps.PSObject.Properties[$n]
  if (-not $list) { throw "Unknown department: $n. Use -Liste." }
  if ($n -eq 'core') { Write-Host 'core is global; skipped.'; continue }
  $agents += $list.Value
}
$agents = $agents | Sort-Object -Unique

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
