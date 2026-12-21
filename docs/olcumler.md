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

## 2026-12-21 — after step 3 (lazy team, live)

Setup: step 3 (commit 37969d3) installed in `~/.claude`; hook default mode `otomatik`; only the 5 core
agents in `~/.claude/agents`; the scratch project loads the backend department (15 agents) in
`.claude/agents`; 15 claude.ai connectors off (`rea` and a few app servers remain). Fresh side session
on Opus, Pro plan. Same scratch folder and same method as step 2 (`get_usage` before and after each
task, `subagent_tokens` from the task notification). The first user message carried the
`EKİP MODU: otomatik` line.

### Idle context

| Category | Step 2 | Step 3 (start) | Step 3 (after `rea` connected) |
|---|---|---|---|
| MCP tools | 38,376 | 12,575 | 13,372 |
| MCP server instructions | 8,853 | 3,071 | 3,873 |
| System tools | 19,931 | 19,931 | 19,931 |
| System prompt | 10,831 | 10,846 | 10,846 |
| Skills | 9,881 | 9,940 | 9,940 |
| Messages | – | 11,108 | 16,958 |
| **Total** | **140,522** | **71,036** | **78,485** |

The step 3 "Messages" figure includes the task brief and the deferred-tool list that `rea` adds when it
finishes connecting (~5.8k).

### Token use per task

| Task | Flow | Subagent tokens | Main context added | Step 2 for comparison |
|---|---|---|---|---|
| S: `subtract` + 3 tests | main session alone | 0 | +1,237 | `add`: 0 agent, +1,244 main |
| M: `power` + 3 tests (test first, ValueError on negative exponent) | main session alone | 0 | +1,287 | `divide`: 54,355 agent + 6,801 main |
| Multi-file: `stats.py` + `test_stats.py` + `README.md` | main session → `code-reviewer` (evidence gate: 3 files) | 15,725 (3 tool uses, 16.2 s) | +5,483 | `/yap`: 50,718 agent + 7,326 main |

Main-context deltas include the `get_usage` readouts themselves (~0.6k each); the multi-file delta
also includes reading the tail of this file. Tests after each task: 13, 16, 23 passing
(`python -m unittest -v`).

Plan meter (5-hour window): 87% at session start and 87% after all three tasks (the window was
already high from earlier sessions). Weekly: 10% → 10%.

### Findings

- Idle context halved: 140,522 → 71,036 (−49%). Nearly all of it is MCP: tools −25.8k and server
  instructions −5.8k. System tools, system prompt and skills are unchanged (~40.7k fixed floor).
- The M task no longer spawns agents: 0 agent tokens vs 54,355 in step 2, and the main context grows
  +1,287 instead of +6,801. S stays the same (~1.2k).
- The evidence gate fired exactly once, on the 3-file task, with one `code-reviewer` that cost 15,725
  tokens: less than a third of step 2's M or `/yap` flows.
- Rules were followed: the announce line (`Mod: orta · MCP: yok · Bütçe: M ≤80k`) came first, no agent
  ran for S or M, and the reviewer prompt asked for ≤10 lines (it returned ~11, with no file dump).
- The reviewer found no bugs, only missing tests (generators, tuples, floats). The remaining `rea`
  server still adds ~1.6k to categories and ~5.8k of deferred-tool names to messages once connected;
  turning it off where it is not used is the next small saving.

## Step 3b: idle context without `rea` (2026-12-21)

First fresh session after removing `rea` from `~/.claude.json`, measured with `get_usage` on the first
turn (the task message and one note file were already in the context).

| Category | Tokens |
|---|---|
| System tools | 19,931 |
| MCP tools | 12,575 |
| System prompt | 10,853 |
| Messages | 10,710 |
| Skills | 9,940 |
| MCP server instructions | 3,071 |
| **Total** | **70,349** |

- 70,349 vs 71,036 (step 3, before `rea` connected) and 78,485 (with `rea`): `rea` cost ~8.1k and is gone.
- Fixed floor without messages is ~59.6k. Skills (9.9k) are the largest part we control.
- `~/.claude/skills` holds 158 skills; name plus description listing is ~8k tokens (estimate: chars / 4).
  The rest of the 9.9k comes from slash commands and other sources.

### Model switch resets the prompt cache

Switching the model mid-session (Opus to Sonnet) invalidated the prompt cache. The next call rewrote
the whole ~74.5k prefix: ~151k effective tokens (cache write weighted 2x), 46% of the session's
~327k. Pick the model when the session opens and do not change it afterwards.

### Plan meter

5-hour window was already at 8% on the first call (earlier sessions); it reached 17% after about
10 calls, ~2% per call on Opus at ~70k context. Weekly: 12% to 14%.

## Step 4: skills moved to departments (2026-12-21)

64 marketing and video skills moved from `~/.claude/skills` to `~/.claude/skills-depo` (95 global
skills left; backup in `~/.claude/backups/skills-20261221`). `scripts/departman.ps1` copies them into a
project's `.claude/skills` per department (`skill-departments.json`: `pazarlama`, `video`).

Idle context in a fresh session after the move: 69,799 tokens (before: 70,349).

| Category | Before | After |
|---|---|---|
| System tools | 19,931 | 20,045 |
| MCP tools | 12,575 | 12,575 |
| System prompt | 10,853 | 10,772 |
| Messages | 10,710 | 10,114 |
| Skills | 9,940 | 9,953 |
| MCP server instructions | 3,071 | 3,071 |

- The Skills category did not shrink (+13) although the skill list is shorter. The new session's
  transcript shows kept skills (e.g. `pw-coverage`) and no moved ones (e.g. `seo-audit`), so the move
  took effect.
- Hypothesis, not verified: the harness fills a fixed skills budget (~10k) and shortens descriptions to
  fit, so fewer skills means longer descriptions, not fewer tokens. Test: cut the global set much
  further (e.g. ~30 skills) and re-measure; if Skills stays ~9.9k the category is dominated by
  something else (slash commands, plugin skills).

### Step 4b: global skills cut to 30

Moved 64 more skills to `~/.claude/skills-depo` (skill department `ek-skiller`); 30 stay global
(`grill-me`, `handoff`, `zero-hallucination-coder`, `code-to-prd`, `pw*`, `caveman`, `tdd`, debugging,
planning, review and git-worktree skills, `skill-creator`, `find-skills`, `frontend-design`, `research`,
`prompt-master`, `git-guardrails-claude-code`).

| Category | 158 skills | 95 skills | 30 skills |
|---|---|---|---|
| Skills | 9,940 | 9,953 | 8,952 |
| Total idle | 70,349 | 69,799 | 68,575 |

- 158 → 30 global skills saved only ~1k tokens (−10%). The Skills category is not proportional to the
  number of `~/.claude/skills` entries: the hypothesis of a fixed budget is partly right, but the main
  point is that most of the ~9k comes from elsewhere (slash commands such as `/danis`, `/ekip`, built-in
  and plugin skills, `claude-api`, `schedule`, `loop`, ...).
- Total saving this session from skills work: −1.8k of 70.3k. Not worth more skill trimming; the next
  candidates are the app's own tools and MCP tools (32.6k together), mostly outside our control, and
  `~/.claude/commands` (slash commands listed with descriptions).

## Step 5: `claude-artifacts` disabled per project (2026-12-21)

Added `disabledMcpServers: ["claude-artifacts"]` to this project's entry in `~/.claude.json` by hand
(backup: `~/.claude/backups/claude-json-20261221.json`). The server stays `disabled` in a new session.

| Category | Before (30 skills) | After |
|---|---|---|
| System tools | 20,045 | 32,880 |
| MCP tools | 12,575 | 6,596 |
| MCP server instructions | 3,071 | not listed |
| Memory files | not listed | 2,957 |
| System prompt | 10,772 | 10,979 |
| Messages | 9,891 | 9,614 |
| Skills | 8,952 | 9,331 |
| **Total** | **68,575** | **74,713** |

- Total went UP by 6.1k even though MCP tools (−6.0k) and server instructions (−3.1k) shrank.
- System tools grew by 12.8k. Hypothesis, not verified: with fewer MCP tools the app stops deferring the
  other app tools (`ccd_*`, computer-use, chrome) and loads them in full. Memory files (2.9k) are
  probably CLAUDE.md files that were counted elsewhere before; category boundaries moved, so the
  comparison is not exact.
- Conclusion: disabling `claude-artifacts` this way does not save tokens. Revert it.

### Step 5b: cause found

Compared the `deferred_tools_delta` attachments in the two measurement transcripts: with the MCP server
off, the 35 `mcp__claude-artifacts__*` tools disappear and the app's built-in `Artifact`,
`ArtifactComments` and `ArtifactData` tools appear instead (none of them existed in the "before"
session). The built-in `Artifact` tool is loaded eagerly, which explains System tools +12.8k. The
swap happens whenever the artifacts MCP server is off, so there is no way to save tokens by turning it
off. Not measured separately: the exact size of the `Artifact` tool schema.

## Step 6: MCP servers off + 12 global skills (2026-12-21)

Tried `disabledMcpServers` for `plugin:claude-platform:docs`, `claude-in-chrome`, `computer-use` and
`scheduled-tasks`, and cut global skills from 30 to 12 (kept: `grill-me`, `handoff`,
`zero-hallucination-coder`, `code-to-prd`, `pw*`, `caveman`, `code-review`). `~/.claude.json` is back to
no `disabledMcpServers` key for this project (backups in `~/.claude/backups/`).

| Category | 30 skills, all MCP on | After |
|---|---|---|
| System tools | 20,045 | 20,045 |
| MCP tools | 12,575 | 13,133 |
| MCP server instructions | 3,071 | 3,078 |
| System prompt | 10,772 | 10,772 |
| Messages | 9,891 | 10,002 |
| Skills | 8,952 | 7,714 |
| **Total** | **68,575** | **68,013** |

- Only the docs plugin was actually disabled. `scheduled-tasks` stayed connected, and `claude-in-chrome`
  and `computer-use` are not toggled by that key (their tools stay deferred). MCP tools did not drop.
- Skills: 30 → 12 global skills saved 1.2k. This is the only real saving; it was kept.
- Where the floor is: System tools 20k, MCP tools 12.5k, system prompt 10.8k and server instructions 3k
  (~46k) belong to the app; Skills 7.7k is mostly app-provided skills (`anthropic-skills:*`, `claude-api`,
  `dataviz`). Realistic idle context for this setup is ~68k; going lower needs a smaller global
  `CLAUDE.md` (Memory files ~3k, needs approval to install) or app-level changes.

## Step 7: final state (2026-12-21)

30 global skills restored (64 marketing/video skills in departments `pazarlama`/`video`, 64 others in
`ek-skiller`). Global `CLAUDE.md` now holds session discipline rules; routing tables moved to
`~/.claude/templates/uzman-yonlendirme.md` (installed with `scripts/kur.ps1 -SadeceCekirdek`; tests: 6/6).

| Category | Step 3b baseline | Final |
|---|---|---|
| System tools | 20,045 | 20,045 |
| MCP tools | 12,575 | 12,575 |
| System prompt | 10,772 | 10,772 |
| Messages | 9,891 | 10,036 |
| Skills | 8,952 | 8,952 |
| MCP server instructions | 3,071 | 3,356 |
| **Total** | **68,575** | **68,775** |

- Idle context over the day: 140,522 → 68,775 (−51%). Nothing since the MCP and skill work moves it
  further: the CLAUDE.md change is within noise (+200).
- Cost of measuring: the 5-hour plan meter went 8% → 35% during the measurement and experiment
  sessions of this conversation. Idle measurement is not worth a new session each time; use `/context`.
- Open: push and PR for `step2-team-modes`, empty `sosyal-medya` department.

## 2026-12-21 — step 8: skill listing cap, measured directly

Question: is moving 128 skills out of the global folder worth it? Method: `claude -p "/context"` in an empty
project, global skills only (30), then the same with all 128 depot skills copied into the project's
`.claude/skills` (158 in total). Skills row of `/context`:

| Setup | Skills tokens |
|---|---|
| 30 global skills | 9.0k |
| 30 global plus 128 more (158) | 9.9k |

Adding 128 skills costs about +0.9k tokens: the listing is capped by a budget, not proportional to the
count. Moving the skills out was therefore not a token saving. The real trade-off is trigger quality (a
shared budget means shorter descriptions per skill) and noise (marketing and video skills firing on code
work), which this measurement does not cover. Seven development skills were copied back to the global
folder: `dispatching-parallel-agents`, `subagent-driven-development`, `writing-skills`, `diagnosing-bugs`,
`improve-codebase-architecture`, `grilling`, `wayfinder`. Marketing, video and the rest stay per project.
