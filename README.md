# QA Automation Projects (Web, Mobile & API)

[![Playwright tests](https://github.com/nhattpam/qa-automation-playwright-appium/actions/workflows/playwright-tests.yml/badge.svg)](https://github.com/nhattpam/qa-automation-playwright-appium/actions/workflows/playwright-tests.yml)

Test automation samples in TypeScript covering **Web UI**, **API** and **Mobile UI**, written in BDD style
(Cucumber) with the Page Object Model. Each project lives in its own folder with its own dependencies.

| Folder | Scope | Stack |
|---|---|---|
| [`automation-playwright-ts`](automation-playwright-ts) | Web UI (SauceDemo), REST API (DummyJSON), network mocking | Playwright · Cucumber · TypeScript · ajv |
| [`automation-appium-ts`](automation-appium-ts) | Android app (SauceDemo mobile) | Appium · WebdriverIO · Cucumber · TypeScript |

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

---

## 👤 Author

**Pham Minh Nhat** – QA Engineer · [LinkedIn](https://www.linkedin.com/in/nhattpam02)
