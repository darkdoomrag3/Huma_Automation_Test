# Notes — approach & rationale

## Why Page Object Model (POM)

The suite follows Playwright’s documented POM pattern: each area of the app is represented by a small class that owns **locators** and **behaviors**. Tests stay thin; selectors live in `pages/*.page.ts`.

## Serving `index.html` over HTTP (not `file://`)

The repo file **`index.html`** is still the only UI; it is **mounted at `/`** by a tiny static server (`npx serve`) declared in **`playwright.config.ts`** (`webServer` + `use.baseURL`). Tests call **`await page.goto('/')`**, which loads that same HTML file.

Reasons:

1. **`#root` is filled by JavaScript.** Under many `file://` setups the page looks blank in automation or storage behaves oddly, so Playwright never sees `[data-testid="auth-form"]` and times out on the name field.
2. **Manual “double‑click index.html” on Windows** often fails if `.html` is not associated with a browser, or the wrong handler opens. Use **`npm run serve:app`** then open **`http://127.0.0.1:4173`** in Chrome/Edge instead.

## Selector strategy

**`AuthPage`** uses **`getByTestId('auth-form').locator('input[type="text"]')`** and waits for the form to be visible first.

## CI vs local

GitHub Actions runs `npx playwright install --with-deps` before tests. Locally: `npm ci` then `npx playwright install` once.

## Traceability

`TEST_PLAN.md` and `TEST_CASES.md` map scenarios to specs.
