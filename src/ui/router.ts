import { useMemo, useSyncExternalStore } from 'react';
const sub = (f: () => void) => { window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f); };
const read = () => window.location.hash.replace(/^#\/?/, '');
export function useRoute(): string[] { const h = useSyncExternalStore(sub, read); return useMemo(() => h.split('/').map((p) => { try { return decodeURIComponent(p); } catch { return p; } }), [h]); }
/** Changes the address and the screen in the same step, so no screen is drawn with the wrong state. */
export const go = (path: string, replace = false) => { const h = '#/' + path; if (window.location.hash === h) return; if (replace) history.replaceState(null, '', h); else history.pushState(null, '', h); window.dispatchEvent(new HashChangeEvent('hashchange')); };
/* one shared clock, so due dates refresh without each screen reading the time while drawing */
let now = Date.now(); const ticks = new Set<() => void>();
if (typeof window !== 'undefined') setInterval(() => { now = Date.now(); ticks.forEach((f) => f()); }, 20_000);
export const useNow = () => useSyncExternalStore((f) => { ticks.add(f); return () => { ticks.delete(f); }; }, () => now);
const online = (f: () => void) => { window.addEventListener('online', f); window.addEventListener('offline', f); return () => { window.removeEventListener('online', f); window.removeEventListener('offline', f); }; };
export const useOnline = () => useSyncExternalStore(online, () => navigator.onLine);
