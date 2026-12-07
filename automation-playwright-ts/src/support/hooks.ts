import { After, AfterAll, Before, BeforeAll, setDefaultTimeout } from '@cucumber/cucumber';
import { Browser, chromium, request, selectors } from '@playwright/test';
import { config } from './config';
import { CustomWorld } from './world';

setDefaultTimeout(config.stepTimeoutMs);

// One browser per worker process; each scenario gets its own isolated context.
let browser: Browser;

BeforeAll(async function () {
  // SauceDemo marks elements with data-test, not the default data-testid. playwright.config.ts
  // is not read when tests run through cucumber-js, so the attribute is set here in code.
  selectors.setTestIdAttribute('data-test');
  browser = await chromium.launch({ headless: config.headless });
});

AfterAll(async function () {
  await browser?.close();
});

Before({ tags: 'not @api' }, async function (this: CustomWorld) {
  this.context = await browser.newContext({ baseURL: config.webBaseUrl });
  this.page = await this.context.newPage();
});

Before({ tags: '@api' }, async function (this: CustomWorld) {
  this.api = await request.newContext({
    baseURL: config.apiBaseUrl,
    extraHTTPHeaders: { 'Content-Type': 'application/json' },
  });
});

After(async function (this: CustomWorld) {
  await this.context?.close();
  if (this.hasApi) await this.api.dispose();
});
