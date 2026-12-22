/** Live store. Every change is a function applied to the newest saved state, so tabs cannot overwrite each other. */
import { useSyncExternalStore } from 'react';
import { CURRICULUM, type State } from './state';
import { K, Vault, type LoadResult, type SaveError, type SnapKind } from './storage';

function pickStorage(): Storage | null {
  try { const s = window.localStorage; s.setItem('sendero-spanish:probe', '1'); s.removeItem('sendero-spanish:probe'); return s; } catch { return null; }
}
export class Store {
  vault: Vault; state: State; load: LoadResult; error: SaveError = null;
  private subs = new Set<() => void>(); private lastGood = 0;
  /** called after each successful save, used for the optional auto-updated file */ onSaved: ((s: State) => void) | null = null;
  constructor(ls: Storage | null, private now: () => number = Date.now) {
    this.vault = new Vault(ls, now); this.load = this.vault.load(); this.state = this.load.state;
    if (this.load.status === 'recovered') this.persist(this.state);
    if (this.load.status === 'unavailable') this.error = 'unavailable';
  }
  subscribe = (f: () => void) => { this.subs.add(f); return () => { this.subs.delete(f); }; };
  private emit() { this.subs.forEach((f) => f()); }
  private persist(s: State) {
    this.error = this.vault.save(s);
    if (!this.error) { if (this.now() - this.lastGood > 60_000) { this.vault.confirmGood(); this.lastGood = this.now(); } this.onSaved?.(s); }
  }
  /** Adopt a newer copy written by another tab. */
  sync() { if (this.vault.rev() > this.state.rev) { const r = this.vault.load(); if (r.status === 'ok') { this.state = r.state; this.emit(); } } }
  update(fn: (s: State) => State): SaveError {
    if (this.vault.rev() > this.state.rev) { const r = this.vault.load(); if (r.status === 'ok') this.state = r.state; }
    const next = fn(this.state);
    if (next === this.state) return this.error;
    const s: State = { ...next, rev: this.state.rev + 1, curriculum: CURRICULUM };
    const stamped = { ...s, savedAt: this.now() };
    this.persist(stamped);
    // If saving failed the lesson continues in memory, but savedAt stays honest.
    this.state = this.error ? s : stamped;
    this.emit(); return this.error;
  }
  snapshot(kind: SnapKind) { const r = this.vault.snapshot(this.state, kind); this.emit(); return r; }
  /** Replaces everything with validated state, after keeping a copy of what was there. */
  replace(s: State): SaveError {
    this.vault.snapshot(this.state, 'safety');
    return this.update((cur) => ({ ...s, rev: cur.rev }));
  }
  reset() { this.vault.snapshot(this.state, 'safety'); const snaps = this.state.rev; this.update((c) => ({ ...new Vault(null, this.now).load().state, rev: Math.max(snaps, c.rev) })); }
}
export const store = new Store(typeof window === 'undefined' ? null : pickStorage());
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => { if (e.key === K.main || e.key === K.rev) store.sync(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') store.sync(); else store.vault.confirmGood(); });
}
export function useStore<T>(sel: (s: State) => T): T { return useSyncExternalStore(store.subscribe, () => sel(store.state)); }
export const useSaveError = () => useSyncExternalStore(store.subscribe, () => store.error);
