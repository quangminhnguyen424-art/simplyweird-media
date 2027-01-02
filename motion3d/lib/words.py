"""Real word timings. Usage: python3 lib/words.py SLUG transcript_words.json
transcript: list of {text|word|w, start|s, end|e}. Aligns them to script.json, so captions keep the script's spelling."""
import json, sys, re, difflib
d = f"episodes/{sys.argv[1]}/"
raw = json.load(open(sys.argv[2]))
raw = raw.get("words", raw) if isinstance(raw, dict) else raw
pick = lambda o, *k: next(o[x] for x in k if x in o)
heard = [(pick(o, "text", "word", "w").strip(), float(pick(o, "start", "s")), float(pick(o, "end", "e"))) for o in raw if o.get("type", "word") == "word"]
heard = [h for h in heard if re.search(r"\w", h[0]) and not h[0].startswith(("[", "("))]
pairs = [(w, i) for i, s in enumerate(json.load(open(d + "script.json"))) for w in s["say"].split()]
script = [w for w, _ in pairs]
norm = lambda w: re.sub(r"\W", "", w).lower()
sm = difflib.SequenceMatcher(None, [norm(w) for w in script], [norm(h[0]) for h in heard], autojunk=False)
out = [None] * len(script); diff = 0
for tag, a, b, c, e in sm.get_opcodes():
    if tag == "equal":
        for i in range(b - a): out[a + i] = heard[c + i][1:]
    else:
        diff += 1; print(tag, "script:", script[a:b], "heard:", [h[0] for h in heard[c:e]])
        if b > a:   # spread the script words over the heard span
            t0 = heard[c][1] if e > c else (heard[c - 1][2] if c else 0)
            t1 = heard[e - 1][2] if e > c else (heard[c][1] if c < len(heard) else t0 + .3)
            for i in range(b - a): out[a + i] = (t0 + (t1 - t0) * i / (b - a), t0 + (t1 - t0) * (i + 1) / (b - a))
json.dump([{"w": w, "l": l, "s": round(o[0], 3), "e": round(o[1], 3)} for (w, l), o in zip(pairs, out)], open(d + "words.json", "w"), indent=0)
print(len(script), "words,", diff, "differences, ends", round(out[-1][1], 2))
