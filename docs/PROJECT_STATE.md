# Project State

Last updated: 2026-12-15 (end of Phase 0/1 session)

## Commands
- `npm install` · `npm run dev` · `npm run build` (typecheck + build) · `npm test` · `npm run preview`

## What exists
- Vite + React 19 + TypeScript (strict) app, static build to `dist/` (relative `base`, works on any path).
- Home page: hero, terminal-style input card (Paste, Clear, char count, 20k limit, 15k warning, Ctrl+Enter), example chips, privacy note.
- Light/Dark theme (CSS variables, saved in LocalStorage key `sts.theme`, applied before first paint in `index.html`).
- 5 example errors in `src/features/examples/examples.ts`.
- Shared types `ErrorAnalysis` / `StackFrame` in `src/types/analysis.ts` (not used by the engine yet).
- Tests: `src/utils/input.test.ts` (4 tests).

## What does NOT exist yet
- Analysis engine, tech detection, stack trace parser, result screen, history.
- The Analyze button only shows a notice that the engine is not built.
- History button in the header is disabled ("Soon").

## Dependencies
Runtime: react, react-dom, lucide-react. Dev: vite, @vitejs/plugin-react, typescript, vitest, @types/react(-dom).

## Notes
- No external network requests anywhere in the app.
- Git: local repo only; the owner commits manually.
