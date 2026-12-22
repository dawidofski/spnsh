/** The daily plan: what is due from earlier days, then something new, then speaking, then words. Worked out from the saved progress, so it fits every learner and every day. */
import { concepts, words } from '../content';
import { dayKey, type State } from '../store/state';
import type { PathNode } from '../types';
import { currentNode } from './path';

export type StepId = 'today' | 'trail' | 'speaking' | 'words';
export interface Step { id: StepId; title: string; detail: string; minutes: number; size: number; state: 'done' | 'open' | 'rest' }
export interface Plan { steps: Step[]; next?: Step; done: number; total: number }
/** With more than this waiting, the review sets grow and new lessons slow down to every other day. They never stop: a plan that only reviews keeps a learner in one place for months. */
export const PILE = { concepts: 25, words: 60 };

const fit = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));
/** Only items last practised before today. What a lesson taught an hour ago is due again soon, but must not make today's list grow. */
const waiting = (cards: State['concepts'], known: { has(id: string): boolean }, now: number) => { const today = dayKey(now); return Object.entries(cards).filter(([id, c]) => c.n > 0 && c.due <= now && dayKey(c.last) !== today && known.has(id)).length; };
export const newPerDay = (minutes: number) => (minutes >= 40 ? 3 : minutes >= 25 ? 2 : 1);
const many = (n: number, one: string) => `${n} ${one}${n === 1 ? '' : 's'}`;

export function planFor(s: State, now: number): Plan {
  const key = dayKey(now), done = s.today.day === key ? s.today.done : [], c = waiting(s.concepts, concepts, now), w = waiting(s.words, words, now), node: PathNode | undefined = currentNode(s);
  const steps: Step[] = [], did = (id: StepId) => done.includes(id), pile = c > PILE.concepts || w > PILE.words, fresh = !!s.days[dayKey(now - 86_400_000)]?.nodes, pause = pile && fresh;
  if (c || did('today')) { const size = fit(c, 8, pile ? 25 : 20); steps.push({ id: 'today', title: 'Today’s mix', detail: did('today') ? 'Reviewed' : `${many(c, 'topic')} to bring back`, minutes: Math.ceil(size * 0.4), size, state: did('today') ? 'done' : 'open' }); }
  const want = pile ? 1 : newPerDay(s.profile.minutes), got = s.days[key]?.nodes ?? 0, busy = !!node && s.session?.nodeId === node.id && s.session.results.length > 0;
  if (got >= want || (got > 0 && !node)) steps.push({ id: 'trail', title: 'Something new', detail: `${many(got, 'new activity').replace('activitys', 'activities')} done`, minutes: 0, size: want, state: 'done' });
  else if (node) steps.push({ id: 'trail', title: busy ? `Finish “${node.title}”` : node.title, detail: pause && !busy ? 'Tomorrow again: today you catch up' : want > 1 ? `New on the trail, ${got} of ${want} done` : 'New on the trail', minutes: node.minutes, size: want, state: pause && !busy ? 'rest' : 'open' });
  const talk = s.settings.speaking && s.profile.minutes >= 10 && Object.values(s.nodes).some((n) => n.done && dayKey(n.at) !== key);
  if (talk || did('speaking')) { const size = s.profile.minutes >= 40 ? 14 : s.profile.minutes >= 25 ? 10 : s.profile.minutes >= 15 ? 6 : 4; steps.push({ id: 'speaking', title: 'Say it aloud', detail: did('speaking') ? 'Spoken' : 'Sentences you know, then a short talk or conversation', minutes: Math.ceil(size * 0.4), size, state: did('speaking') ? 'done' : 'open' }); }
  if (w || did('words')) { const size = fit(w, 8, w > 30 ? (s.profile.minutes >= 40 ? 60 : 40) : 20); steps.push({ id: 'words', title: 'Word recall', detail: did('words') ? 'Recalled' : `${many(w, 'word')} to bring back`, minutes: Math.ceil(size * 0.3), size, state: did('words') ? 'done' : 'open' }); }
  const must = steps.filter((x) => x.state !== 'rest'), open = must.filter((x) => x.state === 'open');
  // A lesson that was left half-way comes first: starting something else would drop it.
  return { steps, next: (busy ? open.find((x) => x.id === 'trail') : undefined) ?? open[0], done: must.length - open.length, total: must.length };
}
/** Marks a practice step as done for today. The new-lesson step is counted from finished activities instead. */
export const tick = (s: State, id: string, now: number): State['today'] => { const day = dayKey(now), old = s.today.day === day ? s.today.done : []; return (id === 'today' || id === 'words' || id === 'speaking') && !old.includes(id) ? { day, done: [...old, id] } : s.today; };
