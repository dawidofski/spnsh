"""Builds docs/sources/catalog.json and docs/SOURCES.md from the local research folder (.work).
Only facts go in: ids, titles, lengths, page numbers, status and our own short notes. No book or caption text is copied.
Usage: python scripts/research/build_catalog.py"""
import glob, json, re
from datetime import date
from pathlib import Path

W = Path(".work"); load = lambda p: json.loads(Path(p).read_text(encoding="utf-8"))
NOTES = {  # written after reading the extracted captions
    "p3P_y3lDL_g": ("One short dialogue, played twice, about who lives in a family and what they do. The question comes first. Some lines use polite and pronoun forms beyond early A1.", ["family", "listening for one answer"]),
    "6OZbL91GXGI": ("Sets the rules of the method: no memorising, no notes, pause and answer before the learner on the recording. 20 minutes a day beats one long session.", ["course design"]),
    "qP8YV5Dh250": ("English and Spanish share Latin words. Words in -al carry over (normal, legal, ideal). 'Es' covers is, he is, she is, it is; 'no es' negates. Warns against an English z sound in 'es'.", ["cognates", "is"]),
    "WBGAC6wTcRc": ("Words in -ant and -ent take -e (importante, diferente); -ble changes only its sound (posible). Asks the learner where the stress falls.", ["cognates", "is", "stress"]),
    "z-PlstP09ek": ("Quiero and te quiero; no before the verb. Words in -ion keep their form with the stress on the last syllable, and -tion becomes -ción. Suggests an s sound for c and z unless the learner is aiming for Spain.", ["cognates", "want", "letters"]),
    "BoIOy-k82cM": ("Derives verbs from related English words, uses 'quiero' + -r verb, and links ahora to a + hora. Attaches 'lo' to the infinitive.", ["want", "time"]),
    "mLpAUqMfFCw": ("Uses of ser with many short examples: origin, profession, description. The teacher leaves out vosotros and says so.", ["ser", "origin"]),
    "jDPGnj1DAg4": ("A coffee order that goes wrong several times: con leche or sin leche, cold, too hot. Meaning is carried by gestures and repetition. The second half is mostly promotion.", ["order", "withwithout"]),
    "dQMAogyCytE": ("Ser for where an event takes place, estar for where a thing or person is. Uses party, class and dinner as contrasts.", ["serestar", "party"]),
    "DEaoua7jTA4": ("A 93-second lunch order, played twice around one question. Coffee, sugar, milk, dessert.", ["order"]),
}
CH = {
    "butterfly.videos.json": ("Butterfly Spanish", ["https://www.youtube.com/channel/UC9yudInUYzMh9H4gJs4DrHg"], "Grammar and vocabulary explained in English. Used for optional extra explanations."),
    "dreaming_handle.videos.json": ("Dreaming Spanish", ["https://www.youtube.com/DreamingSpanish", "https://www.youtube.com/@DreamingSpanish"], "Listening made understandable by pictures and gestures, sorted by level. Shaped the graded input. Embedding is switched off for most of its videos, so none are in the app."),
    "language_transfer.videos.json": ("Language Transfer", ["https://www.youtube.com/@LanguageTransfer/videos"], "The Complete Spanish course. Shaped the 'work it out' activities: notice, derive, then speak."),
    "spanishpod101.videos.json": ("SpanishPod101", ["https://www.youtube.com/user/spanishpod101"], "Short situations with one listening question. Shaped the short listening items."),
    "juan.videos.json": ("Español con Juan", ["https://www.youtube.com/@espanolconjuan"], "Grammar told as stories, entirely in Spanish. Used for optional input."),
}
used: dict[str, list[str]] = {}
for f in glob.glob("src/content/units/*.ts"):
    for block in re.split(r"(?=\n\s+id: ')", Path(f).read_text(encoding="utf-8")):
        u = re.search(r"\n\s+id: '(\w+)'", block)
        if u:
            for v in set(re.findall(r"vid\('\w+', '(?:[^'\\]|\\.)*', '([\w-]{11})'", block)): used.setdefault(v, []).append(u[1])
status = load(W / "captions/status.json"); videos: dict[str, dict] = {}; playlists = []
def add(e, channel, playlist=None):
    v = videos.setdefault(e["id"], {"id": e["id"], "title": e.get("title"), "channel": channel, "url": f"https://www.youtube.com/watch?v={e['id']}", "seconds": int(e["duration"]) if e.get("duration") else None, "playlists": []})
    if playlist and playlist not in v["playlists"]: v["playlists"].append(playlist)
channels = []
for f, (name, urls, role) in CH.items():
    d = load(W / "youtube" / f); [add(e, name) for e in d["entries"] if e.get("id")]
    channels.append({"name": name, "suppliedUrls": urls, "channelId": d.get("channel_id"), "videosListed": len(d["entries"]), "listComplete": len(d["entries"]) < 300, "role": role})
by_name = {"Learn Spanish with SpanishPod101.com": "SpanishPod101", "by Dreaming Spanish": "Dreaming Spanish"}
for f in sorted(glob.glob(str(W / "playlists/*.json"))):
    d = load(f); name = by_name.get(d.get("channel"), d.get("channel"))
    playlists.append({"title": d["title"], "channel": name, "url": d["webpage_url"], "videos": len(d["entries"])}); [add(e, name, d["title"]) for e in d["entries"] if e.get("id")]
published = {u["id"] for u in load("docs/coverage.json")["units"]}; used = {v: us for v, l in used.items() if (us := [u for u in l if u in published])}
extra = {k: v for f in sorted(glob.glob(str(W / "vid/caps*.json"))) for k, v in load(f).items()}  # videos searched for one unit at a time; captions read before choosing
for i, e in extra.items():
    if i not in videos and e.get("title") and i in used: add({"id": i, "title": e["title"], "duration": e["sec"]}, by_name.get(e["channel"], (e["channel"] or "").strip()))
    if e.get("text"): status[i] = {"status": "ok"}
for i, v in videos.items():
    s = status.get(i, {}); ok = s.get("status") == "ok"
    v["captions"] = "extracted (auto-generated)" if ok else "pending: YouTube limited the requests" if s else "not requested"
    if i in NOTES and ok: v["notes"], v["concepts"] = NOTES[i]; v["review"] = "sampled by the author, not checked by a teacher"
    if i in used: v["units"] = sorted(used[i])
plan = [dict(zip(("id", "title", "goal", "topics", "pages"), map(str.strip, l.split("|")))) for l in re.findall(r"^\w\d+ \|.*$", Path("src/content/manifest.ts").read_text(encoding="utf-8"), re.M)]
books = []
for key, letter, title, author in (("bregstein", "B", "Complete Spanish Step-by-Step", "Barbara Bregstein"), ("nissenberg", "N", "Practice Makes Perfect: Complete Spanish Grammar, Premium", "Gilda Nissenberg")):
    toc = load(W / f"pdf/{key}.toc.json"); toc = toc if isinstance(toc, list) else toc["toc"]; pages = load(W / f"pdf/{key}.pages.json")
    rows = [t if isinstance(t, list) else [t["level"], t["title"], t.get("page") or t.get("pdfPage") or t.get("pdf_page")] for t in toc]
    books.append({"author": author, "title": title, "pdfPages": len(pages), "retrieval": "text extracted locally with PyMuPDF", "chapters": [{"title": t[1], "pdfPage": t[2]} for t in rows if t[0] <= 2],
        "plannedFor": [{"unit": p["id"], "pages": m[1].strip()} for p in plan if p["id"][:2] not in ("c1", "c2") and (m := re.search(rf"\b{letter} ([\d–, ]+)", p["pages"]))]})
ok = [v for v in videos.values() if v["captions"].startswith("extracted")]; pend = [v for v in videos.values() if v["captions"].startswith("pending")]
json.dump({"generated": date.today().isoformat(), "note": "Reference facts and our own notes only. No source text is reproduced.", "books": books, "channels": channels, "playlists": playlists, "videos": sorted(videos.values(), key=lambda v: (v["channel"] or "", v["id"]))}, open("docs/sources/catalog.json", "w", encoding="utf-8", newline="\n"), ensure_ascii=False, indent=1)
mins = lambda s: f"{s // 60}:{s % 60:02d}" if s else "unknown"
md = f"""# Sources

Generated by `scripts/research/build_catalog.py` on {date.today().isoformat()}. Full data: [catalog.json](sources/catalog.json).

All lessons are original. The sources decided what to teach and in which order. No book text, exercises, answer keys, transcripts or audio are in this repository or the app.

## Where this stands

- Both books were read as text and their chapters are mapped to units.
- All six supplied YouTube addresses open. Two of them are the same channel (Dreaming Spanish), so there are five channels.
- {len(videos)} different videos are listed by title and length.
- Captions were extracted for **{len(ok)}** videos. **{len(pend)}** more were requested and refused because YouTube limited the requests. The limit was not bypassed.
- Every video in the app was chosen after reading its captions, and may be played inside other sites. Videos whose owner blocks that are left out. This rules out most of Dreaming Spanish.
- Where the five supplied channels had no short video on the exact subject, another channel was used. The table at the end names every one.

## Books

| Book | PDF pages | Units that use it in the plan |
|---|---|---|
""" + "\n".join(f"| {b['author']}, *{b['title']}* | {b['pdfPages']} | {len(b['plannedFor'])} |" for b in books) + "\n\nPage numbers in the plan and in each unit are PDF pages, not printed page numbers.\n\nFour DELE preparation books were read completely and used for topics, exam format and strategy. Nothing is copied from them.\n\n| Book | Level | PDF pages | Exam version it describes |\n|---|---|---|---|\n| Mónica García-Viñó and Pilar Alzugaray, *Preparación al Diploma de Español, Nivel Inicial B1*, 2010 | B1 | 184 | The old exam with five papers |\n| Helder Vega Vásquez, *DELE B2 Preparación* | B2 | 179 | The current exam |\n| R. M. Pérez and L. Quintana, *Preparación al Diploma de Español, Nivel C1*, 2012 | C1 | 148 | Before the change of 2024 |\n| Helder Vega Vásquez, *Preparación para DELE C2*, first edition 2022 | C2 | 191 | Before the change of 2024 |\n\nC1 and C2 are planned from the C1–C2 inventories of the Instituto Cervantes, *Plan curricular* (<https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/>): grammar (G), functions (F), pragmatics (T), genres (GD), specific notions (N) and objectives (O).\n\n## Channels\n\n| Channel | Videos listed | Captions | What it was used for |\n|---|---|---|---|\n" + "\n".join(f"| {c['name']} | {sum(v['channel'] == c['name'] for v in videos.values())}{'' if c['listComplete'] else ' (newest 300 plus playlists)'} | {sum(v['channel'] == c['name'] for v in ok)} | {c['role']} |" for c in channels) + "\n\n## Official Language Transfer pages\n\nRead on 2026-12-22: [Complete Spanish](https://www.languagetransfer.org/complete-spanish) and the [FAQ](https://www.languagetransfer.org/faq). The course is offered in its own app, on SoundCloud, on YouTube and as a download. The FAQ says to build sentences without reading a transcript, which the \"work it out\" activities follow. Neither page states a licence or reuse terms, so this app only plays the official videos in the YouTube player and copies nothing from them.\n\n## Videos whose captions were extracted\n\nCaptions are automatic and contain errors. Notes are our own.\n\n" + "\n".join(f"- [{v['title']}]({v['url']}) ({mins(v['seconds'])}). {v.get('notes', '')}" for v in ok) + "\n\n## Waiting for captions\n\nRun `python scripts/research/fetch_captions.py` later to retry these, then rebuild this file.\n\n" + "\n".join(f"- `{v['id']}` {v['title']} ({v['channel']})" for v in pend) + "\n\n## Videos offered in the app\n\n| Video | Channel | Length | Unit |\n|---|---|---|---|\n" + "\n".join(f"| [{(v['title'] or '').replace('|', '/')}]({v['url']}) | {v['channel']} | {mins(v['seconds'])} | {', '.join(v['units'])} |" for v in sorted(videos.values(), key=lambda v: v.get('units', ['z'])[0]) if v.get("units")) + "\n"
Path("docs/SOURCES.md").write_text(md, encoding="utf-8", newline="\n")
print(len(videos), "videos;", len(ok), "captions;", len(pend), "pending;", "missing from catalog:", [i for i in used if i not in videos])
