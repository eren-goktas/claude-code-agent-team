# Builds docs/katalog.md: one searchable catalog of active skills, depot skills and agents.
# Reads departments.json, skill-departments.json and SKILL.md frontmatter. Read-only on sources.
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$active = Join-Path $HOME '.claude\skills'
$depo = Join-Path $HOME '.claude\skills-depo'
$skillDept = Get-Content (Join-Path $root 'skill-departments.json') -Raw | ConvertFrom-Json
$agentDept = Get-Content (Join-Path $root 'departments.json') -Raw | ConvertFrom-Json

$deptOf = @{}
foreach ($p in $skillDept.PSObject.Properties) { foreach ($n in $p.Value) { $deptOf[$n] = $p.Name } }

function Get-Desc([string]$file) {
  $lines = Get-Content $file -TotalCount 40 -Encoding UTF8
  $i = 0
  while ($i -lt $lines.Count -and $lines[$i] -notmatch '^description:\s*(.*)$') { $i++ }
  if ($i -ge $lines.Count) { return '' }
  $d = $Matches[1].Trim()
  if ($d -match '^[>|][+-]?$' -or $d -eq '') {
    $parts = @()
    for ($j = $i + 1; $j -lt $lines.Count -and $lines[$j] -match '^\s+\S'; $j++) { $parts += $lines[$j].Trim() }
    $d = $parts -join ' '
  }
  $d = $d.Trim('"').Trim("'")
  $d = $d -replace '\|', '/'
  if ($d.Length -gt 140) { $d = $d.Substring(0, 137) + '...' }
  return $d
}

$rows = New-Object System.Collections.Generic.List[string]
$seen = @{}
$bt = [char]96
foreach ($loc in @(@{Path=$active; Tag='aktif'}, @{Path=$depo; Tag='depo'})) {
  Get-ChildItem $loc.Path -Directory | Sort-Object Name | ForEach-Object {
    $f = Join-Path $_.FullName 'SKILL.md'
    if (-not (Test-Path $f) -or $seen.ContainsKey($_.Name)) { return }
    $seen[$_.Name] = $true
    $dept = if ($deptOf.ContainsKey($_.Name)) { $deptOf[$_.Name] } else { '-' }
    $rows.Add("| $($_.Name) | $($loc.Tag) | $dept | $(Get-Desc $f) | $bt/$($_.Name)$bt |")
  }
}

$agentRows = New-Object System.Collections.Generic.List[string]
foreach ($p in $agentDept.PSObject.Properties) { foreach ($n in $p.Value) { $agentRows.Add("| $n | $($p.Name) |") } }

$out = @()
$out += '# Katalog'
$out += ''
$out += 'Otomatik uretilir: `scripts/katalog.ps1`. Elle duzenleme.'
$out += ''
$out += '## Kullanim kurali'
$out += '- Kullanici bir is soylediginde ana oturum once buraya bakar.'
$out += '- Uygun skill `depo` ise `~/.claude/skills-depo/<ad>` klasoru `~/.claude/skills/<ad>` altina KOPYALANIR (tasinmaz, silinmez), sonra kullanilir.'
$out += '- Uzman agent yalnizca kanit kapisi gerektirirse cagrilir.'
$out += ''
$out += '## Skill''ler'
$out += "| Ad | Durum | Departman | Ne ise yarar | Cagir |"
$out += "|---|---|---|---|---|"
$out += $rows
$out += ''
$out += '## Agent departmanlari'
$out += '| Agent | Departman |'
$out += '|---|---|'
$out += $agentRows
$docs = Join-Path $root 'docs'
Set-Content -Path (Join-Path $docs 'katalog.md') -Value ($out -join "`n") -Encoding utf8
"skills: $($rows.Count), agents: $($agentRows.Count)"

# Compact one-line-per-skill list for Ctrl+F lookup in chat: docs/skill-listesi.md
$list = @('# Skill listesi (ad, durum, aciklama)', '')
foreach ($r in $rows) {
  $c = $r.Trim('|').Split('|')
  $name = $c[0].Trim(); $state = $c[1].Trim()
  $desc = ($c[3..($c.Count - 2)] -join '|').Trim()
  if ($desc.Length -gt 110) { $desc = $desc.Substring(0, 107) + '...' }
  $list += "/$name [$state] - $desc"
}
Set-Content -Path (Join-Path $docs 'skill-listesi.md') -Value ($list -join "`n") -Encoding utf8
