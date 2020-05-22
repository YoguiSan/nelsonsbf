module.exports = {
  collectCoverage: true,
  collectCoverageFrom: [
    '**/src/stores/sagas/*.{js,jsx}',
    '!**/src/stores/sagas/index.{js,jsx}',
    '**/src/utils/*.{js,jsx}',
    '!**/src/utils/index.{js,jsx}',
  ],
  coverageDirectory: './coverage/',
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 10,
    },
  },
  setupFiles: ['mock-local-storage'],
  setupFilesAfterEnv: ['./setup-jest.js'],
  // testEnvironment: 'node',
  // testURL: 'https://localhost',
  verbose: true,
  testResultsProcessor: 'jest-sonar-reporter',
  verbose: true,
};
