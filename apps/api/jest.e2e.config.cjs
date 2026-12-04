const base = require("./jest.config.cjs");

module.exports = {
  ...base,

  displayName: "botmatic-api-e2e",

  testMatch: ["<rootDir>/test/**/*.e2e-spec.ts"],

  coverageDirectory: "<rootDir>/coverage/e2e",

  testTimeout: 15000,
};
