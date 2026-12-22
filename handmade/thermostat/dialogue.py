"""Interleave Earl's and June's takes into one conversation track + timing.json (words carry the speaker)."""
import json, os, subprocess, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from prep_audio import *
src = sys.argv[1]  # folder with earl.mp3/june.mp3/earl_words.json/june_words.json
ORDER = "E J E J E J E J E J E J E J E J E J E".split()  # who speaks each line
GAP = {1: .1, 3: .16, 9: .3, 10: .12, 12: .1, 13: .12, 17: .45, 18: .5}
FPS = 24; tracks = {}
for k, n in (("E", "earl"), ("J", "june")):
    a = load(f"{src}/{n}.mp3"); a = a / np.sqrt((a[np.abs(a) > .02] ** 2).mean()) * .14; d = json.load(open(f"{src}/{n}_words.json")); d = d["words"] if isinstance(d, dict) else d
    lines, cur, tag, prev = [], None, False, 0  # a [style] tag opens a new line, except the two mid-line ones
    for w in d:
        x = w["text"]
        if x.startswith("["):
            tag = True
            if x not in ("[excited]",): cur = []; lines.append(cur)
        if not tag: cur.append([x, w["start"], w["end"]])
        if x.endswith("]"): tag = False
    tracks[k] = (a, lines, 0)
out, words, lines, t, idx = [], [], [], 0.12, {"E": 0, "J": 0}
buf = np.zeros(int(90 * SR), dtype=np.float32)
for i, who in enumerate(ORDER):
    a, L, _ = tracks[who]; ln = L[idx[who]]; nx = L[idx[who] + 1][0][1] if idx[who] + 1 < len(L) else len(a) / SR + 1; idx[who] += 1
    s, e = max(0, ln[0][1] - .06), min(ln[-1][2] + .16, nx - .03, len(a) / SR); c, nw = tighten(a[int(s * SR):int(e * SR)], [[w, x - s, y - s] for w, x, y in ln], set(), gap=.24)
    t += GAP.get(i, .2) if i else 0; f = min(400, len(c) // 4); c = c.copy(); c[:f] *= np.linspace(0, 1, f); c[-f:] *= np.linspace(1, 0, f); buf[int(t * SR):int(t * SR) + len(c)] += c
    lines.append([who, round(t, 3), round(t + len(c) / SR, 3), len(words)]); words += [[w, round(t + x, 3), round(t + y, 3), i] for w, x, y in nw]; t += len(c) / SR
    print(i, who, lines[-1][1:3], " ".join(w[0] for w in ln))
v = buf[:int(t * SR)]; sf.write(f"{src}/thermo.wav", v, SR); h = SR // FPS; r = np.array([np.sqrt((v[i:i + h] ** 2).mean()) for i in range(0, len(v), h)]); r = np.clip(r / np.percentile(r, 96), 0, 1)
json.dump({"dur": round(t, 3), "tail": .7, "fps": FPS, "step": 2, "libs": ["paper.js"], "lines": lines, "words": words, "env": [round(float(x), 2) for x in r]}, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "timing.json"), "w")); print("total", t)
