"""Turn one ElevenLabs take + word times into a tight voice track and new word times.
  python3 prep_audio.py TAKE.mp3 WORDS.json OUT.wav OUT.json [max_gap] [scene_gap]
Long silences are shortened (never cut inside a word); [style] tags are dropped from the words.
A blank line in the script = new scene; scene starts come from "scenes" in lines.json next to OUT.json."""
import json, subprocess, sys
import numpy as np, soundfile as sf
SR = 44100

def load(path):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()

def quiet_runs(a, thr_db=-38, min_s=0.2):
    h = SR // 100; n = len(a) // h
    r = np.sqrt((a[:n * h].reshape(n, h) ** 2).mean(1)); q = r < 10 ** (thr_db / 20) * max(0.3, np.abs(a).max())
    out = []; i = 0
    while i < n:
        if q[i]:
            j = i
            while j < n and q[j]: j += 1
            if (j - i) / 100 >= min_s: out.append((i / 100, j / 100))
            i = j
        else: i += 1
    return out

def tighten(a, words, scene_starts, gap=0.26, scene_gap=0.42):
    """words: [[text, start, end]]; scene_starts: set of word indexes that open a scene."""
    keep = []; pos = 0.0; total = len(a) / SR
    for s, e in quiet_runs(a):
        scene = any(s - 0.15 < words[i][1] < e + 0.25 for i in scene_starts if i)
        g = 0.05 if s < 0.02 else (scene_gap if scene else gap)
        if e - s > g:
            keep.append((pos, s + g / 2)); pos = e - g / 2
    keep.append((pos, total))
    out = []; m = []; t = 0
    for s, e in keep:
        c = a[int(s * SR):int(e * SR)].copy(); r = min(200, len(c) // 4)
        if r: c[:r] *= np.linspace(0, 1, r); c[-r:] *= np.linspace(1, 0, r)
        out.append(c); m.append((s, e, t)); t += len(c) / SR
    def f(x):
        for s, e, t0 in m:
            if x <= e: return round(t0 + max(0, x - s), 3)
        return round(t, 3)
    return np.concatenate(out), [[w, f(s), f(e)] for w, s, e in words]

def clean(words):
    out = []; tag = False
    for w in words:
        x = w["text"]
        if x.startswith("["): tag = True
        if not tag: out.append([x, w["start"], w["end"]])
        if x.endswith("]"): tag = False
    return out
