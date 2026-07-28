// Babel is used ONLY by the Jest test harness (via babel-jest) so the test
// files can use modern ESM syntax while running under Jest. The shipped site is
// built by Astro and is never touched by Babel. `.cjs` because the package is
// "type": "module". See CLAUDE.md.
module.exports = {
  presets: [['@babel/preset-env', { targets: { node: 'current' } }]],
};
