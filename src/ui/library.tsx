import { useState } from 'react';
import { concepts, getExercise, getNode, getUnit, nodes, units, words } from '../content';
import { PERSONS, VERBS } from '../content/verbs';
import { stripAccents } from '../engine/grade';
import { currentNode, isDone, nodeState } from '../engine/path';
import { mastery } from '../engine/srs';
import { dayKey, emptyDay } from '../store/state';
import { store, useStore } from '../store/store';
import type { MediaRef, PathNode, Unit } from '../types';
import { Art, Icon, Rich, Say, Table, Top, when } from './kit';
import { openNode } from './player';
import { useNow, useOnline } from './router';

const mins = (s: number) => `${Math.max(1, Math.round(s / 60))} min`;
interface Video extends MediaRef { unit: Unit }
const video = (id: string): Video | undefined => { for (const unit of units) for (const m of unit.media) if (m.id === id) return { ...m, unit }; return undefined; };

export function Input({ tab = 'stories' }: { tab?: string }) {
  const s = useStore((x) => x);
  const kinds: Record<string, (n: PathNode) => boolean> = { stories: (n) => !!n.story, talks: (n) => n.exercises.some((e) => getExercise(e)?.kind === 'dialog'), writing: (n) => n.exercises.some((e) => getExercise(e)?.kind === 'write') };
  const cur = currentNode(s), row = (n: PathNode) => { const st = nodeState(s, n, 0, cur), locked = st === 'locked'; return <li key={n.id}><button type="button" className="mode" disabled={locked} onClick={() => openNode(n.id)}><span><b>{n.title}</b><small>{locked ? `Opens in “${getUnit(n.unitId)!.title}” on the trail` : n.goal}</small></span>{isDone(s, n.id) && <i>done</i>}<Icon n={locked ? 'lock' : 'next'} size={20} /></button></li>; };
  return <main className="page"><Top title="Input" /><nav className="tabs" aria-label="Kinds of input">{[['stories', 'Stories'], ['talks', 'Conversations'], ['writing', 'Writing']].map(([id, t]) => <a key={id} href={'#/input/' + id} aria-current={tab === id ? 'page' : undefined}>{t}</a>)}</nav>
    {tab in kinds ? <><p>{{ stories: 'Short original stories with the people you meet on the trail. Listen, read, then answer.', talks: 'Conversations with a clear goal. You choose or write your side.', writing: 'Writing tasks with a model and a checklist. Your last version is kept here.' }[tab]}</p><ul className="plain">{nodes.filter(kinds[tab]).map(row)}</ul>{tab === 'writing' && Object.entries(s.drafts).length > 0 && <><h2>Your texts</h2>{Object.entries(s.drafts).reverse().map(([id, t]) => <blockquote key={id}><small>{getExercise(id)?.prompt}</small><p lang="es">{t}</p></blockquote>)}</>}</> : <p>Nothing here.</p>}</main>;
}
export function VideoPage({ id }: { id: string }) {
  const v = video(id), next = useStore(currentNode), [play, setPlay] = useState(false), online = useOnline(), seen = useStore((s) => s.seenMedia[id]), now = useNow();
  if (!v) return <main className="page"><Top title="Video not found" back="learn" /><p>It may have been removed from the course.</p></main>;
  const alt = v.unit.nodes.find((n) => n.type === 'listen' || n.story);
  const watched = () => store.update((s) => { const k = dayKey(Date.now()), d = s.days[k] ?? emptyDay(); return { ...s, seenMedia: { ...s.seenMedia, [id]: { at: Date.now(), sec: v.seconds } }, days: { ...s.days, [k]: { ...d, input: d.input + v.seconds } } }; });
  return <main className="page"><Top title={v.topic} back={'learn/v-' + v.id} /><p className="meta"><span className="tag">{mins(v.seconds)}</span><span className="tag">Taught in {v.lang === 'es' ? 'Spanish' : 'English'}</span></p><p>{v.why}</p><p className="note">Video: “{v.title}” by {v.channel}.</p>
    <h2>Before you watch</h2><p>{v.before}</p>
    {!online ? <p className="alert">You are offline, so the video cannot load.</p> : play ? <div className="embed"><iframe title={v.title} src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /></div> : <button type="button" className="poster" onClick={() => setPlay(true)}><Icon n="play" size={44} fill /> Play video</button>}<p className="note">Playing loads the video from YouTube into this page.</p>
    <h2>After you watch</h2><ul>{v.after.map((a) => <li key={a}>{a}</li>)}</ul>{seen ? <p className="note">Marked as watched {when(seen.at, now)}.</p> : <button type="button" className="btn ghosty" onClick={watched}><Icon n="check" size={20} /> Mark as watched</button>}<p className="note">Watching is counted as input time. It is not counted as something you have learned.</p>
    <div className="acts col">{next && <button type="button" className={'btn wide' + (seen ? '' : ' ghosty')} onClick={() => openNode(next.id)}>{seen ? 'Next' : 'Go on without it'}: {next.title}</button>}<a className="btn ghosty" href={'#/learn/v-' + v.id}>Back to the trail</a></div>
    <h2>In this course</h2><p>Goes with “{v.unit.title}”. {alt && <>No connection? Try <a href={'#/learn/' + v.unit.id}>{alt.title}</a>, an original activity on the same topic.</>}</p></main>;
}
const norm = (x: string) => stripAccents(x.toLowerCase());
export function Words({ id }: { id?: string }) {
  const s = useStore((x) => x), now = useNow(), [q, setQ] = useState(''), [show, setShow] = useState('met'), w = id ? words.get(id) : undefined;
  if (w) { const c = s.words[w.id], m = s.wordMeta[w.id] ?? {}, put = (p: typeof m) => store.update((x) => ({ ...x, wordMeta: { ...x.wordMeta, [w.id]: { ...m, ...p } } })); return <main className="page"><Top title={w.es} back="words"><button type="button" className="icon" aria-label="Favourite" aria-pressed={!!m.fav} onClick={() => put({ fav: !m.fav })}><Icon n="star" fill={!!m.fav} /></button></Top>
    <div className="wordtop">{w.img && <Art n={w.img} />}<div><p className="big">{w.en}</p><p className="note">{w.pos}{w.gender ? (w.gender === 'm' ? ', masculine' : ', feminine') : w.plural ? (w.plural === 'm' ? ', masculine plural' : ', feminine plural') : ''}</p><Say text={w.es} id={w.id} /></div></div><div className="model"><Say text={w.example.es} id={w.id + 'x'} /> <span><span lang="es">{w.example.es}</span><br /><span className="en">{w.example.en}</span></span></div>{w.note && <p><Rich t={w.note} /></p>}{w.def && <p lang="es">{w.def}</p>}{w.also && <p>Also accepted: <span lang="es">{w.also.join(', ')}</span></p>}
    <dl className="facts"><div><dt>Status</dt><dd>{mastery(c, now)}</dd></div><div><dt>Practised</dt><dd>{c?.n ?? 0} times</dd></div><div><dt>Next review</dt><dd>{c ? (c.due <= now ? 'now' : new Date(c.due).toLocaleDateString()) : 'after you meet it'}</dd></div></dl><label className="field col">Your note <textarea rows={3} maxLength={500} value={m.note ?? ''} onChange={(e) => put({ note: e.target.value })} /></label><p><a href={'#/guide/' + w.unitId}>From “{getUnit(w.unitId)?.title}”</a></p></main>; }
  const k = norm(q.trim()), all = [...words.values()], list = all.filter((x) => (k ? norm(x.es).includes(k) || norm(x.en).includes(k) : show === 'all' || (show === 'met' ? !!s.words[x.id] : show === 'due' ? (s.words[x.id]?.due ?? Infinity) <= now : !!s.wordMeta[x.id]?.fav)));
  return <main className="page"><Top title="Words" /><label className="search"><Icon n="search" size={20} /><input type="search" value={q} placeholder="Search Spanish or English" aria-label="Search words" onChange={(e) => setQ(e.target.value)} /></label>
    <div className="tabs" role="group" aria-label="Show">{[['met', 'Practised'], ['due', 'Due'], ['fav', 'Favourites'], ['all', 'All']].map(([i, t]) => <button key={i} type="button" aria-pressed={show === i && !k} onClick={() => { setShow(i); setQ(''); }}>{t}</button>)}</div>
    <p className="note" role="status">{list.length} of {all.length} words</p>
    {list.length ? <ul className="wordlist">{list.map((x) => <li key={x.id}><Say text={x.es} id={x.id} slow={false} /><a href={'#/words/' + encodeURIComponent(x.id)}><b lang="es">{x.es}</b><span>{x.en}</span></a><small>{mastery(s.words[x.id], now)}</small>{s.wordMeta[x.id]?.fav && <Icon n="star" size={16} fill />}</li>)}</ul> : <p className="alert">{k ? `No word matches “${q}”.` : { met: 'Words appear here once you have practised them on the trail.', due: 'No words are due. Come back later, or practise something new.', fav: 'Open a word and tap the star to keep it here.', all: '' }[show]}</p>}</main>;
}
export function Guide({ id }: { id: string }) {
  const u = getUnit(id), s = useStore((x) => x.concepts), ses = useStore((x) => x.session), now = useNow();
  if (!u) return <main className="page"><Top title="Guide not found" back="learn" /></main>;
  return <main className={'page guide s-' + u.section}><Top title={u.title} back={'learn/' + u.id}><span lang="es" className="note">{u.titleEs}</span></Top>{ses && <button type="button" className="btn small" onClick={() => openNode(ses.nodeId ?? '')} hidden={!ses.nodeId}>Return to “{ses.title}”</button>}<ul className="ticks">{u.goals.map((g) => <li key={g}><Icon n="check" size={18} /> {g}</li>)}</ul>
    {u.guide.map((g, i) => <section key={g.h}><h2>{g.h}</h2>{g.p?.map((p, k) => <p key={k}><Rich t={p} /></p>)}{g.table && <Table rows={g.table} />}{g.examples && <ul className="examples">{g.examples.map((e, k) => <li key={k}><Say text={e.es} id={`g${i}-${k}`} /><div><p lang="es">{e.es}</p><p className="en">{e.en}</p></div></li>)}</ul>}{g.warn && <p className="fbline"><Icon n="bulb" size={20} /> <Rich t={g.warn} /></p>}</section>)}
    <section><h2>Ideas in this unit</h2><dl className="ideas">{u.concepts.map((c) => { const x = concepts.get(c)!; return <div key={c}><dt>{x.name} <span className="tag">{mastery(s[c], now)}</span></dt><dd><Rich t={x.def} />{x.confusions && <><br /><small>Easy to mix up: {x.confusions.join('; ')}</small></>}</dd></div>; })}</dl></section>
    <section><h2>Words</h2><ul className="wordlist">{u.words.map((w) => <li key={w.id}><Say text={w.es} id={w.id} slow={false} /><a href={'#/words/' + encodeURIComponent(w.id)}><b lang="es">{w.es}</b><span>{w.en}</span></a></li>)}</ul></section>
    <section><h2>Where to read more</h2><p className="note">The explanations and examples here are original. These sources were used to check the facts.</p><ul>{u.refs.map((r, i) => <li key={i}>{r.src}, {r.loc}: {r.topic}</li>)}</ul></section></main>;
}
export function Grammar() {
  const [q, setQ] = useState(''), [verb, setVerb] = useState('ser'), k = norm(q.trim()), v = VERBS.find((x) => x.inf === verb)!;
  const hits = units.map((u) => ({ u, c: u.concepts.map((c) => concepts.get(c)!).filter((c) => !k || norm(c.name + c.def + (c.confusions ?? []).join()).includes(k)), g: k ? u.guide.filter((g) => norm(JSON.stringify(g)).includes(k)) : [] })).filter((x) => x.c.length || x.g.length);
  return <main className="page"><Top title="Grammar reference" back="practice" /><label className="search"><Icon n="search" size={20} /><input type="search" value={q} placeholder="Search, for example “usted” or “plural”" aria-label="Search grammar" onChange={(e) => setQ(e.target.value)} /></label>
    {!k && <section><h2>Present tense</h2><label className="field">Verb <select value={verb} onChange={(e) => setVerb(e.target.value)}>{VERBS.map((x) => <option key={x.inf} value={x.inf}>{x.inf} ({x.en})</option>)}</select></label><p className="note">{v.note}. “Vosotros” is used in Spain; Latin America uses “ustedes”.</p><Table rows={[['Person', v.inf], ...PERSONS.map((p, i) => [p, v.forms[i]])]} /><div className="model"><Say text={v.ex.es} id="verb" /> <span><span lang="es">{v.ex.es}</span><br /><span className="en">{v.ex.en}</span></span></div></section>}
    {hits.length ? hits.map(({ u, c, g }) => <section key={u.id}><h2><a href={'#/guide/' + u.id}>{u.title}</a></h2><dl className="ideas">{c.map((x) => <div key={x.id}><dt>{x.name}</dt><dd><Rich t={x.def} /></dd></div>)}</dl>{g.map((x) => <p key={x.h}><a href={'#/guide/' + u.id}>{x.h}</a></p>)}</section>) : <p className="alert">Nothing matches “{q}”. Try a shorter word, in English or Spanish.</p>}</main>;
}
export const knownNode = (id: string) => !!getNode(id);
