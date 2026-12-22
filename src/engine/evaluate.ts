/** Answer shape and checking for every exercise kind. The interface only edits these values. */
import type { Exercise, Result } from '../types';
import { clean, gradeGaps, gradeSpeech, gradeText, gradeTiles } from './grade';
import { shuffle } from './rand';

export interface MatchValue { done: number[]; misses: number }
export interface DialogValue { at: string; log: { who?: string; es: string; me?: boolean }[]; misses: number }
export interface SelfValue { text?: string; stage?: 'draft' | 'compare'; checks?: number[]; heard?: string[]; self?: 'good' | 'again' }
export type Value = number | number[] | string | string[] | MatchValue | DialogValue | SelfValue | null;

export const orderOf = (n: number, seed: string, fixed = false) => { const i = Array.from({ length: n }, (_, k) => k); return fixed ? i : shuffle(i, seed); };
export const gapCount = (ex: Extract<Exercise, { kind: 'gaps' }>) => ex.parts.filter((p) => typeof p !== 'string').length;

export function initial(ex: Exercise): Value {
  switch (ex.kind) {
    case 'multi': case 'tiles': return [];
    case 'typed': return '';
    case 'gaps': return Array<string>(gapCount(ex)).fill('');
    case 'match': return { done: [], misses: 0 };
    case 'dialog': return { at: ex.start, log: [], misses: 0 };
    case 'speak': case 'flash': return {};
    case 'write': return { text: '', stage: 'draft', checks: [] };
    default: return null;
  }
}
/** What the learner wrote, as one line of text. */
export function written(ex: Exercise, v: Value): string {
  if (ex.kind === 'tiles') return (v as number[]).map((i) => ex.tiles[i]).join(' ');
  if (ex.kind === 'gaps') { let k = 0; return ex.parts.map((p) => (typeof p === 'string' ? p : (v as string[])[k++])).join(''); }
  return typeof v === 'string' ? v : '';
}
/** A stored draft is only reused when it still fits the exercise. */
export function restore(ex: Exercise, draft: string | undefined): Value {
  const base = initial(ex); if (!draft) return base;
  try {
    const v = JSON.parse(draft) as { ex: string; v: Value }; if (v.ex !== ex.id) return base;
    const x = v.v;
    if (ex.kind === 'choice' || ex.kind === 'tap') return typeof x === 'number' ? x : base;
    if (typeof x !== typeof base || Array.isArray(x) !== Array.isArray(base) || !x) return base;
    if (ex.kind === 'gaps') return (x as string[]).length === (base as string[]).length ? x : base;
    if (ex.kind === 'tiles') return (x as number[]).every((i) => i in ex.tiles) ? x : base;
    if (ex.kind === 'multi') return (x as number[]).every((i) => i in ex.options) ? x : base;
    if (ex.kind === 'dialog') return (x as DialogValue).at in ex.states && Array.isArray((x as DialogValue).log) ? x : base;
    if (ex.kind === 'match') return Array.isArray((x as MatchValue).done) ? x : base;
    return x;
  } catch { return base; }
}
export function ready(ex: Exercise, v: Value): boolean {
  switch (ex.kind) {
    case 'teach': return true;
    case 'choice': case 'tap': return typeof v === 'number';
    case 'multi': case 'tiles': return (v as number[]).length > 0;
    case 'typed': return clean(v as string).length > 0;
    case 'gaps': return (v as string[]).every((x) => clean(x).length > 0);
    case 'match': return (v as MatchValue).done.length === ex.pairs.length;
    case 'dialog': return ex.states[(v as DialogValue).at]?.end !== undefined;
    case 'speak': return !!(v as SelfValue).self || !!(v as SelfValue).heard;
    case 'flash': return !!(v as SelfValue).self;
    case 'write': { const w = v as SelfValue; return w.stage === 'compare' ? !!w.self : (w.text ?? '').trim().split(/\s+/).filter(Boolean).length >= ex.minWords; }
  }
}
const self = (v: SelfValue): Result => ({ verdict: v.self === 'good' ? 'self-good' : 'self-again' });
export function evaluate(ex: Exercise, v: Value): Result {
  switch (ex.kind) {
    case 'teach': return { verdict: 'skipped' };
    case 'choice': { const o = ex.options[v as number], best = ex.options.find((x) => x.ok); return { verdict: o?.ok ? 'correct' : 'wrong', note: o?.why, expected: best?.t ?? best?.audio, tag: o?.ok ? undefined : ex.tag }; }
    case 'multi': {
      const got = v as number[], want = ex.options.flatMap((o, i) => (o.ok ? [i] : [])), hit = got.filter((i) => ex.options[i].ok).length, extra = got.length - hit;
      return { verdict: hit === want.length && !extra ? 'correct' : hit && hit > extra ? 'partial' : 'wrong', expected: want.map((i) => ex.options[i].t).join(', '), note: extra ? got.map((i) => ex.options[i]).find((o) => !o.ok)?.why : hit < want.length ? `There ${want.length === 1 ? 'is 1 right answer' : `are ${want.length} right answers`}.` : undefined, tag: ex.tag };
    }
    case 'tiles': return gradeTiles((v as number[]).map((i) => ex.tiles[i]), ex.answers, ex.lang);
    case 'typed': return gradeText(v as string, ex.answers, { lang: ex.lang, strict: ex.strict, stim: ex.stim });
    case 'gaps': return gradeGaps(ex, v as string[]);
    case 'match': { const m = (v as MatchValue).misses; return { verdict: m === 0 ? 'correct' : m <= Math.ceil(ex.pairs.length / 4) ? 'minor' : 'partial', note: m ? `${m} wrong ${m === 1 ? 'try' : 'tries'} before every pair was found.` : undefined, tag: 'vocabulary' }; }
    case 'tap': { const w = tapWords(ex.sentence)[v as number]; return { verdict: clean(w ?? '') === clean(ex.target) ? 'correct' : 'wrong', expected: ex.target, tag: ex.tag }; }
    case 'dialog': { const m = (v as DialogValue).misses, turns = Object.values(ex.states).filter((s) => s.end === undefined).length; return { verdict: m === 0 ? 'correct' : m <= Math.max(1, Math.floor(turns / 3)) ? 'minor' : 'partial', note: ex.states[(v as DialogValue).at]?.end }; }
    case 'speak': { const s = v as SelfValue; return s.self ? self(s) : gradeSpeech(s.heard ?? [], ex.accept); }
    case 'flash': case 'write': return self(v as SelfValue);
  }
}
export const tapWords = (s: string) => s.split(/\s+/).filter(Boolean);
/** What was asked and answered, in plain Spanish, for replay in the feedback panel. */
export function spoken(ex: Exercise): string | undefined {
  switch (ex.kind) {
    case 'tiles': case 'typed': return ex.lang === 'es' ? ex.answers[0] : ex.stim?.audio ?? (ex.stim?.lang === 'es' ? ex.stim.text : undefined);
    case 'gaps': return ex.parts.map((x) => (typeof x === 'string' ? x : x.answers[0])).join('');
    case 'speak': case 'write': return ex.sample; case 'tap': return ex.sentence;
    case 'choice': return ex.stim?.audio ?? (ex.lang === 'es' ? ex.options.find((o) => o.ok)?.t : undefined);
    default: return ex.stim?.audio;
  }
}
/** An answer that checks as fully correct; used by tests to prove that every published item can be solved. */
export function solve(ex: Exercise): Value {
  switch (ex.kind) {
    case 'teach': return null;
    case 'choice': return ex.options.findIndex((o) => o.ok);
    case 'multi': return ex.options.flatMap((o, i) => (o.ok ? [i] : []));
    case 'tiles': {
      for (const a of ex.answers) { const left = ex.tiles.map((t, i) => ({ t: clean(t), i })); let rest = clean(a); const out: number[] = []; let ok = true;
        while (rest && ok) { const c = left.filter((x) => rest === x.t || rest.startsWith(x.t + ' ')).sort((x, y) => y.t.length - x.t.length)[0]; if (!c) { ok = false; break; } out.push(c.i); left.splice(left.indexOf(c), 1); rest = rest.slice(c.t.length).trim(); }
        if (ok) return out; }
      return [];
    }
    case 'typed': return ex.answers[0];
    case 'gaps': return ex.parts.filter((p) => typeof p !== 'string').map((g) => g.answers[0]);
    case 'match': return { done: ex.pairs.map((_, i) => i), misses: 0 };
    case 'tap': return tapWords(ex.sentence).findIndex((w) => clean(w) === clean(ex.target));
    case 'dialog': { let at = ex.start; const log: DialogValue['log'] = []; for (let n = 0; n < 40 && ex.states[at]?.end === undefined; n++) { const s = ex.states[at]; at = s.ask ? s.ask.next : (s.options?.find((o) => o.ok) ?? s.options![0]).next; } return { at, log, misses: 0 }; }
    case 'speak': case 'flash': return { self: 'good' };
    case 'write': return { text: ex.sample, stage: 'compare', checks: ex.rubric.map((_, i) => i), self: 'good' };
  }
}
