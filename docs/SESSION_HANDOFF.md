# Session Handoff

Update at the end of every meaningful session. Keep only the latest state, not a diary.

## Last session: 2026-12-15 — Phase 2 (analysis engine)

**Done:** rule-based engine (37 patterns, technology detection), Analyze wired to a minimal result view, 57 tests green, build green.
**Not done:** stack trace parsing (Phase 3), full results screen (Phase 4), history (Phase 5). UI not yet checked in a real browser (responsive, both themes).
**Git:** repo github.com/atillagungor/stacktrace-studio; Phase 0/1 pushed. Phase 2 changes are uncommitted; the owner commits manually.
**Decision to revisit:** the unknown-error message is Turkish + English (required Turkish wording) while the UI is English. Decide on UI language / i18n later.

## Next step
Phase 3 — Stack Trace Parser:
1. `src/features/analyzer/stack/`: one small parser per format (JS/Node, Python, Java, .NET, PHP).
2. `parseStackFrames(text)` picks parsers by line shape and never throws.
3. Fill `stackFrames` in `analyze()`; tests per format (the pattern samples are a good start).

## Continue on another machine
1. `git clone <repo-url>` (or `git pull` if already cloned)
2. `npm install`
3. `npm run dev`
4. Read `CLAUDE.md` → `docs/INDEX.md` → this file, then continue from "Next step".
Before leaving a machine: commit and push, and update this file.
