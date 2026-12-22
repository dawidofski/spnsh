/** Practice modes 153–168 from the exercise catalog, under original names. */
import { exercisesOf, getExercise, getUnit, matchId, units, words, canEcho, canSay, echoId, sayId } from '../content';
import type { State } from '../store/state';
import type { Exercise, Modality } from '../types';
import { openedUnits } from './path';
import { shuffle } from './rand';
import { usable } from './session';
import { urgency } from './srs';

export interface Filter { unit?: string; concept?: string; mod?: Modality; size: number }
export interface Mode { id: string; num: number; name: string; rule: string; group: 'today' | 'skills' | 'challenge'; seconds?: number; pick: (s: State, f: Filter, now: number) => string[] }

const seenUnits = (s: State) => { const u = openedUnits(s); return u.length ? u : units.slice(0, 1); };
export function pool(s: State, f: Partial<Filter> = {}): Exercise[] {
  return (f.unit ? [f.unit] : seenUnits(s).map((u) => u.id)).flatMap(exercisesOf).filter((e) => e.kind !== 'teach' && usable(s, e) && (!f.concept || e.concept === f.concept) && (!f.mod || e.mod === f.mod));
}
const recent = (s: State) => new Set(s.attempts.slice(-40).map((a) => a.ex));
/** Fresh items first, no two with the same underlying sentence in a row. */
function take(s: State, list: Exercise[], n: number, seed: string): string[] {
  const old = recent(s), mixed = shuffle(list, seed).sort((a, b) => Number(old.has(a.id)) - Number(old.has(b.id)));
  const out: string[] = [], stem = new Set<string>(); const root = (e: Exercise) => e.id.split('.').slice(0, 2).join('.');
  for (const e of mixed) { if (out.length >= n) break; if (!stem.has(root(e))) { stem.add(root(e)); out.push(e.id); } }
  for (const e of mixed) { if (out.length >= n) break; if (!out.includes(e.id)) out.push(e.id); }
  return out;
}
export const dueConcepts = (s: State, now: number) => Object.entries(s.concepts).filter(([, c]) => c.due <= now && c.n > 0).sort((a, b) => urgency(b[1], now) - urgency(a[1], now)).map(([id]) => id);
export const dueWords = (s: State, now: number) => Object.entries(s.words).filter(([id, c]) => c.due <= now && words.has(id)).sort((a, b) => urgency(b[1], now) - urgency(a[1], now)).map(([id]) => id);
export const weakConcepts = (s: State) => {
  const bad = new Map<string, number>(); for (const a of s.attempts.slice(-120)) { const e = getExercise(a.ex); if (e?.concept) bad.set(e.concept, (bad.get(e.concept) ?? 0) + (a.v === 'wrong' || a.v === 'partial' || a.v === 'self-again' ? 1 : -0.4)); }
  return [...bad].filter(([, v]) => v > 0.5).sort((a, b) => b[1] - a[1]).map(([c]) => c);
};
const quick = (e: Exercise) => ['choice', 'tiles', 'gaps', 'typed', 'tap'].includes(e.kind);
/** Due items ask for recall, not recognition, as soon as the learner has met them a few times. */
function byConcept(s: State, ids: string[], n: number, seed: string): string[] {
  const out: string[] = [];
  for (let round = 0; out.length < n && round < 4; round++) for (const c of ids) {
    if (out.length >= n) break;
    const stage = s.concepts[c]?.s ?? 0, all = pool(s, { concept: c }).filter((e) => quick(e) && !out.includes(e.id));
    const fit = all.filter((e) => (stage >= 2 ? e.diff >= 3 : e.diff <= 3)); const e = take(s, fit.length ? fit : all, 1, seed + c + round)[0]; if (e) out.push(e);
  }
  return out;
}
const learnedWords = (s: State, seed: string) => { const known = shuffle(Object.keys(s.words).filter((w) => words.has(w)), seed), more = shuffle(seenUnits(s).flatMap((u) => u.words.map((w) => w.id)), seed); return [...new Set([...known, ...more])]; };
/** Mostly sentences from memory, some to repeat, and one longer task at the end. Topics that are due or weak come first. */
export function aloudMix(s: State, f: Partial<Filter> & { size: number }, now: number): string[] {
  const sd = seedOf(now), all = pool(s, { unit: f.unit, concept: f.concept }), old = recent(s), want = new Set([...dueConcepts(s, now), ...weakConcepts(s)]);
  const pickFrom = (ok: (e: Exercise) => boolean, id: (x: string) => string, n: number, by = sd) => { const l = all.filter(ok), first = l.filter((e) => want.has(e.concept) && !old.has(id(e.id))), rest = l.filter((e) => !old.has(id(e.id))); return take(s, first.length >= n ? first : rest.length >= n ? rest : l, n, by).map(id); };
  const long = pickFrom((e) => (e.kind === 'dialog') || (e.kind === 'speak' && !!e.open), (x) => x, f.size >= 5 ? 1 : 0), own = pickFrom((e) => e.kind === 'speak' && !e.open, (x) => x, Math.round(f.size * 0.2)), echo = pickFrom(canEcho, echoId, Math.round(f.size * 0.2), sd + 'e');
  const say = pickFrom(canSay, sayId, f.size - long.length - own.length - echo.length, sd + 's');
  return [...shuffle([...echo, ...own, ...say], sd), ...long];
}
const seedOf = (now: number) => String(Math.floor(now / 1000));

export const MODES: Mode[] = [
  { id: 'today', num: 164, name: 'Today’s mix', group: 'today', rule: 'Items that are due, then your weak spots, then older material.', pick: (s, f, now) => { const due = dueConcepts(s, now), weak = weakConcepts(s), sd = seedOf(now); const a = byConcept(s, [...new Set([...due, ...weak])], f.size, sd); return [...a, ...take(s, pool(s).filter((e) => quick(e) && !a.includes(e.id)), f.size - a.length, sd)]; } },
  { id: 'mistakes', num: 159, name: 'Second chances', group: 'today', rule: 'Questions you got wrong. Answer one correctly twice, without help, to clear it.', pick: (s, f) => [...s.mistakes].sort((a, b) => a.at - b.at).map((m) => m.ex).filter((x) => { const e = getExercise(x); return e && usable(s, e); }).slice(0, f.size) },
  { id: 'words', num: 160, name: 'Word recall', group: 'today', rule: 'Words that are due, asked in different ways.', pick: (s, f, now) => { const sd = seedOf(now), order = [...new Set([...dueWords(s, now), ...learnedWords(s, sd)])]; const out: string[] = []; for (const w of order) { if (out.length >= f.size) break; const c = s.words[w], all = exercisesOf(w.slice(0, w.indexOf(':'))).filter((e) => e.word === w && usable(s, e)); const hard = all.filter((e) => ['typed', 'flash', 'speak'].includes(e.kind)); const e = shuffle(c && c.s >= 1 && hard.length ? hard : all, sd + w)[0]; if (e) out.push(e.id); } return out; } },
  { id: 'refresh', num: 166, name: 'Daily refresh', group: 'today', rule: 'A short walk through units you finished earlier.', pick: (s, f, now) => { const u = seenUnits(s).map((x) => x.id), old = new Set(u.length > 2 ? u.slice(0, -1) : u); return take(s, pool(s).filter((e) => quick(e) && old.has(e.unitId) && e.diff >= 2), f.size, seedOf(now)); } },
  { id: 'listening', num: 162, name: 'Listening', group: 'skills', rule: 'Only listening exercises.', pick: (s, f, now) => take(s, pool(s, { ...f, mod: 'listening' }), f.size, seedOf(now)) },
  { id: 'focus', num: 163, name: 'Sharp ears', group: 'skills', rule: 'Similar sounds, dictation and missing words.', pick: (s, f, now) => take(s, pool(s, f).filter((e) => [23, 24, 26, 31, 33, 35, 36, 37, 38, 42, 44, 70, 115].includes(e.type)), f.size, seedOf(now)) },
  { id: 'speaking', num: 161, name: 'Speaking', group: 'skills', rule: 'Say sentences you have learned to write, repeat what you hear, and end with a talk or a conversation.', pick: (s, f, now) => aloudMix(s, f, now) },
  { id: 'reading', num: 164, name: 'Reading', group: 'skills', rule: 'Short texts and meaning.', pick: (s, f, now) => take(s, pool(s, { ...f, mod: 'reading' }), f.size, seedOf(now)) },
  { id: 'writing', num: 164, name: 'Writing', group: 'skills', rule: 'Type and write in Spanish.', pick: (s, f, now) => take(s, pool(s, { ...f, mod: 'writing' }), f.size, seedOf(now)) },
  { id: 'grammar', num: 152, name: 'Grammar workshop', group: 'skills', rule: 'Forms, endings and word order.', pick: (s, f, now) => take(s, pool(s, { ...f, mod: 'grammar' }), f.size, seedOf(now)) },
  { id: 'unit', num: 165, name: 'Unit review', group: 'skills', rule: 'Mixed questions from one unit. Pick the unit in the filter.', pick: (s, f, now) => { const u = f.unit ?? seenUnits(s).at(-1)!.id; const cs = getUnit(u)!.concepts, sd = seedOf(now), a = byConcept(s, cs, Math.min(f.size, cs.length * 2), sd).filter((x) => getExercise(x)!.unitId === u); return [...a, ...take(s, pool(s, { unit: u }).filter((e) => quick(e) && !a.includes(e.id)), f.size - a.length, sd)]; } },
  { id: 'sprint', num: 153, name: 'Pair sprint', group: 'challenge', seconds: 90, rule: 'Match as many pairs as you can in 90 seconds.', pick: (s, _f, now) => { const w = learnedWords(s, seedOf(now)); return [0, 6, 12, 18].map((i) => w.slice(i, i + 6)).filter((x) => x.length >= 4).map((x) => matchId(x, 0)); } },
  { id: 'sprintx', num: 154, name: 'Pair sprint: steep', group: 'challenge', seconds: 60, rule: 'Bigger sets, some by ear, 60 seconds.', pick: (s, _f, now) => { const w = learnedWords(s, 'x' + seedOf(now)); return [0, 10, 20].map((i) => w.slice(i, i + 10)).filter((x) => x.length >= 6).map((x, i) => matchId(x, 0, i % 2 === 1 && s.settings.listening)); } },
  { id: 'rapid', num: 155, name: 'Rapid review', group: 'challenge', seconds: 120, rule: 'Mixed questions for two minutes.', pick: (s, _f, now) => take(s, pool(s).filter(quick), 30, seedOf(now)) },
  { id: 'climb', num: 156, name: 'The climb', group: 'challenge', seconds: 180, rule: 'Three minutes. Every few questions get harder.', pick: (s, _f, now) => { const p = pool(s).filter(quick), sd = seedOf(now); return [1, 2, 3, 4, 5].flatMap((d) => take(s, p.filter((e) => e.diff === d), 6, sd + d)); } },
  { id: 'lightning', num: 157, name: 'Lightning round', group: 'challenge', seconds: 60, rule: 'One tap per question for one minute.', pick: (s, _f, now) => take(s, pool(s).filter((e) => e.kind === 'choice' && !e.stim?.passage && !e.stim?.dialogue), 30, seedOf(now)) },
  { id: 'summit', num: 158, name: 'Summit challenge', group: 'challenge', rule: 'Only the hardest items, with no hints.', pick: (s, f, now) => take(s, pool(s, { unit: f.unit }).filter((e) => e.diff >= 3 && ['typed', 'gaps', 'tiles', 'choice'].includes(e.kind)), Math.max(10, f.size), seedOf(now)) },
];
