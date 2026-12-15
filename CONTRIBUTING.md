# Contributing

Thanks for helping. The project is small on purpose; please keep it simple.

## Setup
```bash
npm install
npm run dev
```

## Before opening a PR
- `npm run build` and `npm test` must pass.
- New error patterns need a realistic `sample` and a Turkish text in `src/features/analyzer/locale/tr/` (see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)). If you do not speak Turkish, say so in the PR and a maintainer will translate it.
- UI strings go through `t()` and need both English and Turkish entries.
- No new dependencies without discussion.
- Nothing may send user input to any server. Privacy is a core rule.
- Never invent explanations: if unsure, lower the confidence or leave the pattern out.

## Good first contributions
- New error patterns (any supported language).
- Stack trace formats for more languages.
- Accessibility and responsive fixes.

Project docs start at [docs/INDEX.md](docs/INDEX.md).
