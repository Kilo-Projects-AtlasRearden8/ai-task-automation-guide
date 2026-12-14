# AI Task Automation Guide

A beginner's manual for automating everyday tasks with AI: email drafts, meeting summaries, reminders, and shopping lists. Plain English, no-code setup, printable automation planner.

Credit: Asdale Dynamics, LLC

## What this is

This guide helps office workers, nurses, small-business owners, and anyone who has never automated anything before use AI for repetitive admin work. It includes:

- **docs/** — four beginner guides (3000+ words each) with worksheets, examples, and local links:
  - `docs/01-email-drafts.md` — writing email drafts with AI
  - `docs/02-meeting-summaries.md` — turning meeting notes into summaries
  - `docs/03-reminders-shopping-lists.md` — reminder lists and shopping lists
  - `docs/04-automation-planner.md` — a printable planner, one task per week
- **site/** — a static HTML version of the manual; open `site/index.html` in your browser
- **tools/** — small local-first helper scripts (no dependencies, no API keys)
- **test/** — automated tests that run offline with `npm test`

## Usage

Read the manual

Open the HTML site in any browser:
```
open site/index.html
```
Or:
```
# on Linux
xdg-open site/index.html

# on macOS
open site/index.html
```

Or read the Markdown guides directly:
```
# any Markdown viewer or text editor
docs/01-email-drafts.md
docs/02-meeting-summaries.md
docs/03-reminders-shopping-lists.md
docs/04-automation-planner.md
```

Run the helper tools (no install, no API keys, works offline):
```
node tools/draft-email.js
node tools/meeting-summary.js
node tools/reminders.js
node tools/shopping-list.js
```

Run the automated tests:
```
npm test
```

All commands are copy-paste ready. No secrets, no personal data, and no account setup required.

## Privacy

Never paste patient names, health information, passwords, account numbers, or home addresses into an AI chat. Use placeholders like `[Patient name]` and fill them in yourself. This guide is educational &mdash; not medical advice, not legal advice.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See `LICENSE`.

## About

Asdale Dynamics, LLC is an Indiana company founded in October 2026 by Dylan Asdale, a registered nurse turned AI author. The LLC publishes plain-English books and guides about AI, including *The Massive AI Manual*, and the hub site dylanasdale.github.io. Everything is written like a friend would explain it: step by step, never condescending, and always tested.
