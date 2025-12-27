/**
 * THIS FILE WAS AUTO-GENERATED.
 * PLEASE DO NOT EDIT IT MANUALLY.
 * ===============================
 * IF YOU'RE COPYING THIS INTO AN ESLINT CONFIG, REMOVE THIS COMMENT BLOCK.
 */

import path from 'node:path'

import { includeIgnoreFile } from '@eslint/compat'
import js from '@eslint/js'
import { configs, plugins } from 'eslint-config-airbnb-extended'
import { rules as prettierConfigRules } from 'eslint-config-prettier'
import jsoncPlugin from 'eslint-plugin-jsonc'
import prettierPlugin from 'eslint-plugin-prettier'

const gitignorePath = path.resolve('.', '.gitignore')

const jsConfig = [
  // ESLint Recommended Rules
  {
    name: 'js/config',
    ...js.configs.recommended,
  },
  // Stylistic Plugin
  plugins.stylistic,
  // Import X Plugin
  plugins.importX,
  // Airbnb Base Recommended Config
  ...configs.base.recommended,
]

const nextConfig = [
  // React Plugin
  plugins.react,
  // React Hooks Plugin
  plugins.reactHooks,
  // React JSX A11y Plugin
  plugins.reactA11y,
  // Next Plugin
  plugins.next,
  // Airbnb Next Recommended Config
  ...configs.next.recommended,
]

const typescriptConfig = [
  // TypeScript ESLint Plugin
  plugins.typescriptEslint,
  // Airbnb Base TypeScript Config
  ...configs.base.typescript,
  // Airbnb Next TypeScript Config
  ...configs.next.typescript,
]

const prettierConfig = [
  // Prettier Plugin
  {
    name: 'prettier/plugin/config',
    plugins: {
      prettier: prettierPlugin,
    },
  },
  // Prettier Config
  {
    name: 'prettier/config',
    rules: {
      ...prettierConfigRules,
      'prettier/prettier': 'error',
    },
  },
]

const jsoncConfig = [
  // JSONC Plugin
  ...jsoncPlugin.configs['flat/recommended-with-jsonc'],
  {
    name: 'jsonc/custom-rules',
    files: ['**/*.json'],
    rules: {
      'jsonc/sort-keys': 'off',
    },
  },
]

const customConfig = [
  {
    name: 'custom/rules',
    ignores: ['**/*.json'],
    rules: {
      semi: 'off',
      'import-x/prefer-default-export': 'off',
      'arrow-body-style': 'off',
      'import-x/no-cycle': 'off',
      'no-console': [
        'error',
        { allow: ['warn', 'error', 'info', 'table', 'trace'] },
      ],
      'react/require-default-props': 'off',
      'import-x/order': [
        'error',
        {
          groups: [
            'builtin', // node 내장 모듈
            'external', // npm 패키지
            'internal', // 내부 alias
            'parent', // ../
            'sibling', // ./
            'index', // index 파일
          ],
          'newlines-between': 'always', // 그룹 간 한 줄 띄우기
          alphabetize: { order: 'asc', caseInsensitive: true }, // 알파벳순 정렬
        },
      ],
      'import-x/no-extraneous-dependencies': 'off',
      'no-useless-catch': 'off',
      'jsx-a11y/label-has-associated-control': 'off',
    },
  },
]

export default [
  // Ignore .gitignore files/folder in eslint
  includeIgnoreFile(gitignorePath),
  // Javascript Config
  ...jsConfig,
  // Next Config
  ...nextConfig,
  // TypeScript Config
  ...typescriptConfig,
  // JSONC Config
  ...jsoncConfig,
  // Prettier Config
  ...prettierConfig,
  // Custom Config
  ...customConfig,
]
