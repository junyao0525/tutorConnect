// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";

import js from '@eslint/js';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import { defineConfig } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig([
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts}'],
    plugins: { js },
    extends: ['js/recommended'],
    languageOptions: { globals: globals.browser }
  },
  {
    ...tseslint.configs.recommended,
    ...eslintPluginPrettierRecommended,
    files: ['**/*.ts'],
    languageOptions: {
      parserOptions: {
        ...((tseslint.configs.recommended as any).languageOptions
          ?.parserOptions ?? {}),
        tsconfigRootDir: process.cwd(),
        project: ['./tsconfig.json']
      }
    }
  }
]);
