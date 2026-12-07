// Cucumber profiles. Run with `npx cucumber-js -p <profile>` or the npm scripts in package.json.
const common = {
  paths: ['src/test/**/*.feature'],
  requireModule: ['ts-node/register'],
  require: ['src/support/**/*.ts', 'src/test/**/steps/**/*.ts'],
  format: ['progress-bar', 'html:reports/cucumber-report.html', 'json:reports/cucumber-report.json'],
};

module.exports = {
  default: { ...common },
  ui: { ...common, tags: 'not @api' },
  api: { ...common, tags: '@api' },
};
