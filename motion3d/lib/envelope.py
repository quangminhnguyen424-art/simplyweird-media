"""Loudness picture of every sound in a folder, to choose cut points. Usage: python3 lib/envelope.py sfx/SLUG   (1 character = 0.1 s)"""
import subprocess, glob, sys, numpy as np
for f in sorted(glob.glob(sys.argv[1] + "/*.mp3")):
    x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", "8000", "-f", "f32le", "-"], capture_output=True).stdout, np.float32); n = 800
    e = [np.sqrt(np.mean(x[i:i + n] ** 2)) for i in range(0, max(1, len(x) - n), n)]; m = max(e); print(f.split("/")[-1][:-4].ljust(10), f"{len(x) / 8000:5.1f}", "".join(" .:-=+*#%@"[int(9 * v / m)] for v in e[:100]))
