/** Sessions: build a queue, record each answer once, finish and reward. All functions return a new state. */
import { exercisesOf, getExercise, getNode, getUnit, sibling } from '../content';
import { dayKey, emptyDay, MAX_ATTEMPTS, MAX_MISTAKES, type Session, type State } from '../store/state';
import type { Exercise, MediaRef, Result } from '../types';
import { tick } from './daily';
import { isGood } from './grade';
import { shuffle } from './rand';
import { review } from './srs';
import { isDone, skipTo } from './path';

export const PASS = 0.8;
const audioOnly = (e: Exercise) => (!!e.stim?.audio && !e.stim.text) || !!e.stim?.hidden || (e.kind === 'match' && e.pairs.some((p) => p.a.audio)) || (e.kind === 'gaps' && e.mode === 'audio');
export const usable = (s: State, e: Exercise) => (s.settings.listening || !audioOnly(e)) && (s.settings.speaking || e.kind !== 'speak');

export function startNode(s: State, nodeId: string, now: number): State {
  const n = getNode(nodeId); if (!n) return s;
  const all = n.exercises.map((id) => getExercise(id)).filter((e): e is Exercise => !!e), ok = all.filter((e) => usable(s, e));
  // With listening or speaking switched off, a node made only of those is replaced by other work on the same unit.
  const list = ok.some((e) => e.kind !== 'teach') ? ok : shuffle(exercisesOf(n.unitId).filter((e) => usable(s, e) && ['choice', 'typed', 'tiles', 'gaps'].includes(e.kind)), nodeId).slice(0, 7);
  const id = `${nodeId}@${now}`;
  return { ...s, session: { id, nodeId, unitId: n.unitId, mode: n.type === 'checkpoint' ? 'checkpoint' : 'node', title: n.title, queue: list.map((e) => ({ ex: e.id })), i: 0, results: [], startedAt: now, seed: id } };
}
export function startPractice(s: State, mode: string, title: string, ids: string[], now: number, seconds?: number): State {
  if (!ids.length) return s; const id = `${mode}@${now}`;
  return { ...s, session: { id, mode, title, queue: ids.map((ex) => ({ ex })), i: 0, results: [], startedAt: now, seed: id, ...(seconds ? { seconds, endsAt: now + seconds * 1000 } : {}) } };
}
const WEIGHT: Record<Exercise['kind'], number> = { teach: 0, flash: 1, choice: 1, multi: 1, match: 1, tap: 1, tiles: 2, gaps: 2, typed: 3, speak: 3, write: 5, dialog: 5 };

export function record(s: State, ex: Exercise, r: Result, help: boolean, now: number, seconds: number): State {
  const ses = s.session; if (!ses || ses.results.length > ses.i || ses.queue[ses.i]?.ex !== ex.id) return s; // each question counts once
  const results = [...ses.results, { ex: ex.id, v: ex.kind === 'teach' ? ('skipped' as const) : r.verdict, help }];
  let next: State = { ...s, session: { ...ses, results, draft: undefined } };
  if (ex.kind === 'teach' || r.verdict === 'skipped') return next;
  const probe = ses.mode === 'placement'; // material the learner may never have met: failing it is not a mistake to repair
  const good = isGood(r.verdict), replay = !!ses.nodeId && isDone(s, ses.nodeId);
  const xp = !good ? 0 : Math.max(1, Math.round(WEIGHT[ex.kind] * (help ? 0.5 : 1) * (replay ? 0.34 : 1)) + (ses.mode === 'mistakes' ? 1 : 0));
  const k = dayKey(now), d = s.days[k] ?? emptyDay(), sec = Math.min(180, Math.max(0, Math.round(seconds)));
  next = {
    ...next,
    days: { ...s.days, [k]: { ...d, xp: d.xp + xp, ex: d.ex + 1, sec: d.sec + sec, listen: d.listen + (ex.mod === 'listening' ? sec : 0) } },
    concepts: ex.concept && (good || !probe) ? { ...s.concepts, [ex.concept]: review(s.concepts[ex.concept], r.verdict, help, ex.mod, now) } : s.concepts,
    words: ex.word && (good || !probe) ? { ...s.words, [ex.word]: review(s.words[ex.word], r.verdict, help, ex.mod, now) } : s.words,
    attempts: [...s.attempts, { ex: ex.id, at: now, v: r.verdict, help, mod: ex.mod, ...(r.tag && !good ? { tag: r.tag } : {}) }].slice(-MAX_ATTEMPTS),
    totals: { attempts: s.totals.attempts + 1, good: s.totals.good + (good ? 1 : 0), assisted: s.totals.assisted + (help ? 1 : 0) },
  };
  if (ex.id.startsWith('gen|') && ex.kind === 'match') return next;
  const old = s.mistakes.find((m) => m.ex === ex.id);
  if (probe) return next;
  if (!good) next.mistakes = [...s.mistakes.filter((m) => m.ex !== ex.id), { ex: ex.id, concept: ex.concept, at: now, fixed: 0, ...(r.tag ?? ex.tag ? { tag: r.tag ?? ex.tag } : {}) }].slice(-MAX_MISTAKES);
  else if (old && !help) next.mistakes = old.fixed ? s.mistakes.filter((m) => m !== old) : s.mistakes.map((m) => (m === old ? { ...m, fixed: 1, at: now } : m));
  // One extra item per mistake, testing the same idea in a different way. Tests and timed rounds stay fixed.
  const fixedLength = ses.mode === 'checkpoint' || ses.mode === 'skip' || !!ses.seconds;
  if (!good && !fixedLength && !ses.queue[ses.i].retry && ses.queue.filter((q) => q.retry).length < 5) {
    const alt = sibling(ex, new Set(ses.queue.map((q) => q.ex)), ses.seed + ex.id) ?? ex;
    if (usable(s, alt)) next.session = { ...next.session!, queue: [...ses.queue, { ex: alt.id, retry: true }] };
  }
  return next;
}
export const advance = (s: State): State => (s.session && s.session.results.length > s.session.i ? { ...s, session: { ...s.session, i: s.session.results.length } } : s);
export const setDraft = (s: State, draft: string): State => (s.session ? { ...s, session: { ...s.session, draft } } : s);

/** Watching is logged as input time, only for as long as the video was open. It never counts as something learned. */
export function watched(s: State, v: MediaRef, now: number, open: number): State {
  const sec = Math.round(Math.min(v.seconds, Math.max(0, open))), k = dayKey(now), d = s.days[k] ?? emptyDay();
  return { ...s, seenMedia: { ...s.seenMedia, [v.id]: { at: now, sec } }, days: { ...s.days, [k]: { ...d, input: d.input + sec } } };
}

export interface Summary { title: string; mode: string; nodeId?: string; unitId?: string; asked: number; good: number; helped: number; accuracy: number; passed: boolean; first: boolean; weak: string[]; strong: string[]; xp: number; awards: string[]; selfRated: number }
export function score(ses: Session) {
  const rows = ses.results.map((r, i) => ({ ...r, retry: !!ses.queue[i]?.retry, e: getExercise(r.ex) })).filter((r) => r.e && r.v !== 'skipped');
  const graded = rows.filter((r) => !r.v.startsWith('self') && !r.retry), good = graded.filter((r) => isGood(r.v) && !(ses.mode === 'checkpoint' && r.help)).length;
  return { rows, graded: graded.length, good, accuracy: graded.length ? good / graded.length : 1 };
}
export function finish(s: State, now: number, awards: (s: State, now: number) => string[]): { state: State; summary: Summary } | null {
  const ses = s.session; if (!ses) return null;
  const { rows, graded, good, accuracy } = score(ses), test = ses.mode === 'checkpoint' || ses.mode === 'skip';
  // A test with almost everything skipped is not evidence of anything.
  const passed = !test || (graded >= 4 && accuracy >= PASS), first = !!ses.nodeId && !isDone(s, ses.nodeId);
  // Clicking through without answering is not a review.
  let next: State = { ...s, session: null, today: rows.length >= Math.min(5, ses.queue.length) ? tick(s, ses.mode, now) : s.today };
  const k = dayKey(now), d = s.days[k] ?? emptyDay();
  if (ses.nodeId) {
    const old = s.nodes[ses.nodeId];
    next.nodes = { ...s.nodes, [ses.nodeId]: { done: (old?.done ?? 0) || (passed && ses.mode !== 'skip' ? 1 : 0), best: Math.max(old?.best ?? 0, accuracy), at: now, plays: (old?.plays ?? 0) + 1 } };
    if (ses.mode === 'skip' && passed) next = { ...next, skipped: skipTo(s, ses.unitId!, true), nodes: { ...next.nodes, [ses.nodeId]: { ...next.nodes[ses.nodeId], done: 1 } } };
    if (first && passed) { next.days = { ...s.days, [k]: { ...d, xp: d.xp + (test ? 10 : 5), nodes: d.nodes + 1 } }; next.nodesSinceExport = s.nodesSinceExport + 1; }
  }
  const got = awards(next, now); next.achievements = { ...next.achievements, ...Object.fromEntries(got.map((a) => [a, now])) };
  const tally = new Map<string, number>(); for (const r of rows) if (r.e!.concept) tally.set(r.e!.concept, (tally.get(r.e!.concept) ?? 0) + (isGood(r.v) ? 1 : -2));
  return { state: next, summary: {
    title: ses.title, mode: ses.mode, nodeId: ses.nodeId, unitId: ses.unitId, asked: graded, good, helped: rows.filter((r) => r.help).length, accuracy, passed, first,
    weak: [...tally].filter(([, v]) => v < 0).map(([c]) => c), strong: [...tally].filter(([, v]) => v >= 0).map(([c]) => c),
    xp: rows.reduce((a, r) => a + (isGood(r.v) ? WEIGHT[r.e!.kind] : 0), 0), awards: got, selfRated: rows.filter((r) => r.v.startsWith('self')).length } };
}
export const startSkip = (s: State, unitId: string, now: number): State => { const n = getUnit(unitId)?.nodes.at(-1); if (!n) return s; const t = startNode(s, n.id, now); return t.session ? { ...t, session: { ...t.session, mode: 'skip', title: 'Skip-ahead test: ' + getUnit(unitId)!.title } } : s; };
