import { build } from 'esbuild';
import { copyFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

import './check.mjs';
import { version, build as buildNo, syncManifest } from './version.mjs';
if (process.exitCode) process.exit(process.exitCode);
process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const test = process.argv.includes('--test');
if (!test) syncManifest();
const outdir = test ? 'build/test-web' : 'build/web';
await mkdir(outdir + '/media', { recursive: true });
await build({
  entryPoints: ['web/src/main.js', 'web/src/main.css'],
  bundle: true,
  minifySyntax: true,
  format: 'iife',
  platform: 'browser',
  target: 'chrome95',
  define: {
    __TEST__: String(test),
    __APP_VERSION__: JSON.stringify(version),
    __APP_BUILD__: String(buildNo),
  },
  charset: 'utf8',
  assetNames: 'media/[name]',
  loader: { '.otf': 'file', '.png': 'file', '.webp': 'file' },
  outdir,
  logLevel: 'info',
});
await copyFile('web/index.html', outdir + '/index.html');
for (const name of ['demo-qr.png', 'materialicons_license.txt']) {
  await copyFile('web/src/media/' + name, outdir + '/media/' + name);
}
