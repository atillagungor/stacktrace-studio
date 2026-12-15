# Session Handoff

Update at the end of every meaningful session. Keep only the latest state, not a diary.

## Last session: 2026-12-15 — v0.1.0 released

**State:** live at https://sts.atillaagungorr.workers.dev/ (Cloudflare Worker with static assets; Pages creation is no longer offered in the dashboard). GitHub release v0.1.0 published. 55 patterns (18 are C# compiler errors matched by code or message text), 249 tests, build green. Phases 0-7 are done except the open items below. Manual checks (keyboard, screen reader, light theme 360px, Safari/Firefox, Turkish review, live CSP headers) were done by the owner.
**Open (ROADMAP):**
1. Broader pattern coverage: the main weakness. Most real-world errors outside the known set return "unknown". Next: TypeScript TSxxxx, Java compiler (`cannot find symbol`, `incompatible types`), Python SyntaxError/TypeError variants, npm/Docker/Git messages. Match by message text too, not only by code or exception name; ask the owner for real "unknown" errors they hit.
2. More languages (structure: `src/i18n/`, `analyzer/locale/`).
3. Community release: the owner posts it on LinkedIn at prime time after a few improvements (already shared the project once the day before).
**Optional:** `wrangler.jsonc` so deploy settings live in the repo; light/Turkish screenshots; og:image.
**Git:** the owner commits manually.

## Continue on another machine
1. `git clone <repo-url>` (or `git pull` if already cloned)
2. `npm install`
3. `npm run dev`
4. Read `CLAUDE.md` → `docs/INDEX.md` → this file, then continue from the open items.
Before leaving a machine: commit and push, and update this file.
