// @vitest-environment jsdom
import { act } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { nodes, units, words } from '../content';
import { stopsOf } from '../engine/path';
import { MODES } from '../engine/practice';
import { startPractice } from '../engine/session';
import { blank } from '../store/state';
import { exportBackup } from '../store/storage';
import { store } from '../store/store';
import { $, all, box, button, click, errors, mount, nav, playThrough, submit, type } from './harness';
import { openNode } from './player';

mount();
it('starts a new learner at the first activity after onboarding', () => {
  act(() => { store.update(() => blank()); }); nav('learn'); click(button('Start learning')); click(button('Travel')); click(button('Continue')); click(button('Continue')); click(button('Start at the beginning'));
  expect(location.hash).toBe('#/learn'); expect(store.state.profile.goals).toEqual(['Travel']); expect($('[aria-current=step]')?.id).toBe('n-f1.learn'); expect(all('.node')).toHaveLength(nodes.length + units.reduce((n, u) => n + u.media.length, 0));
});
it('saves a half-finished answer and comes back to the same question', () => {
  vi.useFakeTimers(); act(() => { store.update((s) => startPractice(s, 'x', 'Test', ['f1.ana.typeEs', 'f1.bye.typeEs'], Date.now())); }); nav('play'); type($<HTMLInputElement>('.typed input')!, 'Hola, me'); act(() => { vi.advanceTimersByTime(400); }); vi.useRealTimers();
  click($('[aria-label="Save and leave"]')); expect(location.hash).toBe('#/practice'); click(button('Resume Test')); expect($<HTMLInputElement>('.typed input')!.value).toBe('Hola, me');
});
it('explains a mistake, shows the rule and adds a second chance', () => {
  act(() => { store.update((s) => startPractice(s, 'x', 'Test', ['f1.ask.typeEs'], Date.now())); }); nav('play'); type($<HTMLInputElement>('.typed input')!, '¿Cómo te llamo?'); submit();
  expect($('.fb')?.textContent).toContain('llamas'); expect($('.fb')?.textContent).toContain('The rule'); submit(); expect($('.work')?.textContent).toContain('Same idea, new question');
});
it('locks later activities, explains why and offers a skip test', () => {
  nav('learn'); click($('[id="n-f1.day"]')); expect($('dialog[open]')?.textContent).toContain('Finish “First words” first'); expect(button('Start')).toBeFalsy(); click($('dialog[open] [aria-label=Close]')); click($('[id="n-f3.learn"]')); click(button('Take the test')); expect(store.state.session?.mode).toBe('skip'); expect(playThrough()).toEqual([]); expect(store.state.skipped).toEqual(['f1', 'f2', 'f3']);
});
// Split so each part stays well inside the time limit as the course grows.
describe('opens without an error', () => {
  const visit = (list: string[]) => { for (const h of list) { nav(h); expect($('h1')?.textContent, h).toBeTruthy(); expect(box.textContent, h).not.toContain('could not be shown'); } };
  it('every screen and 30 words', () => visit(['practice', 'input', 'input/stories', 'input/talks', 'input/writing', 'words', 'profile', 'settings', 'backup', 'install', 'grammar', 'nowhere', ...[...words.keys()].slice(0, 30).map((w) => 'words/' + encodeURIComponent(w))]));
  it('every guide', () => visit(units.map((u) => 'guide/' + u.id)));
  it('every video', () => visit(units.flatMap((u) => u.media.map((m) => 'video/' + m.id))));
});
it('puts videos on the trail, plays them in the app and never lets them block the way', () => {
  const v = units[0].media[0], id = `[id="v-${v.id}"]`; nav('learn'); expect($(id)?.className).toContain('locked');
  const before = stopsOf(units[0]).slice(0, stopsOf(units[0]).findIndex((x) => x.v === v)).flatMap((x) => (x.n ? [x.n.id] : []));
  for (const n of before) { act(() => openNode(n)); expect(playThrough()).toEqual([]); }
  expect(button('Next: watch')?.getAttribute('href')).toBe('#/video/' + v.id); expect(button('Skip the video')).toBeTruthy();
  nav('learn'); expect($(id)?.className).toContain('available'); expect($('[aria-current=step]')?.id).toBe('n-' + units[0].nodes[before.length].id);
  nav('video/' + v.id); click(button('Play video')); expect($<HTMLIFrameElement>('iframe')?.src).toContain('youtube-nocookie.com/embed/' + v.id); expect(all('a[href*="youtu"]')).toEqual([]);
  click(button('Mark as watched')); expect(store.state.seenMedia[v.id]).toBeTruthy(); nav('learn'); expect($(id)?.className).toContain('done');
});
it('starts every practice mode', () => { act(() => { store.update((s) => ({ ...s, skipped: ['f1', 'f2', 'f3', 'f4'] })); }); for (const m of MODES.filter((x) => x.id !== 'mistakes')) { nav('practice'); click(all('.mode').find((b) => b.querySelector('b')?.textContent === m.name), m.name); expect(store.state.session?.mode, m.id).toBe(m.id); expect($('.item'), m.id).toBeTruthy(); if (m.seconds) expect($('[role=timer]')).toBeTruthy(); } });
describe('backup screen', () => {
  const pick = async (text: string) => { const f = new File([text], 'x.json'); if (!f.text) f.text = async () => text; const el = $<HTMLInputElement>('input[type=file]')!; Object.defineProperty(el, 'files', { value: [f], configurable: true }); await act(async () => { el.dispatchEvent(new Event('change', { bubbles: true })); await new Promise((r) => setTimeout(r, 20)); }); };
  it('previews, restores and undoes', async () => {
    act(() => openNode('f1.learn')); playThrough(); const text = exportBackup(store.state).text; act(() => { store.update(() => ({ ...blank(), onboarded: true, bookmarks: ['f1.talk'] })); }); nav('backup');
    await pick(text); expect($('dialog[open]')?.textContent).toContain('1 in 1 unit'); expect(store.state.nodes).toEqual({}); click(button('Restore progress')); expect(store.state.nodes['f1.learn'].done).toBe(1); click(button('Undo the last')); click(button('Restore progress')); expect(store.state.bookmarks).toEqual(['f1.talk']);
  });
  it('rejects a damaged file and changes nothing', async () => { nav('backup'); const rev = store.state.rev; await pick(exportBackup(store.state).text.replace('"minutes":10', '"minutes":99')); expect($('[role=alert]')?.textContent).toContain('not changed'); expect(store.state.rev).toBe(rev); });
});
it('logged no interface errors', () => { expect(errors).toEqual([]); });
