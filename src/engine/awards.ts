import { units } from '../content';
import { streak, type State } from '../store/state';
import { isDone } from './path';
export const AWARDS: { id: string; name: string; how: string; test: (s: State, now: number) => boolean }[] = [
  { id: 'first', name: 'First step', how: 'Finish your first activity', test: (s) => Object.values(s.nodes).some((n) => n.done) },
  { id: 'unit', name: 'Signpost', how: 'Pass a unit checkpoint', test: (s) => units.some((u) => isDone(s, u.nodes.at(-1)!.id)) },
  { id: 'section', name: 'Trailhead cleared', how: 'Finish every Foundation activity', test: (s) => units.filter((u) => u.section === 'foundation').every((u) => u.nodes.every((n) => isDone(s, n.id))) },
  { id: 'week', name: 'Seven suns', how: 'Practise seven days in a row', test: (s, now) => streak(s, now) >= 7 },
  { id: 'recall', name: 'Long memory', how: 'Recall 10 ideas without help after a week or more', test: (s) => Object.values(s.concepts).filter((c) => c.s >= 4 && c.ind >= 2).length >= 10 },
  { id: 'voice', name: 'Out loud', how: 'Complete 25 speaking exercises', test: (s) => Object.values(s.concepts).reduce((a, c) => a + (c.mods.speaking ?? 0), 0) >= 25 || s.attempts.filter((a) => a.mod === 'speaking').length >= 25 },
  { id: 'fixer', name: 'Second look', how: 'Do 20 exercises after a mistake and clear the list', test: (s) => s.totals.attempts - s.totals.good >= 20 && s.mistakes.length === 0 },
  { id: 'words', name: 'Word collector', how: 'Practise 50 words', test: (s) => Object.keys(s.words).length >= 50 },
];
export const newAwards = (s: State, now: number) => AWARDS.filter((a) => !s.achievements[a.id] && a.test(s, now)).map((a) => a.id);
