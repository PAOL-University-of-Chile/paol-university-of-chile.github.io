// Applies publish.json to dist/: "online" keeps the built site, "offline" replaces it with a notice.
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const { status } = JSON.parse(await readFile('publish.json', 'utf8'));
if (status !== 'online' && status !== 'offline') throw new Error(`publish.json: status must be "online" or "offline", got ${JSON.stringify(status)}`);

if (status === 'offline') {
  const page = `<!doctype html>
<html lang="en"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex" /><title>PAOL | Temporarily unavailable</title><link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;padding:24px;box-sizing:border-box;font:1.0625rem/1.6 system-ui,sans-serif;color:#52626f}h1{margin:0 0 8px;color:#102e50;font-size:1.75rem;line-height:1.2}p{margin:0}</style></head>
<body><main><h1>Predictive Analytics and Optimization Lab</h1><p>This website is temporarily unavailable.</p></main></body></html>
`;
  const keep = await mkdtemp(join(tmpdir(), 'paol-'));
  await cp('dist/favicon.svg', join(keep, 'favicon.svg'));
  await rm('dist', { recursive: true });
  await mkdir('dist');
  await cp(join(keep, 'favicon.svg'), 'dist/favicon.svg');
  await rm(keep, { recursive: true });
  for (const name of ['index.html', '404.html']) await writeFile(join('dist', name), page);
}
console.log(`Site status: ${status}`);
