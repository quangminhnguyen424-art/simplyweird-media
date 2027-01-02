"""Estimated word timings from script.json, for building scenes before the voice exists.
Usage: python3 lib/fake_words.py SLUG   (writes words.json; replaced later by lib/words.py)"""
import json, sys, re
d = f"episodes/{sys.argv[1]}/"; t = 0.15; out = []
for li, s in enumerate(json.load(open(d + "script.json"))):
    for w in s["say"].split():
        n = len(re.sub(r"\W", "", w)); L = 0.11 + 0.043 * n
        out.append({"w": w, "l": li, "s": round(t, 3), "e": round(t + L, 3)}); t += L + (0.28 if w[-1] in ".?!" else 0.12 if w[-1] == "," else 0.02)
json.dump(out, open(d + "words.json", "w"), indent=0); print(len(out), "words", round(t, 1), "s")
