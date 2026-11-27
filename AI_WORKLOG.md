# AI worklog

## 1. Tools and roles
- **Agent:** Claude Code (Sonnet 5.5) in the terminal. It wrote the code, tests, CI and docs, ran the tests and checked live API behaviour.
- **Me:** gave the task and the architecture guide, set the constraints, reviewed and accepted/rejected results, asked for re-checks.
- **Not delegated:** deciding scope (what to skip, no bonus pipeline) and final read-through of the docs.

## 2. Agent instructions
[`CLAUDE.md`](CLAUDE.md): one-way layers (`tests → fixtures → pages/client → config`), no selectors in specs, no sleeps/skips,
creds only via `env.ts`, check API behaviour with curl before asserting, definition of done (typecheck, 3× green, mutation check).

## 3. Key prompts (my words, translated from Russian; the original is in the chat)
| # | Prompt | Effect |
|---|---|---|
| 1 | "Read `TEST-TASK-ARCHITECTURE.md` and the task PDF and do the task. Keep it short and clean by OOP norms, don't add complicated architecture, make it as simple as possible **but security must not suffer**. The architecture file is only a guide, don't put it in the product." | Single package, 2 Playwright projects, POM + fixtures, env config, read-only CI. Heavy parts of the guide (monorepo, gates, pipeline) were dropped on purpose. |
| 2 | "Check that it works" | Clean `npm ci` + typecheck + `CI=1` run with `--repeat-each=2`: 32/32. |
| 3 | "Make AI_WORKLOG at least 8/10, better 10" (after the agent rated its first version 6/10: prompts were paraphrased, two "prompts" were agent actions, mistakes were trivial) | This rewrite; also triggered the checks below that found BUG-03 and an unverified claim. |
| 4 | "Do it like WL-E2E: helpers must be independent, scalable and granular; one helper must not check or do several things (login, navigation, ... as separate functions)." | Refactor from `src/` + Page Object classes to `helpers/` with one-action functions, flows and fixtures; docs and rules updated; suite re-run and mutation-checked. |

## 4. Where the agent was wrong
| # | What the agent did | How it was noticed | Fix / new rule |
|---|---|---|---|
| 1 | Wrote locators as field initialisers (`readonly x = this.page…`) with a `private readonly page` constructor param, copied from the guide's sketch | `tsc` TS2729 in 5 page objects | Assign locators in the constructor. Typecheck stays in CI |
| 2 | **False green:** a mutation check ran `sed -i` in GNU syntax; on macOS it failed, the test was not mutated, and the run still reported "3 passed" | The `sed` error was in the same output as the green result, so the "pass" proved nothing | Redid with BSD `sed -i ''`, saw the expected failure, and restored the lines (the first restore also hit the wrong lines and had to be fixed by line number). Rule: a mutation check counts only if the test goes red |
| 3 | Claimed in the README that "checkout with an empty cart is allowed by the site" without ever trying it | Re-reading the README during this review: no step in the session had verified it | Checked live: it is true and it is a real bug → BUG-03 |
| 4 | Selectors (`data-test`) written from memory, although `CLAUDE.md` says to inspect the DOM | Noticed in review: the rule was in the file but not followed | Not changed in code (suite is green on the live site); caveat kept in the README/limitations |
| 5 | Mutation check was applied to one assertion only, while the definition of done says "each assertion" | Comparing the claim in `CLAUDE.md` with what was actually done | Mutated 4 more (DELETE status, order-complete text, cart badge, locked-out text): each made exactly its test fail, then all were reverted |
| 6 | `tsconfig` had no `types: ["node"]`, so `process` was unknown with the installed TypeScript | `tsc` TS2591 | Added `types`; this is why typecheck runs before tests in CI |

## 5. How results were verified
- `npm ci` from scratch → `npm run typecheck` → `CI=1 npx playwright test --repeat-each=2`: 32 passed, 0 skipped, 0 flaky.
- Mutations that turned tests red: sort order (price), DELETE status 201→204, "Thank you…" text, cart badge count, locked-out message.
- API behaviour (auth 200 on bad creds, 500 on invalid body, 403/404) and the empty-cart checkout were reproduced directly (curl / live site) before being documented.
- Not verified: the GitHub Actions run itself (needs a push).
