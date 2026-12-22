/** Practice exams: original tasks in the style of the DELE papers. Nothing here is copied from an official exam. Plain data, loaded only when an exam is opened. */
import type { Part } from '../../media/speech';
export type ExamLevel = 'a1' | 'a2' | 'b1' | 'b2' | 'c1' | 'c2';
export type PaperId = 'reading' | 'listening' | 'writing' | 'speaking';
export interface ExamItem { id: string; q: string; options: string[]; right: number; why: string }
/** Reading and listening: one text or recording with its questions. */
export interface TestTask { key: string; title: string; intro: string; text?: string; audio?: Part[]; /** lettered list the questions choose from */ list?: string[]; /** the letters are a set, "choose five of these notes", so their order does not matter */ anyOrder?: true; /** a letter can be the answer to several questions */ reuse?: true; items: ExamItem[] }
/** Writing and speaking: the learner produces something and then checks it against the points. */
export interface MakeTask { key: string; title: string; prompt: string; cues: string[]; text?: string; audio?: Part[]; words?: [number, number]; minutes?: number; points: string[]; sample: string;
  /** a second task to choose instead, marked with the same points */ other?: { prompt: string; cues: string[]; text?: string; sample: string };
  /** questions the examiner asks after the talk */ follow?: string[];
  /** shown only after the learner has answered, such as the real result of a survey */ reveal?: string }
export interface Exam { level: ExamLevel; reading: { minutes: number; tasks: TestTask[] }; listening: { minutes: number; tasks: TestTask[] }; writing: { minutes: number; tasks: MakeTask[] }; speaking: { minutes: number; prepare: number; tasks: MakeTask[] } }

const cut = (s: string) => s.trim().split('\n').map((l) => l.trim()).filter(Boolean);
const tidy = (s: string) => s.trim().split('\n').map((l) => l.trim()).join('\n');
/** "Ana > Hola." one line per speaker turn; a line without " > " is a single voice. */
export const voices = (s: string): Part[] => cut(s).map((l) => { const i = l.indexOf(' > '); return i > 0 ? { who: l.slice(0, i), text: l.slice(i + 3) } : { text: l }; });
interface TestSrc { title: string; intro: string; text?: string; audio?: string; list?: string; anyOrder?: true; reuse?: true; items: string }
/** Rows are "question | right | wrong | wrong | why", or with a list "question | C | why". Options are put in a fixed mixed order. */
export function test(key: string, x: TestSrc): TestTask {
  const list = x.list ? cut(x.list) : undefined;
  const items = cut(x.items).map((row, n): ExamItem => {
    const c = row.split('|').map((p) => p.trim()), id = `${key}.${n + 1}`;
    if (c.length < 3 || c.some((p) => !p)) throw new Error(`${id}: incomplete row`);
    if (list) { const right = c[1].length === 1 ? c[1].charCodeAt(0) - 65 : -1; if (c.length !== 3 || right < 0 || right >= list.length) throw new Error(`${id}: needs "question | letter | why"`); return { id, q: c[0], options: list, right, why: c[2] }; }
    if (c.length < 5) throw new Error(`${id}: needs a question, a right answer, two wrong ones and a reason`);
    const opts = c.slice(1, -1), turn = (n * 7 + key.length + key.charCodeAt(key.length - 1)) % opts.length, options = [...opts.slice(opts.length - turn), ...opts.slice(0, opts.length - turn)];
    if (new Set(options).size !== options.length) throw new Error(`${id}: two options are the same`);
    return { id, q: c[0], options, right: turn % opts.length, why: c[c.length - 1] };
  });
  return { key, title: x.title, intro: x.intro, ...(x.text ? { text: tidy(x.text) } : {}), ...(x.audio ? { audio: voices(x.audio) } : {}), ...(list ? { list } : {}), ...(x.anyOrder ? { anyOrder: true as const } : {}), ...(x.reuse ? { reuse: true as const } : {}), items };
}
interface MakeSrc { title: string; prompt: string; cues?: string; text?: string; audio?: string; words?: [number, number]; minutes?: number; points: string; sample: string; other?: { prompt: string; cues?: string; text?: string; sample: string }; follow?: string; reveal?: string }
export const make = (key: string, x: MakeSrc): MakeTask => ({ key, title: x.title, prompt: tidy(x.prompt), cues: x.cues ? cut(x.cues) : [], ...(x.text ? { text: tidy(x.text) } : {}), ...(x.audio ? { audio: voices(x.audio) } : {}), ...(x.words ? { words: x.words } : {}), ...(x.minutes ? { minutes: x.minutes } : {}), points: cut(x.points), sample: tidy(x.sample),
  ...(x.other ? { other: { prompt: tidy(x.other.prompt), cues: x.other.cues ? cut(x.other.cues) : [], ...(x.other.text ? { text: tidy(x.other.text) } : {}), sample: tidy(x.other.sample) } } : {}), ...(x.follow ? { follow: cut(x.follow) } : {}), ...(x.reveal ? { reveal: tidy(x.reveal) } : {}) });
