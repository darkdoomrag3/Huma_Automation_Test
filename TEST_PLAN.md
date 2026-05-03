# Test plan — Tic-Tac-Toe (`index.html`)

## Scope

Single-page application: anonymous registration/login (localStorage-backed user), playable tic-tac-toe vs computer (difficulty levels), profile editing, game history, theme and language preferences.

## Risks & priorities

| Area | Risk | Priority |
|------|------|----------|
| Auth | Wrong credentials, duplicate accounts, empty/short names | Critical |
| Session | Logout clears session; returning user can log in | Critical |
| Game | Illegal moves blocked; win/draw detection; AI move timing | Critical |
| Persistence | History and profile survive reload within same browser storage | High |
| Theme & language | Theme/language apply correctly and persist | High |
| Destructive flows | Delete account / clear history (confirm dialogs) | Medium |

## Critical scenarios (must be covered)

1. **Auth**: Register valid user → lands in authenticated area with navigation (Play).
2. **Auth validation**: Submit without name → user-visible error (alert).
3. **Auth validation**: Register again with an existing display name (after logout, still on register) → `auth-error` (“already taken”, prompt to log in).
4. **Auth**: Log out → auth form again; log in with same display name → success.
5. **Game**: Start Easy game → play moves → reach human win state (validates board, AI cadence, outcome UI).
6. **Game**: **New game** clears board after moves were played.
7. **Theme & language**: Theme toggle switches `data-theme` on `<html>`.
8. **Theme & language**: Language select switches `lang` (and RTL where applicable).
9. **Profile**: Change display name → success feedback.
10. **History**: After a recorded win, History shows a row with a win result.

## Out of scope (time-box / non-critical for this delivery)

- Exhaustive boundary matrix for every string in Persian UI.
- Formal accessibility audit beyond basic roles used in automation.
- Performance / load testing.

