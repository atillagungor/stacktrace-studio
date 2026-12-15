# StackTrace Studio

Open-source (MIT), local-first web app that analyzes pasted error messages and stack traces in the browser.
Slogan: **Understand Errors. Fix Faster.** Product details live in `docs/PRODUCT.md`, not here.

## Stack
React + TypeScript + Vite, plain CSS, LocalStorage, Vitest, lucide-react (icons only).
Static build, no backend. Target hosting: Cloudflare Pages / GitHub Pages.
Do not add dependencies (Tailwind, Redux, UI kits...) without a real need. Ask first.

## Start of every task
1. Read this file, then `docs/INDEX.md`.
2. Open only the docs INDEX points to for the task. Do not read the whole repo.
3. Check `ROADMAP.md` for the current phase and `docs/SESSION_HANDOFF.md` for where the last session stopped.

## Coding rules
- TypeScript strict. No `any`. Prefer small, pure functions; keep analysis logic out of React components.
- Folder layout: `src/features/<feature>` (logic + its components), `src/components` (shared UI),
  `src/pages`, `src/types`, `src/utils`, `src/services`.
- Analysis engine = data-driven rules (pattern list), so new errors are added as data, not new code paths.
- Never fabricate an explanation. Unknown error -> say it is not in the known patterns.
  Keep "possible causes" visibly separate from verified facts.
- Plain CSS with the theme variables in `src/styles/global.css`. Both light and dark must work.
- Keyboard accessible, visible focus, responsive down to 360px.
- Every user-visible string goes through `t()` with keys in BOTH `src/i18n/en.ts` and `tr.ts`. No hardcoded UI text.
- A new error pattern needs its Turkish text in `analyzer/locale/tr/` (tests fail otherwise).

## Security and privacy
- Error text never leaves the browser. No analytics, no external requests, no CDN fonts/scripts.
- No Local Bridge, no localhost server, no subprocess. User pastes manually.
- Never log or persist user input anywhere except LocalStorage history (user can clear it).
- Future export/share features must mask secrets (tokens, keys, connection strings) first.
- API keys (future optional AI) are never sent to our servers. See `docs/FUTURE_FEATURES.md`.

## Git
- Do NOT commit or push. The owner commits manually with their own identity.
- Never touch global git config. Repo-local config only.

## Token saving
- Don't re-read large files you already know. Don't copy info across multiple Markdown files; link instead.
- Prefer targeted Grep/Read ranges over full-file reads.
- End each task with a short report (done / not done / next).

## Definition of done
- `npm run build` and `npm test` pass. Run both before reporting.
- Update `ROADMAP.md` (only mark `[x]` when implemented AND tested).
- Update `docs/SESSION_HANDOFF.md` after any meaningful session; `docs/PROJECT_STATE.md` if the technical state changed.
- Add a `CHANGELOG.md` entry for user-visible changes.
- Add unit tests for engine, parser, and utility code.
