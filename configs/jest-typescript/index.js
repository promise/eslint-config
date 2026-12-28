import configJestJavascript from "../jest-javascript/index.js";
import configTypescript from "../typescript/index.js";

// eslint-disable-next-line no-unused-vars
const { projectService: _, ...parserOptions } = configTypescript.languageOptions.parserOptions;

// @ts-check
/** @type{ import("eslint").Linter.Config } */
export default {
  languageOptions: {
    ...configTypescript.languageOptions,
    parserOptions: {
      ...parserOptions,
      project: "./tsconfig.test.json",
    },
  },
  files: ["**/*.test.ts"],

  plugins: {
    ...configTypescript.plugins,
    ...configJestJavascript.plugins,
  },

  // https://github.com/jest-community/eslint-plugin-jest#rules
  rules: {
    ...configTypescript.rules,
    ...configJestJavascript.rules,
  },
};
