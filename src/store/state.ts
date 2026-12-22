/** Learner state: shape, defaults and strict validation of anything read from disk or a file. */
import type { Card } from '../engine/srs';
import type { ErrorTag, Modality, SectionId, Verdict } from '../types';

export const APP_ID = 'sendero-spanish';
export const SCHEMA = 2;
export interface NodeRec { done: number; best: number; at: number; plays: number }
export interface Attempt { ex: string; at: number; v: Verdict; help: boolean; mod: Modality; tag?: ErrorTag }
export interface Mistake { ex: string; concept: string; tag?: ErrorTag; at: number; fixed: number }
export interface SessionItem { ex: string; retry?: boolean }
export interface Session {
  id: string; nodeId?: string; mode: string; title: string; queue: SessionItem[]; i: number;
  results: { ex: string; v: Verdict; help: boolean }[]; startedAt: number; seed: string;
  /** unfinished typed answer, restored on resume */ draft?: string; seconds?: number; endsAt?: number; unitId?: string;
}
export interface Day { xp: number; ex: number; sec: number; listen: number; input: number; nodes: number }
/** One paper of a practice exam. Kept after it is handed in, so the answers can be reviewed until it is started again. */
export interface ExamRec { phase: 'run' | 'check' | 'done'; at: number; /** seconds */ left: number; task: number; ans: Record<string, string>; score: number | null; best: number; plays: number }
export interface Dispute { ex: string; given: string; expected: string; at: number }
export interface State {
  app: string; schema: number; curriculum: string; rev: number; savedAt: number; createdAt: number;
  onboarded: boolean;
  profile: { goals: string[]; experience: string; minutes: number; dialect: 'latam' | 'spain' };
  settings: {
    rate: number; sound: boolean; recognition: boolean; speaking: boolean; listening: boolean; textSize: number;
    /** ready-made sound files, or the voice of the device */ voice: 'app' | 'device'; reducedMotion: boolean; contrast: boolean; theme: 'auto' | 'light' | 'dark'; spanishUi: boolean; remindEvery: number;
  };
  nodes: Record<string, NodeRec>; skipped: string[]; session: Session | null;
  concepts: Record<string, Card>; words: Record<string, Card>;
  wordMeta: Record<string, { fav?: boolean; note?: string }>;
  attempts: Attempt[]; totals: { attempts: number; good: number; assisted: number };
  mistakes: Mistake[]; days: Record<string, Day>; achievements: Record<string, number>;
  bookmarks: string[]; seenMedia: Record<string, { at: number; sec: number }>; drafts: Record<string, string>;
  lastExport: number; nodesSinceExport: number;
  /** practice steps of the daily plan that are finished on `day` */ today: { day: string; done: string[] };
  exams: Record<string, ExamRec>;
  /** answers the learner counted as right against the marking */ disputes: Dispute[];
}
export const CURRICULUM = '2026.12.1';
export const MAX_ATTEMPTS = 400, MAX_MISTAKES = 150, MAX_DISPUTES = 300;

export const blank = (now = Date.now()): State => ({
  app: APP_ID, schema: SCHEMA, curriculum: CURRICULUM, rev: 0, savedAt: 0, createdAt: now, onboarded: false,
  profile: { goals: [], experience: 'new', minutes: 10, dialect: 'latam' },
  settings: { rate: 0.95, sound: true, recognition: false, speaking: true, listening: true, textSize: 1, reducedMotion: false, contrast: false, theme: 'auto', spanishUi: false, remindEvery: 10, voice: 'app' },
  nodes: {}, skipped: [], session: null, concepts: {}, words: {}, wordMeta: {}, attempts: [],
  totals: { attempts: 0, good: 0, assisted: 0 }, mistakes: [], days: {}, achievements: {}, bookmarks: [], seenMedia: {}, drafts: {},
  lastExport: 0, nodesSinceExport: 0, today: { day: '', done: [] }, exams: {}, disputes: [],
});

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const num = (v: unknown, d: number, lo = 0, hi = 1e15) => (typeof v === 'number' && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d);
const str = (v: unknown, d = '', max = 5000) => (typeof v === 'string' ? v.slice(0, max) : d);
const bool = (v: unknown, d: boolean) => (typeof v === 'boolean' ? v : d);
const strs = (v: unknown, max = 5000) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string').slice(0, max) : []);
const BAD = new Set(['__proto__', 'constructor', 'prototype']);
function rec<T>(v: unknown, f: (x: Obj) => T | null, max = 20000): Record<string, T> {
  const out: Record<string, T> = {};
  if (isObj(v)) for (const [k, x] of Object.entries(v).slice(0, max)) if (!BAD.has(k) && k.length < 200 && isObj(x)) { const y = f(x); if (y) out[k] = y; }
  return out;
}
const VERDICTS = ['correct', 'minor', 'partial', 'wrong', 'self-good', 'self-again', 'skipped'];
const verdict = (v: unknown): Verdict => (VERDICTS.includes(v as string) ? (v as Verdict) : 'skipped');
const MODS = ['reading', 'listening', 'speaking', 'writing', 'vocab', 'grammar'];
const card = (x: Obj): Card => ({
  s: Math.floor(num(x.s, 0, 0, 7)), due: num(x.due, 0), last: num(x.last, 0), n: num(x.n, 0), ok: num(x.ok, 0), ind: num(x.ind, 0), lap: num(x.lap, 0),
  mods: isObj(x.mods) ? Object.fromEntries(Object.entries(x.mods).filter(([k, v]) => MODS.includes(k) && typeof v === 'number')) : {},
});
function session(v: unknown): Session | null {
  if (!isObj(v) || !Array.isArray(v.queue)) return null;
  const queue = v.queue.filter(isObj).filter((q) => typeof q.ex === 'string').map((q) => ({ ex: q.ex as string, ...(q.retry ? { retry: true } : {}) })).slice(0, 300);
  if (!queue.length) return null;
  const s: Session = {
    id: str(v.id, 's'), mode: str(v.mode, 'lesson'), title: str(v.title), queue, i: Math.floor(num(v.i, 0, 0, queue.length)),
    results: (Array.isArray(v.results) ? v.results : []).filter(isObj).map((r) => ({ ex: str(r.ex), v: verdict(r.v), help: bool(r.help, false) })).slice(0, 300),
    startedAt: num(v.startedAt, 0), seed: str(v.seed, 'x'),
  };
  if (typeof v.nodeId === 'string') s.nodeId = v.nodeId;
  if (typeof v.unitId === 'string') s.unitId = v.unitId;
  if (typeof v.draft === 'string') s.draft = v.draft.slice(0, 5000);
  if (typeof v.seconds === 'number') s.seconds = num(v.seconds, 60, 5, 3600);
  if (typeof v.endsAt === 'number') s.endsAt = v.endsAt;
  return s;
}

/** Older formats are upgraded here, one step at a time. Unknown IDs are kept so nothing is lost. */
function migrate(o: Obj): Obj {
  let s = o;
  if (num(s.schema, 1) < 2) {
    // v1 stored mastered node IDs as a plain list
    const nodes: Obj = isObj(s.nodes) ? { ...s.nodes } : {};
    for (const id of strs(s.completed)) nodes[id] ??= { done: 1, best: 0, at: num(s.savedAt, 0), plays: 1 };
    s = { ...s, nodes, schema: 2 };
  }
  return s;
}

export function parseState(input: unknown): State {
  if (!isObj(input)) throw new Error('This file does not contain a progress record.');
  if (input.app !== APP_ID) throw new Error('This file belongs to a different app.');
  const ver = input.schema;
  if (typeof ver !== 'number' || ver < 1) throw new Error('The progress record has no valid version.');
  if (ver > SCHEMA) throw new Error('This progress was saved by a newer version of the app. Update the app, then try again.');
  if (!isObj(input.nodes)) throw new Error('The progress record is incomplete (no lesson data).');
  const o = migrate(input), d = blank(num(o.createdAt, 0));
  const p = isObj(o.profile) ? o.profile : {}, q = isObj(o.settings) ? o.settings : {}, t = isObj(o.totals) ? o.totals : {};
  return {
    ...d, rev: num(o.rev, 0), savedAt: num(o.savedAt, 0), curriculum: str(o.curriculum, CURRICULUM), onboarded: bool(o.onboarded, false),
    profile: { goals: strs(p.goals, 20), experience: str(p.experience, 'new'), minutes: num(p.minutes, 10, 1, 240), dialect: p.dialect === 'spain' ? 'spain' : 'latam' },
    settings: {
      rate: num(q.rate, 0.95, 0.4, 1.4), sound: bool(q.sound, true), recognition: bool(q.recognition, false), speaking: bool(q.speaking, true),
      listening: bool(q.listening, true), textSize: num(q.textSize, 1, 0.8, 1.6), reducedMotion: bool(q.reducedMotion, false), contrast: bool(q.contrast, false),
      theme: q.theme === 'light' || q.theme === 'dark' ? q.theme : 'auto', spanishUi: bool(q.spanishUi, false), remindEvery: num(q.remindEvery, 10, 0, 100), voice: q.voice === 'device' ? 'device' : 'app',
    },
    nodes: rec(o.nodes, (x) => ({ done: num(x.done, 0), best: num(x.best, 0, 0, 1), at: num(x.at, 0), plays: num(x.plays, 0) })),
    skipped: strs(o.skipped), session: session(o.session), concepts: rec(o.concepts, card), words: rec(o.words, card),
    wordMeta: rec(o.wordMeta, (x) => ({ ...(x.fav === true ? { fav: true } : {}), ...(typeof x.note === 'string' ? { note: x.note.slice(0, 500) } : {}) })),
    attempts: (Array.isArray(o.attempts) ? o.attempts : []).filter(isObj).slice(-MAX_ATTEMPTS).map((a) => ({
      ex: str(a.ex), at: num(a.at, 0), v: verdict(a.v), help: bool(a.help, false), mod: (MODS.includes(a.mod as string) ? a.mod : 'vocab') as Modality, ...(typeof a.tag === 'string' ? { tag: a.tag as ErrorTag } : {}) })),
    totals: { attempts: num(t.attempts, 0), good: num(t.good, 0), assisted: num(t.assisted, 0) },
    mistakes: (Array.isArray(o.mistakes) ? o.mistakes : []).filter(isObj).slice(-MAX_MISTAKES).map((m) => ({
      ex: str(m.ex), concept: str(m.concept), at: num(m.at, 0), fixed: num(m.fixed, 0), ...(typeof m.tag === 'string' ? { tag: m.tag as ErrorTag } : {}) })),
    days: rec(o.days, (x) => ({ xp: num(x.xp, 0), ex: num(x.ex, 0), sec: num(x.sec, 0), listen: num(x.listen, 0), input: num(x.input, 0), nodes: num(x.nodes, 0) })),
    achievements: isObj(o.achievements) ? Object.fromEntries(Object.entries(o.achievements).filter(([k, v]) => !BAD.has(k) && typeof v === 'number')) as Record<string, number> : {},
    bookmarks: strs(o.bookmarks), seenMedia: rec(o.seenMedia, (x) => ({ at: num(x.at, 0), sec: num(x.sec, 0) })),
    drafts: isObj(o.drafts) ? Object.fromEntries(Object.entries(o.drafts).filter(([k, v]) => !BAD.has(k) && typeof v === 'string').map(([k, v]) => [k, (v as string).slice(0, 5000)])) : {},
    lastExport: num(o.lastExport, 0), nodesSinceExport: num(o.nodesSinceExport, 0),
    today: isObj(o.today) ? { day: str(o.today.day, '', 10), done: strs(o.today.done, 5) } : d.today,
    exams: rec(o.exams, (x) => ({ phase: x.phase === 'done' || x.phase === 'check' ? x.phase : 'run', at: num(x.at, 0), left: num(x.left, 0, 0, 36_000), task: Math.floor(num(x.task, 0, 0, 20)), score: typeof x.score === 'number' ? num(x.score, 0, 0, 25) : null, best: num(x.best, 0, 0, 25), plays: num(x.plays, 0),
      ans: isObj(x.ans) ? Object.fromEntries(Object.entries(x.ans).filter(([k, v]) => !BAD.has(k) && typeof v === 'string').slice(0, 200).map(([k, v]) => [k, (v as string).slice(0, 8000)])) : {} }), 30),
    disputes: (Array.isArray(o.disputes) ? o.disputes : []).filter(isObj).filter((x) => typeof x.ex === 'string').slice(-MAX_DISPUTES).map((x) => ({ ex: str(x.ex, '', 200), given: str(x.given, '', 500), expected: str(x.expected, '', 500), at: num(x.at, 0) })),
  };
}

export const dayKey = (t: number) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
export const emptyDay = (): Day => ({ xp: 0, ex: 0, sec: 0, listen: 0, input: 0, nodes: 0 });
export function streak(s: State, now: number): number {
  let n = 0; const d = new Date(now); d.setHours(12, 0, 0, 0);
  if (!s.days[dayKey(d.getTime())]?.ex) d.setDate(d.getDate() - 1); // today is still open
  while (s.days[dayKey(d.getTime())]?.ex) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
export const totalXp = (s: State) => Object.values(s.days).reduce((a, d) => a + d.xp, 0);
export type { SectionId };
