import { beforeAll, expect, it } from 'vitest';
import { getExercise, register, units } from '../content';
import { blank, type State } from '../store/state';
import { extendPlacement, MOST, placementResult, startIndex, startPlacement } from './placement';
import { advance, record } from './session';

const ORDER = ['foundation', 'a1', 'a2', 'b1', 'b2', 'c1', 'c2'], T = 1_800_000_000_000;
beforeAll(async () => { const all = import.meta.glob<{ default: Parameters<typeof register>[0][number] }>('../content/pack-*.ts'); register(await Promise.all(ORDER.filter((k) => all[`../content/pack-${k}.ts`]).map(async (k) => (await all[`../content/pack-${k}.ts`]()).default))); });

/** Someone who knows the first `knows` units and nothing after them. */
function run(experience: string, knows: number) {
  let s: State = { ...blank(T), profile: { ...blank().profile, experience } }, n = 0, top = 0; s = startPlacement(s, T);
  while (s.session!.i < s.session!.queue.length && n++ < 60) { const e = getExercise(s.session!.queue[s.session!.i].ex)!, at = units.findIndex((u) => u.id === e.unitId); if (n <= 6) top = Math.max(top, at); s = advance(extendPlacement(record(s, e, { verdict: at < knows ? 'correct' : 'wrong' }, false, T, 5))); }
  return { start: placementResult(s).start, n, top };
}
it('places every level close to the right unit, never too high, in about 20 questions', () => {
  for (const exp of ['some', 'basic', 'good', 'solid', 'strong']) for (const k of [0, 5, 12, 30, 50, 64, 80, 100, 120, 135, 150, 165, units.length].filter((x) => x <= units.length)) {
    const { start, n } = run(exp, k); expect(start, `${exp} ${k}`).toBeLessThanOrEqual(k); expect(k - start, `${exp} ${k} is ${start}`).toBeLessThanOrEqual(6); expect(n, `${exp} ${k}`).toBeLessThanOrEqual(MOST + 2);
  }
});
it('does not send a near beginner to advanced units in the first questions', () => { for (const exp of ['some', 'basic', 'good']) expect(run(exp, 11).top, exp).toBeLessThan(startIndex('solid')); });
it('starts experienced learners higher', () => { expect(units[startIndex('solid')].section).toBe('b1'); expect(units[startIndex('strong')].section).toBe('c1'); });
