import js from "@eslint/js";
import tseslint from "typescript-eslint";
import globals from "globals";
import prettier from "eslint-config-prettier";

export default tseslint.config(
  {
    ignores: [
      "**/node_modules/**",
      "**/dist/**",
      "**/.next/**",
      "**/.turbo/**",
      "**/coverage/**",
      "**/out/**",
      "**/next-env.d.ts",
      "**/*.tsbuildinfo",
    ],
  },

  {
    files: ["apps/api/src/**/*.ts", "apps/api/test/**/*.ts", "packages/database/src/**/*.ts"],

    extends: [js.configs.recommended, ...tseslint.configs.recommended],

    languageOptions: {
      ecmaVersion: "latest",
      globals: {
        ...globals.node,
      },
    },

    rules: {
      "no-debugger": "error",
      "no-var": "error",
      "prefer-const": "error",
      eqeqeq: ["error", "always"],

      "@typescript-eslint/no-explicit-any": "error",

      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],

      "@typescript-eslint/consistent-type-imports": [
        "error",
        {
          prefer: "type-imports",
          fixStyle: "inline-type-imports",
        },
      ],
    },
  },

  {
    files: ["packages/database/src/index.ts"],

    rules: {
      // TypeScript global declarations require var.
      "no-var": "off",
    },
  },

  {
    files: ["apps/api/src/**/*.spec.ts", "apps/api/test/**/*.ts"],

    languageOptions: {
      globals: {
        ...globals.jest,
      },
    },
  },

  prettier,
);
