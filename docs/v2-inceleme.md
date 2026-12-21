# Team review and v2 changes (2026-12-21)

Four agents reviewed the team in parallel: `code-reviewer` (agents, hook, scripts, rules),
`security-auditor` (scripts, hook, agent tools), `test-engineer` (consistency test) and a
`general-purpose` researcher (official docs on multi-agent setups). Main session verified each claim
against the files before changing anything.

## Fixed in this change

| Finding (source) | Fix |
|---|---|
| Project `CLAUDE.md` said default mode `orta`, hook and global rules use `otomatik` (reviewer) | Project `CLAUDE.md` now says `otomatik` |
| `ekip-modu.js prompt` printed nothing when the state file could not be written, so the user thought the mode changed (reviewer) | `writeMode` has its own try/catch; the context line is still printed with a warning; new test |
| `departman.ps1` did not validate names, did not check sources up front (partial copies) and `-Force` deleted an existing skill folder without backup (auditor, reviewer) | Names must match `^[a-z0-9][a-z0-9-]*$`; all agent sources checked before copying; `-Force` moves the old copy to `.claude/agents-backup/<stamp>` or `.claude/skills-backup/<stamp>` |
| `kur.ps1` backup folder stamped to the second, two runs in one second collide (auditor) | Stamp includes milliseconds |
| `agent-builder` had `WebFetch` and `Write` together: prompt injection from a web page could write a persistent agent file (auditor) | `WebFetch` removed from `agent-builder` |
| `git-expert` (core, rewrites history) ran on haiku and overlapped `devops` (reviewer) | `git-expert` is sonnet; `devops` description no longer claims git |
| Global rule recommends `zero-hallucination-coder` for language specialists but 11 of them had no `Skill` tool (reviewer) | `Skill` added to java, go, rust, cpp, php, swift, android, flutter, sql, hdl and shell specialists |
| Commands `/yap /hata /danis /oneri /agent-yap` needed agents that are not installed in core-only mode and ignored `kapali` mode (reviewer) | Each command starts with a check: stop in `kapali`, and suggest the department to load if the agent is missing |
| `.gitignore` covered only `.env` (auditor) | Added `.env.*`, `*.pem`, `*.key`, `*.pfx`, `credentials*.json`, `backups/` |
| `hdl-dev` sat in the `ogrenme` department (reviewer) | Moved to `backend` |
| No automated check that departments, agents and commands agree (test-engineer) | `hooks/ekip-tutarlilik.test.js`: 4 checks. `node --test hooks/`: 11 pass |

## Deferred (not done on purpose)

- **Mode is one global file** (`~/.claude/state/ekip-modu`). `/ekip-bitir` in one session blocks agents in
  all concurrent sessions. A per-project or per-session key is a larger change; needs the hook input
  (`session_id`, `cwd`) checked first.
- **Announce line mixes size and mode** (`Mod: <kucuk|orta|buyuk>` in `global/CLAUDE.md` versus hook modes
  `otomatik`/`kapali`). Renaming it touches the hook text and tests; low value.
- **`guard` fails open** on any hook error. Kept: a broken hook must never block the user. Documented in
  the hook header. `EKIP_MODU_FILE` env var is also kept (tests use it).
- **Routing agents overlap** (`dispatcher`, `orchestrator`, `language-router`). Merge `language-router` into
  `dispatcher` later; `/hata` still calls it.
- **Description budget.** Research: agent descriptions over 15k tokens warn at startup; skill descriptions
  are listed on every turn, and `disable-model-invocation: true` removes a manual-only skill from the
  listing. Not applied: `handoff`, `grill-me` and `pw*` are triggered by name from the rules. Measure
  with `/doctor` before touching.
- **Backup retention.** `kur.ps1` and `departman.ps1` keep every backup; add a "keep last N" later.

## Research notes (official docs; marked unverified where the source did not say)

- Scope each agent to one task kind; start simple. No official agent-count limit.
- Write `description` as "Use when <trigger>"; add "use proactively" only for gate agents.
- Subagents can nest to 3 layers by default; `CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH=1` flattens it.
- Anthropic measured ~4x tokens for agents and ~15x for multi-agent versus chat (research use case; for
  coding this is unverified). This supports the lazy escalation rule.
- Sources: code.claude.com/docs/en/sub-agents, code.claude.com/docs/en/skills,
  anthropic.com/engineering/multi-agent-research-system, anthropic.com/engineering/building-effective-agents.
