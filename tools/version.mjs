// Ilova versiyasining yagona manbai: package.json → "version" va "sevenbet.build".
// Veb kodga __APP_VERSION__/__APP_BUILD__ sifatida beriladi, Android manifestiga esa yoziladi.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const pkg = JSON.parse(readFileSync(new URL('package.json', root), 'utf8'));
const [major, minor] = pkg.version.split('.');
export const version = major + '.' + minor;
export const build = pkg.sevenbet.build;

export function syncManifest() {
  const file = new URL('app/src/main/AndroidManifest.xml', root);
  const xml = readFileSync(file, 'utf8');
  const next = xml
    .replace(/android:versionName="[^"]*"/, `android:versionName="${version}"`)
    .replace(/android:versionCode="\d+"/, `android:versionCode="${build}"`);
  if (next !== xml) writeFileSync(file, next);
  return next !== xml;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const changed = syncManifest();
  console.log(`Sevenbet ${version} (build ${build})${changed ? ' · manifest yangilandi' : ''}`);
}
