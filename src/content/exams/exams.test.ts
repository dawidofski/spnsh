import { describe, expect, it } from 'vitest';
import type { Exam, ExamLevel, TestTask } from './dsl';

const files = import.meta.glob<{ default: Exam }>('./[abc][12].ts', { eager: true }), only = process.env.EXAM;
const exams = Object.values(files).map((m) => m.default).filter((e) => !only || only.split(',').includes(e.level));
const count = (s: string) => s.trim().split(/\s+/).filter(Boolean).length, said = (t: TestTask) => (t.audio ?? []).map((p) => p.text).join(' ');
/** items per task; words in the longest text and longest recording, at least */
const PLAN: Record<ExamLevel, { reading: number[]; listening: number[]; text: number; audio: number; write: [number, number][]; speak: number }> = {
  a1: { reading: [5, 5, 5, 5], listening: [5, 5, 5, 5], text: 140, audio: 100, write: [[20, 30], [30, 40]], speak: 3 },
  a2: { reading: [5, 5, 5, 5], listening: [5, 5, 5, 5], text: 240, audio: 150, write: [[50, 60], [70, 80]], speak: 3 },
  b1: { reading: [6, 6, 6, 6], listening: [6, 6, 6, 6], text: 330, audio: 250, write: [[100, 120], [130, 150]], speak: 3 },
  b2: { reading: [6, 6, 6, 8], listening: [6, 6, 6, 6], text: 400, audio: 330, write: [[150, 180], [150, 180]], speak: 3 },
  c1: { reading: [6, 6, 6, 6, 8], listening: [6, 6, 6, 6], text: 520, audio: 420, write: [[220, 250], [180, 220]], speak: 3 },
  c2: { reading: [10, 6, 6, 8], listening: [6, 6, 6], text: 600, audio: 480, write: [[300, 350], [150, 200]], speak: 3 },
};
describe.skipIf(!exams.length).each(exams.map((e) => [e.level, e] as const))('practice exam %s', (level, e) => {
  const p = PLAN[level], both = [...e.reading.tasks, ...e.listening.tasks], makes = [...e.writing.tasks, ...e.speaking.tasks];
  it('has the planned tasks, with unique keys', () => {
    expect(e.reading.tasks.map((t) => t.items.length)).toEqual(p.reading); expect(e.listening.tasks.map((t) => t.items.length)).toEqual(p.listening);
    expect(e.writing.tasks.map((t) => t.words)).toEqual(p.write); expect(e.speaking.tasks).toHaveLength(p.speak); const keys = [...both, ...makes].map((t) => t.key); expect(new Set(keys).size).toBe(keys.length);
    e.reading.tasks.forEach((t) => { expect(t.text || t.list, t.key).toBeTruthy(); expect(t.audio, t.key).toBeUndefined(); }); e.listening.tasks.forEach((t) => expect(t.audio?.length, t.key).toBeGreaterThan(0));
  });
  it('has texts and recordings long enough for the level', () => {
    expect(Math.max(...e.reading.tasks.map((t) => count(t.text ?? '')))).toBeGreaterThanOrEqual(p.text); expect(Math.max(...e.listening.tasks.map((t) => count(said(t))))).toBeGreaterThanOrEqual(p.audio);
  });
  it('cannot be passed by guessing a pattern', () => {
    for (const paper of [e.reading, e.listening]) {
      const free = paper.tasks.flatMap((t) => (t.list ? [] : t.items)), by = [0, 1, 2].map((k) => free.filter((i) => i.right === k).length); expect(Math.max(...by), by.join()).toBeLessThanOrEqual(Math.ceil(free.length * 0.5));
      const longest = free.filter((i) => i.options.every((o, k) => k === i.right || count(o) < count(i.options[i.right]))).length; expect(longest, 'right answer is the longest option').toBeLessThanOrEqual(Math.ceil(free.length * 0.45));
    }
    for (const t of both) { if (t.list) { expect(t.list.length, t.key + ' needs spare options').toBeGreaterThan(t.items.length); const used = t.items.map((i) => i.right); expect(new Set(used).size, t.key).toBe(used.length); expect(used, t.key + ' in order').not.toEqual([...used].sort((a, b) => a - b)); } else t.items.forEach((i) => expect(i.options.length, i.id).toBe(3)); }
  });
  it('marks every gap in the text once', () => { for (const t of both) { const gaps = [...(t.text ?? '').matchAll(/\[(\d+)\]/g)].map((m) => Number(m[1])); if (gaps.length) expect(gaps, t.key).toEqual(t.items.map((_, i) => i + 1)); } });
  it('has model answers of the asked length and points to check', () => {
    for (const t of makes) { expect(t.points.length, t.key).toBeGreaterThanOrEqual(5); expect(t.points.length, t.key).toBeLessThanOrEqual(7); if (t.words) { const n = count(t.sample); expect(n, `${t.key} sample ${n}`).toBeGreaterThanOrEqual(t.words[0]); expect(n, `${t.key} sample ${n}`).toBeLessThanOrEqual(t.words[1]); } else { expect(t.minutes, t.key).toBeGreaterThan(0); expect(count(t.sample), t.key).toBeGreaterThanOrEqual(40); } }
  });
  it('has no leftover markup or double spaces', () => { for (const s of [...both.flatMap((t) => [t.title, t.intro, t.text ?? '', said(t), ...(t.list ?? []), ...t.items.flatMap((i) => [i.q, i.why, ...i.options])]), ...makes.flatMap((t) => [t.prompt, t.sample, ...t.cues, ...t.points])]) { expect(s).not.toMatch(/ {2}|\|| > |undefined|TODO/); } });
});
it('keeps every exam in the folder readable', () => { for (const e of exams) expect(e.level).toMatch(/^[abc][12]$/); });
