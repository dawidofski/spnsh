import type { Exam, ExamLevel, PaperId } from './dsl';
/** One file per level, fetched when an exam is opened, so the exams do not slow down the start of the app. */
const files = import.meta.glob<{ default: Exam }>('./[abc][12].ts');
export const EXAMS = (['a1', 'a2', 'b1', 'b2', 'c1', 'c2'] as ExamLevel[]).filter((l) => files[`./${l}.ts`]);
export const loadExam = (l: ExamLevel) => files[`./${l}.ts`]().then((m) => m.default);
export const PAPERS: { id: PaperId; name: string; icon: string }[] = [{ id: 'reading', name: 'Reading', icon: 'guide' }, { id: 'listening', name: 'Listening', icon: 'sounds' }, { id: 'writing', name: 'Writing', icon: 'words' }, { id: 'speaking', name: 'Speaking', icon: 'talk' }];
export const isLevel = (x: string): x is ExamLevel => (EXAMS as string[]).includes(x);
