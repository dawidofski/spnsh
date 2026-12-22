// @vitest-environment jsdom
import { act } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { getExercise, nodes, units, words } from '../content';
import { MODES } from '../engine/practice';
import { startPractice } from '../engine/session';
import { blank } from '../store/state';
import { exportBackup, importBackup } from '../store/storage';
import { backupDue } from './backup';
import { asText } from './disputes';
import { store } from '../store/store';
import { $, all, box, button, click, errors, mount, nav, playThrough, submit, type } from './harness';
import { openNode } from './player';

mount();
it('starts a new learner at the first activity after onboarding', () => {
  act(() => { store.update(() => blank()); }); nav('learn'); click(button('Start learning')); click(button('Travel')); click(button('Continue')); click(button('Continue')); click(button('Start at the beginning'));
  expect(location.hash).toBe('#/learn'); expect(store.state.profile.goals).toEqual(['Travel']); expect($('[aria-current=step]')?.id).toBe('n-f1.learn'); expect(all('.node')).toHaveLength(nodes.length);
});
it('saves a half-finished answer and comes back to the same question', () => {
  vi.useFakeTimers(); act(() => { store.update((s) => startPractice(s, 'x', 'Test', ['f1.ana.typeEs', 'f1.bye.typeEs'], Date.now())); }); nav('play'); type($<HTMLInputElement>('.typed input')!, 'Hola, me'); act(() => { vi.advanceTimersByTime(400); }); vi.useRealTimers();
  click($('[aria-label="Save and leave"]')); expect(location.hash).toBe('#/practice'); click(button('Resume Test')); expect($<HTMLInputElement>('.typed input')!.value).toBe('Hola, me');
});
it('explains a mistake, shows the rule and adds a second chance', () => {
  act(() => { store.update((s) => startPractice(s, 'x', 'Test', ['f1.ask.typeEs'], Date.now())); }); nav('play'); type($<HTMLInputElement>('.typed input')!, '¿Cómo te llamo?'); submit();
  expect($('.fb')?.textContent).toContain('llamas'); expect($('.fb')?.textContent).toContain('The rule'); submit(); expect($('.work')?.textContent).toContain('Same idea, new question');
});
it('lets the learner overrule the marking, which clears the mistake and the extra question', () => {
  act(() => { store.update((s) => startPractice(s, 'x', 'Test', ['f1.ask.typeEs', 'f1.ana.typeEs'], Date.now())); }); nav('play'); type($<HTMLInputElement>('.typed input')!, 'Dime tu nombre'); submit();
  expect(store.state.mistakes).toHaveLength(1); expect(store.state.session?.queue).toHaveLength(3); click(button('Mine was right too'));
  expect(store.state.mistakes).toEqual([]); expect(store.state.session?.queue).toHaveLength(2); expect(store.state.session?.results).toHaveLength(1); expect(store.state.totals).toMatchObject({ attempts: 1, good: 1 }); expect(button('Mine was right too')).toBeFalsy(); submit(); expect(store.state.session?.i).toBe(1);
  expect(store.state.disputes).toHaveLength(1); expect(store.state.disputes[0].given).not.toBe(''); expect(importBackup(exportBackup(store.state).text).state.disputes).toEqual(store.state.disputes); expect(asText(store.state.disputes)).toContain(store.state.disputes[0].given);
  click(button('I don’t know')); expect(button('Mine was right too')).toBeFalsy();
});
it('locks later activities, explains why and offers a skip test', () => {
  nav('learn'); click($('[id="n-f1.day"]')); expect($('dialog[open]')?.textContent).toContain('Finish “First words” first'); expect(all('dialog[open] button').filter((b) => b.textContent === 'Start')).toEqual([]); click($('dialog[open] [aria-label=Close]')); click($('[id="n-f3.learn"]')); click(button('Take the test')); expect(store.state.session?.mode).toBe('skip'); expect(playThrough()).toEqual([]); expect(store.state.skipped).toEqual(['f1', 'f2', 'f3']);
});
// Split so each part stays well inside the time limit as the course grows.
describe('opens without an error', () => {
  const visit = (list: string[]) => { for (const h of list) { nav(h); expect($('h1')?.textContent, h).toBeTruthy(); expect(box.textContent, h).not.toContain('could not be shown'); } };
  it('every screen and 30 words', () => visit(['practice', 'input', 'input/stories', 'input/talks', 'input/writing', 'words', 'profile', 'settings', 'backup', 'install', 'grammar', 'nowhere', ...[...words.keys()].slice(0, 30).map((w) => 'words/' + encodeURIComponent(w))]));
  it('every guide', () => visit(units.map((u) => 'guide/' + u.id)));
});
it('plays videos as a step inside the lesson, and lets the learner go on without them', () => {
  const v = units[0].media[0], open = () => { act(() => openNode(`f1.${v.at}`)); while (store.state.session && getExercise(store.state.session.queue[store.state.session.i].ex)?.id !== `f1.video-${v.id}`) submit(); };
  open(); expect(all('.poster')).toHaveLength(1); expect(button('Skip the video')).toBeTruthy(); expect($('iframe')).toBeFalsy(); submit(); expect(store.state.seenMedia).toEqual({}); expect(store.state.session?.nodeId).toBe(`f1.${v.at}`);
  act(() => { store.update((s) => ({ ...s, session: null })); }); open(); click(button('Play video')); expect($<HTMLIFrameElement>('iframe')?.src).toContain('youtube-nocookie.com/embed/' + v.id); expect(all('a[href*="youtu"]')).toEqual([]);
  click(button('Continue')); expect(store.state.seenMedia[v.id]).toBeTruthy(); expect($('iframe')).toBeFalsy(); expect(playThrough()).toEqual([]); expect(store.state.nodes[`f1.${v.at}`].done).toBe(1); expect(store.state.totals.attempts).toBeGreaterThan(0);
});
it('starts every practice mode', () => { act(() => { store.update((s) => ({ ...s, skipped: ['f1', 'f2', 'f3', 'f4'] })); }); for (const m of MODES.filter((x) => x.id !== 'mistakes')) { nav('practice'); click(all('.mode').find((b) => b.querySelector('b')?.textContent === m.name), m.name); expect(store.state.session?.mode, m.id).toBe(m.id); expect($('.item'), m.id).toBeTruthy(); if (m.seconds) expect($('[role=timer]')).toBeTruthy(); } });
it('leads through the whole daily plan with one button', () => {
  const old = { s: 1, due: Date.now() - 3_600_000, last: Date.now() - 86_400_000, n: 2, ok: 2, ind: 0, lap: 0, mods: {} };
  act(() => openNode(nodes[0].id)); playThrough(); // opens the first unit, so there is something to review
  act(() => { store.update((s) => ({ ...s, days: {}, concepts: Object.fromEntries(units[0].concepts.slice(0, 3).map((c) => [c, old])), words: Object.fromEntries(units[0].words.slice(0, 6).map((w) => [w.id, old])) })); });
  nav('learn'); expect($('.today')?.textContent).toContain('0 of 3'); click($('.today .btn')); expect(store.state.session?.mode).toBe('today'); expect(playThrough()).toEqual([]);
  expect($('.planline')?.textContent).toContain('1 of 3'); click(button('Next today: ' + nodes[1].title)); expect(store.state.session?.nodeId).toBe(nodes[1].id); expect(playThrough()).toEqual([]);
  click(button('Next today: Word recall')); expect(store.state.session?.mode).toBe('words'); expect(playThrough()).toEqual([]); expect($('.planline')?.textContent).toContain('That was today’s plan');
  nav('learn'); expect($('.today')?.textContent).toContain('Plan done'); expect(errors).toEqual([]);
});
it('has an ending for someone who finished every unit', () => {
  const before = store.state, done = { stars: 3, best: 1, at: Date.now(), plays: 1 };
  act(() => { store.update((s) => ({ ...s, session: null, skipped: units.map((u) => u.id), nodes: Object.fromEntries(nodes.map((n) => [n.id, { ...s.nodes[n.id], ...done }])) as typeof s.nodes })); });
  nav('learn'); expect($('.trailend')?.textContent).toContain('You have walked the whole trail'); nav('profile'); expect(document.body.textContent).not.toContain('working on A1'); nav('practice'); expect(errors).toEqual([]);
  act(() => { store.update(() => before); });
});
describe('backup screen', () => {
  const pick = async (text: string) => { const f = new File([text], 'x.json'); if (!f.text) f.text = async () => text; const el = $<HTMLInputElement>('input[type=file]')!; Object.defineProperty(el, 'files', { value: [f], configurable: true }); await act(async () => { el.dispatchEvent(new Event('change', { bubbles: true })); await new Promise((r) => setTimeout(r, 20)); }); };
  it('previews, restores and undoes', async () => {
    act(() => openNode('f1.learn')); playThrough(); const text = exportBackup(store.state).text; act(() => { store.update(() => ({ ...blank(), onboarded: true, bookmarks: ['f1.talk'] })); }); nav('backup');
    await pick(text); expect($('dialog[open]')?.textContent).toContain('1 in 1 unit'); expect(store.state.nodes).toEqual({}); click(button('Restore progress')); expect(store.state.nodes['f1.learn'].done).toBe(1); click(button('Undo the last')); click(button('Restore progress')); expect(store.state.bookmarks).toEqual(['f1.talk']);
  });
  it('reminds after a week with new work, and only then', () => {
    const s = { ...blank(0), onboarded: true, nodesSinceExport: 3 }, D = 86_400_000; expect(backupDue(s, 6 * D)).toBe(false); expect(backupDue(s, 8 * D)).toBe(true); expect(backupDue({ ...s, lastExport: 5 * D }, 8 * D)).toBe(false); expect(backupDue({ ...s, nodesSinceExport: 0 }, 8 * D)).toBe(false); expect(backupDue({ ...s, settings: { ...s.settings, remindEvery: 0 } }, 8 * D)).toBe(false);
    act(() => { store.update(() => ({ ...s, createdAt: Date.now() - 9 * D })); }); nav('learn'); expect($('.nudge')?.textContent).toContain('only in this browser'); click(button('Later')); expect($('.nudge')).toBeFalsy();
  });
  it('lists disputed answers and removes them', () => { act(() => { store.update(() => ({ ...blank(), onboarded: true, disputes: [{ ex: 'gone', given: 'la mesa roja', expected: 'la mesa', at: 1 }] })); }); nav('answers'); expect(document.body.textContent).toContain('la mesa roja'); click(button('Remove')); expect(store.state.disputes).toEqual([]); });
  it('rejects a damaged file and changes nothing', async () => { nav('backup'); const rev = store.state.rev; await pick(exportBackup(store.state).text.replace('"minutes":10', '"minutes":99')); expect($('[role=alert]')?.textContent).toContain('not changed'); expect(store.state.rev).toBe(rev); });
});
it('logged no interface errors', () => { expect(errors).toEqual([]); });
