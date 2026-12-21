import type { KnipConfig } from 'knip';

export default {
  workspaces: {
    '.': { project: ['*.config.ts'] },
    'apps/web': {
      entry: [
        'src/app/**/{page,layout}.tsx',
        'src/app/__root.tsx',
        'src/sw.ts',
        'scripts/*.mjs',
      ],
      project: ['src/**/*.{ts,tsx,js,css}', 'scripts/*.mjs'],
    },
  },
} satisfies KnipConfig;
