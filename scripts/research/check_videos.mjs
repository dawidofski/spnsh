// Asks YouTube whether every video in the course still exists and may be played inside the app.
// Usage: node scripts/research/check_videos.mjs   (run it before a release)
import { readdirSync, readFileSync } from 'node:fs';
const src = readdirSync('src/content/units').map((f) => readFileSync(`src/content/units/${f}`, 'utf8')).join('\n');
const ids = [...src.matchAll(/vid\('\w+', '(?:[^'\\]|\\.)*', '([\w-]{11})'/g)].map((m) => m[1]), bad = [], todo = [...ids];
const work = async () => { for (let id; (id = todo.pop()); ) { const r = await fetch(`https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=${id}`, { signal: AbortSignal.timeout(15000) }).catch((e) => ({ ok: false, status: e.name })); if (!r.ok) bad.push(`${id} (${r.status})`); } };
await Promise.all([work(), work(), work()]);
console.log(`${ids.length} videos checked, ${bad.length} cannot be played in the app${bad.length ? ': ' + bad.join(', ') : ''}`);
process.exit(bad.length || !ids.length ? 1 : 0);
