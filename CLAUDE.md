# Agent rules
Stack: Playwright + TypeScript (strict). Targets: https://www.saucedemo.com (UI), https://restful-booker.herokuapp.com (API).
Commands: `npm run typecheck`, `npm test`, `npm run test:ui|test:api`, `npm run report`.

## Layers (dependencies go one way)
`tests → helpers/fixtures → helpers/ui/flows → helpers/ui/pages → helpers/utils | constants | config`
`tests → helpers/fixtures → helpers/api → helpers/config`
- Helpers are small functions, **one function = one action** (or one locator getter). No classes, no hidden state.
- Specs: no raw selectors / `page.locator`; only fixtures, flows, page functions and `expect`.
- `ui/pages`: no assertions, no navigation, no imports from other pages. Selectors live only here.
- `ui/flows`: only compose page functions (login, start checkout); no selectors.
- `api/*`: stateless, return raw `APIResponse`; the token is passed as an argument, never stored. Tests assert status/body.
- URLs and credentials only via `helpers/config/env.ts`. `.env` is git-ignored. Never log tokens or print secrets.
- Shared data in `helpers/constants`, shared tiny logic in `helpers/utils`; never copy between files.
- New page/endpoint = new file; do not grow one helper into doing several things.

## Stability
- No `waitForTimeout`, `networkidle`, `test.skip/only`, `.catch(() => {})` around checks. Use auto-waiting `expect`.
- Selectors: `getByTestId` (attribute `data-test`) or roles. **Inspect the live DOM before writing a selector; never guess.**
- Tests are independent; data is created inside the test/fixture; cleanup is in fixture teardown.
- **Verify real API behaviour with curl before asserting a status code.** Document quirks (e.g. DELETE 201) in README.

## Honesty rules (from mistakes logged in AI_WORKLOG.md)
- Do not write a claim in README/AI_WORKLOG (a bug, "site allows X", "not covered because Y") until it was reproduced.
- A mutation check counts only if the mutated test goes **red**. Check the edit really applied (macOS: `sed -i ''`).
- A test that pins a known bug must say so in its title/comment and reference the README bug id.

## Definition of done
`npm run typecheck` green; full suite green 3× in a row (`npx playwright test --repeat-each=3`); 0 skipped;
every new assertion mutation-checked; README (coverage, not covered, bugs) and AI_WORKLOG updated.
