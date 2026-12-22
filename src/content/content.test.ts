/** Publication gate: every unit must pass this before it can ship. */
import { mkdirSync, writeFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import f from './pack-foundation';
import a from './pack-a1';
import a2 from './pack-a2';
import b1 from './pack-b1';
import b2 from './pack-b2';
import c1 from './pack-c1';
import c2 from './pack-c2';
import { compile, expand, NAMES, type UnitSrc } from './dsl';
import { gradeGaps, gradeText, gradeTiles, isGood } from '../engine/grade';
import { ART } from '../media/art-names';
import type { Exercise, Option } from '../types';

/** DRAFT=a2-c checks units/a2-c.ts on top of the published course, before it is added to a pack. */
const drafts = (process.env.DRAFT ?? '').split(',').filter(Boolean);
const draft = (await Promise.all(drafts.map((d) => import(`./units/${d}.ts`)))).flatMap((m: Record<string, UnitSrc>) => Object.values(m).map(compile));
const units = [...f, ...a, ...a2, ...b1, ...b2, ...c1, ...c2, ...draft], exs = units.flatMap((u) => u.exercises), concepts = units.flatMap((u) => u.concepts);
const bad: string[] = []; const flag = (e: { id: string }, m: string) => bad.push(`${e.id}: ${m}`);
const key = (o: Option) => o.t ?? o.img ?? o.audio;
describe('published course', () => {
  it('has unique ids and valid concepts without cycles', () => {
    expect(new Set(exs.map((e) => e.id)).size).toBe(exs.length); expect(new Set(concepts.map((c) => c.id)).size).toBe(concepts.length);
    const seen = new Set<string>(); for (const c of concepts) { for (const p of c.prereqs) if (!seen.has(p)) flag(c, `prerequisite ${p} is not taught earlier`); seen.add(c.id); }
    for (const e of exs) if (e.concept && !seen.has(e.concept)) flag(e, `unknown concept ${e.concept}`); else if (!e.concept && e.kind !== 'teach') flag(e, 'no concept');
    for (const u of units) for (const n of u.unit.nodes) for (const id of n.exercises) if (!exs.some((e) => e.id === id)) flag(n, `missing ${id}`);
    expect(bad).toEqual([]);
  });
  it('every item can be answered and does not give itself away', () => {
    for (const e of exs) check(e); expect(bad).toEqual([]);
  });
  it('expands short forms of accepted answers', () => {
    expect(expand('[Volveremos/Regresaremos] en [/el ]verano.')).toEqual(['Volveremos en verano.', 'Volveremos en el verano.', 'Regresaremos en verano.', 'Regresaremos en el verano.']);
    expect(expand('Hola.')).toEqual(['Hola.']); expect(() => expand('[el] libro')).toThrow();
  });
  it('units have enough varied activities', () => {
    for (const { unit: u } of units) {
      if (u.nodes.length < 5) flag(u, 'too few activities'); if (u.nodes.at(-1)!.type !== 'checkpoint') flag(u, 'no checkpoint'); if (!u.refs.length) flag(u, 'no sources');
      for (const n of u.nodes) {
        const es = n.exercises.map((id) => exs.find((e) => e.id === id)!).filter((e) => e.kind !== 'teach');
        if (es.length < 2 || es.length > 12) flag(n, `${es.length} exercises`); if (es.length > 4 && new Set(es.map((e) => e.kind)).size < 3) flag(n, 'not varied');
        if (n.type === 'checkpoint') { if (es.length < 8) flag(n, 'short checkpoint'); if (es.filter((e) => ['typed', 'speak', 'write', 'dialog'].includes(e.kind)).length < 3) flag(n, 'too little production'); }
      }
    }
    expect(bad).toEqual([]);
  });
  it('puts every video inside a real lesson, once, and never in the checkpoint', () => {
    const all = units.flatMap(({ unit: u }) => u.media.map((v) => ({ u, v })));
    expect(all.filter(({ u, v }) => !u.nodes.slice(0, -1).some((n) => n.id === `${u.id}.${v.at}`)).map(({ v }) => v.id)).toEqual([]);
    expect(all.filter(({ u, v }) => !u.nodes.find((n) => n.id === `${u.id}.${v.at}`)?.exercises.includes(`${u.id}.video-${v.id}`)).map(({ v }) => v.id)).toEqual([]);
    expect(new Set(all.map(({ v }) => v.id)).size).toBe(all.length); expect(all.filter(({ v }) => !/^[\w-]{11}$/.test(v.id) || v.seconds > 900 || v.topic.length > 34).map(({ v }) => v.topic)).toEqual([]);
    expect(units.filter(({ unit: u }) => !u.media.length).map(({ unit: u }) => u.id)).toEqual([]);
  });
  it('shows nouns with the right article', () => {
    const back = (w: string) => { const e = exs.find((x) => x.kind === 'typed' && x.id.endsWith(`.w-${w}.one`)); return e?.kind === 'typed' ? e.answers[1] : ''; };
    expect(['gafas', 'vacaciones', 'agua', 'hambre', 'mapa', 'foto'].map(back)).toEqual(['las gafas', 'las vacaciones', 'el agua', 'el hambre', 'el mapa', 'la foto']);
  });
  it('never asks for a Spanish word the learner has not met', () => {
    const cut = (t: string) => t.toLowerCase().split(/[^\p{L}]+/u).filter((w) => w.length > 2), seen = new Set<string>(), say = (x: unknown): void => { if (typeof x === 'string') cut(x).forEach((w) => seen.add(w)); else if (x && typeof x === 'object') Object.values(x).forEach(say); };
    const names = new Set(cut([...NAMES].join(' '))), late: string[] = [];
    for (const { unit: u } of units) for (const n of u.nodes) { say(n.story ?? []); for (const id of n.exercises) {
      const e = exs.find((x) => x.id === id)!, want = e.kind === 'typed' && e.lang === 'es' ? e.answers[0] : e.kind === 'speak' && !e.open && !e.stim?.text ? e.sample : e.kind === 'gaps' && e.mode === 'type' ? e.parts.map((p) => (typeof p === 'string' ? '' : p.answers[0])).join(' ') : '';
      const stem = (w: string) => w.slice(0, Math.max(3, Math.min(5, w.length - 3))), known = (w: string) => [...seen].some((k) => k.startsWith(stem(w))); // applying a rule to a known stem is the point of many items
      const shown = JSON.stringify([e.stim ?? '', e.prompt, e.hint ?? '']).toLowerCase(), miss = cut(want).filter((w) => !seen.has(w) && !names.has(w) && !shown.includes(stem(w)) && !known(w)); if (miss.length) late.push(`${id}: ${miss.join(', ')}`);
      say(e);
    } }
    expect(late).toEqual([]);
  });
  it('covers every catalog activity 1–122 and writes the coverage report', () => {
    const by = new Map<number, Exercise[]>(); for (const e of exs) if (e.type) by.set(e.type, [...(by.get(e.type) ?? []), e]);
    const onPath = new Set(units.flatMap((u) => u.unit.nodes.flatMap((n) => n.exercises)));
    const missing = Array.from({ length: 122 }, (_, i) => i + 1).filter((t) => !by.get(t)?.some((e) => onPath.has(e.id)));
    expect(missing).toEqual([]); if (drafts.length) return;
    mkdirSync('docs', { recursive: true });
    const tally = (f: (e: Exercise) => string | number) => exs.filter((e) => e.type).reduce<Record<string, number>>((m, e) => ({ ...m, [f(e)]: (m[f(e)] ?? 0) + 1 }), {});
    writeFileSync('docs/coverage.json', JSON.stringify({
      bySkill: tally((e) => e.mod), byDifficulty: tally((e) => e.diff), bySection: tally((e) => units.find((u) => u.unit.id === e.unitId)!.unit.section),
      units: units.map(({ unit: u, exercises: x }) => ({ id: u.id, title: u.title, activities: u.nodes.length, exercises: x.filter((e) => e.type).length, words: u.words.length, videos: u.media.length, sources: u.refs.map((r) => `${r.src}, ${r.loc}`) })),
      concepts: concepts.map((c) => ({ id: c.id, name: c.name, introduced: c.unit, needs: c.prereqs, usedBy: concepts.filter((o) => o.prereqs.includes(c.id)).map((o) => `${o.unit} ${o.id}`) })),
      totals: { units: units.length, nodes: units.reduce((n, u) => n + u.unit.nodes.length, 0), exercises: exs.filter((e) => e.type).length, onPath: onPath.size, words: units.reduce((n, u) => n + u.unit.words.length, 0), concepts: concepts.length },
      catalog: Object.fromEntries([...by].sort((x, y) => x[0] - y[0]).map(([t, es]) => [t, { mechanic: [...new Set(es.map((e) => e.kind))].join(', '), items: es.length, sample: es.find((e) => onPath.has(e.id))?.id ?? es[0].id }])),
    }, null, 1));
  });
});
function check(e: Exercise) {
  const text = JSON.stringify(e); if (/undefined|\{\w|TODO/.test(text.replace(/"\w+":\{/g, ''))) flag(e, 'template residue');
  if (e.stim?.image && !ART.has(e.stim.image)) flag(e, `no picture ${e.stim.image}`);
  const opts = (o: Option[]) => { if (new Set(o.map(key)).size !== o.length) flag(e, 'duplicate options'); o.forEach((x) => { if (x.img && !ART.has(x.img)) flag(e, `no picture ${x.img}`); }); };
  if (e.kind === 'choice') { opts(e.options); if (e.options.filter((o) => o.ok).length !== 1) flag(e, 'needs exactly one answer'); }
  if (e.kind === 'multi') { opts(e.options); if (e.options.every((o) => o.ok)) flag(e, 'no distractors'); }
  if (e.kind === 'typed') for (const a of e.answers) if (gradeText(a, e.answers, e).verdict !== 'correct') flag(e, `rejects ${a}`);
  if (e.kind === 'typed' && e.stim?.text && e.lang === e.stim.lang && e.type !== 82 && e.answers.some((a) => gradeText(a, [e.stim!.text!], e).verdict === 'correct')) flag(e, 'answer is shown');
  if (e.kind === 'tiles') { const n = e.answers[0].replace(/[¿?¡!.,;:]/g, '').split(/\s+/).length, t = e.tiles.slice(0, Math.max(1, e.type === 90 ? Math.ceil(n / 2) : n)); if (gradeTiles(t, e.answers, e.lang).verdict !== 'correct') flag(e, `tiles cannot build it: ${t}`); if (e.tiles.length < 2) flag(e, 'one tile'); }
  if (e.kind === 'gaps') {
    const g = e.parts.filter((p) => typeof p !== 'string'); if (!g.length) flag(e, 'no gap'); if (gradeGaps(e, g.map((x) => x.answers[0])).verdict !== 'correct') flag(e, 'rejects its answer');
    if (e.mode !== 'type') g.forEach((x, i) => (x.options ?? (e.mode === 'bank' ? [] : ['?'])).forEach((o) => { if (o === '?') flag(e, 'no options'); else if (!x.answers.includes(o)) { const v = g.map((y) => y.answers[0]); v[i] = o; if (isGood(gradeGaps(e, v).verdict)) flag(e, `accepts wrong ${o}`); } }));
  }
  if (e.kind === 'match') { if (new Set(e.pairs.map((p) => p.b.t)).size !== e.pairs.length) flag(e, 'ambiguous pair'); if (e.pairs.length < 4) flag(e, 'too few pairs'); e.pairs.forEach((p) => { if (p.a.img && !ART.has(p.a.img)) flag(e, `no picture ${p.a.img}`); }); }
  if (e.kind === 'tap' && e.sentence.split(/\s+/).filter((w) => w.replace(/[^\p{L}]/gu, '') === e.target).length !== 1) flag(e, 'target must appear once');
  if (e.kind === 'dialog') {
    const st = e.states, reach = new Set<string>(); const go = (k: string) => { if (reach.has(k)) return; reach.add(k); const s = st[k]; if (!s) { flag(e, `missing state ${k}`); return; } if (!s.end && !s.options && !s.ask) flag(e, `dead end ${k}`); s.options?.forEach((o) => go(o.next)); if (s.ask) { go(s.ask.next); if (!s.ask.need.every((g) => g.length)) flag(e, 'empty need'); } }; go(e.start);
    if (reach.size !== Object.keys(st).length) flag(e, 'unreachable state');
  }
  if (e.kind === 'write' && e.sample.split(/\s+/).length < e.minWords) flag(e, 'sample shorter than minimum');
}
