/** Deterministic grading for closed answers. Accents, ñ and endings are never silently ignored. */
import type { ErrorTag, Gaps, Result } from '../types';

const PUNCT = /[¿?¡!.,;:«»"“”()…—–]/g;
export const clean = (s: string) =>
  s.normalize('NFC').toLowerCase().replace(/[’‘´`]/g, "'").replace(PUNCT, ' ').replace(/\s-\s/g, ' ').replace(/\s+/g, ' ').trim();
/** Remove acute accents and diaeresis but KEEP ñ, which is a different letter. */
export const stripAccents = (s: string) =>
  s.normalize('NFD').replace(/n\u0303/g, '\uE000').replace(/[\u0300-\u036f]/g, '').replace(/\uE000/g, 'ñ').normalize('NFC');

/** Pairs where the accent alone changes the word. */
const PAIRS: Record<string, string> = {
  si: '“si” means “if”; “sí” means “yes”', 'sí': '“sí” means “yes”; “si” means “if”',
  el: '“el” means “the”; “él” means “he”', 'él': '“él” means “he”; “el” means “the”',
  tu: '“tu” means “your”; “tú” means “you”', 'tú': '“tú” means “you”; “tu” means “your”',
  mi: '“mi” means “my”; “mí” means “me”', 'mí': '“mí” means “me”; “mi” means “my”',
  te: '“te” is “you/yourself”; “té” is “tea”', 'té': '“té” is “tea”; “te” is “you/yourself”',
  se: '“se” is a pronoun; “sé” means “I know”', 'sé': '“sé” means “I know”; “se” is a pronoun',
  esta: '“esta” means “this”; “está” means “is”', 'está': '“está” means “is”; “esta” means “this”',
  estas: '“estas” means “these”; “estás” means “you are”', 'estás': '“estás” means “you are”; “estas” means “these”',
  que: '“que” means “that”; “qué” asks “what?”', 'qué': '“qué” asks “what?”; “que” means “that”',
  como: '“como” means “I eat” or “like”; “cómo” asks “how?”', 'cómo': '“cómo” asks “how?”; “como” means “I eat” or “like”',
  papa: '“papa” is a potato; “papá” is dad', 'papá': '“papá” is dad; “papa” is a potato',
};

const EN_CONTRACT: [RegExp, string][] = [
  [/\bcan't\b/g, 'cannot'], [/\bcan not\b/g, 'cannot'], [/\bwon't\b/g, 'will not'], [/\blet's\b/g, 'let us'],
  [/n't\b/g, ' not'], [/\bi'm\b/g, 'i am'], [/'re\b/g, ' are'], [/'ve\b/g, ' have'], [/'ll\b/g, ' will'],
  [/\b(what|where|who|how|when|name|weather|it|he|she|that|there|here|someone|somebody|nobody|everyone|everybody|something|nothing)'s\b/g, '$1 is'], [/\bi'd\b/g, 'i would'],
];
export const normEn = (s: string) => {
  let r = clean(s);
  for (const [a, b] of EN_CONTRACT) r = r.replace(a, b);
  return r.replace(/\s+/g, ' ').trim();
};
const fold = (rules: [string, string][]) => { const m = new Map(rules.flatMap(([to, from]) => from.split(' ').map((f) => [f, to] as const))); return (s: string) => s.split(' ').map((w) => m.get(w) ?? w).join(' '); };
/** 2 to 20 written as digits. One is left out, because un, una and one are also articles and pronouns. */
const digits = (names: string) => names.split(' ').map((w, i): [string, string] => [w, String(i + 2)]);
/** British, American and everyday words that name the same thing. Never add pairs that a lesson teaches apart (must / need to, will / going to). */
const EN_SAME = fold([['shop', 'store'], ['shops', 'stores'], ['photo', 'picture'], ['photos', 'pictures'], ['children', 'kids'], ['child', 'kid'], ['very', 'really'], ['film', 'movie'], ['films', 'movies'], ['neighbour', 'neighbor'], ['neighbours', 'neighbors'], ['neighbourhood', 'neighborhood'], ['colour', 'color'], ['favourite', 'favorite'], ['rubbish', 'trash garbage'], ['fridge', 'refrigerator'], ['anyone', 'anybody'], ['someone', 'somebody'], ['nobody', 'no-one'], ['everyone', 'everybody'], ['mother', 'mom mum mam'], ['father', 'dad'], ['grandmother', 'grandma'], ['grandfather', 'grandpa grandad granddad'], ['square', 'plaza'], ['holiday', 'vacation'], ['flat', 'apartment'], ['sofa', 'couch'], ['plates', 'dishes'], ['present', 'gift'], ['presents', 'gifts'], ['hello', 'hi'], ['every', 'each'], ['until', 'till'], ['post', 'mail'], ['parcel', 'package'], ['centre', 'center'], ['theatre', 'theater'], ['big', 'large'], ['phone', 'telephone cellphone mobile'], ['trousers', 'pants'], ['ill', 'sick'], ['doctor', 'physician'], ['colleague', 'coworker co-worker'], ['colleagues', 'coworkers co-workers'], ['bike', 'bicycle'], ['bikes', 'bicycles'], ...digits('two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty')]);
const EN_PHRASES: [RegExp, string][] = [
  [/\b(\w+)'s (?=(?:still |not )?\w+ing\b)/g, '$1 is '], [/\bno one\b/g, 'no-one'], [/\b(have|has) not got\b/g, '$1 not'], [/\bhave (i|you|we|they) got\b/g, 'do $1 have'], [/\bhas (he|she|it) got\b/g, 'does $1 have'], [/\b(have|has) got\b(?! to)/g, '$1'],
  [/ o'clock\b/g, ''], [/\ba quarter (to|past|after)\b/g, 'quarter $1'], [/\bquarter after\b/g, 'quarter past'], [/\b(mobile|cell) phone\b/g, 'phone'], [/\bright now\b/g, 'at the moment'], [/\bone more\b/g, 'another'], [/\bany more\b/g, 'anymore'], [/\bthanks\b/g, 'thank you'], [/\blots of\b/g, 'a lot of'],
];
const foldEn = (s: string) => EN_SAME(EN_PHRASES.reduce((t, [a, b]) => t.replace(a, b), s));
/** Regional and everyday Spanish words with the same meaning and the same gender. */
const foldEs = fold([['madre', 'mamá'], ['padre', 'papá'], ['abuela', 'abuelita'], ['carro', 'coche auto'], ['carros', 'coches autos'], ['boleto', 'billete pasaje'], ['boletos', 'billetes pasajes'], ['autobús', 'bus'], ['autobuses', 'buses'], ['celular', 'móvil'], ['jugo', 'zumo'], ['todavía', 'aún'], ['aquí', 'acá'], ['bonito', 'lindo'], ['bonita', 'linda'], ['bonitos', 'lindos'], ['bonitas', 'lindas'], ['médico', 'doctor'], ['médica', 'doctora'], ['reserva', 'reservación'], ['padres', 'papás'], ['bicicleta', 'bici'], ['bicicletas', 'bicis'], ...digits('dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte'), ['papa', 'patata'], ['papas', 'patatas'], ['perdón', 'disculpa disculpe perdona perdone'],
  ['mandar', 'enviar'], ['mando', 'envío'], ['mandas', 'envías'], ['manda', 'envía'], ['mandamos', 'enviamos'], ['mandan', 'envían'], ['mandé', 'envié'], ['mandaste', 'enviaste'], ['mandó', 'envió'], ['mandaron', 'enviaron'], ['mandado', 'enviado'], ['mandando', 'enviando']]);
/** Yo, tú and nosotros are recoverable from the verb, so a leading one is optional in translations. */
const dropSubject = (s: string) => s.replace(/^(no )?(yo|tú|nosotros|nosotras) (?=\S)/, '$1');

/** Words of the course. A slip that spells another real word (madre / padre, he / she) is a mistake, not a typo. */
let lexicon: () => Record<'es' | 'en', Set<string>> = () => ({ es: new Set(), en: new Set() });
export const setLexicon = (load: () => Record<'es' | 'en', Set<string>>) => { let kept: ReturnType<typeof load> | null = null; lexicon = () => (kept ??= load()); };
export const warmLexicon = () => void lexicon();
const EN_WORDS = new Set('he she his has had her here there where then than now not no on in an a at it is i we me my am are was her him them this that these those some come same can car cat day days one'.split(' '));
const realWord = (w: string, lang: 'es' | 'en') => (lang === 'en' && EN_WORDS.has(w)) || lexicon()[lang].has(w);

export function distance(a: string, b: string): number {
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++)
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}

const ARTICLES = new Set(['el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas']);
const PREPS = new Set(['a', 'de', 'en', 'con', 'por', 'para', 'sin', 'al', 'del']);
const SER = new Set(['soy', 'eres', 'es', 'somos', 'son']);
const ESTAR = new Set(['estoy', 'estás', 'está', 'estamos', 'están']);
const PRON = new Set(['me', 'te', 'le', 'nos', 'les', 'se', 'lo', 'la', 'los', 'las']);

type WordCmp = { level: 'same' | 'minor' | 'wrong'; note?: string; tag?: ErrorTag };
function compareWord(got: string, want: string, strict: boolean): WordCmp {
  if (got === want) return { level: 'same' };
  if (stripAccents(got) === stripAccents(want)) {
    // A final stressed vowel can change tense or person (hablo / habló), so it is never a small slip.
    const finalVowel = /[aeoáéó]$/.test(want) && got.slice(0, -1) === want.slice(0, -1) && want.length > 4 && !PAIRS[want];
    if (strict || finalVowel)
      return { level: 'wrong', tag: 'accent', note: PAIRS[want] ?? `The accent matters here: “${want}”, not “${got}”.` };
    return { level: 'minor', tag: 'accent', note: PAIRS[want] ? `Mind the accent: ${PAIRS[want]}.` : `Mind the accent: “${want}”.` };
  }
  if (got.replace(/ñ/g, 'n') === want.replace(/ñ/g, 'n'))
    return { level: 'wrong', tag: 'spelling', note: `“ñ” and “n” are different letters: “${want}”, not “${got}”.` };
  if ((SER.has(got) && ESTAR.has(want)) || (ESTAR.has(got) && SER.has(want)))
    return { level: 'wrong', tag: 'ser-estar', note: `Both mean “to be”, but this sentence needs “${want}”.` };
  if (ARTICLES.has(got) && ARTICLES.has(want))
    return { level: 'wrong', tag: 'gender', note: `The article must match the noun: “${want}”, not “${got}”.` };
  if (PREPS.has(got) && PREPS.has(want)) return { level: 'wrong', tag: 'preposition', note: `Use “${want}” here, not “${got}”.` };
  if (PRON.has(got) && PRON.has(want)) return { level: 'wrong', tag: 'pronoun', note: `Use “${want}” here, not “${got}”.` };
  const a = stripAccents(got), b = stripAccents(want);
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  // Endings carry gender, number, person and tense, so a slip there is an error and not a typo.
  const inEnding = i >= Math.min(a.length, b.length) - 2;
  if (!strict && want.length >= 5 && !inEnding && distance(a, b) === 1 && !realWord(got, 'es'))
    return { level: 'minor', tag: 'spelling', note: `Small spelling slip: “${want}”.` };
  if (i >= 2 && inEnding) {
    const tag: ErrorTag = a + 's' === b || b + 's' === a || a + 'es' === b ? 'number' : /[oa]s?$/.test(a) && /[oa]s?$/.test(b) && a.length === b.length ? 'gender' : 'verb-person';
    return { level: 'wrong', tag, note: `Check the ending: “${want}”, not “${got}”.` };
  }
  return { level: 'wrong', tag: 'vocabulary' };
}

export interface GradeOpts { lang: 'es' | 'en'; strict?: boolean; /** require subject pronouns as written */ exact?: boolean; /** sound means the learner must write what was said */ stim?: { audio?: string } }
export function gradeText(input: string, answers: string[], opts: GradeOpts): Result {
  const first = gradeExact(input, answers, opts);
  if (isGood(first.verdict) || !clean(input)) return first;
  if (opts.lang === 'es' && (opts.strict || opts.exact || opts.stim?.audio)) return first;
  const same = opts.lang === 'en' ? (s: string) => foldEn(normEn(s)) : (s: string) => foldEs(clean(s).replace(/(^| )a dónde(?= |$)/g, '$1adónde'));
  const again = gradeExact(same(input), answers.map(same), opts);
  return isGood(again.verdict) ? { ...again, expected: answers[0] } : first;
}
function gradeExact(input: string, answers: string[], opts: GradeOpts): Result {
  const strict = !!opts.strict;
  const expected = answers[0];
  if (!clean(input)) return { verdict: 'wrong', expected, note: 'Nothing was entered.', tag: 'missing-word' };
  const norm = (s: string) => (opts.lang === 'en' ? normEn(s) : opts.exact ? clean(s) : dropSubject(clean(s)));
  const got = norm(input);
  if (answers.some((a) => norm(a) === got)) return { verdict: 'correct', expected };
  if (opts.lang === 'en') {
    const typo = (a: string) => {
      const w = norm(a); if (distance(got, w) !== 1) return false;
      const g = got.split(' '), x = w.split(' '); return g.length !== x.length || !g.some((t, i) => t !== x[i] && realWord(t, 'en'));
    };
    if (got.length > 6 && answers.some(typo)) return { verdict: 'minor', expected, note: 'Small typing slip.', tag: 'spelling' };
  }
  let best: { score: number; res: Result } | null = null;
  for (const a of answers) {
    const g = got.split(' '), w = norm(a).split(' ');
    let res: Result, score: number;
    if (g.length === w.length) {
      const cmp = g.map((x, i) => compareWord(x, w[i], strict));
      const wrong = cmp.filter((c) => c.level === 'wrong'), minor = cmp.filter((c) => c.level === 'minor');
      score = (cmp.length - wrong.length) / cmp.length;
      const sameBag = wrong.length > 1 && [...g].sort().join(' ') === [...w].sort().join(' ');
      if (!wrong.length && opts.lang === 'es') { score = 2; res = { verdict: 'minor', note: minor[0]?.note, tag: minor[0]?.tag, expected: a }; }
      else if (sameBag) { score = 0.9; res = { verdict: 'partial', note: 'Right words, different order needed.', tag: 'word-order', expected: a }; }
      else {
        const first = wrong[0] ?? { note: undefined, tag: 'meaning' as ErrorTag };
        res = { verdict: score >= 0.6 && w.length > 2 ? 'partial' : 'wrong', note: first.note, tag: first.tag, expected: a };
      }
    } else {
      const left = [...g]; const missing = w.filter((x) => { const i = left.indexOf(x); if (i >= 0) { left.splice(i, 1); return false; } return true; });
      score = (w.length - missing.length) / Math.max(g.length, w.length);
      const note = !left.length && missing.length ? `Missing: “${missing.join(' ')}”.` : !missing.length && left.length ? `Not needed: “${left.join(' ')}”.` : undefined;
      res = { verdict: score >= 0.6 && w.length > 2 ? 'partial' : 'wrong', note, tag: missing.length ? 'missing-word' : 'meaning', expected: a };
    }
    if (!best || score > best.score) best = { score, res };
  }
  return best!.res;
}

export function gradeTiles(picked: string[], answers: string[], lang: 'es' | 'en'): Result {
  // The learner cannot misspell a tile, so only order and choice are judged.
  const r = gradeText(picked.join(' '), answers, { lang, strict: true });
  return r.verdict === 'minor' ? { ...r, verdict: 'wrong' } : r;
}

export function gradeGaps(ex: Gaps, values: string[]): Result & { perGap: Result[] } {
  const gaps = ex.parts.filter((p) => typeof p !== 'string');
  const perGap = gaps.map((g, i) => gradeText(values[i] ?? '', g.answers, { lang: 'es', strict: ex.strict || ex.mode !== 'type', exact: true }));
  const good = perGap.filter((r) => r.verdict === 'correct' || r.verdict === 'minor').length;
  const firstBad = perGap.find((r) => r.verdict !== 'correct');
  const verdict = good === gaps.length ? (firstBad ? 'minor' : 'correct') : good > 0 ? 'partial' : 'wrong';
  let k = 0;
  const expected = ex.parts.map((p) => (typeof p === 'string' ? p : gaps[k++].answers[0])).join('');
  return { verdict, note: firstBad?.note, tag: firstBad?.tag ?? ex.tag, expected, perGap };
}

/** Speech recognition returns a guess at the words, not a pronunciation score. */
export function gradeSpeech(heard: string[], accept: string[]): Result {
  const res = heard.map((h) => gradeText(h, accept, { lang: 'es' }));
  const rank = { correct: 0, minor: 1, partial: 2, wrong: 3 } as Record<string, number>;
  const best = res.sort((a, b) => rank[a.verdict] - rank[b.verdict])[0] ?? { verdict: 'wrong' as const, expected: accept[0] };
  return best.verdict === 'minor' ? { ...best, verdict: 'correct', note: undefined } : best;
}

/** Goal-based turn: succeeds when every needed idea is present, whatever the wording. */
export function meetsNeed(input: string, need: string[][]): { ok: boolean; missing: string[][] } {
  const t = ` ${stripAccents(clean(input))} `;
  const missing = need.filter((group) => !group.some((k) => t.includes(` ${stripAccents(clean(k))} `)));
  return { ok: !missing.length, missing };
}
export const isGood = (v: Result['verdict']) => v === 'correct' || v === 'minor' || v === 'self-good';
