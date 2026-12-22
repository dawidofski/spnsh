"""Puts finished sound files into public/voz, removes files no longer used, and writes the index and a report.
If a sentence was made more than once, the clearest version is used.
Usage: python scripts/voices/collect.py <folder with the results>   (run from the project folder, with an up-to-date voices-list.json)"""
import glob, json, os, shutil, sys

LIMIT = .4  # less clear than this: no file, so the device voice says it

want = {x['name'] for x in json.load(open('voices-list.json', encoding='utf-8'))}
to, rep = 'public/voz', 'scripts/voices/report.json'; os.makedirs(to, exist_ok=True)
best = {x['name']: (x['err'], x, None) for x in (json.load(open(rep, encoding='utf-8'))['unclear'] if os.path.exists(rep) else [])}
for f in glob.glob(f'{sys.argv[1]}/**/report-*.json', recursive=True):
    for x in json.load(open(f, encoding='utf-8')):
        mp3 = os.path.join(os.path.dirname(f), x['name'] + '.mp3')
        if os.path.exists(mp3) and os.path.getsize(mp3) > 400 and (x['name'] not in best or x['err'] < best[x['name']][0]): best[x['name']] = (x['err'], x, mp3)
for n, (_, _, mp3) in best.items():
    if mp3 and n in want and best[n][0] <= LIMIT: shutil.copyfile(mp3, f'{to}/{n}.mp3')
for f in glob.glob(f'{to}/*.mp3'):
    n = os.path.basename(f)[:-4]
    if n not in want or (n in best and best[n][0] > LIMIT): os.remove(f)
have = sorted(os.path.basename(f)[:-4] for f in glob.glob(f'{to}/*.mp3'))
open(f'{to}/index.txt', 'w', newline='\n').write(''.join(have))
unclear = sorted((x for n, (e, x, _) in best.items() if n in want and e > .2), key=lambda x: -x['err'])
json.dump({'files': len(have), 'missing': len(want) - len(have), 'left to the device voice': sum(e > LIMIT for n, (e, _, _) in best.items() if n in want), 'unclear': unclear}, open(rep, 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, indent=1)
print(len(have), 'files,', len(want) - len(have), 'still missing,', len(unclear), 'unclear,', round(sum(os.path.getsize(f'{to}/{n}.mp3') for n in have) / 1e6), 'MB')
