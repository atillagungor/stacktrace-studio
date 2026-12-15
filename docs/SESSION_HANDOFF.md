# Session Handoff

Update at the end of every meaningful session. Keep only the latest state, not a diary.

## Last session: 2026-12-15 — Phase 0 + Phase 1

**Done:** scaffold, docs, main UI, examples, theme, build + tests green.
**Not done:** everything from Phase 2 onward. Responsive layout not yet checked manually in a browser.
**Git:** local repo initialized, nothing committed. GitHub repo not created yet.

## Next step
Phase 2 — Error Analysis Engine. Suggested order:
1. Define the pattern/rule shape in `src/features/analyzer/` (see `ARCHITECTURE.md`).
2. Technology detection + patterns for the 5 examples first, with tests.
3. Wire the Analyze button to a minimal result view (full UI is Phase 4).

## Continue on another machine
1. `git clone <repo-url>` (or `git pull` if already cloned)
2. `npm install`
3. `npm run dev`
4. Read `CLAUDE.md` → `docs/INDEX.md` → this file, then continue from "Next step".
Before leaving a machine: commit and push, and update this file.
