"""Voice + music + sound cues -> final mp4.
Usage: python3 lib/mix.py SLUG OUT.mp4 [voice.mp3] [musicName] [--audio-only]
Reads ../out/motion3d/SLUG/cues.json (node render.mjs SLUG cues) and silent.mp4. Recorded effects live in sfx/ (not in git: licensed library)."""
import json, sys, subprocess, os, re
import numpy as np
SR = 48000
args = [a for a in sys.argv[1:] if not a.startswith("--")]
slug, dst = args[0], args[1]
voice = args[2] if len(args) > 2 and args[2] != "-" else None
music = args[3] if len(args) > 3 else "musicA"
O = f"../out/motion3d/{slug}/"
if not os.path.isdir(O): O = f"out/motion3d/{slug}/"
C = json.load(open(O + "cues.json")); DUR = C["duration"]; N = int(DUR * SR)
rng = np.random.default_rng(7)

def load(p):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32).copy()
def T(d): return np.arange(int(d * SR)) / SR
def fade(a, i=.004, o=.03):
    a = a.copy(); ni, no = int(i * SR), min(len(a), int(o * SR)); a[:ni] *= np.linspace(0, 1, ni); a[-no:] *= np.linspace(1, 0, no); return a
def rate(a, r):   # play faster/higher (r>1) or slower/lower
    return np.interp(np.arange(0, len(a) - 1, r), np.arange(len(a)), a)
def band(a, lo, hi):
    F = np.fft.rfft(a); f = np.fft.rfftfreq(len(a), 1 / SR); F *= 1 / (1 + (lo / np.maximum(f, 1)) ** 4) * 1 / (1 + (f / hi) ** 4); return np.fft.irfft(F, len(a))
def sweep(f): return np.sin(2 * np.pi * np.cumsum(f) / SR)
def noise(d): return rng.standard_normal(int(d * SR))
def norm(a, p=.8): return a * (p / (np.abs(a).max() + 1e-9))

def cut(name, a=0, d=None, lead=None):
    x = load(f"sfx/{name}.mp3"); a = int(a * SR); x = x[a:a + int(d * SR)] if d else x[a:]
    return fade(norm(x))
def salad():   # a plastic basket whirring round and slowing
    t = T(1.9); sp = 13 * np.exp(-t * .55); ph = np.cumsum(sp) / SR
    tick = np.exp(-((ph * 3) % 1) * 9) * rng.standard_normal(len(t))
    whirr = band(rng.standard_normal(len(t)), 300, 1600) * (.6 + .4 * np.sin(2 * np.pi * ph))
    return band(tick, 900, 5200) * .8 + norm(whirr, .8)
def boing(): t = T(.75); return sweep(190 + 60 * np.sin(2 * np.pi * 11 * t) * np.exp(-3 * t) + 70 * t) * np.exp(-4.5 * t)
def wobble(): t = T(.8); return sweep(320 + 110 * np.sin(2 * np.pi * 7 * t)) * np.exp(-3 * t) * .8
def strain(): t = T(.9); return norm(sweep(140 + 260 * t ** 1.5) * .6 + np.sign(sweep(70 + 130 * t ** 1.5)) * .25) * np.minimum(1, t * 6) * np.minimum(1, (.9 - t) * 8)
def tick(): t = T(.05); return (np.sin(2 * np.pi * 2600 * t) + .5 * rng.standard_normal(len(t))) * np.exp(-t * 130)
def shutter():
    a = np.zeros(int(.16 * SR))
    for s, g in ((0, 1), (.075, .8)):
        n = band(noise(.05), 1200, 7000) * np.exp(-T(.05) * 110); i = int(s * SR); a[i:i + len(n)] += n * g
    return a
def blink(): t = T(.16); return sweep(700 + 900 * t / .16) * np.sin(np.pi * t / .16) * .7
def brake(): t = T(.5); return band(noise(.5), 500, 2600) * np.exp(-6 * t) * .5 / 1.5 + sweep(900 - 1000 * t) * np.exp(-7 * t) * .4
def thump(): t = T(.35); return sweep(110 * np.exp(-6 * t) + 45) * np.exp(-9 * t)
def slosh():
    t = T(1.4); return norm(band(noise(1.4), 180, 1100) * (.35 + .65 * np.sin(2 * np.pi * 1.7 * t) ** 2)) * np.minimum(1, t * 8) * np.minimum(1, (1.4 - t) * 4)
def gravel():
    a = np.zeros(int(1.2 * SR))
    for _ in range(150):
        i = int(rng.random() * 1.1 * SR); n = band(noise(.03), 500, 6000) * np.exp(-T(.03) * 160) * rng.random(); a[i:i + len(n)] += n[:len(a) - i]
    return a
def rumble(): t = T(1.6); return norm(band(noise(1.6), 35, 160) * (.7 + .3 * np.sin(2 * np.pi * 9 * t))) * np.minimum(1, t * 4) * np.minimum(1, (1.6 - t) * 3)
def horn(): t = T(.55); return sum(np.sign(np.sin(2 * np.pi * f * t)) for f in (311, 370)) * .4 * np.minimum(1, t * 40) * np.minimum(1, (.55 - t) * 25)
def hiss(): t = T(.7); return band(noise(.7), 1800, 9000) * np.exp(-4 * t)
def splash(): t = T(.9); return norm(band(noise(.9), 500, 5000) * np.exp(-4 * t) * (.6 + .4 * np.sin(2 * np.pi * 14 * t)))
def chisel():
    a = np.zeros(int(1.0 * SR))
    for k in range(13):
        n = band(noise(.05), 700, 4500) * np.exp(-T(.05) * 90); i = int(k * .075 * SR); a[i:i + len(n)] += n
    return a
def drop(): t = T(.4); return sweep(900 * np.exp(-5 * t) + 90) * np.exp(-3 * t)

# name -> (maker, seconds from file start to the hit)
LIB = {
 'snap': (lambda: cut('snap', 1.24, .5), .08), 'clunk': (lambda: cut('clunk'), .24), 'pop': (lambda: cut('pop'), .05),
 'motorup': (lambda: cut('motorup', 0, 2.2), 0), 'motordown': (lambda: cut('motorup', 0, 2.2)[::-1], 0),
 'whirl': (lambda: fade(norm(rate(cut('motorup', .3, 2.4), 1.8)), .05, .4), 0), 'ding': (lambda: cut('ding', 0, 1.6), .06),
 'salad': (salad, 0), 'splat': (lambda: cut('splat'), .08), 'whoosh': (lambda: cut('whoosh', .5, 1.4), .3), 'strain': (strain, 0),
 'thud': (lambda: cut('thud'), .36), 'boing': (boing, 0), 'beep': (lambda: cut('beep'), 0), 'wobble': (wobble, 0), 'tick': (tick, 0),
 'wind': (lambda: cut('wind', .3), .3), 'squeak': (lambda: cut('squeak', .3, 1.6), 0), 'buzz': (lambda: cut('buzz', 0, .6), .04),
 'shutter': (shutter, 0), 'click': (lambda: cut('click', 2.9, .3), .06), 'lowbat': (lambda: cut('lowbat'), .04), 'thump': (thump, 0),
 'crunch': (lambda: fade(cut('crunch', 3.2, 1.5), .01, .5), .1), 'blink': (blink, 0), 'sonar': (lambda: cut('sonar', 0, 2), 0), 'brake': (brake, 0),
 'rewind': (lambda: cut('rewind', .1, 1.1), .05), 'slosh': (slosh, 0), 'gravel': (gravel, 0), 'rumble': (rumble, 0), 'horn': (horn, 0),
 'hiss': (hiss, 0), 'splash': (splash, 0), 'chisel': (chisel, 0), 'drop': (drop, 0),
}
def pop(): t = T(.12); return sweep(420 + 900 * t / .12) * np.exp(-t * 32)
def plop(): t = T(.22); return sweep(620 * np.exp(-16 * t) + 170 + 500 * t) * np.exp(-t * 17)
def click(): return shutter()[:int(.07 * SR)]
def snap(): return band(noise(.12), 900, 8000) * np.exp(-T(.12) * 60)
def beep(): t = T(.18); return np.sin(2 * np.pi * 1250 * t) * np.minimum(1, t * 200) * np.minimum(1, (.18 - t) * 60)
def buzz(): t = T(.5); return band(np.sign(np.sin(2 * np.pi * 118 * t)) + .5 * np.sign(np.sin(2 * np.pi * 121 * t)), 80, 2400) * np.minimum(1, t * 80) * np.minimum(1, (.5 - t) * 12)
def lowbat(): a = np.concatenate([sweep(np.full(int(.16 * SR), f)) * np.minimum(1, T(.16) * 90) * np.minimum(1, (.16 - T(.16)) * 40) for f in (880, 698, 523)]); return a
def slide(): t = T(.45); return sweep(260 + 900 * (t / .45) ** 1.4) * np.sin(np.pi * t / .45) ** .6 * .8
def spinout(): t = T(1.0); return norm(band(noise(1.0), 1200, 4200) * .5 + sweep(1500 - 500 * t + 60 * np.sin(2 * np.pi * 23 * t)) * .5) * np.minimum(1, t * 20) * (1 - t) ** .7
def gulp():
    a = np.zeros(int(.5 * SR)); t = T(.17); b = sweep(240 - 700 * t + 90 * np.sin(2 * np.pi * 14 * t)) * np.sin(np.pi * t / .17); u = T(.2); c = sweep(150 + 900 * u) * np.exp(-u * 14)
    a[:len(b)] += b; i = int(.2 * SR); a[i:i + len(c)] += c * .8; return a
def cricket():
    a = np.zeros(int(1.5 * SR))
    for k in range(3):
        for j in range(4): t = T(.028); n = np.sin(2 * np.pi * 4300 * t) * np.sin(np.pi * t / .028); i = int((k * .5 + j * .045) * SR); a[i:i + len(n)] += n * .6
    return a
def twang(): t = T(.8); return sum(np.sin(2 * np.pi * 150 * h * (1 + .06 * np.exp(-14 * t)) * t) * np.exp(-t * (4 + 2.5 * h)) / h for h in (1, 2, 3, 4, 5)) * .5
def thunder(): t = T(2.2); return norm(band(noise(2.2), 40, 420) * np.exp(-1.7 * t) * (.6 + .4 * np.sin(2 * np.pi * 5 * t + 2 * np.sin(9 * t))) + .5 * band(noise(2.2), 400, 5000) * np.exp(-14 * t))
def bendup(): t = T(.6); return norm(sweep(130 + 420 * (t / .6) ** 2) * .7 + .2 * band(noise(.6), 600, 2500) * (np.sin(2 * np.pi * 26 * t) > .5)) * np.minimum(1, t * 20) * np.exp(-2.2 * t)
def shiver(): t = T(1.0); return band(np.sign(np.sin(2 * np.pi * 24 * t)) * .3 + (np.sin(2 * np.pi * 24 * t) > .95) * noise(1.0), 900, 4200) * np.minimum(1, (1 - t) * 5)
def suck(): t = T(.8); return norm(band(noise(.8), 300, 2600) * (t / .8) ** 2 + .3 * sweep(300 + 700 * t) * (t / .8) ** 2) * np.minimum(1, (.8 - t) * 40)
def inflate():
    a = np.zeros(int(1.35 * SR))
    for k in range(3): t = T(.36); n = band(noise(.36), 900 + 250 * k, 6500) * np.sin(np.pi * t / .36) ** .7; i = int(k * .43 * SR); a[i:i + len(n)] += n
    return a
def popout(): t = T(.5); return norm(sweep(180 * np.exp(-9 * t) + 70) * np.exp(-6 * t) + .6 * band(noise(.5), 700, 6000) * np.exp(-22 * t))
def ring():   # an old phone bell
    t = T(1.0); return norm(sum(np.sin(2 * np.pi * f * t) for f in (1180, 1480, 2360)) * (.55 + .45 * np.sign(np.sin(2 * np.pi * 22 * t)))) * np.minimum(1, t * 60) * np.minimum(1, (1.0 - t) * 8)
def drip():   # three water drops
    a = np.zeros(int(1.0 * SR))
    for k, f in enumerate((620, 760, 560)): t = T(.16); n = sweep(f + 5200 * t) * np.exp(-t * 24); i = int(k * .3 * SR); a[i:i + len(n)] += n
    return a
def trickle():
    a = np.zeros(int(1.2 * SR))
    for k in range(16): t = T(.07); n = sweep(700 + 900 * rng.random() + 5000 * t) * np.sin(np.pi * t / .07) * (.4 + .6 * rng.random()); i = int(rng.random() * 1.1 * SR); a[i:i + len(n)] += n[:len(a) - i]
    return a
def pour(): t = T(2.2); return norm(band(noise(2.2), 350, 1500) * .5 + sum(np.sin(2 * np.pi * (380 + 260 * t + 40 * np.sin(2 * np.pi * f * t)) * t) for f in (7, 11)) * .1) * np.minimum(1, t * 6) * np.minimum(1, (2.2 - t) * 4)
def rattle():
    a = np.zeros(int(.9 * SR))
    for k in range(18): t = T(.05); n = (band(noise(.05), 400, 3500) + .6 * np.sin(2 * np.pi * (310 + 60 * (k % 3)) * t)) * np.exp(-t * 70); i = int(k * .048 * SR); a[i:i + len(n)] += n * (.5 + .5 * rng.random())
    return a
def tear(): t = T(.6); return norm(band(noise(.6), 700, 7000) * (.35 + .65 * (np.sin(2 * np.pi * (60 + 50 * t) * t) > 0))) * np.minimum(1, t * 30) * np.minimum(1, (.6 - t) * 9)
def crack(): t = T(.5); return norm(band(noise(.5), 1500, 9000) * np.exp(-26 * t) + .5 * sum(np.sin(2 * np.pi * f * t) * np.exp(-t * 16) for f in (2100, 3300, 4700)))
def creak(): t = T(.9); return norm(band(np.sign(np.sin(2 * np.pi * np.cumsum(38 + 30 * np.sin(2 * np.pi * 1.1 * t)) / SR)), 260, 1900)) * np.sin(np.pi * t / .9)
_new = ('ring', 'drip', 'cricket', 'twang', 'thunder', 'bendup', 'shiver', 'suck', 'inflate', 'popout', 'trickle', 'pour', 'rattle', 'tear', 'crack', 'creak')
for _n in _new: LIB[_n] = (globals()[_n], 0)
for _n, _f in (('pop', pop), ('plop', plop), ('click', click), ('snap', snap), ('beep', beep), ('buzz', buzz), ('lowbat', lowbat), ('slide', slide), ('spinout', spinout), ('gulp', gulp)):
    if _n not in LIB or not os.path.exists(f"sfx/{_n}.mp3"): LIB[_n] = (_f, 0)

# per-episode sounds: episodes/SLUG/sfx.json maps cue names to files in sfx/SLUG/ (downloaded fresh for every video)
SD = f"sfx/{slug}/"; EP = f"episodes/{slug}/sfx.json"
def spec(q):
    x = load(SD + q["from"] + ".mp3"); a = int(q.get("a", 0) * SR); x = x[a:a + int(q["d"] * SR)] if "d" in q else x[a:]
    if q.get("rev"): x = x[::-1]
    if "glide" in q: r = np.linspace(*q["glide"], len(x)); i = np.cumsum(r); x = np.interp(i[i < len(x) - 1], np.arange(len(x)), x) * r[:int((i < len(x) - 1).sum())] ** .5
    x = fade(norm(rate(x, q.get("rate", 1))), q.get("in", .003), q.get("out", .06))
    if "at" in q: return x, q["at"]
    e = np.sqrt(np.convolve(x ** 2, np.ones(480) / 480, "same")); return x, int(np.argmax(e > .45 * e.max())) / SR
if os.path.exists(EP):
    for _n, q in json.load(open(EP)).items():
        if isinstance(q, dict) and os.path.exists(SD + q["from"] + ".mp3"): _x, _o = spec(q); LIB[_n] = ((lambda x=_x: x), _o)
music = f"{slug}/{music}" if os.path.exists(SD + music + ".mp3") else music

def put(buf, x, t, g):
    i = int(t * SR); j = max(0, -i); i = max(0, i); x = x[j:][:max(0, len(buf) - i)]; buf[i:i + len(x)] += x * g
def rms_env(x, w=.05):
    n = int(w * SR); c = np.cumsum(np.pad(x ** 2, (n // 2 + 1, n - n // 2))); return np.sqrt(np.maximum(0, c[n:n + len(x)] - c[:len(x)]) / n + 1e-12)  # running sum: seconds instead of minutes

fxb, cache = np.zeros(N), {}
for c in C["cues"]:
    n = c["name"]
    if n not in LIB: sys.exit(f"no sound for cue {n}")
    if n not in cache:
        x = np.asarray(LIB[n][0](), float); x = norm(fade(x, .002, .02)); r = np.sqrt(np.mean(np.sort(x ** 2)[-int(.08 * SR):]))
        cache[n] = x * min(1.4, .30 / r)          # same loudness for the loudest 80 ms of every effect
    put(fxb, cache[n], c["t"] - LIB[n][1], c.get("gain", 1))

bed = np.zeros(N)
if os.path.exists(f"sfx/{music}.mp3"):
    m = load(f"sfx/{music}.mp3"); m = m / np.sqrt(np.mean(m ** 2)) * .1; L = len(m); xf = int(.03 * SR); m = fade(m, .03, .03); p = 0
    while p < N: put(bed, m, p / SR, 1); p += L - xf
    bed[-int(.12 * SR):] *= np.linspace(1, 0, int(.12 * SR))
hum = np.zeros(N)   # room tone of the object itself, from script-side ranges
for h in C.get("hum", []):
    x = LIB[h["name"]][0]() if h["name"] in LIB else load(f"sfx/{h['name']}.mp3") if os.path.exists(f"sfx/{h['name']}.mp3") else np.tile(rumble(), 8); x = x / np.sqrt(np.mean(x ** 2)) * .03
    n = int((h["b"] - h["a"]) * SR); x = np.tile(x, n // len(x) + 1)[:n]; put(hum, fade(x, .15, .2), h["a"], h.get("gain", 1))

if voice:
    v = load(voice)[:N]; v = np.pad(v, (0, N - len(v))); v = band(v, 75, 15000)
    act = rms_env(v, .4); v = v / np.sqrt(np.mean(v[act > .02] ** 2)) * .13
    e = rms_env(v, .25); duck = 1 - .62 * np.clip(e / .06, 0, 1)
    sd = 1 - .25 * np.clip(e / .06, 0, 1)
else: v = np.zeros(N); duck = sd = 1
mix = v + bed * .62 * duck + fxb * .42 * sd + hum * duck
print("voice/music under speech dB", round(20 * np.log10(.13 / (np.sqrt(np.mean((bed * .62 * duck) ** 2)) + 1e-9)), 1))
mix = np.tanh(mix * 1.25) / 1.25
wav = O + "mix.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", wav], input=mix.astype(np.float32).tobytes(), check=True)
def meas(p, af=""):
    e = subprocess.run(["ffmpeg", "-hide_banner", "-i", p, "-af", af + "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
    return json.loads(e[e.rindex("{"):e.rindex("}") + 1])
g = -14 - float(meas(wav)["input_i"])
af = f"volume={g:.2f}dB,alimiter=limit=0.80:level=false:attack=2:release=60,"
g2 = -14 - float(meas(wav, af)["input_i"])
af = f"volume={g + g2:.2f}dB,alimiter=limit=0.80:level=false:attack=2:release=60"
if "--audio-only" in sys.argv: cmd = ["-i", wav, "-af", af, "-ac", "2", dst]
else: cmd = ["-i", O + "silent.mp4", "-i", wav, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", af, "-c:a", "aac", "-b:a", "192k", "-ac", "2", "-ar", "48000", "-movflags", "+faststart", "-shortest", dst]
subprocess.run(["ffmpeg", "-v", "error", "-y", *cmd], check=True)
m = meas(dst); print("I", m["input_i"], "TP", m["input_tp"], "LRA", m["input_lra"])
