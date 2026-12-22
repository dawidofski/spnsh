/** Practice exam papers: answers, clock and scores. A paper is worth 25 points, as in the DELE from A1 to C1. */
import type { Exam, ExamLevel, MakeTask, PaperId, TestTask } from '../content/exams/dsl';
import { dayKey, emptyDay, type ExamRec, type State } from '../store/state';

export const MAX = 25;
export const paperId = (l: ExamLevel, p: PaperId) => `${l}.${p}`;
export const isTest = (p: PaperId) => p === 'reading' || p === 'listening';
export const minutesOf = (e: Exam, p: PaperId) => e[p].minutes + (p === 'speaking' ? e.speaking.prepare : 0);
export const wordCount = (s = '') => s.trim().split(/\s+/).filter(Boolean).length;
const put = (s: State, id: string, r: ExamRec): State => ({ ...s, exams: { ...s.exams, [id]: r } });

export function startPaper(s: State, id: string, minutes: number, now: number): State { const old = s.exams[id]; return put(s, id, { phase: 'run', at: now, left: minutes * 60, task: 0, ans: {}, score: null, best: old?.best ?? 0, plays: old?.plays ?? 0 }); }
export const change = (s: State, id: string, f: (r: ExamRec) => Partial<ExamRec>): State => { const r = s.exams[id]; return r && r.phase !== 'done' ? put(s, id, { ...r, ...f(r) }) : s; };
export const answer = (s: State, id: string, key: string, v: string) => change(s, id, (r) => ({ ans: { ...r.ans, [key]: v } }));
/** The clock may run out: it then stays at zero and says so, and the learner decides whether to go on. The time counts as study time. */
export function spend(s: State, id: string, sec: number, now: number, listening: boolean): State {
  const r = s.exams[id]; if (!r || r.phase === 'done' || sec <= 0) return s;
  const n = Math.min(60, Math.round(sec)), k = dayKey(now), d = s.days[k] ?? emptyDay();
  return { ...put(s, id, r.phase === 'run' ? { ...r, left: Math.max(0, r.left - n) } : r), days: { ...s.days, [k]: { ...d, sec: d.sec + n, listen: d.listen + (listening ? n : 0) } } };
}
/** In a "choose five" task any order counts, but the same letter twice counts once. */
export const isRight = (t: TestTask, i: TestTask['items'][number], r: ExamRec) => { const a = r.ans[i.id]; if (!t.anyOrder) return a === String(i.right); const n = t.items.indexOf(i); return t.items.some((x) => String(x.right) === a) && !t.items.slice(0, n).some((x) => r.ans[x.id] === a); };
export const rightOf = (tasks: TestTask[], r: ExamRec) => tasks.reduce((a, t) => a + t.items.filter((i) => isRight(t, i, r)).length, 0);
export const ticksOf = (r: ExamRec, key: string) => (r.ans[key + ':t'] ?? '').split(',').filter(Boolean).map(Number);
/** A text of less than two thirds of the asked length cannot earn full marks, whatever is ticked. */
export const tooShort = (t: MakeTask, r: ExamRec) => !!t.words && wordCount(r.ans[t.key]) < Math.round(t.words[0] * 0.67);
export function scoreOf(e: Exam, p: PaperId, r: ExamRec): number {
  if (p === 'reading' || p === 'listening') { const all = e[p].tasks.flatMap((t) => t.items).length; return Math.round((rightOf(e[p].tasks, r) / all) * MAX * 10) / 10; }
  const part = e[p].tasks.map((t) => { if (t.words && !wordCount(r.ans[t.key])) return 0; const x = ticksOf(r, t.key).filter((i) => i < t.points.length).length / t.points.length; return tooShort(t, r) ? x / 2 : x; });
  return Math.round((part.reduce((a, b) => a + b, 0) / part.length) * MAX * 10) / 10;
}
export function handIn(s: State, e: Exam, p: PaperId, now: number): State {
  const id = paperId(e.level, p), r = s.exams[id]; if (!r || r.phase === 'done') return s;
  if (!isTest(p) && r.phase === 'run') return put(s, id, { ...r, phase: 'check' });
  const score = scoreOf(e, p, r), k = dayKey(now), d = s.days[k] ?? emptyDay();
  // Counted as one exercise, so an exam day keeps the streak. It gives no XP and never marks anything as learned.
  return { ...put(s, id, { ...r, phase: 'done', at: now, score, best: Math.max(r.best, score), plays: r.plays + 1 }), days: { ...s.days, [k]: { ...d, ex: d.ex + 1 } } };
}
export interface Verdict { parts: { name: string; got: number | null; need: number; of: number }[]; passed: boolean | null }
/** A1 to C1: reading with writing, and listening with speaking, 30 of 50 each. C2: every paper on its own. */
export function verdictOf(s: State, l: ExamLevel): Verdict {
  const g = (p: PaperId) => s.exams[paperId(l, p)]?.score ?? null, sum = (a: number | null, b: number | null) => (a === null || b === null ? null : Math.round((a + b) * 10) / 10);
  const parts = l === 'c2' ? (['reading', 'listening', 'writing', 'speaking'] as PaperId[]).map((p) => ({ name: p[0].toUpperCase() + p.slice(1), got: g(p), need: 15, of: 25 }))
    : [{ name: 'Reading and writing', got: sum(g('reading'), g('writing')), need: 30, of: 50 }, { name: 'Listening and speaking', got: sum(g('listening'), g('speaking')), need: 30, of: 50 }];
  return { parts, passed: parts.some((x) => x.got !== null && x.got < x.need) ? false : parts.every((x) => x.got !== null) ? true : null };
}
