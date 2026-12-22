import { describe, expect, it } from 'vitest';
import { make, test, voices, type Exam } from '../content/exams/dsl';
import { blank, parseState } from '../store/state';
import { answer, change, handIn, paperId, scoreOf, rightOf, spend, startPaper, verdictOf } from './exam';

const rows = 'q1 | yes | no | maybe | why\nq2 | yes | no | maybe | why\nq3 | yes | no | maybe | why\nq4 | yes | no | maybe | why', t0 = 1_800_000_000_000;
const e: Exam = { level: 'b1', reading: { minutes: 10, tasks: [test('r1', { title: 'T', intro: 'I', text: 'x', items: rows })] }, listening: { minutes: 10, tasks: [test('l1', { title: 'T', intro: 'I', audio: 'Ana > Hola.\nAdiós.', items: rows })] },
  writing: { minutes: 10, tasks: [make('w1', { title: 'T', prompt: 'P', words: [9, 12], points: 'a\nb\nc\nd', sample: 's' })] }, speaking: { minutes: 5, prepare: 5, tasks: [make('s1', { title: 'T', prompt: 'P', minutes: 2, points: 'a\nb\nc\nd', sample: 's' })] } };
describe('exam format', () => {
  it('mixes the options but keeps track of the right one', () => { const i = e.reading.tasks[0].items; expect(i.every((x) => x.options[x.right] === 'yes' && x.options.length === 3)).toBe(true); expect(new Set(i.map((x) => x.right)).size).toBeGreaterThan(1); });
  it('reads speakers and letters, and refuses broken rows', () => {
    expect(voices('Ana > Hola.\nAdiós.')).toEqual([{ who: 'Ana', text: 'Hola.' }, { text: 'Adiós.' }]); const l = (items: string) => () => test('k', { title: '', intro: '', list: 'one\ntwo\nthree', items });
    expect(l('q | C | why')().items[0].right).toBe(2); expect(l('q | D | why')).toThrow(); expect(l('q | why')).toThrow(); expect(() => test('k', { title: '', intro: '', items: 'q | a | a | b | why' })).toThrow(/same/);
  });
});
describe('exam papers', () => {
  const run = (p: 'reading' | 'writing' | 'speaking' | 'listening') => startPaper(blank(), paperId('b1', p), 10, t0);
  it('scores reading out of 25 and keeps the best result', () => {
    let s = run('reading'); e.reading.tasks[0].items.slice(0, 3).forEach((i) => { s = answer(s, 'b1.reading', i.id, String(i.right)); }); s = handIn(s, e, 'reading', t0);
    expect(s.exams['b1.reading']).toMatchObject({ phase: 'done', score: 18.8, best: 18.8, plays: 1 }); expect(answer(s, 'b1.reading', 'r1.1', '0')).toBe(s);
    s = handIn(startPaper(s, 'b1.reading', 10, t0), e, 'reading', t0); expect(s.exams['b1.reading']).toMatchObject({ score: 0, best: 18.8, plays: 2 });
  });
  it('asks for a self-check before writing gets a score, and gives nothing for an empty text', () => {
    let s = answer(run('writing'), 'b1.writing', 'w1', 'uno dos tres cuatro cinco seis siete ocho nueve'); s = handIn(s, e, 'writing', t0); expect(s.exams['b1.writing']).toMatchObject({ phase: 'check', score: null });
    s = answer(s, 'b1.writing', 'w1:t', '0,1,2,3,9'); expect(scoreOf(e, 'writing', s.exams['b1.writing'])).toBe(25); expect(scoreOf(e, 'writing', { ...s.exams['b1.writing'], ans: { w1: 'uno dos', 'w1:t': '0,1,2,3' } })).toBe(12.5); expect(scoreOf(e, 'writing', { ...s.exams['b1.writing'], ans: { 'w1:t': '0,1,2,3' } })).toBe(0);
    s = handIn(s, e, 'writing', t0); expect(s.exams['b1.writing']).toMatchObject({ phase: 'done', score: 25 });
  });
  it('stops the clock at zero, counts study time, and pauses it during the check', () => {
    let s = run('listening'); for (let i = 0; i < 11; i++) s = spend(s, 'b1.listening', 60, t0, true); expect(s.exams['b1.listening'].left).toBe(0); expect(Object.values(s.days)[0]).toMatchObject({ sec: 660, listen: 660 });
    let w = handIn(run('writing'), e, 'writing', t0); w = spend(w, 'b1.writing', 30, t0, false); expect(w.exams['b1.writing'].left).toBe(600);
  });
  it('needs 30 of 50 in both groups, and every paper on its own at C2', () => {
    const set = (l: 'b1' | 'c2', x: number[]) => { let s = blank(); (['reading', 'listening', 'writing', 'speaking'] as const).forEach((p, i) => { if (x[i] >= 0) { s = startPaper(s, paperId(l, p), 1, t0); s = { ...s, exams: { ...s.exams, [paperId(l, p)]: { ...s.exams[paperId(l, p)], phase: 'done', score: x[i] } } }; } }); return verdictOf(s, l).passed; };
    expect(set('b1', [25, 15, 5, 15])).toBe(true); expect(set('b1', [25, 14, 25, 15])).toBe(false); expect(set('b1', [25, 15, 5, -1])).toBeNull(); expect(set('c2', [25, 14, 25, 25])).toBe(false); expect(set('c2', [15, 15, 15, 15])).toBe(true);
  });
  it('survives a save and a broken save', () => {
    const s = change(answer(run('reading'), 'b1.reading', 'r1.1', '2'), 'b1.reading', () => ({ task: 0 })), back = parseState(JSON.parse(JSON.stringify(s)))!; expect(back.exams).toEqual(s.exams);
    const old = { ...s, exams: undefined }; expect(parseState(JSON.parse(JSON.stringify(old)))!.exams).toEqual({}); expect(parseState({ ...JSON.parse(JSON.stringify(s)), exams: { 'b1.reading': { phase: 'odd', left: 'x', ans: { a: 5, b: 'ok' } }, x: 3 } })!.exams).toMatchObject({ 'b1.reading': { phase: 'run', left: 0, ans: { b: 'ok' } } });
  });
});
it('counts chosen notes in any order, but the same note only once', async () => {
  const { test } = await import('../content/exams/dsl'), t = test('x1', { title: 'T', intro: 'I', anyOrder: true, list: 'a\nb\nc\nd', items: 'Nota 1 | A | w\nNota 2 | C | w' }), r = (a: string, b: string) => ({ ans: { 'x1.1': a, 'x1.2': b } }) as never;
  expect([r('0', '2'), r('2', '0'), r('2', '2'), r('1', '0'), r('', '')].map((x) => rightOf([t], x))).toEqual([2, 2, 1, 1, 0]);
});
