/** Practice exams: an overview per level, and a paper with its own clock, no feedback until the end, and a review afterwards. */
import { useCallback, useEffect, useRef, useState } from 'react';
import { EXAMS, isLevel, loadExam, PAPERS } from '../content/exams';
import type { Exam, ExamLevel, MakeTask, PaperId, TestTask } from '../content/exams/dsl';
import { answer, change, handIn, isRight, isTest, MAX, minutesOf, paperId, rightOf, scoreOf, spend, startPaper, ticksOf, tooShort, verdictOf, wordCount } from '../engine/exam';
import { sentences } from '../media/clips';
import { say, stop, useSpeech, type Part } from '../media/speech';
import type { ExamRec } from '../store/state';
import { store, useStore } from '../store/store';
import { Accents, noFix, Recorder } from './bodies';
import { Icon, Say, Sheet, Top, when } from './kit';
import { go, useNow } from './router';

const NAME = Object.fromEntries(PAPERS.map((p) => [p.id, p.name])) as Record<PaperId, string>;
const clock = (n: number) => `${Math.floor(n / 60)}:${String(Math.floor(n % 60)).padStart(2, '0')}`;

function useExam(level: string): Exam | 'load' | 'fail' {
  const [got, setGot] = useState<{ level: string; exam: Exam | 'fail' } | null>(null);
  useEffect(() => { let live = true; if (isLevel(level)) loadExam(level).then((exam) => live && setGot({ level, exam }), () => live && setGot({ level, exam: 'fail' })); return () => { live = false; }; }, [level]);
  return got?.level === level ? got.exam : 'load';
}
export function ExamPage({ level, paper }: { level: string; paper?: string }) {
  const e = useExam(level), p = PAPERS.find((x) => x.id === paper)?.id;
  if (!isLevel(level)) return <main className="page"><h1>There is no such exam</h1><a className="btn" href="#/practice">Go to practice</a></main>;
  if (e === 'load') return <main className="boot"><h1 className="sr">Practice exam</h1><p role="status">Opening the exam…</p></main>;
  if (e === 'fail') return <main className="page" role="alert"><h1>The exam did not load</h1><p>Check your connection and try again. Your answers are safe.</p><button type="button" className="btn" onClick={() => location.reload()}>Try again</button></main>;
  return p ? <Paper key={level + p} e={e} p={p} /> : <Hub e={e} />;
}
function Hub({ e }: { e: Exam }) {
  const s = useStore((x) => x), now = useNow(), L = e.level.toUpperCase(), v = verdictOf(s, e.level);
  const status = (r: ExamRec | undefined, p: PaperId) => !r ? `${minutesOf(e, p)} min, ${e[p].tasks.length} tasks` : r.phase === 'done' ? `${r.score} of ${MAX} points, ${when(r.at, now)}${r.best > (r.score ?? 0) ? `, best ${r.best}` : ''}` : r.phase === 'check' ? 'Handed in, waiting for you to check it' : `Started, ${r.left ? `${Math.ceil(r.left / 60)} min left` : 'time is up'}`;
  return <main className="page"><Top title={`${L} practice exam`} back="practice" />
    <p>Four papers in the style of the DELE {L} exam. Take them on different days or in one go. The clock runs only while a paper is open, and you see the answers after you hand it in.</p>
    <ul className="plain papers">{PAPERS.map(({ id, name, icon }) => { const r = s.exams[paperId(e.level, id)]; return <li key={id}><a className="mode" href={`#/exam/${e.level}/${id}`}><Icon n={icon} /><span><b>{name}</b><small>{status(r, id)}</small></span><Icon n={r?.phase === 'done' ? 'check' : 'next'} size={20} /></a></li>; })}</ul>
    <h2>Where you stand</h2>
    <ul className="plain">{v.parts.map((x) => <li key={x.name} className="row standing"><b>{x.name}</b><span>{x.got === null ? 'not finished yet' : `${x.got} of ${x.of}`}</span><small>{x.need} needed</small></li>)}</ul>
    {v.passed !== null && <p className={'fb ' + (v.passed ? 'good' : 'part')} role="status"><b>{v.passed ? 'You are above the line in every part of this practice exam.' : 'Not every part is above the line yet.'}</b> {v.passed ? 'That is a good sign, not a promise.' : 'A strong part does not make up for a weak one, so practise the weak one first.'}</p>}
    <details><summary>How far you can trust this</summary><p>The tasks were written for this app. They are not official DELE questions, and at some levels there are fewer of them than in the real exam. Reading and listening are marked by the app. Writing and speaking are marked by you with a checklist, so that part of the score is only as honest as you are. Ask a teacher to read your texts if you plan to take the exam.</p><p>The recordings use computer voices, which are clearer than real speech. A real exam uses different voices, accents and some background noise.</p>{e.level === 'c1' || e.level === 'c2' ? <p>The real {L} exam changed in 2024. These tasks follow the new version as far as it could be checked.{e.level === 'c2' && ' It joins reading and listening in one paper, so it has three papers instead of four, and you must pass each one. This exam asks for 15 of 25 in all four.'}</p> : null}<p>Check the current rules and dates with the Instituto Cervantes before you register, because the exams change.</p></details>
  </main>;
}
function Paper({ e, p }: { e: Exam; p: PaperId }) {
  const id = paperId(e.level, p), r = useStore((s) => s.exams[id]), tasks = e[p].tasks, L = e.level.toUpperCase();
  const [ask, setAsk] = useState(false), [again, setAgain] = useState(false), live = !!r && r.phase !== 'done', at = Math.min(r?.task ?? 0, tasks.length - 1);
  const draft = useRef<{ key: string; text: string } | null>(null), top = useRef<HTMLHeadingElement>(null);
  const flush = useCallback(() => { const d = draft.current; draft.current = null; if (d) store.update((s) => answer(s, id, d.key, d.text)); }, [id]);
  useEffect(() => { window.addEventListener('pagehide', flush); return () => { window.removeEventListener('pagehide', flush); flush(); }; }, [flush]);
  const move = (n: number) => { flush(); stop(); store.update((s) => change(s, id, () => ({ task: n }))); window.scrollTo?.(0, 0); top.current?.focus(); };
  if (!r || again) return <main className="page"><Top title={`${NAME[p]}, ${L}`} back={'exam/' + e.level} /><p className="big">{minutesOf(e, p)} minutes, {tasks.length} tasks</p>
    <ul>{p === 'listening' && <li>You can play each recording twice, as in the exam.</li>}{isTest(p) ? <li>A wrong answer costs nothing, so never leave a question empty.</li> : <li>The app cannot mark this. Afterwards you compare your work with a sample answer and a checklist.</li>}{p === 'speaking' && <li>{e.speaking.prepare} minutes to prepare and {e.speaking.minutes} to speak. In the real exam you talk with an examiner. Here you answer aloud, and you can record yourself. Recordings stay on this device and disappear when you leave the paper.</li>}<li>If you leave, the clock stops and your answers stay.</li></ul>
    {again && <p className="note">Your earlier answers to this paper will be replaced. Your best score stays.</p>}
    <div className="acts"><button type="button" className="btn" onClick={() => { store.update((s) => startPaper(s, id, minutesOf(e, p), Date.now())); setAgain(false); window.scrollTo?.(0, 0); }}>Start the clock</button><a className="btn ghosty" href={'#/exam/' + e.level}>Not now</a></div></main>;
  const items = isTest(p) ? (tasks as TestTask[]).flatMap((t) => t.items) : [], empty = isTest(p) ? items.filter((i) => !r.ans[i.id]).length : p === 'writing' ? (tasks as MakeTask[]).filter((t) => !wordCount(r.ans[t.key])).length : 0, last = at === tasks.length - 1;
  const give = () => { flush(); setAsk(false); stop(); store.update((s) => change(handIn(s, e, p, Date.now()), id, () => ({ task: 0 }))); window.scrollTo?.(0, 0); top.current?.focus(); };
  if (r.phase === 'done') return <main className="page examdone"><Top title={`${NAME[p]}, ${L}`} back={'exam/' + e.level} />
    <p className="score"><b>{r.score}</b> of {MAX} points</p><p>{isTest(p) ? `${rightOf(tasks as TestTask[], r)} of ${items.length} right.` : 'From your own checklist.'} {r.left === 0 && 'You went on after the time was up, so the real result would be lower.'}{p === 'listening' && (tasks as TestTask[]).some((t) => r.ans[t.key + ':r']) && ' You read at least one recording, so this is partly a reading score.'}</p>
    <div className="acts"><a className="btn" href={'#/exam/' + e.level}>Back to the exam</a><button type="button" className="btn ghosty" onClick={() => { setAgain(true); window.scrollTo?.(0, 0); }}>Take it again</button></div>
    <h2>Your answers</h2>{tasks.map((t, i) => <details key={t.key} className="taskback" open={i === 0}><summary><span>{i + 1}. <span lang="es">{t.title}</span></span></summary>{'items' in t ? <TestView t={t} r={r} id={id} done /> : <MakeView t={t} r={r} id={id} phase="done" p={p} draft={draft} flush={flush} />}</details>)}</main>;
  return <main className="player exam"><header className="phead"><button type="button" className="icon" aria-label="Save and leave" onClick={() => go('exam/' + e.level)}><Icon n="close" /></button><b className="which">{NAME[p]}, task {at + 1} of {tasks.length}</b>{r.phase === 'run' ? <Clock id={id} left={r.left} listening={p === 'listening'} /> : <span className="saved">Check</span>}</header>
    <div className="work"><h1 className="prompt" tabIndex={-1} ref={top} lang="es">{tasks[at].title}</h1>
      {r.phase === 'run' && r.left === 0 && <p className="alert" role="alert"><b>The time is up.</b> In the exam you would stop here. You can hand in now, or finish without the clock to practise.</p>}
      {/* Writing and speaking tasks stay on the page while hidden, so a recording is still there when it is checked. */}
      {tasks.map((t, i) => 'items' in t ? (i === at ? <TestView key={t.key} t={t} r={r} id={id} /> : null) : <div key={t.key} hidden={i !== at}><MakeView t={t} r={r} id={id} phase={r.phase === 'check' ? 'check' : 'run'} p={p} draft={draft} flush={flush} /></div>)}</div>
    <div className="foot"><div className="acts"><button type="button" className="btn ghosty" disabled={!at} onClick={() => move(at - 1)}>Back</button>{!last ? <button type="button" className="btn" onClick={() => move(at + 1)}>Next task</button> : <button type="button" className="btn" onClick={() => { flush(); setAsk(true); }}>{r.phase === 'check' ? 'Save my score' : 'Hand in'}</button>}</div></div>
    <Sheet open={ask && live} onClose={() => setAsk(false)} title={r.phase === 'check' ? 'Save this score?' : 'Hand in this paper?'}><p>{r.phase === 'check' ? `Your checklist gives ${scoreOf(e, p, r)} of ${MAX} points. You cannot change it afterwards.` : empty ? `${empty} ${isTest(p) ? (empty === 1 ? 'question is' : 'questions are') : empty === 1 ? 'text is' : 'texts are'} still empty.` : isTest(p) ? 'Every question has an answer.' : 'Next you compare your work with a sample answer.'}</p><div className="acts"><button type="button" className="btn" onClick={give}>{r.phase === 'check' ? 'Save it' : 'Yes, hand in'}</button><button type="button" className="btn ghosty" onClick={() => setAsk(false)}>Keep working</button></div></Sheet></main>;
}
/** Counts only while the screen is visible, and saves every five seconds and on leaving. */
function Clock({ id, left, listening }: { id: string; left: number; listening: boolean }) {
  const [gone, setGone] = useState(0), ms = useRef(0);
  useEffect(() => {
    let t = Date.now(); const save = () => { const sec = Math.floor(ms.current / 1000); if (sec < 1) return; ms.current -= sec * 1000; setGone(0); store.update((s) => spend(s, id, sec, Date.now(), listening)); };
    const h = setInterval(() => { const n = Date.now(), dt = n - t; t = n; if (document.hidden) return; ms.current += Math.min(dt, 5000); if (ms.current >= 5000) save(); else setGone(Math.floor(ms.current / 1000)); }, 500);
    return () => { clearInterval(h); save(); };
  }, [id, listening]);
  const n = Math.max(0, left - gone);
  return <span className={'timer' + (n < 300 ? ' low' : '')} role="timer" aria-label={`${Math.ceil(n / 60)} minutes left`}>{clock(n)}</span>;
}
const Gapped = ({ t }: { t: string }) => <>{t.split(/(\[\d+\])/).map((x, i) => (/^\[\d+\]$/.test(x) ? <b key={i} className="gapno">{x.slice(1, -1)}</b> : x))}</>;
const Script = ({ parts }: { parts: Part[] }) => <div className="script" lang="es">{parts.map((x, i) => <p key={i}>{x.who && x.who !== 'Voz' && <b>{x.who}: </b>}{x.text}</p>)}</div>;
/** Two plays per recording during the paper; afterwards as often as you like. */
function Recording({ parts, id, tag, r, done }: { parts: Part[]; id: string; tag: string; r: ExamRec; done?: boolean }) {
  const { status, failed, playing } = useSpeech(), wants = useStore((s) => s.settings.listening), used = Number(r.ans[tag + ':p'] ?? 0), me = playing === `${id}.${tag}`, mute = status === 'none' || status === 'unsupported' || failed || !wants, read = done || !!r.ans[tag + ':r'], out = !done && used >= 2;
  const play = () => { if (me) { stop(); return; } if (!done) store.update((s) => answer(s, id, tag + ':p', String(used + 1))); say(sentences(parts), `${id}.${tag}`); };
  return <div className="recording">{!(status === 'none' || status === 'unsupported') && <><button type="button" className="btn" disabled={(out && !me) || status === 'loading'} onClick={play}><Icon n={me ? 'stop' : 'sounds'} /> {me ? 'Stop' : done || !used ? 'Play the recording' : out ? 'Played twice' : 'Play it again'}</button>{!done && <span className="note">{used} of 2 plays used</span>}</>}
    {mute && !read && <p className="note">{failed && status === 'ready' ? 'The sound did not play.' : wants ? 'This device has no Spanish voice.' : 'Listening is switched off in your settings.'} <button type="button" className="link" onClick={() => store.update((s) => answer(s, id, tag + ':r', '1'))}>Read the recording instead</button></p>}
    {read && <details open={!done}><summary>What was said</summary><Script parts={parts} /></details>}</div>;
}
function TestView({ t, r, id, done }: { t: TestTask; r: ExamRec; id: string; done?: boolean }) {
  const set = (k: string, v: string) => store.update((s) => answer(s, id, k, v)), abc = (i: number) => String.fromCharCode(65 + i), wide = !!(t.text || t.list);
  return <><p className="intro" lang="es">{t.intro}</p><div className={wide ? 'split' : ''}>
    {(wide || t.audio) && <div className="source">{t.audio && <Recording parts={t.audio} id={id} tag={t.key} r={r} done={done} />}{t.text && <div className="passage" lang="es"><p><Gapped t={t.text} /></p></div>}{t.list && <ol className="letters" lang="es">{t.list.map((x, i) => <li key={i}><b>{abc(i)}</b> <span>{x}</span></li>)}</ol>}</div>}
    <ol className="qs">{t.items.map((q, n) => { const mine = r.ans[q.id], ok = isRight(t, q, r); return <li key={q.id}><fieldset disabled={done}><legend><b>{n + 1}.</b> <span lang="es">{q.q}</span></legend>
      {t.list ? <select aria-label={`Answer ${n + 1}`} lang="es" value={mine ?? ''} onChange={(ev) => set(q.id, ev.target.value)}><option value="">Elige…</option>{t.list.map((x, i) => { const by = t.items.findIndex((o) => o.id !== q.id && r.ans[o.id] === String(i)); return <option key={i} value={i}>{abc(i)}. {x.length > 70 ? x.slice(0, 68) + '…' : x}{by >= 0 && !done && !t.reuse ? ` (${by + 1})` : ''}</option>; })}</select>
        : <div className="opts">{q.options.map((o, i) => <label key={i} className={'opt' + (done ? (i === q.right ? ' good' : mine === String(i) ? ' bad' : ' dim') : mine === String(i) ? ' on' : '')}><input type="radio" name={q.id} checked={mine === String(i)} onChange={() => set(q.id, String(i))} /> <span lang="es">{o}</span></label>)}</div>}</fieldset>
      {done && <p className={'fb ' + (ok ? 'good' : 'bad')}><b>{ok ? 'Right.' : mine === undefined || mine === '' ? 'No answer.' : 'Not right.'}</b> {t.list && !ok && <>{t.anyOrder ? 'One of the right ones is' : 'It is'} {abc(q.right)}. </>}{q.why}</p>}</li>; })}</ol></div></>;
}
function MakeView({ t: task, r, id, phase, p, draft, flush }: { t: MakeTask; r: ExamRec; id: string; phase: 'run' | 'check' | 'done'; p: PaperId; draft: React.RefObject<{ key: string; text: string } | null>; flush: () => void }) {
  const second = !!task.other && r.ans[task.key + ':o'] === '1', t: MakeTask = second ? { ...task, text: undefined, audio: undefined, ...task.other } : task, note = (k: string, x: string) => store.update((s) => answer(s, id, task.key + k, x));
  const [text, setText] = useState(r.ans[t.key] ?? ''), ref = useRef<HTMLTextAreaElement>(null), wait = useRef<ReturnType<typeof setTimeout>>(undefined), n = wordCount(text), on = ticksOf(r, t.key), run = phase === 'run';
  const edit = (x: string) => { setText(x); draft.current = { key: t.key, text: x }; clearTimeout(wait.current); wait.current = setTimeout(flush, 500); };
  const tick = (i: number) => store.update((s) => change(s, id, (q) => { const l = ticksOf(q, t.key); return { ans: { ...q.ans, [t.key + ':t']: (l.includes(i) ? l.filter((x) => x !== i) : [...l, i]).join() } }; }));
  return <div className="make">{task.other && run && <div className="seg pick" role="group" aria-label="Choose one of two tasks">{[0, 1].map((k) => <button key={k} type="button" aria-pressed={second === !!k} onClick={() => { stop(); note(':o', String(k)); }}>Option {k + 1}</button>)}</div>}{task.other && <p className="note">{run ? 'Do one of the two, as in the exam.' : `You chose option ${second ? 2 : 1}.`}</p>}<p className="intro" lang="es">{t.prompt}</p>{t.cues.length > 0 && <ul className="cues" lang="es">{t.cues.map((c) => <li key={c}>{c}</li>)}</ul>}
    {t.audio && <Recording parts={t.audio} id={id} tag={t.key} r={r} done={!run} />}{t.text && <div className="passage" lang="es"><p>{t.text}</p></div>}
    {t.words ? <><textarea ref={ref} {...noFix} lang="es" rows={10} maxLength={7900} readOnly={!run} aria-label="Your text in Spanish" placeholder={run ? 'Escribe aquí…' : ''} value={text} onChange={(ev) => edit(ev.target.value)} />{run && <Accents target={ref} value={text} onChange={edit} />}<p className="note">{n} words. The task asks for {t.words[0]} to {t.words[1]}.</p></>
      : <>{run && <p className="note">Speak for about {t.minutes} {t.minutes === 1 ? 'minute' : 'minutes'}.</p>}{t.reveal && (!run || r.ans[t.key + ':v'] ? <div className="passage" lang="es"><p>{t.reveal}</p></div> : <button type="button" className="btn ghosty" onClick={() => note(':v', '1')}>I have answered. Show the results</button>)}
        {t.follow && (!run || r.ans[t.key + ':f'] ? <div className="follow"><p><b>The examiner asks</b></p><ol>{t.follow.map((q, i) => <li key={q}><Say text={q} id={`${id}.${t.key}.q${i}`} /> <span lang="es">{q}</span></li>)}</ol></div> : <button type="button" className="btn ghosty" onClick={() => note(':f', '1')}>I have finished my talk. Ask me questions</button>)}{phase !== 'done' && <Recorder />}</>}
    {!run && <><div className="model"><p><b>One good answer</b>{p === 'speaking' && ', shorter than yours should be'}</p><Say text={t.sample} id={`${id}.${t.key}.m`} /> <span lang="es">{t.sample}</span></div>
      <fieldset disabled={phase === 'done'}><legend>{p === 'writing' ? 'Check your own text' : 'Check what you said'}</legend>{t.points.map((x, i) => <label key={i} className="tick"><input type="checkbox" checked={on.includes(i)} onChange={() => tick(i)} /> {x}</label>)}</fieldset>{tooShort(t, r) && <p className="note">{n ? 'Your text is much shorter than the task asks, so it can earn half of these points at most.' : 'There is no text, so this task earns no points.'}</p>}</>}</div>;
}
/** One line per exam, for the practice page. */
export function ExamList() {
  const s = useStore((x) => x); if (!EXAMS.length) return null;
  return <><h2>Practice exams</h2><p className="note">One for each level, in the style of the DELE. Best taken when you have finished the level.</p>{EXAMS.map((l) => <ExamLink key={l} l={l} s={s} />)}</>;
}
function ExamLink({ l, s }: { l: ExamLevel; s: typeof store.state }) { const done = PAPERS.filter((p) => s.exams[paperId(l, p.id)]?.score != null).length; return <a className="mode" href={'#/exam/' + l}><span><b>{l.toUpperCase()} exam</b><small>{done ? `${done} of 4 papers done` : 'Reading, listening, writing and speaking'}</small></span><Icon n="next" size={20} /></a>; }
/** Stands at the end of each level on the trail. It never blocks the way. */
export function ExamSign({ level }: { level: string }) {
  if (!isLevel(level)) return null;
  return <section className="examsign"><h3>{level.toUpperCase()} practice exam</h3><p>End of the level. See how you do on four papers in the style of the DELE. Optional, the trail goes on either way.</p><a className="btn" href={'#/exam/' + level}>Look at the exam</a></section>;
}
