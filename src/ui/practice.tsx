import { useState } from 'react';
import { concepts, getUnit, units } from '../content';
import { dueConcepts, dueWords, MODES, weakConcepts, type Mode } from '../engine/practice';
import { openedUnits } from '../engine/path';
import { startPractice } from '../engine/session';
import { store, useStore } from '../store/store';
import { ExamList } from './exam';
import { Icon, Top } from './kit';
import { resume } from './player';
import { go, useNow } from './router';

export function Practice() {
  const s = useStore((x) => x), now = useNow(), [unit, setUnit] = useState(''), [concept, setConcept] = useState(''), [size, setSize] = useState(10), [msg, setMsg] = useState('');
  const due = dueConcepts(s, now), dw = dueWords(s, now), weak = weakConcepts(s), open = openedUnits(s), pickable = open.length ? open : units.slice(0, 1);
  const start = (m: Mode) => { const ids = m.pick(s, { size, ...(unit ? { unit } : {}), ...(concept ? { concept } : {}) }, now); if (!ids.length) { setMsg(m.id === 'mistakes' ? 'No mistakes are waiting. Nice.' : `Nothing fits “${m.name}” with these filters. Clear the filters, or finish another activity first.`); return; } store.update((q) => startPractice(q, m.id, m.name, ids, Date.now(), m.seconds)); go('play'); };
  const shown = (m: Mode) => !((m.id === 'listening' || m.id === 'focus') && !s.settings.listening) && !(m.id === 'speaking' && !s.settings.speaking);
  const count: Record<string, string> = { today: due.length ? `${due.length} due` : '', mistakes: s.mistakes.length ? `${s.mistakes.length} waiting` : 'none waiting', words: dw.length ? `${dw.length} due` : '' };
  const Row = ({ m }: { m: Mode }) => <button type="button" className={'mode' + (m.id === 'today' ? ' lead' : '')} onClick={() => start(m)}><span><b>{m.name}</b><small>{m.rule}</small></span>{count[m.id] && <i>{count[m.id]}</i>}<Icon n="next" size={20} /></button>;
  return <main className="page"><Top title="Practice" />
    {s.session && <button type="button" className="mode resume" onClick={resume}><span><b>Resume {s.session.title}</b><small>Question {s.session.i + 1} of {s.session.queue.length}</small></span><Icon n="play" size={20} /></button>}
    {MODES.filter((m) => m.group === 'today' && shown(m)).map((m) => <Row key={m.id} m={m} />)}
    {weak.length > 0 && <p className="note">Weak spots right now: {weak.slice(0, 3).map((c) => concepts.get(c)?.name).filter(Boolean).join(', ')}.</p>}
    <h2>Pick a skill</h2><div className="filters"><label className="field">Unit <select value={unit} onChange={(e) => { setUnit(e.target.value); setConcept(''); }}><option value="">All I have opened</option>{pickable.map((u) => <option key={u.id} value={u.id}>{u.title}</option>)}</select></label><label className="field">Topic <select value={concept} onChange={(e) => setConcept(e.target.value)}><option value="">Any</option>{(unit ? [getUnit(unit)!] : pickable).flatMap((u) => u.concepts).map((c) => <option key={c} value={c}>{concepts.get(c)?.name}</option>)}</select></label><label className="field">Questions <select value={size} onChange={(e) => setSize(Number(e.target.value))}>{[5, 10, 15, 25].map((n) => <option key={n}>{n}</option>)}</select></label></div>
    {msg && <p className="alert" role="status">{msg}</p>}
    {MODES.filter((m) => m.group === 'skills' && shown(m)).map((m) => <Row key={m.id} m={m} />)}
    <h2>Challenges</h2><p className="note">Optional and against the clock. The timer stops while you read feedback, and nothing is lost when it runs out.</p>{MODES.filter((m) => m.group === 'challenge').map((m) => <Row key={m.id} m={m} />)}
    <ExamList />
    <p><a href="#/grammar">Grammar reference</a></p></main>;
}
