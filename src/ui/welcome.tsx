import { useState } from 'react';
import { concepts, units } from '../content';
import { applyPlacement, placementResult, startPlacement } from '../engine/placement';
import { say, useSpeech } from '../media/speech';
import { store, useStore } from '../store/store';
import { Icon } from './kit';
import { RestoreFile } from './backup';
import { go } from './router';

const GOALS = ['Travel', 'Conversation', 'Work', 'Family and friends', 'Culture', 'Exams'];
const EXP: [string, string, string][] = [['new', 'I am new to Spanish', 'Start with sounds and first sentences'], ['some', 'I know some words', 'Greetings, a few phrases'], ['basic', 'I can form simple sentences', 'Present tense, introductions'], ['good', 'I can hold a basic conversation', 'Family, daily life, plans'], ['solid', 'I can talk about most everyday things', 'Past stories, opinions, travel'], ['strong', 'I use Spanish with ease', 'Long texts, debate, fine differences']];
export function Welcome() {
  const s = useStore((x) => x), [step, setStep] = useState(0), sp = useSpeech(), set = (p: Partial<typeof s.profile>) => store.update((q) => ({ ...q, profile: { ...q.profile, ...p } }));
  const begin = () => { store.update((q) => ({ ...q, onboarded: true, session: null })); go('learn'); };
  if (step === 0) return <main className="welcome first"><div className="hero"><svg viewBox="0 0 340 220" aria-hidden="true"><path className="hill h1" d="M0 150 70 70l45 45 55-85 70 95 35-30 65 65v60H0z" /><path className="hill h2" d="M0 180q80-50 170-20t170-20v80H0z" /><path className="way" d="M40 220c10-30 110-10 110-45s-60-30-40-62 60-20 62-72" /><path className="flagpole" d="M172 41V14M172 15h20l-6 7 6 7h-20" /></svg></div>
    <h1>Sendero</h1><p className="big">Learn Spanish one step at a time, from your first hello to real conversations.</p><p>No account, no ads, no lives to lose. Your progress stays on this device, and you can save a copy whenever you like.</p>
    <div className="acts col"><button className="btn wide" onClick={() => setStep(1)}>Start learning</button><RestoreFile label="Restore existing progress" after={() => go('learn')} /></div></main>;
  if (step === 1) return <main className="welcome"><h1>What brings you here?</h1><p className="note">Pick any that fit.</p><div className="opts wrap" role="group" aria-label="Goals">{GOALS.map((g) => { const on = s.profile.goals.includes(g); return <button key={g} type="button" role="checkbox" aria-checked={on} className={'opt' + (on ? ' on' : '')} onClick={() => set({ goals: on ? s.profile.goals.filter((x) => x !== g) : [...s.profile.goals, g] })}>{g}</button>; })}</div>
    <h2>How much time do you have on a normal day?</h2><div className="opts wrap" role="radiogroup" aria-label="Minutes a day">{[5, 10, 15, 25].map((m) => <button key={m} type="button" role="radio" aria-checked={s.profile.minutes === m} className={'opt' + (s.profile.minutes === m ? ' on' : '')} onClick={() => set({ minutes: m })}>{m} min</button>)}</div>
    <div className="acts"><button className="btn ghosty" onClick={() => setStep(0)}>Back</button><button className="btn wide" onClick={() => setStep(2)}>Continue</button></div></main>;
  if (step === 2) return <main className="welcome"><h1>Which Spanish do you want to hear?</h1><p className="note">Both are correct everywhere. Differences are pointed out as you go.</p><div className="opts" role="radiogroup" aria-label="Regional voice">{([['latam', 'Latin America', 'jugo, celular, ustedes'], ['spain', 'Spain', 'zumo, móvil, vosotros']] as const).map(([id, t, d]) => <button key={id} type="button" role="radio" aria-checked={s.profile.dialect === id} className={'opt two' + (s.profile.dialect === id ? ' on' : '')} onClick={() => { set({ dialect: id }); say('Hola, mucho gusto. Vamos a aprender español.', 'sample'); }}><b>{t}</b><small lang="es">{d}</small></button>)}</div>
    <button type="button" className="btn ghosty" onClick={() => say('Hola, mucho gusto. Vamos a aprender español.', 'sample')}><Icon n="sounds" /> Play a sample</button><p className="note" role="status">{sp.status === 'ready' ? `Using ${sp.name}. If you hear nothing, check your volume.` : sp.status === 'loading' ? 'Looking for a Spanish voice…' : 'This device has no Spanish voice. Everything still works: you will read what others hear. You can add a Spanish voice in your phone’s text-to-speech settings.'}</p>
    <div className="acts"><button className="btn ghosty" onClick={() => setStep(1)}>Back</button><button className="btn wide" onClick={() => setStep(3)}>Continue</button></div></main>;
  return <main className="welcome"><h1>How much Spanish do you know?</h1><div className="opts" role="radiogroup" aria-label="Experience">{EXP.map(([id, t, d]) => <button key={id} type="button" role="radio" aria-checked={s.profile.experience === id} className={'opt two' + (s.profile.experience === id ? ' on' : '')} onClick={() => set({ experience: id })}><b>{t}</b><small>{d}</small></button>)}</div>
    <div className="acts col">{s.profile.experience === 'new' ? <button className="btn wide" onClick={begin}>Start at the beginning</button> : <><button className="btn wide" onClick={() => { store.update((q) => (q.session?.mode === 'placement' ? q : startPlacement(q, Date.now()))); go('play'); }}>Find my starting point</button><p className="note">Up to 20 questions, often fewer. They get harder until they are too hard, and that is the point. “I don’t know” is a useful answer.</p><button className="btn ghosty" onClick={begin}>Start at the beginning instead</button></>}<button className="link" onClick={() => setStep(2)}>Back</button></div></main>;
}
export function Placed() {
  const s = useStore((x) => x), [at, setAt] = useState(-1);
  if (s.session?.mode !== 'placement') return <main className="page"><h1>No placement in progress</h1><a className="btn" href="#/learn">Go to the trail</a></main>;
  const p = placementResult(s), rec = Math.min(p.start, units.length - 1), i = at < 0 ? rec : at, u = units[i];
  return <main className="welcome"><h1>Start with “{units[rec].title}”</h1><p>{p.start >= units.length ? `You passed everything we could test here. There is no later unit, so use the course to review and fill gaps.` : rec === 0 ? 'The first unit is the right place. It moves quickly.' : `You showed that you can use what comes before it. The ${rec} units before it are marked as skipped, not as learned, and stay open.`}</p>
    <p className="note">This checked reading and typing only. It did not check your speaking or listening.</p>
    {p.weak.filter((c) => units.slice(0, rec).some((x) => x.concepts.includes(c))).length > 0 && <section><h2>Worth catching up</h2><ul>{p.weak.filter((c) => units.slice(0, rec).some((x) => x.concepts.includes(c))).map((c) => <li key={c}><a href={'#/guide/' + concepts.get(c)!.unit}>{concepts.get(c)!.name}</a></li>)}</ul></section>}
    <label className="field">Start at <select value={i} onChange={(e) => setAt(Number(e.target.value))}>{units.map((x, k) => <option key={x.id} value={k}>{k + 1}. {x.title}</option>)}</select></label>
    <button className="btn wide" onClick={() => { store.update((q) => applyPlacement(q, i)); go('learn'); }}>Begin with “{u.title}”</button></main>;
}
