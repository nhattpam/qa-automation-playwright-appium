# QA Automation Projects (Web, Mobile, API & Performance)

[![Playwright tests](https://github.com/nhattpam/qa-automation-playwright-appium/actions/workflows/playwright-tests.yml/badge.svg)](https://github.com/nhattpam/qa-automation-playwright-appium/actions/workflows/playwright-tests.yml)
[![k6 performance](https://github.com/nhattpam/qa-automation-playwright-appium/actions/workflows/k6-performance.yml/badge.svg)](https://github.com/nhattpam/qa-automation-playwright-appium/actions/workflows/k6-performance.yml)

Test automation samples covering **Web UI**, **API** and **Mobile UI** (TypeScript, BDD with Cucumber and the
Page Object Model), plus **performance testing** with k6. Each project lives in its own folder with its own dependencies.

| Folder | Scope | Stack |
|---|---|---|
| [`automation-playwright-ts`](automation-playwright-ts) | Web UI (SauceDemo), REST API (DummyJSON), network mocking | Playwright · Cucumber · TypeScript · ajv |
| [`automation-appium-ts`](automation-appium-ts) | Android app (SauceDemo mobile) | Appium · WebdriverIO · Cucumber · TypeScript |
| [`performance-k6`](performance-k6) | Load test of a REST API (QuickPizza demo) | k6 · JavaScript |

---

## 🌐 Web & API – `automation-playwright-ts`

47 scenarios (31 UI, 16 API), about 15 s with 2 parallel workers.

- Login, product list, sorting, cart and checkout flows, including a checkout totals check
- Data-driven negative cases with Scenario Outlines
- Role and test-id locators, web-first assertions (no fixed waits)
- Login once per worker with `storageState`; isolated browser context per scenario
- API: auth and token handling, pagination, 400/401/404 cases, JSON Schema validation, cart business rules
- API mocking with `page.route()`: full mock, modified real response, empty list, server error
- HTML report with screenshots and Playwright traces on failure

```bash
cd automation-playwright-ts
npm ci && npx playwright install chromium
npm test
```

Details and design decisions: [automation-playwright-ts/README.md](automation-playwright-ts/README.md)

## 📱 Mobile – `automation-appium-ts`

Android UI and end-to-end flows (login, product browsing, cart) for the SauceDemo mobile app with
Appium (UiAutomator2) and WebdriverIO. Needs a local Appium server and an Android emulator; see
[automation-appium-ts/README.md](automation-appium-ts/README.md).

## ⚡ Performance – `performance-k6`

k6 load test for the QuickPizza demo API (built by Grafana for practising k6): home page, authenticated
pizza recommendation and a 401 check without a token.

- Two profiles from one script: `smoke` (1 user, 30 s) and `load` (up to 20 users, 2 min)
- Thresholds: error rate < 1 %, p95 < 1 s (home) and < 1.5 s (API), checks > 99 %
- Business-rule checks under load: vegetarian-only, excluded ingredients and tools are respected
- Manual GitHub Actions workflow with an HTML report as artifact

```bash
cd performance-k6
k6 run pizza.js                  # smoke
TEST_TYPE=load k6 run pizza.js   # load
```

Latest `load` run: p95 217 ms (home) / 330 ms (API), 0 % errors, ~26 req/s with 20 users.
Details: [performance-k6/README.md](performance-k6/README.md)

---

## 👤 Author

**Pham Minh Nhat** – QA Engineer · [LinkedIn](https://www.linkedin.com/in/nhattpam02)
