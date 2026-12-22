/** Test helpers that work the real interface through its controls. */
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterAll, beforeAll, beforeEach, expect, it, vi } from 'vitest';
import { getExercise, loadCourse, nodes, units } from '../content';
import { orderOf, solve, tapWords, type DialogValue } from '../engine/evaluate';
import { blank } from '../store/state';
import { store } from '../store/store';
import type { Exercise, SectionId } from '../types';
import { App } from './app';
import { openNode } from './player';
import { go } from './router';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
let root: Root; export let box: HTMLElement; export const errors: unknown[] = [];
export const $ = <T extends HTMLElement = HTMLElement>(q: string) => box.querySelector<T>(q);
export const all = (q: string) => [...box.querySelectorAll<HTMLElement>(q)];
export const click = (el: Element | null | undefined, what = 'element') => { if (!el) throw new Error(`missing ${what} on ${location.hash}: ${box.textContent?.slice(0, 300)}`); act(() => (el as HTMLElement).click()); };
export const button = (t: string) => all('button, a').find((b) => b.textContent?.trim().startsWith(t));
export const type = (el: HTMLInputElement | HTMLTextAreaElement, s: string) => act(() => { const d = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value')!; d.set!.call(el, s); el.dispatchEvent(new Event('input', { bubbles: true })); });
export const nav = (h: string) => act(() => go(h));

function answer(ex: Exercise, seed: string) {
  const v = solve(ex);
  switch (ex.kind) {
    case 'teach': break;
    case 'choice': click(all('[role=radio]')[orderOf(ex.options.length, seed + ex.id, ex.fixed).indexOf(v as number)], ex.id); break;
    case 'multi': { const o = orderOf(ex.options.length, seed + ex.id); (v as number[]).forEach((i) => click(all('[role=checkbox]')[o.indexOf(i)], ex.id)); break; }
    case 'tiles': (v as number[]).forEach((i) => click($(`[data-i="${i}"]`), ex.id)); break;
    case 'typed': type($<HTMLInputElement>('.typed input')!, v as string); break;
    case 'gaps': if (ex.mode === 'type') all('.gapin').forEach((el, i) => type(el as HTMLInputElement, (v as string[])[i])); else (v as string[]).forEach((x, i) => { click(all('.gap')[i], ex.id); const pool = ex.mode === 'bank' ? ex.bank! : (ex.parts.filter((p) => typeof p !== 'string')[i].options ?? []); const o = orderOf(pool.length, seed + ex.id + (ex.mode === 'bank' ? '' : i)); click(all('.bank .tile')[o.indexOf(pool.indexOf(x))], ex.id); }); break;
    case 'match': for (let i = 0; i < ex.pairs.length; i++) { const cols = all('.match > div'), done = () => ex.pairs.map((_, k) => k).filter((k) => k >= i), live = ex.continuous ? done().slice(0, 5) : ex.pairs.map((_, k) => k); for (const [n, c] of [[0, 'a'], [1, 'b']] as const) { const o = orderOf(ex.pairs.length, seed + ex.id + c).filter((k) => live.includes(k)); click(cols[n].querySelectorAll('button')[o.indexOf(i)], ex.id); } } return;
    case 'tap': click(all('.tap button')[v as number] ?? tapWords(ex.sentence)[0] as never, ex.id); break;
    case 'speak': click(button('I said it')); click(button('Mine was close')); return;
    case 'flash': click(button('Show the answer')); click(button('I knew it')); return;
    case 'write': type($<HTMLTextAreaElement>('textarea')!, ex.sample); click(button('Compare')); click(button('It does the job')); return;
    case 'dialog': { let at = (v as DialogValue).log.length >= 0 ? ex.start : ''; for (let g = 0; g < 40 && ex.states[at].end === undefined; g++) { const s = ex.states[at]; if (s.ask) { type($<HTMLInputElement>('.dialog input')!, s.ask.sample); click(button('Send')); at = s.ask.next; } else { const o = s.options!.find((x) => x.ok) ?? s.options![0]; click(all('.dialog .opt').find((b) => b.textContent === o.es), ex.id); at = o.next; } } return; }
  }
}
export const submit = () => act(() => $('form.item')!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })));
export function playThrough(): string[] {
  const bad: string[] = [];
  if (button('Go to the questions')) click(button('Go to the questions'));
  for (let g = 0; g < 60 && store.state.session; g++) {
    const s = store.state.session, ex = getExercise(s.queue[s.i].ex)!; answer(ex, s.seed);
    if (ex.kind === 'teach') { submit(); continue; }
    if (!store.state.session || store.state.session.results.length === s.i) submit();
    const r = store.state.session!.results[s.i]; if (!r || !['correct', 'self-good'].includes(r.v)) bad.push(`${ex.id}: ${r?.v ?? 'no result'}`);
    submit();
  }
  return bad;
}
export function mount() {
  beforeAll(async () => {
    HTMLDialogElement.prototype.showModal = function () { this.open = true; }; HTMLDialogElement.prototype.close = function () { this.open = false; this.dispatchEvent(new Event('close')); };
    Element.prototype.scrollIntoView = () => undefined; window.scrollTo = () => undefined; vi.stubGlobal('requestAnimationFrame', (f: FrameRequestCallback) => { f(0); return 0; });
    vi.spyOn(console, 'error').mockImplementation((...a) => { errors.push(a.map(String).join(' ').slice(0, 300)); });
    await loadCourse(); box = document.createElement('div'); document.body.append(box); root = createRoot(box); await act(async () => { root.render(<App />); });
  });
  beforeEach(() => { act(() => { store.update(() => ({ ...blank(), onboarded: true })); }); });
  afterAll(() => { act(() => root.unmount()); });
}
/** Every activity of a section, first to last. Sections run as separate files so they can run side by side. */
/** Large levels are split into parts (0-based) so that each test file stays short and they run side by side. */
export const playSection = (id: SectionId, part = 0, of = 1) => it(`plays every ${id} activity through the interface (part ${part + 1} of ${of})`, () => {
  const own = units.filter((u) => u.section === id), size = Math.ceil(own.length / of), mine = new Set(own.slice(part * size, (part + 1) * size).map((u) => u.id)); expect(mine.size).toBeGreaterThan(0);
  const bad: string[] = [];
  for (const n of nodes.filter((x) => mine.has(x.unitId))) { act(() => openNode(n.id)); bad.push(...playThrough()); if (!store.state.nodes[n.id]?.done) bad.push(n.id + ' not completed'); expect(location.hash).toBe('#/done'); }
  expect(bad).toEqual([]); expect(errors).toEqual([]);
}, 120_000);
