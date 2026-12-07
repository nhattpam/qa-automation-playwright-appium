// Cucumber profiles: `npm test` (all), `npm run test:ui`, `npm run test:api`, `npm run test:smoke`.
// Extra CLI flags pass through, e.g. `npm test -- --tags @checkout` or `npm test -- --parallel 1`.
const common = {
  paths: ['src/test/**/*.feature'],
  requireModule: ['ts-node/register'],
  require: ['src/support/**/*.ts', 'src/test/**/steps/**/*.ts'],
  format: ['progress-bar', 'html:reports/cucumber-report.html', 'json:reports/cucumber-report.json'],
  // Two workers; each has its own browser and logged-in session, scenarios share no state.
  parallel: 2,
};

module.exports = {
  default: { ...common },
  ui: { ...common, tags: 'not @api' },
  api: { ...common, tags: '@api' },
  smoke: { ...common, tags: '@smoke' },
};
