// Qayta yaratiladigan yig‘ish fayllarini o‘chiradi: Android oraliq papkalari va veb nusxalar.
// build/Sevenbet.apk, build/screenshots va imzo kalitlari (*.jks, *.keystore) saqlanadi.
import { rm, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const build = fileURLToPath(new URL('../build/', import.meta.url));
const keep = new Set(['Sevenbet.apk', 'screenshots']);
let removed = 0;
for (const name of await readdir(build).catch(() => [])) {
  if (keep.has(name) || /\.(jks|keystore)$/.test(name)) continue;
  await rm(build + name, { recursive: true, force: true });
  removed++;
}
console.log(removed + ' ta element o‘chirildi');
