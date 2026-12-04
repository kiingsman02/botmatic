module.exports = {
  displayName: "botmatic-api-unit",
  rootDir: ".",
  testEnvironment: "node",

  testMatch: ["<rootDir>/src/**/*.spec.ts"],

  moduleFileExtensions: ["ts", "js", "json"],

  transform: {
    "^.+\\.ts$": [
      "ts-jest",
      {
        tsconfig: "<rootDir>/tsconfig.spec.json",
      },
    ],
  },

  clearMocks: true,
  restoreMocks: true,

  collectCoverageFrom: ["src/**/*.ts", "!src/**/*.spec.ts", "!src/main.ts", "!src/**/*.module.ts"],

  coverageDirectory: "<rootDir>/coverage/unit",

  coverageThreshold: {
    global: {
      statements: 80,
      branches: 75,
      functions: 80,
      lines: 80,
    },
  },

  coverageReporters: ["text", "lcov", "json-summary"],
};
