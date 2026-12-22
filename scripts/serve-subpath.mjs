/** Serves dist the way GitHub Pages does: under /spanish/ only, everything else is 404. Open http://localhost:5197/spanish/ */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.woff': 'font/woff', '.webmanifest': 'application/manifest+json' };
createServer(async (q, a) => {
  const path = new URL(q.url, 'http://x').pathname, rel = path.startsWith('/spanish/') ? normalize(path.slice(9) || 'index.html') : null;
  try { if (!rel || rel.startsWith('..')) throw 0; const f = await readFile(join('dist', rel)); a.writeHead(200, { 'Content-Type': TYPE[extname(rel)] ?? 'application/octet-stream', 'Cache-Control': 'max-age=600', Vary: 'Accept-Encoding' }).end(f); } catch { a.writeHead(404).end('Not found'); }
}).listen(5197, '127.0.0.1', () => console.log('http://localhost:5197/spanish/'));
