import { Component, useEffect, useState, useSyncExternalStore, type ReactNode } from 'react';
import { loadCourse } from '../content';
import { exportBackup } from '../store/storage';
import { store, useSaveError, useStore } from '../store/store';
import { Backup } from './backup';
import { ExamPage } from './exam';
import { Icon, when } from './kit';
import { Learn } from './learn';
import { Grammar, Guide, Input, Words } from './library';
import { Disputes } from './disputes';
import { Done, Player } from './player';
import { Practice } from './practice';
import { Install, Profile, Settings } from './profile';
import { go, useNow, useRoute } from './router';
import { applyUpdate, updateReady, updateSub } from './update';
import { Placed, Welcome } from './welcome';

const TABS = [['learn', 'trail', 'Learn'], ['practice', 'practice', 'Practice'], ['input', 'input', 'Input'], ['words', 'words', 'Words'], ['profile', 'profile', 'Profile']] as const;
const HOME: Record<string, string> = { guide: 'learn', grammar: 'practice', exam: 'practice', settings: 'profile', backup: 'profile', install: 'profile', answers: 'profile' };
const FULL = new Set(['play', 'done', 'welcome', 'placed']);

export function rescue() { const b = exportBackup(store.state), a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([b.text], { type: 'application/json' })); a.download = b.name; a.click(); }
export class Guard extends Component<{ children: ReactNode; at: string }, { err: boolean; at: string }> {
  state = { err: false, at: this.props.at };
  static getDerivedStateFromError = () => ({ err: true });
  static getDerivedStateFromProps = (p: { at: string }, s: { err: boolean; at: string }) => (p.at !== s.at ? { err: false, at: p.at } : null);
  render() { return this.state.err ? <main className="page" role="alert"><h1>This screen could not be shown</h1><p>Your progress is still saved. Reload the app, or save a copy first.</p><div className="acts"><button className="btn" onClick={() => location.reload()}>Reload</button><button className="btn ghosty" onClick={rescue}>Download backup</button><a className="btn ghosty" href="#/learn">Go to the trail</a></div></main> : this.props.children; }
}
function Notices({ quiet }: { quiet: boolean }) {
  const err = useSaveError(), upd = useSyncExternalStore(updateSub, updateReady), [hide, setHide] = useState(false), st = store.load.status, now = useNow();
  return <div className="notices" aria-live="polite">
    {err && <p className="alert"><b>{err === 'quota' ? 'Your browser’s storage is full, so new answers are not being saved.' : 'This browser is not letting the app save.'}</b> {err === 'quota' ? 'Free some space, or export a backup now.' : 'Private browsing often does this. Export a backup before you close the page.'} <button type="button" className="btn small" onClick={rescue}>Download backup</button></p>}
    {!hide && st === 'recovered' && <p className="alert">Your last save was damaged, so the app went back to a copy from {when(store.load.state.savedAt, now)}. <a href="#/backup">See other copies</a> <button type="button" className="link" onClick={() => setHide(true)}>OK</button></p>}
    {!hide && st === 'lost' && <p className="alert">Your saved progress could not be read and no good copy was found in this browser. If you have an exported file, <a href="#/backup">restore it</a>. <button type="button" className="link" onClick={() => setHide(true)}>OK</button></p>}
    {upd && !quiet && <p className="update">A new version is ready. Your progress is kept. <button type="button" className="btn small" onClick={applyUpdate}>Update now</button></p>}</div>;
}
export function App() {
  const [a = '', b, c] = useRoute(), on = useStore((s) => s.onboarded), set = useStore((s) => s.settings), [st, setSt] = useState<'load' | 'ok' | 'fail'>('load');
  useEffect(() => { let live = true; loadCourse().then(() => live && setSt('ok'), () => live && setSt('fail')); return () => { live = false; }; }, []);
  useEffect(() => { const r = document.documentElement; r.dataset.theme = set.theme; r.dataset.motion = set.reducedMotion ? 'less' : ''; r.dataset.contrast = set.contrast ? 'more' : ''; r.style.fontSize = `${set.textSize * 100}%`; }, [set]);
  const page = !on && !['play', 'placed', 'backup', 'install'].includes(a) ? 'welcome' : a || 'learn';
  useEffect(() => { if (st === 'ok' && !a) go('learn', true); if (page !== 'learn') window.scrollTo?.(0, 0); }, [a, b, c, st, page]);
  if (st === 'load') return <main className="boot"><p role="status">Opening the trail…</p></main>;
  if (st === 'fail') return <main className="page" role="alert"><h1>The lessons did not load</h1><p>Check your connection and try again. Your progress is safe.</p><button className="btn" onClick={() => location.reload()}>Try again</button></main>;
  const tab = HOME[page] ?? page, full = FULL.has(page) || (page === 'exam' && !!c);
  const view = { learn: <Learn target={b} />, practice: <Practice />, input: <Input tab={b || 'stories'} />, words: <Words id={b} />, profile: <Profile />, settings: <Settings />, backup: <Backup />, install: <Install />, answers: <Disputes />, guide: <Guide id={b ?? ''} />, grammar: <Grammar />, exam: <ExamPage level={b ?? ''} paper={c} />, play: <Player />, done: <Done />, welcome: <Welcome />, placed: <Placed /> }[page];
  return <div className={'app' + (full ? ' full' : '')}><Notices quiet={page === 'play' || (page === 'exam' && !!c)} /><Guard at={page + (b ?? '') + (c ?? '')}>{view ?? <main className="page"><h1>Page not found</h1><a className="btn" href="#/learn">Go to the trail</a></main>}</Guard>
    {!full && on && <nav className="tabbar" aria-label="Main">{TABS.map(([id, ic, t]) => <a key={id} href={'#/' + id} aria-current={tab === id ? 'page' : undefined}><Icon n={ic} /><span>{t}</span></a>)}</nav>}</div>;
}
