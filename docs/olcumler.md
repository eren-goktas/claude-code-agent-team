# Measurements

## 2026-12-21 — static (before installing step 1)

| | Before | After (repo) |
|---|---|---|
| Agents with an explicit `model:` | 1 / 45 | 45 / 45 |
| Agents on Opus (inherited or explicit) | 44 | 4 (advisor, orchestrator, security-auditor, algorithm-optimizer) |
| Agents on Sonnet | 1 (dispatcher) | 35 |
| Agents on Haiku | 0 | 6 (dispatcher, language-router, docs-writer, git-expert, excel-reporter, project-manager) |
| Dispatcher hop | every vague or multi-step request | only `/yap` |
| Orchestrator hop | every multi-step request | only L-size work |

Not measured yet: real token use. Plan: run the same 3 sample tasks before and after install
(one S edit, one M feature, one `/yap` request) and note session usage here.
