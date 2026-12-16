import { readdir, readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (await Promise.all(entries.map(e => e.isDirectory() ? walk(join(dir, e.name)) : join(dir, e.name)))).flat();
}
const files = (await walk('dist')).filter(f => f.endsWith('.html'));
let count = 0;
for (const file of files) {
  const html = await readFile(file, 'utf8');
  if (html.includes('PLACEHOLDER')) throw new Error(`Draft leaked into ${file}`);
  if (!html.includes('lang="en"') || !html.includes('id="main"')) throw new Error(`Missing document landmark: ${file}`);
  for (const match of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    const path = join('dist', decodeURIComponent(match[1]));
    const target = match[1].endsWith('/') ? join(path, 'index.html') : path;
    if (!(await stat(target).catch(() => null))?.isFile()) throw new Error(`Broken local URL ${match[1]} in ${file}`);
    count++;
  }
}
console.log(`Checked ${files.length} HTML pages and ${count} internal link/asset references. No draft placeholders leaked.`);
