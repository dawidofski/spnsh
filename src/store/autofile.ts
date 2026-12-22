/** Optional: keep one user-chosen file up to date. Only browsers with the File System Access API offer this. */
import { exportBackup } from './storage';
import { store } from './store';
interface Handle { name: string; queryPermission(o: { mode: string }): Promise<string>; requestPermission(o: { mode: string }): Promise<string>; createWritable(): Promise<{ write(s: string): Promise<void>; close(): Promise<void> }> }
type Picker = (o: object) => Promise<Handle>;
const picker = () => (window as unknown as { showSaveFilePicker?: Picker }).showSaveFilePicker;
export const canAutoFile = () => typeof window !== 'undefined' && !!picker() && 'indexedDB' in window;
export interface AutoState { name: string | null; status: 'off' | 'on' | 'ask' | 'failed'; at: number }
let st: AutoState = { name: null, status: 'off', at: 0 }, handle: Handle | null = null, timer: ReturnType<typeof setTimeout> | undefined;
const subs = new Set<() => void>(); const set = (p: Partial<AutoState>) => { st = { ...st, ...p }; subs.forEach((f) => f()); };
export const autoSub = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; }; export const autoState = () => st;
const db = () => new Promise<IDBDatabase>((ok, no) => { const r = indexedDB.open('sendero-spanish', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const kv = async (mode: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest) => { const d = await db(); return new Promise<unknown>((ok, no) => { const r = f(d.transaction('kv', mode).objectStore('kv')); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); };
async function write() {
  if (!handle || st.status !== 'on') return;
  try { const w = await handle.createWritable(); await w.write(exportBackup(store.state).text); await w.close(); const at = Date.now(); set({ at }); if (at - store.state.lastExport > 60_000) store.update((s) => ({ ...s, lastExport: at, nodesSinceExport: 0 })); }
  catch { set({ status: 'failed' }); }
}
const later = () => { if (st.status !== 'on') return; clearTimeout(timer); timer = setTimeout(() => void write(), 4000); };
export async function initAuto() {
  if (!canAutoFile()) return; store.onSaved = later;
  try { handle = (await kv('readonly', (s) => s.get('file'))) as Handle ?? null; if (handle) set({ name: handle.name, status: (await handle.queryPermission({ mode: 'readwrite' })) === 'granted' ? 'on' : 'ask' }); } catch { /* the feature stays off */ }
}
export async function chooseFile() { try { handle = await picker()!({ suggestedName: 'spanish-progress-auto.json', types: [{ description: 'Progress backup', accept: { 'application/json': ['.json'] } }] }); await kv('readwrite', (s) => s.put(handle, 'file')); set({ name: handle.name, status: 'on' }); await write(); } catch (e) { if ((e as Error).name !== 'AbortError') set({ status: 'failed' }); } }
export async function allowAgain() { if (handle && (await handle.requestPermission({ mode: 'readwrite' })) === 'granted') { set({ status: 'on' }); await write(); } }
export async function stopAuto() { clearTimeout(timer); handle = null; set({ name: null, status: 'off' }); await kv('readwrite', (s) => s.delete('file')); }
