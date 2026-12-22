"""Sound mix shared by the handmade samples: voice on top, music ducked, effects made from noise and sine waves (free).
  python3 mix.py VOICE.wav MUSIC.mp3 EVENTS.json SILENT.mp4 OUT.mp4
EVENTS.json = [[seconds, kind, length, gain], ...]"""
import json, subprocess, sys
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve
from prep_audio import load, SR
R = np.random.default_rng(5)
t_ = lambda d: np.arange(int(d * SR)) / SR
band = lambda x, lo, hi: sosfilt(butter(2, [lo, hi], "band", fs=SR, output="sos"), x)
def env(n, a=.005, r=.05):
    e = np.ones(n); i, j = min(n, int(a * SR)), min(n, int(r * SR)); e[:i] *= np.linspace(0, 1, i); e[n - j:] *= np.linspace(1, 0, j); return e
def sweep(f0, f1, d): t = t_(d); return np.sin(2 * np.pi * np.cumsum(f0 * (f1 / f0) ** (t / d)) / SR)
def fx(kind, d):
    t = t_(d); n = len(t); N = R.standard_normal(n)
    if kind == "marker":  # felt tip on a board: strokes of band noise with a faint squeak
        s = np.repeat(R.random(int(d * 9) + 2), SR // 9)[:n]; s = np.convolve(s, np.ones(900) / 900, "same"); return (band(N, 1800, 5200) * .8 + sweep(1500, 1900, d) * .05) * (.25 + s) * env(n, .01, .06)
    if kind == "wipe": return band(N, 350, 1800) * (.35 + np.abs(np.sin(np.pi * 4 * t / d))) * env(n, .03, .1)
    if kind == "rustle":  # paper being moved
        g = np.zeros(n); [g.__setitem__(slice(i, i + 500), R.random()) for i in R.integers(0, max(1, n - 500), int(d * 60))]; return band(N, 1500, 9000) * np.convolve(g, np.ones(200) / 200, "same") * env(n, .01, .08)
    if kind == "tap": return (np.sin(2 * np.pi * 190 * t) * np.exp(-t * 55) + band(N, 900, 4000) * np.exp(-t * 90) * .7)
    if kind == "bonk": return sweep(420, 170, d) * np.exp(-t * 13) + band(N, 600, 2500) * np.exp(-t * 60) * .5
    if kind == "bloop": return sweep(240, 720, d) * np.exp(-t * 9)
    if kind == "fall": return sweep(1500, 260, d) * env(n, .03, .1) * .6
    if kind == "pop": return band(N, 300, 6000) * np.exp(-t * 16) + sweep(190, 45, d) * np.exp(-t * 9) * 1.2
    if kind == "swell": return band(N, 250, 1500) * (t / d) ** 2 * env(n, .02, .03)
    if kind == "ding": return sum(np.sin(2 * np.pi * f * t) * a for f, a in ((1318, 1), (2637, .4), (3955, .15))) * np.exp(-t * 5)
    if kind == "sad": return np.concatenate([np.sin(2 * np.pi * np.cumsum(np.full(m, f)) / SR) * env(m, .02, .05) for f, m in ((311, n // 2), (233, n - n // 2))]) * .7
    if kind == "click": return band(N, 1500, 7000) * np.exp(-t * 170) + np.sin(2 * np.pi * 900 * t) * np.exp(-t * 120) * .4
    if kind == "rumble": return band(N, 45, 190) * env(n, .3, .4) * 2.5
    if kind == "whoosh": return band(N, 400, 3000) * np.sin(np.pi * t / d) ** 2
    raise ValueError(kind)
def main(voice, music, events, silent, out, lufs="-14"):
    dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", silent])); n = int(dur * SR)
    fit = lambda a: np.pad(a[:n], (0, max(0, n - len(a))))
    v = fit(load(voice)); v = v / np.sqrt((v[np.abs(v) > .01] ** 2).mean()) * .14
    m = fit(load(music)); m = m / np.sqrt((m ** 2).mean()) * .045; e = np.sqrt(np.convolve(v ** 2, np.ones(SR // 5) / (SR // 5), "same").clip(0)); talk = np.convolve((e > .02).astype(float), np.ones(SR // 4) / (SR // 4), "same"); m *= 1 - .5 * talk; m[-int(.5 * SR):] *= np.linspace(1, .1, int(.5 * SR))
    s = np.zeros(n)
    for at, kind, d, g in json.load(open(events)):
        c = fx(kind, d); c = c / max(1e-6, np.abs(c).max()) * g; i = max(0, int(at * SR)); c = c[:max(0, n - i)]; s[i:i + len(c)] += c
    s *= 1 - .35 * talk
    sf.write("/tmp/w/mix.wav", (v + m + s) * .9, SR)
    f = f"acompressor=threshold=-16dB:ratio=3:attack=5:release=120:makeup=2,loudnorm=I={lufs}:TP=-1.5:LRA=9,aresample=48000,alimiter=limit=0.8:level=disabled"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", silent, "-i", "/tmp/w/mix.wav", "-af", f, "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", out], check=True)
if __name__ == "__main__": main(*sys.argv[1:])
