import { readFileSync } from 'node:fs';
import { resolve, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../web/src/', import.meta.url));
const seen = new Set();
const cycles = [];
function visit(file, chain) {
  if (chain.includes(file)) {
    cycles.push(
      chain
        .slice(chain.indexOf(file))
        .map((p) => relative(root, p))
        .join(' -> '),
    );
    return;
  }
  if (seen.has(file)) return;
  seen.add(file);
  const code = readFileSync(file, 'utf8');
  for (const match of code.matchAll(/(?:from\s+|^import\s+)['"](\.[^'"]+\.js)['"]/gm)) {
    visit(resolve(dirname(file), match[1]), [...chain, file]);
  }
}
visit(resolve(root, 'main.js'), []);
console.log(seen.size, 'modules;', cycles.length, 'cycles');
for (const chain of cycles) console.log(chain);
if (cycles.length) process.exitCode = 1;
