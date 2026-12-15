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
`src/features/analyzer/stack/parseStackFrames.ts`: one small line parser per format (V8, Firefox/Safari, Python, Java, .NET, PHP, compiler diagnostics).
Each returns a frame or null; unsupported lines are skipped, nothing throws. Lines over 1000 chars are skipped to keep regexes cheap.
To add a format: write a `LineParser`, add it to `PARSERS` (order matters, first match wins), add a test in `parseStackFrames.test.ts`.
`isLibrary` marks runtime/dependency frames (node_modules, `node:`, site-packages, System.*, java.*, vendor/...). Extend `LIBRARY_FILE` / `LIBRARY_FUNCTION` for more.

## Languages (TR / EN)
- UI strings: `src/i18n/en.ts` (defines the keys) and `tr.ts` (typed to the same keys, so a missing key fails the build). Use `const { t } = useI18n()`; placeholders are `{name}`.
- Analysis texts: English stays on the pattern record. Turkish goes in `src/features/analyzer/locale/tr/<technology>.ts`, keyed by pattern id, with the same array lengths and `{n}` placeholders (checked by `locale.test.ts`). Engine-level strings (unknown error text) are in `locale/engine.ts`.
- `analyze(input, lang)` is pure and deterministic. The UI keeps only the analyzed input and derives the result with `useMemo`, so switching language re-renders the explanation. History (Phase 5) should store the input, not the translated result.
- The pasted error is never translated.
- Add a language: new dictionary in `i18n/`, new `locale/<lang>/` folder, extend `Lang` and `LANGS`.

## Result screen
`analyzer/result/`: `ResultView` (layout and sections), `StackViewer` (collapses runs of library frames, highlights the first own-code frame), `format.ts` (fact labels, Markdown export). Verified facts (`Fact[]`) are kept visually apart from possible causes, which carry a "not verified" tag.

## Theme
CSS variables on `[data-theme]`. Theme is set in `index.html` before first paint, toggled in `src/utils/theme.ts`.

## Deployment
`npm run build` -> `dist/`. Relative `base: "./"` so it works on Cloudflare Pages and GitHub Pages subpaths.
