# Sendero

A Spanish course for English speakers that runs in the browser, works offline and can be installed on a phone. No account, no server, no tracking.

**Open it:** <https://dawidofski.github.io/spnsh/>

**The course:** 192 units from first words to C2, all published. It is a course to study with, not a certificate, and no teacher or native speaker has checked the Spanish yet. See [docs/STATUS.md](docs/STATUS.md).

**Practice exams:** one for each level from A1 to C2, with reading, listening, writing and speaking papers in the style of the DELE. The tasks are original, not official exam questions, and a good score is not a promise of a pass. What they are based on is in [docs/STATUS.md](docs/STATUS.md).

## Run it

Needs Node 24.

```
npm ci
npm run dev        # http://localhost:5199
npm test           # everything, including content checks
npm run build      # makes dist/ and checks it, including offline use
npm run preview    # the finished build, http://localhost:5198
```

`node scripts/serve-subpath.mjs` serves the build under `/spanish/`, the way GitHub Pages does.

## Publishing

Every push to `main` is tested, built and published by `.github/workflows/deploy.yml`. You can also start it by hand under Actions. `.gitignore` keeps the textbooks, research files and progress backups out. In a copy of this repository, first set Settings, Pages, Source to **GitHub Actions**.

Progress belongs to the address, so keep the repository name. If the address changes, export a backup at the old one and restore it at the new one.

## Videos

Videos are steps inside the lessons, can be skipped, and play inside the app through YouTube's privacy-enhanced player. They need a connection, and YouTube receives a request only after "Play video" is pressed. Everything else works offline.

## Voices

The Spanish sentences are sound files in `public/voz`, made with the open voice model [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0): one woman and one man, with a Latin American accent. Each file was checked by letting a speech recogniser write down what it heard. Sentences without a file, long model texts, and learners who choose Spain and have a Spanish voice on their device use the device voice.

After changing sentences, make the missing files:

1. `npx vitest run --config scripts/voices/vitest.config.ts` writes `voices-list.json`.
2. Run `scripts/voices/make.py` on that list. `scripts/voices/voices.yml` does it on GitHub's machines from a temporary branch.
3. `python scripts/voices/collect.py <folder with the results>` puts the files in place and removes those no longer used.

## Install it on a phone

- **Android, Chrome:** menu with three dots, Add to Home screen, Install.
- **iPhone, Safari:** Share, Add to Home Screen, Add. On iPhone the installed app keeps separate progress from Safari, so move progress with a backup.

## Progress and backups

- Every answer is saved in the browser at once. Copies are also kept in the browser: the last 3 lessons, 7 days and 3 safety copies.
- If the main save is damaged, the app goes back to the newest good copy and says so.
- Those copies disappear if the browser data is cleared. **Only an exported file survives that.** Use Profile, Backup and restore.
- Once a week the trail offers to save a backup, and Profile shows whether the browser has promised to keep the data.
- Chrome and Edge on a computer can also keep one file up to date automatically.
- New versions of the app wait until the learner presses "Update now", and never touch saved progress.

## More

[Writing lessons](docs/AUTHORING.md), [course coverage](docs/COVERAGE.md), [sources](docs/SOURCES.md), [status](docs/STATUS.md).
