# The team

A lazy, evidence-driven team of 46 Claude Code agents. The main session does the work first; a specialist is called only when there is a reason. This page describes who is on the team, how work escalates and how it is kept cheap.

## At a glance

| | |
|---|---|
| Agents | 46 (37 on sonnet, 5 on haiku, 4 on opus) |
| Always installed | 5 core agents |
| Departments | 9 agent departments, 3 skill departments |
| Modes | `otomatik` (default), `kucuk`, `orta`, `buyuk`, `kapali` |
| Idle context | 68.8k tokens, down from 140.5k |
| Tests | `node --test hooks/` |

## How work escalates

```mermaid
flowchart TD
    A[Your message] --> B{Size?}
    B -->|Chat or one-liner| C[Main session answers]
    B -->|S or M| D[Main session works alone]
    D --> E{Evidence?}
    E -->|Tests fail twice| F[debugger or the department specialist]
    E -->|Change touches 3+ files| G[code-reviewer]
    E -->|Auth, payment, secrets, network input| H[security-auditor]
    E -->|None| I[Done: build and tests shown]
    B -->|L: many files, data deletion, release| J[Ask the user first]
    J --> K[Full flow: orchestrator, advisor, test-engineer, specialist, reviewers, docs]
```

Rules the team follows:

1. Every message starts with one announce line: mode, MCP connectors in use and token budget (S up to 20k, M up to 80k, L asks first).
2. The main session works first, without agents. An agent is called only on evidence (see the chart) and only one person from the relevant department.
3. Agents return at most 10 lines; no file dumps.
4. If the announced budget would be exceeded, work stops and asks.
5. claude.ai connectors stay off; a job that needs one names it in the announce line, turns it on, uses it on the next turn and turns it off again (`docs/mcp-haritasi.md`).
6. Deleting files, pushing, adding dependencies and publishing need the user's approval.

## Modes

| Mode | What it allows |
|---|---|
| `otomatik` (default) | Lazy team: main session first, agents on evidence |
| `kucuk` | At most one specialist agent; no dispatcher, orchestrator or review chain |
| `orta` | Specialist, then `code-reviewer`; dispatcher only through `/yap` |
| `buyuk` | Full flow including orchestrator, advisor, security-auditor and docs |
| `kapali` | No subagents; a PreToolUse hook blocks `Agent` and `Task` calls |

The mode is kept per project (`~/.claude/state/ekip-modu.d/`), so `/ekip-bitir` in one project does not stop agents in another. Commands: `/ekip-baslat [mode]`, `/ekip-bitir`, `/ekip`.

## Roster by department

Agents load per project with `scripts/departman.ps1`. A few agents belong to more than one department. A **write** agent can edit files or run commands; **read-only** agents can only read and search.

### Core (always installed)

The five agents every session can call without loading a department.

| Agent | Model | Access | Role |
|---|---|---|---|
| `code-reviewer` | sonnet | read-only | Read-only code review after a feature or fix and before a commit |
| `security-auditor` | opus | read-only | Read-only security audit of authentication, file and network access and user input |
| `test-engineer` | sonnet | write | Writes and runs tests; turns acceptance criteria into tests before a feature, reproduces bugs before a fix |
| `debugger` | sonnet | write | Finds the root cause of failures systematically; the first stop when something does not work |
| `git-expert` | sonnet | write | Merge conflicts, branch strategy, history editing, recovering lost commits, commit and PR preparation |

### Backend

Languages, data and design for server-side and systems work.

| Agent | Model | Access | Role |
|---|---|---|---|
| `backend-dev` | sonnet | write | Business logic, services and data-access code that makes the tests pass |
| `python-dev` | sonnet | write | Python: scripts, data processing, FastAPI, Django, Flask |
| `csharp-dev` | sonnet | write | C# and .NET: WPF, WinForms, MAUI, ASP.NET Core |
| `java-dev` | sonnet | write | Java and Kotlin on the JVM: Maven, Gradle, Spring Boot, JavaFX |
| `go-dev` | sonnet | write | Go: CLI tools, microservices, concurrent programs |
| `rust-dev` | sonnet | write | Rust: Cargo projects, safe systems programming, CLI and high-performance tools |
| `cpp-dev` | sonnet | write | C and C++: CMake and Makefile projects, systems and embedded code, performance-critical code |
| `php-dev` | sonnet | write | PHP: Composer projects, Laravel, Symfony, WordPress plugins |
| `typescript-dev` | sonnet | write | JavaScript and TypeScript: Node.js, React, Vue, Next.js, Electron |
| `sql-dev` | sonnet | write | SQL queries, optimization, schemas and migrations (PostgreSQL, SQLite, SQL Server, MySQL) |
| `db-architect` | sonnet | write | Data models, schemas, migrations and query performance |
| `api-designer` | sonnet | write | REST, GraphQL and gRPC endpoints, OpenAPI schemas, versioning, error formats, contracts between services |
| `performance-engineer` | sonnet | write | Slow code, memory and CPU problems, startup and response time |
| `algorithm-optimizer` | opus | write | Scheduling, routing, assignment and resource-planning problems; algorithm choice and complexity analysis |
| `refactorer` | sonnet | write | Simplifies code without changing behavior |
| `hdl-dev` | sonnet | write | Verilog, SystemVerilog and VHDL: digital design, FPGA, testbenches, simulation |

### Frontend

UI, web, mobile and desktop work.

| Agent | Model | Access | Role |
|---|---|---|---|
| `frontend-dev` | sonnet | write | Desktop (WPF, WinForms, JavaFX, Electron) and web UIs: screens, forms, interaction |
| `typescript-dev` | sonnet | write | JavaScript and TypeScript: Node.js, React, Vue, Next.js, Electron |
| `ux-designer` | sonnet | read-only | Screen flows, usability critique, text wireframes, accessibility |
| `swift-dev` | sonnet | write | Swift for iOS and macOS: SwiftUI, UIKit |
| `android-dev` | sonnet | write | Android and Kotlin: Android Studio projects, Jetpack Compose, Gradle |
| `flutter-dev` | sonnet | write | Flutter and Dart cross-platform apps |

### Data and AI

Analysis, reporting and machine learning.

| Agent | Model | Access | Role |
|---|---|---|---|
| `data-analyst` | sonnet | write | Cleans and analyzes CSV, Excel and database data; statistics, charts, reports |
| `excel-reporter` | haiku | write | Turns ready data into a formatted, deliverable .xlsx workbook |
| `ml-engineer` | sonnet | write | Machine learning and LLM applications: training, evaluation, API integration, RAG, embeddings, prompts |
| `python-dev` | sonnet | write | Python: scripts, data processing, FastAPI, Django, Flask |
| `sql-dev` | sonnet | write | SQL queries, optimization, schemas and migrations (PostgreSQL, SQLite, SQL Server, MySQL) |

### DevOps

Build, CI and shell automation.

| Agent | Model | Access | Role |
|---|---|---|---|
| `devops` | sonnet | write | Project setup, build, packaging, versioning and GitHub Actions CI |
| `shell-dev` | sonnet | write | PowerShell, Bash and Windows batch automation |

### Documentation

Writing, onboarding and requirements.

| Agent | Model | Access | Role |
|---|---|---|---|
| `docs-writer` | haiku | write | README files, setup guides, architecture notes and changelogs |
| `portfolio-writer` | sonnet | write | Turns finished projects into a GitHub README, a LinkedIn post and a short technical blog post |
| `codebase-onboarder` | sonnet | read-only | Explains an unfamiliar codebase: architecture map, flows, "what does this do?" |
| `requirements-analyst` | sonnet | write | Clarifies vague requests and specs; user stories, acceptance criteria and business rules |

### Strategy

Planning, advice and research; the routing agents for large jobs.

| Agent | Model | Access | Role |
|---|---|---|---|
| `advisor` | opus | read-only | Honest second opinion on plans, designs and decisions; says what is wrong and what to do instead |
| `orchestrator` | opus | read-only | Team lead for large (L) jobs only: splits work into subtasks and assigns agents |
| `project-manager` | haiku | write | Sprint and weekly plans, task lists, estimates, prioritization, progress reports, stand-up notes |
| `idea-scout` | sonnet | read-only | Scans a project and proposes improvements, new features, test and documentation gaps |
| `researcher` | sonnet | read-only | Researches technology, library and approach choices and recommends with sources |

### Learning

Coursework help and career preparation.

| Agent | Model | Access | Role |
|---|---|---|---|
| `academic-tutor` | sonnet | read-only | Teaches coursework (concepts, hints, self-tests, report feedback); never does the assignment for the student |
| `career-coach` | sonnet | read-only | Technical interview prep, CV and LinkedIn, internship applications, learning roadmaps |

### Meta

Agents that build and route other agents.

| Agent | Model | Access | Role |
|---|---|---|---|
| `agent-builder` | sonnet | write | Designs new agents and improves existing ones |
| `dispatcher` | haiku | read-only | Turns a short request into a clear task prompt and picks the agent; only for the /yap command |
| `language-router` | haiku | read-only | Detects the languages of a project and assigns each subtask to the right language specialist |

### Social media

Content for social channels.

| Agent | Model | Access | Role |
|---|---|---|---|
| `social-media` | sonnet | write | Plans and writes social media content (LinkedIn, X, Instagram, YouTube) and content calendars |

## Model tiers

Every agent declares a model: **haiku** for light, well-scoped work (routing, documentation, planning), **sonnet** for implementation and review, **opus** for design critique, large-job planning, algorithm work and security audits. The tier is set in each agent file (`model:`), so cost follows the role.

## Skills

Only 30 skills are installed globally. The rest load per project:

| Skill department | Skills | Examples |
|---|---|---|
| `pazarlama` | 53 | `ab-testing`, `ad-creative`, `ads`, `ai-seo` |
| `video` | 11 | `agent-wrapped`, `figma`, `hyperframes`, `hyperframes-cli` |
| `ek-skiller` | 64 | `agent-reach`, `archify`, `archify-pr`, `ask-matt` |

Load them with `scripts/departman.ps1 -Departman pazarlama`, `video` or `ek-skiller`.

## Safety

- `security-auditor` reviews authentication, payments, secrets and anything that writes files or reaches the network.
- `scripts/kur.ps1` takes a dated backup before replacing anything and never touches `settings.json`.
- `scripts/departman.ps1` validates names, checks every source before copying and moves overwritten files to a backup folder.
- The mode hook never blocks the user on its own failure; a failed state write prints a warning.
- `.gitignore` excludes `.env*`, keys, credentials and backups.

## Measured results

Measured on a scratch project with the same method before and after the lazy-team change (`docs/olcumler.md`).

| Measure | Before | After |
|---|---|---|
| Idle context | 140,522 tokens | 68,775 tokens |
| Medium task (add a function with tests) | 54,355 subagent tokens plus 6,801 in the main session | 0 subagent tokens plus 1,287 in the main session |
| Multi-file task | 50,718 subagent tokens (`/yap`) | 15,725 subagent tokens (one `code-reviewer`) |

Two results did not pan out and are documented too: cutting global skills from 158 to 30 saved only about 1k tokens, and disabling the artifacts server made things worse. The remaining ~46k of idle context belongs to the app and cannot be trimmed from here.

## Extending the team

1. Add `agents/<name>.md` with `name`, `description` (start with the trigger), `tools` and `model`.
2. Add the agent to one or more departments in `departments.json`.
3. Add it to the live team map (`hooks/ekip-dallari.ts` in the [claude-code-team-map](https://github.com/eren-goktas/claude-code-team-map) repo). `node --test hooks/` fails if an agent is missing from the map.
4. Run `node --test hooks/`.

## Live map

[claude-code-team-map](https://github.com/eren-goktas/claude-code-team-map) is a Claude Code mod that shows what the team is doing next to the chat: the tool in use, the running subagent, the dispatcher's choice and context fill. It only observes and shows no content.
