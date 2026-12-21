import { injectManifest } from '@serwist/build';
import { build } from 'esbuild';

const dir = 'dist/client';

await build({
  entryPoints: ['src/sw.ts'],
  outfile: 'dist/worker.js',
  platform: 'browser',
  format: 'iife',
  target: 'es2022',
  bundle: true,
  minify: true,
});

const { count, size, warnings } = await injectManifest({
  swSrc: 'dist/worker.js',
  swDest: `${dir}/sw.js`,
  globDirectory: dir,
  globPatterns: ['**/*.{html,js,css,json,png,webmanifest,wasm,txt,woff2}'],
  globIgnores: ['sw.js'],
  maximumFileSizeToCacheInBytes: 10 * 1024 * 1024,
});

if (warnings.length) {
  throw new Error(warnings.join('\n'));
}

console.log('오프라인 리소스', count, '개', size, '바이트');
