# SiteMinder Page Prototypes

Standalone HTML pages built strictly from the live [SiteMinder UI Kit](https://siteminder-ui-kit-26.vercel.app/), kept separate from the kit repository so different AI agents can be compared side by side.

## Agent folders (each agent works only in its own folder)

- [`/antigravity/`](./antigravity/) — Antigravity's prototypes (7 rebuilt 2kit pages live)
- [`/claude/`](./claude/) — Reserved for Claude
- [`/gpt/`](./gpt/) — Reserved for GPT

## Hosting

Deployed automatically on Vercel from `main` (`vercel.json` serves `.` with `cleanUrls: true`, no build step).
