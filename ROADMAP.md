# Roadmap

Legend: `[ ]` Not Started · `[-]` In Progress · `[x]` Completed (implemented and tested) · `[!]` Blocked

Future AI features are NOT part of this roadmap. See `docs/FUTURE_FEATURES.md`.

## Phase 0 — Project Foundation
- [x] Project folder, React + TypeScript + Vite setup
- [x] Documentation files (CLAUDE.md, docs/*)
- [x] README and MIT License
- [x] Basic UI foundation (theme variables, base CSS)
- [-] Git initialization (local repo initialized; owner makes the first commit; GitHub repo not created yet)

## Phase 1 — Main UI
- [x] Main screen (hero, editor card)
- [x] Error input (paste, clear, char count, empty check, length limit + warning)
- [x] Analyze button (UI only; shows an honest "engine not built yet" notice)
- [x] Light/Dark theme (persisted)
- [-] Responsive design (CSS done; manual check in a real browser pending)
- [x] Example errors (C#, JavaScript, Python, Node.js, Java)

## Phase 2 — Error Analysis Engine
- [x] Error detection (55 patterns: React, .NET and 18 C# compiler errors, Node, JS, Python, Java, PHP, SQL, HTTP)
- [ ] Broader pattern coverage (most real-world errors are still "unknown"; add patterns for TypeScript compiler, Java compiler, Python syntax errors, npm/Docker/Git messages)
- [x] Technology detection (weighted signatures, multi-technology, "best guess" flag)
- [x] Pattern matching (data-driven, ordered, placeholders from captures)
- [x] Error explanations
- [x] Possible causes (labeled "not verified", separate from facts)
- [x] Suggested solutions
- [x] Unknown errors: no invented explanation, generic guidance
- [x] Analyze button wired to the engine (minimal result view)

## Phase 3 — Stack Trace Parser
- [x] Stack trace parsing (`stack/parseStackFrames.ts`, never throws, skips unknown lines)
- [x] File path detection (Windows paths, URLs, node:internal, `<anonymous>`)
- [x] Line/column extraction
- [x] Function name extraction
- [x] Multiple language formats (V8, Firefox/Safari, Python, Java/Kotlin, .NET, PHP, compiler locations)
- [x] Library vs. own-code frames (`isLibrary`), first non-library frame shown as a fact

## Phase 4 — Analysis Results
- [x] Error summary (hero card with severity, badges, summary)
- [x] Technology badge
- [x] Confidence level
- [x] Possible causes (collapsible, marked not verified)
- [x] Suggested solutions (numbered steps)
- [x] Stack trace viewer (first own-code frame highlighted, library runs collapsed, file name emphasized)
- [x] Copy actions (per section + whole analysis as Markdown)
- [x] Two-column layout (single column on mobile), Original Error section
- [x] Result screen replaces the input (back button), no long scrolling
- [-] Manual check on real devices / browsers (Chrome desktop + 390px viewport checked by screenshot; Safari/Firefox not)

## Language support (TR / EN)
- [x] UI language switch (TR / EN), saved in LocalStorage, follows browser language on first visit
- [x] Turkish explanations for all 55 error patterns (error input itself stays English)
- [x] Analysis re-renders in the new language instantly
- [x] Tests: every pattern has a Turkish text with the same structure and placeholders
- [ ] Review of the Turkish texts by a native speaker / community
- [ ] More languages (the structure allows it: `src/i18n/`, `analyzer/locale/`)

## Phase 5 — History
- [x] LocalStorage (`services/historyStorage.ts`: versioned key, corrupt-data and quota handling, 50 entries / size cap)
- [x] History listing
- [x] Previous analysis (re-analyzed from the stored input in the current language)
- [x] Delete history
- [x] Clear all (with inline confirmation)
- [ ] Manual browser check of the history screen (not done yet)

## Phase 6 — Quality
- [x] Unit and component tests (input utils, engine, parser, locale, history storage, analyze performance; HomePage flow and HistoryPanel with Testing Library)
- [x] Error pattern tests (each pattern must match its own sample)
- [x] Parser tests (all formats, robustness, performance)
- [x] Responsive checks (360px in Chrome: home, result, history; dark theme. Light theme and Safari/Firefox not checked)
- [-] Accessibility (contrast fixed to AA for text colors, focus moves to <main> on screen change, one h1 per screen, region role. Not done: screen reader test, keyboard-only walkthrough in a browser, skip link)
- [x] Performance (analyze on 20k-char worst-case inputs, both languages, under 1 s in tests; bundle 108 kB gzip)

## Phase 7 — Public Release
- [x] README finalization
- [x] Screenshots (`docs/assets/hero.png`, dark, English; light theme and Turkish shots not made)
- [-] GitHub release preparation (CHANGELOG 0.1.0 section, issue templates, package metadata done; owner still needs to commit, tag v0.1.0 and publish the release)
- [-] Cloudflare Pages deployment (`public/_headers` with CSP, tested locally with the real policy; the Pages project itself is not created)
- [ ] Community release
