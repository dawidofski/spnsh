// @vitest-environment jsdom
import { act } from 'react';
import { describe, expect, it } from 'vitest';
import { EXAMS, loadExam } from '../content/exams';
import { blank } from '../store/state';
import { store } from '../store/store';
import { $, all, box, button, click, errors, mount, nav, type } from './harness';

mount();
const open = async (h: string) => { nav(h); await act(async () => { await loadExam(EXAMS[0]); await new Promise((r) => setTimeout(r, 30)); }); };
const now = (id: string) => store.state.exams[id];
describe.each(EXAMS)('exam %s in the app', (l) => {
  it('goes through all four papers, from the first question to the verdict', async () => {
    const e = await loadExam(l); act(() => { store.update((s) => ({ ...blank(), onboarded: true, rev: s.rev })); });
    await open('exam/' + l); expect($('h1')?.textContent).toContain(l.toUpperCase()); expect(all('.papers a')).toHaveLength(4);
    for (const p of ['reading', 'listening'] as const) {
      await open(`exam/${l}/${p}`); click(button('Start the clock')); const id = `${l}.${p}`;
      e[p].tasks.forEach((t, n) => {
        expect(all('.qs > li'), t.key).toHaveLength(t.items.length); expect(box.textContent).not.toContain(t.items[0].why);
        t.items.forEach((q, i) => { const li = all('.qs > li')[i]; if (t.list) { const sel = li.querySelector('select')!; act(() => { sel.value = String(q.right); sel.dispatchEvent(new Event('change', { bubbles: true })); }); } else click(li.querySelectorAll('input')[q.right]); });
        if (n < e[p].tasks.length - 1) click(button('Next task'));
      });
      click(button('Hand in')); expect($('dialog[open]')?.textContent).toContain('Every question has an answer'); click(button('Yes, hand in')); expect(now(id)).toMatchObject({ phase: 'done', score: 25 }); expect(box.textContent).toContain(e[p].tasks[0].items[0].why); expect(box.textContent).toContain('25 of 25 points');
    }
    for (const p of ['writing', 'speaking'] as const) {
      await open(`exam/${l}/${p}`); click(button('Start the clock')); const id = `${l}.${p}`;
      e[p].tasks.forEach((t, n) => { expect(box.textContent).not.toContain('One good answer'); if (t.other) { const at = all('.work > div')[n], opt = (k: number) => click(at.querySelectorAll('.pick button')[k]); opt(1); expect(at.textContent).toContain(t.other.prompt.split('\n')[0]); opt(0); expect(at.textContent).toContain(t.prompt.split('\n')[0]); } for (const [x, b] of [[t.reveal, 'I have answered'], [t.follow?.[0], 'I have finished']] as const) if (x) { const at = all('.work > div')[n]; expect(at.textContent).not.toContain(x.split('\n')[0]); click([...at.querySelectorAll('button')].find((q) => q.textContent?.startsWith(b))); expect(at.textContent).toContain(x.split('\n')[0]); } if (t.words) type(all('textarea')[n] as HTMLTextAreaElement, t.sample); if (n < e[p].tasks.length - 1) click(button('Next task')); });
      click(button('Hand in')); click(button('Yes, hand in')); expect(now(id)).toMatchObject({ phase: 'check', task: 0 }); if (p === 'writing') expect(now(id).ans[e.writing.tasks[1].key]).toBe(e.writing.tasks[1].sample);
      e[p].tasks.map((t) => t.key).forEach((k, n) => { const at = all('.work > div')[n]; expect(at.hidden, k).toBe(false); expect(at.textContent).toContain('One good answer'); at.querySelectorAll<HTMLInputElement>('.tick input').forEach((x) => click(x)); if (n < e[p].tasks.length - 1) click(button('Next task')); });
      click(button('Save my score')); click(button('Save it')); expect(now(id)).toMatchObject({ phase: 'done', score: 25 });
    }
    await open('exam/' + l); expect(box.textContent).toContain('above the line in every part'); expect(errors).toEqual([]);
  });
});
it.runIf(EXAMS.length)('keeps half a paper, and offers the words of a recording when it cannot be heard', async () => {
  const l = EXAMS[0], e = await loadExam(l); act(() => { store.update((s) => ({ ...blank(), onboarded: true, rev: s.rev })); });
  await open(`exam/${l}/writing`); click(button('Start the clock')); type($<HTMLTextAreaElement>('textarea')!, 'Hola, Ana'); click($('[aria-label="Save and leave"]')); expect(location.hash).toBe('#/exam/' + l); expect(now(l + '.writing').ans[e.writing.tasks[0].key]).toBe('Hola, Ana');
  await open(`exam/${l}/writing`); expect($<HTMLTextAreaElement>('textarea')!.value).toBe('Hola, Ana');
  act(() => { store.update((s) => ({ ...s, settings: { ...s.settings, listening: false } })); }); await open(`exam/${l}/listening`); click(button('Start the clock')); expect(button('Read the recording instead')).toBeTruthy(); expect($('.script')).toBeFalsy(); click(button('Read the recording instead')); expect($('.script')?.textContent).toContain(e.listening.tasks[0].audio![0].text);
  nav('practice'); expect(box.textContent).toContain('Practice exams'); await open('exam/zz'); expect(box.textContent).toContain('no such exam'); expect(errors).toEqual([]);
});
