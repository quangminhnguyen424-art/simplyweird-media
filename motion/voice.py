"""One-take narration helper: whole script read once, then cut into scenes with real word times.

  python3 motion/voice.py estimate SLUG                 # provisional timing.json (no audio), to draw scenes before the voice exists
  python3 motion/voice.py split SLUG take.mp3 words.json  # words.json = [{"text","start","end"}, ...] from a transcription
  python3 motion/voice.py fallback SLUG                # Kokoro voice (free, offline) when ElevenLabs is down: sentence-exact, word times estimated
split writes out/motion/SLUG/<id>.wav (24 kHz mono) and timing.json with "words": [[start, end], ...] per scene.
"""
import difflib, json, os, subprocess, sys
import numpy as np
import soundfile as sf

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); SR = 24000
norm = lambda w: "".join(c for c in w.lower() if c.isalnum())


def paths(slug):
    w = os.path.join(ROOT, "out", "motion", slug); os.makedirs(w, exist_ok=True)
    return os.path.join(HERE, "src", "episodes", slug), w


def estimate(slug, cps=15.0):
    ep, _ = paths(slug); out = []; script = json.load(open(os.path.join(ep, "script.json")))
    for s in script:
        words = s["say"].split(); t = 0.0; times = []
        for w in words:
            d = (len(w) + 1) / cps; times.append([round(t, 3), round(t + d, 3)]); t += d + (0.18 if w[-1] in ".?!," else 0)
        out.append({"id": s["id"], "say": s["say"], "dur": round(t, 3), "words": times})
    if "tail" in script[-1]: out[-1]["tail"] = script[-1]["tail"]
    json.dump(out, open(os.path.join(ep, "timing.json"), "w"), indent=1)
    print("estimated", round(sum(s["dur"] + 0.35 for s in out) + 0.9, 1), "s")


def split(slug, take, words_file):
    ep, work = paths(slug); script = json.load(open(os.path.join(ep, "script.json")))
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", take, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    a = np.frombuffer(raw, dtype=np.float32)
    heard = json.load(open(words_file)); heard = heard["words"] if isinstance(heard, dict) else heard
    heard = [w for w in heard if norm(w["text"]) and not w["text"].startswith("[")]  # skip [playful] style tags
    want = [(si, w) for si, s in enumerate(script) for w in s["say"].split()]
    A, B = [norm(w) for _, w in want], [norm(w["text"]) for w in heard]
    times = [None] * len(want); bad = []
    for op, i0, i1, j0, j1 in difflib.SequenceMatcher(None, A, B, autojunk=False).get_opcodes():
        if op == "equal":
            for i, j in zip(range(i0, i1), range(j0, j1)): times[i] = [heard[j]["start"], heard[j]["end"]]
        else:
            bad.append((op, A[i0:i1], B[j0:j1]))
            if i1 > i0:  # spread over what was heard there (e.g. "2002" for "two thousand two")
                s = heard[j0]["start"] if j1 > j0 else heard[max(0, j0 - 1)]["end"]
                e = heard[j1 - 1]["end"] if j1 > j0 else heard[min(len(heard) - 1, j0)]["start"]
                L = sum(len(x) + 1 for x in A[i0:i1]); t = s
                for i in range(i0, i1):
                    d = (e - s) * (len(A[i]) + 1) / L; times[i] = [t, t + d]; t += d
    print("differences to check by ear/eye:", bad)
    out = []; k = 0; n = [len(s["say"].split()) for s in script]; starts = np.cumsum([0] + n)
    for si, s in enumerate(script):
        w = times[starts[si]:starts[si + 1]]
        prev = times[starts[si] - 1][1] if si else 0.0
        nxt = times[starts[si + 1]][0] if si + 1 < len(script) else len(a) / SR
        t0 = max(w[0][0] - 0.06, (prev + w[0][0]) / 2 if si else 0.0)
        t1 = min(w[-1][1] + 0.12, (w[-1][1] + nxt) / 2)
        c = a[int(t0 * SR):int(t1 * SR)].copy(); r = int(0.008 * SR); c[:r] *= np.linspace(0, 1, r); c[-r:] *= np.linspace(1, 0, r)
        sf.write(os.path.join(work, s["id"] + ".wav"), c, SR)
        out.append({"id": s["id"], "say": s["say"], "dur": round(len(c) / SR, 3), "words": [[round(max(0, x - t0), 3), round(y - t0, 3)] for x, y in w]})
    if "tail" in script[-1]: out[-1]["tail"] = script[-1]["tail"]
    json.dump(out, open(os.path.join(ep, "timing.json"), "w"), indent=1)
    print("split ok,", round(sum(s["dur"] + 0.35 for s in out) + 0.9, 1), "s total")


def fallback(slug, voice="am_michael", speed=1.08, gap=0.2):
    from kokoro_onnx import Kokoro
    d = os.environ.get("KOKORO_DIR", "/home/claude/tts"); k = Kokoro(os.path.join(d, "kokoro-v1.0.onnx"), os.path.join(d, "voices-v1.0.bin"))
    ep, work = paths(slug); out = []; script = json.load(open(os.path.join(ep, "script.json")))
    for s in script:
        parts, words, t = [], [], 0.0; cur = []
        for w in s["say"].split() + [None]:
            if w: cur.append(w)
            if cur and (w is None or w[-1] in ".?!"):
                a, sr = k.create(" ".join(cur), voice=voice, speed=speed, lang="en-us"); a = np.asarray(a, dtype=np.float32)
                on = np.where(np.abs(a) > 0.01)[0]; a = a[max(0, on[0] - int(0.02 * sr)):on[-1] + int(0.05 * sr)]
                L = sum(len(x) + 1 for x in cur); d_ = len(a) / sr; u = t
                for x in cur: words.append([round(u, 3), round(u + d_ * (len(x) + 1) / L, 3)]); u += d_ * (len(x) + 1) / L
                parts += [a, np.zeros(int(gap * sr), dtype=np.float32)]; t += d_ + gap; cur = []
        a = np.concatenate(parts[:-1]); sf.write(os.path.join(work, s["id"] + ".wav"), a, sr)
        out.append({"id": s["id"], "say": s["say"], "dur": round(len(a) / sr, 3), "words": words})
    if "tail" in script[-1]: out[-1]["tail"] = script[-1]["tail"]
    json.dump(out, open(os.path.join(ep, "timing.json"), "w"), indent=1)
    print("fallback voice ok,", round(sum(s["dur"] + 0.35 for s in out) + 0.9, 1), "s total")


if __name__ == "__main__":
    {"estimate": estimate, "split": split, "fallback": fallback}[sys.argv[1]](*sys.argv[2:])
