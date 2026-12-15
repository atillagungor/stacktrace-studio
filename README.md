# StackTrace Studio

**Understand Errors. Fix Faster.**

Paste an error message or stack trace and get a clear explanation: what it means, likely causes, and step-by-step fixes.
Free, open source, local-first. Runs entirely in your browser. No account, no API key, no backend.

> **Status: early development (Phase 1).** The UI, example errors and theming work.
> The analysis engine, stack trace parser and history are not built yet. See [ROADMAP.md](ROADMAP.md).

## Privacy
Your error text is analyzed in the browser and is never uploaded. No analytics, no external requests.
History (when added) is stored only in your browser's LocalStorage and can be cleared at any time.

## Getting started
Requires Node.js 20+.

```bash
npm install
npm run dev      # start dev server
npm run build    # typecheck + production build into dist/
npm test         # run unit tests
```

## Tech
React, TypeScript, Vite, plain CSS, LocalStorage, Vitest.

## Deploy
`npm run build` produces a static `dist/` folder. Host it on Cloudflare Pages or GitHub Pages. No server needed.

## Documentation
Start at [docs/INDEX.md](docs/INDEX.md). Contributions: [CONTRIBUTING.md](CONTRIBUTING.md). Security: [SECURITY.md](SECURITY.md).

## License
[MIT](LICENSE)
