/**
 * Compact authoring format. A unit is written as words, sentences and hand-made items;
 * compile() turns it into exercises with stable IDs of the form unit.key.operation.
 * See docs/AUTHORING.md for the full reference.
 */
import type { Concept, DialogState, ErrorTag, Exercise, Gap, GuideSection, Line, MediaRef, Modality, NodeType, Option, PathNode, SectionId, Side, SourceRef, Stim, Unit, Word } from '../types';
import { shuffle } from '../engine/rand';

type Draft = Exercise extends infer E ? (E extends Exercise ? Omit<E, 'id' | 'unitId'> : never) : never;
type Extra = { stim?: Stim; why?: string; hint?: string; diff?: 1 | 2 | 3 | 4 | 5; tag?: ErrorTag; mod?: Modality; prompt?: string };
/** "[Volveremos/Regresaremos] en [/el ]verano" → every combination, the first of each group first. An empty choice makes a word optional. */
export const expand = (s: string): string[] => {
  if (!s.includes('[')) return [neat(s)];
  const parts = s.split(/\[([^[\]]*)\]/); // text, group, text, group, … text
  if (parts.some((p, i) => i % 2 === 0 && /[[\]]/.test(p))) return nested(s);
  let out = [parts[0]];
  for (let i = 1; i < parts.length; i += 2) {
    if (!parts[i].includes('/')) throw new Error(`A group needs at least two choices: [${parts[i]}]`);
    const next: string[] = [], tail = parts[i + 1], choices = parts[i].split('/'); for (const head of out) for (const c of choices) next.push(head + c + tail); out = next;
  }
  return out.map(neat);
};
const neat = (s: string) => (/\s\s|[^\S ]|\s[.,;:?!]|^\s|\s$/.test(s) ? s.replace(/\s+/g, ' ').replace(/ ([.,;:?!])/g, '$1').trim() : s);
/** A group inside a group: the inner one is written out first. */
const nested = (s: string): string[] => {
  const m = /\[([^[\]]*)\]/.exec(s); if (!m) return [neat(s)];
  if (!m[1].includes('/')) throw new Error(`A group needs at least two choices: ${m[0]}`);
  return m[1].split('/').flatMap((c) => nested(s.slice(0, m.index) + c + s.slice(m.index + m[0].length)));
};
/** One unit asks for the same answers and words many times while it is built. Emptied after each unit. */
const seenAlts = new Map<string, string[]>(), seenWords = new Map<string, Set<string>>();
const alts = (s: string): string[] => {
  const before = seenAlts.get(s); if (before) return [...before];
  const out = [...new Set(s.split(' / ').flatMap(expand).filter(Boolean))]; if (out.length > 300) throw new Error(`${out.length} accepted answers, use fewer groups: ${s.slice(0, 80)}`);
  seenAlts.set(s, out); return [...out];
};
export const es = (text: string): Stim => ({ text, lang: 'es', audio: text });
export const en = (text: string): Stim => ({ text, lang: 'en' });
export const hear = (audio: string): Stim => ({ audio });
export const pic = (image: string): Stim => ({ image });
export const read = (passage: string): Stim => ({ passage });
/** "Ana: Hola. = Hi." lines separated by newlines */
export const lines = (s: string): Line[] => s.trim().split('\n').map((l) => {
  const m = /^\s*(?:([^:=]{1,14}):\s)?([^=]+?)(?:\s*=\s*(.+))?$/.exec(l); if (!m) throw new Error('Bad line: ' + l);
  return { ...(m[1] ? { who: m[1].trim() } : {}), es: m[2].trim(), ...(m[3] ? { en: m[3].trim() } : {}) };
});
export const talk = (s: string, hidden = false): Stim => ({ dialogue: lines(s), hidden });

const opt = (s: string): Option => {
  let t = s.trim(); const ok = t.endsWith('*'); if (ok) t = t.slice(0, -1).trim();
  let why: string | undefined; const h = t.indexOf(' # '); if (h > 0) { why = t.slice(h + 3); t = t.slice(0, h); }
  const base = t.startsWith('img:') ? { img: t.slice(4) } : t.startsWith('audio:') ? { audio: t.slice(6) } : { t };
  return { ...base, ...(ok ? { ok } : {}), ...(why ? { why } : {}) };
};
const b = (type: number, concept: string, mod: Modality, prompt: string, x: Extra, diff: 1 | 2 | 3 | 4 | 5 = 2) =>
  ({ type, concept, mod: x.mod ?? mod, prompt, diff: x.diff ?? diff, ...(x.stim ? { stim: x.stim } : {}), ...(x.why ? { why: x.why } : {}), ...(x.hint ? { hint: x.hint } : {}), ...(x.tag ? { tag: x.tag } : {}) });
/** single choice: options separated by " / ", the right one ends in "*" */
export const ch = (type: number, concept: string, mod: Modality, prompt: string, options: string, x: Extra & { fixed?: boolean; lang?: 'es' | 'en' } = {}): Draft => {
  const o = alts(options).map(opt); const n = o.filter((q) => q.ok).length;
  const base = b(type, concept, mod, prompt, x);
  return (n > 1 ? { ...base, kind: 'multi', options: o } : { ...base, kind: 'choice', options: o, ...(x.fixed ? { fixed: true } : {}), ...(x.lang ? { lang: x.lang } : {}) }) as Draft;
};
export const mt = (type: number, concept: string, pairs: string, x: Extra & { audio?: boolean; img?: boolean; seconds?: number; continuous?: boolean } = {}): Draft => ({
  ...b(type, concept, x.audio ? 'listening' : 'vocab', x.prompt ?? 'Match the pairs.', x, 1), kind: 'match',
  pairs: pairs.split(';').map((p) => { const [a, c] = p.split('=').map((q) => q.trim()); const side: Side = x.audio ? { audio: a } : x.img ? { img: a } : { t: a }; return { a: side, b: { t: c } }; }),
  ...(x.seconds ? { seconds: x.seconds } : {}), ...(x.continuous ? { continuous: true } : {}),
} as Draft);
/** gaps: "Quiero {un: una, el} café" → answer|variant : distractors */
export const gp = (type: number, concept: string, text: string, x: Extra & { mode?: 'type' | 'pick' | 'bank'; strict?: boolean } = {}): Draft => {
  const parts: (string | Gap)[] = []; const bank: string[] = [];
  text.split(/(\{[^}]+\})/).forEach((p) => {
    if (!p.startsWith('{')) { if (p) parts.push(p); return; }
    const [a, d] = p.slice(1, -1).split(':'); const answers = a.split('|').map((s) => s.trim()); const wrong = (d ?? '').split(',').map((s) => s.trim()).filter(Boolean);
    parts.push({ answers, ...(wrong.length ? { options: [answers[0], ...wrong] } : {}) }); bank.push(answers[0], ...wrong);
  });
  const mode = x.mode ?? (parts.some((p) => typeof p !== 'string' && p.options) ? 'pick' : 'type');
  return { ...b(type, concept, 'grammar', x.prompt ?? 'Complete the sentence.', x), kind: 'gaps', parts, mode, ...(mode === 'bank' ? { bank } : {}), ...(x.strict ? { strict: true } : {}) } as Draft;
};
export const ty = (type: number, concept: string, mod: Modality, prompt: string, answers: string, x: Extra & { lang?: 'es' | 'en'; strict?: boolean } = {}): Draft =>
  ({ ...b(type, concept, mod, prompt, x, 3), kind: 'typed', answers: alts(answers), lang: x.lang ?? 'es', ...(x.strict ? { strict: true } : {}) } as Draft);
export const ti = (type: number, concept: string, prompt: string, answers: string, extra: string, x: Extra & { lang?: 'es' | 'en'; mod?: Modality } = {}): Draft =>
  ({ ...b(type, concept, 'grammar', prompt, x), kind: 'tiles', answers: alts(answers), tiles: [...tokens(alts(answers)[0]), ...extra.split(' ').filter(Boolean)], lang: x.lang ?? 'es' } as Draft);
export const sp = (type: number, concept: string, prompt: string, accept: string, x: Extra & { open?: boolean; cues?: string[] } = {}): Draft =>
  ({ ...b(type, concept, 'speaking', prompt, x, 3), kind: 'speak', accept: alts(accept), sample: alts(accept)[0], ...(x.open ? { open: true } : {}), ...(x.cues ? { cues: x.cues } : {}) } as Draft);
export const wr = (type: number, concept: string, prompt: string, minWords: number, rubric: string[], sample: string, x: Extra & { use?: string[] } = {}): Draft =>
  ({ ...b(type, concept, 'writing', prompt, x, 4), kind: 'write', minWords, rubric, sample, ...(x.use ? { use: x.use } : {}) } as Draft);
export const tp = (type: number, concept: string, prompt: string, sentence: string, target: string, x: Extra = {}): Draft =>
  ({ ...b(type, concept, 'reading', prompt, x), kind: 'tap', sentence, target } as Draft);
export const dl = (type: number, concept: string, prompt: string, scene: string, states: Record<string, DialogState>, x: Extra & { voice?: boolean } = {}): Draft =>
  ({ ...b(type, concept, x.voice ? 'speaking' : 'writing', prompt, x, 3), kind: 'dialog', scene, states, start: Object.keys(states)[0], ...(x.voice ? { voice: true } : {}) } as Draft);
export const te = (title: string, body: string[], examples = '', table?: string[][]): Draft =>
  ({ type: 0, concept: '', mod: 'reading', prompt: '', diff: 1, kind: 'teach', title, body, examples: examples ? lines(examples) : [], ...(table ? { table } : {}) } as Draft);

export const NAMES = new Set(['Ana', 'Luis', 'Marta', 'Diego', 'Carmen', 'Pablo', 'Sofía', 'México', 'España', 'Madrid', 'Perú', 'Lima', 'Colombia', 'Bogotá', 'Chile', 'Canadá', 'Londres', 'I', 'English', 'Spanish', 'Mexican', 'Mexico', 'Spain', 'Peru', 'Chilean', 'Peruvian', 'Colombian', 'Canada', 'London', 'Tuesday', 'Tuesdays', 'Monday', 'Mondays', 'Sunday', 'Sundays', 'Friday', 'Fridays', 'Saturday', 'Saturdays', 'Emma', 'Sol', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December', 'Elena', 'Tomás', 'Lucía', 'Andrés', 'Javier', 'Julia', 'Carlos', 'Valeria', 'Mateo', 'Inés', 'Raúl', 'García', 'Luna', 'Ruiz', 'Torres', 'Argentina', 'Uruguay', 'Paraguay', 'Bolivia', 'Ecuador', 'Venezuela', 'Cuba', 'Guatemala', 'Panamá', 'Europa', 'Europe', 'América', 'America', 'Sevilla', 'Seville', 'Barcelona', 'Quito', 'Caracas', 'Habana', 'Cusco', 'Valencia', 'Granada', 'Navidad', 'Christmas', 'Argentinian', 'Cuban', 'European', 'American', 'Latin', 'French', 'German', 'Italian', 'Portuguese', 'Chinese', 'Japanese', 'Wednesday', 'Wednesdays', 'Thursday', 'Thursdays', 'Internet', 'Buenos', 'Aires']);
/** Tiles carry no capitals or punctuation that would give the order away. */
export const tokens = (s: string) => s.replace(/[¿?¡!.,;:]/g, '').split(/\s+/).filter(Boolean).map((w) => (NAMES.has(w.replace(/'.*/, '')) ? w : w.charAt(0).toLowerCase() + w.slice(1)));

interface Sent { key: string; es: string[]; en: string[]; concept: string; gap?: string; /** text before and after the marked gap */ cut?: [string, string]; /** words that also fit, taken from the accepted sentences */ also: string[]; wrong: string[]; why?: string }
export interface UnitSrc {
  id: string; section: SectionId; title: string; es: string; scenario: string; goals: string[];
  /** id | name | definition | prerequisites | confusions */ concepts: string;
  /** es | en | pos | image | example = translation | definition in Spanish or note | concept | other accepted words */ words: string;
  /** key | Spanish with {gap} / variants | English / variants | concept | wrong gap words | why */ sents: string;
  items: Record<string, Draft>; guide: GuideSection[]; refs: SourceRef[]; media?: MediaRef[];
  nodes: { key: string; type: NodeType; title: string; goal: string; min?: number; ex: string; story?: string }[];
}
const rows = (s: string) => s.trim().split('\n').map((l) => l.trim()).filter(Boolean).map((l) => l.split('|').map((c) => c.trim()));

function sentenceOp(s: Sent, op: string, all: Sent[], uid: string): Draft {
  const E = s.es[0], N = s.en[0], pool = shuffle(all.filter((o) => o.key !== s.key), uid + s.key + op);
  const x = (stim: Stim, mod: Modality, diff: 1 | 2 | 3 | 4 | 5 = 2): Extra => ({ stim, mod, diff, why: s.why });
  const extraTiles = (lang: 'es' | 'en', n: number) => {
    const all = lang === 'es' ? s.es : s.en, id = lang + all.join('/'); let have = seenWords.get(id); if (!have) seenWords.set(id, (have = new Set(all.flatMap(tokens)))); const mine = have; const out: string[] = lang === 'es' ? s.wrong.filter((w) => !w.includes(' ')).flatMap(tokens).filter((w) => !mine.has(w)) : [];
    for (const o of pool) { if (out.length >= n) break; for (const w of tokens(lang === 'es' ? o.es[0] : o.en[0])) if (!mine.has(w) && !out.includes(w)) out.push(w); }
    return out.slice(0, n).join(' ');
  };
  const gapText = (pick: boolean, heardOnly = false) => {
    if (!s.gap) throw new Error(`${uid}.${s.key} needs a {gap} for ${op}`);
    if (pick && !s.wrong.length) throw new Error(`${uid}.${s.key} needs wrong gap words for ${op}`);
    return `${s.cut![0]}{${pick ? `${s.gap}: ${s.wrong.join(', ')}` : [s.gap, ...(heardOnly ? [] : s.also)].join('|')}}${s.cut![1]}`;
  };
  const mc = (f: (o: Sent) => string) => [f(s) + '*', ...pool.slice(0, 2).map(f)].join(' / ');
  switch (op) {
    case 'tilesEn': return ti(1, s.concept, 'Translate this sentence.', s.en.join(' / '), extraTiles('en', 3), { ...x(es(E), 'reading', 1), lang: 'en' });
    case 'tilesEs': return ti(2, s.concept, 'Say this in Spanish.', s.es.join(' / '), extraTiles('es', 2), x(en(N), 'writing'));
    case 'build': return ti(87, s.concept, 'Build the sentence.', s.es.join(' / '), '', x(en(N), 'writing', 1));
    case 'distract': return ti(92, s.concept, 'Build the sentence. Some tiles do not belong.', s.es.join(' / '), extraTiles('es', 5), x(en(N), 'writing', 3));
    case 'order': return ti(86, s.concept, 'Put the words in order.', s.es.join(' / '), '', x({}, 'grammar'));
    case 'wordOrder': return ti(81, s.concept, 'Arrange the words the way Spanish does.', s.es.join(' / '), '', x(en(N), 'grammar'));
    case 'rebuild': return ti(91, s.concept, 'Listen, then rebuild the sentence from memory.', s.es.join(' / '), extraTiles('es', 1), x(hear(E), 'listening', 3));
    case 'chunks': {
      const w = tokens(E), c: string[] = []; for (let i = 0; i < w.length; i += 2) c.push(w.slice(i, i + 2).join(' '));
      return { ...ti(90, s.concept, 'Put the groups of words in order.', s.es.join(' / '), '', x(en(N), 'grammar')), tiles: c } as Draft;
    }
    case 'typeEn': return ty(3, s.concept, 'reading', 'Type this in English.', s.en.join(' / '), { ...x(es(E), 'reading'), lang: 'en' });
    case 'typeEs': return ty(4, s.concept, 'writing', 'Type this in Spanish.', s.es.join(' / '), x(en(N), 'writing', 4));
    case 'write': return ty(116, s.concept, 'writing', 'Write the full sentence in Spanish.', s.es.join(' / '), x(en(N), 'writing', 4));
    case 'mcEn': return ch(5, s.concept, 'reading', 'What does this mean?', mc((o) => o.en[0]), { ...x(es(E), 'reading', 1), lang: 'en' });
    case 'phraseMc': return ch(9, s.concept, 'reading', 'Choose the Spanish for this phrase.', mc((o) => o.es[0]), { ...x(en(N), 'reading', 1), lang: 'es' });
    case 'partial': return gp(7, s.concept, gapText(true), { ...x(en(N), 'writing'), prompt: 'Finish the translation.', mode: 'pick' });
    case 'assist': return gp(10, s.concept, gapText(false), { ...x(en(N), 'writing', 3), prompt: 'Some of the translation is done. Type the rest.', hint: `It starts with “${s.gap?.[0]}”.` });
    case 'dict': return ty(31, s.concept, 'listening', 'Type exactly what you hear.', [s.es[0], ...s.es.filter((v) => /\d/.test(v))].join(' / '), x(hear(E), 'listening', 3));
    case 'hearTiles': return ti(32, s.concept, 'Build what you hear.', s.es[0], extraTiles('es', 3), x(hear(E), 'listening'));
    case 'hearMc': return ch(33, s.concept, 'listening', 'Which sentence do you hear?', mc((o) => o.es[0]), { ...x(hear(E), 'listening', 1), lang: 'es' });
    case 'hearEn': return ty(34, s.concept, 'listening', 'Type what you hear, in English.', s.en.join(' / '), { ...x(hear(E), 'listening', 3), lang: 'en' });
    case 'hearGap': return gp(35, s.concept, gapText(false, true), { ...x(hear(E), 'listening'), prompt: 'Type the missing word you hear.' });
    case 'hearPick': return { ...gp(36, s.concept, gapText(true), { ...x(en(N), 'listening'), prompt: 'Choose the recording that completes the sentence.' }), mode: 'audio' } as Draft;
    case 'audioGap': return gp(70, s.concept, gapText(true), { ...x(hear(E), 'listening'), prompt: 'Listen and fill the gap.' });
    case 'heard': {
      const mine = [...new Set(tokens(E))].filter((w) => w.length > 2).slice(0, 3), have = new Set(tokens(E));
      const other = [...new Set(pool.flatMap((o) => tokens(o.es[0])))].filter((w) => w.length > 2 && !have.has(w)).slice(0, 3);
      if (mine.length < 2) throw new Error(`${uid}.${s.key} is too short for heard`);
      return ch(42, s.concept, 'listening', 'Select every word you hear.', [...mine.map((w) => w + '*'), ...other].join(' / '), { ...x(hear(E), 'listening'), lang: 'es' });
    }
    case 'read': return sp(46, s.concept, 'Read this aloud.', s.es[0], x({ text: E, lang: 'es' }, 'speaking'));
    case 'repeat': return sp(47, s.concept, 'Listen and repeat.', s.es[0], x(es(E), 'speaking'));
    case 'sayPhrase': return sp(49, s.concept, 'Say this phrase.', s.es[0], x(es(E), 'speaking'));
    case 'sayEs': return sp(50, s.concept, 'Say this in Spanish.', s.es.join(' / '), x(en(N), 'speaking', 4));
    case 'speakTr': return sp(8, s.concept, 'Translate aloud.', s.es.join(' / '), x(en(N), 'speaking', 4));
    case 'gapOne': return gp(59, s.concept, gapText(true), { ...x(en(N), 'grammar'), mode: 'pick', prompt: 'Fill the gap.' });
    case 'gapPick': return gp(61, s.concept, gapText(true), { ...x(en(N), 'grammar'), mode: 'pick', prompt: 'Choose the missing word.' });
    case 'gapType': return gp(62, s.concept, gapText(false), { ...x(en(N), 'grammar', 3), prompt: 'Type the missing word.' });
    case 'gapBank': return gp(63, s.concept, gapText(true), { ...x(en(N), 'grammar'), mode: 'bank', prompt: 'Place the right word in the gap.' });
    default: throw new Error(`Unknown sentence operation: ${op}`);
  }
}
/** Feminine nouns that take “el” because they start with a stressed a- sound. */
const EL_FEM = /^(agua|hambre|arma|aula|águila|alma)$/;
const withArticle = (w: Word) => (w.plural ? (w.plural === 'm' ? 'los ' : 'las ') : EL_FEM.test(w.es) || w.gender === 'm' ? 'el ' : w.gender ? 'la ' : '') + w.es;
function wordOp(w: Word, op: string, all: Word[], uid: string): Draft {
  const same = shuffle(all.filter((o) => o.es !== w.es && o.en !== w.en), uid + w.es + op).sort((a, c) => Number(c.pos === w.pos) - Number(a.pos === w.pos));
  const imgs = same.filter((o) => o.img && o.img !== w.img); const c = w.concept, full = withArticle(w), also = (w.also ?? []).flatMap((a) => (w.gender ? [a, `el ${a}`, `la ${a}`] : w.plural ? [a, `los ${a}`, `las ${a}`] : [a]));
  const need = (k: boolean, m: string) => { if (!k) throw new Error(`${uid} word ${w.es}: ${op} needs ${m}`); };
  const mc = (f: (o: Word) => string) => [f(w) + '*', ...same.slice(0, 2).map(f)].join(' / ');
  const e = w.en.split(' / ');
  switch (op) {
    case 'pic': need(!!w.img && imgs.length > 1, 'images'); return ch(11, c, 'vocab', 'Which picture matches the word?', [`img:${w.img}*`, ...imgs.slice(0, 2).map((o) => `img:${o.img}`)].join(' / '), { stim: es(full), diff: 1 });
    case 'picWord': need(!!w.img, 'an image'); return ch(12, c, 'vocab', 'Which word goes with this picture?', [w.es + '*', ...same.filter((o) => o.img !== w.img).slice(0, 2).map((o) => o.es)].join(' / '), { stim: pic(w.img!), diff: 1, lang: 'es' });
    case 'label': need(!!w.img, 'an image'); return ty(13, c, 'vocab', 'Type the Spanish word for this.', [w.es, full, ...also].join(' / '), { stim: pic(w.img!) });
    case 'sel': return ch(14, c, 'vocab', `Which word means “${e[0]}”?`, mc((o) => o.es), { diff: 1, lang: 'es' });
    case 'mean': return ch(15, c, 'vocab', 'What does this word mean?', mc((o) => o.en.split(' / ')[0]), { stim: es(w.es), diff: 1, lang: 'en' });
    case 'def': need(!!w.def, 'a definition'); return ch(18, c, 'vocab', 'Which word fits this description?', mc((o) => o.es), { stim: es(w.def!), lang: 'es' });
    case 'card': return { ...b(19, c, 'vocab', 'Say the Spanish aloud, then check.', {}, 2), kind: 'flash', front: { t: e[0] }, back: full, note: w.note } as Draft;
    case 'imgCard': need(!!w.img, 'an image'); return { ...b(20, c, 'vocab', 'Name this aloud in Spanish, then check.', {}, 2), kind: 'flash', front: { img: w.img }, back: full, note: w.note } as Draft;
    case 'one': return ty(6, c, 'vocab', 'Translate this word into Spanish.', [w.es, full, ...also].join(' / '), { stim: en(e[0]) });
    case 'say': return sp(48, c, 'Pronounce this word.', w.es, { stim: es(w.es), diff: 1 });
    case 'sayPic': need(!!w.img, 'an image'); return sp(51, c, 'Name this aloud in Spanish.', [w.es, full, ...also].join(' / '), { stim: pic(w.img!) });
    case 'spell': return ty(115, c, 'writing', 'Listen and spell the word.', w.es, { stim: hear(w.es), strict: true, tag: 'spelling' });
    default: throw new Error(`Unknown word operation: ${op}`);
  }
}

/** The unit, its trail and its words are ready at once. The exercises, most of the work, are built when they are first asked for. */
export function compile(src: UnitSrc): { unit: Unit; readonly exercises: Exercise[]; concepts: Concept[] } {
  const u = src.id;
  const concepts: Concept[] = rows(src.concepts).map(([id, name, def, pre, conf]) => ({ id, name, def, unit: u, prereqs: (pre ?? '').split(',').map((s) => s.trim()).filter(Boolean), ...(conf ? { confusions: conf.split(';').map((s) => s.trim()) } : {}) }));
  for (const c of concepts) if (/\s\/\s/.test(c.name) || /\.\s\/\s/.test(c.def)) throw new Error(`${u}: topic ${c.id} contains accepted answers. They belong in the sentence row.`);
  const main = concepts[0].id;
  const words: Word[] = rows(src.words).map(([w, tr, pos, img, ex, def, concept, also]) => {
    const [a, c] = (ex ?? '').split(' = '); if (!a || !c) throw new Error(`${u}: word ${w} needs an example`); if (also?.includes(',')) throw new Error(`${u}: word ${w}: separate other accepted words with " / "`);
    const gender = pos === 'm' || pos === 'f' ? pos : undefined, plural = pos === 'mpl' ? 'm' : pos === 'fpl' ? 'f' : undefined;
    return { id: `${u}:${w}`, es: w, en: tr, pos: gender || plural ? 'noun' : pos, ...(gender ? { gender } : {}), ...(plural ? { plural } : {}), ...(img ? { img } : {}), example: { es: a.trim(), en: c.trim() }, ...(def ? (def.startsWith('note:') ? { note: def.slice(5).trim() } : { def }) : {}), unitId: u, concept: concept || main, ...(also ? { also: alts(also) } : {}) } as Word;
  });
  const build = () => {
  const sents: Sent[] = rows(src.sents).map(([key, e, n, concept, wrong, why]) => {
    const variants = alts(e.replace(/[{}]/g, '')), bad = (wrong ?? '').split(',').map((s) => s.trim()).filter(Boolean);
    const m = /^([^{]*)\{([^}]+)\}(.*)$/.exec(alts(e)[0]), plain = (t: string) => t.replace(/[¿?¡!.,]/g, '').trim().toLowerCase();
    const also = m ? variants.slice(1).flatMap((v) => { const [a, z, t] = [plain(m[1]), plain(m[3]), plain(v)]; const mid = t.startsWith(a) && t.endsWith(z) && t.length > a.length + z.length ? t.slice(a.length, t.length - z.length) : ''; return mid && /^\s|^$/.test(a ? mid : '') && /\s$|^$/.test(z ? mid : '') ? [mid.trim()] : []; }) : [];
    if (bad.some((w) => also.includes(w.toLowerCase()))) throw new Error(`${u}.${key}: a wrong gap word also fits`);
    return { key, es: variants, en: alts(n), concept, ...(m ? { gap: m[2], cut: [m[1], m[3]] as [string, string] } : {}), also: [...new Set(also)], wrong: bad, ...(why ? { why } : {}) };
  });
  const out = new Map<string, Exercise>();
  const add = (id: string, d: Draft) => { if (!out.has(id)) out.set(id, { ...d, id, unitId: u } as Exercise); return id; };
  const make = (tok: string): string => {
    if (tok.startsWith('+')) {
      const list = tok.slice(1).split(',').map((k) => { const w = words.find((q) => q.es.replace(/ /g, '_') === k); if (!w) throw new Error(`${u}: unknown word ${k}`); return w; });
      return add(`${u}.new-${list.map((w) => w.es.replace(/ /g, '_')).join('-')}`, { type: 0, concept: '', mod: 'vocab', prompt: '', diff: 1, kind: 'teach', title: 'New words', body: [], examples: list.map((w) => ({ who: w.img, es: withArticle(w), en: w.en.replace(/ \/ /g, ', ') })) } as Draft);
    }
    if (tok.startsWith('w:')) {
      const i = tok.lastIndexOf('.'), name = tok.slice(2, i), op = tok.slice(i + 1), w = words.find((q) => q.es.replace(/ /g, '_') === name);
      if (!w) throw new Error(`${u}: unknown word ${name}`);
      return add(`${u}.w-${name}.${op}`, { ...wordOp(w, op, words, u), word: w.id } as Draft);
    }
    const [key, op] = tok.split('.');
    if (op) { const s = sents.find((q) => q.key === key); if (!s) throw new Error(`${u}: unknown sentence ${key}`); return add(`${u}.${key}.${op}`, sentenceOp(s, op, sents, u)); }
    const it = src.items[key]; if (!it) throw new Error(`${u}: unknown item ${key}`);
    return add(`${u}.${key}`, it);
  };
  for (const n of src.nodes) for (const tok of n.ex.trim().split(/\s+/)) if (make(tok) !== idOf(tok)) throw new Error(`${u}: ${tok} got another id than the trail expects`);
  for (const v of src.media ?? []) add(`${u}.video-${v.id}`, { type: 0, concept: '', mod: v.lang === 'es' ? 'listening' : 'reading', prompt: '', diff: 1, kind: 'teach', title: v.topic, body: [], examples: [], video: v } as Draft);
  const unused = Object.keys(src.items).filter((k) => !out.has(`${u}.${k}`)); if (unused.length) throw new Error(`${u}: items never used: ${unused}`);
  // Extra variants per sentence give reviews and retries fresh material.
  for (const s of sents) for (const op of ['typeEs', 'tilesEs', 'hearTiles', 'typeEn', ...(s.gap && s.wrong.length ? ['gapPick', 'gapType'] : [])]) make(`${s.key}.${op}`);
  for (const w of words) for (const op of ['mean', 'one', ...(w.img ? ['picWord'] : [])]) make(`w:${w.es.replace(/ /g, '_')}.${op}`);
  seenAlts.clear(); seenWords.clear(); return [...out.values()];
  };
  const idOf = (tok: string) => `${u}.` + (tok.startsWith('+') ? `new-${tok.slice(1).split(',').join('-')}` : tok.startsWith('w:') ? `w-${tok.slice(2)}` : tok);
  const teaches = (tok: string) => tok.startsWith('+') || src.items[tok]?.kind === 'teach';
  /** A video that explains something comes straight after the opening cards, so practice follows it. One entirely in Spanish closes the lesson. */
  const withVideos = (key: string, list: string[]) => {
    for (const v of src.media ?? []) if (v.at === key) {
      let i = 0; while (i < list.length && (teaches(list[i]) || list[i].startsWith('video:'))) i++;
      list.splice(v.lang === 'es' ? list.length : i, 0, `video:${v.id}`);
    }
    return list.map((t) => (t.startsWith('video:') ? `${u}.video-${t.slice(6)}` : idOf(t)));
  };
  const nodes: PathNode[] = src.nodes.map((n) => ({ id: `${u}.${n.key}`, unitId: u, type: n.type, title: n.title, goal: n.goal, minutes: (n.min ?? 6) + Math.round((src.media ?? []).filter((v) => v.at === n.key).reduce((t, v) => t + v.seconds, 0) / 60), exercises: withVideos(n.key, n.ex.trim().split(/\s+/)), kinds: [...new Set(n.ex.trim().split(/\s+/).flatMap((t) => src.items[t]?.kind ?? []))], ...(n.story ? { story: lines(n.story) } : {}) }));
  let built: Exercise[] | undefined;
  return { unit: { id: u, section: src.section, title: src.title, titleEs: src.es, scenario: src.scenario, goals: src.goals, concepts: concepts.map((c) => c.id), guide: src.guide, refs: src.refs, media: src.media ?? [], nodes, words }, get exercises() { return (built ??= build()); }, concepts };
}
export const book = (who: 'B' | 'N', pages: string, topic: string): SourceRef => ({ src: who === 'B' ? 'Bregstein, Complete Spanish Step-by-Step' : 'Nissenberg, Complete Spanish Grammar (Premium)', loc: `PDF p. ${pages}`, topic });
/** Plan curricular del Instituto Cervantes, C1–C2 inventories. Used to decide what to teach, not copied. */
export const pcic = (part: string, section: string, topic: string): SourceRef => ({ src: 'Instituto Cervantes, Plan curricular (C1–C2)', loc: `${part} ${section}`, topic });
const DELE = { B1: 'García-Viñó, DELE Inicial, Nivel B1', B2: 'Vega, DELE B2 Preparación', C1: 'Quintana and Pérez, Preparación al DELE C1', C2: 'Vega, Preparación para DELE C2' };
/** Only the topics and the kinds of task come from these books, never their texts or exercises. */
export const dele = (level: keyof typeof DELE, pages: string, topic: string): SourceRef => ({ src: DELE[level], loc: `PDF p. ${pages}`, topic });
export const LT = (track: number, vid: string, topic: string): SourceRef => ({ src: 'Language Transfer, Complete Spanish', loc: `Track ${track}`, url: `https://www.youtube.com/watch?v=${vid}`, topic });
/** Every video was chosen from its captions, not its title, and may be played inside other sites. It is a step inside the lesson `at`. */
export const vid = (at: string, topic: string, id: string, title: string, channel: string, seconds: number, level: SectionId, lang: 'es' | 'en', why: string, before: string, after: string[]): MediaRef => ({ id, at, topic, title, channel, seconds, level, lang, why, before, after });
