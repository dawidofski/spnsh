/** Spoken Spanish through ready-made sound files or the device voice, optional recognition, and local-only recording for self-comparison. */
import { useSyncExternalStore } from 'react';
import { store } from '../store/store';
import { cutUp, findClip, haveClips, loadClip, loadIndex, voiceOf, type Part } from './clips';

export type VoiceStatus = 'loading' | 'ready' | 'none' | 'unsupported';
interface Snap { status: VoiceStatus; /** id of the control that is playing */ playing: string | null; failed: boolean; name: string }
let snap: Snap = { status: 'loading', playing: null, failed: false, name: '' };
const subs = new Set<() => void>();
const set = (p: Partial<Snap>) => { snap = { ...snap, ...p }; subs.forEach((f) => f()); };
const synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
let voices: SpeechSynthesisVoice[] = [];

const LATAM = ['es-mx', 'es-us', 'es-419', 'es-co', 'es-ar', 'es-cl', 'es-pe'];
export function rankVoices(list: { lang: string; name: string; localService?: boolean }[], dialect: 'latam' | 'spain') {
  const score = (v: { lang: string; name: string }) => {
    const g = v.lang.toLowerCase().replace('_', '-'), i = LATAM.indexOf(g);
    const region = dialect === 'spain' ? (g === 'es-es' ? 100 : 40) : i >= 0 ? 100 - i * 4 : g === 'es-es' ? 30 : 60;
    return region + (/natural|neural|enhanced|premium|siri/i.test(v.name) ? 18 : 0) + (/google/i.test(v.name) ? 8 : 0) - (/compact|eloquence|novelty/i.test(v.name) ? 20 : 0);
  };
  return list.filter((v) => /^es([-_]|$)/i.test(v.lang)).sort((a, b) => score(b) - score(a));
}
/** The sound files have a Latin American accent, so with Spain chosen a Spanish device voice goes first. */
const clipsFirst = () => haveClips() && store.state.settings.voice === 'app' && !(store.state.profile.dialect === 'spain' && voices.some((v) => /^es[-_]es/i.test(v.lang)));
function refresh() {
  voices = synth ? synth.getVoices() : [];
  const best = rankVoices(voices, store.state.profile.dialect)[0];
  set({ status: haveClips() ? 'ready' : !synth ? 'unsupported' : best ? 'ready' : voices.length ? 'none' : snap.status, name: clipsFirst() ? 'the voices of this app' : best ? `${best.name} (${best.lang})` : '' });
}
export function initSpeech() {
  refresh(); void loadIndex().then((ok) => ok && refresh());
  window.addEventListener('hashchange', stop); window.addEventListener('pagehide', stop); window.addEventListener('click', unlock, { capture: true });
  if (!synth) return;
  synth.addEventListener?.('voiceschanged', refresh);
  // Some browsers never announce voices, so stop waiting after a moment.
  setTimeout(() => { refresh(); if (snap.status === 'loading') set({ status: 'none' }); }, 2500);
}
/* One player for all files. Phones only allow sound that a tap has started, so the first tap wakes it with a moment of silence. */
let player: HTMLAudioElement | null = null, playerUrl = '';
const thePlayer = () => (player ??= new Audio());
function unlock() { if (!haveClips()) return; window.removeEventListener('click', unlock, { capture: true }); const h = new Uint8Array(44 + 160); const d = new DataView(h.buffer); [0x52494646, 0, 0x57415645, 0x666d7420].forEach((x, i) => d.setUint32(i * 4, x)); d.setUint32(4, 196, true); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, 8000, true); d.setUint32(28, 8000, true); d.setUint16(32, 1, true); d.setUint16(34, 8, true); d.setUint32(36, 0x64617461); d.setUint32(40, 160, true); h.fill(128, 44); const p = thePlayer(); if (!p.paused || snap.playing) return; p.src = URL.createObjectURL(new Blob([h], { type: 'audio/wav' })); void p.play()?.catch(() => undefined); }
let run = 0; let guard: ReturnType<typeof setTimeout> | undefined;
export function stop() { run++; clearTimeout(guard); synth?.cancel(); player?.pause(); if (snap.playing) set({ playing: null }); }

export type { Part };
/** Plays the parts in order. Starting a new sound always stops the previous one. */
export function say(parts: string | Part[], id: string, slow = false) {
  stop(); if (snap.status !== 'ready') { set({ failed: true }); return; }
  const list = cutUp((typeof parts === 'string' ? [{ text: parts }] : parts).filter((p) => p.text.trim())), me = ++run, clips = clipsFirst() || !voices.length;
  const { profile, settings } = store.state, all = rankVoices(voices, profile.dialect) as SpeechSynthesisVoice[];
  const same = all.filter((v) => v.lang === all[0].lang), cast = new Map<string, number>();
  list.forEach((p) => { if (p.who && !cast.has(p.who)) cast.set(p.who, cast.size); });
  /** Two women or two men in one conversation: the second one sounds a little deeper. */
  const deeper = (who = '') => { const names = [...cast.keys()], v = voiceOf({ text: '', who }); return !!who && names.slice(0, names.indexOf(who)).filter((n) => voiceOf({ text: '', who: n }) === v).length % 2 === 1; };
  const playClip = async (i: number, name: string) => {
    const p = thePlayer(), after = list[i + 1] && findClip(list[i + 1]);
    try {
      const url = URL.createObjectURL(await loadClip(name)); if (me !== run) { URL.revokeObjectURL(url); return; }
      if (after) void loadClip(after).catch(() => undefined);
      const low = deeper(list[i].who) && !slow; p.src = url; if (playerUrl) URL.revokeObjectURL(playerUrl); playerUrl = url;
      p.defaultPlaybackRate = p.playbackRate = Math.min(1.4, (settings.rate / 0.95) * (slow ? 0.65 : low ? 0.91 : 1)); p.preservesPitch = !low;
      p.onended = () => { if (me === run) guard = setTimeout(() => next(i + 1), list[i].who && list[i + 1] ? 280 : 120); }; p.onerror = () => { if (me === run) speak(i); };
      await p.play();
    } catch (e) { if (me === run && (e as Error).name !== 'AbortError') speak(i); }
  };
  set({ playing: id, failed: false });
  const next = (i: number) => {
    if (me !== run) return; if (i >= list.length) { set({ playing: null }); return; }
    const name = clips ? findClip(list[i]) : undefined; if (name) void playClip(i, name); else speak(i);
  };
  const speak = (i: number) => {
    if (!synth || !all.length) { set({ playing: null, failed: true }); return; }
    const u = new SpeechSynthesisUtterance(list[i].text), k = cast.get(list[i].who ?? '') ?? 0;
    u.voice = same[k % same.length] ?? all[0]; u.lang = u.voice.lang; u.rate = settings.rate * (slow ? 0.62 : 1); u.pitch = same.length > 1 ? 1 : 1 - (k % 3) * 0.14;
    let begun = false; const go = () => { clearTimeout(guard); if (me === run) next(i + 1); };
    u.onstart = () => { begun = true; clearTimeout(guard); guard = setTimeout(go, 4000 + list[i].text.length * 260); };
    u.onend = go; u.onerror = (e) => { if (me !== run || e.error === 'canceled' || e.error === 'interrupted') return; clearTimeout(guard); set({ playing: null, failed: true }); };
    guard = setTimeout(() => { if (!begun && me === run) { stop(); set({ failed: true }); } }, 6000);
    synth.speak(u);
  };
  next(0);
}
export const useSpeech = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f); }; }, () => snap);

/* ---- recognition: off by default, returns text guesses and never a pronunciation score ---- */
interface Rec { lang: string; maxAlternatives: number; interimResults: boolean; start(): void; abort(): void; stop(): void; onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null; onerror: ((e: { error: string }) => void) | null; onend: (() => void) | null }
type RecCtor = new () => Rec;
const Ctor = typeof window === 'undefined' ? undefined : ((window as unknown as { SpeechRecognition?: RecCtor; webkitSpeechRecognition?: RecCtor }).SpeechRecognition ?? (window as unknown as { webkitSpeechRecognition?: RecCtor }).webkitSpeechRecognition);
export const canRecognize = !!Ctor;
export function listen(): { done: Promise<string[]>; cancel: () => void } {
  stop(); const rec = new Ctor!(); rec.lang = store.state.profile.dialect === 'spain' ? 'es-ES' : 'es-MX'; rec.maxAlternatives = 5; rec.interimResults = false;
  let off = false;
  const done = new Promise<string[]>((ok, no) => {
    const t = setTimeout(() => rec.stop(), 12_000);
    rec.onresult = (e) => ok(Array.from(e.results[0]).map((a) => a.transcript));
    rec.onerror = (e) => { clearTimeout(t); no(new Error(off ? 'cancelled' : e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'The microphone is blocked. Allow it in your browser’s site settings, or check yourself below.' : e.error === 'network' ? 'Speech recognition needs a connection. Check yourself below instead.' : 'Nothing was heard clearly. Try again, or check yourself below.')); };
    rec.onend = () => { clearTimeout(t); no(new Error(off ? 'cancelled' : 'Nothing was heard clearly. Try again, or check yourself below.')); };
    rec.start();
  });
  return { done, cancel: () => { off = true; rec.abort(); } };
}
/* ---- recording stays in memory and is dropped when the exercise closes ---- */
export const canRecord = typeof window !== 'undefined' && !!navigator.mediaDevices?.getUserMedia && 'MediaRecorder' in window;
export async function record(): Promise<{ stop: () => Promise<string> }> {
  stop(); const stream = await navigator.mediaDevices.getUserMedia({ audio: true }); const rec = new MediaRecorder(stream), bits: Blob[] = [];
  rec.ondataavailable = (e) => bits.push(e.data); rec.start();
  return { stop: () => new Promise((ok) => { rec.onstop = () => { stream.getTracks().forEach((t) => t.stop()); ok(URL.createObjectURL(new Blob(bits, { type: rec.mimeType }))); }; rec.stop(); }) };
}
/* ---- short feedback tones ---- */
let ctx: AudioContext | null = null;
export function tone(good: boolean) {
  if (!store.state.settings.sound) return;
  try { ctx ??= new AudioContext(); const t = ctx.currentTime; (good ? [523, 784] : [294, 247]).forEach((f, i) => { const o = ctx!.createOscillator(), g = ctx!.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t + i * 0.1); g.gain.exponentialRampToValueAtTime(0.09, t + i * 0.1 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.1 + 0.2); o.connect(g).connect(ctx!.destination); o.start(t + i * 0.1); o.stop(t + i * 0.1 + 0.22); }); } catch { /* sound is optional */ }
}
