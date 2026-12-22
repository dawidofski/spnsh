/** Course registry. Packs are loaded on demand; planned units live in manifest.ts and are never playable. */
import type { Concept, Exercise, PathNode, SectionId, Unit, Word } from '../types';
import { shuffle } from '../engine/rand';
import { clean, normEn, setLexicon, warmLexicon } from '../engine/grade';

type Compiled = { unit: Unit; readonly exercises: Exercise[]; concepts: Concept[] }[];
export const SECTIONS: { id: SectionId; name: string; level: string; blurb: string; load?: () => Promise<{ default: Compiled }> }[] = [
  { id: 'foundation', name: 'Trailhead', level: 'Foundation', blurb: 'Sounds, names and first sentences', load: () => import('./pack-foundation') },
  { id: 'a1', name: 'Village', level: 'A1', blurb: 'Everyday life and simple plans', load: () => import('./pack-a1') },
  { id: 'a2', name: 'River road', level: 'A2', blurb: 'Past events, travel and problems', load: () => import('./pack-a2') },
  { id: 'b1', name: 'High pass', level: 'B1', blurb: 'Opinions, advice and stories', load: () => import('./pack-b1') },
  { id: 'b2', name: 'Ridge', level: 'B2', blurb: 'Nuance, debate and long texts', load: () => import('./pack-b2') },
  { id: 'c1', name: 'Glacier', level: 'C1', blurb: 'Precision, style and formal writing', load: () => import('./pack-c1') },
  { id: 'c2', name: 'Summit', level: 'C2', blurb: 'Everything Spanish can do', load: () => import('./pack-c2') },
];
export const units: Unit[] = [];
export const nodes: PathNode[] = [];
export const concepts = new Map<string, Concept>();
export const words = new Map<string, Word>();
const exercises = new Map<string, Exercise>();
const unitById = new Map<string, Unit>(), nodeById = new Map<string, PathNode>();
/** Units whose exercises are not built yet. Building them all at once would hold up the start of the app on a phone. */
const waiting = new Map<string, Compiled[number]>();
function fill(unitId: string) { const c = waiting.get(unitId); if (c) { waiting.delete(unitId); c.exercises.forEach((e) => exercises.set(e.id, e)); byUnit.set(unitId, c.exercises); } }
const byUnit = new Map<string, Exercise[]>();
let ready: Promise<void> | null = null;

export function register(packs: Compiled[]) {
  for (const c of packs.flat()) {
    const { unit, concepts: cs } = c; if (unitById.has(unit.id)) continue;
    waiting.set(unit.id, c);
    units.push(unit); unitById.set(unit.id, unit);
    unit.nodes.forEach((n) => { nodes.push(n); nodeById.set(n.id, n); });
    cs.forEach((c) => concepts.set(c.id, c)); unit.words.forEach((w) => words.set(w.id, w));
  }
  setLexicon(() => lexiconOf(allExercises()));
}
export function lexiconOf(list: Iterable<Exercise>) {
  const out = { es: new Set<string>(), en: new Set<string>() };
  for (const e of list) if (e.kind === 'typed') for (const a of e.answers) for (const w of (e.lang === 'en' ? normEn(a) : clean(a)).split(' ')) out[e.lang].add(w);
  return out;
}
const idle = (f: () => void) => { if (typeof requestIdleCallback === 'function') requestIdleCallback(f); else setTimeout(f, 30); };
/** One unit at a time, only while nothing else is happening. */
function warm() { const [id] = waiting.keys(); if (id === undefined) { warmLexicon(); return; } fill(id); idle(warm); }
export const loadCourse = () => (ready ??= Promise.all(SECTIONS.filter((s) => s.load).map((s) => s.load!())).then((p) => { register(p.map((m) => m.default)); idle(warm); }).catch((e) => { ready = null; throw e; }));
export const getUnit = (id: string) => unitById.get(id);
export const getNode = (id: string) => nodeById.get(id);
export const exercisesOf = (unitId: string): Exercise[] => { fill(unitId); return byUnit.get(unitId) ?? []; };
export const allExercises = () => units.flatMap((u) => exercisesOf(u.id));

/** Any sentence that is written elsewhere in the course can also be said: from its English meaning, or after hearing it. */
export const canSay = (e: Exercise) => e.kind === 'typed' && e.lang === 'es' && !!e.stim?.text && e.stim.lang === 'en' && !e.stim.audio;
export const canEcho = (e: Exercise) => !!e.stim?.audio && !e.stim.dialogue && ['typed', 'tiles', 'gaps'].includes(e.kind) && e.stim.audio.split(' ').length > 2 && e.stim.audio.length < 90;
export const sayId = (id: string) => `gen|say|${id}`, echoId = (id: string) => `gen|echo|${id}`;
function aloud(id: string): Exercise | undefined {
  const [, how, ...rest] = id.split('|'), e = getExercise(rest.join('|')); if (!e) return undefined;
  const base = { id, unitId: e.unitId, concept: e.concept, mod: 'speaking' as const, kind: 'speak' as const, why: e.why, ...(e.word ? { word: e.word } : {}) };
  if (how === 'say') return e.kind === 'typed' && canSay(e) ? { ...base, type: 50, diff: Math.min(5, e.diff + 1) as Exercise['diff'], prompt: 'Say this in Spanish.', stim: { text: e.stim!.text, lang: 'en' }, accept: e.answers, sample: e.answers[0] } : undefined;
  return canEcho(e) ? { ...base, type: 47, diff: e.diff, prompt: 'Listen, then say it with the same rhythm.', stim: { audio: e.stim!.audio }, accept: [e.stim!.audio!], sample: e.stim!.audio! } : undefined;
}
/** Practice builds some items from the learner's own words. The ID holds everything needed to rebuild them. */
export const matchId = (ids: string[], seconds: number, audio = false) => `gen|match|${seconds}|${audio ? 'a' : 't'}|${ids.join('~')}`;
export function getExercise(id: string): Exercise | undefined {
  const e = exercises.get(id) ?? (fill(id.slice(0, Math.max(0, id.indexOf('.')))), exercises.get(id)); if (e) return e;
  if (id.startsWith('gen|say|') || id.startsWith('gen|echo|')) return aloud(id);
  if (!id.startsWith('gen|match|')) return undefined;
  const [, , sec, how, list] = id.split('|'); const ws = list.split('~').map((w) => words.get(w)).filter((w): w is Word => !!w);
  const seen = new Set<string>(); const uniq = ws.filter((w) => { const k = w.en.split(' / ')[0]; if (seen.has(k)) return false; seen.add(k); return true; });
  if (uniq.length < 3) return undefined;
  return { id, unitId: uniq[0].unitId, type: how === 'a' ? 24 : Number(sec) ? 29 : 22, concept: uniq[0].concept, mod: how === 'a' ? 'listening' : 'vocab', diff: 2, prompt: how === 'a' ? 'Match what you hear with its meaning.' : 'Match the pairs.', kind: 'match',
    pairs: uniq.map((w) => ({ a: how === 'a' ? { audio: w.es } : { t: w.es }, b: { t: w.en.split(' / ')[0] } })), ...(Number(sec) ? { seconds: Number(sec) } : {}), continuous: uniq.length > 5 };
}
/** A different item for the same concept, so a retry cannot be solved by remembering the last screen. */
export function sibling(ex: Exercise, avoid: Set<string>, seed: string): Exercise | undefined {
  const pool = exercisesOf(ex.unitId).filter((e) => e.concept === ex.concept && !avoid.has(e.id) && e.id !== ex.id && !['teach', 'write', 'dialog', 'flash', 'match', 'speak'].includes(e.kind));
  const near = pool.filter((e) => e.kind !== ex.kind && e.diff <= ex.diff + 1);
  return shuffle(near.length ? near : pool, seed)[0];
}
