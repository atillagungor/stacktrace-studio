# Product

**StackTrace Studio — Understand Errors. Fix Faster.**
A free, open-source (MIT), local-first web app. The user pastes an error or stack trace; the app explains it.
No backend, no account, no API key, no analytics. Everything runs in the browser.

## Goal
Help developers actually understand an error, not just rewrite it.

## Output of an analysis
- Error summary (what it means)
- Detected technology (can be several; say clearly when unsure)
- Possible causes (hypotheses, labeled as such)
- Suggested solutions (step by step)
- Prevention tips
- Stack trace: function, file, line, column
- Original error text
- Confidence level
- Each section copyable

## Supported technologies (v1)
C#, .NET, JavaScript, TypeScript, Node.js, Python, Java, PHP, SQL, React, General/Unknown.

## Initial error coverage (grows over time, as data)
NullReferenceException, NullPointerException, TypeError, ReferenceError, SyntaxError,
"Cannot read properties of undefined", Module not found, ECONNREFUSED, ENOENT, IndexOutOfRangeException,
InvalidOperationException, CS0246, CS0103, HTTP 404/500, SQL syntax errors, DB connection errors.

## Rules
- Unknown error -> "Bu hata henüz tanımlı hata desenleri arasında bulunamadı." plus generic guidance. Never invent.
- Possible causes are separate from verified facts.
- History lives in LocalStorage only; user can delete one entry or all.
- Example errors on first open, so the input is never an empty dead end.

## Design
Modern, minimal developer-tool look (dark + light). Inspired by Raycast / Linear / VS Code, never copied.
Result layout idea: analysis on the left, stack trace on the right. Responsive is required.

## Out of scope (v1)
AI APIs, accounts, backend, Local Bridge / terminal integration, analytics. See `FUTURE_FEATURES.md` for AI plans.
