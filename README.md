# Claude Code Agent Team

Source of truth for a Claude Code agent team: agent definitions, slash commands, project templates, global
team rules and the hook that switches team modes. The files here are installed into `~/.claude` with
`scripts/kur.ps1`.

The agents, commands and rules are written in Turkish (they instruct agents that talk to a Turkish
speaker). Code, commit messages, pull requests and this documentation are in English.

## How the team works

- **Lazy team.** The main session does the work first. A subagent is called only on evidence: tests fail
  twice, a change touches 3+ files, auth/payment/secret/network-input code is involved. Big (L) jobs ask
  the user before the full flow starts.
- **Core agents are global**, the rest load per project by department (`departments.json`):
  `code-reviewer`, `security-auditor`, `test-engineer`, `debugger`, `git-expert` stay in `~/.claude/agents`.
- **Modes** (`hooks/ekip-modu.js`): `otomatik` (default), `kucuk`, `orta`, `buyuk`, `kapali`. Switch with
  `/ekip-baslat [mode]` and `/ekip-bitir`. The mode is stored per project in `~/.claude/state/ekip-modu.d/`
  and falls back to `~/.claude/state/ekip-modu`. In `kapali` a PreToolUse hook blocks `Agent|Task` calls.
- **Skills by department.** Marketing, video and extra skills live in `~/.claude/skills-depo`; the map is
  `skill-departments.json`.
- **MCP connectors stay off** unless a job needs one: see `docs/mcp-haritasi.md`.

## Layout

| Path | What it holds |
|---|---|
| `agents/` | 46 agent definitions, each with a `model:` tier (haiku, sonnet, opus) |
| `commands/` | slash commands (`/yap`, `/ekip-baslat`, `/ekip-bitir`, `/prompt`, `/proje-tanit`, ...) |
| `departments.json` | agent departments (`core`, `backend`, `frontend`, `devops`, `dokuman`, `strateji`, ...) |
| `skill-departments.json` | skill departments (`pazarlama`, `video`, `ek-skiller`) |
| `global/CLAUDE.md` | global team rules installed to `~/.claude/CLAUDE.md` |
| `templates/` | project `CLAUDE.md` template and the specialist routing tables |
| `hooks/` | `ekip-modu.js` and its tests (`node --test hooks/`) |
| `scripts/` | `kur.ps1` (install), `departman.ps1` (load departments into a project) |
| `docs/` | plans, measurements and reviews (see below) |

## Install and use

PowerShell scripts need the execution-policy flag on this machine.

```powershell
# install core agents, commands, templates, hook and global rules (takes a dated backup first)
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/kur.ps1 -SadeceCekirdek

# load departments into a project (agents and skills)
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/departman.ps1 -Proje C:\path\to\project -Departman backend,pazarlama
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/departman.ps1 -Liste
```

`kur.ps1` never touches `settings.json`, sessions, projects or history. `departman.ps1` validates names,
checks every source before copying and moves overwritten files to a backup folder when `-Force` is used.

## Tests

```powershell
node --test hooks/
```

Covers the mode hook (including per-project modes and write failures) and a consistency check between
`departments.json`, `skill-departments.json`, `agents/*.md`, `commands/*.md` and the team map.

## Documentation

- [`docs/TEAM.md`](docs/TEAM.md): the team report: roster by department, escalation rules, modes, measured results.
- `docs/plan-tembel-ekip.md`: why the team became lazy and how.
- `docs/olcumler.md`: token measurements, step by step (idle context 140,522 to 68,775 tokens).
- `docs/mcp-haritasi.md`: which connector serves which job.
- `docs/v2-inceleme.md` and `docs/v1-v2-karsilastirma.md`: the four-agent review, what changed and what was left.

## Related

The live team map, a Claude Code mod that shows what the team is doing next to the chat, is a separate
project: [claude-code-team-map](https://github.com/eren-goktas/claude-code-team-map).
