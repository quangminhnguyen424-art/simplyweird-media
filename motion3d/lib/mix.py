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

def beeps():   # three phone keys
    a = np.zeros(int(.5 * SR))
    for k, (lo, hi) in enumerate(((852, 1477), (697, 1209), (697, 1209))):
        t = T(.11); n = fade(np.sin(2 * np.pi * lo * t) + np.sin(2 * np.pi * hi * t), .005, .01); i = int(k * .16 * SR); a[i:i + len(n)] += n * .4
    return a
def doorshut():   # wooden door: low body, latch a moment later
    t = T(.5); a = sweep(120 * np.exp(-7 * t) + 55) * np.exp(-11 * t) + band(noise(.5), 80, 900) * np.exp(-16 * t) * .8
    n = band(noise(.04), 1500, 6000) * np.exp(-T(.04) * 130) * .5; i = int(.07 * SR); a[i:i + len(n)] += n; return a
def popS(): t = T(.12); return sweep(380 + 5200 * t) * np.exp(-t * 34)
def wrongS(): t = T(.42); return fade(norm(np.sign(sweep(np.where(t < .16, 196., 147.))) * .5 + sweep(np.where(t < .16, 196., 147.))) * np.where(t < .16, np.minimum(1, (.16 - t) * 60), np.minimum(1, (.42 - t) * 8)), .004, .03)
def dingS(): t = T(1.1); return sum(g * np.sin(2 * np.pi * f * t) * np.exp(-d * t) for f, g, d in ((1318, 1, 5), (1976, .6, 6), (2637, .35, 8), (3951, .15, 11)))
def whooshS():
    t = T(.7); e = np.exp(-((t - .3) / .13) ** 2); return norm(band(noise(.7), 250, 1400) * (1 - t / .7) + band(noise(.7), 900, 4200) * (t / .7)) * e
def sloshS(): return fade(rate(slosh(), 1.25)[:int(.8 * SR)], .02, .25)
def clunkS(): t = T(.4); return sweep(210 * np.exp(-9 * t) + 70) * np.exp(-14 * t) + band(noise(.4), 900, 4000) * np.exp(-45 * t) * .8
def creak():   # steering wheel under load: stick-slip rubber
    t = T(.75); f = 140 + 90 * np.sin(2 * np.pi * 1.1 * t) + 25 * np.sin(2 * np.pi * 9 * t); return norm(band(np.sign(sweep(f)), 300, 1800)) * np.sin(np.pi * t / .75) ** .6
def absbuzz():   # pump cycles, about 14 a second
    t = T(1.5); ph = (t * 14) % 1; return norm(band(noise(1.5), 60, 700) * np.exp(-ph * 5) + .7 * np.sin(2 * np.pi * 72 * t) * np.exp(-ph * 6)) * np.minimum(1, t * 12) * np.minimum(1, (1.5 - t) * 5)
def softpress(): t = T(.3); return (sweep(90 * np.exp(-5 * t) + 50) + band(noise(.3), 100, 500) * .3) * np.exp(-12 * t)
def rec(name, a=0, d=None, i=.004, o=.05): return lambda: fade(cut(name, a, d), i, o)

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
 'popS': (popS, 0), 'wrongS': (wrongS, 0), 'dingS': (dingS, 0), 'whooshS': (whooshS, .28), 'sloshS': (sloshS, 0), 'clunkS': (clunkS, 0), 'creak': (creak, 0), 'absbuzz': (absbuzz, 0), 'softpress': (softpress, 0),
 'iceskid': (rec('iceskid', 10.2, 2.4, .12, .9), .1), 'wheelspin': (rec('wheelspin', 14.6, 2.6, .05, .7), .1), 'snowhit': (rec('snowhit', .3, 1.2), .12), 'splatsoup': (rec('splatsoup', 0, .5), .05), 'slurp': (rec('slurp', .1), .5), 'rewind3': (rec('rewind3', .1, 1.0, o=.3), .05),
 'phonekeys': (beeps, 0), 'doorshut': (doorshut, 0),
 **{n: (rec(n), lead) for n, lead in {'fireball': .3, 'bigburst': .2, 'scrape': .15, 'lidclose': .01, 'sizzle': .2, 'comb': .05, 'ding2': 0, 'pop2': .05, 'wrong': 0, 'poof': .04, 'whoosh2': .5, 'knob': .18}.items()}, 'rewind2': (rec('rewind2', 0, 1.3, o=.3), 0), 'siren': (rec('siren', 0, 3.5, .3, 1.2), 0),
 'hiss': (hiss, 0), 'splash': (splash, 0), 'chisel': (chisel, 0), 'drop': (drop, 0),
}
def put(buf, x, t, g):
    i = int(t * SR); j = max(0, -i); i = max(0, i); x = x[j:][:max(0, len(buf) - i)]; buf[i:i + len(x)] += x * g
def rms_env(x, w=.05):
    n = int(w * SR); return np.sqrt(np.convolve(x ** 2, np.ones(n) / n, "same") + 1e-12)

# files named x_* are hits (loudest moment lands on the cue), up_* start on the cue, dn_* is the same file played backwards
def raw(n):
    if n.startswith("dn_"): x = load(f"sfx/up_{n[3:]}.mp3")[:int(2.4 * SR)][::-1]; return (lambda: fade(norm(x), .02, .4)), 0
    x = load(f"sfx/{n}.mp3")
    if n.startswith("up_"): x = x[:int(3 * SR)]; return (lambda: fade(norm(x), .05, .8)), 0
    e = np.convolve(np.abs(x), np.ones(int(.01 * SR)) / int(.01 * SR), "same"); k = int(np.argmax(e > .6 * e.max())); a = max(0, k - int(.25 * SR)); x = x[a:a + int(2.6 * SR)]
    return (lambda: fade(norm(x), .01, min(.6, len(x) / SR / 3))), (k - a) / SR
for c in C["cues"]:
    if c["name"] not in LIB and re.match("x_|up_|dn_", c["name"]): LIB[c["name"]] = raw(c["name"])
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
    x = load(f"sfx/{h['name']}.mp3") if os.path.exists(f"sfx/{h['name']}.mp3") else np.tile(rumble(), 8); x = x / np.sqrt(np.mean(x ** 2)) * .03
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
