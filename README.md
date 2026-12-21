# ekip-gelistirme

Source of truth for the Claude Code agent team that lives in `~/.claude`.

- `agents/`    agent definitions
- `commands/`  slash commands
- `templates/` project templates
- `global/CLAUDE.md` global team rules
- `scripts/kur.ps1` installs this repo into `~/.claude` (takes a dated backup first)
- `docs/` decisions and measurements

The `ekip-haritasi` plugin lives in its own folder: `C:\Users\USER\claude-modlari\ekip-haritasi`.

Plan: see `C:\Users\USER\Claude Code\Fikir 21.12\ekip-iyilestirmeleri.md`.

## Team modes (step 2)

- `hooks/ekip-modu.js` keeps the mode in `~/.claude/state/ekip-modu` (default `orta`).
- `/ekip-baslat [kucuk|orta|buyuk]`, `/ekip-bitir` (mode `kapali`), `/ekip` (show mode), `/prompt` (haiku rewrites a raw request and suggests a mode from S/M/L). The old `/ekip-baslat` is now `/proje-tanit`.
- Tests: `node --test hooks/`
- `kur.ps1` copies the hook but never edits `settings.json`. Register it once by hand:

```json
"UserPromptSubmit": [{ "hooks": [{ "type": "command", "command": "\"C:\\Program Files\\nodejs\\node.exe\" \"C:\\Users\\USER\\.claude\\hooks\\ekip-modu.js\" prompt", "timeout": 10 }] }],
"PreToolUse": [{ "matcher": "Agent|Task", "hooks": [{ "type": "command", "command": "\"C:\\Program Files\\nodejs\\node.exe\" \"C:\\Users\\USER\\.claude\\hooks\\ekip-modu.js\" guard", "timeout": 10 }] }]
```
