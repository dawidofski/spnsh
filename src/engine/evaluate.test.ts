import { describe, expect, it } from 'vitest';
import f from '../content/pack-foundation';
import a from '../content/pack-a1';
import { ART } from '../media/art-names';
import { drawing, drawn } from '../media/art';
import { rankVoices } from '../media/speech';
import { evaluate, initial, ready, restore, solve } from './evaluate';
import { isGood } from './grade';
const all = [...f, ...a].flatMap((u) => u.exercises);
describe('every published exercise', () => {
  it('can be solved, starts unanswered and restores a draft', () => {
    const bad: string[] = [];
    for (const e of all) { const v = solve(e); if (!ready(e, v)) bad.push(e.id + ' not ready'); else if (e.kind !== 'teach' && !['correct', 'self-good'].includes(evaluate(e, v).verdict)) bad.push(`${e.id} ${JSON.stringify(evaluate(e, v))}`); if (e.kind !== 'teach' && ready(e, initial(e))) bad.push(e.id + ' starts answered'); expect(restore(e, JSON.stringify({ ex: e.id, v }))).toEqual(v); }
    expect(bad).toEqual([]);
  });
  it('ignores drafts from another exercise or in a broken format', () => { for (const e of all.slice(0, 200)) { expect(restore(e, '{"ex":"x","v":1}')).toEqual(initial(e)); expect(restore(e, 'nope')).toEqual(initial(e)); } });
  it('has a wrong answer for each closed question', () => { for (const e of all) if (e.kind === 'choice') e.options.forEach((o, i) => expect(isGood(evaluate(e, i).verdict)).toBe(!!o.ok)); else if (e.kind === 'typed') expect(evaluate(e, 'zzz qqq').verdict).toBe('wrong'); });
});
it('has a drawing for every picture name', () => { expect([...ART].filter((n) => !drawing(n))).toEqual([]); expect(drawn.filter((n) => !ART.has(n))).toEqual([]); });
it('prefers a voice from the chosen region and ignores other languages', () => {
  const v = [{ lang: 'es-ES', name: 'Mónica' }, { lang: 'en-US', name: 'Sam' }, { lang: 'es-MX', name: 'Paulina' }];
  expect(rankVoices(v, 'latam')[0].name).toBe('Paulina'); expect(rankVoices(v, 'spain')[0].name).toBe('Mónica'); expect(rankVoices(v, 'latam')).toHaveLength(2);
});
