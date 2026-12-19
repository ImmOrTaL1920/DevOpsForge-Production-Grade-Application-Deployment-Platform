export default {
  testEnvironment: 'node',

  transform: {},

  testMatch: [
    '**/__tests__/**/*.js',
    '**/?(*.)+(spec|test).js',
  ],

  collectCoverageFrom: [
    'app.js',
    'controllers/**/*.js',
    'middleware/**/*.js',
    'models/**/*.js',
    'routes/**/*.js',
    'utils/**/*.js',
    '!**/node_modules/**',
  ],

  coveragePathIgnorePatterns: ['/node_modules/'],

  verbose: true,
};
