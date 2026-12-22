/** Placement: a short search over units. Each unit is tested with one understanding item and two production items. */
import { exercisesOf, getExercise, units } from '../content';
import type { State } from '../store/state';
import type { Exercise } from '../types';
import { isGood } from './grade';
import { shuffle } from './rand';
import { usable } from './session';

export const PER_UNIT = 3;
/** After this many questions the search stops and picks the highest unit that is certain, which is on the easy side. */
export const MOST = 18;
const produces = (e: Exercise) => e.kind === 'typed' || e.kind === 'tiles' || (e.kind === 'gaps' && e.mode === 'type');
export function itemsFor(s: State, unitId: string, seed: string): string[] {
  const pool = exercisesOf(unitId).filter((e) => usable(s, e) && e.diff >= 2);
  const make = shuffle(pool.filter((e) => produces(e) && e.kind === 'typed' && e.lang === 'es'), seed), read = shuffle(pool.filter((e) => e.kind === 'choice' || (e.kind === 'typed' && e.lang === 'en')), seed);
  const out: Exercise[] = [], used = new Set<string>(); const root = (e: Exercise) => e.id.split('.').slice(0, 2).join('.');
  const push = (from: Exercise[]) => { const e = from.find((x) => !used.has(root(x))); if (e) { used.add(root(e)); out.push(e); } };
  push(read); push(make); push(make); while (out.length < PER_UNIT && pool.length > out.length) out.push(pool.find((e) => !out.includes(e))!);
  return out.map((e) => e.id);
}
const opening = (section: string) => { const i = units.findIndex((u) => u.section === section); return i < 0 ? units.length : i; };
export const startIndex = (experience: string) => Math.min(units.length - 1, { new: 0, some: 3, basic: 6, good: 10, solid: opening('b1'), strong: opening('c1') }[experience] ?? 0);
export interface Place { /** index of the unit to ask about next, unless the search is over */ next?: number; /** the current unit still needs an answer */ open?: boolean; start: number; weak: string[] }
/** Replays the answers so far. Passing a unit needs two of three right, at least one of them produced. A unit is settled as soon as the third answer cannot change it. */
export function place(results: { ex: string; good: boolean }[], first: number): Place {
  let lo = 0, hi = units.length, at = first, i = 0, step = 3, up = false, down = false; const weak: string[] = [];
  for (;;) {
    if (lo >= hi || i >= MOST) return { start: lo, weak };
    let ok = 0, wrong = 0, made = false, asked = 0;
    while (asked < PER_UNIT && !(ok >= 2 && made) && wrong < 2) {
      const r = results[i + asked]; if (!r) return { next: at, open: asked > 0, start: lo, weak };
      asked++; const e = getExercise(r.ex);
      if (r.good) { ok++; made ||= !!e && produces(e); } else { wrong++; if (e?.concept && !weak.includes(e.concept)) weak.push(e.concept); }
    }
    i += asked; if (ok >= 2 && made) { lo = at + 1; up = true; } else { hi = at; down = true; }
    // Steps grow from the starting point until the answers change, so nobody jumps from a first lesson to an advanced one. Then the gap is halved.
    if (up && down) at = Math.floor((lo + hi) / 2); else { at = up ? Math.min(at + step, hi - 1) : Math.max(at - step, 0); step *= 2; }
  }
}
export function startPlacement(s: State, now: number): State {
  const first = startIndex(s.profile.experience), seed = `placement@${now}`;
  return { ...s, session: { id: seed, mode: 'placement', title: 'Find your starting point', unitId: units[first].id, queue: itemsFor(s, units[first].id, seed).map((ex) => ({ ex })), i: 0, results: [], startedAt: now, seed } };
}
const read = (s: State) => { const q = s.session!; return place(q.results.map((r) => ({ ex: r.ex, good: isGood(r.v) && !r.help })), units.findIndex((u) => u.id === q.unitId)); };
/** Once a unit is settled, drops its unanswered question and adds the next unit's questions. */
export function extendPlacement(s: State): State {
  const q = s.session; if (!q || q.mode !== 'placement' || !q.results.length) return s;
  const p = read(s); if (p.open) return s;
  const more = p.next === undefined ? [] : itemsFor(s, units[p.next].id, q.seed).map((ex) => ({ ex }));
  return { ...s, session: { ...q, queue: [...q.queue.slice(0, q.results.length), ...more] } };
}
export const placementResult = (s: State): Place => read(s);
/** Units before the start are marked as skipped, never as completed or mastered. */
export const applyPlacement = (s: State, start: number): State => ({ ...s, onboarded: true, session: null, skipped: units.slice(0, start).map((u) => u.id) });
