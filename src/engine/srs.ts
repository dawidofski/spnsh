/** Transparent interval scheduler. Only independent, on-time recall moves an item up. */
import type { Modality, Verdict } from '../types';
export interface Card {
  /** stage index into STEPS */ s: number; due: number; last: number; n: number; ok: number;
  /** successful recalls without help after a delay */ ind: number; lap: number; mods: Partial<Record<Modality, number>>;
}
const MIN = 60_000, DAY = 86_400_000;
export const STEPS = [10 * MIN, DAY, 3 * DAY, 7 * DAY, 14 * DAY, 30 * DAY, 60 * DAY, 120 * DAY];
export const newCard = (now: number): Card => ({ s: 0, due: now + STEPS[0], last: now, n: 0, ok: 0, ind: 0, lap: 0, mods: {} });

export function review(card: Card | undefined, v: Verdict, assisted: boolean, mod: Modality, nowIn: number): Card {
  const c: Card = card ? { ...card, mods: { ...card.mods } } : newCard(nowIn);
  if (v === 'skipped') return c;
  const now = Math.max(nowIn, c.last); // a clock set backwards must not create odd intervals
  const wasDue = !card || now >= c.due;
  c.n++; c.last = now;
  const good = v === 'correct' || v === 'minor' || v === 'self-good';
  if (!good) {
    c.lap++; c.s = Math.max(0, c.s - 2); c.due = now + STEPS[0];
    return c;
  }
  c.ok++;
  if (assisted) { c.due = Math.min(c.due, now + DAY); if (c.due <= now) c.due = now + STEPS[Math.min(c.s, 1)]; return c; }
  // Self-graded answers are weaker evidence: they keep the item alive but do not count as proof.
  if (v !== 'self-good') c.mods[mod] = (c.mods[mod] ?? 0) + 1;
  if (wasDue) {
    if (card && v !== 'self-good' && c.s >= 1) c.ind++;
    c.s = Math.min(STEPS.length - 1, c.s + (card ? 1 : 0));
    c.due = now + STEPS[c.s];
  }
  return c;
}
export type Mastery = 'New' | 'Learning' | 'Practicing' | 'Retained' | 'Needs review';
export function mastery(c: Card | undefined, now: number): Mastery {
  if (!c || !c.n) return 'New';
  if (now >= c.due && c.s >= 1) return 'Needs review';
  const produced = (c.mods.writing ?? 0) + (c.mods.speaking ?? 0) + (c.mods.grammar ?? 0);
  if (c.s >= 4 && c.ind >= 2 && Object.keys(c.mods).length >= 2 && produced > 0) return 'Retained';
  return c.s >= 2 ? 'Practicing' : 'Learning';
}
/** Higher means more urgent. */
export const urgency = (c: Card, now: number) => (now - c.due) / STEPS[c.s] + c.lap * 0.5;
