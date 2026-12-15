# Changelog

Format: [Keep a Changelog](https://keepachangelog.com/). Versioning: SemVer.

## [Unreleased]

## [0.1.0] - 2026-12-15

### Added
- Release preparation: README screenshot, deployment notes, Content-Security-Policy and security headers for Cloudflare Pages (`public/_headers`, hash checked by a test), issue templates.
- Project foundation: React, TypeScript, Vite, Vitest.
- Main screen with terminal-style error input (paste, clear, character count, length limit and warning).
- Example errors: C#, JavaScript, Python, Node.js, Java.
- Light and dark theme, responsive layout.
- Documentation set (CLAUDE.md, docs/, ROADMAP.md).

- Rule-based analysis engine: 37 error patterns (React, .NET/C#, Node.js, JavaScript/TypeScript, Python, Java, PHP, SQL, HTTP 404/500) and technology detection.
- Analyze button produces a result: summary, facts found in the input, possible causes (marked not verified), solutions, prevention tips, confidence.
- Unknown errors get generic guidance instead of an invented explanation.

- Stack trace parser: extracts function, file, line and column from V8 (Chrome/Node), Firefox/Safari, Python, Java/Kotlin, .NET and PHP traces and compiler locations. Marks library frames and reports the first frame in your own code.
- Stack trace list in the result view.
- README rewritten for GitHub.
- Component tests for the home flow and history panel.
- Accessibility: higher-contrast secondary text and warning color (AA), focus moves to the main area when the screen changes, one heading level 1 per screen.
- Hero title follows the UI language; flat primary button; "Analyze another error" clears the editor.
- History: analyses are saved in this browser (LocalStorage, max 50 entries, same input is not stored twice). Open a past analysis (re-analyzed in the current language), delete one entry, or clear all with confirmation.

- New result screen: hero card with severity, numbered solution steps, collapsible causes and prevention, stack viewer that highlights your first own-code frame and collapses library frames, found-in-input facts, collapsed original error. Two columns on desktop, one on mobile. The input screen is replaced by the result, with a back button.
- Copy buttons per section and "Copy as Markdown" for the whole analysis.
- Turkish / English language switch (UI and all explanations). The error text you paste stays as it is.

### Fixed
- Safari-style message `undefined is not an object (evaluating ...)` produced a garbled summary.

### Not yet implemented
- History.
