/** Service worker registration. A new version waits until the learner chooses to switch. */
let waiting: ServiceWorker | null = null, asked = false; const subs = new Set<() => void>();
export const updateSub = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; }; export const updateReady = () => !!waiting;
const found = (w: ServiceWorker | null) => { waiting = w; subs.forEach((f) => f()); };
export function applyUpdate() { asked = true; waiting?.postMessage('activate-update'); }
export function initUpdates() {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (asked) location.reload(); });
  void navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((r) => {
    if (r.waiting && navigator.serviceWorker.controller) found(r.waiting);
    r.addEventListener('updatefound', () => { const w = r.installing; w?.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) found(w); }); });
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') void r.update().catch(() => undefined); });
  }).catch(() => undefined); // the app also works without offline support
}
