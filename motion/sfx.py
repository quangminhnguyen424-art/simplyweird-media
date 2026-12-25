"""Free code-made sound effects for number Shorts: python3 motion/sfx.py SLUG   -> out/motion/SLUG/sfx/*.wav (no credits, no downloads)."""
import os, sys
import numpy as np
import soundfile as sf

SR = 44100
rng = np.random.default_rng(7)
T = lambda d: np.arange(int(d * SR)) / SR
def noise(d, lo, hi):
    n = int(d * SR); F = np.fft.rfft(rng.standard_normal(n)); f = np.fft.rfftfreq(n, 1 / SR)
    F *= np.clip((f - lo * 0.7) / (lo * 0.3 + 1), 0, 1) * np.clip((hi * 1.4 - f) / (hi * 0.4), 0, 1); x = np.fft.irfft(F, n); return x / np.abs(x).max()
def sweep(d, a, b, p=1.0): t = T(d); return np.sin(2 * np.pi * np.cumsum(a + (b - a) * (t / d) ** p) / SR)
def env(x, atk=0.004, k=6.0): t = np.arange(len(x)) / SR; return x * np.minimum(1, t / atk) * np.exp(-k * t) * np.minimum(1, (len(x) - np.arange(len(x))) / 400)
def at(total, items):
    y = np.zeros(int(total * SR))
    for t, x in items: i = int(t * SR); x = x[:max(0, len(y) - i)]; y[i:i + len(x)] += x
    return y
def bell(f, d=0.9, k=5): t = T(d); return env(sum(a * np.sin(2 * np.pi * f * m * t) for m, a in ((1, 1), (2.76, .5), (5.4, .25))), 0.002, k)
hump = lambda x, c=0.5, w=0.22: x * np.exp(-((np.arange(len(x)) / len(x) - c) / w) ** 2)

FX = {
    "pop": lambda: env(sweep(0.13, 320, 900), 0.003, 22),
    "slam": lambda: env(sweep(0.5, 150, 42, 0.4), 0.002, 8) + 0.6 * env(noise(0.5, 80, 1800), 0.001, 22),
    "thud": lambda: env(sweep(0.55, 95, 36, 0.5), 0.003, 8) + 0.25 * env(noise(0.55, 60, 500), 0.002, 14),
    "whoosh": lambda: hump(noise(0.75, 350, 3200), 0.45),
    "zoom": lambda: hump(noise(1.3, 200, 5000), 0.7, 0.25) + 0.35 * hump(sweep(1.3, 90, 420, 2), 0.7),
    "ding": lambda: bell(1320),
    "register": lambda: at(1.1, [(0, env(noise(0.08, 1500, 6000), 0.001, 40)), (0.09, bell(2100, 1.0, 5)), (0.1, 0.6 * bell(2650, 0.9, 5))]),
    "coins": lambda: at(1.4, [(0.05 + 1.0 * i / 15 + 0.03 * rng.random(), (0.5 + 0.5 * rng.random()) * bell(2600 + 1500 * rng.random(), 0.35, 14)) for i in range(16)]),
    "bills": lambda: at(1.3, [(0.045 * i, (0.6 + 0.4 * rng.random()) * env(noise(0.06, 1400, 7000), 0.002, 45)) for i in range(27)]),
    "tick": lambda: at(0.9, [(0.09 * i, env(noise(0.03, 2500, 7000), 0.001, 90)) for i in range(10)]),
    "truck": lambda: hump(sum(np.sin(2 * np.pi * h * 52 * T(1.8)) / h for h in range(1, 7)) * (0.7 + 0.3 * np.sin(2 * np.pi * 13 * T(1.8))) + 0.5 * noise(1.8, 60, 700), 0.45, 0.35),
    "horn": lambda: at(0.75, [(0, env(sum(np.sin(2 * np.pi * f * h * T(0.7)) / h for f in (233, 294) for h in range(1, 6)), 0.03, 1.2))]),
    "splash": lambda: env(noise(1.0, 500, 6000), 0.02, 5) + 0.5 * env(sweep(1.0, 260, 70), 0.004, 10),
    "stretch": lambda: hump(sweep(1.1, 160, 620, 1.6) * (0.75 + 0.25 * np.sin(2 * np.pi * 24 * T(1.1))), 0.6, 0.3),
    "spring": lambda: env(np.sin(2 * np.pi * (300 * T(0.8) + 9 * np.sin(2 * np.pi * 11 * T(0.8)))), 0.004, 5),
    "sparkle": lambda: at(1.2, [(0.08 * i, 0.7 * bell(1500 * 1.122 ** (i * 2), 0.5, 9)) for i in range(7)]),
    "roar": lambda: hump(sum(np.sin(2 * np.pi * h * np.cumsum(95 - 30 * T(1.2)) / SR) / h ** 0.7 for h in range(1, 12)) * (0.6 + 0.4 * noise(1.2, 10, 60)) + 0.5 * noise(1.2, 150, 1400), 0.4, 0.28),
    "snore": lambda: hump(noise(1.2, 80, 650) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 27 * T(1.2)))), 0.5, 0.25),
    "hum": lambda: hump(sum(np.sin(2 * np.pi * f * T(2.0)) for f in (110, 165, 220, 331)), 0.5, 0.3),
    "eject": lambda: at(0.6, [(0, env(sweep(0.18, 180, 1100), 0.003, 12)), (0.02, 0.5 * hump(noise(0.5, 600, 4000), 0.3))]),
    "boing": lambda: env(sweep(0.5, 180, 520, 0.6) * (1 + 0.3 * np.sin(2 * np.pi * 30 * T(0.5))), 0.004, 7),
}

if __name__ == "__main__":
    d = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "out", "motion", sys.argv[1], "sfx"); os.makedirs(d, exist_ok=True)
    for n, fn in FX.items():
        x = fn(); sf.write(os.path.join(d, n + ".wav"), (0.85 * x / np.abs(x).max()).astype(np.float32), SR)
    print("effects:", " ".join(FX))
