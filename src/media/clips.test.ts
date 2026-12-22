// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

const played: string[] = [], spokenBy: string[] = []; let failing = false;
class FakeAudio { src = ''; paused = true; playbackRate = 1; defaultPlaybackRate = 1; preservesPitch = true; onended: (() => void) | null = null; onerror: (() => void) | null = null; pause() { this.paused = true; } play() { played.push(`${this.src}@${this.playbackRate.toFixed(2)}`); this.paused = false; setTimeout(() => this.onended?.(), 5); return Promise.resolve(); } }
const name = (u: string) => u.replace('blob:', '');
async function setup(have: (m: typeof import('./clips')) => string[]) {
  vi.resetModules(); const clips = await import('./clips'), files = have(clips);
  vi.stubGlobal('fetch', vi.fn(async (u: string) => (u.endsWith('index.txt') ? { ok: true, text: async () => files.join('') } : failing ? { ok: false } : { ok: true, blob: async () => u.slice(4, 12) })));
  const { store } = await import('../store/store'), speech = await import('./speech'); speech.initSpeech(); await vi.waitFor(() => expect(clips.haveClips()).toBe(true)); await new Promise((r) => setTimeout(r, 5)); return { clips, speech, store };
}
beforeEach(() => {
  localStorage.clear(); played.length = spokenBy.length = 0; failing = false; vi.stubGlobal('Audio', FakeAudio);
  URL.createObjectURL = ((b: unknown) => `blob:${b}`) as never; URL.revokeObjectURL = () => undefined;
  const v = { lang: 'es-MX', name: 'Device', localService: true };
  vi.stubGlobal('SpeechSynthesisUtterance', class { text: string; onend?: () => void; constructor(t: string) { this.text = t; } });
  Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: { getVoices: () => [v], cancel() {}, addEventListener() {}, speak(u: { text: string; onend?: () => void }) { spokenBy.push(u.text); setTimeout(() => u.onend?.(), 5); } } });
});
afterEach(() => vi.unstubAllGlobals());

it('plays files in order and uses the device voice only for what is missing', async () => {
  const { clips, speech } = await setup((c) => [c.clipName('f', 'Hola, Luca.'), c.clipName('m', 'Hola, Marta.')]);
  speech.say([{ text: 'Hola, Luca.', who: 'Marta' }, { text: 'Hola,  Marta. ', who: 'Luca' }, { text: 'Algo nuevo.', who: 'Marta' }], 'x');
  await vi.waitFor(() => expect(spokenBy).toEqual(['Algo nuevo.']), 2000); expect(played.map((p) => name(p.split('@')[0]))).toEqual([clips.clipName('f', 'Hola, Luca.'), clips.clipName('m', 'Hola, Marta.')]);
});
it('falls back to the device voice when a file cannot be loaded, and when the learner prefers it', async () => {
  const { speech, store } = await setup((c) => [c.clipName('f', 'Hola.'), c.clipName('m', 'Hola.')]); failing = true;
  speech.say('Hola.', 'x'); await vi.waitFor(() => expect(spokenBy).toEqual(['Hola.'])); expect(played).toEqual([]);
  failing = false; store.update((s) => ({ ...s, settings: { ...s.settings, voice: 'device' } })); speech.say('Hola.', 'y'); await vi.waitFor(() => expect(spokenBy).toHaveLength(2)); expect(played).toEqual([]);
});
it('gives two speakers of the same sex a different sound, and stops the old sound for a new one', async () => {
  const { speech } = await setup((c) => ['Uno.', 'Dos.', 'Tres.'].flatMap((t) => [c.clipName('f', t), c.clipName('m', t)]));
  speech.say([{ text: 'Uno.', who: 'Marta' }, { text: 'Dos.', who: 'Elena' }], 'x'); await vi.waitFor(() => expect(played).toHaveLength(2), 2000);
  expect(new Set(played.map((p) => p.split('@')[1])).size).toBe(2);
  speech.say([{ text: 'Uno.' }, { text: 'Dos.' }], 'a'); speech.say('Tres.', 'b'); await new Promise((r) => setTimeout(r, 500)); expect(played).toHaveLength(3);
});
it('knows who is a woman and who is a man', async () => {
  const { voiceOf, clipName, cutUp } = await import('./clips'); const v = (who: string) => voiceOf({ text: 'x', who });
  expect(['Marta', 'Lupe', 'Madre', 'Doña Pilar', 'Señora Ruiz', 'Inés', 'Voz'].map(v).join('')).toBe('fffffff'); expect(['Luca', 'Don Andrea', 'Diego', 'Señor Vega'].map(v).join('')).toBe('mmmm');
  expect(clipName('f', ' Hola  a todos ')).toBe(clipName('f', 'Hola a todos')); expect(clipName('f', 'Hola')).not.toBe(clipName('m', 'Hola'));
  const long = 'Una frase bastante larga para probar. '.repeat(10); expect(cutUp([{ text: long }])).toHaveLength(10); expect(cutUp([{ text: 'Corta. Y otra.' }])).toHaveLength(1);
});
