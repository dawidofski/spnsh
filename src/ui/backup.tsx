import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { units } from '../content';
import { allowAgain, autoState, autoSub, canAutoFile, chooseFile, stopAuto } from '../store/autofile';
import type { State } from '../store/state';
import { exportBackup, importBackup, summarize, type Preview } from '../store/storage';
import { store, useSaveError, useStore } from '../store/store';
import { Icon, Sheet, Top, when } from './kit';
import { useNow } from './router';

const Summary = ({ p, now }: { p: Preview; now: number }) => <dl className="facts"><div><dt>Saved</dt><dd>{new Date(p.savedAt || p.exportedAt).toLocaleString()} ({when(p.savedAt || p.exportedAt, now)})</dd></div><div><dt>Activities completed</dt><dd>{p.nodes} in {p.units} {p.units === 1 ? 'unit' : 'units'}</dd></div><div><dt>Words practised</dt><dd>{p.words}</dd></div><div><dt>XP</dt><dd>{p.xp}</dd></div><div><dt>In progress</dt><dd>{p.session ?? 'nothing'}</dd></div></dl>;
/** File picker, validation, preview and confirmation. Nothing changes until the learner confirms. */
export function RestoreFile({ label, after, primary }: { label: string; after?: () => void; primary?: boolean }) {
  const ref = useRef<HTMLInputElement>(null), [found, setFound] = useState<{ state: State; preview: Preview } | null>(null), [err, setErr] = useState(''), now = useNow(), mine = useStore((s) => s);
  const read = async (f: File | undefined) => { setErr(''); if (!f) return; try { setFound(importBackup(await f.text())); } catch (e) { setErr((e as Error).message + ' Your current progress was not changed.'); } };
  const lost = found ? Object.keys(found.state.nodes).filter((id) => !units.some((u) => u.nodes.some((n) => n.id === id))).length : 0;
  return <><button type="button" className={'btn' + (primary ? '' : ' ghosty')} onClick={() => ref.current?.click()}><Icon n="open" size={20} /> {label}</button><input ref={ref} type="file" accept=".json,application/json" hidden aria-label="Backup file" onChange={(e) => { void read(e.target.files?.[0]); e.target.value = ''; }} />{err && <p className="alert" role="alert">{err}</p>}
    <Sheet open={!!found} onClose={() => setFound(null)} title="Restore this backup?">{found && <><Summary p={found.preview} now={now} />{lost > 0 && <p className="note">{lost} activities in this file are not in this version of the course. Their record is kept.</p>}{Object.keys(mine.nodes).length > 0 && <p>This replaces your current progress ({summarize(mine).nodes} activities). A safety copy is made first, and you can undo from Backup and restore.</p>}
      <div className="acts"><button type="button" className="btn ghosty" onClick={() => setFound(null)}>Cancel</button><button type="button" className="btn wide" onClick={() => { const e = store.replace({ ...found.state, onboarded: true }); setFound(null); if (e) setErr('This browser could not store the backup. Free some space and try again.'); else after?.(); }}>Restore progress</button></div></>}</Sheet></>;
}
/** Writing the file, and asking whether it really arrived. The page cannot know that by itself. */
function useExport(setMsg: (m: string) => void) {
  const [ask, setAsk] = useState(false), [pend, setPend] = useState<File | null>(null);
  const stamp = () => { store.update((q) => ({ ...q, lastExport: Date.now(), nodesSinceExport: 0 })); setAsk(false); setMsg('Recorded as exported.'); };
  const file = () => { const b = exportBackup(store.state); return new File([b.text], b.name, { type: 'application/json' }); };
  const download = () => { const f = file(), a = document.createElement('a'), u = URL.createObjectURL(f); a.href = u; a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(u), 30_000); setMsg(`${f.name} was sent to your downloads.`); setPend(f); setAsk(true); };
  const share = async () => { const f = file(); try { await navigator.share({ files: [f], title: 'Spanish progress' }); setPend(f); setAsk(true); setMsg(''); } catch (e) { if ((e as Error).name !== 'AbortError') { setMsg('Sharing did not work, so the file is being downloaded instead.'); download(); } else setMsg('Nothing was shared.'); } };
  const canShare = (() => { try { return !!navigator.canShare?.({ files: [new File(['{}'], 'a.json', { type: 'application/json' })] }); } catch { return false; } })();
  const confirm = ask && pend && <div className="confirm" role="group" aria-label="Confirm the export"><p>Did the file reach a place you trust, such as Files, iCloud Drive or Google Drive? This page cannot check that itself.</p><div className="acts"><button type="button" className="btn ghosty" onClick={() => { setAsk(false); setMsg('Not recorded as exported.'); }}>No</button><button type="button" className="btn" onClick={stamp}>Yes, it is there</button></div></div>;
  return { download, share, canShare, confirm };
}
const WEEK = 7 * 86_400_000;
/** True when there is new work that exists only in this browser for more than a week. */
export const backupDue = (s: State, now: number) => s.settings.remindEvery > 0 && s.nodesSinceExport > 0 && now - (s.lastExport || s.createdAt) > WEEK;
let later = false;
export function BackupNudge() {
  const s = useStore((x) => x), now = useNow(), [msg, setMsg] = useState(''), [hide, setHide] = useState(later), { download, share, canShare, confirm } = useExport(setMsg);
  if (hide || (!msg && !confirm && !backupDue(s, now))) return null;
  return <aside className="alert nudge" aria-label="Backup reminder"><p><b>{s.lastExport ? `Your last backup was ${when(s.lastExport, now)}.` : 'Your progress is only in this browser.'}</b> Save a copy to Files, iCloud Drive or Google Drive. It takes ten seconds.</p>{msg && <p role="status">{msg}</p>}{confirm || <div className="acts"><button type="button" className="btn small" onClick={() => (canShare ? void share() : download())}>Save a copy</button><button type="button" className="link" onClick={() => { later = true; setHide(true); }}>{msg ? 'Close' : 'Later'}</button></div>}</aside>;
}
/** Whether this browser has promised not to clear the data on its own. */
function Shield() {
  const [on, setOn] = useState<boolean | null>(null), [asked, setAsked] = useState(false), st = typeof navigator !== 'undefined' ? navigator.storage : undefined;
  useEffect(() => { let live = true; void st?.persisted?.().then((x) => { if (live) setOn(x); }, () => undefined); return () => { live = false; }; }, [st]);
  if (on === null) return null;
  return <p className="fbline"><Icon n={on ? 'check' : 'bulb'} size={20} /> {on ? 'This browser has promised to keep your progress, also when space runs low. You can still lose it by clearing site data yourself.' : <span>This browser may clear your progress when space runs low or you stay away for a while. Installing the app on your home screen is the best protection. <a href="#/install">How to install</a> <button type="button" className="link" onClick={() => void st?.persist?.().then((x) => { setOn(x); setAsked(true); }, () => setAsked(true))}>Ask it to keep my progress</button>{asked && ' It did not agree this time. Backups matter more here.'}</span>}</p>;
}
export function Backup() {
  const s = useStore((x) => x), now = useNow(), err = useSaveError(), auto = useSyncExternalStore(autoSub, autoState), [msg, setMsg] = useState(''), [snap, setSnap] = useState<string | null>(null), [typed, setTyped] = useState('');
  const snaps = store.vault.snapshots().sort((a, b) => b.at - a.at), lastAuto = snaps.find((x) => x.kind !== 'safety'), undo = snaps.find((x) => x.kind === 'safety');
  const { download, share, canShare, confirm } = useExport(setMsg);
  const chosen = snap ? (() => { try { return store.vault.readSnapshot(snap); } catch { return null; } })() : null;
  return <main className="page"><Top title="Backup and restore" back="profile" />
    <dl className="facts wide"><div><dt>In this browser</dt><dd>{err ? 'Not saving' : `Saved ${when(s.savedAt, now)}`}</dd></div><div><dt>Automatic snapshot, also in this browser</dt><dd>{lastAuto ? when(lastAuto.at, now) : 'after your first activity'}</dd></div><div><dt>Copy outside this browser</dt><dd>{s.lastExport ? when(s.lastExport, now) : 'none yet'}</dd></div></dl>
    <p>Saved progress and snapshots live inside this browser. Clearing site data, removing the app or losing the phone deletes both. An exported file is the only copy that survives that.</p><Shield />
    <section><h2>Export</h2><div className="acts">{canShare && <button type="button" className="btn wide" onClick={() => void share()}><Icon n="share" size={20} /> Share or save a backup</button>}<button type="button" className={'btn' + (canShare ? ' ghosty' : ' wide')} onClick={download}><Icon n="save" size={20} /> Download backup</button></div>{msg && <p className="note" role="status">{msg}</p>}
      {confirm}</section>
    <section><h2>Restore</h2><RestoreFile label="Choose a backup file" after={() => setMsg('Progress restored.')} />{undo && <button type="button" className="btn ghosty" onClick={() => setSnap(undo.id)}><Icon n="review" size={20} /> Undo the last restore or reset</button>}</section>
    <section><h2>Snapshots in this browser</h2>{snaps.length ? <ul className="plain">{snaps.map((x) => <li key={x.id} className="row"><span><b>{new Date(x.at).toLocaleString()}</b><br /><small>{{ lesson: 'After an activity', daily: 'Daily', safety: 'Before a restore or reset' }[x.kind]}, {x.nodes} activities, {x.xp} XP</small></span><button type="button" className="btn small ghosty" onClick={() => setSnap(x.id)}>Restore</button></li>)}</ul> : <p className="note">The first snapshot is made when you finish an activity.</p>}<p className="note">Space used: {Math.max(1, Math.round(store.vault.usage() / 1024))} KB of about 5,000 KB.</p></section>
    {canAutoFile() && <section><h2>Keep one file up to date</h2><p>This browser can update a file you choose after each change. Pick a folder that syncs, such as OneDrive, to protect it from losing this device.</p>{auto.status === 'off' && <button type="button" className="btn ghosty" onClick={() => void chooseFile()}>Choose a file</button>}{auto.status === 'on' && <p className="note">Updating {auto.name}. Last written {when(auto.at, now)}. <button type="button" className="link" onClick={() => void stopAuto()}>Stop</button></p>}{auto.status === 'ask' && <p>{auto.name} needs your permission again. <button type="button" className="btn small" onClick={() => void allowAgain()}>Allow</button></p>}{auto.status === 'failed' && <p className="alert" role="alert">The file could not be written. Your progress is still saved in this browser. <button type="button" className="btn small" onClick={() => void chooseFile()}>Choose again</button></p>}</section>}
    <section><h2>Reminder</h2><label className="field">Remind me to export after <select value={s.settings.remindEvery} onChange={(e) => store.update((q) => ({ ...q, settings: { ...q.settings, remindEvery: Number(e.target.value) } }))}><option value={5}>5 activities</option><option value={10}>10 activities</option><option value={25}>25 activities</option><option value={0}>never</option></select></label></section>
    <section><h2>Start over</h2><p>This clears your progress on this device. A safety snapshot is kept, but export a file first if you might want it back.</p><label className="field">Type RESET to confirm <input value={typed} onChange={(e) => setTyped(e.target.value)} autoComplete="off" /></label><button type="button" className="btn danger" disabled={typed.trim().toUpperCase() !== 'RESET'} onClick={() => { store.reset(); setTyped(''); setMsg('Progress was reset. You can undo this above.'); }}>Reset progress</button></section>
    <Sheet open={!!snap} onClose={() => setSnap(null)} title="Go back to this copy?">{chosen ? <><Summary p={summarize(chosen)} now={now} /><p>Your current progress is kept as a safety copy first.</p><div className="acts"><button type="button" className="btn ghosty" onClick={() => setSnap(null)}>Cancel</button><button type="button" className="btn wide" onClick={() => { store.replace(chosen); setSnap(null); setMsg('Progress restored.'); }}>Restore progress</button></div></> : <p className="alert">This snapshot cannot be read. Choose another one.</p>}</Sheet></main>;
}
