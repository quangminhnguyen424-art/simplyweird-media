"""One voice clip per script line -> one voice file + real word times.
Usage: python3 lib/join_voice.py SLUG OUT_DIR status.json [status.json ...] [--gap 0.18] [--tempo 1.1]
status.json: ElevenLabs run status with media[] = {prompt, url, words[{text,start,end,type}]}.
Writes OUT_DIR/voice.wav and OUT_DIR/transcript.json, then run lib/words.py SLUG OUT_DIR/transcript.json."""
import argparse, json, os, re, subprocess
a = argparse.ArgumentParser()
a.add_argument("slug"); a.add_argument("out"); a.add_argument("status", nargs="+")
a.add_argument("--gap", type=float, default=0.18); a.add_argument("--tempo", type=float, default=1.1)
a = a.parse_args()
os.makedirs(a.out, exist_ok=True)
lines = [s["say"] for s in json.load(open(f"episodes/{a.slug}/script.json"))]
media = {m["prompt"].strip(): m for f in a.status for m in json.load(open(f))["media"]}
missing = [l for l in lines if l.strip() not in media]
if missing: raise SystemExit("No clip for:\n" + "\n".join(missing))
SR, t, words, parts = 24000, 0.0, [], []
for i, line in enumerate(lines):
    m = media[line.strip()]
    mp3 = f"{a.out}/{i:02d}.mp3"
    if not os.path.exists(mp3): subprocess.run(["curl", "-sfL", "-o", mp3, m["url"]], check=True)
    w = [x for x in m["words"] if x.get("type", "word") == "word" and re.search(r"\w", x["text"])]
    heard = " ".join(x["text"] for x in w)
    if heard.split() != line.split(): print(i, "HEARD:", heard)
    t0, t1 = max(0, float(w[0]["start"]) - 0.04), float(w[-1]["end"]) + 0.12
    gap = a.gap if i < len(lines) - 1 else 0.3
    raw = subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", mp3, "-af",
        f"atrim={t0}:{t1},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,atempo={a.tempo},apad=pad_dur={gap}",
        "-ar", str(SR), "-ac", "1", "-f", "s16le", "-"], check=True, stdout=subprocess.PIPE).stdout
    words += [{"text": x["text"], "start": t + (float(x["start"]) - t0) / a.tempo, "end": t + (float(x["end"]) - t0) / a.tempo} for x in w]
    parts.append(raw); t += len(raw) / 2 / SR
subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", "-", f"{a.out}/voice.wav"], input=b"".join(parts), check=True)
json.dump(words, open(f"{a.out}/transcript.json", "w"))
print(len(lines), "lines,", round(t, 2), "s")
