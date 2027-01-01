"""Per-word times for ladder episodes (src/ladder.tsx).

  python3 motion/align.py SLUG            # after the voice wavs are in out/motion/SLUG/
                                          # SCENE.words.json next to a wav ([{"w","s","e"}], seconds in that wav) is used as is
  python3 motion/align.py SLUG --draft    # no voice yet: fake silent wavs of plausible length, for stills

Finds the pauses in each scene's wav, matches them to the sentence and comma breaks of `say`, spreads the words of each
part by length, writes timing.json, and turns every sfx cue {"on": "phrase", "off": s} in script.json into "at" seconds.
"""
import json, os, re, sys
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)


def pauses(a, sr, floor=0.012, least=0.09):
    h = int(sr * 0.01); n = len(a) // h
    e = np.sqrt((a[: n * h].reshape(n, h) ** 2).mean(1)); quiet = e < max(floor, e.max() * 0.04)
    out, i = [], 0
    while i < n:
        if quiet[i]:
            j = i
            while j < n and quiet[j]: j += 1
            if (j - i) * 0.01 >= least and i > 0 and j < n: out.append((i * 0.01, j * 0.01))
            i = j
        else: i += 1
    return out


def forced(say, a, sr):
    """Real forced alignment with pocketsphinx (pip install pocketsphinx); None when missing or a word is unknown."""
    try: from pocketsphinx import Decoder
    except ImportError: return None
    n = int(len(a) * 16000 / sr); b = np.interp(np.linspace(0, len(a) - 1, n), np.arange(len(a)), a)
    pcm = (b / max(1e-6, np.abs(b).max()) * 28000).astype(np.int16).tobytes()
    toks = [(k, t) for k, w in enumerate(say.split()) for t in re.sub(r"[^a-z' ]", "", w.lower().replace("-", " ")).split()]
    try:
        d = Decoder(samprate=16000, loglevel="FATAL")
        d.set_align_text(" ".join(t for _, t in toks)); d.start_utt(); d.process_raw(pcm, full_utt=True); d.end_utt()
        seg = [x for x in d.seg() if not re.match(r"^(<|\[|\()", x.word)]
    except Exception as e: print("  no forced alignment:", e); return None
    if len(seg) != len(toks): return None
    out = [{"w": w, "s": None, "e": None} for w in say.split()]
    for (k, _), x in zip(toks, seg):
        if out[k]["s"] is None: out[k]["s"] = round(x.start_frame / 100, 3)
        out[k]["e"] = round((x.end_frame + 1) / 100, 3)
    return out


def weight(w): return len(re.sub(r"[^A-Za-z0-9]", "", w)) + 1.6


def align(say, a, sr):
    words = say.split(); dur = len(a) / sr
    parts, cur = [], []
    for w in words:
        cur.append(w)
        if re.search(r"[.?!,]$", w): parts.append(cur); cur = []
    if cur: parts.append(cur)
    gaps = pauses(a, sr); W = [sum(map(weight, p)) for p in parts]; tot = sum(W)
    # choose for each break the best pause (monotonic), or none
    ends, prev, acc = [], 0.0, 0.0
    speech = dur - sum(g[1] - g[0] for g in gaps)
    def spoken(t): return t - sum(max(0, min(g[1], t) - g[0]) for g in gaps if g[0] < t)
    for k in range(len(parts) - 1):
        acc += W[k]; want = acc / tot * speech; best = None
        for g in gaps:
            if g[0] <= prev: continue
            d = abs(spoken(g[0]) - want) - 0.35 * min(0.6, g[1] - g[0])
            if d < 0.45 and (best is None or d < best[0]): best = (d, g)
        ends.append(best[1] if best else None)
        if best: prev = best[1][0]
    out, i, t0 = [], 0, 0.0
    while i < len(parts):   # merge parts without a pause between them
        j = i; ws = list(parts[i])
        while j < len(ends) and ends[j] is None: j += 1; ws += parts[j]
        t1 = ends[j][0] if j < len(ends) else dur
        s = sum(map(weight, ws)); c = 0.0
        for w in ws:
            out.append({"w": w, "s": round(t0 + c / s * (t1 - t0), 3), "e": round(t0 + (c + weight(w)) / s * (t1 - t0), 3)}); c += weight(w)
        t0 = ends[j][1] if j < len(ends) else dur; i = j + 1
    return out


def find(words, phrase):
    n = lambda s: re.sub(r"[^a-z0-9 ]", "", s.lower()).split()
    p, ws = n(phrase), ["".join(n(w["w"])) for w in words]
    for i in range(len(ws) - len(p) + 1):
        if ws[i:i + len(p)] == p: return words[i]["s"]
    raise SystemExit(f'cue "{phrase}" not found')


if __name__ == "__main__":
    slug = sys.argv[1]; draft = "--draft" in sys.argv
    ep = os.path.join(HERE, "src", "episodes", slug); w = os.path.join(ROOT, "out", "motion", slug); os.makedirs(w, exist_ok=True)
    script = json.load(open(ep + "/script.json")); out = []
    for s in script:
        f = f"{w}/{s['id']}.wav"
        if draft and not os.path.exists(f):
            a, sr = np.zeros(int(24000 * (0.25 + 0.33 * len(s["say"].split()))), np.float32), 24000
            words = align(s["say"], a + 1, sr)
        else:
            a, sr = sf.read(f, dtype="float32"); known = f"{w}/{s['id']}.words.json"
            if os.path.exists(known): words, how = json.load(open(known)), "given"
            else: words, how = forced(s["say"], a, sr), "forced"
            if words is None: words, how = align(s["say"], a, sr), "pauses"
            print(" ", s["id"], how)
        out.append({"id": s["id"], "say": s["say"], "dur": round(len(a) / sr, 3), "words": words})
        for x in s.get("sfx", []):
            x["at"] = round((find(words, x["on"]) if x.get("on") else 0) + x.get("off", 0), 2)
    json.dump(out, open(ep + "/timing.json", "w"), indent=1); json.dump(script, open(ep + "/script.json", "w"), indent=1, ensure_ascii=False)
    print(len(out), "scenes", round(sum(x["dur"] + 0.35 for x in out) + 28 / 30, 1), "s")
