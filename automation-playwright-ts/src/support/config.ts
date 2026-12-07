import dotenv from 'dotenv';

dotenv.config();

// Every value has a public default, so the suite runs with zero setup (locally and in CI).
// Override any of them in a local .env file (see .env.example).
export const config = {
  webBaseUrl: process.env.WEB_BASE_URL ?? 'https://www.saucedemo.com',
  apiBaseUrl: process.env.API_BASE_URL ?? 'https://dummyjson.com',
  mockDemoUrl: process.env.MOCK_DEMO_URL ?? 'https://demo.playwright.dev/api-mocking',
  headless: process.env.HEADLESS !== 'false',
  stepTimeoutMs: Number(process.env.STEP_TIMEOUT_MS ?? 30_000),
};
