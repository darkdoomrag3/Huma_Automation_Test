# Tic-Tac-Toe — Playwright end-to-end suite

Single-page **`index.html`** app (register/login, game vs computer, profile, history, theme/language) with automated checks written for [**Playwright**](https://playwright.dev/) and **TypeScript**.

## What’s in this repo

| Area | Location |
|------|-----------|
| Test automation | `tests/*.spec.ts` |
| Page Object Model | `pages/*.page.ts` |
| App bootstrap for specs | `open-app.ts`, `playwright.config.ts` |
| Written plan & traceability | `TEST_PLAN.md`, `TEST_CASES.md` |
| Approach notes | `NOTES.md` |
| Original task brief | `INSTRUCTIONS.md` |

CI runs the suite on push/PR to `main` or `master` (see `.github/workflows/playwright.yml`).

## Requirements

- **Node.js** (LTS recommended)
- npm

## Setup

```bash
npm ci
npx playwright install
```

## Run tests

```bash
npm test
```

Interactive UI mode:

```bash
npm run test:ui
```

Playwright starts a local static server for `index.html` via **`webServer`** in **`playwright.config.ts`** (no manual serve needed for `npm test`).

## Try the app in a browser

```bash
npm run serve:app
```

Open **`http://127.0.0.1:4173`**. On Windows, opening **`index.html`** directly can mis-handle **`file://`** and JS; serving the folder avoids that (see **`NOTES.md`**).

## Project layout (short)

```text
tests/           # specs (auth, game, profile, history, theme/language)
pages/           # locators & actions (POM)
open-app.ts      # open app / clean storage helpers
index.html       # application under test
```

## Documentation

- **`TEST_PLAN.md`** — scope, risks, critical scenarios, out-of-scope items  
- **`TEST_CASES.md`** — case IDs mapped to spec files and test titles  
- **`NOTES.md`** — POM, HTTP vs `file://`, selectors, CI notes  


