// https://github.com/jsx-eslint/eslint-plugin-react#jsx-specific-rules

/* eslint sort-keys: ["error", "asc"] -- More readable for long list */

// @ts-check
/** @type{ import("eslint").Linter.RulesRecord } */
// fixes for @stylistic overlapping

import configJavascript from "../javascript/index.js";

const rules = {
  "react/jsx-boolean-value": ["off"],
  "react/jsx-filename-extension": ["off"],
  "react/jsx-fragments": ["off"],
  "react/jsx-handler-names": ["off"],
  "react/jsx-indent": ["off"],
  "react/jsx-key": ["error"],
  "react/jsx-max-depth": ["off"],
  "react/jsx-no-bind": ["off"],
  "react/jsx-no-comment-textnodes": ["error"],
  "react/jsx-no-constructed-context-values": ["off"],
  "react/jsx-no-duplicate-props": ["error"],
  "react/jsx-no-leaked-render": ["off"],
  "react/jsx-no-literals": ["off"],
  "react/jsx-no-script-url": ["off"],
  "react/jsx-no-target-blank": ["error"],
  "react/jsx-no-undef": ["error"],
  "react/jsx-no-useless-fragment": ["off"],
  "react/jsx-pascal-case": ["off"],
  "react/jsx-props-no-multi-spaces": ["error"],
  "react/jsx-props-no-spread-multi": ["off"],
  "react/jsx-props-no-spreading": ["off"],
  "react/jsx-sort-props": ["off"],
  "react/jsx-uses-react": ["error"],
  "react/jsx-uses-vars": ["error"],
};

Object.keys({ ...configJavascript.rules }).forEach(ruleFull => {
  const [plugin, rule] = ruleFull.split("/");
  if (
    plugin === "@stylistic" &&
    rule.startsWith("jsx-") &&
    ![
      "jsx-function-call-newline",
      "jsx-quotes",
      "jsx-self-closing-comp",
      "jsx-shorthand-boolean",
      "jsx-shorthand-fragment",
    ].includes(rule)
  // @ts-ignore
  ) rules[`react/${rule}`] = ["off"];
});

export default rules;
