import js from "@eslint/js";
import globals from "globals";
import ts from "typescript-eslint";
import { defineConfig } from "eslint/config";
import eslintConfigPrettier from "eslint-config-prettier/flat";

export default defineConfig([
    {
        ignores: ["dist/**", "node_modules/**"],
    },
    js.configs.recommended,
    ...ts.configs.recommended,
    {
        files: ["**/*.{ts,mts,cts}"],
        languageOptions: {
            globals: globals.node,
        },
        rules: {
            "no-console": "warn", // do not write any console.log
            "prefer-const": "error", // will give error if you use let
            eqeqeq: ["error", "always"],
            "@typescript-eslint/no-unused-vars": [
                "error",
                {
                    argsIgnorePattern: "^_",
                    varsIgnorePattern: "^_",
                    caughtErrorsIgnorePattern: "^_",
                    ignoreRestSiblings: true,
                },
            ],
        },
    },
    eslintConfigPrettier,
]);
