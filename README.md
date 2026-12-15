<div align="center">

<img src="public/favicon.svg" alt="StackTrace Studio logo" width="72" height="72" />

# StackTrace Studio

**[Try it live → sts.atillaagungorr.workers.dev](https://sts.atillaagungorr.workers.dev/)**

### Understand Errors. Fix Faster.

Paste an error or stack trace. Get a clear explanation, the likely causes and step-by-step fixes.<br />
**Free. Open source. Runs 100% in your browser.**

[![License: MIT](https://img.shields.io/badge/license-MIT-6366f1.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-61dafb.svg?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff.svg?logo=vite&logoColor=white)](https://vite.dev/)
[![Local-first](https://img.shields.io/badge/privacy-local--first-22c55e.svg)](#-privacy-first)
[![No backend](https://img.shields.io/badge/backend-none-lightgrey.svg)](#-privacy-first)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

[Features](#-features) · [How it works](#-how-it-works) · [Supported tech](#-supported-technologies) · [Quick start](#-quick-start) · [Roadmap](#-roadmap) · [Contributing](#-contributing)

<br /><br />

<img src="docs/assets/hero.png" alt="StackTrace Studio analyzing a TypeError: explanation, solution steps, parsed stack trace" width="900" />

</div>

---

> **Status: v0.1, first public release.** Analysis engine, stack trace parser, results screen, history and TR/EN support all work.
> The set of known errors is still small (55 patterns, 20 of them C# compiler errors) and grows with contributions. Anything not recognized is reported as unknown instead of guessed. Feedback and new error patterns are welcome.

## Why?

Error messages are written for compilers, not for people. You copy a wall of red text from the terminal, then spend ten minutes
searching for what it means. StackTrace Studio does the first step for you: it tells you **what the error means, where in
your code it points, why it probably happened, and what to try first.**

No account. No API key. No upload. Your error text never leaves your browser.

## ✨ Features

| | |
|---|---|
| 🔎 **Error explanation** | Plain-language summary of what the error means, with details taken from your own message (module name, port, file, code). |
| 🧭 **Technology detection** | Detects C#, .NET, JavaScript, TypeScript, Node.js, Python, Java, PHP, SQL and React. Says so clearly when it is only a best guess. |
| 📍 **Stack trace parser** | Extracts function, file, line and column from JS/Node, Python, Java, .NET and PHP traces, and separates your code from library frames. |
| 🧪 **Facts vs. hypotheses** | What was *found in your input* is kept apart from *possible causes*, which are labeled as not verified. |
| 🚫 **No made-up answers** | If an error is not in the known patterns, it tells you so and gives general debugging guidance instead of guessing. |
| 🌍 **Turkish and English** | Switch the whole interface and every explanation between TR and EN. The error you paste stays as it is. |
| 🌗 **Dark and light themes** | Developer-tool look with a responsive layout. |
| 🕘 **Local history** | Past analyses are kept in your browser only. Reopen, delete one, or clear everything. |
| 📋 **Copy anything** | Copy a single section or the whole analysis as Markdown for an issue, PR or chat. |
| 🧩 **Easy to extend** | Every known error is one data record. Adding a pattern needs no engine changes. |

## 🧠 How it works

You paste this:

```text
TypeError: Cannot read properties of undefined (reading 'name')
    at getUserName (src/services/user.ts:24:15)
    at renderProfile (src/components/Profile.tsx:18:22)
    at Layer.handle (node_modules/express/lib/router/layer.js:95:5)
```

StackTrace Studio shows:

- **Detected:** JavaScript · TypeScript · Node.js · React, high confidence
- **Found in your input:** error type `TypeError`, first non-library frame `src/services/user.ts:24:15` in `getUserName`
- **Possible causes** *(not verified)*: data not loaded yet, unexpected API response shape, a function that returned `undefined`...
- **Suggested solutions:** open that line, find which value is `undefined`, fix the source, guard with `?.` if it can be missing
- **Stack trace:** your first own-code frame marked "start here", `node_modules` and runtime frames collapsed

It is a **rule-based engine**: regular expressions, error codes and known exception names, all running in your browser.
No AI model is involved, so results are fast, predictable and work offline.

## 🧰 Supported technologies

| Area | Examples of recognized errors |
|---|---|
| **C# / .NET** | `NullReferenceException`, `IndexOutOfRangeException`, `InvalidOperationException`, compiler errors such as `CS0029`, `CS0266`, `CS0246`, `CS0103`, `CS1002`, `CS1061`, `CS1519` (also matched when the code is missing from the output) |
| **JavaScript / TypeScript** | `Cannot read properties of undefined`, `is not a function`, `ReferenceError`, `SyntaxError`, invalid JSON, module not found |
| **Node.js** | `ECONNREFUSED`, `ENOENT`, `EADDRINUSE` |
| **React** | Invalid hook call, objects as a React child, missing `key`, hydration mismatch |
| **Python** | `ModuleNotFoundError`, `ImportError`, `NameError`, `NoneType` attribute, `IndexError`, `KeyError`, `IndentationError` |
| **Java** | `NullPointerException`, `IndexOutOfBoundsException`, `ClassNotFoundException` |
| **PHP** | undefined function, member function on null, parse error |
| **SQL** | syntax errors, connection / login failures, unique constraint violations |
| **HTTP** | 404 and 500 |

Stack trace formats: V8 (Chrome / Node), Firefox / Safari, Python, Java / Kotlin, .NET, PHP, plus compiler locations such as `Program.cs(7,9)` and `file.ts:10:5`.

The list grows through data, see [Contributing](#-contributing).

## 🔒 Privacy first

- Analysis runs **entirely in your browser**. Your error text is never uploaded.
- **No backend, no database, no account, no API key, no analytics, no external requests.**
- History lives in your browser's LocalStorage only (last 50 analyses). You can delete entries or clear it at any time.
- The hosted build ships a strict Content-Security-Policy (`public/_headers`) that blocks every network request from the page.
- Error messages often contain tokens, connection strings or personal data. Any future export or share feature will mask secrets first.

Details: [SECURITY.md](SECURITY.md).

## 🚀 Quick start

Requires **Node.js 20+**.

```bash
git clone https://github.com/atillagungor/stacktrace-studio.git
cd stacktrace-studio
npm install
npm run dev        # http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build a static site into `dist/` |
| `npm run preview` | Preview the production build |
| `npm test` | Run unit and component tests |

## 🌐 Deploying

The build is a plain static folder (`dist/`, relative paths), so it works from any host or sub-path. No server needed.

- **Cloudflare Pages** (recommended): connect the repo, build command `npm run build`, output directory `dist`. The security headers in `public/_headers` are applied automatically.
- **GitHub Pages**: publish the contents of `dist/`. Headers are not supported there, so the CSP is not applied.

## 🗺️ Roadmap

| Phase | | Status |
|---|---|---|
| 0 | Project foundation | ✅ Done |
| 1 | Main UI: input, examples, themes, responsive | ✅ Done |
| 2 | Error analysis engine | ✅ Done |
| 3 | Stack trace parser | ✅ Done |
| 4 | Results screen: two-column layout, stack viewer, copy actions | ✅ Done |
| – | Turkish / English support | ✅ Done |
| 5 | History (LocalStorage) | ✅ Done |
| 6 | Quality: tests, accessibility, performance | ✅ First pass done |
| 7 | Public release: screenshots, deployment | 🚧 In progress |

Details and task-level status: [ROADMAP.md](ROADMAP.md). Optional AI features are a separate, opt-in idea and are *not* part
of the Community roadmap: [docs/FUTURE_FEATURES.md](docs/FUTURE_FEATURES.md).

## 🤝 Contributing

The easiest way to help is **adding an error pattern**. A pattern is one record in `src/features/analyzer/patterns/`:

```ts
{
  id: "py-key-error",
  technologies: ["Python"],
  match: [/KeyError: ([^\n]+)/],            // {1} below comes from this capture group
  title: "KeyError",
  category: "Missing key",
  severity: "error",
  summary: "The dictionary has no key {1}.",
  possibleCauses: ["The key is misspelled or has a different type..."],
  solutions: ["Print the dictionary's keys...", "Use d.get(key, default)..."],
  prevention: ["Validate external data before using it."],
  sample: `Traceback (most recent call last):\n  File "profile.py", line 6, in <module>\nKeyError: 'email'`,
}
```

Add the Turkish text in `src/features/analyzer/locale/tr/` too. Every pattern must match its own `sample` and have a Turkish text with the same structure; the test suite checks both. Read [CONTRIBUTING.md](CONTRIBUTING.md) first.
Please do not invent explanations: if unsure, leave it out or lower the confidence.

## 🏗️ Tech stack

React 19 · TypeScript (strict) · Vite · plain CSS · LocalStorage · Vitest · [lucide](https://lucide.dev/) icons.
Deliberately small: no UI framework, no state library, no backend.

Project docs for contributors and AI assistants start at [docs/INDEX.md](docs/INDEX.md).

## 📄 License

[MIT](LICENSE). Free to use, modify and distribute.
