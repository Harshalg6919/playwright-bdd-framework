module.exports = {
  default: {
    requireModule: ['ts-node/register'],
    require: [
      'src/hooks/hooks.ts',
      'src/support/world.ts',
      'src/steps/**/*.ts'
    ],
    format: [
      'progress-bar',
      'html:reports/cucumber-report.html',
      'json:reports/cucumber-report.json',
      'summary'
    ],
    formatOptions: {
      snippetInterface: 'async-await'
    },
    paths: ['features/**/*.feature'],
    parallel: 2,
    retry: 1,
    publishQuiet: true
  }
};
