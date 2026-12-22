/** Lists every Spanish sentence the app can say, with its voice and file name. Run: npx vitest run --config scripts/voices/vitest.config.ts */
import { writeFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { allExercises, loadCourse, nodes, units, words } from '../../src/content';
import { EXAMS, loadExam } from '../../src/content/exams';
import { clipName, cutUp, sentences, soundsOf, voiceOf, type Part } from '../../src/media/clips';

it('writes the list', async () => {
  await loadCourse(); const out = new Map<string, { name: string; voice: string; text: string }>();
  const add = (l: Part[]) => cutUp(l).forEach((p) => { const text = p.text.replace(/\s+/g, ' ').trim(); if (!/\p{L}/u.test(text)) return; const voice = voiceOf(p), name = clipName(voice, text), old = out.get(name); if (old && old.text !== text) throw new Error(`two texts share a file name: ${old.text} / ${text}`); out.set(name, { name, voice, text }); });
  for (const w of words.values()) add([{ text: w.es }, { text: w.example.es }]);
  for (const n of nodes) if (n.story) add(n.story.map((l) => ({ text: l.es, who: l.who })));
  for (const u of units) for (const g of u.guide) add((g.examples ?? []).map((l) => ({ text: l.es, who: l.who })));
  for (const e of allExercises()) add(soundsOf(e));
  for (const l of EXAMS.filter((x) => !process.env.LEVELS || process.env.LEVELS.includes(x))) { const e = await loadExam(l); for (const t of e.listening.tasks) add(sentences(t.audio ?? [])); for (const t of [...e.writing.tasks, ...e.speaking.tasks]) { add(sentences(t.audio ?? [])); add((t.follow ?? []).map((text) => ({ text }))); } }
  add([{ text: 'Hola, ¿cómo estás? Vamos a la plaza.' }]);
  const list = [...out.values()]; expect(list.length).toBeGreaterThan(5000); writeFileSync('voices-list.json', JSON.stringify(list));
}, 120_000);
