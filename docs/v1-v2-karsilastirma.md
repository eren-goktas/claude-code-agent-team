# v1 vs v2 comparison and merged v3 (2026-12-21)

v1 = tag `v1` (commit `42e9ac8`, before the v2 review PR). v2 = `main` after PR #4. Same machine, same
files; the old version was exported with `git archive` into a temp folder and run next to the new one.

## Measured differences

| Check | v1 | v2 |
|---|---|---|
| Hook when the state file cannot be written | prints nothing; mode line missing | prints the mode line plus a warning |
| `departman.ps1` with a department that lists a missing agent | copies 1 agent, then errors (partial copy left) | errors first, copies 0 |
| `departman.ps1 -Force` over a locally edited file | edit is lost | old file moved to `.claude/agents-backup/<stamp>` |
| Static size: agent descriptions | 7,023 chars | 7,008 chars |
| Static size: command files | 7,919 chars | 8,937 chars (+1,018, about 250 tokens, loaded only when a command runs) |
| Static size: global `CLAUDE.md` | 4,320 chars | 4,320 chars |
| Automated tests | 6 | 11 |

Not compared on purpose: live token cost of the same task under both versions. The changes between v1
and v2 do not touch the main-session path (S and M tasks) or the `code-reviewer` path, so a live A/B
would measure noise. Only `git-expert` runs on a pricier model now (haiku to sonnet).

## What v3 keeps, adds and leaves

- Keeps everything from v2; nothing in v1 was better except being 1,018 chars smaller in command files.
- Adds **per-project mode**: `ekip-modu.js` stores the mode in `~/.claude/state/ekip-modu.d/<hash of cwd>`;
  a project without its own file falls back to the old global file; `EKIP_MODU_FILE` still forces one file
  (tests). `/ekip-bitir` in one project no longer stops agents in other open sessions. Two new tests; 13 pass.
- Adds `social-media` to the live team map (`ekip-haritasi`, branch Operasyon) and bumps its agent-count
  test from 45 to 46. That project has no test runner installed here, so the map change is **not run**;
  backup in `C:\Users\USER\claude-modlari\ekip-haritasi-yedek-20261221`. The installed plugin copy under
  `~/.claude/plugins/cache` was not touched.
- Tag `v1` stays for rollback: `git checkout v1`.
- Still open: merge `language-router` into `dispatcher`, announce-line wording (size vs mode), backup
  retention, measuring skill listing cost with `/doctor`.
