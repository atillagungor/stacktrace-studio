# Project State

Last updated: 2026-12-15 (end of Phase 2 session)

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
- Minimal result view `AnalysisResult.tsx`: summary, verified facts, possible causes (not verified), solutions, prevention, badges.
- Tests (57): `src/utils/input.test.ts`, `src/features/analyzer/analyze.test.ts`.

## What does NOT exist yet
- Stack trace parser (`stackFrames` is always `[]`), full result screen (copy buttons, stack viewer, Original Error section, 2-column layout), history.
- History button in the header is disabled ("Soon").

## Dependencies
Runtime: react, react-dom, lucide-react. Dev: vite, @vitejs/plugin-react, typescript, vitest, @types/react(-dom).

## Notes
- No external network requests anywhere in the app.
- Git: local repo only; the owner commits manually.
