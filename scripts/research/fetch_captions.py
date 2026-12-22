"""Fetch ORIGINAL-language captions for selected videos into git-ignored .work/captions.
Resumable: videos already recorded as ok are skipped. Results go to .work/captions/status.json.
Input lines: <videoId> <language> <sourceKey>.  Usage: python fetch_captions.py <list.txt> [lanes=1] [pauseSeconds=20]"""
import glob, json, os, subprocess, sys, threading, time
from concurrent.futures import ThreadPoolExecutor

LANES = int(sys.argv[2]) if len(sys.argv) > 2 else 1
PAUSE = float(sys.argv[3]) if len(sys.argv) > 3 else 20
OUT = ".work/captions"
STATUS = f"{OUT}/status.json"
os.makedirs(OUT, exist_ok=True)
status = json.load(open(STATUS, encoding="utf-8")) if os.path.exists(STATUS) else {}
lock = threading.Lock()
stop = threading.Event()  # set on HTTP 429 so we back off instead of hammering

def fetch(line):
    vid, lang, src = line.split()
    if status.get(vid, {}).get("status") == "ok":
        return
    if stop.is_set():
        rec = {"status": "pending", "reason": "rate limited earlier in batch"}
    else:
        cmd = ["yt-dlp", "--js-runtimes", "node", "--skip-download", "--write-subs", "--write-auto-subs",
               "--sub-langs", f"{lang}-orig,{lang}", "--sub-format", "vtt", "--socket-timeout", "15",
               "--write-info-json", "-o", f"{OUT}/%(id)s.%(ext)s", f"https://www.youtube.com/watch?v={vid}"]
        try:
            r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=45)
            err = r.stderr
        except subprocess.TimeoutExpired:
            err = "timeout"
        files = sorted(os.path.basename(f) for f in glob.glob(f"{OUT}/{vid}.*.vtt"))
        if files:
            info = {}
            p = f"{OUT}/{vid}.info.json"
            if os.path.exists(p):
                info = json.load(open(p, encoding="utf-8"))
            manual = any(k.split("-")[0] == lang for k in (info.get("subtitles") or {}))
            rec = {"status": "ok", "files": files, "captionKind": "manual" if manual else "auto-generated",
                   "title": info.get("title"), "duration": info.get("duration"), "channelId": info.get("channel_id")}
        else:
            if "429" in err: stop.set()
            rec = {"status": "pending" if "429" in err or err == "timeout" else "no-captions", "reason": err.strip()[-200:]}
        time.sleep(PAUSE)
    with lock:
        status[vid] = {"source": src, "lang": lang, **rec}
        json.dump(status, open(STATUS, "w", encoding="utf-8"), ensure_ascii=False, indent=1)

lines = [l for l in open(sys.argv[1], encoding="utf-8").read().splitlines() if l.strip()]
with ThreadPoolExecutor(LANES) as ex:
    list(ex.map(fetch, lines))
c = {}
for v in status.values(): c[v["status"]] = c.get(v["status"], 0) + 1
print("captions:", c)
