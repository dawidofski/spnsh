import { useState } from 'react';
import { concepts, getExercise } from '../content';
import type { Exercise } from '../types';
import type { Dispute } from '../store/state';
import { store, useStore } from '../store/store';
import { Icon, Top, when } from './kit';
import { useNow } from './router';

const ask = (e: Exercise | undefined) => (e ? [e.prompt, e.stim?.text ?? e.stim?.audio, e.kind === 'gaps' ? e.parts.map((p) => (typeof p === 'string' ? p : '___')).join('') : ''].filter(Boolean).join(' ') : 'This question is no longer in the course.');
/** Plain text that a teacher can read, with the question number so that the answer can be added to the course. */
export const asText = (list: Dispute[]) => `Spanish answers to check (${list.length})\n\n` + list.map((d, i) => { const e = getExercise(d.ex); return `${i + 1}. ${ask(e)}\n   My answer: ${d.given}\n   App's answer: ${d.expected || 'not recorded'}${e ? `\n   About: ${concepts.get(e.concept)?.name ?? e.concept}` : ''}\n   Question number: ${d.ex}`; }).join('\n\n') + '\n';

export function Disputes() {
  const list = useStore((s) => s.disputes), now = useNow(), [msg, setMsg] = useState(''), [sure, setSure] = useState(false), rows = [...list].reverse();
  const save = () => { const a = document.createElement('a'), u = URL.createObjectURL(new Blob([asText(rows)], { type: 'text/plain' })); a.href = u; a.download = 'spanish-answers-to-check.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 30_000); setMsg('The list was sent to your downloads.'); };
  const copy = async () => { try { await navigator.clipboard.writeText(asText(rows)); setMsg('Copied.'); } catch { setMsg('Copying did not work here. Use Save as a file.'); } };
  return <main className="page"><Top title="Answers to check" back="profile" /><p>Each time you press “Mine was right too”, your answer is kept here. Show the list to a teacher, or use it to correct the course.</p>
    {rows.length > 0 && <div className="acts"><button type="button" className="btn wide" onClick={() => void copy()}><Icon n="open" size={20} /> Copy the list</button><button type="button" className="btn ghosty" onClick={save}><Icon n="save" size={20} /> Save as a file</button></div>}{msg && <p className="note" role="status">{msg}</p>}
    {rows.length ? <ul className="plain">{rows.map((d) => <li key={d.ex + d.at}><p>{ask(getExercise(d.ex))}</p><p>You: <b lang="es">{d.given}</b><br />{d.expected && <>App: <span lang="es">{d.expected}</span></>}</p><p className="note">{when(d.at, now)} <button type="button" className="link" onClick={() => store.update((s) => ({ ...s, disputes: s.disputes.filter((x) => x !== d) }))}>Remove</button></p></li>)}</ul> : <p className="note">Nothing here yet.</p>}
    {rows.length > 1 && (sure ? <div className="confirm" role="group" aria-label="Clear the list"><p>Clear all {rows.length} answers? They cannot be brought back.</p><div className="acts"><button type="button" className="btn ghosty" onClick={() => setSure(false)}>Keep them</button><button type="button" className="btn danger" onClick={() => { store.update((s) => ({ ...s, disputes: [] })); setSure(false); setMsg('The list is empty again.'); }}>Clear the list</button></div></div> : <button type="button" className="link" onClick={() => setSure(true)}>Clear the list</button>)}</main>;
}
