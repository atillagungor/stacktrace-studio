# Architecture

Simple, client-only React app. No router, no global state library (local `useState` is enough for now).

## Layout
```
src/
  components/        shared UI (Header, ...)
  pages/             HomePage (later: result view)
  features/
    analyzer/        ErrorInput, AnalysisResult, analyze.ts, technology.ts, patterns/ (one file per technology)
    examples/        example error data + chips
    history/         Phase 5
  services/          storage and other I/O wrappers (e.g. LocalStorage)
  types/analysis.ts  ErrorAnalysis, StackFrame
  utils/             theme, input limits (+ tests)
  styles/global.css  theme variables + all CSS
```

## Planned analysis flow (Phase 2-3)
```
raw text -> detectTechnology(text) -> matchPattern(text, patterns) -> parseStackFrames(text, tech) -> ErrorAnalysis
```
- Pure functions, no React, no network. Easy to unit test.
- `analyze(input: string): ErrorAnalysis` is the single entry point the UI calls.
- A future AI analyzer can implement the same `analyze` contract (async) without changing the UI. Not built now.

## Pattern rules (data-driven)
Each known error is one record, roughly:
```ts
interface ErrorPattern {
  id: string;
  technology: string[];
  match: RegExp[];          // any match => candidate
  title: string;
  category: string;
  severity: Severity;
  summary: string;
  possibleCauses: string[];
  solutions: string[];
}
```
Adding an error = adding a record (with a realistic `sample`) to the right file in `src/features/analyzer/patterns/`. No engine changes.
- Order matters: first match wins. Put specific patterns before generic ones (`patterns/index.ts`).
- Text fields may use `{1}`, `{2}`... filled from the capture groups of the first matching regex.
- `analyze.test.ts` checks every pattern against its own `sample`, which catches shadowing between patterns.
- Confidence is "high" by default, "medium" for generic patterns or when the rest of the text points to another technology.
Unmatched input returns a low-confidence "not found in known patterns" analysis.

## Stack trace parsers
One small parser per format (JS/Node `at fn (file:line:col)`, Python `File "x", line N`, Java `at pkg.Class.method(File.java:N)`, .NET `at X in file:line N`).
Parsers return what they can; unsupported lines are skipped, never throw.

## Theme
CSS variables on `[data-theme]`. Theme is set in `index.html` before first paint, toggled in `src/utils/theme.ts`.

## Deployment
`npm run build` -> `dist/`. Relative `base: "./"` so it works on Cloudflare Pages and GitHub Pages subpaths.
