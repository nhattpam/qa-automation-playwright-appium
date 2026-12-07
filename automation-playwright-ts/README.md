# Web UI & API Automation – Playwright + Cucumber + TypeScript

[![Playwright tests](https://github.com/nhattpam/qa-automation-playwright-appium/actions/workflows/playwright-tests.yml/badge.svg)](https://github.com/nhattpam/qa-automation-playwright-appium/actions/workflows/playwright-tests.yml)

BDD test suite for the [SauceDemo](https://www.saucedemo.com) web shop (UI) and the
[DummyJSON](https://dummyjson.com) REST API, plus network-mocking examples on
[demo.playwright.dev/api-mocking](https://demo.playwright.dev/api-mocking).

| Suite | Scenarios | What it covers |
|---|---|---|
| UI (SauceDemo) | 27 | Login (data-driven negatives), product list, sorting, cart, checkout with totals check |
| UI – API mocking | 4 | Full mock, modify real response, empty list, server error |
| API (DummyJSON) | 16 | Auth + token, products, pagination, 404s, cart business rules, JSON Schema |
| **Total** | **47** | Runs in about 15 s with 2 parallel workers |

## Tech stack

- **Playwright** (`@playwright/test`) – browser automation, API request context, network mocking, tracing
- **Cucumber** – BDD with Gherkin, Scenario Outlines for data-driven tests
- **TypeScript** (strict)
- **Page Object Model** for UI, thin API client classes for REST
- **ajv** – JSON Schema validation of API responses

## Quick start

```bash
npm ci
npx playwright install chromium
npm test                 # everything (UI + API), 2 workers
npm run test:ui          # browser scenarios only
npm run test:api         # API scenarios only
npm run test:smoke       # @smoke subset
npm test -- --tags @checkout   # any tag expression
npm run typecheck        # tsc --noEmit
```

No setup file is needed: every URL has a public default in `src/support/config.ts`.
Copy `.env.example` to `.env` to override them (for example `HEADLESS=false` to watch the browser).

Reports are written to `reports/`:
- `cucumber-report.html` – open in a browser; failed scenarios include a full-page screenshot
- `traces/<scenario>.zip` – Playwright trace of each failed scenario: `npx playwright show-trace reports/traces/<file>.zip`

## Project structure

```
src/
├── api/                      # REST clients (one class per resource) + JSON schemas
│   ├── AuthAPI.ts  CartAPI.ts  InventoryAPI.ts
│   ├── schemaValidator.ts    # ajv, loads every *.schema.json
│   └── schemas/
├── pages/                    # Page Objects – locators + actions + assertions per screen
│   ├── authentication/  inventory/  cart/  checkout/
│   └── mocking/FruitsPage.ts # page.route() helpers for the mocking demo
├── support/
│   ├── config.ts             # base URLs and timeouts, overridable via .env
│   ├── world.ts              # one World per scenario: page objects or API context
│   └── hooks.ts              # browser per worker, context per scenario, login session, failure artifacts
└── test/
    ├── ui/features  ui/steps
    └── api/features api/steps
```

## Design decisions

**Locators follow what the user sees.** Page objects use `getByRole`, `getByTestId` and `getByText`
instead of CSS classes. SauceDemo marks elements with `data-test` (not the default `data-testid`), so the
hooks call `selectors.setTestIdAttribute('data-test')`. This has to be done in code: cucumber-js does
not read `playwright.config.ts`.

**Web-first assertions, no manual reads.** The original cart check read the list with `locator.count()`,
which does not wait, and failed intermittently when the cart had not rendered yet. Assertions now use
`toBeVisible`, `toHaveText`, `toHaveCount`, which retry until they pass or time out.

**Log in once per worker.** `BeforeAll` logs in through the UI and keeps the `storageState` (cookies +
localStorage) in memory. Scenarios tagged `@authenticated` start with that session instead of repeating
the login form. The state is captured before any cart action, because SauceDemo stores the cart in
localStorage. It is kept in memory rather than in a shared file so parallel workers cannot overwrite it.

**Isolation.** One browser per worker, a new browser context per scenario, a new API request context per
API scenario. Scenarios share no state and can run in any order or in parallel.

**API checks go beyond the status code.** Responses are validated against JSON Schemas, specific fields
are asserted, and business rules are checked (cart line total = price × quantity, checkout total =
item total + tax). Negative cases cover 400, 401 and 404 with their messages.

**Mocking shows states the backend will not produce on demand.** SauceDemo makes no API calls, so the
public Playwright demo app is used:
- `route.fulfill()` – full mock, the server is never called
- `route.fetch()` + `fulfill()` – call the real API and modify the response
- empty list and HTTP 500 – the 500 case revealed that the demo app has no error handling (blank page);
  the scenario pins that observed behaviour

**Failures are debuggable.** Every browser scenario records a Playwright trace; on failure the trace is
saved and a screenshot is attached to the HTML report.

## CI

GitHub Actions (`.github/workflows/playwright-tests.yml`) runs the type check and the full suite on every
push and pull request that touches this folder, weekly on Mondays (the test sites are public and can
change), and on demand with an optional tag expression. The HTML report, screenshots and traces are
uploaded as a build artifact on every run, pass or fail.

## Tags

| Tag | Meaning |
|---|---|
| `@ui` / `@e2e` | Browser scenarios (UI checks / user flows) |
| `@api` | API scenarios (no browser) |
| `@authenticated` | Starts with the saved login session |
| `@smoke` | Small critical-path subset |
| `@login` `@inventory` `@cart` `@checkout` `@mocking` | Feature areas |
