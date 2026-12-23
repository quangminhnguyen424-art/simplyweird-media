"""Word timings without any online service (PocketSphinx forced alignment, model comes with the pip package).
Usage: python3 lib/align.py SLUG voice.mp3   -> writes episodes/SLUG/words.json
Each script line is found between pauses, then its words are aligned inside it. pip install pocketsphinx"""
import json, re, subprocess, sys
from pocketsphinx import Decoder
EXTRA = {  # words missing from the dictionary
 "sectional": "S EH K SH AH N AH L", "torsion": "T AO R SH AH N", "unwinds": "AH N W AY N D Z", "trolley": "T R AA L IY", "unhooks": "AH N HH UH K S", "reels": "R IY L Z", "superheats": "S UW P ER HH IY T S", "thermostat": "TH ER M AH S T AE T", "monoxide": "M AH N AA K S AY D", "anode": "AE N OW D", "psi": "P IY EH S AY", "drainpipe": "D R EY N P AY P", "flapper": "F L AE P ER", "soybean": "S OY B IY N", "testers": "T EH S T ER Z", "siphon": "S AY F AH N", "flange": "F L AE N JH", "flushes": "F L AH SH AH Z", "overflows": "OW V ER F L OW Z", "refills": "R IY F IH L Z",
 "impeller": "IH M P EH L ER",
 "warmers": "W AO R M ER Z", "disqualified": "D IH S K W AA L AH F AY D", "celsius": "S EH L S IY AH S", "grooves": "G R UW V Z", "restraint": "R IH S T R EY N T", "eraser": "IH R EY S ER", "discs": "D IH S K S",
 "downforce": "D AW N F AO R S", "tethers": "T EH DH ER Z", "top-level": "T AA P L EH V AH L",
 "kart": "K AA R T", "pinches": "P IH N CH AH Z", "jacking": "JH AE K IH NG", "pods": "P AA D Z", "bruises": "B R UW Z AH Z", "pivots": "P IH V AH T S", "twists": "T W IH S T S", "spring-loaded": "S P R IH NG L OW D AH D", "go-kart": "G OW K AA R T", "caliper": "K AE L AH P ER", "slicks": "S L IH K S", "handcuffed": "HH AE N D K AH F T", "plows": "P L AW Z", "centrifugal": "S EH N T R IH F Y AH G AH L",
 "admixture": "AE D M IH K S CH ER", "archimedes": "AA R K AH M IY D IY Z", "jackhammer": "JH AE K HH AE M ER", "gps": "JH IY P IY EH S", "rudder": "R AH D ER",
  "lidar": "L AY D AA R", "springy": "S P R IH NG IY", "bedsheet": "B EH D SH IY T",  "drifting": "D R IH F T IH NG", "satellites": "S AE T AH L AY T S", "spinner": "S P IH N ER", "props": "P R AA P S",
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
