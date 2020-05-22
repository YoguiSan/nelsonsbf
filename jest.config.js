module.exports = {
  collectCoverage: true,
  collectCoverageFrom: [
    '**/__tests__/**.{js,jsx}',
    '!**/node_modules/**',
    '!**/.circleci/**',
    '!**/build/**',
    '!**/vendor/**',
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
  setupFilesAfterEnv: [
    './setup-jest.js',
  ],
  verbose: true,
};
