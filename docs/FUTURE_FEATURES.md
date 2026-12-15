# Future Features (not in the Community roadmap)

None of this is built. The Community version must stay fully usable without any of it.

## Optional AI-assisted analysis
- OpenAI API and Claude API integration.
- Richer explanations than the rule-based engine.
- Analysis of code snippets alongside the error.
- Compare multiple candidate solutions.
- Generate an example fixed code snippet.

## Principles
- Strictly opt-in. Off by default. The rule-based engine stays the baseline.
- Bring-your-own key. The user enters their own API key; it is stored only in the user's browser
  and sent only directly from the browser to the chosen provider. Never to any StackTrace Studio server.
- Clear warning before first use: the error text will be sent to a third-party provider.
- Mask secrets (tokens, keys, passwords, connection strings, emails) before anything is sent.
- AI output is labeled as AI-generated and never shown as verified fact.
- Show what exactly will be sent before sending.

## Architecture hook
The UI calls one `analyze(input)` contract (see `ARCHITECTURE.md`). An AI analyzer would be another
implementation of it, selected by a user setting. No other part of the app should need to change.

## Other ideas
- Export/share analysis (with secret masking).
- More languages and frameworks as pattern packs.
- Community-contributed pattern files.
