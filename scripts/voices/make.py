"""Makes the Spanish sound files with Kokoro (Apache 2.0) and checks each one by listening back with Whisper.
Usage: python make.py voices-list.json <shard> <shards> <out folder> [folder with finished files]"""
import json, os, re, subprocess, sys, unicodedata
import numpy as np
from faster_whisper import WhisperModel
from kokoro_onnx import Kokoro

src, k, n, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
have = {f[:8] for f in os.listdir(sys.argv[5])} if len(sys.argv) > 5 and os.path.isdir(sys.argv[5]) else set()
todo = [x for x in json.load(open(src, encoding='utf-8')) if x['name'] not in have][k::n]
os.makedirs(out, exist_ok=True)
tts, base, small = Kokoro('kokoro.onnx', 'voices.bin'), WhisperModel('base', device='cpu', compute_type='int8'), None

def words(s):
    s = ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if unicodedata.category(c) != 'Mn')
    return re.findall(r'[a-z0-9ñ]+', s)
def errors(a, b):
    a, b = ''.join(words(a)), ''.join(words(b)); d = list(range(len(b) + 1))  # by letter, so split words do not count
    for i, x in enumerate(a, 1):
        p, d[0] = d[0], i
        for j, y in enumerate(b, 1): p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (x != y))
    return d[-1] / max(1, len(a)) if a or b else 0
# Whisper writes numbers as digits, so number words are left out of the comparison.
NUM = r'\b(cero|un[oa]?|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|trece|catorce|quince|dieci\w+|veint\w+|(trei|cuare|cincue|sese|sete|oche|nove)nta|cien(to)?|\w+cient[oa]s|quinient[oa]s|mil|y)\b|\d[\d.,:]*'
def words_only(s): return re.sub(NUM, ' ', s.lower())
def speak(x, speed, stop=False):
    text = re.sub(r'\s*/+\s*', ', ', re.sub(r'_{2,}', ' ', x['text'])).replace('«', '"').replace('»', '"').strip()
    if text.isupper(): text = text.capitalize()
    if stop and text[-1].isalnum(): text += '.'  # very short sounds are clearer with a full stop
    a, r = tts.create(text, voice='ef_dora' if x['voice'] == 'f' else 'em_alex', speed=speed, lang='es-419')
    loud = np.where(np.abs(a) > 0.012)[0]
    if len(loud): a = a[max(0, loud[0] - int(r * .06)):loud[-1] + int(r * .16)]
    level = np.sqrt(np.mean(a ** 2)) or 1; a = a * min(0.09 / level, 0.95 / (np.abs(a).max() or 1))
    return a.astype('float32'), r
def heard(model, a, r):
    b = np.interp(np.arange(0, len(a) / r, 1 / 16000), np.arange(len(a)) / r, a).astype('float32')
    return ' '.join(s.text for s in model.transcribe(b, language='es', beam_size=1, condition_on_previous_text=False)[0]).strip()

report = []
for i, x in enumerate(todo):
    best = None
    short = len(x['text']) < 18; tries = [(.95, True), (.85, True), (.95, False), (.8, True), (.75, False), (1.05, True)] if short else [(.95, False), (.88, False), (1.0, False)]
    for speed, stop in tries:
        a, r = speak(x, speed, stop); h = heard(base, a, r); e = min(errors(x['text'], h), errors(words_only(x['text']), words_only(h)))
        if e > 0.08:
            small = small or WhisperModel('small', device='cpu', compute_type='int8'); h2 = heard(small, a, r); e2 = min(errors(x['text'], h2), errors(words_only(x['text']), words_only(h2)))
            if e2 < e: h, e = h2, e2
        if best is None or e < best[0]: best = (e, h, a, r)
        if e <= (0.05 if short else 0.12): break
    e, h, a, r = best
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(r), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '24k', f"{out}/{x['name']}.mp3"], input=a.tobytes(), check=True)
    report.append({**x, 'heard': h, 'err': round(e, 3), 'sec': round(len(a) / r, 2)})
    if i % 50 == 0: print(i, 'of', len(todo), flush=True)
json.dump(report, open(f'{out}/report-{k}.json', 'w', encoding='utf-8'), ensure_ascii=False)
bad = [z for z in report if z['err'] > 0.2]; print(len(report), 'files,', len(bad), 'unclear')
