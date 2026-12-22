/** One controlled component per exercise kind. They edit a value; checking happens in engine/evaluate. */
import { useEffect, useRef, useState } from 'react';
import { words } from '../content';
import { meetsNeed, clean } from '../engine/grade';
import { orderOf, tapWords, type DialogValue, type MatchValue, type SelfValue, type Value } from '../engine/evaluate';
import { canRecognize, canRecord, listen, record, say, stop, useSpeech } from '../media/speech';
import { store, useStore } from '../store/store';
import type { Choice, Dialog, Exercise, Flash, Gaps, Line, Match, Multi, Result, Side, Speak, Stim, Tap, Teach, Tiles, Typed, Write } from '../types';
import { Art, Icon, Rich, Say, Table } from './kit';
import { useOnline } from './router';

export interface BodyProps<E extends Exercise = Exercise> { ex: E; v: Value; set: (v: Value) => void; submit: (v: Value) => void; locked: boolean; res: Result | null; seed: string; help: boolean; onHelp: () => void }

const ACCENTS = ['á', 'é', 'í', 'ó', 'ú', 'ü', 'ñ', '¿', '¡'];
/** Inserts at the cursor and keeps the keyboard open. */
export function Accents({ target, value, onChange }: { target: React.RefObject<HTMLInputElement | HTMLTextAreaElement | null>; value: string; onChange: (s: string) => void }) {
  return <div className="accents" role="group" aria-label="Spanish characters">{ACCENTS.map((c) => <button key={c} type="button" onPointerDown={(e) => e.preventDefault()} onClick={() => {
    const el = target.current, a = el?.selectionStart ?? value.length, b = el?.selectionEnd ?? a; onChange(value.slice(0, a) + c + value.slice(b));
    requestAnimationFrame(() => { el?.focus(); el?.setSelectionRange(a + 1, a + 1); });
  }}>{c}</button>)}</div>;
}
export const noFix = { autoCapitalize: 'off', autoCorrect: 'off', autoComplete: 'off', spellCheck: false } as const;

let gloss: Map<string, string> | null = null; let glossSize = 0;
function meaning(w: string) { if (!gloss || glossSize !== words.size) { gloss = new Map(); glossSize = words.size; for (const x of words.values()) if (!x.es.includes(' ')) { gloss.set(clean(x.es), x.en); if (x.plural) gloss.set(clean(x.plural), x.en); } } return gloss.get(clean(w)); }
/** Tapping a known word shows its meaning and marks the answer as helped. */
export function Gloss({ text, onHelp }: { text: string; onHelp?: () => void }) {
  const [open, setOpen] = useState(-1);
  return <span lang="es">{text.split(/(\s+)/).map((w, i) => { const m = meaning(w); return m && onHelp ? <span key={i} className="gl"><button type="button" aria-expanded={open === i} onClick={() => { onHelp(); setOpen(open === i ? -1 : i); }}>{w}</button>{open === i && <span className="glpop" role="status" lang="en">{m}</span>}</span> : w; })}</span>;
}
export function Lines({ list, id, english, onHelp }: { list: Line[]; id: string; english: boolean; onHelp?: () => void }) {
  const cast = [...new Set(list.map((l) => l.who))];
  return <div className="lines">{list.map((l, i) => <div key={i} className={'line side' + (l.who ? cast.indexOf(l.who) % 2 : 0)}>{l.who && <b>{l.who}</b>}<p><Gloss text={l.es} onHelp={onHelp} /> <Say text={[{ text: l.es, who: l.who }]} id={`${id}:${i}`} slow={false} label="Play line" /></p>{english && l.en && <p className="en">{l.en}</p>}</div>)}</div>;
}
/** Audio is the question here, so the written words stay hidden until the learner answers or asks for them. */
export function StimView({ s, id, locked, help, onHelp, canShow }: { s: Stim; id: string; locked: boolean; help: boolean; onHelp: () => void; canShow: boolean }) {
  const { status, failed } = useSpeech(), mute = status === 'none' || status === 'unsupported' || failed;
  const heardOnly = (!!s.audio && !s.text) || !!s.hidden, show = !heardOnly || locked || help;
  const parts = s.dialogue ? s.dialogue.map((l) => ({ text: l.es, who: l.who })) : s.audio ?? '';
  return <div className="stim">
    {s.image && <Art n={s.image} />}
    {heardOnly && <div className="heard"><Say text={parts} id={id} big />{mute && !locked && <p className="note">{failed && status === 'ready' ? 'The sound did not play.' : 'This device has no Spanish voice.'} You can read the words instead.</p>}{!locked && !help && canShow && <button type="button" className="link" onClick={onHelp}><Icon n="eye" size={18} /> I can’t listen now</button>}</div>}
    {s.text && <p className="stimtext" lang={s.lang}>{s.lang === 'es' && s.audio && <Say text={s.audio} id={id} />}<span>{s.text}</span></p>}
    {heardOnly && show && s.audio && <p className="stimtext" lang="es">{s.audio}</p>}
    {s.dialogue && show && <Lines list={s.dialogue} id={id} english={locked} onHelp={onHelp} />}
    {s.passage && <div className="passage"><Say text={s.passage} id={id} /><p><Gloss text={s.passage} onHelp={onHelp} /></p></div>}
  </div>;
}
const markOf = (locked: boolean, picked: boolean, ok?: boolean) => (!locked ? (picked ? ' on' : '') : ok ? ' good' : picked ? ' bad' : ' dim');
const Badge = ({ locked, picked, ok }: { locked: boolean; picked: boolean; ok?: boolean }) => locked && (ok || picked) ? <span className="mark"><Icon n={ok ? 'check' : 'close'} size={18} /><span className="sr">{ok ? 'Right answer' : 'Your answer, not right'}</span></span> : null;

function ChoiceBody({ ex, v, set, locked, seed }: BodyProps<Choice>) {
  const order = orderOf(ex.options.length, seed + ex.id, ex.fixed), pics = ex.options.some((o) => o.img), refs = useRef<(HTMLButtonElement | null)[]>([]);
  const pick = (k: number) => { if (locked) return; const o = ex.options[order[k]]; set(order[k]); if (o.audio) say(o.audio, ex.id + order[k]); };
  useEffect(() => { const f = (e: KeyboardEvent) => { const n = Number(e.key); if (n >= 1 && n <= order.length && !(e.target instanceof HTMLInputElement) && !e.ctrlKey && !e.metaKey && !e.altKey) refs.current[n - 1]?.click(); }; window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f); }, [order.length]);
  const at = order.indexOf(v as number);
  return <div className={'opts' + (pics ? ' pics' : '')} role="radiogroup" aria-label={ex.prompt} onKeyDown={(e) => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d && !locked) { e.preventDefault(); const k = ((at < 0 ? (d > 0 ? -1 : 0) : at) + d + order.length) % order.length; pick(k); refs.current[k]?.focus(); } }}>
    {order.map((i, k) => { const o = ex.options[i]; return <button key={i} ref={(el) => { refs.current[k] = el; }} type="button" role="radio" aria-checked={v === i} aria-disabled={locked} tabIndex={at < 0 ? (k ? -1 : 0) : at === k ? 0 : -1} className={'opt' + markOf(locked, v === i, o.ok)} onClick={() => pick(k)}>
      {o.img ? <Art n={o.img} alt={`Picture ${k + 1}`} /> : o.audio ? <><Icon n="sounds" /> Recording {k + 1}{locked && <span lang="es">: {o.audio}</span>}</> : <span lang={ex.lang}>{o.t}</span>}<Badge locked={locked} picked={v === i} ok={o.ok} /></button>; })}
  </div>;
}
function MultiBody({ ex, v, set, locked, seed }: BodyProps<Multi>) {
  const got = v as number[];
  return <><p className="note">Choose every right answer.</p><div className="opts wrap" role="group" aria-label={ex.prompt}>{orderOf(ex.options.length, seed + ex.id).map((i) => { const o = ex.options[i], on = got.includes(i); return <button key={i} type="button" role="checkbox" aria-checked={on} aria-disabled={locked} className={'opt' + markOf(locked, on, o.ok)} onClick={() => !locked && set(on ? got.filter((x) => x !== i) : [...got, i])}><span>{o.t}</span><Badge locked={locked} picked={on} ok={o.ok} /></button>; })}</div></>;
}
function TilesBody({ ex, v, set, locked, seed }: BodyProps<Tiles>) {
  const got = v as number[], order = orderOf(ex.tiles.length, seed + ex.id), bank = useRef<HTMLDivElement>(null);
  return <div className="tiles" onKeyDown={(e) => { if (e.key === 'Backspace' && !locked) { e.preventDefault(); set(got.slice(0, -1)); } }}>
    <div className="line-in" role="group" aria-label="Your sentence" lang={ex.lang}>{got.map((i) => <button key={i} type="button" className="tile" aria-label={`Remove ${ex.tiles[i]}`} disabled={locked} onClick={() => { set(got.filter((x) => x !== i)); bank.current?.querySelector<HTMLElement>(`[data-i="${i}"]`)?.focus(); }}>{ex.tiles[i]}</button>)}{!got.length && <span className="ghost">Tap the words in order</span>}</div>
    <div className="bank" ref={bank} role="group" aria-label="Words" lang={ex.lang}>{order.map((i) => <button key={i} data-i={i} type="button" className={'tile' + (got.includes(i) ? ' used' : '')} aria-disabled={got.includes(i) || locked} onClick={() => !locked && !got.includes(i) && set([...got, i])}>{ex.tiles[i]}</button>)}</div>
    <p className="sr" role="status">{got.map((i) => ex.tiles[i]).join(' ')}</p>
  </div>;
}
function TypedBody({ ex, v, set, locked, res }: BodyProps<Typed>) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => { if (window.matchMedia?.('(pointer: fine)').matches) ref.current?.focus(); }, []);
  return <div className="typed"><input ref={ref} {...noFix} lang={ex.lang} value={v as string} readOnly={locked} aria-label={ex.lang === 'es' ? 'Your answer in Spanish' : 'Your answer in English'} placeholder={ex.lang === 'es' ? 'Escribe en español' : 'Type in English'} aria-invalid={!!res && res.verdict === 'wrong'} onChange={(e) => set(e.target.value)} />{ex.lang === 'es' && !locked && <Accents target={ref} value={v as string} onChange={set} />}</div>;
}
function GapsBody({ ex, v, set, locked, res, seed }: BodyProps<Gaps>) {
  const vals = v as string[], [at, setAt] = useState(0), refs = useRef<(HTMLInputElement | null)[]>([]), cur = useRef<HTMLInputElement>(null);
  const gaps = ex.parts.filter((p) => typeof p !== 'string'), per = (res as (Result & { perGap?: Result[] }) | null)?.perGap, typing = ex.mode === 'type';
  const put = (i: number, s: string) => set(vals.map((x, k) => (k === i ? s : x)));
  const choose = (s: string) => { if (locked) return; if (ex.mode === 'audio') say(s, ex.id + s); const n = vals.map((x, k) => (k === at ? s : x)); set(n); const free = n.findIndex((x) => !x); if (free >= 0) setAt(free); };
  const pool = ex.mode === 'bank' ? ex.bank ?? [] : gaps[at]?.options ?? []; let k = -1;
  return <div className="gaps"><p className="gaptext" lang="es">{ex.parts.map((p, i) => {
    if (typeof p === 'string') return <span key={i}>{p.split(/\s—\s/).map((t, n) => <span key={n}>{n > 0 && <br />}{t}</span>)}</span>;
    const g = ++k, ok = per?.[g] && (per[g].verdict === 'correct' || per[g].verdict === 'minor'), cls = locked && per ? (ok ? ' good' : ' bad') : '';
    if (typing) return <input key={i} ref={(el) => { refs.current[g] = el; if (g === at) cur.current = el; }} {...noFix} lang="es" className={'gapin' + cls} size={Math.max(6, p.answers[0].length + 1)} value={vals[g]} readOnly={locked} aria-label={`Gap ${g + 1} of ${gaps.length}`} onFocus={() => { setAt(g); cur.current = refs.current[g]; }} onChange={(e) => put(g, e.target.value)} />;
    return <button key={i} type="button" className={'gap' + (at === g && !locked ? ' on' : '') + cls} aria-label={`Gap ${g + 1}: ${ex.mode === 'audio' && !locked && vals[g] ? 'recording chosen' : vals[g] || 'empty'}`} onClick={() => { setAt(g); if (vals[g] && !locked) put(g, ''); }}>{vals[g] ? (ex.mode === 'audio' && !locked ? <Icon n="sounds" size={20} /> : vals[g]) : ' '}</button>;
  })}</p>
    {typing && !locked && <Accents target={cur} value={vals[at]} onChange={(s) => put(at, s)} />}
    {!typing && !locked && <div className="bank" role="group" aria-label="Choices" lang="es">{orderOf(pool.length, seed + ex.id + (ex.mode === 'bank' ? '' : at)).map((i, n) => { const used = ex.mode === 'bank' && vals.includes(pool[i]); return <button key={i} type="button" className={'tile' + (used ? ' used' : vals[at] === pool[i] ? ' on' : '')} aria-disabled={used} onClick={() => !used && choose(pool[i])}>{ex.mode === 'audio' ? <><Icon n="sounds" size={20} /> {n + 1}</> : pool[i]}</button>; })}</div>}
  </div>;
}
const SideView = ({ s, k }: { s: Side; k: number }) => s.img ? <Art n={s.img} alt={`Picture ${k + 1}`} /> : s.audio ? <><Icon n="sounds" /><span className="sr">Recording {k + 1}</span></> : <>{s.t}</>;
function MatchBody({ ex, v, set, submit, locked, seed }: BodyProps<Match>) {
  const m = v as MatchValue, [sel, setSel] = useState<{ c: 'a' | 'b'; i: number } | null>(null), [bad, setBad] = useState(''), [said, setSaid] = useState('');
  const live = ex.continuous ? ex.pairs.map((_, i) => i).filter((i) => !m.done.includes(i)).slice(0, 5) : ex.pairs.map((_, i) => i);
  const col = (c: 'a' | 'b') => orderOf(ex.pairs.length, seed + ex.id + c).filter((i) => live.includes(i));
  const tap = (c: 'a' | 'b', i: number) => {
    if (locked || m.done.includes(i)) return; const s = ex.pairs[i][c]; if (s.audio) say(s.audio, ex.id + i);
    if (!sel || sel.c === c) { setSel({ c, i }); return; }
    const x = c === 'a' ? i : sel.i, y = c === 'b' ? i : sel.i, same = (p: Side, q: Side) => (p.t ?? p.audio ?? p.img) === (q.t ?? q.audio ?? q.img); setSel(null);
    if (x === y || same(ex.pairs[x].b, ex.pairs[y].b)) { const n = { ...m, done: [...m.done, x] }; setSaid('Pair found'); if (n.done.length === ex.pairs.length) submit(n); else set(n); }
    else { set({ ...m, misses: m.misses + 1 }); setBad(`${x}-${y}`); setSaid('Not a pair'); setTimeout(() => setBad(''), 600); }
  };
  return <div className="match">{(['a', 'b'] as const).map((c) => <div key={c} role="group" aria-label={c === 'a' ? 'First column' : 'Second column'}>{col(c).map((i, k) => { const done = m.done.includes(i), on = sel?.c === c && sel.i === i, no = bad && bad.split('-')[c === 'a' ? 0 : 1] === String(i); return <button key={i} type="button" aria-pressed={on} aria-disabled={done} className={'opt' + (done ? ' good' : no ? ' bad' : on ? ' on' : '')} onClick={() => tap(c, i)}><SideView s={ex.pairs[i][c]} k={k} />{done && <Icon n="check" size={16} />}</button>; })}</div>)}<p className="sr" role="status">{said}</p></div>;
}
function Rate({ submit, v, good = 'I got it', again = 'Not yet' }: { submit: (v: Value) => void; v: SelfValue; good?: string; again?: string }) { return <div className="rate"><p className="note">You are the judge here. Be honest, it only changes when you see this again.</p><button type="button" className="btn ghosty" onClick={() => submit({ ...v, self: 'again' })}>{again}</button><button type="button" className="btn" onClick={() => submit({ ...v, self: 'good' })}>{good}</button></div>; }
function Mic({ onHeard, label = 'Speak' }: { onHeard: (h: string[]) => void; label?: string }) {
  const [on, setOn] = useState(false), [err, setErr] = useState(''), stopRef = useRef<(() => void) | null>(null);
  useEffect(() => () => stopRef.current?.(), []);
  const start = () => { setErr(''); setOn(true); const r = listen(); stopRef.current = r.cancel; r.done.then(onHeard, (e: Error) => { if (e.message !== 'cancelled') setErr(e.message); }).finally(() => { stopRef.current = null; setOn(false); }); };
  return <div className="mic"><button type="button" className={'btn round' + (on ? ' rec' : '')} aria-pressed={on} onClick={() => (on ? stopRef.current?.() : start())}><Icon n={on ? 'stop' : 'mic'} /> {on ? 'Listening… tap to stop' : label}</button>{err && <p className="note" role="alert">{err}</p>}</div>;
}
/** Records in memory only, so the learner can compare their voice with the model. */
export function Recorder() {
  const [st, setSt] = useState<'idle' | 'on' | 'done'>('idle'), [url, setUrl] = useState(''), [err, setErr] = useState(''), ctl = useRef<{ stop: () => Promise<string> } | null>(null);
  useEffect(() => () => { void ctl.current?.stop().then(URL.revokeObjectURL); }, []); useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);
  if (!canRecord) return null;
  const start = async () => { setErr(''); try { ctl.current = await record(); setSt('on'); } catch { setErr('The microphone is not available. You can still say it aloud and check yourself.'); } };
  const end = async () => { const c = ctl.current; ctl.current = null; if (c) { setUrl(await c.stop()); setSt('done'); } };
  return <div className="recorder">{st !== 'on' ? <button type="button" className="btn ghosty" onClick={() => void start()}><Icon n="mic" size={20} /> {st === 'done' ? 'Record again' : 'Record to compare'}</button> : <button type="button" className="btn round rec" onClick={() => void end()}><Icon n="stop" size={20} /> Stop recording</button>}{url && st === 'done' && <><audio controls src={url} aria-label="Your recording" /><button type="button" className="link" onClick={() => { setUrl(''); setSt('idle'); }}>Delete</button></>}{err && <p className="note" role="alert">{err}</p>}</div>;
}
function SpeakBody({ ex, v, set, submit, locked }: BodyProps<Speak>) {
  const s = v as SelfValue, rec = useStore((x) => x.settings.recognition) && canRecognize && !ex.open, shown = s.stage === 'compare';
  if (locked) return <div className="model"><Say text={ex.sample} id={ex.id + 'm'} /> <span lang="es">{ex.sample}</span></div>;
  return <div className="speak">{ex.cues && <ul className="cues">{ex.cues.map((c) => <li key={c} lang="es">{c}</li>)}</ul>}{rec && <Mic onHeard={(h) => submit({ heard: h })} />}<Recorder />{!rec && canRecognize && !ex.open && <p className="note"><button type="button" className="link" onClick={() => store.update((q) => ({ ...q, settings: { ...q.settings, recognition: true } }))}>Let the app listen and check my words</button>. Your browser may send the sound to its own speech service.</p>}
    {!shown ? <button type="button" className={'btn' + (rec ? ' ghosty' : '')} onClick={() => set({ ...s, stage: 'compare' })}>I said it. Show me a model</button> : <><div className="model"><Say text={ex.sample} id={ex.id + 'm'} /> <span lang="es">{ex.sample}</span></div>{ex.open && <p className="note">Yours can be different. Did you say all the parts?</p>}<Rate submit={submit} v={s} good="Mine was close" again="I need more practice" /></>}</div>;
}
function FlashBody({ ex, v, set, submit, locked }: BodyProps<Flash>) {
  const s = v as SelfValue, open = s.stage === 'compare' || locked;
  return <div className="flash"><div className="flashcard">{ex.front.img ? <Art n={ex.front.img} /> : <p className="stimtext">{ex.front.t}</p>}{open && <div className="model"><Say text={ex.back} id={ex.id} /> <span lang="es">{ex.back}</span></div>}{open && ex.note && <p className="note"><Rich t={ex.note} /></p>}</div>{!open ? <button type="button" className="btn" onClick={() => { set({ stage: 'compare' }); say(ex.back, ex.id); }}>Show the answer</button> : !locked && <Rate submit={submit} v={s} good="I knew it" />}</div>;
}
function WriteBody({ ex, v, set, submit, locked }: BodyProps<Write>) {
  const s = v as SelfValue, ref = useRef<HTMLTextAreaElement>(null), n = (s.text ?? '').trim().split(/\s+/).filter(Boolean).length, cmp = s.stage === 'compare' || locked, t = ` ${clean(s.text ?? '')} `;
  return <div className="write">{ex.use && <p className="note">Try to use: {ex.use.map((u) => <span key={u} className={'use' + (t.includes(` ${clean(u)} `) ? ' got' : '')} lang="es">{u}{t.includes(` ${clean(u)} `) && <Icon n="check" size={14} />}</span>)}</p>}
    <textarea ref={ref} {...noFix} lang="es" rows={5} readOnly={cmp} aria-label="Your text in Spanish" placeholder="Escribe aquí…" value={s.text ?? ''} onChange={(e) => set({ ...s, text: e.target.value })} />
    {!cmp && <><Accents target={ref} value={s.text ?? ''} onChange={(x) => set({ ...s, text: x })} /><div className="row"><span className="note">{n} words, at least {ex.minWords}</span><button type="button" className="btn" disabled={n < ex.minWords} onClick={() => set({ ...s, stage: 'compare' })}>Compare with a model</button></div></>}
    {cmp && <><div className="model"><p><b>One possible answer</b></p><Say text={ex.sample} id={ex.id} /> <span lang="es">{ex.sample}</span></div><fieldset disabled={locked}><legend>Check your own text</legend>{ex.rubric.map((r, i) => <label key={i} className="tick"><input type="checkbox" checked={!!s.checks?.includes(i)} onChange={() => set({ ...s, checks: s.checks?.includes(i) ? s.checks.filter((x) => x !== i) : [...(s.checks ?? []), i] })} /> {r}</label>)}</fieldset>
      {!locked && <><button type="button" className="link" onClick={() => set({ ...s, stage: 'draft' })}>Improve my text first</button><Rate submit={submit} v={s} good="It does the job" again="I’ll try this again" /></>}</>}
  </div>;
}
function TapBody({ ex, v, set, locked }: BodyProps<Tap>) {
  return <p className="tap" lang="es" role="radiogroup" aria-label={ex.prompt}>{tapWords(ex.sentence).map((w, i) => <button key={i} type="button" role="radio" aria-checked={v === i} aria-disabled={locked} className={'tile' + markOf(locked, v === i, clean(w) === clean(ex.target)).replace(' dim', '')} onClick={() => !locked && set(i)}>{w}</button>)}</p>;
}
function DialogBody({ ex, v, set, submit, locked, onHelp }: BodyProps<Dialog>) {
  const d = v as DialogValue, st = ex.states[d.at], [text, setText] = useState(''), [fb, setFb] = useState(''), [tries, setTries] = useState(0), [en, setEn] = useState(false), ref = useRef<HTMLInputElement>(null), end = useRef<HTMLDivElement>(null);
  const rec = useStore((x) => x.settings.recognition) && canRecognize;
  useEffect(() => { const s = ex.states[d.at]; if (s) say([{ text: s.npc.es, who: s.npc.who }], ex.id + d.at); end.current?.scrollIntoView?.({ block: 'nearest' }); }, [d.at, ex]);
  const move = (mine: string, next: string, miss: boolean) => { const n: DialogValue = { at: next, log: [...d.log, st.npc, { es: mine, me: true }], misses: d.misses + (miss ? 1 : 0) }; setTries(0); setText(''); if (ex.states[next].end !== undefined) submit(n); else set(n); };
  const send = (t: string) => { const a = st.ask!, r = meetsNeed(t, a.need); if (r.ok) { setFb(''); move(t, a.next, false); } else { setTries(tries + 1); if (tries === 0) set({ ...d, misses: d.misses + 1 }); setFb(`I did not find what was needed: ${a.goal.toLowerCase()} You could start with “${r.missing[0][0]}”.`); } };
  return <div className="dialog"><p className="scene">{ex.scene}</p><div className="lines" role="log" aria-label="Conversation">{[...d.log, st.npc].map((l, i) => { const me = 'me' in l && l.me; return <div key={i} className={'line ' + (me ? 'side1 me' : 'side0')}><b>{me ? 'You' : l.who}</b><p lang="es">{l.es} {!me && <Say text={[{ text: l.es, who: l.who }]} id={ex.id + 'l' + i} slow={false} label="Play line" />}</p>{(en || locked) && 'en' in l && l.en && <p className="en">{l.en as string}</p>}</div>; })}</div>
    {!locked && <>{fb && <p className="fbline" role="status"><Icon n="bulb" size={18} /> {fb}</p>}
      {st.options && <div className="opts" role="group" aria-label="Your reply">{st.options.map((o) => <button key={o.es} type="button" className="opt" lang="es" onClick={() => { setFb(o.fb ?? ''); move(o.es, o.next, !o.ok); }}>{o.es}</button>)}</div>}
      {st.ask && <div className="typed" role="group" aria-label="Your reply" onKeyDown={(e) => { if (e.key === 'Enter' && e.target instanceof HTMLInputElement) { e.preventDefault(); if (text.trim()) send(text); } }}><p className="note"><b>{st.ask.goal}</b> Any wording that does this is fine.</p><div className="row"><input ref={ref} {...noFix} lang="es" value={text} placeholder="Escribe tu respuesta" aria-label="Your reply in Spanish" onChange={(e) => setText(e.target.value)} /><button type="button" className="btn" disabled={!text.trim()} onClick={() => send(text)}>Send</button></div><Accents target={ref} value={text} onChange={setText} />{rec && <Mic label="Say your reply" onHeard={(h) => { setText(h[0]); send(h[0]); }} />}{tries > 0 && <button type="button" className="link" onClick={() => { onHelp(); setText(st.ask!.sample); }}>Use an example reply</button>}</div>}
      {!en && <button type="button" className="link" onClick={() => { setEn(true); onHelp(); }}><Icon n="eye" size={18} /> Show English</button>}</>}
    <div ref={end} /></div>;
}
/** A video as one step of a lesson. It plays here, is never required, and is not graded. */
function VideoBody({ ex, v, set }: BodyProps<Teach>) {
  const c = ex.video!, online = useOnline();
  return <article className="teach"><p className="meta"><span className="tag"><Icon n="video" size={18} /> Video, {Math.max(1, Math.round(c.seconds / 60))} min</span><span className="tag">In {c.lang === 'es' ? 'Spanish' : 'English'}</span></p><h1>{ex.title}</h1><p>{c.why}</p><p><b>First:</b> {c.before}</p>
    {!online ? <p className="alert">You are offline, so the video cannot load. Go on with the lesson and play it again later to watch.</p> : v === 'played' ? <div className="embed"><p role="status">Loading the video…</p><iframe title={c.title} src={`https://www.youtube-nocookie.com/embed/${c.id}?autoplay=1&playsinline=1&rel=0`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /></div> : <button type="button" className="poster" onClick={() => { stop(); set('played'); }}><Icon n="play" size={44} fill /> Play video</button>}
    <p className="note">“{c.title}” by {c.channel}. Playing loads it from YouTube into this page.</p><p><b>After watching:</b></p><ul>{c.after.map((a) => <li key={a}>{a}</li>)}</ul></article>;
}
function TeachBody({ ex }: BodyProps<Teach>) {
  const pics = ex.title === 'New words';
  return <article className="teach"><h1>{ex.title}</h1>{ex.body.map((p, i) => <p key={i}><Rich t={p} /></p>)}{ex.table && <Table rows={ex.table} />}
    {ex.examples.length > 0 && <ul className={pics ? 'newwords' : 'examples'}>{ex.examples.map((l, i) => <li key={i}>{pics ? l.who && <Art n={l.who} /> : null}<Say text={l.es} id={ex.id + i} slow={!pics} /><div><p lang="es">{!pics && l.who && <b>{l.who}: </b>}{l.es}</p><p className="en">{l.en}</p></div></li>)}</ul>}</article>;
}
export function Body(p: BodyProps) {
  switch (p.ex.kind) {
    case 'choice': return <ChoiceBody {...p} ex={p.ex} />; case 'multi': return <MultiBody {...p} ex={p.ex} />; case 'tiles': return <TilesBody {...p} ex={p.ex} />;
    case 'typed': return <TypedBody {...p} ex={p.ex} />; case 'gaps': return <GapsBody {...p} ex={p.ex} />; case 'match': return <MatchBody {...p} ex={p.ex} />;
    case 'speak': return <SpeakBody {...p} ex={p.ex} />; case 'flash': return <FlashBody {...p} ex={p.ex} />; case 'write': return <WriteBody {...p} ex={p.ex} />;
    case 'tap': return <TapBody {...p} ex={p.ex} />; case 'dialog': return <DialogBody {...p} ex={p.ex} />; case 'teach': return p.ex.video ? <VideoBody {...p} ex={p.ex} /> : <TeachBody {...p} ex={p.ex} />;
  }
}
