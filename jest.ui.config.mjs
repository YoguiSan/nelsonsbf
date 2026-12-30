import nextJest from "next/jest.js";

const createJestConfig = nextJest({
  dir: "./",
});

const customJestConfig = {
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },
  collectCoverage: true,
  collectCoverageFrom: [
    "src/**/*.{js,jsx,ts,tsx}",
    "!src/**/*.d.ts",
    "!src/**/__tests__/**",
  ],
  coverageDirectory: "<rootDir>/coverage",
  setupFilesAfterEnv: ["<rootDir>/jest.ui.setup.ts"],
  testEnvironment: "jsdom",
  testMatch: [
    "<rootDir>/src/components/__tests__/*.test.tsx",
    "<rootDir>/src/content/__tests__/*.test.ts",
  ],
};

export default createJestConfig(customJestConfig);
