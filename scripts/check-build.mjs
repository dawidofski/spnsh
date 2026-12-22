/** Checks the finished build: the offline worker really runs, every listed file exists, and nothing private was included. */
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import vm from 'node:vm';
const files = readdirSync('dist', { recursive: true }).map((f) => String(f).replaceAll('\\', '/')).filter((f) => statSync(`dist/${f}`).isFile());
const bad = files.filter((f) => /\.(pdf|vtt|srt|env|py|md|map)$|spanish-progress|captions/i.test(f)); assert.deepEqual(bad, [], 'private or working files in the build');
const html = readFileSync('dist/index.html', 'utf8'); assert.ok(!/(src|href)="\//.test(html), 'absolute addresses break a repository subfolder');
for (const m of html.matchAll(/(?:src|href)="\.\/([^"]+)"/g)) assert.ok(existsSync(`dist/${m[1]}`), `index.html points to a missing file: ${m[1]}`);
for (const i of JSON.parse(readFileSync('dist/manifest.webmanifest', 'utf8')).icons) assert.ok(existsSync(`dist/${i.src}`), `missing icon ${i.src}`);

// A small stand-in for the browser's cache, including the rule that a Vary header can hide a match.
const base = 'https://example.github.io/spanish/', stores = new Map(), on = {}; let skipped = false, online = true;
const open = (n) => { if (!stores.has(n)) stores.set(n, new Map()); const s = stores.get(n); return { addAll: async (rs) => { for (const r of rs) { const f = r.url.slice(base.length); assert.ok(existsSync(`dist/${f}`), `offline list names a missing file: ${f}`); s.set(r.url, f); } }, match: async (r, o = {}) => { const u = new URL(r.url ?? r, base); if (o.ignoreSearch) u.search = ''; const hit = s.get(u.href); return hit && (o.ignoreVary || !(r.url && r.cors)) ? new Response(hit) : undefined; } }; };
class Req { constructor(u) { this.url = new URL(u, base).href; } }
const self = { addEventListener: (t, f) => { on[t] = f; }, registration: { scope: base }, skipWaiting: () => { skipped = true; }, clients: { claim: async () => undefined } };
vm.runInNewContext(readFileSync('dist/sw.js', 'utf8'), { self, caches: { open: async (n) => open(n), keys: async () => [...stores.keys()], delete: async (n) => stores.delete(n) }, Request: Req, URL, location: { origin: new URL(base).origin }, fetch: async () => { if (!online) throw new Error('offline'); return new Response('network'); } });
stores.set('sendero-app-old', new Map()); stores.set('someone-elses-cache', new Map());
const wait = async (t, extra = {}) => { let p; on[t]({ waitUntil: (x) => { p = x; }, ...extra }); await p; };
await wait('install'); assert.equal(skipped, false, 'an update must wait for the learner'); await wait('activate');
assert.ok(!stores.has('sendero-app-old') && stores.has('someone-elses-cache'), 'only old app caches may be removed');
online = false;
const get = async (url, mode = 'cors') => { let p; on.fetch({ request: { url: new URL(url, base).href, method: 'GET', mode, cors: true }, respondWith: (x) => { p = x; } }); return p ? (await p).text() : null; };
assert.equal(await get('./', 'navigate'), 'index.html'); for (const f of files.filter((x) => /^assets\/.*\.(js|css|woff2)$/.test(x))) assert.equal(await get(f), f, `not available offline: ${f}`);
assert.equal(await get('https://www.youtube-nocookie.com/embed/x'), null, 'other sites are left alone');
on.message({ data: 'activate-update' }); assert.ok(skipped);
const clips = files.filter((f) => /^voz\/[0-9a-z]{8}\.mp3$/.test(f)), list = existsSync('dist/voz/index.txt') ? readFileSync('dist/voz/index.txt', 'utf8').match(/.{8}/g) ?? [] : [];
assert.deepEqual([...clips.map((f) => f.slice(4, 12))].sort(), [...list].sort(), 'the list of sound files does not match the files');
const total = files.filter((f) => !f.endsWith('.woff') && !f.endsWith('.mp3')).reduce((a, f) => a + statSync(`dist/${f}`).size, 0); assert.ok(total < 8_000_000, 'offline download is too large');
console.log(`Build is sound: ${files.length - clips.length} files and ${clips.length} sound files, ${Math.round(total / 1024)} KB for offline use.`);
