/** Durable local storage: primary record, last-known-good copy, rolling snapshots, portable backups. */
import { APP_ID, blank, CURRICULUM, dayKey, parseState, SCHEMA, type State } from './state';

const NS = 'sendero-spanish:';
export const K = { main: NS + 'state', rev: NS + 'rev', good: NS + 'last-good', index: NS + 'snapshots', snap: (id: string) => NS + 'snap:' + id };
export type SnapKind = 'lesson' | 'daily' | 'safety';
export interface SnapInfo { id: string; kind: SnapKind; at: number; bytes: number; sum: string; nodes: number; xp: number }
const KEEP: Record<SnapKind, number> = { lesson: 3, daily: 7, safety: 3 };
const MAX_SNAP_CHARS = 1_800_000; // leaves well over half of a typical 5 MB quota for live progress

/** cyrb53: detects damage and accidental edits. It is not a security signature. */
export function checksum(s: string): string {
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(16).padStart(14, '0');
}
const wrap = (s: State) => { const d = JSON.stringify(s); return `${checksum(d)}|${d}`; };
function unwrap(raw: string): State {
  const i = raw.indexOf('|');
  if (i < 0 || checksum(raw.slice(i + 1)) !== raw.slice(0, i)) throw new Error('The saved record is damaged.');
  return parseState(JSON.parse(raw.slice(i + 1)));
}

export interface LoadResult { state: State; status: 'ok' | 'new' | 'recovered' | 'lost' | 'unavailable'; from?: string }
export type SaveError = 'quota' | 'unavailable' | null;

export class Vault {
  constructor(private ls: Storage | null, private now: () => number = Date.now) {}

  load(): LoadResult {
    const ls = this.ls;
    if (!ls) return { state: blank(this.now()), status: 'unavailable' };
    let raw: string | null;
    try { raw = ls.getItem(K.main); } catch { return { state: blank(this.now()), status: 'unavailable' }; }
    const copies = () => [K.good, ...this.snapshots().sort((a, b) => b.at - a.at).map((s) => K.snap(s.id))];
    if (raw) { try { return { state: unwrap(raw), status: 'ok' }; } catch { /* fall through to recovery */ } }
    let best: { state: State; from: string } | null = null;
    for (const key of copies()) {
      try { const r = ls.getItem(key); if (!r) continue; const s = unwrap(r); if (!best || s.savedAt > best.state.savedAt) best = { state: s, from: key }; } catch { /* try the next copy */ }
    }
    if (best) {
      if (raw) try { ls.setItem(NS + 'damaged', raw.slice(0, 500_000)); } catch { /* keeping the damaged copy is optional */ }
      return { ...best, status: 'recovered' };
    }
    return { state: blank(this.now()), status: raw ? 'lost' : 'new' };
  }

  rev(): number { try { return Number(this.ls?.getItem(K.rev) ?? 0) || 0; } catch { return 0; } }

  /** Writes the state. On failure the previous record is untouched and the error is returned. */
  save(s: State): SaveError {
    const ls = this.ls; if (!ls) return 'unavailable';
    const data = wrap(s);
    for (let tries = 0; tries < 12; tries++) {
      try { ls.setItem(K.main, data); ls.setItem(K.rev, String(s.rev)); return null; }
      catch { if (!this.dropOldest()) break; }
    }
    return 'quota';
  }
  /** Copies the current primary to the independent last-known-good slot after checking it reads back. */
  confirmGood(): void {
    try { const raw = this.ls?.getItem(K.main); if (raw) { unwrap(raw); this.ls!.setItem(K.good, raw); } } catch { /* the older good copy stays */ }
  }

  snapshots(): SnapInfo[] {
    try { const v = JSON.parse(this.ls?.getItem(K.index) ?? '[]'); return Array.isArray(v) ? v.filter((x) => x && typeof x.id === 'string' && x.kind in KEEP) : []; } catch { return []; }
  }
  private setIndex(list: SnapInfo[]) { this.ls!.setItem(K.index, JSON.stringify(list)); }
  private dropOldest(): boolean {
    const list = this.snapshots().sort((a, b) => a.at - b.at);
    const victim = list.find((s) => s.kind !== 'safety') ?? list[0];
    if (!victim) return false;
    this.ls!.removeItem(K.snap(victim.id));
    try { this.setIndex(list.filter((s) => s.id !== victim.id)); } catch { /* index shrinks, so this rarely fails */ }
    return true;
  }
  snapshot(s: State, kind: SnapKind): SnapInfo | null {
    if (!this.ls) return null;
    const at = this.now(), raw = wrap(s), sum = checksum(JSON.stringify({ ...s, rev: 0, savedAt: 0 }));
    let list = this.snapshots();
    if (kind === 'daily' && list.some((x) => x.kind === 'daily' && dayKey(x.at) === dayKey(at))) return null;
    const same = list.find((x) => x.sum === sum && x.kind === kind); if (same) return same;
    const info: SnapInfo = { id: `${kind}-${at}`, kind, at, bytes: raw.length * 2, sum, nodes: Object.values(s.nodes).filter((n) => n.done).length, xp: Object.values(s.days).reduce((a, d) => a + d.xp, 0) };
    try {
      this.ls.setItem(K.snap(info.id), raw);
      unwrap(this.ls.getItem(K.snap(info.id))!); // verify before relying on it
      list = [...list, info].sort((a, b) => b.at - a.at);
      const count: Record<string, number> = {}; let chars = 0;
      const keep = list.filter((x) => { count[x.kind] = (count[x.kind] ?? 0) + 1; chars += x.bytes / 2; return x.id === info.id || (count[x.kind] <= KEEP[x.kind] && chars <= MAX_SNAP_CHARS); });
      this.setIndex(keep);
      for (const x of list) if (!keep.includes(x)) this.ls.removeItem(K.snap(x.id));
      return info;
    } catch { try { this.ls.removeItem(K.snap(info.id)); } catch { /* nothing to clean */ } return null; }
  }
  readSnapshot(id: string): State { const raw = this.ls?.getItem(K.snap(id)); if (!raw) throw new Error('That snapshot no longer exists.'); return unwrap(raw); }

  usage(): number {
    let n = 0; const ls = this.ls; if (!ls) return 0;
    for (let i = 0; i < ls.length; i++) { const k = ls.key(i)!; if (k.startsWith(NS)) n += (k.length + (ls.getItem(k)?.length ?? 0)) * 2; }
    return n;
  }
  /** Removes only this app's records. */
  wipe() { const ls = this.ls; if (!ls) return; const keys: string[] = []; for (let i = 0; i < ls.length; i++) { const k = ls.key(i)!; if (k.startsWith(NS)) keys.push(k); } keys.forEach((k) => ls.removeItem(k)); }
}

export interface Preview { savedAt: number; exportedAt: number; nodes: number; units: number; xp: number; words: number; session: string | null; curriculum: string }
export const summarize = (s: State, exportedAt = 0): Preview => {
  const done = Object.entries(s.nodes).filter(([, n]) => n.done);
  return { savedAt: s.savedAt, exportedAt, nodes: done.length, units: new Set(done.map(([id]) => id.split('.')[0])).size, xp: Object.values(s.days).reduce((a, d) => a + d.xp, 0), words: Object.keys(s.words).length, session: s.session?.title ?? null, curriculum: s.curriculum };
};
export function exportBackup(s: State, now = Date.now()): { name: string; text: string } {
  const data = JSON.stringify(s), d = new Date(now), p = (n: number) => String(n).padStart(2, '0');
  const head = { app: APP_ID, kind: 'progress-backup', backupVersion: 1, schema: SCHEMA, curriculum: CURRICULUM, exportedAt: now, checksum: checksum(data) };
  return { name: `spanish-progress-${dayKey(now)}-${p(d.getHours())}${p(d.getMinutes())}.json`, text: `${JSON.stringify(head).slice(0, -1)},"data":${data}}` };
}
export function importBackup(text: string): { state: State; preview: Preview } {
  if (text.length > 6_000_000) throw new Error('This file is too large to be a progress backup.');
  let o: Record<string, unknown>;
  try { o = JSON.parse(text); } catch { throw new Error('This file is not a readable backup. It may be incomplete.'); }
  if (!o || typeof o !== 'object' || o.app !== APP_ID || o.kind !== 'progress-backup') throw new Error('This is not a Sendero progress backup.');
  if (typeof o.backupVersion !== 'number' || o.backupVersion > 1) throw new Error('This backup was made by a newer version of the app. Update the app, then try again.');
  if (typeof o.checksum !== 'string' || checksum(JSON.stringify(o.data)) !== o.checksum) throw new Error('This backup was changed or damaged after it was exported, so it cannot be trusted.');
  const state = parseState(o.data);
  return { state, preview: summarize(state, typeof o.exportedAt === 'number' ? o.exportedAt : 0) };
}
