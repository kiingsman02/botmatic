import { defineConfig } from "vitest/config";

export default defineConfig({
  oxc: {
    jsx: {
      runtime: "automatic",
    },
  },

  test: {
    name: "botmatic-web-unit",
    environment: "jsdom",
    globals: false,

    include: ["test/**/*.test.{ts,tsx}"],

    setupFiles: ["./test/setup.ts"],

    clearMocks: true,
    restoreMocks: true,

    testTimeout: 10000,

    coverage: {
      provider: "v8",

      include: ["app/**/*.{ts,tsx}"],

      exclude: ["**/*.test.*", "**/*.spec.*", "**/*.d.ts"],

      reportsDirectory: "./coverage/unit",

      reporter: ["text", "lcov", "json-summary"],

      thresholds: {
        statements: 80,
        branches: 75,
        functions: 80,
        lines: 80,
      },
    },
  },
});
