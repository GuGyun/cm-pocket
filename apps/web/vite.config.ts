import { cpSync } from 'node:fs';
import path from 'node:path';

import tailwindcss from '@tailwindcss/vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import viteReact from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// GitHub Pages가 저장소 루트에서 제공하는 원본 리소스만 개발 서버와 공유한다.
const publicDir = path.resolve(import.meta.dirname, '.tanstack/public');

for (const file of [
  'laws.json',
  'manifest.webmanifest',
  'icon-180.png',
  'icon-512.png',
  'icon-192.png',
  'icon-maskable-512.png',
  'dwg',
  'cad.js',
  '.nojekyll',
]) {
  cpSync(
    path.resolve(import.meta.dirname, '../..', file),
    path.resolve(publicDir, file),
    { recursive: true },
  );
}

export default defineConfig(({ command, isPreview }) => ({
  base:
    command === 'build' || isPreview
      ? (process.env.PUBLIC_BASE ?? '/gamri-sucheop/')
      : '/',
  publicDir,
  plugins: [
    tailwindcss(),
    tanstackStart({
      srcDirectory: 'src',
      prerender: { enabled: true, crawlLinks: false },
      pages: [{ path: '/' }],
      router: {
        routesDirectory: 'app',
        indexToken: 'page',
        routeToken: 'layout',
        routeFileIgnorePattern:
          '^(components|hooks|actions|loading\\.tsx|error\\.tsx)$',
      },
    }),
    viteReact(),
  ],
  resolve: { tsconfigPaths: true },
  server: { port: 3000 },
  worker: { format: 'es' },
}));
