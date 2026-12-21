# Katalog

Otomatik uretilir: `scripts/katalog.ps1`. Elle duzenleme.

## Kullanim kurali
- Kullanici bir is soylediginde ana oturum once buraya bakar.
- Uygun skill `depo` ise `~/.claude/skills-depo/<ad>` klasoru `~/.claude/skills/<ad>` altina KOPYALANIR (tasinmaz, silinmez), sonra kullanilir.
- Uzman agent yalnizca kanit kapisi gerektirirse cagrilir.

## Skill'ler
| Ad | Durum | Departman | Ne ise yarar | Cagir |
|---|---|---|---|---|
| agent-reach | aktif | ek-skiller | 只读读取各平台内容：搜索、读帖、看评论、取字幕、查行情和职位。 Use when 用户提到或贴出链接：小红书/xiaohongshu、B站/bilibili、Twitter/X、Reddit、 YouTube（字幕、转录）、GitHub、V2EX、雪球/股票行情、Linke... | `/agent-reach` |
| brainstorming | aktif | - | You MUST use this before any creative work - creating features, building components, adding functionality, modifying behavior, or plannin... | `/brainstorming` |
| caveman | aktif | - | Terse caveman voice: answer first, fluff gone, every technical fact kept. Use for /caveman, "caveman mode", "talk like caveman", "be brie... | `/caveman` |
| code-review | aktif | - | Review the changes since a fixed point (commit, branch, tag, or merge-base) along two axes: Standards (does the code follow this repo's d... | `/code-review` |
| code-to-prd | aktif | - | Use when asked to write a PRD or product spec from an existing codebase (reverse-engineer requirements, document pages, fields, routes an... | `/code-to-prd` |
| diagnosing-bugs | aktif | ek-skiller | Diagnosis loop for hard bugs and performance regressions. Use when the user says "diagnose"/"debug this", or reports something broken/thr... | `/diagnosing-bugs` |
| dispatching-parallel-agents | aktif | ek-skiller | Use when facing 2+ independent tasks that can be worked on without shared state or sequential dependencies | `/dispatching-parallel-agents` |
| executing-plans | aktif | - | Use when executing an implementation plan in the current session as the implementer yourself — your human partner chose inline execution,... | `/executing-plans` |
| find-skills | aktif | - | Helps users discover and install agent skills. Use when the user asks to find or install a skill, or asks whether one exists for a task. ... | `/find-skills` |
| finishing-a-development-branch | aktif | - | Use when implementation is complete, all tests pass, and you need to decide how to integrate the work | `/finishing-a-development-branch` |
| frontend-design | aktif | - | Guidance for distinctive, intentional visual design when building new UI or reshaping an existing one. Helps with aesthetic direction, ty... | `/frontend-design` |
| git-guardrails-claude-code | aktif | - | Set up Claude Code hooks to block dangerous git commands (push, reset --hard, clean, branch -D, etc.) before they execute. Use when user ... | `/git-guardrails-claude-code` |
| grilling | aktif | ek-skiller | Grill the user relentlessly about a plan, decision, or idea. Use when the user wants to stress-test their thinking, or uses any 'grill' t... | `/grilling` |
| grill-me | aktif | - | Interview the user relentlessly about a plan or design until reaching shared understanding, resolving each branch of the decision tree. U... | `/grill-me` |
| handoff | aktif | - | Compact the current conversation into a handoff document for another agent to pick up, referencing existing artifacts (PRDs, plans, ADRs,... | `/handoff` |
| improve-codebase-architecture | aktif | ek-skiller | Scan a codebase for deepening opportunities, present them as a visual HTML report, then grill through whichever one you pick. | `/improve-codebase-architecture` |
| karpathy-guidelines | aktif | - | Behavioral guidelines to reduce common LLM coding mistakes. Use when writing, reviewing, or refactoring code to avoid overcomplication, m... | `/karpathy-guidelines` |
| ponytail | aktif | ek-skiller | Lazy senior dev mode: the smallest change that fully solves the task, and a reply a busy human understands in one read. Use on any coding... | `/ponytail` |
| ponytail-review | aktif | ek-skiller | Quality review of a change: is the logic right, is it safe, does it hold under real load, is risky code tested, is it fast enough, and is... | `/ponytail-review` |
| prompt-master | aktif | - | Generates optimized prompts for AI tools. Activates only when the user explicitly asks to write, fix, improve, or adapt a prompt for a sp... | `/prompt-master` |
| pw | aktif | - | Use for any Playwright or end-to-end browser testing work: writing tests, fixing flaky ones, migrating from Cypress or Selenium, CI setup... | `/pw` |
| pw-coverage | aktif | - | Find what is not tested: map untested pages and flows and coverage gaps. Use whenever the user asks what needs tests, about missing tests... | `/pw-coverage` |
| pw-fix | aktif | - | Diagnose and fix a failing or flaky Playwright test. Use whenever a test fails, passes only sometimes, breaks intermittently or needs fix... | `/pw-fix` |
| pw-generate | aktif | - | Use when asked to write Playwright or e2e tests for a page, component or feature ('write tests', 'add tests for', 'e2e test'). | `/pw-generate` |
| pw-init | aktif | - | Use when setting up Playwright in a project ('set up playwright', 'add e2e tests', 'configure playwright', 'init playwright'). | `/pw-init` |
| pw-review | aktif | - | Use when reviewing Playwright tests for quality ('review tests', 'audit tests', 'playwright best practices check'). | `/pw-review` |
| receiving-code-review | aktif | - | Use when receiving code review feedback, before implementing suggestions, especially if feedback seems unclear or technically questionabl... | `/receiving-code-review` |
| requesting-code-review | aktif | - | Use when completing tasks, implementing major features, or before merging to verify work meets requirements | `/requesting-code-review` |
| research | aktif | - | Investigate a question against high-trust primary sources and capture the findings as a Markdown file in the repo. Use when the user want... | `/research` |
| skill-creator | aktif | - | Create new skills, modify and improve existing skills, and measure skill performance. Use when users want to create a skill from scratch,... | `/skill-creator` |
| subagent-driven-development | aktif | ek-skiller | Use when executing implementation plans with independent tasks in the current session | `/subagent-driven-development` |
| systematic-debugging | aktif | - | Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes | `/systematic-debugging` |
| tdd | aktif | - | Test-driven development. Use when the user wants to build features or fix bugs test-first, mentions "red-green-refactor", or wants integr... | `/tdd` |
| test-driven-development | aktif | - | Use when implementing any feature or bugfix, before writing implementation code | `/test-driven-development` |
| using-git-worktrees | aktif | - | Use when starting feature work that needs isolation from current workspace or before executing implementation plans - ensures an isolated... | `/using-git-worktrees` |
| using-superpowers | aktif | - | Use when starting any conversation - establishes how to find and use skills, requiring skill invocation before ANY response including cla... | `/using-superpowers` |
| verification-before-completion | aktif | - | Use when about to claim work is complete, fixed, or passing, before committing or creating PRs - requires running verification commands a... | `/verification-before-completion` |
| wayfinder | aktif | ek-skiller | Plan a huge chunk of work (more than one agent session can hold) as a shared map of decision tickets on your issue tracker, and resolve t... | `/wayfinder` |
| writing-plans | aktif | - | Use when you have a spec or requirements for a multi-step task, before touching code | `/writing-plans` |
| writing-skills | aktif | ek-skiller | Use when creating new skills, editing existing skills, or verifying skills work before deployment | `/writing-skills` |
| zero-hallucination-coder | aktif | - | Use before high-stakes or multi-file coding (auth, databases, migrations), or when asked to plan carefully and avoid invented APIs. Runs ... | `/zero-hallucination-coder` |
| ab-testing | depo | pazarlama | When the user wants to plan, run, or read A/B tests, or asks a judgement call on one: is the result real, can we stop, which version won,... | `/ab-testing` |
| ad-creative | depo | pazarlama | When the user wants to write or judge ad creative, or asks which ad, hook, or angle to run or kill: headlines, primary text, and variatio... | `/ad-creative` |
| ads | depo | pazarlama | When the user wants to plan, run, or fix paid ads on Google, Meta, and LinkedIn, or asks a judgement call on them: are ads worth it, whic... | `/ads` |
| agent-wrapped | depo | video | Make a personal Wrapped video from local agent history, memories or supplied notes. Use for “make my Wrapped”, Claude Wrapped, Claude Cod... | `/agent-wrapped` |
| ai-seo | depo | pazarlama | When the user wants to get cited and recommended in AI answers (ChatGPT, Perplexity, AI Overviews), or asks why AI cites a competitor, wh... | `/ai-seo` |
| analytics | depo | pazarlama | When the user wants to set up or audit analytics, or asks whether a metric or number is calculated right, what to track, or how to name e... | `/analytics` |
| archify | depo | ek-skiller | Use when visualizing requirements, Mermaid or code as architecture, workflow, sequence, data-flow, lifecycle/state, ERD, class, tree, tim... | `/archify` |
| archify-pr | depo | ek-skiller | Explain git branch changes, diffs, GitHub pull requests and GitLab merge requests with architecture, workflow, sequence, ERD or lifecycle... | `/archify-pr` |
| ask-matt | depo | ek-skiller | Ask which skill or flow fits your situation. A router over the skills in this repo. | `/ask-matt` |
| aso | depo | pazarlama | When the user wants to audit or optimize an App Store or Google Play listing, or asks which title, keywords, or screenshots to pick or wh... | `/aso` |
| attribution | depo | pazarlama | When the user wants to work out which marketing drives revenue, or asks whether a channel is really working, which numbers to trust, or h... | `/attribution` |
| banner-design | depo | pazarlama | Design banners for social media, ads, website heroes, creative assets, and print. Multiple art direction options with optional generated ... | `/banner-design` |
| brand | depo | pazarlama | Brand voice, visual identity, messaging frameworks, asset management, brand consistency. Activate for branded content, tone of voice, mar... | `/brand` |
| churn-prevention | depo | pazarlama | When the user wants to reduce churn, or asks why customers cancel, whether to offer a discount or pause: cancellation flows, exit surveys... | `/churn-prevention` |
| claude-handoff | depo | ek-skiller | Hand the current conversation off to a fresh background agent that picks up the work immediately. | `/claude-handoff` |
| codebase-design | depo | ek-skiller | Shared vocabulary for designing deep modules. Use when the user wants to design or improve a module's interface, find deepening opportuni... | `/codebase-design` |
| cold-email | depo | pazarlama | When the user wants to write or run B2B cold outbound, or asks whether an opener, reason to reach out, or email works or why nobody repli... | `/cold-email` |
| co-marketing | depo | pazarlama | When the user wants co-marketing partners or joint campaigns, or asks whether a partner fits, a size mismatch matters, or how to split wo... | `/co-marketing` |
| community-marketing | depo | pazarlama | When the user wants to build or grow an online community, or asks whether a community is worth it, where to host it, or why members stay ... | `/community-marketing` |
| competitor-profiling | depo | pazarlama | When the user wants to research competitors into dated profiles, or asks what a rival charges, claims, or is doing, or whether a conclusi... | `/competitor-profiling` |
| competitors | depo | pazarlama | When the user wants to create or audit comparison and alternative pages ('X vs Y', 'X alternative', 'best X alternatives'), or asks what ... | `/competitors` |
| content-strategy | depo | pazarlama | When the user wants to plan content, or asks which topic or piece to prioritize, what to write about, or why posts bring no customers: to... | `/content-strategy` |
| conversion-tracking | depo | pazarlama | When the user wants to set up, audit, or fix conversion tracking to Google Ads, Meta, GA4, LinkedIn, and TikTok, or asks why conversions ... | `/conversion-tracking` |
| copy-editing | depo | pazarlama | When the user wants to edit, tighten, proofread, or refresh existing copy, or asks whether to keep, cut, or change a line in it, without ... | `/copy-editing` |
| copywriting | depo | pazarlama | When the user wants to write or rewrite page copy (homepage, landing, pricing, feature), or asks which headline, promise, or message to l... | `/copywriting` |
| cro | depo | pazarlama | When the user wants more conversions from a page or form, or asks why a page isn't converting, what to change first, or whether to add or... | `/cro` |
| customer-research | depo | pazarlama | When the user wants to run or synthesize customer research, or asks what customer quotes, reviews, or feedback really mean, what is safe ... | `/customer-research` |
| design | depo | ek-skiller | Comprehensive design skill: brand identity, design tokens, UI styling, logo generation (55 styles, Gemini, Atlas Cloud, MuAPI, or MartLLM... | `/design` |
| design-system | depo | ek-skiller | Token architecture, component specifications, and slide generation. Three-layer tokens (primitive→semantic→component), CSS variables, spa... | `/design-system` |
| diagnosing-superpowers | depo | ek-skiller | Use when a superpowers session went wrong and your human partner wants to know why — repeated work, ignored plans, stumbles, poor results... | `/diagnosing-superpowers` |
| directory-submissions | depo | pazarlama | When the user wants to list a product in startup, SaaS, AI, MCP, and review directories, or asks which directories are worth it or whethe... | `/directory-submissions` |
| domain-modeling | depo | ek-skiller | Build and sharpen a project's domain model. Use when discussing codebase terminology, writing or editing a GLOSSARY.md, or recording or e... | `/domain-modeling` |
| ea | depo | ek-skiller | Your executive assistant: hand it anything, it remembers what it learns, and you never manage its context. | `/ea` |
| emails | depo | pazarlama | When the user wants to create or improve automated email sequences, or asks what to send, when, or whether an email or flow is working: w... | `/emails` |
| events | depo | pazarlama | When the user wants to plan, run, sponsor, or speak at events, or asks whether an event or booth is worth the money: webinars, conference... | `/events` |
| figma | depo | video | Bring Figma into a HyperFrames video - rendered assets, brand tokens, components, storyboard frames as reconstructed motion (frames read ... | `/figma` |
| free-tools | depo | pazarlama | When the user wants to plan or build a free tool as marketing, or asks whether a tool idea is worth building or which one to pick: calcul... | `/free-tools` |
| graphify | depo | ek-skiller | Use for any question about a codebase, its architecture, file relationships, or project content — especially when graphify-out/ exists, w... | `/graphify` |
| grill-with-docs | depo | ek-skiller | A relentless interview to sharpen a plan or design, which also creates docs (ADR's and glossary) as we go. | `/grill-with-docs` |
| humanizer | depo | ek-skiller | Rewrite AI-sounding text so it reads like the writer without changing what it says. Use when editing or reviewing prose for AI tells: not... | `/humanizer` |
| hyperframes | depo | video | Read first to make, edit, animate or render any video with HyperFrames (HTML rendered to video), including launch films, explainers, musi... | `/hyperframes` |
| hyperframes-cli | depo | video | HyperFrames CLI - scaffold, check frames, edit timelines, preview, render, share and project history; read JSON and recover from failures. | `/hyperframes-cli` |
| hyperframes-registry | depo | video | About 450 ready-made HyperFrames blocks and components installed as editable source - transitions, overlays, titles, kinetic type, captio... | `/hyperframes-registry` |
| image | depo | ek-skiller | When the user wants to create, generate, edit, or optimize marketing images, or asks which approach to take (generate, design, or photogr... | `/image` |
| impeccable | depo | ek-skiller | Use when the user wants to design, redesign, shape, critique, audit, polish, simplify, harden, animate, or otherwise improve a frontend i... | `/impeccable` |
| implement | depo | ek-skiller | Implement a piece of work based on a spec or set of tickets. | `/implement` |
| implement-spec | depo | ek-skiller | Implement the result of /to-spec and /to-tickets in code. | `/implement-spec` |
| influencer-marketing | depo | pazarlama | When the user wants creator, influencer, or ambassador partnerships, or asks which creators fit, what to pay, which rights to buy, or whe... | `/influencer-marketing` |
| last30days | depo | ek-skiller | Research the last 30 days; doctor diagnoses broken sources. | `/last30days` |
| launch | depo | pazarlama | When the user wants to plan a product or feature launch, or asks whether it's ready, when to announce, or how to get noticed: Product Hun... | `/launch` |
| lead-magnets | depo | pazarlama | When the user wants to plan or improve a lead magnet, or asks what to give away for emails or how much to ask in return (gating, form fie... | `/lead-magnets` |
| link-building | depo | pazarlama | When the user wants backlinks and mentions that lift rankings and AI citations, or asks how to get sites to link, whether a link tactic i... | `/link-building` |
| loop-me | depo | ek-skiller | Grill me about specs for the workflows I want to build, within this workspace. | `/loop-me` |
| marketing-council | depo | pazarlama | When the user wants several expert takes on a marketing decision, or asks what a famous marketer would say about it: a simulated board (S... | `/marketing-council` |
| marketing-ideas | depo | pazarlama | When the user wants marketing ideas or growth tactics for a software product, or asks what to try to get attention or the next customers ... | `/marketing-ideas` |
| marketing-loops | depo | pazarlama | When the user wants a recurring marketing job an AI agent runs on a cadence or trigger, or asks what a weekly or daily automated check sh... | `/marketing-loops` |
| marketing-plan | depo | pazarlama | When the user wants a full marketing or go-to-market plan for a client, an advised company, or their own product, or asks how to sequence... | `/marketing-plan` |
| marketing-psychology | depo | pazarlama | When the user wants to apply psychology to marketing, or asks why buyers behave or value things as they do, or whether a persuasion tacti... | `/marketing-psychology` |
| media-use | depo | video | Get or make any media for a HyperFrames video - music, sound effects, images, icons, logos, voiceover, avatar and generated video, transc... | `/media-use` |
| megacave | depo | ek-skiller | Caveman in Classical Chinese: 文言文 register, far fewer characters, technical terms verbatim. Invoke only with /megacave or /caveman wenyan... | `/megacave` |
| migrate-to-shoehorn | depo | ek-skiller | Migrate test files from `as` type assertions to @total-typescript/shoehorn. Use when user mentions shoehorn, wants to replace `as` in tes... | `/migrate-to-shoehorn` |
| obsidian-markdown | depo | ek-skiller | Create and edit Obsidian Flavored Markdown with wikilinks, embeds, callouts, properties, and other Obsidian-specific syntax. Use when wor... | `/obsidian-markdown` |
| offers | depo | pazarlama | When the user wants to design or improve the offer itself, or asks why it isn't selling or how to add urgency honestly: value stacking, b... | `/offers` |
| onboarding | depo | pazarlama | When the user wants better onboarding and activation, or asks why new users don't stick or what the first session should do: first-run ex... | `/onboarding` |
| paywalls | depo | pazarlama | When the user wants to create or improve in-app paywalls and upgrade moments, or asks when or how hard to ask free users to pay (after th... | `/paywalls` |
| perfect-docs | depo | ek-skiller | The target state for a library's documentation site: quick starts, Learn, Guides and Reference, one home per fact, concepts taught in lea... | `/perfect-docs` |
| planning-with-files | depo | ek-skiller | Persistent file-based planning for multi-step AI-agent work. Keeps task_plan.md, findings.md, and progress.md on disk; lifecycle hooks in... | `/planning-with-files` |
| ponytail-audit | depo | ek-skiller | Quality audit of a whole repo: bugs, security holes, what breaks under real load, risky code without tests, slow paths, and what to delet... | `/ponytail-audit` |
| ponytail-debt | depo | ek-skiller | List every `shortcut:` comment (and older `ponytail:` ones) as a debt ledger. One-shot report, changes nothing. Use for "ponytail debt", ... | `/ponytail-debt` |
| ponytail-gain | depo | ek-skiller | Show ponytail's measured savings (code, cost, speed) from the benchmark. One-shot display. Use for /ponytail-gain, "what does ponytail sa... | `/ponytail-gain` |
| ponytail-help | depo | ek-skiller | Quick reference for ponytail levels, skills and commands. One-shot display. Use for /ponytail-help, "ponytail help", "how do I use ponyta... | `/ponytail-help` |
| ponytail-task-to-pr | depo | ek-skiller | Turns a task into a GitHub PR, then reviews and fixes it until nothing is left: worktree, branch, code, tests, PR, and up to 10 review ro... | `/ponytail-task-to-pr` |
| popups | depo | pazarlama | When the user wants to create or improve popups, modals, slide-ins, sticky bars, and banners, or asks whether one will help or annoy and ... | `/popups` |
| ppt-master | depo | ek-skiller | AI-driven presentation workflow for generating editable PPTX decks and slides, reconstructing page visuals, creating reusable Brand/Style... | `/ppt-master` |
| pr | depo | ek-skiller | Use when writing a PR body. | `/pr` |
| pricing | depo | pazarlama | When the user wants to set pricing and packaging, or asks what to charge, whether to raise prices, or how to move existing customers: tie... | `/pricing` |
| product-marketing | depo | pazarlama | When the user wants to create or update the product marketing context doc (.agents/product-marketing.md), or asks what belongs in it or w... | `/product-marketing` |
| programmatic-seo | depo | pazarlama | When the user wants SEO pages at scale from templates and data, or asks whether a page set will rank or look thin: location, integration,... | `/programmatic-seo` |
| prospecting | depo | pazarlama | When the user wants to find and qualify prospects for outbound, or asks who to target first, which signal to prioritize, or where to spot... | `/prospecting` |
| prototype | depo | ek-skiller | Build a throwaway prototype to answer a design question. Use when the user wants to sanity-check whether a state model or logic feels rig... | `/prototype` |
| public-relations | depo | pazarlama | When the user wants press and media coverage, or asks what to say to a reporter, whether a story is newsworthy, or how to handle a crisis... | `/public-relations` |
| referrals | depo | pazarlama | When the user wants referral and affiliate programs or word of mouth, or asks what to reward, how much to pay, or which loop to start wit... | `/referrals` |
| remotion-to-hyperframes | depo | video | Bring existing video code or footage into HyperFrames and verify it frame by frame against the original - Remotion first, also Motion Can... | `/remotion-to-hyperframes` |
| retro | depo | ek-skiller | Conduct a retrospective on a coding session. | `/retro` |
| reverse-any-video | depo | video | Rebuild any video file as an editable HyperFrames project - motion graphics, talking heads, live action or AI-generated footage - checked... | `/reverse-any-video` |
| reverse-engineer-anything | depo | ek-skiller | Reverse engineer native, managed, Electron/JavaScript, packaged, firmware, and browser targets with REA, and build agent environments (Ag... | `/reverse-engineer-anything` |
| reverse-engineer-marketing | depo | pazarlama | When the user wants to know how another company grew and what to copy, or asks what a competitor did and when: a dated log of their moves... | `/reverse-engineer-marketing` |
| revops | depo | pazarlama | When the user wants to design revenue operations, or asks when a lead is ready for sales or why sales and marketing disagree on lead qual... | `/revops` |
| sales-enablement | depo | pazarlama | When the user wants sales collateral, or asks what to give a champion or rep, or how to answer an objection or make the case: decks, one-... | `/sales-enablement` |
| scaffold-exercises | depo | ek-skiller | Create exercise directory structures with sections, problems, solutions, and explainers that pass linting. Use when user wants to scaffol... | `/scaffold-exercises` |
| schema | depo | pazarlama | When the user wants to add, fix, or validate schema markup (JSON-LD), or asks which type fits a page or whether some markup is allowed: p... | `/schema` |
| seo-audit | depo | pazarlama | When the user wants to audit or diagnose SEO, or asks why traffic dropped, a page won't rank, or whether a setup like canonicals, hreflan... | `/seo-audit` |
| setup-matt-pocock-skills | depo | ek-skiller | Configure this repo for the engineering skills: set up its issue tracker, triage label vocabulary, and domain doc layout. Run once before... | `/setup-matt-pocock-skills` |
| setup-ts-deep-modules | depo | ek-skiller | Wire dependency-cruiser into a TypeScript repo so each package is a deep module, with implementation hidden in subfolders and reachable o... | `/setup-ts-deep-modules` |
| signup | depo | pazarlama | When the user wants better signup, registration, and trial start flows, or asks which fields or steps to cut or whether to require a card... | `/signup` |
| site-architecture | depo | pazarlama | When the user wants to plan or restructure a website, or asks which pages they need or where something belongs: hierarchy, navigation, UR... | `/site-architecture` |
| slides | depo | ek-skiller | Create strategic HTML presentations with Chart.js, design tokens, responsive layouts, copywriting formulas, and contextual slide strategies. | `/slides` |
| slideshow | depo | video | Build a HyperFrames slideshow to present live - slides, fragment reveals, branching hotspots and presenter mode with speaker notes, serve... | `/slideshow` |
| sms | depo | pazarlama | When the user wants SMS, MMS, or WhatsApp marketing, or asks whether texting is worth it or a message is allowed: abandoned cart, win-bac... | `/sms` |
| social | depo | pazarlama | When the user wants organic social content for LinkedIn, X, Instagram, TikTok, or Facebook, or asks what to post, which format to favor, ... | `/social` |
| software-factory | depo | ek-skiller | Shared language for designing a software factory: the tasks it runs and the services it plugs into. | `/software-factory` |
| style-sampling | depo | video | Make a new episode in a proven video style - Collage Explainer, Finance Explainer, Animated Science Explainer, 3D Brand Explainer, 3D Tru... | `/style-sampling` |
| teach | depo | ek-skiller | Teach the user a new skill or concept, within this workspace. | `/teach` |
| to-questionnaire | depo | ek-skiller | Turn a decision you can't fully answer into a questionnaire for someone else to fill in. | `/to-questionnaire` |
| to-spec | depo | ek-skiller | Turn the current conversation into a spec and publish it to the project issue tracker: no interview, just synthesis of what you've alread... | `/to-spec` |
| to-tickets | depo | ek-skiller | Break a plan, spec, or the current conversation into a set of tracer-bullet tickets, each declaring its blocking edges, published to the ... | `/to-tickets` |
| triage | depo | ek-skiller | Move issues and external PRs through a state machine of triage roles, categorise, verify, grill if needed, and write agent-ready briefs. | `/triage` |
| ui-styling | depo | ek-skiller | Create beautiful, accessible user interfaces with shadcn/ui components (built on Radix UI + Tailwind), Tailwind CSS utility-first styling... | `/ui-styling` |
| ui-ux-pro-max | depo | ek-skiller | UI/UX design intelligence for web, mobile, and desktop. This skill should be used when designing, building, reviewing, or fixing interfac... | `/ui-ux-pro-max` |
| ultracave | depo | ek-skiller | Caveman at maximum compression: fragments, one word when one word is enough, each fact once. Invoke only with /ultracave or /caveman ultr... | `/ultracave` |
| unslop | depo | ek-skiller | Cut AI tells from any writing. | `/unslop` |
| video | depo | video | When the user wants to create video with AI tools or code, or asks which approach to use (screen recording, AI avatar, generated, or temp... | `/video` |
| wait-what | depo | ek-skiller | Stop. That last message did not land: re-pitch it. | `/wait-what` |
| wizard | depo | ek-skiller | Generate an interactive bash wizard that walks a human through steps only they can perform. Use when provisioning infrastructure, setting... | `/wizard` |
| writing-beats | depo | ek-skiller | Writing, exploit; assemble raw material into a journey of beats, grounding each term before a beat leans on it. | `/writing-beats` |
| writing-for-agents | depo | ek-skiller | Writing documents for agents. Use when creating or editing skills, or modifying AGENTS.md or CLAUDE.md. | `/writing-for-agents` |
| writing-fragments | depo | ek-skiller | Writing, explore: mine raw fragments, no structure yet. | `/writing-fragments` |
| writing-shape | depo | ek-skiller | Writing, exploit: shape raw material into an article, paragraph by paragraph. | `/writing-shape` |

## Agent departmanlari
| Agent | Departman |
|---|---|
| code-reviewer | core |
| security-auditor | core |
| test-engineer | core |
| debugger | core |
| git-expert | core |
| backend-dev | backend |
| python-dev | backend |
| csharp-dev | backend |
| java-dev | backend |
| go-dev | backend |
| rust-dev | backend |
| cpp-dev | backend |
| php-dev | backend |
| typescript-dev | backend |
| sql-dev | backend |
| db-architect | backend |
| api-designer | backend |
| performance-engineer | backend |
| algorithm-optimizer | backend |
| refactorer | backend |
| hdl-dev | backend |
| frontend-dev | frontend |
| typescript-dev | frontend |
| ux-designer | frontend |
| swift-dev | frontend |
| android-dev | frontend |
| flutter-dev | frontend |
| data-analyst | veri-ai |
| excel-reporter | veri-ai |
| ml-engineer | veri-ai |
| python-dev | veri-ai |
| sql-dev | veri-ai |
| devops | devops |
| shell-dev | devops |
| docs-writer | dokuman |
| portfolio-writer | dokuman |
| codebase-onboarder | dokuman |
| requirements-analyst | dokuman |
| advisor | strateji |
| orchestrator | strateji |
| project-manager | strateji |
| idea-scout | strateji |
| researcher | strateji |
| academic-tutor | ogrenme |
| career-coach | ogrenme |
| agent-builder | meta |
| dispatcher | meta |
| language-router | meta |
| social-media | sosyal-medya |
