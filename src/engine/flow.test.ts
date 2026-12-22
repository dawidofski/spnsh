import { beforeAll, describe, expect, it } from 'vitest';
import f from '../content/pack-foundation';
import a from '../content/pack-a1';
import { getExercise, getNode, matchId, nodes, register, units } from '../content';
import { PLAN } from '../content/manifest';
import { blank, parseState, type State } from '../store/state';
import type { Verdict } from '../types';
import { newAwards } from './awards';
import { currentNode, nodeState } from './path';
import { applyPlacement, extendPlacement, place, placementResult, startPlacement } from './placement';
import { dueConcepts, MODES } from './practice';
import { advance, finish, record, startNode, startPractice, startSkip } from './session';
beforeAll(() => register([f, a]));
const T = 1_800_000_000_000, DAY = 86_400_000;
function play(s: State, answer: (i: number) => Verdict = () => 'correct', now = T, help = false) {
  let guard = 0; while (s.session && s.session.i < s.session.queue.length && guard++ < 200) { const e = getExercise(s.session.queue[s.session.i].ex)!; s = advance(record(s, e, { verdict: answer(s.session.i) }, help, now, 5)); }
  return finish(s, now, newAwards)!;
}
describe('path', () => {
  it('unlocks in order, saves mid-lesson and resumes on the same question', () => {
    let s = blank(T); expect(currentNode(s)!.id).toBe('f1.learn'); expect(nodeState(s, getNode('f1.think')!)).toBe('locked');
    s = startNode(s, 'f1.learn', T); const e = getExercise(s.session!.queue[0].ex)!; s = advance(record(s, e, { verdict: 'skipped' }, false, T, 1));
    const back = parseState(JSON.parse(JSON.stringify(s))); expect(back.session!.i).toBe(1); expect(nodeState(back, getNode('f1.learn')!)).toBe('progress');
    const r = play(back); expect(r.summary).toMatchObject({ passed: true, first: true, awards: ['first'] }); expect(currentNode(r.state)!.id).toBe('f1.think');
  });
  it('counts a repeated submit once', () => {
    let s = startPractice(blank(T), 'x', 'x', ['f1.ana.typeEs', 'f1.bye.typeEs'], T); const e = getExercise('f1.ana.typeEs')!; s = record(s, e, { verdict: 'correct' }, false, T, 5); const again = record(s, e, { verdict: 'correct' }, false, T, 5);
    expect(again).toBe(s); expect(s.totals.attempts).toBe(1);
  });
  it('asks a different question after a mistake and files it for later', () => {
    let s = startPractice(blank(T), 'x', 'x', ['f1.ask.typeEs'], T); s = record(s, getExercise('f1.ask.typeEs')!, { verdict: 'wrong', tag: 'verb-person' }, false, T, 5);
    const q = s.session!.queue; expect(q).toHaveLength(2); expect(q[1].ex).not.toBe(q[0].ex); expect(getExercise(q[1].ex)!.concept).toBe('name'); expect(s.mistakes[0]).toMatchObject({ ex: 'f1.ask.typeEs', tag: 'verb-person' });
    expect(dueConcepts(s, T + 11 * 60_000)).toContain('name');
  });
  it('fails a checkpoint below 80% and lets the learner retry', () => {
    const s = { ...blank(T), nodes: Object.fromEntries(units[0].nodes.slice(0, -1).map((n) => [n.id, { done: 1, best: 1, at: T, plays: 1 }])) };
    const bad = play(startNode(s, 'f1.check', T), (i) => (i % 2 ? 'wrong' : 'correct')); expect(bad.summary.passed).toBe(false); expect(currentNode(bad.state)!.id).toBe('f1.check'); expect(bad.summary.weak.length).toBeGreaterThan(0);
    expect(play(startNode(bad.state, 'f1.check', T), undefined, T, true).summary.passed).toBe(false); // help is not independent evidence
    expect(currentNode(play(startNode(bad.state, 'f1.check', T)).state)!.id).toBe('f2.learn');
  });
  it('skip-ahead clears earlier units without marking their lessons as done', () => {
    const r = play(startSkip(blank(T), 'f4', T)); expect(r.summary.passed).toBe(true); expect(currentNode(r.state)!.unitId).toBe('f5'); expect(nodeState(r.state, getNode('f2.learn')!)).toBe('skipped'); expect(r.state.nodes['f2.learn']).toBeUndefined();
    const no = play(startSkip(blank(T), 'f4', T), () => 'wrong'); expect(currentNode(no.state)!.id).toBe('f1.learn'); expect(play(startSkip(blank(T), 'f4', T), () => 'skipped').summary.passed).toBe(false);
  });
  it('can be completed from the first activity to the last', () => { let s = blank(T); for (let i = 0; i < nodes.length; i++) { const n = currentNode(s)!; expect(n.id).toBe(nodes[i].id); s = play(startNode(s, n.id, T + i * DAY), undefined, T + i * DAY).state; } expect(currentNode(s)).toBeUndefined(); expect(JSON.stringify(s).length).toBeLessThan(300_000); expect(s.achievements.section).toBeTruthy(); });
  it('replaying gives less XP and does not move the path', () => { const one = play(startNode(blank(T), 'f1.learn', T)).state, x = Object.values(one.days)[0].xp; const two = play(startNode(one, 'f1.learn', T)).state; expect(Object.values(two.days)[0].xp - x).toBeLessThan(x / 2); expect(currentNode(two)!.id).toBe('f1.think'); });
});
describe('practice', () => {
  it('every mode builds a playable set from what the learner has seen', () => {
    let s = blank(T); for (const n of nodes.slice(0, 13)) s = play(startNode(s, n.id, T), (i) => (i % 5 === 3 ? 'wrong' : 'correct')).state;
    const seen = new Set(units.slice(0, 3).map((u) => u.id));
    for (const m of MODES) { const ids = m.pick(s, { size: 10 }, T + DAY); expect(ids.length, m.id).toBeGreaterThan(m.id.startsWith('sprint') ? 0 : 3); expect(new Set(ids).size, m.id).toBe(ids.length); for (const id of ids) { const e = getExercise(id); expect(e, `${m.id} ${id}`).toBeTruthy(); expect(seen.has(e!.unitId), `${m.id} ${id}`).toBe(true); } }
    for (const m of MODES.filter((x) => x.id !== 'mistakes')) expect(m.pick(blank(T), { size: 8 }, T).length, m.id).toBeGreaterThan(0);
  });
  it('respects switched-off listening and speaking', () => { const s = { ...blank(T), settings: { ...blank().settings, listening: false, speaking: false } }; const q = startNode(s, 'f1.ears', T).session!.queue.map((x) => getExercise(x.ex)!); expect(q.length).toBeGreaterThan(0); expect(q.every((e) => e.kind !== 'speak' && !(e.stim?.audio && !e.stim.text))).toBe(true); });
  it('rebuilds generated matching sets from their id', () => expect(getExercise(matchId(['f1:hola', 'f1:gracias', 'f1:adiós', 'f1:por favor'], 0))).toMatchObject({ kind: 'match', pairs: { length: 4 } }));
});
describe('placement', () => {
  const run = (exp: string, knows: number) => { let s: State = { ...blank(T), profile: { ...blank().profile, experience: exp } }; s = startPlacement(s, T); let n = 0;
    while (s.session!.i < s.session!.queue.length && n++ < 60) { const e = getExercise(s.session!.queue[s.session!.i].ex)!; const ok = units.findIndex((u) => u.id === e.unitId) < knows; s = advance(extendPlacement(record(s, e, { verdict: ok ? 'correct' : 'wrong' }, false, T, 5))); } return { s, n }; };
  it('finds the right unit in at most 18 questions', () => { for (const exp of ['new', 'some', 'basic', 'good']) for (const k of [0, 1, 4, 7, 13, units.length]) { const { s, n } = run(exp, k); expect(placementResult(s).start, `${exp} ${k}`).toBe(k); expect(n).toBeLessThanOrEqual(18); expect(s.mistakes).toEqual([]); } });
  it('skips earlier units without inventing mastery', () => { const { s } = run('some', 4); const t = applyPlacement(s, placementResult(s).start); expect(currentNode(t)!.unitId).toBe('f5'); expect(Object.keys(t.nodes)).toEqual([]); expect(t.session).toBeNull(); });
  it('needs production, not only recognition', () => { const { s } = run('new', 13); const r = s.session!.results.slice(0, 3).map((x) => ({ ex: x.ex, good: getExercise(x.ex)!.kind === 'choice' })); expect(place(r, 0).start).toBe(0); });
});
it('the manifest lists every published unit in the same order and has unique ids', () => { const ids = PLAN.map((p) => p.id); expect(new Set(ids).size).toBe(ids.length); expect(ids.filter((i) => units.some((u) => u.id === i))).toEqual(units.map((u) => u.id)); for (const u of units) expect(PLAN.find((p) => p.id === u.id)!.title).toBe(u.title); });
