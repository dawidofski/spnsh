import { getUnit, nodes, units } from '../content';
import type { State } from '../store/state';
import type { MediaRef, PathNode, Unit } from '../types';
export type NodeState = 'locked' | 'available' | 'current' | 'progress' | 'done' | 'review' | 'skipped';

/** A stop on the trail: an activity or a video. Videos sit between activities but never count as progress and never block the way. */
export type Stop = { n: PathNode; v?: never } | { v: MediaRef; n?: never };
const laid = new Map<string, Stop[]>();
export function stopsOf(u: Unit): Stop[] {
  const have = laid.get(u.id); if (have) return have;
  const out = u.nodes.flatMap((n): Stop[] => [{ n }, ...u.media.filter((v) => `${u.id}.${v.at}` === n.id).map((v) => ({ v }))]);
  laid.set(u.id, out); return out;
}
/** The first unseen video directly after an activity, so the finish screen can lead to it. */
export function videoAfter(s: State, nodeId: string): MediaRef | undefined {
  const u = units.find((x) => x.nodes.some((n) => n.id === nodeId)); if (!u) return undefined;
  const l = stopsOf(u); let i = l.findIndex((x) => x.n?.id === nodeId) + 1;
  for (; l[i]?.v; i++) if (!s.seenMedia[l[i].v!.id]) return l[i].v;
  return undefined;
}
export const isDone = (s: State, id: string) => !!s.nodes[id]?.done;
const cleared = (s: State, n: PathNode) => isDone(s, n.id) || s.skipped.includes(n.unitId);
export const currentNode = (s: State): PathNode | undefined => nodes.find((n) => !cleared(s, n));
export function nodeState(s: State, n: PathNode, now = Date.now(), current = currentNode(s)): NodeState {
  if (s.session?.nodeId === n.id) return 'progress';
  if (isDone(s, n.id)) return dueInUnit(s, n.unitId, now) && n.type === 'review' ? 'review' : unitNeedsReview(s, n, now) ? 'review' : 'done';
  if (s.skipped.includes(n.unitId)) return 'skipped';
  return n.id === current?.id ? 'current' : 'locked';
}
export function videoState(s: State, u: Unit, v: MediaRef): NodeState {
  if (s.seenMedia[v.id]) return 'done';
  const l = stopsOf(u), before = l.slice(0, l.findIndex((x) => x.v === v)).reverse().find((x) => x.n)?.n;
  return !before || cleared(s, before) ? 'available' : 'locked';
}
export const dueInUnit = (s: State, unitId: string, now: number) => (getUnit(unitId)?.concepts ?? []).filter((c) => { const k = s.concepts[c]; return k && k.s >= 1 && k.due <= now; }).length;
/** Only the checkpoint shows "review due", so one tired concept does not turn a whole unit orange. */
const unitNeedsReview = (s: State, n: PathNode, now: number) => n.type === 'checkpoint' && dueInUnit(s, n.unitId, now) > 0;
export const lockedReason = (s: State, n: PathNode) => { const c = currentNode(s); if (!c) return ''; const u = getUnit(c.unitId)!; return u.id === n.unitId ? `Finish “${c.title}” first.` : `Finish “${u.title}” first, or pass this unit’s checkpoint to skip ahead.`; };
export const unitProgress = (s: State, unitId: string) => { const u = getUnit(unitId)!; const d = u.nodes.filter((n) => isDone(s, n.id)).length; return { done: d, total: u.nodes.length, skipped: s.skipped.includes(unitId) }; };
export const openedUnits = (s: State) => units.filter((u) => s.skipped.includes(u.id) || u.nodes.some((n) => isDone(s, n.id)));
/** Passing a later checkpoint clears the units before it without pretending they were completed. */
export function skipTo(s: State, unitId: string, includeSelf: boolean): string[] {
  const i = units.findIndex((u) => u.id === unitId); const upto = units.slice(0, includeSelf ? i + 1 : i);
  return [...new Set([...s.skipped, ...upto.filter((u) => u.nodes.some((n) => !isDone(s, n.id))).map((u) => u.id)])];
}
