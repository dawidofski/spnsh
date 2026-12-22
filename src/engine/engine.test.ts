import { describe, expect, it } from 'vitest';
import type { Gaps } from '../types';
import { gradeGaps, gradeText, gradeTiles, meetsNeed, setLexicon } from './grade';
import { mastery, review, STEPS } from './srs';
import { shuffle } from './rand';

const es = (i: string, a: string | string[], strict = false) => gradeText(i, [a].flat(), { lang: 'es', strict }).verdict;
describe('Spanish grading', () => {
  it('ignores case, outer punctuation and spacing', () => expect(es('  me llamo   ana', 'Me llamo Ana.')).toBe('correct'));
  it('accepts an omitted or added subject pronoun when the verb shows it', () => {
    expect(es('Quiero un café', 'Yo quiero un café.')).toBe('correct');
    expect(es('Tú tienes un perro', 'Tienes un perro.')).toBe('correct');
  });
  it('accepts listed regional variants', () => expect(es('Quiero un zumo.', ['Quiero un jugo.', 'Quiero un zumo.'])).toBe('correct'));
  it('flags meaningful accents, and rejects them when they are the target', () => {
    const r = gradeText('Si, gracias', ['Sí, gracias.'], { lang: 'es' });
    expect(r.verdict).toBe('minor'); expect(r.note).toContain('if');
    expect(es('tu', 'tú', true)).toBe('wrong'); expect(es('esta', 'está', true)).toBe('wrong');
  });
  it('never treats ñ as n', () => expect(es('Tengo veinte anos', 'Tengo veinte años.')).not.toMatch(/correct|minor/));
  it('treats a tense-changing accent as an error', () => expect(es('Ella hablo', 'Ella habló')).toBe('wrong'));
  it('separates a typo from a wrong ending', () => {
    expect(es('Quiero un choclate', 'Quiero un chocolate.')).toBe('minor');
    expect(gradeText('Ella es alto', ['Ella es alta.'], { lang: 'es' })).toMatchObject({ verdict: 'partial', tag: 'gender' });
    expect(es('Yo hablas', 'Yo hablo')).toBe('wrong');
  });
  it('names ser/estar and article mistakes', () => {
    expect(gradeText('Madrid es en España', ['Madrid está en España.'], { lang: 'es' }).tag).toBe('ser-estar');
    expect(gradeText('Quiero un agua fría y el casa', ['Quiero un agua fría y la casa'], { lang: 'es' }).tag).toBe('gender');
  });
  it('recognises right words in the wrong order', () => expect(gradeText('gracias no', ['No, gracias.'], { lang: 'es' }).tag).toBe('word-order'));
  it('does not accept empty answers', () => expect(es('   ', 'hola')).toBe('wrong'));
});
describe('English grading', () => {
  it('expands contractions', () => {
    expect(gradeText("I'm Ana", ['I am Ana.'], { lang: 'en' }).verdict).toBe('correct');
    expect(gradeText('He does not eat', ["He doesn't eat."], { lang: 'en' }).verdict).toBe('correct');
  });
  it('rejects a different meaning', () => expect(gradeText('I am tired', ['I am Ana.'], { lang: 'en' }).verdict).not.toMatch(/correct|minor/));
});
describe('words that name the same thing', () => {
  const v = (i: string, a: string, o: object = {}) => gradeText(i, [a], { lang: 'es', ...o }).verdict, e = (i: string, a: string) => gradeText(i, [a], { lang: 'en' }).verdict;
  it('accepts British, American and everyday English', () => {
    expect(e('Have you got any pictures of the kids?', 'Do you have any photos of the children?')).toBe('correct');
    expect(e("Someone's at the store", 'Somebody is at the shop')).toBe('correct'); expect(e('It is a quarter after seven', 'It is quarter past seven')).toBe('correct');
  });
  it('accepts regional Spanish', () => { expect(v('Mi mamá tiene un coche', 'Mi madre tiene un carro')).toBe('correct'); expect(v('Te envío la foto', 'Te mando la foto')).toBe('correct'); });
  it('accepts digits for numbers above one', () => { expect(e('We leave at 6', 'We leave at six')).toBe('correct'); expect(v('Hay 12 sillas', 'Hay doce sillas')).toBe('correct'); expect(v('Hay 11 sillas', 'Hay doce sillas')).not.toMatch(/correct|minor/); });
  it('still marks what lessons teach apart', () => { expect(e('I must go', 'I need to go')).not.toMatch(/correct|minor/); expect(e('I have to go', 'I got to go')).not.toBe('correct'); expect(v('Quiero una rosa', 'Quiero una mesa')).not.toMatch(/correct|minor/); });
  it('does not excuse a slip that spells another word', () => {
    setLexicon(() => ({ es: new Set(['madre', 'padre']), en: new Set(['house', 'horse']) }));
    expect(v('Mi padre tiene un carro', 'Mi madre tiene un carro')).toBe('partial'); expect(v('Mi mafre tiene un carro', 'Mi madre tiene un carro')).toBe('minor');
    expect(e('He is tired', 'She is tired')).not.toMatch(/correct|minor/); expect(e('The horse is big', 'The house is big')).not.toMatch(/correct|minor/); expect(e('The houze is big', 'The house is big')).toBe('minor');
  });
  it('wants the exact word in dictation and in strict items', () => { expect(v('Mi mamá', 'Mi madre', { stim: { audio: 'Mi madre' } })).not.toMatch(/correct|minor/); expect(v('coche', 'carro', { strict: true })).toBe('wrong'); });
  it('keeps the advice about accents', () => expect(gradeText('mama', ['mamá'], { lang: 'es' })).toMatchObject({ verdict: 'minor', tag: 'accent' }));
});
describe('other graders', () => {
  it('tiles reject a near miss', () => expect(gradeTiles(['Si', 'gracias'], ['Sí, gracias.'], 'es').verdict).toBe('wrong'));
  it('gaps are graded by position', () => {
    const ex = { kind: 'gaps', mode: 'type', parts: ['', { answers: ['El'] }, ' libro y ', { answers: ['la'] }, ' mesa.'] } as unknown as Gaps;
    expect(gradeGaps(ex, ['el', 'la']).verdict).toBe('correct');
    expect(gradeGaps(ex, ['la', 'el']).verdict).toBe('wrong');
    expect(gradeGaps(ex, ['el', 'el'])).toMatchObject({ verdict: 'partial', expected: 'El libro y la mesa.' });
  });
  it('goal turns accept any wording that covers the needs', () => {
    expect(meetsNeed('Buenas, quisiera un té, por favor', [['quiero', 'quisiera'], ['té', 'café']]).ok).toBe(true);
    expect(meetsNeed('un té', [['quiero', 'quisiera'], ['té']]).missing).toHaveLength(1);
  });
});
describe('review schedule', () => {
  const t0 = 1_800_000_000_000, DAY = 86_400_000;
  it('grows only with on-time independent recall', () => {
    let c = review(undefined, 'correct', false, 'writing', t0);
    expect(c.due - t0).toBe(STEPS[0]);
    c = review(c, 'correct', false, 'writing', t0 + 1000); expect(c.s).toBe(0); // cramming gives nothing
    let t = c.due; for (const step of [1, 2, 3, 4]) { c = review(c, 'correct', false, step % 2 ? 'writing' : 'listening', t); expect(c.s).toBe(step); expect(c.due).toBe(t + STEPS[step]); t = c.due; }
    expect(mastery(c, c.last)).toBe('Retained'); expect(mastery(c, c.due)).toBe('Needs review');
  });
  it('brings mistakes back soon and never schedules help as mastery', () => {
    const c = { s: 4, due: t0, last: t0 - DAY, n: 9, ok: 9, ind: 3, lap: 0, mods: {} };
    expect(review(c, 'wrong', false, 'vocab', t0)).toMatchObject({ s: 2, lap: 1, due: t0 + STEPS[0] });
    const h = review(c, 'correct', true, 'vocab', t0); expect(h.s).toBe(4); expect(h.due).toBeGreaterThan(t0); expect(h.due - t0).toBeLessThanOrEqual(DAY);
  });
  it('survives a clock moved backwards', () => { const c = review(undefined, 'correct', false, 'vocab', t0); expect(review(c, 'correct', false, 'vocab', t0 - 9 * DAY).last).toBe(t0); });
  it('shuffle is stable per seed', () => expect(shuffle([1, 2, 3, 4, 5], 'a')).toEqual(shuffle([1, 2, 3, 4, 5], 'a')));
});
