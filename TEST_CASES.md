# Test cases — mapping to automation

Columns follow a lightweight traceability matrix from plan → case → spec.

| ID | Scenario | Automated spec file | Test title |
|----|----------|---------------------|------------|
| TC-AUTH-01 | Register | `tests/auth.spec.ts` | register shows Play |
| TC-AUTH-02 | Empty name | `tests/auth.spec.ts` | empty name shows error |
| TC-AUTH-03 | Duplicate register | `tests/auth.spec.ts` | duplicate register shows auth-error |
| TC-AUTH-04 | Login | `tests/auth.spec.ts` | login after logout |
| TC-AUTH-05 | Logout | `tests/auth.spec.ts` | logout returns to auth form |
| TC-THEME-01 | Theme | `tests/theme-language.spec.ts` | theme toggles on html element |
| TC-THEME-02 | Language | `tests/theme-language.spec.ts` | language updates html lang |
| TC-GAME-01 | New game | `tests/game.spec.ts` | New game clears board |
| TC-GAME-02 | Hint | `tests/game.spec.ts` | Hint enabled on player turn |
| TC-GAME-03 | Win Easy | `tests/game.spec.ts` | Human wins on Easy |
| TC-PROFILE-01 | Profile save | `tests/profile.spec.ts` | save profile shows success |
| TC-HISTORY-01 | History win | `tests/history.spec.ts` | win recorded in table |

Opening the app in tests: **`openAppWithCleanStorage(page)`** in **`open-app.ts`** → **`await page.goto('/')`** with **`baseURL`** set to the **`serve`** instance that exposes **`index.html`** (see **`playwright.config.ts`**).

To open the game manually in a browser: **`npm run serve:app`**, then visit **`http://127.0.0.1:4173`** (use this if double‑clicking **`index.html`** does nothing on Windows).

## Page objects (POM)

| Page object | Responsibility |
|-------------|----------------|
| `pages/header.page.ts` | Theme, language, title bar; uses **`open-app.ts`** to load pages |
| `pages/auth.page.ts` | Auth form interactions |
| `pages/nav.page.ts` | Post-login navigation |
| `pages/game.page.ts` | Board, difficulty, outcome waits |
| `pages/profile.page.ts` | Profile form |
| `pages/history.page.ts` | History table assertions |
