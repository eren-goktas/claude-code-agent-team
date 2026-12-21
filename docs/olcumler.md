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

## 2026-12-21 — after step 2 (live, one session)

Setup: step 2 installed in `~/.claude`; main session on Opus, Pro plan. Sample tasks ran in a scratch
folder (`calc.py` + `test_calc.py`, unittest), not in this repo. Sources: `subagent_tokens` from each
agent's task notification; main-session context from the app's usage readout (`get_usage`) before and
after each task. No "before step 1" run exists, so this is a first baseline, not a before/after diff.

### Commands (live check)

| Check | Result |
|---|---|
| `EKİP MODU:` line on every user message | yes (`orta` by default; state file absent until first switch) |
| `/ekip` | reports the line, nothing else |
| `/ekip-baslat kucuk` | mode `kucuk`, state file says `kucuk` |
| `/ekip-bitir` | mode `kapali` |
| Guard while `kapali` | Agent call blocked: `Ekip kapalı (/ekip-bitir). Alt agent başlatma; işi ana oturumda yap. Açmak için: /ekip-baslat [kucuk\|orta\|buyuk]` |
| `/prompt <request>` | prompt + size S + suggests `kucuk`; ran on haiku |
| `/proje-tanit` | no root `CLAUDE.md` existed, created one from the template |
| `/ekip-baslat orta` | back to `orta` |

### Token use per task

| Task | Flow | Subagent tokens | Main context added | Wall time (agents) |
|---|---|---|---|---|
| S: `add` + 3 tests | main session alone | 0 | +1,244 | – |
| M: `divide` + 3 tests (test first) | python-dev → code-reviewer | 34,723 + 19,632 = 54,355 | +6,801 | 11.1 s + 5.0 s |
| `/yap`: `multiply` + 4 tests | dispatcher → python-dev | 16,024 + 34,694 = 50,718 | +7,326 | 6.7 s + 10.0 s |

Plan meter (5-hour window): 52% at session start, 56% before the S task, 56% after M, 61% after `/yap`.
Weekly: 7% → 8%.

### Findings

- An S edit in the main session costs about 40x fewer tokens than the same-size edit through agents.
- Each subagent starts at roughly 16k–35k tokens even for a 2-line change (dispatcher with 0 tool
  uses: 16k). The fixed start cost dominates small tasks.
- `/yap` on an S-size request still pays the dispatcher hop (16k) and lands on one specialist. It is
  about as costly as the full M flow. For small work, direct routing or `/ekip-baslat kucuk` is cheaper.
- The main session carries ~140k tokens before any work (MCP tools 38k, system tools 20k, MCP server
  instructions 9k, skills 10k, system prompt 11k). Every turn re-reads this, so trimming unused MCP
  connectors is likely the next biggest saving.
