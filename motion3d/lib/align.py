"""Word timings without any online service (PocketSphinx forced alignment, model comes with the pip package).
Usage: python3 lib/align.py SLUG voice.mp3   -> writes episodes/SLUG/words.json
Each script line is found between pauses, then its words are aligned inside it. pip install pocketsphinx"""
import json, re, subprocess, sys
from pocketsphinx import Decoder
EXTRA = {  # words missing from the dictionary
 "admixture": "AE D M IH K S CH ER", "archimedes": "AA R K AH M IY D IY Z", "jackhammer": "JH AE K HH AE M ER", "gps": "JH IY P IY EH S", "rudder": "R AH D ER",
  "lidar": "L AY D AA R", "springy": "S P R IH NG IY", "bedsheet": "B EH D SH IY T",  "drifting": "D R IH F T IH NG", "satellites": "S AE T AH L AY T S", "spinner": "S P IH N ER", "props": "P R AA P S",
 "pneumatic": "N UW M AE T IH K", "regenerative": "R IY JH EH N ER AH T IH V", "cordless": "K AO R D L AH S", "handlebars": "HH AE N D AH L B AA R Z", "scooter": "S K UW T ER", "scooters": "S K UW T ER Z", "pothole": "P AA T HH OW L", "lithium": "L IH TH IY AH M", "mid": "M IH D",
 "debouncing": "D IY B AW N S IH NG", "thousandths": "TH AW Z AH N TH S", "lopsided": "L AA P S AY D IH D", "tiptoe": "T IH P T OW", "wipers": "W AY P ER Z", "analog": "AE N AH L AO G", "wireless": "W AY ER L AH S", "pad": "P AE D", "d": "D IY",
 "smartwatch": "S M AA R T W AA CH", "accelerometer": "AE K S EH L ER AA M AH T ER", "photodiode": "F OW T OW D AY OW D", "gyroscope": "JH AY R AH S K OW P", "tattoos": "T AE T UW Z", "heartbeat": "HH AA R T B IY T",
}
def align(pcm, words):
    """pcm: 16 kHz mono s16 bytes. Returns [(start, end)] per word."""
    d = Decoder(lm=None, loglevel="FATAL", beam=1e-150, pbeam=1e-150, wbeam=1e-120); toks, owner = [], []
    for i, w in enumerate(words):
        for p in re.sub(r"[^a-z' ]", " ", w.lower()).split():
            p = p.strip("'")
            if d.lookup_word(p) is None:
                if p not in EXTRA: raise SystemExit(f"no pronunciation for '{p}': add it to EXTRA in lib/align.py")
                d.add_word(p, EXTRA[p], True)
            toks.append(p); owner.append(i)
    d.set_align_text(" ".join(toks)); d.start_utt(); d.process_raw(pcm, full_utt=True); d.end_utt()
    seg = [s for s in d.seg() if not s.word.startswith(("<", "[", "+"))]
    if len(seg) != len(toks): raise SystemExit(f"alignment lost words: {len(seg)} of {len(toks)}; last: {[s.word for s in seg[-6:]]}")
    out = [None] * len(words)
    for s, i in zip(seg, owner): a, b = s.start_frame / 100, (s.end_frame + 1) / 100; out[i] = (out[i][0] if out[i] else a, b)
    return out
if __name__ == "__main__":
    d = f"episodes/{sys.argv[1]}/"; lines = [s["say"].split() for s in json.load(open(d + "script.json"))]
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", sys.argv[2], "-ac", "1", "-ar", "16000", "-f", "s16le", "-"], capture_output=True, check=True).stdout
    flat = [(w, i) for i, l in enumerate(lines) for w in l]; t = align(pcm, [w for w, _ in flat])
    json.dump([{"w": w, "l": l, "s": round(a, 3), "e": round(b, 3)} for (w, l), (a, b) in zip(flat, t)], open(d + "words.json", "w"), indent=0)
    long = [(w, round(b - a, 2)) for (w, _), (a, b) in zip(flat, t) if b - a > 1.1]
    print(len(flat), "words, ends", t[-1][1], "of", round(len(pcm) / 32000, 2), "s; suspiciously long:", long)
