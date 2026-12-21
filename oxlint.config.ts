import { defineConfig } from 'oxlint';
import core from 'ultracite/oxlint/core';
import react from 'ultracite/oxlint/react';

export default defineConfig({
  env: { browser: true, node: true },
  extends: [core, react],
  ignorePatterns: [
    ...(core.ignorePatterns ?? []),
    'assets/**',
    'cad.js',
    'dwg/**',
    'index.html',
    'laws.json',
    'manifest.webmanifest',
    'sw.js',
    'apps/web/.tanstack/**',
    'apps/web/src/routeTree.gen.ts',
  ],
  rules: {
    'func-style': 'off',
    'react/function-component-definition': 'off',
    'no-use-before-define': 'off',
    'no-empty': 'off',
    'no-plusplus': 'off',
    'sort-keys': 'off',
    'no-bitwise': 'off',
    'react/hook-use-state': 'off',
    'no-await-in-loop': 'off',
    'unicorn/no-array-sort': 'off',
    'unicorn/require-post-message-target-origin': 'off',
    'promise/avoid-new': 'off',
    'promise/prefer-await-to-callbacks': 'off',
    'promise/prefer-await-to-then': 'off',
    'promise/always-return': ['error', { ignoreLastCallback: true }],
    'unicorn/prefer-add-event-listener': 'off',
    'no-inline-comments': 'off',
    'react/todo': 'off',
    complexity: 'warn',
    'import/consistent-type-specifier-style': 'off',
  },
});
