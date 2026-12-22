/** The daily plan: what is due from earlier days, then something new, then words. Worked out from the saved progress, so it fits every learner and every day. */
import { concepts, words } from '../content';
import { dayKey, type State } from '../store/state';
import type { PathNode } from '../types';
import { currentNode } from './path';

export type StepId = 'today' | 'trail' | 'words';
export interface Step { id: StepId; title: string; detail: string; minutes: number; size: number; state: 'done' | 'open' | 'rest' }
export interface Plan { steps: Step[]; next?: Step; done: number; total: number }
/** With more than this waiting, new material would only make the pile bigger. */
export const PILE = { concepts: 25, words: 60 };

const fit = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));
/** Only items last practised before today. What a lesson taught an hour ago is due again soon, but must not make today's list grow. */
const waiting = (cards: State['concepts'], known: { has(id: string): boolean }, now: number) => { const today = dayKey(now); return Object.entries(cards).filter(([id, c]) => c.n > 0 && c.due <= now && dayKey(c.last) !== today && known.has(id)).length; };
export const newPerDay = (minutes: number) => (minutes >= 40 ? 3 : minutes >= 25 ? 2 : 1);
const many = (n: number, one: string) => `${n} ${one}${n === 1 ? '' : 's'}`;

export function planFor(s: State, now: number): Plan {
  const key = dayKey(now), done = s.today.day === key ? s.today.done : [], c = waiting(s.concepts, concepts, now), w = waiting(s.words, words, now), node: PathNode | undefined = currentNode(s);
  const steps: Step[] = [], did = (id: StepId) => done.includes(id), pile = c > PILE.concepts || w > PILE.words;
  if (c || did('today')) { const size = fit(c, 8, 20); steps.push({ id: 'today', title: 'Today’s mix', detail: did('today') ? 'Reviewed' : `${many(c, 'topic')} to bring back`, minutes: Math.ceil(size * 0.4), size, state: did('today') ? 'done' : 'open' }); }
  const want = newPerDay(s.profile.minutes), got = s.days[key]?.nodes ?? 0, busy = !!node && s.session?.nodeId === node.id && s.session.results.length > 0;
  if (got >= want || (got > 0 && !node)) steps.push({ id: 'trail', title: 'Something new', detail: `${many(got, 'new activity').replace('activitys', 'activities')} done`, minutes: 0, size: want, state: 'done' });
  else if (node) steps.push({ id: 'trail', title: busy ? `Finish “${node.title}”` : node.title, detail: pile && !busy ? 'Not today: catch up on what is waiting first' : want > 1 ? `New on the trail, ${got} of ${want} done` : 'New on the trail', minutes: node.minutes, size: want, state: pile && !busy ? 'rest' : 'open' });
  if (w || did('words')) { const size = fit(w, 8, pile ? 25 : 15); steps.push({ id: 'words', title: 'Word recall', detail: did('words') ? 'Recalled' : `${many(w, 'word')} to bring back`, minutes: Math.ceil(size * 0.3), size, state: did('words') ? 'done' : 'open' }); }
  const must = steps.filter((x) => x.state !== 'rest'), open = must.filter((x) => x.state === 'open');
  // A lesson that was left half-way comes first: starting something else would drop it.
  return { steps, next: (busy ? open.find((x) => x.id === 'trail') : undefined) ?? open[0], done: must.length - open.length, total: must.length };
}
/** Marks a practice step as done for today. The new-lesson step is counted from finished activities instead. */
export const tick = (s: State, id: string, now: number): State['today'] => { const day = dayKey(now), old = s.today.day === day ? s.today.done : []; return (id === 'today' || id === 'words') && !old.includes(id) ? { day, done: [...old, id] } : s.today; };
