import { beforeAll, expect, it } from 'vitest';
import f from '../content/pack-foundation';
import a from '../content/pack-a1';
import { concepts, getExercise, nodes, register, words } from '../content';
import { blank, dayKey, emptyDay, parseState, type State } from '../store/state';
import { newAwards } from './awards';
import { evaluate } from './evaluate';
import { PILE, planFor } from './daily';
import { MODES } from './practice';
import { advance, finish, record, startNode, startPractice } from './session';
beforeAll(() => register([f, a]));
const T = new Date(2026, 5, 10, 9).getTime(), DAY = 86_400_000;
const play = (s: State, now: number, skip = false) => { let g = 0; while (s.session && s.session.i < s.session.queue.length && g++ < 200) s = advance(record(s, getExercise(s.session.queue[s.session.i].ex)!, { verdict: skip ? 'skipped' : 'correct' }, false, now, 5)); return finish(s, now, newAwards)!.state; };
const step = (s: State, id: string) => planFor(s, T + DAY).steps.find((x) => x.id === id);
const lesson = (s: State, now: number) => play(startNode(s, nodes.find((n) => !s.nodes[n.id])!.id, now), now);
const review = (s: State, id: string, now: number, skip = false) => { const m = MODES.find((x) => x.id === id)!; return play(startPractice(s, id, m.name, m.pick(s, { size: 10 }, now), now), now, skip); };

it('gives a new learner one lesson and then calls it a day, whatever that lesson makes due', () => {
  let s = blank(T); expect(planFor(s, T).steps.map((x) => x.id)).toEqual(['trail']); s = lesson(s, T);
  const later = planFor(s, T + 3_600_000); expect(later.next).toBeUndefined(); expect(later.total).toBe(1);
});
it('reviews yesterday first, then something new, then words, and each step counts once', () => {
  let s = lesson(lesson(blank(T), T), T); const d = T + DAY; expect(planFor(s, d).steps.map((x) => x.id)).toEqual(['today', 'trail', 'speaking', 'words']); expect(planFor(s, d).next!.id).toBe('today');
  s = review(s, 'today', d); expect(step(s, 'today')!.state).toBe('done'); expect(planFor(s, d).next!.id).toBe('trail');
  s = lesson(s, d); expect(planFor(s, d).next!.id).toBe('speaking'); s = review(s, 'speaking', d); if (step(s, 'words')?.state === 'open') { expect(planFor(s, d).next!.id).toBe('words'); s = review(s, 'words', d); }
  expect(planFor(s, d).next).toBeUndefined(); expect(planFor(s, d + DAY).next).toBeDefined();
  expect(planFor(parseState(JSON.parse(JSON.stringify(s))), d).next).toBeUndefined(); // survives a save and a backup
});
it('asks for sentences aloud from what was learned, ending with a longer task', () => {
  let s = blank(T); for (let i = 0; i < 40; i++) s = lesson(s, T + i * 60_000); const m = MODES.find((x) => x.id === 'speaking')!, ids = m.pick(s, { size: 10 }, T + DAY), l = ids.map((x) => getExercise(x)!), seen = new Set(Object.keys(s.nodes).map((n) => n.split('.')[0]));
  expect(ids).toHaveLength(10); expect(new Set(ids).size).toBe(10); expect(l.every((e) => e.kind === 'speak' || e.kind === 'dialog')).toBe(true); expect(l.every((e) => seen.has(e.unitId))).toBe(true); expect(ids.filter((x) => x.startsWith('gen|say|')).length).toBeGreaterThanOrEqual(4); expect(l.at(-1)!.kind === 'dialog' || (l.at(-1) as { open?: boolean }).open).toBe(true);
  const say = l.find((e) => e.id.startsWith('gen|say|'))!; expect(evaluate(say, { heard: [(say as { sample: string }).sample] }).verdict).toBe('correct'); expect(step({ ...s, settings: { ...s.settings, speaking: false } }, 'speaking')).toBeUndefined();
});
it('does not count clicking through without answering', () => { const s = review(lesson(blank(T), T), 'today', T + DAY, true); expect(s.today.done).toEqual([]); });
it('picks up a half-finished lesson before anything else', () => {
  let s = lesson(blank(T), T); s = startNode(s, nodes[1].id, T); s = advance(record(s, getExercise(s.session!.queue[0].ex)!, { verdict: 'correct' }, false, T, 5));
  expect(planFor(s, T + DAY).next!.id).toBe('trail'); expect(planFor(s, T + DAY).next!.title).toContain('Finish');
});
it('slows new lessons down while a big pile is waiting, but never pauses two days in a row', () => {
  const c = { s: 1, due: T, last: T, n: 1, ok: 1, ind: 0, lap: 0, mods: {} }, day = { ...emptyDay(), nodes: 2 }, s: State = { ...blank(T), days: { [dayKey(T)]: day }, concepts: Object.fromEntries([...concepts.keys()].slice(0, PILE.concepts + 5).map((k) => [k, c])), words: Object.fromEntries([...words.keys()].slice(0, 10).map((k) => [k, c])) };
  expect(step(s, 'trail')!.state).toBe('rest'); expect(planFor(s, T + DAY).total).toBe(2);
  expect(planFor(s, T + 2 * DAY).steps.find((x) => x.id === 'trail')!.state).toBe('open'); expect(planFor(s, T + 2 * DAY).total).toBe(3);
  const many = { ...s, words: Object.fromEntries([...words.keys()].slice(0, 90).map((k) => [k, c])) }; expect(step(many, 'words')!.size).toBe(40);
  expect(planFor({ ...s, concepts: Object.fromEntries(Object.entries(s.concepts).slice(0, 5)) }, T + DAY).total).toBe(3);
});
it('asks for more new activities when the daily goal is longer', () => { const s = lesson(blank(T), T), big = { ...s, profile: { ...s.profile, minutes: 25 } }; expect(planFor(big, T).next!.id).toBe('trail'); expect(planFor(lesson(big, T), T).next).toBeUndefined(); });
it('reads progress saved before the daily plan existed', () => { const old = JSON.parse(JSON.stringify(blank(T))); delete old.today; expect(parseState(old).today).toEqual({ day: '', done: [] }); expect(planFor(parseState(old), T).next!.id).toBe('trail'); expect(dayKey(T)).toBe('2026-06-10'); });
