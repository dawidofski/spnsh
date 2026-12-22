import { useEffect, useRef, useState } from 'react';
import { concepts, getExercise, getNode, getUnit, nodes } from '../content';
import { AWARDS, newAwards } from '../engine/awards';
import { planFor } from '../engine/daily';
import { evaluate, ready, restore, solve, spoken, written, type Value } from '../engine/evaluate';
import { isGood } from '../engine/grade';
import { currentNode } from '../engine/path';
import { extendPlacement } from '../engine/placement';
import { advance, finish, record, setDraft, startNode, watched, type Summary } from '../engine/session';
import { mastery } from '../engine/srs';
import { prefetch, soundsOf } from '../media/clips';
import { say, stop, tone, useSpeech } from '../media/speech';
import { store, useSaveError, useStore } from '../store/store';
import { MAX_DISPUTES, type State } from '../store/state';
import type { Exercise, Result } from '../types';
import { Body, Lines, StimView } from './bodies';
import { Bar, Icon, Rich, Say } from './kit';
import { go, useNow } from './router';
import { startStep } from './today';

let last: Summary | null = null;
/** Opens a node: resumes it if it is the one in progress, otherwise starts it. */
export function openNode(id: string) { store.update((s) => (s.session?.nodeId === id && s.session.mode !== 'skip' ? advance(s) : startNode(s, id, Date.now()))); go('play'); }
export const resume = () => { store.update(advance); go('play'); };
function complete() { let out = null as Summary | null; store.update((s) => { const f = finish(s, Date.now(), newAwards); if (!f) return s; out = f.summary; return f.state; }); if (!out) return; last = out; store.snapshot('daily'); store.snapshot('lesson'); go('done', true); }

const TITLE: Record<string, string> = { correct: 'Correct', minor: 'Almost perfect', partial: 'Partly right', wrong: 'Not yet', 'self-good': 'Noted', 'self-again': 'You will see this again soon', skipped: 'Skipped' };
const NO_HELP = new Set(['checkpoint', 'skip', 'placement', 'summit']);

function Feedback({ ex, res, given, onRight }: { ex: Exercise; res: Result; given?: string; onRight?: () => void }) {
  const good = isGood(res.verdict), c = concepts.get(ex.concept), voice = spoken(ex), showRight = res.expected && res.verdict !== 'correct' && ex.kind !== 'dialog' && ex.kind !== 'match';
  return <div className={'fb ' + (good ? 'good' : res.verdict === 'partial' ? 'part' : 'bad')} role="status" aria-live="polite">
    <p className="fbh"><Icon n={good ? 'check' : res.verdict === 'partial' ? 'bulb' : 'close'} /> {TITLE[res.verdict]}</p>
    {given && !good && <p className="note">You wrote: <span lang="es">{given}</span></p>}
    {showRight && <p><b>{good ? 'Standard form:' : 'Answer:'}</b> {res.expected}</p>}
    {res.note && <p><Rich t={res.note} /></p>}{ex.why && res.note !== ex.why && <p><Rich t={ex.why} /></p>}
    <div className="row">{voice && ex.kind !== 'speak' && ex.kind !== 'write' && <Say text={voice} id={ex.id + 'fb'} />}{!good && c && <details><summary>The rule: {c.name}</summary><p><Rich t={c.def} /></p><a href={'#/guide/' + ex.unitId}>Open the unit guide</a></details>}{onRight && <button type="button" className="link" onClick={onRight}>Mine was right too</button>}</div>
  </div>;
}
function Item({ ex, index, onTime }: { ex: Exercise; index: number; onTime: (run: boolean) => void }) {
  const ses = store.state.session!, stored = useRef(ses.draft);
  const [v, setV] = useState<Value>(() => restore(ex, ses.draft)), [help, setHelp] = useState(() => !!ses.draft && ses.draft.includes('"help":true') && ses.draft.includes(`"${ex.id}"`));
  const [res, setRes] = useState<Result | null>(null), [hint, setHint] = useState(false), [t0] = useState(() => Date.now()), timer = useRef<ReturnType<typeof setTimeout>>(undefined), sent = useRef(false), box = useRef<HTMLButtonElement>(null), before = useRef<State | null>(null), gave = useRef(false);
  const done = !!res || ses.results.length > index, last_ = index + 1 >= ses.queue.length, timed = !!ses.seconds, test = NO_HELP.has(ses.mode);
  const { status } = useSpeech(), hearing = useStore((s) => s.settings.listening), st = ex.stim;
  const audioOnly = (!!st?.audio && !st.text) || !!st?.hidden, shown = help || (audioOnly && (status === 'none' || status === 'unsupported'));
  const keep = (val: Value, h: boolean) => { stored.current = JSON.stringify({ ex: ex.id, v: val, help: h }); clearTimeout(timer.current); timer.current = setTimeout(() => { if (!sent.current && stored.current) store.update((s) => (s.session?.id === ses.id && s.session.i === index ? setDraft(s, stored.current!) : s)); }, 300); };
  const clip = ex.kind === 'teach' ? ex.video : undefined, playAt = useRef(t0), played = !!clip && v === 'played';
  const set = (val: Value) => { if (clip) playAt.current = Date.now(); setV(val); keep(val, help); };
  const onHelp = () => { setHelp(true); keep(v, true); };
  const settle = (r: Result) => {
    if (sent.current) return; sent.current = true; clearTimeout(timer.current); stop(); onTime(false);
    before.current = store.state;
    store.update((s) => { const n = extendPlacement(record(s, ex, r, shown, Date.now(), (Date.now() - t0) / 1000)); return ex.kind === 'write' && (v as { text?: string })?.text ? { ...n, drafts: Object.fromEntries([...Object.entries(n.drafts).filter(([k]) => k !== ex.id), [ex.id, (v as { text: string }).text]].slice(-80)) } : n; });
    if (ex.kind === 'teach') { if (clip && played) store.update((s) => watched(s, clip, Date.now(), (Date.now() - playAt.current) / 1000)); next(); return; }
    setRes(r); tone(isGood(r.verdict));
    if (timed && r.verdict === 'correct') setTimeout(next, 450); else requestAnimationFrame(() => box.current?.focus({ preventScroll: true }));
  };
  const submit = (val: Value) => { setV(val); if (ready(ex, val)) settle(evaluate(ex, val)); };
  const next = () => { const s = store.state.session; if (!s) return; if (s.results.length >= s.queue.length) { if (s.mode === 'placement') go('placed', true); else complete(); } else { store.update(advance); } };
  /** No list of answers is complete, so the learner can overrule the marking. The answer is recorded again from the state before it was marked. */
  const overrule = () => { const b = before.current; if (!b) return; const r: Result = { verdict: 'self-good', note: 'Counted as right, and kept in your list of answers to check. Compare it with the standard form once more.', expected: res?.expected }; let ok = false; store.update((s) => { if (s.rev !== b.rev + 1) return s; ok = true; const mine = { ex: ex.id, given: written(ex, v), expected: res?.expected ?? '', at: Date.now() }; return { ...record(b, ex, r, shown, Date.now(), (Date.now() - t0) / 1000), disputes: [...b.disputes.filter((d) => d.ex !== mine.ex || d.given !== mine.given), mine].slice(-MAX_DISPUTES), rev: s.rev, savedAt: s.savedAt }; }); /* another tab saved in between: keep its work */ if (ok) setRes(r); box.current?.focus({ preventScroll: true }); };
  const canOverrule = !!res && !gave.current && ses.mode !== 'placement' && !timed && !isGood(res.verdict) && (ex.kind === 'typed' || ex.kind === 'tiles' || (ex.kind === 'gaps' && ex.mode === 'type'));
  const giveUp = () => { gave.current = true; settle(['speak', 'match', 'dialog', 'write', 'flash'].includes(ex.kind) ? { verdict: 'skipped' } : { ...evaluate(ex, solve(ex)), verdict: 'wrong', note: undefined, expected: evaluate(ex, solve(ex)).expected }); };
  useEffect(() => { if (hearing && !done && ex.stim && (ex.stim.audio || ex.stim.hidden)) say(ex.stim.dialogue ? ex.stim.dialogue.map((l) => ({ text: l.es, who: l.who })) : ex.stim.audio!, ex.id + ':s'); onTime(!done); window.scrollTo?.(0, 0); return () => clearTimeout(timer.current);
    // runs once per question: Item is keyed by position
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const auto = ['match', 'speak', 'flash', 'write', 'dialog'].includes(ex.kind) && !done;
  return <form className="item" onSubmit={(e) => { e.preventDefault(); if (done) next(); else if (!auto && ready(ex, v)) submit(v); }}>
    <div className="work">{ses.queue[index].retry && <p className="tag"><Icon n="review" size={18} /> Same idea, new question</p>}{ex.prompt && <h1 className="prompt">{ex.prompt}</h1>}
      {ex.stim && <StimView s={ex.stim} id={ex.id + ':s'} locked={done} help={shown} onHelp={onHelp} canShow={ses.mode !== 'summit'} />}
      <Body ex={ex} v={v} set={set} submit={submit} locked={done && ex.kind !== 'teach'} res={res} seed={ses.seed} help={shown} onHelp={onHelp} />
      {hint && !done && <p className="hintbox"><Icon n="bulb" size={20} /> {ex.hint}</p>}</div>
    <div className={'foot' + (done ? ' answered' : '')}>
      {res && <Feedback ex={ex} res={res} given={ex.kind === 'typed' ? (v as string) : undefined} onRight={canOverrule ? overrule : undefined} />}{done && !res && <p className="note">Your answer was saved.</p>}
      <div className="acts">{!done && ex.kind !== 'teach' && <>{ex.hint && !hint && !test && <button type="button" className="btn ghosty" onClick={() => { setHint(true); onHelp(); }}><Icon n="bulb" size={20} /> Hint</button>}<button type="button" className="btn ghosty" onClick={giveUp}>{['speak', 'match', 'dialog', 'write', 'flash'].includes(ex.kind) ? 'Skip' : 'I don’t know'}</button></>}
        {!auto && <button ref={box} className={'btn wide' + (clip && !played && !done ? ' ghosty' : '')} disabled={!done && !ready(ex, v)}>{done || ex.kind === 'teach' ? (clip && !played && !done ? 'Skip the video' : last_ && ses.queue.length <= index + 1 ? 'Finish' : 'Continue') : 'Check'}</button>}</div>
    </div></form>;
}
/** Timed rounds only run while a question is open and the page is visible; feedback and pauses do not cost time. */
function Timer({ running }: { running: boolean }) {
  const ses = useStore((s) => s.session)!, [left, setLeft] = useState(() => { const s = store.state; return Math.min(ses.seconds! * 1000, Math.max(3000, ses.endsAt! - Math.max(s.savedAt, ses.startedAt))); }), ref = useRef(left);
  useEffect(() => { let t = Date.now(); const id = setInterval(() => { const n = Date.now(), dt = n - t; t = n; if (!running || document.hidden) return; ref.current = Math.max(0, ref.current - dt); setLeft(ref.current); if (ref.current <= 0) { clearInterval(id); complete(); } }, 200); return () => { clearInterval(id); store.update((s) => (s.session?.id === ses.id ? { ...s, session: { ...s.session, endsAt: Date.now() + ref.current } } : s)); }; }, [running, ses.id]);
  return <span className="timer" role="timer" aria-label={`${Math.ceil(left / 1000)} seconds left`}><Icon n="clock" size={18} /> {Math.ceil(left / 1000)}</span>;
}
function Story({ nodeId, onDone }: { nodeId: string; onDone: () => void }) {
  const n = getNode(nodeId)!, [en, setEn] = useState(false), all = n.story!.map((l) => ({ text: l.es, who: l.who }));
  return <div className="item"><div className="work story"><h1>{n.title}</h1><p className="note">{n.goal}. Listen first, then read. Questions come after.</p><div className="row"><Say text={all} id="story" big label="Play the whole story" /><label className="tick"><input type="checkbox" checked={en} onChange={() => setEn(!en)} /> Show English</label></div><Lines list={n.story!} id="story" english={en} onHelp={() => undefined} /></div><div className="foot"><div className="acts"><button className="btn wide" onClick={onDone}>Go to the questions</button></div></div></div>;
}
export function Player() {
  const ses = useStore((s) => s.session), err = useSaveError(), savedAt = useStore((s) => s.savedAt), [run, setRun] = useState(false), [read, setRead] = useState(false);
  useEffect(() => { const q = store.state.session; if (!q) return; const n = q.nodeId ? getNode(q.nodeId) : undefined; void prefetch([...(n?.story ?? []).map((l) => ({ text: l.es, who: l.who })), ...q.queue.flatMap((x) => { const e = getExercise(x.ex); return e ? soundsOf(e) : []; })]); }, [ses?.id]);
  if (!ses) return <div className="page"><h1>Nothing in progress</h1><p>Your last activity is finished and saved.</p><a className="btn" href="#/learn">Go to the trail</a></div>;
  const item = ses.queue[Math.min(ses.i, ses.queue.length - 1)], ex = getExercise(item.ex), node = ses.nodeId ? getNode(ses.nodeId) : undefined, total = ses.mode === 'placement' ? Math.max(12, ses.queue.length) : ses.queue.length;
  const leave = () => { stop(); go(ses.nodeId ? 'learn' : ses.mode === 'placement' ? 'welcome' : 'practice'); };
  return <main className="player"><header className="phead"><button type="button" className="icon" aria-label="Save and leave" onClick={leave}><Icon n="close" /></button><Bar v={ses.results.length / total} label="Progress in this activity" />{ses.seconds ? <Timer running={run} /> : <span className={'saved' + (err ? ' err' : '')} title={savedAt ? new Date(savedAt).toLocaleTimeString() : ''}>{err ? 'Not saved' : 'Saved'}</span>}</header>
    {node?.story && ses.i === 0 && !ses.results.length && !read ? <Story nodeId={node.id} onDone={() => { stop(); setRead(true); }} />
      : ex ? <Item key={ses.id + ':' + ses.i} ex={ex} index={ses.i} onTime={setRun} />
      : <div className="page"><h1>This question was replaced</h1><p>The course was updated since you started. Your progress is safe.</p><button className="btn" onClick={() => store.update((s) => { const q = s.session!, queue = q.queue.filter((x) => getExercise(x.ex)); return { ...s, session: queue.length ? { ...q, queue, results: q.results.filter((r) => getExercise(r.ex)), i: Math.min(q.results.filter((r) => getExercise(r.ex)).length, queue.length - 1) } : null }; })}>Continue</button></div>}
  </main>;
}
export function Done() {
  const s = useStore((x) => x), now = useNow(), r = last;
  if (!r) return <div className="page"><h1>All saved</h1><a className="btn" href="#/learn">Go to the trail</a></div>;
  const next = currentNode(s), test = r.mode === 'checkpoint' || r.mode === 'skip', unit = r.unitId ? getUnit(r.unitId) : undefined, name = (c: string) => concepts.get(c)?.name ?? c;
  const later = [...r.weak, ...r.strong].map((c) => s.concepts[c]?.due).filter((d): d is number => !!d && d > now).sort((a, b) => a - b)[0], ask = s.settings.remindEvery > 0 && (s.nodesSinceExport >= s.settings.remindEvery || (r.mode === 'checkpoint' && r.passed && r.first));
  const plan = planFor(s, now), inPlan = r.passed && (r.nodeId ? r.mode === 'node' || r.mode === 'checkpoint' : r.mode === 'today' || r.mode === 'words' || r.mode === 'speaking'), step = inPlan && plan.next && !(plan.next.id === 'trail' && r.nodeId) ? plan.next : undefined;
  return <main className="page done"><div className={'summit ' + (r.passed ? 'yes' : 'no')} aria-hidden="true"><Icon n={r.passed ? (test ? 'checkpoint' : 'check') : 'review'} size={52} /></div>
    <h1>{!r.passed ? 'Not there yet, and that is useful' : test ? `Passed: ${unit?.title ?? r.title}` : r.nodeId ? `${r.title}: done` : `${r.title}: finished`}</h1>
    {r.passed && r.mode === 'checkpoint' && unit && <><p>You can now:</p><ul className="ticks">{unit.goals.map((g) => <li key={g}><Icon n="check" size={18} /> {g}</li>)}</ul></>}
    {!r.passed && <p>You need 80% without help to pass. {r.mode === 'skip' ? 'Your place on the trail has not changed.' : 'Look at the points below, then try again. Nothing is lost.'}</p>}
    <dl className="facts"><div><dt>Right first time</dt><dd>{r.good} of {r.asked}</dd></div><div><dt>Used help</dt><dd>{r.helped}</dd></div>{r.selfRated > 0 && <div><dt>Judged by you</dt><dd>{r.selfRated}</dd></div>}<div><dt>Next review</dt><dd>{later ? (later - now < 3_600_000 ? 'within the hour' : later - now < 86_400_000 ? 'within a day' : new Date(later).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'short' })) : 'when something is due'}</dd></div></dl>
    {r.weak.length > 0 && <section><h2>Worth another look</h2><ul className="plain">{r.weak.map((c) => <li key={c}><b>{name(c)}</b><br />{concepts.get(c)?.def && <Rich t={concepts.get(c)!.def} />}</li>)}</ul></section>}
    {r.strong.length > 0 && <section><h2>Practised</h2><ul className="plain">{r.strong.map((c) => <li key={c}>{name(c)} <span className="tag">{mastery(s.concepts[c], now)}</span></li>)}</ul></section>}
    {r.awards.length > 0 && <section className="award"><h2>New badge</h2>{r.awards.map((a) => <p key={a}><Icon n="star" fill /> <b>{AWARDS.find((x) => x.id === a)?.name}</b> {AWARDS.find((x) => x.id === a)?.how}</p>)}</section>}
    {ask && <p className="reminder"><Icon n="save" /> <span>Good moment to save a copy of your progress outside this browser. <a href="#/backup">Export a backup</a></span></p>}
    {inPlan && plan.total > 0 && <p className="planline"><Icon n={plan.next ? 'checkpoint' : 'check'} size={20} /> {plan.next ? `Today: ${plan.done} of ${plan.total} done.` : 'That was today’s plan. Anything more is a bonus.'}</p>}
    <div className="acts col">{step && <button className="btn wide" onClick={() => startStep(step.id)}>Next today: {step.title}</button>}{!r.passed && r.nodeId && r.mode === 'checkpoint' ? <><button className="btn wide" onClick={() => openNode(r.nodeId!)}>Try the checkpoint again</button>{unit && <a className="btn ghosty" href={'#/guide/' + unit.id}>Read the unit guide</a>}</> : r.nodeId && next ? <button className={'btn' + (step ? ' ghosty' : ' wide')} onClick={() => openNode(next.id)}>Next: {next.title}</button> : null}<a className={'btn' + (step || (r.nodeId && (next || !r.passed)) ? ' ghosty' : ' wide')} href={r.nodeId ? '#/learn' : '#/practice'}>{r.nodeId ? 'Back to the trail' : 'Back to practice'}</a></div>
    {r.nodeId && !next && r.passed && <p>You have completed everything that is published so far: {nodes.length} activities.</p>}
  </main>;
}
