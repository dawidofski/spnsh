import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { getNode, getUnit, nodes, SECTIONS, units } from '../content';
import { PLAN } from '../content/manifest';
import { currentNode, isDone, lockedReason, nodeState, stopsOf, unitProgress, videoState, type NodeState, type Stop } from '../engine/path';
import { startSkip } from '../engine/session';
import { dayKey, streak } from '../store/state';
import { store, useStore } from '../store/store';
import type { MediaRef, PathNode, Unit } from '../types';
import { Bar, Icon, NODE_NAME, Sheet, when } from './kit';
import { openNode, resume } from './player';
import { go, useNow } from './router';

const X = [-58, 26, 82, 34, -44, -86, -30, 54], ROW = 112, W = 340, C = W / 2;
const SHAPE: Record<string, string> = {
  video: 'M10 10h52q8 0 8 8v36q0 8-8 8H10q-8 0-8-8V18q0-8 8-8z',
  lesson: 'M36 4a32 32 0 1 0 0 64 32 32 0 0 0 0-64z', sounds: 'M36 4a32 32 0 1 0 0 64 32 32 0 0 0 0-64z', listen: 'M20 6h32q14 0 14 14v32q0 14-14 14H20Q6 66 6 52V20Q6 6 20 6z', story: 'M12 8h48q6 0 6 6v44q0 6-6 6H12q-6 0-6-6V14q0-6 6-6z',
  think: 'M36 3 65 19.500v33L36 69 7 52.500v-33z', guide: 'M36 3 65 19.500v33L36 69 7 52.500v-33z', talk: 'M16 6h40q12 0 12 12v24q0 12-12 12H40L26 68V54H16Q4 54 4 42V18Q4 6 16 6z', review: 'M36 2 70 36 36 70 2 36z', checkpoint: 'M36 3 71 66H1z',
};
const STATE: Record<NodeState, string> = { locked: 'Locked', available: 'Open', current: 'You are here', progress: 'In progress', done: 'Completed', review: 'Review due', skipped: 'Skipped, open any time' };
const VSTATE: Partial<Record<NodeState, string>> = { locked: 'Locked', available: 'Open, optional', done: 'Watched' };
const mins = (sec: number) => `${Math.max(1, Math.round(sec / 60))} min`;
const BADGE: Partial<Record<NodeState, string>> = { done: 'check', locked: 'lock', review: 'clock', progress: 'play' };
const domId = (x: Stop) => (x.v ? 'v-' + x.v.id : 'n-' + x.n.id);
const videos = new Map<string, { v: MediaRef; u: Unit }>(), xOf = new Map<string, number>();
const placeAll = () => { if (xOf.size) return; let i = 0; for (const u of units) for (const x of stopsOf(u)) { if (x.v) videos.set(x.v.id, { v: x.v, u }); xOf.set(domId(x), x.n?.type === 'checkpoint' ? 0 : X[i % X.length]); i++; } };

function Trail({ stops, first, states }: { stops: Stop[]; first: boolean; states: NodeState[] }) {
  const pts = stops.map((x, i) => [C + (xOf.get(domId(x)) ?? 0), i * ROW + 56]), H = stops.length * ROW;
  const seg = (a: number[], b: number[]) => { const h = (b[1] - a[1]) / 2; return `M${a[0]} ${a[1]}C${a[0]} ${a[1] + h} ${b[0]} ${b[1] - h} ${b[0]} ${b[1]}`; };
  const all = [[C, first ? 20 : 0], ...pts, [C, H]], walked = (i: number) => i < states.length ? states[i] !== 'locked' : states.at(-1) === 'done' || states.at(-1) === 'review' || states.at(-1) === 'skipped';
  return <svg className="trail" width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">{all.slice(1).map((b, i) => <path key={i} d={seg(all[i], b)} className={walked(i) ? 'walked' : ''} />)}</svg>;
}
function NodeRow({ stop, st, onOpen, mark }: { stop: Stop; st: NodeState; onOpen: () => void; mark: boolean }) {
  const id = domId(stop), type = stop.v ? 'video' : stop.n.type, title = stop.v ? stop.v.topic : stop.n.title, x = xOf.get(id) ?? 0, big = type === 'checkpoint', left = x > 0 && !big, half = big ? 44 : 34;
  return <li style={{ height: ROW }}><button type="button" id={id} className={`node ${st} t-${type}`} onClick={onOpen} aria-current={st === 'current' || st === 'progress' ? 'step' : undefined}>
    <span className="shape" style={{ left: C + x - half, width: half * 2, height: half * 2 }}><svg viewBox="-3 -3 78 78" aria-hidden="true"><path className="sh" d={SHAPE[type]} transform="translate(0 4)" /><path d={SHAPE[type]} className="face" /></svg><Icon n={type} size={big ? 26 : 28} />{BADGE[st] && <i className="badge"><Icon n={BADGE[st]!} size={14} /></i>}</span>
    <span className={'place' + (left ? ' left' : '')} style={left ? { right: W - (C + x - half - 8), maxWidth: C + x - half - 12 } : { left: C + x + half + 8, maxWidth: W - (C + x + half + 10) }}><b>{title}</b><small>{st === 'current' ? 'You are here' : st === 'progress' ? 'In progress' : st === 'review' ? 'Review due' : stop.v ? `Video, ${mins(stop.v.seconds)}` : NODE_NAME[type]}{mark && <Icon n="mark" size={14} fill />}</small><span className="sr">. {NODE_NAME[type]}. {stop.v ? VSTATE[st] : STATE[st]}.{mark && ' Bookmarked.'}</span></span>
  </button></li>;
}
/** One unit of the trail. The props are plain values, so a tap or a save redraws only the units it changed. */
const UnitBlock = memo(function UnitBlock({ u, done, skipped, states, marks, onOpen }: { u: Unit; done: number; skipped: boolean; states: string; marks: string; onOpen: (id: string) => void }) {
  const st = states.split(',') as NodeState[], mk = marks.split(','), total = u.nodes.length, stops = stopsOf(u), sec = SECTIONS.find((x) => x.id === u.section)!, firstOf = units.find((x) => x.section === u.section) === u;
  return <section id={'u-' + u.id} className={'unit s-' + u.section} aria-labelledby={'h-' + u.id} style={{ containIntrinsicSize: `auto ${stops.length * ROW + 210}px` }}>
    {firstOf && <div className="section"><h2>{sec.name}</h2><p>{sec.level}. {sec.blurb}.</p></div>}
    <div className="sign"><div className="board"><h3 id={'h-' + u.id}>{u.title}</h3><p>{u.scenario}</p><div className="row"><span className="note">{skipped && !done ? 'Skipped' : `${done} of ${total}`}</span><Bar v={done / total} label={`${u.title} progress`} /><a className="btn small" href={'#/guide/' + u.id}><Icon n="guide" size={18} /> Guide</a></div></div></div>
    <div className="walk" style={{ width: W, height: stops.length * ROW }}><Trail stops={stops} first={u === units[0]} states={st} /><ol>{stops.map((x, i) => <NodeRow key={domId(x)} stop={x} st={st[i]} mark={!!x.n && mk.includes(x.n.id)} onOpen={() => onOpen(x.v ? 'v-' + x.v.id : x.n.id)} />)}</ol></div></section>;
});
export function Learn({ target }: { target?: string }) {
  const s = useStore((x) => x), now = useNow(), [open, setOpen] = useState<string | null>(null), [pick, setPick] = useState(false), [away, setAway] = useState(false), box = useRef<HTMLDivElement>(null);
  placeAll();
  const cur = currentNode(s), here = s.session?.nodeId && getNode(s.session.nodeId) ? s.session.nodeId : cur?.id, curUnit = getUnit((here ? getNode(here) : nodes.at(-1))!.unitId)!;
  const states = useMemo(() => new Map(nodes.map((n) => [n.id, nodeState(s, n, now, cur)])), [s, now, cur]);
  const today = s.days[dayKey(now)], goal = Math.min(1, (today?.sec ?? 0) / 60 / s.profile.minutes), st = streak(s, now), n = open ? getNode(open) : undefined, clip = open ? videos.get(open.slice(2)) : undefined, nst = n ? states.get(n.id)! : 'locked';
  const jump = (id: string, smooth = false) => document.getElementById(id)?.scrollIntoView({ block: /^[nv]-/.test(id) ? 'center' : 'start', behavior: smooth && !s.settings.reducedMotion ? 'smooth' : 'auto' });
  const aim = target ? (target.startsWith('v-') ? target : 'u-' + target) : here ? 'n-' + here : null;
  useEffect(() => { if (!aim) return; jump(aim); let live = true; void document.fonts?.ready.then(() => { if (live) jump(aim); }); return () => { live = false; }; }, [aim]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { const el = here && document.getElementById('n-' + here); if (!el || !('IntersectionObserver' in window)) return; const o = new IntersectionObserver(([e]) => setAway(!e.isIntersecting)); o.observe(el); return () => o.disconnect(); }, [here]);
  const planned = PLAN.filter((p) => !getUnit(p.id));
  return <main className="learn" ref={box}><h1 className="sr">Your trail</h1>
    <header className={'lhead s-' + curUnit.section}><button type="button" className="where" onClick={() => setPick(true)} aria-haspopup="dialog"><small>{SECTIONS.find((x) => x.id === curUnit.section)!.level}, unit {units.indexOf(curUnit) + 1}</small><b>{curUnit.title}</b><Icon n="down" size={18} /></button>
      <span className="streak" aria-label={`${st} day streak`}><Icon n="flame" size={20} fill={st > 0} /> {st}</span><a href="#/profile" className="goal" aria-label={`${Math.round((today?.sec ?? 0) / 60)} minutes today, ${Math.round(goal * 100)} percent of your goal`} style={{ '--g': `${goal * 360}deg` } as React.CSSProperties}><i>{Math.round((today?.sec ?? 0) / 60)}</i></a></header>
    <div className="map">{units.map((u) => { const p = unitProgress(s, u.id); return <UnitBlock key={u.id} u={u} done={p.done} skipped={p.skipped} states={stopsOf(u).map((x) => (x.v ? videoState(s, u, x.v) : states.get(x.n.id))).join()} marks={u.nodes.filter((x) => s.bookmarks.includes(x.id)).map((x) => x.id).join()} onOpen={setOpen} />; })}
      <section className="trailend"><h2>The trail is still being built</h2><p>You can play {units.length} units today. Another {planned.length} are planned up to B2 and will join the end of this trail. They are not playable yet.</p><details><summary>See what is planned</summary>{SECTIONS.map((x) => { const l = planned.filter((p) => p.section === x.id); return l.length ? <div key={x.id}><h3>{x.level}</h3><ul>{l.map((p) => <li key={p.id}><b>{p.title}</b>: {p.cando}</li>)}</ul></div> : null; })}</details></section>
    </div>
    {away && here && <button type="button" className="btn tohere" onClick={() => jump('n-' + here, true)}>Back to your place</button>}
    {s.session && !s.session.nodeId && <button type="button" className="btn tohere" onClick={resume}>Resume {s.session.title}</button>}
    <Sheet open={!!n} onClose={() => setOpen(null)} title={n?.title ?? ''}>{n && <div className={'detail s-' + getUnit(n.unitId)!.section}>
      <p className="meta"><span className="tag"><Icon n={n.type} size={18} /> {NODE_NAME[n.type]}</span><span className="tag">About {n.minutes} min</span><span className="tag">{STATE[nst]}</span></p><p className="big">{n.goal}</p>
      {s.nodes[n.id] && <p className="note">Last played {when(s.nodes[n.id].at, now)}. Best result {Math.round(s.nodes[n.id].best * 100)}%.</p>}
      {nst === 'locked' && <p className="fbline"><Icon n="lock" size={20} /> {lockedReason(s, n)}</p>}
      {s.session && s.session.nodeId !== n.id && nst !== 'locked' && <p className="note">Starting this ends “{s.session.title}”, which is at question {s.session.i + 1}. Answers you already gave stay saved.</p>}
      <div className="acts col">{nst !== 'locked' ? <button type="button" className="btn wide" onClick={() => openNode(n.id)}>{nst === 'progress' ? 'Resume' : nst === 'done' || nst === 'review' ? 'Practise again' : 'Start'}</button> : n.unitId !== curUnit.id || n.type === 'checkpoint' ? <button type="button" className="btn wide" onClick={() => { store.update((q) => startSkip(q, n.unitId, Date.now())); go('play'); }}>Take the test to skip “{getUnit(n.unitId)!.title}”</button> : here ? <button type="button" className="btn wide" onClick={() => openNode(here)}>Go to “{getNode(here)!.title}”</button> : null}
        <button type="button" className="btn ghosty" aria-pressed={s.bookmarks.includes(n.id)} onClick={() => store.update((q) => ({ ...q, bookmarks: q.bookmarks.includes(n.id) ? q.bookmarks.filter((b) => b !== n.id) : [...q.bookmarks, n.id] }))}><Icon n="mark" size={20} fill={s.bookmarks.includes(n.id)} /> {s.bookmarks.includes(n.id) ? 'Remove bookmark' : 'Bookmark'}</button></div></div>}</Sheet>
    <Sheet open={!!clip} onClose={() => setOpen(null)} title={clip?.v.topic ?? ''}>{clip && <div className={'detail s-' + clip.u.section}>
      <p className="meta"><span className="tag"><Icon n="video" size={18} /> Video</span><span className="tag">{clip.v.channel}</span><span className="tag">{mins(clip.v.seconds)}</span><span className="tag">In {clip.v.lang === 'es' ? 'Spanish' : 'English'}</span></p><p className="big">{clip.v.why}</p>
      {videoState(s, clip.u, clip.v) === 'locked' ? <p className="fbline"><Icon n="lock" size={20} /> This opens when you reach it on the trail.</p> : <><p className="note">“{clip.v.title}” by {clip.v.channel}. Optional, you can go on without it.</p><div className="acts col"><a className="btn wide" href={'#/video/' + clip.v.id}>{s.seenMedia[clip.v.id] ? 'Watch again' : 'Watch'}</a></div></>}</div>}</Sheet>
    <Sheet open={pick} onClose={() => setPick(false)} title="Jump to a unit"><nav className="picker" aria-label="Units">{s.bookmarks.length > 0 && <><h3>Bookmarks</h3>{s.bookmarks.map(getNode).filter((b): b is PathNode => !!b).map((b) => <button key={b.id} type="button" onClick={() => { setPick(false); jump('n-' + b.id); }}><Icon n="mark" size={18} fill /> <span>{b.title}</span><small>{getUnit(b.unitId)!.title}</small></button>)}</>}
      {SECTIONS.map((x) => { const l = units.filter((u) => u.section === x.id), all = PLAN.filter((p) => p.section === x.id).length; return <div key={x.id} className={'s-' + x.id}><h3>{x.name} <small>{x.level}</small></h3>{l.length ? l.map((u) => { const p = unitProgress(s, u.id); return <button key={u.id} type="button" aria-current={u === curUnit} onClick={() => { setPick(false); jump('u-' + u.id); }}><span>{u.title}</span><small>{p.skipped && !p.done ? 'skipped' : p.done === p.total ? 'done' : `${p.done} of ${p.total}`}</small></button>; }) : null}{all > l.length && <p className="note">{all - l.length} {l.length ? 'more ' : ''}units planned, not playable yet.</p>}</div>; })}</nav></Sheet>
  </main>;
}
export const doneCount = (s: Parameters<typeof isDone>[0]) => nodes.filter((n) => isDone(s, n.id)).length;
