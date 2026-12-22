import { describe, expect, it } from 'vitest';
import type { Exam, ExamLevel, TestTask } from './dsl';

const files = import.meta.glob<{ default: Exam }>('./[abc][12].ts', { eager: true }), only = process.env.EXAM;
const exams = Object.values(files).map((m) => m.default).filter((e) => !only || only.split(',').includes(e.level));
const count = (s: string) => s.trim().split(/\s+/).filter(Boolean).length, said = (t: TestTask) => (t.audio ?? []).map((p) => p.text).join(' ');
/** Items per task, minutes, and the least number of words in each text (with its list) and each recording. B1 to C2 follow the real papers; C1 and C2 as they are since 2024. */
interface Plan { reading: number[]; listening: number[]; minutes?: [number, number, number, number]; text: number | number[]; audio: number | number[]; write: [number, number][]; speak: number; /** least words in the recording for the first writing task */ source?: number }
const PLAN: Record<ExamLevel, Plan> = {
  a1: { reading: [5, 5, 5, 5], listening: [5, 5, 5, 5], text: 140, audio: 100, write: [[20, 30], [30, 40]], speak: 3 },
  a2: { reading: [5, 5, 5, 5], listening: [5, 5, 5, 5], text: 240, audio: 150, write: [[50, 60], [70, 80]], speak: 3 },
  b1: { reading: [6, 6, 6, 6, 6], listening: [6, 6, 6, 6, 6], minutes: [70, 40, 60, 15], text: [330, 400, 330, 400, 150], audio: [180, 400, 350, 270, 250], write: [[100, 120], [130, 150]], speak: 4 },
  b2: { reading: [6, 10, 6, 14], listening: [6, 6, 6, 6, 6], minutes: [70, 40, 80, 20], text: [400, 520, 420, 400], audio: [290, 250, 400, 300, 400], write: [[150, 180], [150, 180]], speak: 3, source: 200 },
  c1: { reading: [6, 6, 6, 8, 14], listening: [6, 8, 6, 10], minutes: [90, 50, 80, 20], text: [620, 550, 520, 600, 375], audio: [650, 800, 750, 330], write: [[220, 250], [180, 220]], speak: 3, source: 600 },
  c2: { reading: [12, 6, 8], listening: [5, 7, 6, 8], minutes: [60, 45, 150, 20], text: [300, 560, 600], audio: [650, 550, 750, 330], write: [[400, 450], [200, 250], [200, 250]], speak: 3, source: 500 },
};
describe.skipIf(!exams.length).each(exams.map((e) => [e.level, e] as const))('practice exam %s', (level, e) => {
  const p = PLAN[level], both = [...e.reading.tasks, ...e.listening.tasks], makes = [...e.writing.tasks, ...e.speaking.tasks];
  it('has the planned tasks, with unique keys', () => {
    expect(e.reading.tasks.map((t) => t.items.length)).toEqual(p.reading); expect(e.listening.tasks.map((t) => t.items.length)).toEqual(p.listening);
    expect(e.writing.tasks.map((t) => t.words)).toEqual(p.write); expect(e.speaking.tasks).toHaveLength(p.speak); const keys = [...both, ...makes].map((t) => t.key); expect(new Set(keys).size).toBe(keys.length);
    e.reading.tasks.forEach((t) => { expect(t.text || t.list, t.key).toBeTruthy(); expect(t.audio, t.key).toBeUndefined(); }); e.listening.tasks.forEach((t) => expect(t.audio?.length, t.key).toBeGreaterThan(0));
  });
  it('has texts and recordings long enough for the level', () => {
    const least = (have: number[], want: number | number[], what: string) => (Array.isArray(want) ? want.forEach((n, i) => expect(have[i], `${what} ${i + 1}`).toBeGreaterThanOrEqual(n)) : expect(Math.max(...have), what).toBeGreaterThanOrEqual(want));
    least(e.reading.tasks.map((t) => count(t.text ?? '') + (Array.isArray(p.text) ? count((t.list ?? []).join(' ')) : 0)), p.text, 'text'); least(e.listening.tasks.map((t) => count(said(t))), p.audio, 'recording');
    if (p.source) expect(count((e.writing.tasks[0].audio ?? []).map((x) => x.text).join(' ')), 'recording for writing').toBeGreaterThanOrEqual(p.source);
    if (p.minutes) { expect([e.reading.minutes, e.listening.minutes, e.writing.minutes, e.speaking.minutes]).toEqual(p.minutes); expect(e.speaking.tasks.some((t) => t.follow?.length), 'examiner questions').toBe(true); expect(e.writing.tasks.some((t) => t.other) || level === 'c2', 'a choice in writing').toBe(true); }
  });
  it('cannot be passed by guessing a pattern', () => {
    for (const paper of [e.reading, e.listening]) {
      const free = paper.tasks.flatMap((t) => (t.list ? [] : t.items)), by = [0, 1, 2, 3].map((k) => free.filter((i) => i.right === k).length); expect(Math.max(...by), by.join()).toBeLessThanOrEqual(Math.ceil(free.length * 0.5));
      const longest = free.filter((i) => i.options.every((o, k) => k === i.right || count(o) < count(i.options[i.right]))).length; expect(longest, 'right answer is the longest option').toBeLessThanOrEqual(Math.ceil(free.length * 0.45));
    }
    for (const t of both) { if (t.list) { const used = t.items.map((i) => i.right); if (t.reuse) { expect(new Set(used).size, t.key + ' uses every text').toBe(t.list.length); } else { expect(t.list.length, t.key + ' needs spare options').toBeGreaterThan(t.items.length); expect(new Set(used).size, t.key).toBe(used.length); } if (!t.anyOrder) expect(used, t.key + ' in order').not.toEqual([...used].sort((a, b) => a - b)); } else { const same = new Set(t.items.map((i) => [...i.options].sort().join('|'))).size === 1; t.items.forEach((i) => expect(i.options.length, i.id).toBe(same && i.options.length === 4 ? 4 : 3)); } }
  });
  it('marks every gap in the text once', () => { for (const t of both) { const gaps = [...(t.text ?? '').matchAll(/\[(\d+)\]/g)].map((m) => Number(m[1])); if (gaps.length) expect(gaps, t.key).toEqual(t.items.map((_, i) => i + 1)); } });
  it('has model answers of the asked length and points to check', () => {
    for (const t of makes) { if (t.other && t.words) { const n = count(t.other.sample); expect(n, `${t.key} second sample ${n}`).toBeGreaterThanOrEqual(t.words[0]); expect(n, `${t.key} second sample ${n}`).toBeLessThanOrEqual(t.words[1]); } expect(t.points.length, t.key).toBeGreaterThanOrEqual(5); expect(t.points.length, t.key).toBeLessThanOrEqual(7); if (t.words) { const n = count(t.sample); expect(n, `${t.key} sample ${n}`).toBeGreaterThanOrEqual(t.words[0]); expect(n, `${t.key} sample ${n}`).toBeLessThanOrEqual(t.words[1]); } else { expect(t.minutes, t.key).toBeGreaterThan(0); if (t.follow) expect(t.follow.length, t.key).toBeGreaterThanOrEqual(3); expect(count(t.sample), t.key).toBeGreaterThanOrEqual(40); } }
  });
  it('has no leftover markup or double spaces', () => { for (const s of [...both.flatMap((t) => [t.title, t.intro, t.text ?? '', said(t), ...(t.list ?? []), ...t.items.flatMap((i) => [i.q, i.why, ...i.options])]), ...makes.flatMap((t) => [t.prompt, t.sample, ...t.cues, ...t.points, ...(t.follow ?? []), t.reveal ?? '', ...(t.other ? [t.other.prompt, t.other.sample, t.other.text ?? '', ...t.other.cues] : [])])]) { expect(s).not.toMatch(/ {2}|\|| > |undefined|TODO/); } });
});
it('keeps every exam in the folder readable', () => { for (const e of exams) expect(e.level).toMatch(/^[abc][12]$/); });
