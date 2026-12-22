"""Scene voice takes -> wavs, timing.json with word times.

  python3 motion/voice.py SLUG [tempo]

Reads out/motion/SLUG/voice/<scene id>.mp3 (one take per scene), trims the silence, writes out/motion/SLUG/<id>.wav and
timing.json with "words": [[start, end], ...] so captions, labels and sound cues land on the spoken word.
Needs: pip install pocketsphinx soundfile. Words the aligner does not know fall back to a spread by length.
"""
import json, os, re, subprocess, sys
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
TRIM = "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse"


def by_length(words, dur):
    w = [len(x) + 1.6 + (3 if re.search(r"[.?!]$", x) else 0) for x in words]; c = np.cumsum([0] + w) / sum(w) * dur
    return [[round(float(a), 3), round(float(b), 3)] for a, b in zip(c, c[1:])]


def aligned(say, a, sr):
    from pocketsphinx import Decoder
    b = np.interp(np.linspace(0, len(a) - 1, int(len(a) * 16000 / sr)), np.arange(len(a)), a)
    pcm = (b / max(1e-6, np.abs(b).max()) * 28000).astype(np.int16).tobytes()
    toks = [(k, t) for k, w in enumerate(say.split()) for t in re.sub(r"[^a-z' ]", "", w.lower().replace("-", " ")).split()]
    d = Decoder(samprate=16000, loglevel="FATAL")
    known = [(k, t) for k, t in toks if d.lookup_word(t)]
    d.set_align_text(" ".join(t for _, t in known)); d.start_utt(); d.process_raw(pcm, full_utt=True); d.end_utt()
    seg = [x for x in d.seg() if not re.match(r"^(<|\[|\()", x.word)]
    n = len(say.split()); s = [None] * n; e = [None] * n
    if len(seg) != len(known): raise ValueError("aligner lost words")
    for (k, _), x in zip(known, seg):
        if s[k] is None: s[k] = x.start_frame / 100
        e[k] = (x.end_frame + 1) / 100
    for k in range(n):  # unknown words sit between their neighbours
        if s[k] is None:
            s[k] = e[k - 1] if k else 0.0
            nxt = next((s[j] for j in range(k + 1, n) if s[j] is not None), len(a) / sr); e[k] = nxt
    return [[round(x, 3), round(y, 3)] for x, y in zip(s, e)], [t for _, t in toks if not d.lookup_word(t)]


if __name__ == "__main__":
    slug = sys.argv[1]; tempo = float(sys.argv[2]) if len(sys.argv) > 2 else 1.0
    ep, w = os.path.join(HERE, "src", "episodes", slug), os.path.join(ROOT, "out", "motion", slug); out = []
    for s in json.load(open(os.path.join(ep, "script.json"))):
        f = os.path.join(w, s["id"] + ".wav")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(w, "voice", s["id"] + ".mp3"), "-af", f"{TRIM},atempo={tempo},apad=pad_dur=0.05", "-ar", "24000", "-ac", "1", "-c:a", "pcm_s16le", f], check=True)
        a, sr = sf.read(f, dtype="float32"); dur = len(a) / sr
        try: words, odd = aligned(s["say"], a, sr)
        except Exception as x: words, odd = by_length(s["say"].split(), dur), [str(x)]
        out.append({"id": s["id"], "say": s["say"], "dur": round(dur, 3), "words": words})
        print(f"{s['id']:10} {dur:5.2f}s", "unknown: " + ", ".join(odd) if odd else "")
    json.dump(out, open(os.path.join(ep, "timing.json"), "w"), indent=1)
    print("total", round(sum(x["dur"] + 0.35 for x in out) + 0.93, 1), "s")
