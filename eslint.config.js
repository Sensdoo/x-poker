import { builtinModules } from 'node:module';
import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import prettier from 'eslint-config-prettier/flat';
import tseslint from 'typescript-eslint';

const browserGlobals = ['window', 'document', 'localStorage', 'sessionStorage'];
const nodeGlobals = [
  'process',
  'Buffer',
  'require',
  'module',
  'exports',
  '__dirname',
  '__filename',
];
const sources = 'src/**/*.{ts,tsx,mts,cts}';

export default defineConfig(
  globalIgnores(['**/dist/**', '**/build/**', '**/coverage/**']),
  {
    files: [`apps/*/${sources}`, `packages/*/${sources}`],
    extends: [js.configs.recommended, tseslint.configs.recommended],
    rules: {
      '@typescript-eslint/consistent-type-imports': 'error',
    },
  },
  {
    files: [`apps/api/${sources}`],
    rules: { 'no-restricted-globals': ['error', ...browserGlobals] },
  },
  {
    files: [`apps/web/${sources}`, `packages/contracts/${sources}`],
    rules: {
      'no-restricted-globals': ['error', ...nodeGlobals],
      'no-restricted-imports': ['error', { paths: builtinModules, patterns: ['node:*'] }],
    },
  },
  {
    files: [`packages/contracts/${sources}`],
    rules: { 'no-restricted-globals': ['error', ...browserGlobals, ...nodeGlobals] },
  },
  prettier,
);
