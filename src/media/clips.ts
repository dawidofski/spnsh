/** Ready-made Spanish sound files, one per sentence. They were made with free, open voice models. The file name follows from the voice and the text, so a changed sentence never plays an old recording. */
import type { Exercise } from '../types';
import { spoken } from '../engine/evaluate';

export type Voice = 'f' | 'm';
export interface Part { text: string; who?: string }
const tidy = (t: string) => t.replace(/\s+/g, ' ').trim();
/** 53-bit string hash (cyrb53), written as 8 characters. */
function hash(s: string): string {
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36).padStart(11, '0').slice(-8);
}
export const clipName = (v: Voice, text: string) => hash(`${v}|${tidy(text)}`);

const WOMEN = new Set('Carmen Isabel Raquel Beatriz Inés Pilar Mercedes Soledad Luz Abril Noemí Irene Leonor Ester Esther Belén Rocío Consuelo Dolores Nieves Ruth Miriam Flor Sol Montserrat Maite Ángeles Voz Mamá Mujer Jennifer Emily Kate Clara Amparo Lupe Madre Paz Remedios Rosario Recepción Estación'.split(' '));
const MEN = new Set('Luca Papá Guarda Colega Josema Nico Borja Garcia García'.split(' '));
/** Speakers are heard as a woman or a man. Without a speaker, both voices take turns, always the same one for the same sentence. */
export function voiceOf(p: Part): Voice {
  if (!p.who) return parseInt(hash(tidy(p.text)).slice(-1), 36) % 2 ? 'm' : 'f';
  const w = p.who.replace(/^(Don|Doña|Dr\.?|Dra\.?|Sr\.?|Sra\.?|El|La)\s+/i, '').split(/\s+/)[0];
  if (/^(Doña|Dra|Sra|Señora|La)\b/i.test(p.who)) return 'f'; if (/^(Don|Dr|Sr|Señor|El)\b/i.test(p.who)) return 'm';
  return WOMEN.has(w) ? 'f' : MEN.has(w) ? 'm' : /a$/i.test(w) ? 'f' : 'm';
}
/** Some phone voices stop in the middle of a long text, so long texts are spoken sentence by sentence. */
export const sentences = (l: Part[]): Part[] => l.flatMap((p) => (p.text.match(/[^.!?…]+[.!?…]+["”»)]*\s*|[^.!?…]+$/g) ?? [p.text]).map((t) => ({ ...p, text: t.trim() })).filter((x) => x.text));
/** Short sentences are played whole; anything longer goes sentence by sentence. */
export const LONG = 220;
export const cutUp = (l: Part[]): Part[] => l.flatMap((p) => (p.text.length > LONG ? sentences([p]) : [p]));

/** Everything an exercise can say aloud. The list of files to make and the files a lesson loads in advance both come from here. */
export function soundsOf(e: Exercise): Part[] {
  const out: Part[] = [], add = (text?: string, who?: string) => { if (text?.trim()) out.push({ text, ...(who ? { who } : {}) }); };
  add(e.stim?.audio); e.stim?.dialogue?.forEach((l) => add(l.es, l.who)); if (e.kind !== 'write') add(spoken(e)); /* long model texts are for reading, the device voice can say them */
  if (e.kind === 'teach') e.examples.forEach((l) => add(l.es)); if (e.kind === 'match') e.pairs.forEach((p) => { add(p.a.audio); add(p.b.audio); });
  if (e.kind === 'choice' || e.kind === 'multi') e.options.forEach((o) => add(o.audio)); if (e.kind === 'flash') add(e.back); if (e.kind === 'dialog') Object.values(e.states).forEach((s) => add(s.npc.es, s.npc.who));
  return cutUp(out);
}

/* ---- playing ---- */
let index: Set<string> | null = null;
export const haveClips = () => !!index;
export async function loadIndex(): Promise<boolean> {
  try { const r = await fetch('voz/index.txt'); if (!r.ok) return false; const t = (await r.text()).trim(); if (!/^[0-9a-z]*$/.test(t) || t.length % 8 || !t) return false; index = new Set(t.match(/.{8}/g)); return true; } catch { return false; }
}
export function findClip(p: Part): string | undefined { if (!index) return undefined; const v = voiceOf(p), a = clipName(v, p.text); if (index.has(a)) return a; const b = clipName(v === 'f' ? 'm' : 'f', p.text); return index.has(b) ? b : undefined; }
const kept = new Map<string, Promise<Blob>>();
export function loadClip(name: string): Promise<Blob> {
  const old = kept.get(name); if (old) return old;
  const p = fetch(`voz/${name}.mp3`, { signal: AbortSignal.timeout(6000) }).then((r) => { if (!r.ok) throw new Error('no sound file'); return r.blob(); }); p.catch(() => kept.delete(name));
  kept.set(name, p); if (kept.size > 80) kept.delete(kept.keys().next().value!); return p;
}
/** Fetches the sounds of a lesson ahead of time. The offline worker keeps them, so the lesson also works without a connection. */
export async function prefetch(parts: Part[]) {
  if (!index || !('serviceWorker' in navigator) || !navigator.serviceWorker.controller || (navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return;
  const names = [...new Set(parts.map(findClip).filter((x): x is string => !!x))].slice(0, 150); let i = 0;
  await Promise.all([0, 1, 2].map(async () => { while (i < names.length) { const n = names[i++]; try { await (await fetch(`voz/${n}.mp3`)).arrayBuffer(); } catch { return; } } }));
}
