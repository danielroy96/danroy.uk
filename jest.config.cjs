// Jest config for the danroy.uk test suite.
//
// The site is a static Astro build with no runtime JS to unit-test, so the
// suite is a set of *build-output* checks: it asserts invariants over the files
// in `dist/` (produced by `npm run build`, which CI runs before `npm test`).
// This is what gates merges to `main` — see .github/workflows/ci.yml.
//
// This file is `.cjs` because the package is `"type": "module"` (Astro needs
// it); the config + babel transform stay CommonJS to keep Jest happy.
module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/tests/**/*.test.js'],
  clearMocks: true,
  // Reporters: keep Jest's normal console output ('default'), and also emit a
  // JUnit XML report. CI renders reports/junit.xml into the Actions run summary
  // and publishes it as a Check run. See scripts/junit-to-summary.js.
  reporters: [
    'default',
    ['jest-junit', {
      outputDirectory: 'reports',
      outputName: 'junit.xml',
      // Split the describe block (feature) from the test title so the report
      // groups one row per feature rather than flattening the whole path.
      classNameTemplate: '{classname}',
      titleTemplate: '{title}',
      ancestorSeparator: ' › ',
      suiteNameTemplate: '{filename}',
    }],
  ],
};
