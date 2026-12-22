// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import { APP_ID, blank, parseState, streak, type State } from './state';
import { exportBackup, importBackup, K, Vault } from './storage';
import { Store } from './store';

class Mem implements Storage {
  m = new Map<string, string>(); constructor(public quota = Infinity) {}
  get length() { return this.m.size; } key(i: number) { return [...this.m.keys()][i] ?? null; } getItem(k: string) { return this.m.get(k) ?? null; }
  removeItem(k: string) { this.m.delete(k); } clear() { this.m.clear(); }
  setItem(k: string, v: string) { let n = k.length + v.length; for (const [a, b] of this.m) if (a !== k) n += a.length + b.length; if (n > this.quota) throw new DOMException('full', 'QuotaExceededError'); this.m.set(k, v); }
}
let ls: Mem, t: number; const now = () => t; const DAY = 86_400_000;
beforeEach(() => { ls = new Mem(); t = new Date(2026, 5, 10, 12).getTime(); });
const node = (id: string) => (s: State): State => ({ ...s, nodes: { ...s.nodes, [id]: { done: 1, best: 1, at: t, plays: 1 } } });
const full = (): State => ({ ...blank(t), onboarded: true, nodes: { 'f1.learn': { done: 1, best: 0.9, at: t, plays: 2 } }, concepts: { greet: { s: 3, due: t + DAY, last: t, n: 5, ok: 4, ind: 2, lap: 1, mods: { writing: 2 } } },
  words: { hola: { s: 1, due: t, last: t, n: 1, ok: 1, ind: 0, lap: 0, mods: {} } }, mistakes: [{ ex: 'f1.s1.typeEs', concept: 'greet', at: t, fixed: 0, tag: 'accent' }],
  session: { id: 'x', nodeId: 'f1.build', mode: 'lesson', title: 'Build', queue: [{ ex: 'a' }, { ex: 'b' }], i: 1, results: [{ ex: 'a', v: 'correct', help: false }], startedAt: t, seed: 'q', draft: 'me lla' },
  days: { '2026-06-10': { xp: 42, ex: 9, sec: 300, listen: 20, input: 0, nodes: 1 } }, settings: { ...blank().settings, rate: 0.7, theme: 'dark' } });

describe('saving', () => {
  it('persists across a reload', () => { const s = new Store(ls, now); expect(s.load.status).toBe('new'); s.update(node('f1.a')); const r = new Store(ls, now); expect(r.load.status).toBe('ok'); expect(r.state.nodes['f1.a'].done).toBe(1); });
  it('merges writes from a stale second tab instead of overwriting', () => {
    const a = new Store(ls, now), b = new Store(ls, now); a.update(node('f1.a')); a.update(node('f1.b')); b.update(node('f1.c'));
    expect(Object.keys(new Store(ls, now).state.nodes).sort()).toEqual(['f1.a', 'f1.b', 'f1.c']);
  });
  it('recovers the newest valid copy when the main record is damaged', () => {
    const a = new Store(ls, now); a.update(node('f1.a')); a.snapshot('lesson'); t += 1000; a.update(node('f1.b')); a.snapshot('lesson');
    ls.m.set(K.main, ls.m.get(K.main)!.slice(0, -30)); ls.m.set(K.good, 'garbage');
    const r = new Store(ls, now); expect(r.load.status).toBe('recovered'); expect(Object.keys(r.state.nodes)).toHaveLength(2); expect(new Store(ls, now).load.status).toBe('ok');
  });
  it('reports loss honestly when no copy is readable', () => { ls.m.set(K.main, 'x|{}'); expect(new Store(ls, now).load.status).toBe('lost'); });
  it('frees old snapshots on a full disk, then reports failure and keeps the last good save', () => {
    const a = new Store(ls, now); a.update(node('f1.a')); a.snapshot('lesson');
    ls.quota = [...ls.m].reduce((n, [k, v]) => n + k.length + v.length, 0) + 40;
    expect(a.update((s) => ({ ...s, drafts: { d: 'x'.repeat(200) } }))).toBeNull(); expect(a.vault.snapshots()).toHaveLength(0);
    const savedAt = a.state.savedAt; t += 5000; expect(a.update((s) => ({ ...s, drafts: { d: 'x'.repeat(4900) } }))).toBe('quota'); expect(a.state.savedAt).toBe(savedAt);
    expect(new Store(ls, now).state.drafts.d).toHaveLength(200);
  });
  it('works in memory when storage is blocked', () => { const s = new Store(null, now); expect(s.update(node('f1.a'))).toBe('unavailable'); expect(s.state.nodes['f1.a']).toBeTruthy(); });
});
describe('snapshots', () => {
  it('keeps 3 lesson and 7 daily copies, one per day, without duplicates', () => {
    const v = new Vault(ls, now); for (let i = 0; i < 12; i++) { const s = node('n' + i)(blank(0)); v.snapshot(s, 'lesson'); v.snapshot(s, 'daily'); v.snapshot(s, 'daily'); t += DAY; }
    const k = v.snapshots().map((s) => s.kind); expect(k.filter((x) => x === 'lesson')).toHaveLength(3); expect(k.filter((x) => x === 'daily')).toHaveLength(7);
    expect([...ls.m.keys()].filter((x) => x.includes('snap:'))).toHaveLength(10);
    const last = node('z')(blank(0)); v.snapshot(last, 'lesson'); const n = v.snapshots().length; t += 1; v.snapshot(last, 'lesson'); expect(v.snapshots()).toHaveLength(n);
  });
});
describe('portable backup', () => {
  it('restores everything exactly on a clean device, and keeps a safety copy', () => {
    const src = full(), file = exportBackup(src, t); expect(file.name).toBe('spanish-progress-2026-06-10-1200.json');
    const { state, preview } = importBackup(file.text); expect(preview).toMatchObject({ nodes: 1, xp: 42, session: 'Build' });
    const dev = new Store(ls, now); dev.update(node('old')); expect(dev.replace(state)).toBeNull();
    const back = new Store(ls, now).state; expect({ ...back, rev: 0, savedAt: 0 }).toEqual({ ...src, rev: 0, savedAt: 0 });
    const safety = dev.vault.snapshots().find((s) => s.kind === 'safety')!; expect(dev.vault.readSnapshot(safety.id).nodes.old).toBeTruthy();
  });
  it('rejects bad files with a clear reason', () => {
    const good = exportBackup(full(), t).text; const edit = (f: (o: Record<string, unknown>) => void) => { const o = JSON.parse(good); f(o); return JSON.stringify(o); };
    expect(() => importBackup('{oops')).toThrow(/not a readable/); expect(() => importBackup(good.slice(0, 300))).toThrow(/not a readable/); expect(() => importBackup('null')).toThrow(/not a Sendero/);
    expect(() => importBackup(edit((o) => { o.app = 'other'; }))).toThrow(/not a Sendero/); expect(() => importBackup(edit((o) => { o.backupVersion = 9; }))).toThrow(/newer version/);
    expect(() => importBackup(edit((o) => { (o.data as State).days['2026-06-10'].xp = 99999; }))).toThrow(/changed or damaged/);
    expect(() => parseState({ ...full(), schema: 99 })).toThrow(/newer version/);
  });
  it('upgrades the older format and ignores hostile keys', () => {
    const old = parseState(JSON.parse(`{"app":"${APP_ID}","schema":1,"savedAt":5,"nodes":{"__proto__":{"done":1}},"completed":["f1.a","gone.unit"]}`));
    expect(Object.keys(old.nodes)).toEqual(['f1.a', 'gone.unit']); expect(({} as Record<string, unknown>).done).toBeUndefined();
  });
});
it('streak counts back from today or yesterday', () => { const d = { xp: 1, ex: 1, sec: 1, listen: 0, input: 0, nodes: 0 }; const s = { ...blank(t), days: { '2026-06-09': d, '2026-06-08': d, '2026-06-06': d } }; expect(streak(s, t)).toBe(2); expect(streak(s, t + 2 * DAY)).toBe(0); });
