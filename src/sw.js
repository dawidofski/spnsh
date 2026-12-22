/* Offline shell. Learner progress lives in localStorage and is never touched here. */
const VERSION = '__VERSION__', FILES = __FILES__, NAME = 'sendero-app-' + VERSION;
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('sendero-app-') && k !== NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('message', (e) => { if (e.data === 'activate-update') self.skipWaiting(); });
// ignoreVary: a "Vary" header must never hide a file that is in the cache, or offline start would fail.
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || !url.href.startsWith(self.registration.scope)) return;
  // Sound files are named after their content, so they never change and stay across releases.
  if (/\/voz\/[0-9a-z]+\.mp3$/.test(url.pathname)) { e.respondWith(caches.open('sendero-voz').then(async (c) => { const hit = await c.match(url.href, { ignoreVary: true }); if (hit) return hit; const r = await fetch(url.href); if (r.ok && r.status === 200) void c.put(url.href, r.clone()).catch(() => undefined); return r; })); return; }
  const page = e.request.mode === 'navigate';
  e.respondWith(caches.open(NAME).then(async (c) => (await c.match(page ? 'index.html' : url.href, { ignoreSearch: true, ignoreVary: true })) ?? fetch(e.request)));
});
