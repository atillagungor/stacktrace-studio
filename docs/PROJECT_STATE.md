# Project State

Last updated: 2026-12-15 (Phase 7 preparation)

## Commands
- `npm install` · `npm run dev` · `npm run build` (typecheck + build) · `npm test` · `npm run preview`

## What exists
- Vite + React 19 + TypeScript (strict) app, static build to `dist/` (relative `base`, works on any path).
- Home page: hero, terminal-style input card (Paste, Clear, char count, 20k limit, 15k warning, Ctrl+Enter), example chips, privacy note.
- Light/Dark theme (CSS variables, saved in LocalStorage key `sts.theme`, applied before first paint in `index.html`).
- 5 example errors in `src/features/examples/examples.ts`.
- Shared types `ErrorAnalysis` / `StackFrame` / `Technology` in `src/types/analysis.ts`.
- Engine in `src/features/analyzer/`: `analyze(input)` (analyze.ts), `detectTechnologies` (technology.ts),
  55 patterns in `patterns/*.ts` (one file per technology, ordered in `patterns/index.ts`; `csharp-compiler.ts` holds C# compiler errors that match by code OR message text).
- Stack trace parser `src/features/analyzer/stack/parseStackFrames.ts`: `parseStackFrames`, `firstUserFrame`, `formatLocation`.
  One small line parser per format; order matters (Java before .NET before V8). Lines over 1000 chars are skipped (ReDoS guard).
- Result screen `analyzer/result/` (`ResultView`, `StackViewer`, `format.ts`): replaces the input screen; hero card, numbered solution steps, collapsible causes/prevention, stack viewer (library runs collapsed), verified facts, collapsed original error, per-section copy + copy whole analysis as Markdown. Two columns on desktop, one on mobile.
- i18n: `src/i18n/` (en.ts is the source of keys, tr.ts must match; `useI18n()` gives `t`, `lang`, `setLang`). Language saved as `sts.lang`.
- Analysis texts: English lives on each pattern; Turkish in `analyzer/locale/tr/*.ts` keyed by pattern id. `analyze(input, lang)` is deterministic, so the UI re-runs it on language change.
- `ErrorAnalysis.facts` is structured (`Fact {kind, value, detail}`); labels come from the dictionaries.
- History: `src/services/historyStorage.ts` (key `sts.history.v1`, `{version, entries}`; stores original input + title snapshot + technology + timestamp; max 50 entries / 400k chars; dedupes identical input; never throws). UI in `src/features/history/HistoryPanel.tsx`, opened from the header button (state lives in `App`, rendered by `HomePage`). Saved when Analyze is clicked; opening an entry re-runs `analyze` and does not re-save.
- Hosting: `public/_headers` (CSP with `connect-src 'none'`, nosniff, no-referrer) is copied to `dist/` and used by Cloudflare Pages. It whitelists the inline theme script in `index.html` by sha256; `src/deploy.test.ts` fails with the new hash if that script changes. `.github/ISSUE_TEMPLATE/` has bug and pattern-request templates.
- Live: https://sts.atillaagungorr.workers.dev/ (Cloudflare Worker with static assets; Pages creation is no longer offered in the dashboard).
- Tests (249): component tests use `// @vitest-environment jsdom` at the top of a `*.test.tsx` file (default environment is node).
- Tests: input utils, engine, parser, locale (translation parity), dictionaries, history storage, HomePage flow, HistoryPanel.
- README rewritten for GitHub (badges, feature table, example, roadmap, contributing). Placeholder comment at the top for a screenshot.

## What does NOT exist yet
- Finished Phase 6 items: keyboard-only and screen reader walkthrough, light theme at 360px, Safari/Firefox.

## Dependencies
Runtime: react, react-dom, lucide-react. Dev: vite, @vitejs/plugin-react, typescript, vitest, jsdom, @testing-library/react, @testing-library/user-event, @types/react(-dom).

## Notes
- No external network requests anywhere in the app.
- Git: local repo only; the owner commits manually.
