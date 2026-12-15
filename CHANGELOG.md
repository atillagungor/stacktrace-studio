# Changelog

Format: [Keep a Changelog](https://keepachangelog.com/). Versioning: SemVer.

## [Unreleased]

### Added
- Project foundation: React, TypeScript, Vite, Vitest.
- Main screen with terminal-style error input (paste, clear, character count, length limit and warning).
- Example errors: C#, JavaScript, Python, Node.js, Java.
- Light and dark theme, responsive layout.
- Documentation set (CLAUDE.md, docs/, ROADMAP.md).

- Rule-based analysis engine: 37 error patterns (React, .NET/C#, Node.js, JavaScript/TypeScript, Python, Java, PHP, SQL, HTTP 404/500) and technology detection.
- Analyze button produces a result: summary, facts found in the input, possible causes (marked not verified), solutions, prevention tips, confidence.
- Unknown errors get generic guidance instead of an invented explanation.

### Not yet implemented
- Stack trace parser, full results view (copy actions, stack viewer), history.
