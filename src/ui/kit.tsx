import { useEffect, useRef, type ReactNode } from 'react';
import { drawing } from '../media/art';
import { say, stop, useSpeech, type Part } from '../media/speech';

const P: Record<string, string> = {
  trail: 'M5 20c0-5 14-4 14-9S8 9 8 4M5 20h.01M8 4h.01', practice: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.500 8.500l-2 5-5 2 2-5z', input: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z',
  words: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11M9 8h6', profile: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.500-6 8-6s8 2 8 6', check: 'M5 13l4.500 4.500L19 7', close: 'M6 6l12 12M18 6 6 18', lock: 'M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3',
  clock: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4l3 2', play: 'M8 5v14l11-7z', slow: 'M4 16c0-5 3-8 7-8s6 3 6 6h2a2 2 0 0 0 0-4M4 16h13M6 16v3M14 16v3M11 8v8', stop: 'M7 7h10v10H7z', star: 'M12 4l2.500 5.200 5.700.7-4.200 3.900 1.100 5.600L12 16.600 6.900 19.400 8 13.800 3.800 9.900l5.700-.7z',
  mark: 'M7 4h10v16l-5-4-5 4z', search: 'M11 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM16 16l4 4', bulb: 'M9 17h6M10 20h4M12 4a6 6 0 0 0-3.500 10.800c.4.3.5.7.5 1.200h6c0-.5.1-.9.5-1.200A6 6 0 0 0 12 4z', mic: 'M12 4a3 3 0 0 0-3 3v4a3 3 0 0 0 6 0V7a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v3', gear: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M5.600 18.400l2.100-2.100M16.300 7.700l2.100-2.100',
  save: 'M12 4v10M8 10l4 4 4-4M5 18h14', share: 'M12 15V4M8 8l4-4 4 4M6 12v8h12v-8', open: 'M12 14V4M8 8l4-4 4 4M5 20h14', next: 'M9 5l7 7-7 7', back: 'M15 5l-7 7 7 7', down: 'M5 9l7 7 7-7', guide: 'M4 6c3-1.500 5.500-1 8 1 2.500-2 5-2.500 8-1v12c-3-1.500-5.500-1-8 1-2.500-2-5-2.500-8-1zM12 7v12',
  video: 'M4 6h16v12H4zM10.500 9.500v5l4-2.500z', lesson: 'M4 19l5-11 4 6 2.500-3.500L20 19z', think: 'M9 17h6M10 20h4M12 4a6 6 0 0 0-3.500 10.800c.4.3.5.7.5 1.200h6c0-.5.1-.9.5-1.200A6 6 0 0 0 12 4z', story: 'M4 6c3-1.500 5.500-1 8 1 2.500-2 5-2.500 8-1v12c-3-1.500-5.500-1-8 1-2.500-2-5-2.500-8-1zM12 7v12', listen: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z', talk: 'M4 5h16v11h-9l-5 4v-4H4zM8 9h8M8 12h5',
  review: 'M5 12a7 7 0 0 1 12-5l2 2M19 5v4h-4M19 12a7 7 0 0 1-12 5l-2-2M5 19v-4h4', checkpoint: 'M7 21V4M7 5h11l-3 3.500 3 3.500H7', sounds: 'M5 10v4h3l4 4V6L8 10zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11', flame: 'M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .5 1.500 1 2 2 2 0-3-1-5 1-8z', plus: 'M12 5v14M5 12h14', eye: 'M3 12c3-5 6-7 9-7s6 2 9 7c-3 5-6 7-9 7s-6-2-9-7zM12 9.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z',
};
export const Icon = ({ n, size = 24, fill }: { n: string; size?: number; fill?: boolean }) => <svg className="ico" viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={P[n]} /></svg>;

/** *bold term* and **strong** only; everything else is plain text. */
export const Rich = ({ t }: { t: string }) => <>{t.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).map((p, i) => (p.startsWith('**') ? <strong key={i}>{p.slice(2, -2)}</strong> : p.startsWith('*') && p.length > 2 ? <em key={i} lang="es">{p.slice(1, -1)}</em> : p))}</>;
export const Art = ({ n, alt = '' }: { n: string; alt?: string }) => { const d = drawing(n); return d ? <svg className="art" viewBox="0 0 96 96" role="img" aria-label={alt || 'Picture'} dangerouslySetInnerHTML={{ __html: d }} /> : null; };

/** Replay and slow buttons. When the device has no Spanish voice they explain that instead of failing silently. */
export function Say({ text, id, big, slow = true, label = 'Listen' }: { text: string | Part[]; id: string; big?: boolean; slow?: boolean; label?: string }) {
  const { status, playing } = useSpeech(); const me = playing === id;
  if (status === 'none' || status === 'unsupported') return big ? null : <span className="novoice" title="This device has no Spanish voice"><Icon n="sounds" size={18} /><span className="sr">No Spanish voice on this device</span></span>;
  return <span className={'say' + (big ? ' big' : '')}>
    <button type="button" className={'saybtn' + (me ? ' on' : '')} aria-label={me ? 'Stop' : label} onClick={(e) => { e.stopPropagation(); if (me) stop(); else say(text, id); }}><Icon n={me ? 'stop' : 'sounds'} size={big ? 40 : 22} /></button>
    {slow && <button type="button" className="saybtn slow" aria-label={label + ' slowly'} onClick={(e) => { e.stopPropagation(); say(text, id, true); }}><Icon n="slow" size={big ? 26 : 20} /></button>}
  </span>;
}
export function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { const d = ref.current; if (!d) return; if (open && !d.open) d.showModal(); if (!open && d.open) d.close(); }, [open]);
  return <dialog ref={ref} className="sheet" aria-label={title} onClose={onClose} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
    {open && <div className="sheet-in"><header><h2>{title}</h2><button type="button" className="icon" aria-label="Close" onClick={onClose}><Icon n="close" /></button></header>{children}</div>}
  </dialog>;
}
export const Bar = ({ v, label }: { v: number; label: string }) => <div className="bar" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(v * 100)}><i style={{ width: `${Math.min(100, v * 100)}%` }} /></div>;
/** Wide tables scroll sideways on a phone, so the keyboard must be able to reach them. */
export const Table = ({ rows }: { rows: string[][] }) => <div className="scroll" {...(rows[0].length > 3 ? { tabIndex: 0, role: 'group', 'aria-label': 'Table, scrolls sideways' } : {})}><table><thead><tr>{rows[0].map((c, i) => c ? <th key={i} scope="col">{c}</th> : <td key={i} />)}</tr></thead><tbody>{rows.slice(1).map((r, i) => <tr key={i}>{r.map((c, k) => k ? <td key={k} lang="es"><Rich t={c} /></td> : <th key={k} scope="row"><Rich t={c} /></th>)}</tr>)}</tbody></table></div>;
export const Top = ({ title, back, children }: { title: string; back?: string; children?: ReactNode }) => <header className="top">{back !== undefined && <a className="icon" href={'#/' + back} aria-label="Back"><Icon n="back" /></a>}<h1>{title}</h1>{children}</header>;
export const when = (t: number, now: number) => { const m = Math.round((now - t) / 60_000); if (!t) return 'never'; if (m < 1) return 'just now'; if (m < 60) return `${m} min ago`; if (m < 1440) return `${Math.round(m / 60)} h ago`; return new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }); };
export const NODE_NAME: Record<string, string> = { lesson: 'Lesson', guide: 'Guide', think: 'Work it out', story: 'Story', listen: 'Listening', talk: 'Conversation', review: 'Review', checkpoint: 'Checkpoint', sounds: 'Sounds', video: 'Video' };
