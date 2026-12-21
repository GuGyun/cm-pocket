import { defineConfig } from 'oxfmt';
import ultracite from 'ultracite/oxfmt';

export default defineConfig({
  ...ultracite,
  ignorePatterns: [
    ...(ultracite.ignorePatterns ?? []),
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
  proseWrap: 'preserve',
  singleQuote: true,
  trailingComma: 'all',
  sortTailwindcss: {
    functions: ['clsx', 'cn'],
    stylesheet: './apps/web/src/styles/globals.css',
  },
});
