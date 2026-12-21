// GitHub Pages는 main 루트를 제공한다. 빌드가 끝나면 진입점과 생성된 번들만 교체한다.
import { copyFile, mkdir, readFile, readdir, unlink } from 'node:fs/promises';
import path from 'node:path';

const client = path.join(import.meta.dirname, '../dist/client');
const root = path.join(import.meta.dirname, '../../..');
const assets = path.join(root, 'assets');
const html = await readFile(path.join(client, 'index.html'), 'utf-8');

if (!html.includes('/gamri-sucheop/assets/')) {
  throw new Error(
    'GitHub Pages 빌드에는 기본 경로 /gamri-sucheop/이 필요합니다.',
  );
}

await mkdir(assets, { recursive: true });

const bundles = await readdir(path.join(client, 'assets'));

for (const file of bundles) {
  await copyFile(path.join(client, 'assets', file), path.join(assets, file));
}

for (const file of ['index.html', 'sw.js']) {
  await copyFile(path.join(client, file), path.join(root, file));
}

// Vite에서 만든 이전 진입점만 정리하고 다른 파일은 보존한다.
for (const file of await readdir(assets)) {
  if (
    !bundles.includes(file) &&
    /^(?:index|globals|page)-[\w-]{8}\.(?:css|js)$/u.test(file)
  ) {
    await unlink(path.join(assets, file));
  }
}
