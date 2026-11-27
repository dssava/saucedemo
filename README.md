# QA Automation task: saucedemo (UI) + restful-booker (API)

Playwright + TypeScript. CI: GitHub Actions on every push, HTML report uploaded as artifact `playwright-report`.

## Run
```bash
npm ci
npx playwright install chromium
cp .env.example .env      # optional: values are public demo creds, defaults are built in
npm test                  # all (16 tests)   | npm run test:ui | npm run test:api
npm run typecheck
npm run report            # open HTML report
```

## Structure
```
helpers/
  config/env.ts            env + defaults (single place for URLs/creds)
  constants/               products, users, checkout data (no magic strings in tests)
  utils/                   tiny pure helpers (test-id slug, money parsing)
  ui/pages/                one function = one action or one locator on a page (login, inventory, cart, checkout)
  ui/flows/                compose page functions into steps (login, checkout, navigation); no selectors
  api/                     one function per endpoint (auth, booking), builder, headers, types
  fixtures/test.ts         DI: `loggedIn` page, `authToken`, `booking` (created + cleaned up in teardown)
tests/ui, tests/api        specs: business steps + asserts, no selectors
```
Decisions: modelled on a large-suite layout (`helpers/` split by type). Helpers are small, independent functions
`(page, args)`: no hidden state (the API token is passed explicitly), pages never import pages, only flows and
fixtures compose them. Tests are independent and create their own data; cleanup lives in fixture teardown; no sleeps;
no skips; creds only via env, `.env` git-ignored, tokens never logged, workflow has read-only permissions.
Details for the agent: `CLAUDE.md`.

## Covered
| Area | Tests |
| --- | --- |
| UI auth | login ok; wrong password; locked_out_user |
| UI catalog | 6 products; sort name A→Z/Z→A; sort price low→high/high→low (order verified) |
| UI cart | add + badge + contents; remove last item → empty |
| UI checkout | full order, total = subtotal + tax; empty form validation |
| API | auth → create → update → delete → GET 404; update/delete without token → 403; unknown id → 404; invalid body; bad credentials |

## Deliberately not covered
`problem_user` / `performance_glitch_user` and other users; cross-browser and mobile; visual/performance/load tests;
API schema validation, `PATCH`, filtering `GET /booking`; automating BUG-03 (expected behaviour for an empty cart is not specified, so no test pins it);
bonus pipeline (text case → test) not done. Public demo services can be flaky → 1 retry on CI only.

## Findings (restful-booker, verified with curl 2026-11-26)
**BUG-01 · Failed auth returns 200 OK**
Steps: `POST /auth {"username":"x","password":"y"}`. Expected: 401 (or 4xx). Actual: `200 {"reason":"Bad credentials"}`; clients checking only status think login succeeded.

**BUG-02 · Invalid booking body causes 500**
Steps: `POST /booking` with `{"firstname":"a"}` (required fields missing). Expected: 400 with validation message. Actual: `500 Internal Server Error`, body `Internal Server Error`.

**BUG-03 · Checkout can be started with an empty cart (saucedemo, Chromium, 2026-11-26)**
Steps: 1. Log in as `standard_user`. 2. Without adding products open the cart (`/cart.html`). 3. Click *Checkout*.
Expected: checkout is blocked (button disabled or message "cart is empty"). Actual: user lands on `/checkout-step-one.html` and can proceed with an empty order.

Observation (contract quirk, not a bug per docs): successful `DELETE /booking/{id}` returns `201 Created`, not 204/200.
Each bug above was reproduced manually/with curl before being written down; none are invented.
