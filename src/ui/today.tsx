import { useState } from 'react';
import { currentNode } from '../engine/path';
import { planFor, tick, type StepId } from '../engine/daily';
import { MODES } from '../engine/practice';
import { startPractice } from '../engine/session';
import { store, useStore } from '../store/store';
import { Icon, Sheet } from './kit';
import { openNode, resume } from './player';
import { go, useNow } from './router';

/** Starts a step of the daily plan, or picks it up where it was left. */
export function startStep(id: StepId) {
  const s = store.state, now = Date.now();
  if (id === 'trail') { const n = currentNode(s); if (n) openNode(n.id); return; }
  if (s.session?.mode === id) { resume(); return; }
  const m = MODES.find((x) => x.id === id)!, size = planFor(s, now).steps.find((x) => x.id === id)?.size ?? 10, ids = m.pick(s, { size }, now);
  if (!ids.length) { store.update((q) => ({ ...q, today: tick(q, id, now) })); return; } // nothing can be asked, so nothing is waiting
  store.update((q) => startPractice(q, id, m.name, ids, now)); go('play');
}
const MARK = { done: 'check', open: 'play', rest: 'clock' } as const;
export function TodayBar() {
  const s = useStore((x) => x), now = useNow(), [open, setOpen] = useState(false), p = planFor(s, now), next = p.next, going = !!next && (s.session?.mode === next.id || (next.id === 'trail' && !!s.session?.results.length && s.session.nodeId === currentNode(s)?.id));
  if (!p.total) return null;
  const run = (id: StepId) => { setOpen(false); startStep(id); }, left = p.steps.filter((x) => x.state === 'open').reduce((a, x) => a + x.minutes, 0);
  return <><aside className="today" aria-label="Today’s plan"><button type="button" className="todaywhat" aria-haspopup="dialog" onClick={() => setOpen(true)}><small>{next ? `Today, ${p.done} of ${p.total} done` : 'Today'}</small><b>{next ? next.title : 'Plan done. Well walked.'}</b></button>
    {next ? <button type="button" className="btn" onClick={() => run(next.id)}>{going ? 'Resume' : 'Start'}</button> : <Icon n="check" size={28} />}</aside>
    <Sheet open={open} onClose={() => setOpen(false)} title="Today’s plan"><p className="note">{next ? `About ${left} minutes left. Review comes first, because it is what makes the lessons stick.` : 'Everything for today is done. More is welcome, but tomorrow counts more.'}</p>
      <ol className="steps">{p.steps.map((x) => <li key={x.id} className={x.state}><Icon n={MARK[x.state]} size={22} /><span><b>{x.title}</b><small>{x.detail}{x.state === 'open' ? `, about ${x.minutes} min` : ''}</small></span>{x.state !== 'done' && <button type="button" className={'btn small' + (x.id === next?.id ? '' : ' ghosty')} onClick={() => run(x.id)}>{x.state === 'rest' ? 'Do it anyway' : 'Start'}</button>}</li>)}</ol>
      <p className="note">The plan follows your goal of {s.profile.minutes} minutes a day. <a href="#/profile">Change it</a></p></Sheet></>;
}
