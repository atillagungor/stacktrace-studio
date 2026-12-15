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
- [x] Error detection (37 patterns: React, .NET, Node, JS, Python, Java, PHP, SQL, HTTP)
- [x] Technology detection (weighted signatures, multi-technology, "best guess" flag)
- [x] Pattern matching (data-driven, ordered, placeholders from captures)
- [x] Error explanations
- [x] Possible causes (labeled "not verified", separate from facts)
- [x] Suggested solutions
- [x] Unknown errors: no invented explanation, generic guidance
- [x] Analyze button wired to the engine (minimal result view)

## Phase 3 — Stack Trace Parser
- [ ] Stack trace parsing
- [ ] File path detection
- [ ] Line/column extraction
- [ ] Function name extraction
- [ ] Multiple language formats

## Phase 4 — Analysis Results
- [-] Error summary (minimal view exists)
- [-] Technology badge (minimal view exists)
- [-] Confidence level (minimal view exists)
- [-] Possible causes (minimal view exists)
- [-] Suggested solutions (minimal view exists)
- [ ] Stack trace viewer
- [ ] Copy actions
- [ ] Two-column layout, Original Error section

## Phase 5 — History
- [ ] LocalStorage
- [ ] History listing
- [ ] Previous analysis
- [ ] Delete history
- [ ] Clear all

## Phase 6 — Quality
- [-] Unit tests (input utils + engine tested so far)
- [x] Error pattern tests (each pattern must match its own sample)
- [ ] Parser tests
- [ ] Responsive checks
- [ ] Accessibility
- [ ] Performance

## Phase 7 — Public Release
- [ ] README finalization
- [ ] Screenshots
- [ ] GitHub release preparation
- [ ] Cloudflare Pages deployment
- [ ] Community release
