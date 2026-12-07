import { After, AfterAll, Before, BeforeAll, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { Browser, BrowserContextOptions, chromium, request, selectors } from '@playwright/test';
import { LoginPage } from '../pages/authentication/LoginPage';
import { config } from './config';
import { CustomWorld } from './world';

setDefaultTimeout(config.stepTimeoutMs);

type StorageState = Exclude<BrowserContextOptions['storageState'], string | undefined>;

// One browser per worker process; each scenario gets its own isolated context.
let browser: Browser;
// Logged-in session (cookies + localStorage), captured once per worker and kept in memory.
// A shared file would let parallel workers overwrite each other's session.
let standardUserSession: StorageState;

BeforeAll(async function () {
  // SauceDemo marks elements with data-test, not the default data-testid. playwright.config.ts
  // is not read when tests run through cucumber-js, so the attribute is set here in code.
  selectors.setTestIdAttribute('data-test');
  browser = await chromium.launch({ headless: config.headless });

  // Log in through the UI once, then reuse the session in every @authenticated scenario.
  // Captured right after login, before any cart action: SauceDemo keeps the cart in
  // localStorage, so a later capture would leak cart items into other scenarios.
  const context = await browser.newContext({ baseURL: config.webBaseUrl });
  const loginPage = new LoginPage(await context.newPage());
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await loginPage.assertLoginSuccess();
  standardUserSession = await context.storageState();
  await context.close();
});

AfterAll(async function () {
  await browser?.close();
});

Before({ tags: 'not @api' }, async function (this: CustomWorld, { pickle }) {
  const authenticated = pickle.tags.some((tag) => tag.name === '@authenticated');
  this.context = await browser.newContext({
    baseURL: config.webBaseUrl,
    storageState: authenticated ? standardUserSession : undefined,
  });
  await this.context.tracing.start({ screenshots: true, snapshots: true });
  this.page = await this.context.newPage();
});

Before({ tags: '@api' }, async function (this: CustomWorld) {
  this.api = await request.newContext({
    baseURL: config.apiBaseUrl,
    extraHTTPHeaders: { 'Content-Type': 'application/json' },
  });
});

After(async function (this: CustomWorld, { pickle, result }) {
  const failed = result?.status === Status.FAILED;

  if (this.context) {
    if (failed && this.hasPage) {
      // Screenshot goes into the HTML report; the trace can be opened with `npx playwright show-trace`.
      this.attach(await this.page.screenshot({ fullPage: true }), 'image/png');
      const tracePath = `reports/traces/${pickle.name.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}.zip`;
      await this.context.tracing.stop({ path: tracePath });
      this.attach(`Trace: ${tracePath}`, 'text/plain');
    } else {
      await this.context.tracing.stop();
    }
    await this.context.close();
  }

  if (this.hasApi) await this.api.dispose();
});
