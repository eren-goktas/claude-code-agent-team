# Plan: lazy team (step 3)

Date: 2026-12-21. Agreed with the user on a voice call after the step 2 measurements.

## Why

Step 2 measurements (`docs/olcumler.md`):

- An S edit in the main session added ~1.2k tokens. The same size of work through agents cost ~50k.
- Every subagent pays a fixed start of 16k–35k tokens. The dispatcher paid 16k with zero tool calls.
- An idle session already carries ~140k tokens. MCP tools and instructions are ~47k of that.

So the cheapest worker is the main session, and the cheapest agent is the one never started.

## Rules

1. **Entry point.** Every user message counts as a prompt. No `/prompt` or dispatcher hop is needed.
   The main session sizes the work itself and announces it in one line before acting:
   `Mod: <kucuk|orta|buyuk> · MCP: <yok|names> · Bütçe: <S ≤20k | M ≤80k | L ask>`.
2. **Lazy by default.** The main session is the generalist of every department. It starts every job
   itself, with no agent.
3. **Evidence gate.** A specialist is called only on evidence, and only one, from the relevant department:
   - tests still fail after 2 tries → the department's specialist (or `debugger`)
   - the change touches 3+ files → `code-reviewer` after the change
   - auth, payments, secrets, user input to files/network → `security-auditor`
   - L work (many files, data deletion, release) → ask the user before the full flow
   When escalating, say why in one line: `Orta'ya çıkıyorum: testler 2 kez geçmedi`.
4. **Short hand-back.** Agents return a summary of at most ~10 lines, not file dumps.
5. **Budget.** If a job is about to pass its budget line, stop and ask.
6. **MCP off by default.** All claude.ai connectors stay off. When a job needs one, the main session
   names it in the announce line, turns it on (`set_session_connector_enabled`), uses it on the next
   turn and turns it off when done. Map: `docs/mcp-haritasi.md`.

## Departments

A small common core sits in `~/.claude/agents`. Each project loads only the departments it needs into
its own `.claude/agents`. Fewer agents listed means a shorter Agent tool description in every request
and an easier pick. Source of truth: `departments.json`.

| Department | Agents |
|---|---|
| core (global) | code-reviewer, security-auditor, test-engineer, debugger, git-expert |
| backend | backend-dev, python-dev, csharp-dev, java-dev, go-dev, rust-dev, cpp-dev, php-dev, typescript-dev, sql-dev, db-architect, api-designer, performance-engineer, algorithm-optimizer, refactorer |
| frontend | frontend-dev, typescript-dev, ux-designer, swift-dev, android-dev, flutter-dev |
| veri-ai | data-analyst, excel-reporter, ml-engineer, python-dev, sql-dev |
| devops | devops, shell-dev |
| dokuman | docs-writer, portfolio-writer, codebase-onboarder, requirements-analyst |
| strateji | advisor, orchestrator, project-manager, idea-scout, researcher |
| ogrenme | academic-tutor, career-coach, hdl-dev |
| meta | agent-builder, dispatcher, language-router |
| sosyal-medya | none yet; to be built with agent-builder (uses the vidIQ connector) |

## Steps

1. Hook: new default mode `otomatik` carrying rules 1–6. `kucuk`/`orta`/`buyuk`/`kapali` stay as manual overrides.
2. Global `CLAUDE.md`: replace the routing, mode and standard-flow sections with the lazy-team rules.
3. `departments.json`, `scripts/departman.ps1` (copies a department into a project), and a
   `kur.ps1 -SadeceCekirdek` switch that keeps only the core in `~/.claude/agents` (with backup).
4. `docs/mcp-haritasi.md`: job type → connector.
5. Install (needs approval), turn all claude.ai connectors off (needs approval), then re-run the
   S / M / `/yap` sample tasks and record "after step 3" in `docs/olcumler.md`.

## Risks

- The hook cannot enforce the evidence gate; the main session must follow it.
- The main session does more work itself, so its context fills faster.
- Turning connectors off is an account setting and affects other sessions.
