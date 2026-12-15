# Project State

Last updated: 2026-12-15 (end of Phase 4 / i18n session)

## Commands
- `npm install` · `npm run dev` · `npm run build` (typecheck + build) · `npm test` · `npm run preview`

## What exists
- Vite + React 19 + TypeScript (strict) app, static build to `dist/` (relative `base`, works on any path).
- Home page: hero, terminal-style input card (Paste, Clear, char count, 20k limit, 15k warning, Ctrl+Enter), example chips, privacy note.
- Light/Dark theme (CSS variables, saved in LocalStorage key `sts.theme`, applied before first paint in `index.html`).
- 5 example errors in `src/features/examples/examples.ts`.
- Shared types `ErrorAnalysis` / `StackFrame` / `Technology` in `src/types/analysis.ts`.
- Engine in `src/features/analyzer/`: `analyze(input)` (analyze.ts), `detectTechnologies` (technology.ts),
  37 patterns in `patterns/*.ts` (one file per technology, ordered in `patterns/index.ts`).
- Stack trace parser `src/features/analyzer/stack/parseStackFrames.ts`: `parseStackFrames`, `firstUserFrame`, `formatLocation`.
  One small line parser per format; order matters (Java before .NET before V8). Lines over 1000 chars are skipped (ReDoS guard).
- Result screen `analyzer/result/` (`ResultView`, `StackViewer`, `format.ts`): replaces the input screen; hero card, numbered solution steps, collapsible causes/prevention, stack viewer (library runs collapsed), verified facts, collapsed original error, per-section copy + copy whole analysis as Markdown. Two columns on desktop, one on mobile.
- i18n: `src/i18n/` (en.ts is the source of keys, tr.ts must match; `useI18n()` gives `t`, `lang`, `setLang`). Language saved as `sts.lang`.
- Analysis texts: English lives on each pattern; Turkish in `analyzer/locale/tr/*.ts` keyed by pattern id. `analyze(input, lang)` is deterministic, so the UI re-runs it on language change.
- `ErrorAnalysis.facts` is structured (`Fact {kind, value, detail}`); labels come from the dictionaries.
- Tests (161): input utils, engine, parser, locale (translation parity), dictionaries.
- README rewritten for GitHub (badges, feature table, example, roadmap, contributing). Placeholder comment at the top for a screenshot.

## What does NOT exist yet
- History (Phase 5). Quality pass (Phase 6).
- History button in the header is disabled ("Soon").

## Dependencies
Runtime: react, react-dom, lucide-react. Dev: vite, @vitejs/plugin-react, typescript, vitest, @types/react(-dom).

## Notes
- No external network requests anywhere in the app.
- Git: local repo only; the owner commits manually.
