# Status

Live at <https://dawidofski.github.io/spnsh/>.

Last updated 2026-12-22. Update this file with every batch of lessons.

## What exists

- The app: daily plan with its own speaking step, trail, player with videos inside the lessons, practice, stories, word list, profile, settings, backups, offline use, update prompt.
- 192 of 192 planned units: Foundation (8), A1 (28), A2 (28), B1 (37), B2 (34), C1 (32) and C2 (25), all complete. Counts are in [COVERAGE.md](COVERAGE.md).
- Six practice exams, one per level from A1 to C2, at the end of each level on the trail and under Practice. Four timed papers each, in the style of the DELE. See below for what they can and cannot tell.
- All 122 in-lesson exercise types on the list, plus 141 and 152 to 168. The list itself has no numbers 123 to 140 or 142 to 151. Changes to fit Spanish or an app without a server are named in COVERAGE.md.

## What does not exist

- Proof of level. The course follows the published descriptions of A1 to C2, but nobody has measured learners who finished it. It is not an official certificate.
- Official exam questions. The DELE papers belong to the Instituto Cervantes, so every exam task here is original.
- Recorded human audio. The voices are computer voices, checked by a speech recogniser and not by a person.
- A real conversation partner. Conversations are scripted and accept many replies.
- Pronunciation scoring. Speaking tasks compare recognised words where the browser supports it, otherwise the learner judges.

## Sources

- Four DELE preparation books (B1, B2, C1, C2): read completely, used for topics, grammar, exam format and strategy. Every text, question and recording in the app is our own. The B1 book (2010), the C1 book (2012) and the C2 book (first edition 2022) describe older versions of the exam; only the B2 book matches today's.
- Both textbooks: contents read and linked to planned units by PDF page. Lessons were not copied. The books stop around B2.
- C1 and C2 are planned from the C1–C2 inventories of the Instituto Cervantes’ [Plan curricular](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/). It decides what to teach. Nothing is copied from it.
- YouTube: 272 videos are steps inside the lessons, at least one in every written unit. Each was chosen after reading its captions (automatic captions, by an AI, not watched by a person) and plays inside the app. Most come from channels outside the supplied list, because those had nothing short on the exact subject or do not allow embedding. All are named in [SOURCES.md](SOURCES.md).

## Practice exams

- Only the format follows the DELE: the kinds of task, the number of questions, the times and the pass rule. B1 to C2 have the full number of tasks and questions. A1 and A2 have a few questions fewer and proportionally less time.
- B2 follows a preparation book that matches the current exam. B1 follows its book, corrected to the current number of tasks. C1 follows the official table of the 2024 exam. **C2 is the least certain:** the new version of 2024 is known only from exam-preparation sites, because the official guide could not be opened. Check the current guide before registering.
- Pass rule used: 25 points per paper and 30 of 50 in both groups for A1 to C1. For C2 the real exam has three papers that must each be passed. The app has four and asks for 15 of 25 in each, which is its own approximation.
- Reading and listening are marked by the app. Writing and speaking are marked by the learner with a checklist, so that half of the score is an estimate.
- Nobody has compared these scores with real exam results.

## Language review

Each batch was written, then read by a second AI reviewer, and its findings were checked and applied. **No teacher or native speaker has reviewed the Spanish.** That is the most useful next check.

The reviews mostly found correct answers that the app refused. Common word pairs (shop/store, coche/carro) and digits are now accepted everywhere, but a learner will still meet correct answers that are marked wrong. “Mine was right too” then corrects the score and removes the mistake.

## Tested

| Check | How | Result |
|---|---|---|
| Every activity can be finished | Simulated browser plays all of them | See `npm test` |
| Wrong answers, repeats, placement, skipping | Automated tests | See `npm test` |
| Damaged save, full storage, two tabs, old versions | Automated tests | See `npm test` |
| Every sound file | Speech recogniser compared with the text | See `scripts/voices/report.json` |
| Damaged save | Chromium, by hand | Recovered, with a notice |
| Export on one address, restore on a clean one | Chromium, by hand | Same progress, unfinished activity and review data |
| Cut-off file, and a file from another app | Chromium, by hand | Refused, nothing changed |
| Address with a subfolder, like GitHub Pages | Chromium, by hand | Works |
| Update with saved progress, and offline start | Chromium, by hand | Works |
| Live address, 2026-12-22 | Chrome, phone-sized window | Loads, a video plays inside the app, and with the network cut the trail and a lesson still open |
| Every video still exists and may be embedded, 2026-12-22 | `scripts/research/check_videos.mjs` | All playable, see the count above |

## Not tested

- A real phone, iPhone Safari, Firefox, or a screen reader.
- How natural the voices sound. A recogniser understood them, but nobody has listened yet.

## Next

1. A teacher or native speaker reads the published units.
2. Try it on the learner's own phone, with sound.
3. Settle the open language questions with that teacher, then widen accepted answers from what learners report.
