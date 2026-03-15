import { cp, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(scriptDir, '..');

const targets = [
  ['apps/extension/public/manifest.json', 'apps/extension/dist/manifest.json'],
  [
    'apps/extension/src/content/warning-interstitial.html',
    'apps/extension/dist/content/warning-interstitial.html',
  ],
];

await mkdir(resolve(repoRoot, 'apps/extension/dist/content'), { recursive: true });

for (const [source, destination] of targets) {
  await cp(resolve(repoRoot, source), resolve(repoRoot, destination));
}
