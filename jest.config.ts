import type { Config } from "jest";

const config: Config = {
  preset: "ts-jest",
  testEnvironment: "node",
  testMatch: [
    "**/api-jest-tests/**/*.test.ts",
    "**/api-jest-tests/**/*.spec.ts",
  ],
  testPathIgnorePatterns: ["/node_modules/"],
};

export default config;
