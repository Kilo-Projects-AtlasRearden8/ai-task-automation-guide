# AI Task Automation Guide

A friendly, beginner's manual for automating everyday tasks with AI: email drafts, meeting summaries, reminders, and shopping lists. Plain English, no-code setup, and a printable automation planner you can fill out by hand.

Credit: Asdale Dynamics, LLC

## What this is

This guide is for office workers, nurses, small-business owners, parents, caregivers, and anyone who has never automated anything before. If you spend part of your day copying text between apps, typing the same email over and over, or forgetting things on your to-do list, this is for you.

You do not need to install anything, pay for anything, write code, or create accounts. If you can copy and paste, you can use this guide.

It includes:

- **docs/** — four beginner-friendly guides (3,000+ words each) with real-world examples, step-by-step instructions, printable worksheets, and links that work on your computer:
  - `docs/01-email-drafts.md` — writing email drafts with AI
  - `docs/02-meeting-summaries.md` — turning messy meeting notes into clean summaries
  - `docs/03-reminders-shopping-lists.md` — building reminder lists and shopping lists that actually get used
  - `docs/04-automation-planner.md` — a printable planner, one task per week
- **site/** — a static HTML version of the manual; open `site/index.html` in any web browser
- **tools/** — small local-first helper scripts (no dependencies, no API keys, works offline)
- **test/** — automated tests that run offline with `npm test`

## Usage

All commands below are copy-paste ready. No secrets, no personal data, and no account setup required.

**Open the HTML site in your browser:**

```bash
# macOS
open site/index.html

# Linux
xdg-open site/index.html

# Windows
start site/index.html
```

Or read the Markdown guides directly in any text editor or Markdown viewer:

```bash
docs/01-email-drafts.md
docs/02-meeting-summaries.md
docs/03-reminders-shopping-lists.md
docs/04-automation-planner.md
```

**Run the helper tools (no install, no API keys, works offline):**

```bash
node tools/draft-email.js
node tools/meeting-summary.js
node tools/reminders.js
node tools/shopping-list.js
```

**Run the automated tests:**

```bash
npm test
```

## How to get started

Pick the task that bugs you most and try it once this week:

1. **Email drafts** — use AI to write the first draft of an email you have been putting off.
2. **Meeting summaries** — turn rough notes from one meeting into a clean summary with decisions and action items.
3. **Reminders** — turn a messy list of things to remember into a clean, timed list and set the reminders in your phone.
4. **Shopping lists** — turn a random list into categorized checkboxes and use it at the store.

Each guide has a prompt template you can copy and paste into any free AI chat tool, plus filled-in examples you can adapt.

## Privacy

Never paste patient names, health information, passwords, account numbers, or home addresses into an AI chat. Use placeholders like `[Patient name]` and fill them in yourself after the AI drafts.

This guide is educational — it is not medical advice, not legal advice, and never a substitute for a clinician, pharmacist, or attorney.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See `LICENSE`.

## About Asdale Dynamics, LLC

Asdale Dynamics, LLC is an Indiana company founded in October 2026 by Dylan Asdale, a registered nurse turned AI author. The LLC publishes plain-English books and guides about AI, including *The Massive AI Manual*, and the hub site dylanasdale.github.io.

Everything here is written like a friend would explain it: step by step, never condescending, and always tested. The LLC's focus is beginner-friendly AI education, books and guides, and practical tools it can publish or sell.
