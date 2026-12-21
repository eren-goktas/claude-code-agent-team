# MCP map: job type → connector

All claude.ai connectors stay off. When a job needs one, the main session names it in the announce line,
turns it on with `set_session_connector_enabled`, uses it on the next turn and turns it off when done.

| Job | Connector |
|---|---|
| Deploy, logs, domains, env vars | Vercel |
| Issues, sprints, review diffs | Linear |
| Read or build a UI design | Figma |
| Social graphics, banners | Canva |
| YouTube / social video and analytics (sosyal-medya department) | vidIQ |
| Email | Gmail or Microsoft 365 |
| Calendar, scheduling | Google Calendar or Microsoft 365 |
| Team chat | Slack |
| Meeting notes and transcripts | Granola |
| Files and shared docs | Google Drive, Google Docs, Google Sheets, Google Slides |
| Living docs written with Claude | Claude Docs |

Not toggled this way: `rea` (defined in `~/.claude` config, edit by hand with approval),
`claude-artifacts`, `scheduled-tasks` and plugin servers.
