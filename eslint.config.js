import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { globalIgnores } from 'eslint/config'
import eslintConfigPrettier from 'eslint-config-prettier'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
      eslintConfigPrettier
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    rules: {
      "getter-return": "error",
      "no-await-in-loop": "warn",
      "no-compare-neg-zero": "error",
      "no-constructor-return": "error",
      "no-dupe-args": "error",
      "no-dupe-class-members": "error",
      "no-duplicate-imports": "error",
      "no-setter-return": "error",
      "no-unassigned-vars": "warn",
      "no-unreachable": "warn",
      "no-unreachable-loop": "warn",
      "no-unused-vars": "warn",
      "camelcase": "error",
      "curly": ["warn", "all"],
      "eqeqeq": ["error", "always"],
      "no-var": "error",
      "prefer-destructuring": ["error", {
        "array": true,
        "object": true
      }],
    }
  },
])
