import js from '@eslint/js'
import { defineConfig } from 'eslint/config'
import { configs as astroConfigs } from 'eslint-plugin-astro'
import { importX } from 'eslint-plugin-import-x'
import prettier from 'eslint-plugin-prettier/recommended'
import svelte from 'eslint-plugin-svelte'
import globals from 'globals'
import { configs as tsConfigs, parser as tsParser } from 'typescript-eslint'

import svelteConfig from './svelte.config.js'

export default defineConfig(
  { ignores: ['dist', '.astro', 'node_modules'] },
  js.configs.recommended,
  tsConfigs.recommended,
  svelte.configs['flat/prettier'],
  astroConfigs.recommended,
  importX.flatConfigs.recommended,
  importX.flatConfigs.typescript,
  prettier,
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    settings: { 'import-x/resolver': { typescript: true, node: true } },
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      'import-x/no-unresolved': ['error', { ignore: ['^astro:'] }],
      'import-x/order': [
        'error',
        {
          groups: [
            'type',
            'builtin',
            'external',
            'internal',
            ['parent', 'sibling', 'index'],
            'object',
          ],
          'newlines-between': 'always',
        },
      ],
    },
  },
  { files: ['**/*.astro', '**/*.astro/*.ts'], rules: { 'prettier/prettier': 'off' } },
  {
    files: ['**/*.svelte', '**/*.svelte.ts'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        extraFileExtensions: ['.svelte'],
        parser: tsParser,
        svelteConfig,
      },
    },
  },
)
