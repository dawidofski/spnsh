# Writing lessons

A unit is one object in `src/content/units/*.ts`. `compile()` in `src/content/dsl.ts` turns it into exercises. No interface code changes are needed.

1. Pick the next planned unit in `src/content/manifest.ts`. Keep its id and title.
2. Write the unit. Copy the shape of `a1u6` in `units/a1-b.ts`.
3. Add it to the pack (`pack-a1.ts`). A new level needs its own pack, added to `loadCourse()` in `content/index.ts` and to the list at the top of `content.test.ts`.
4. Run `npm run validate`, then `npm test`. Add a `play-<level>.test.tsx` for a new level.
5. Have someone else review the Spanish. Both reviews so far found real mistakes the checks cannot see.
6. Run `npm run report` and `python scripts/research/build_catalog.py`.

Never rename a published id. Saved progress refers to it.

## Rows

Columns are separated by `|`, accepted alternatives by ` / ` with spaces.

| Field | Columns |
|---|---|
| `concepts` | id, name, short rule, needed topics (comma), often confused with |
| `words` | Spanish, English, type (`m`, `f`, `mpl` and `fpl` for plural-only nouns, `verb`, `adj`…), picture, `example = translation`, definition or `note: …`, topic, other accepted words |
| `sents` | key, Spanish with one `{gap}` in the first version, English, topic, wrong words for the gap (comma), why |

- List every answer a learner could reasonably give: tú and usted, word order, British and American English, digits in dates.
- Short form for many answers: `[Volveremos/Regresaremos] en [/el ]verano` accepts every combination. The first choice in each group is the one shown. An empty choice makes a word optional. **Every combination must be right**, so use a separate version when words depend on each other.
- Skip pairs the grader already treats as equal (shop/store, coche/carro, mamá/madre, digits…). They are listed as `EN_SAME`, `EN_PHRASES` and `foldEs` in `src/engine/grade.ts`. Never add a pair there that a lesson teaches apart.
- If the English leaves gender or tú/usted open, accept both.
- A wrong gap word must really be wrong. The build stops if an accepted version uses it.
- Pictures must exist in `src/media/art.ts` and `art-names.ts`.

## Activities

`ex` lists what to play, in order:

- `+casa,mesa` introduces words. Use `_` for a space: `+al_lado_de`.
- `key.op` turns a sentence into an exercise: `tilesEs`, `typeEs`, `typeEn`, `gapPick`, `gapType`, `dict`, `hearTiles`, `hearMc`, `sayEs`, `read` and more in `sentenceOp`.
- `w:casa.op` does the same for a word: `mean`, `pic`, `picWord`, `label`, `def`, `card` and more in `wordOp`.
- A bare name plays a hand-made item from `items`.

Hand-made items: `te` teach, `ch` choose, `mt` match, `gp` gaps, `ty` type, `ti` tiles, `sp` speak, `wr` write, `tp` tap, `dl` conversation. The first number is the exercise number in [COVERAGE.md](COVERAGE.md).

## What the checks enforce

Unique ids, topics taught in order, one right answer, no answer shown in the question, tiles that can build the answer, wrong options that are not accepted, no word required before it is met, at least five activities per unit, variety inside an activity, and a checkpoint with real production.

## Conventions

Latin American Spanish first, with Spain noted where it differs. Vosotros is shown but not tested. Copy nothing from the books or videos.

## Videos

- A video is a step inside a lesson: `vid('learn', 'Short label', id, title, channel, seconds, level, lang, why, before, after)`. The first value is the lesson. Taught in English, it comes right after the opening cards. Taught in Spanish, it closes the lesson. The learner can skip it, and it never counts as proof of skill.
- Read its captions first. The subject and level must match the unit. A fitting title is not enough. Keep it under 15 minutes.
- Questions in `before` and `after` must be answerable from what is said in the video.
- It must play inside the app. The app never links to YouTube. `node scripts/research/check_videos.mjs` finds videos that were removed or blocked.
- Use each video once. Then run `python scripts/research/build_catalog.py`.
