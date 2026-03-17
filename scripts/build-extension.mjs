import { build } from 'esbuild';
import { cp, mkdir, rm } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(scriptDir, '..');
const extensionRoot = resolve(repoRoot, 'apps/extension');
const distRoot = resolve(extensionRoot, 'dist');

await rm(distRoot, { recursive: true, force: true });
await mkdir(resolve(distRoot, 'background'), { recursive: true });
await mkdir(resolve(distRoot, 'content'), { recursive: true });
await mkdir(resolve(distRoot, 'popup'), { recursive: true });

await build({
  absWorkingDir: repoRoot,
  bundle: true,
  format: 'iife',
  sourcemap: true,
  target: 'firefox115',
  entryPoints: {
    'background/index': 'apps/extension/src/background/index.ts',
    'content/serp': 'apps/extension/src/content/serp.ts',
    'content/warning-interstitial': 'apps/extension/src/content/warning-interstitial.ts',
    'popup/index': 'apps/extension/src/popup/index.ts',
  },
  outdir: distRoot,
  logLevel: 'info',
  treeShaking: true,
});

const copyTargets = [
  ['apps/extension/public/manifest.json', 'apps/extension/dist/manifest.json'],
  [
    'apps/extension/src/content/warning-interstitial.html',
    'apps/extension/dist/content/warning-interstitial.html',
  ],
  ['apps/extension/src/popup/popup.html', 'apps/extension/dist/popup/popup.html'],
];

for (const [source, destination] of copyTargets) {
  await cp(resolve(repoRoot, source), resolve(repoRoot, destination));
}
