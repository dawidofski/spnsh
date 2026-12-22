"""Extract TOC and per-page text from a textbook into the git-ignored .work folder.
Usage: python -I extract_pdf.py <pdf> <out_prefix>"""
import json, site, sys
sys.path.append(site.getusersitepackages())
import fitz

pdf, out = sys.argv[1], sys.argv[2]
doc = fitz.open(pdf)
toc = [{"level": l, "title": t, "pdfPage": p} for l, t, p in doc.get_toc()]
pages = [{"pdfPage": i + 1, "label": pg.get_label(), "text": pg.get_text()} for i, pg in enumerate(doc)]
json.dump(toc, open(out + ".toc.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
json.dump(pages, open(out + ".pages.json", "w", encoding="utf-8"), ensure_ascii=False)
empty = [p["pdfPage"] for p in pages if len(p["text"].strip()) < 20]
print(f"{out}: pages={len(pages)} toc={len(toc)} chars={sum(len(p['text']) for p in pages)} nearEmpty={len(empty)} first={empty[:12]}")
