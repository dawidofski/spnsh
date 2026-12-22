"""Collapse a VTT file (including rolling auto-captions) into '[mm:ss] text' lines.
Usage: python vtt_text.py <file.vtt> [bucketSeconds]"""
import re, sys

def lines(path, bucket=30):
    out, last, cur, start = [], "", [], 0.0
    t = 0.0
    for raw in open(path, encoding="utf-8"):
        s = raw.strip()
        m = re.match(r"(?:(\d+):)?(\d\d):(\d\d)\.\d+ -->", s)
        if m:
            t = int(m[1] or 0) * 3600 + int(m[2]) * 60 + int(m[3]); continue
        s = re.sub(r"<[^>]+>", "", s).replace("&nbsp;", " ").strip()
        if not s or s == last or s.startswith(("WEBVTT", "Kind:", "Language:")): continue
        last = s
        if cur and t - start >= bucket:
            out.append((start, " ".join(cur))); cur = []
        if not cur: start = t
        cur.append(s)
    if cur: out.append((start, " ".join(cur)))
    return [f"[{int(a)//60:02d}:{int(a)%60:02d}] {x}" for a, x in out]

if __name__ == "__main__":
    print("\n".join(lines(sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 30)))
