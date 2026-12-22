# Two style samples (Dec 22 2026): animal newsroom, talking smoke detector

Samples only. Not scheduled; waiting for the owner's comments.

- `v1/`: 2D canvas "Tusk News" (Walter the walrus, Henrietta the hen, Gary the pigeon), 55 s. Topic: why pigeons bob their heads.
- `v2/`: three.js talking smoke detector on a ceiling, one continuous shot, 64 s. Topic: why it chirps at 3 a.m.

Run from this folder:

    npm install && pip install numpy scipy soundfile && export NODE_PATH=$(npm root -g)
    python3 tl1.py && python3 mix1.py            # or tl2.py / mix2.py
    node render.cjs v2/index.html sheet out.jpg 0,5,10   # stills
    node render.cjs v2/index.html video v2/silent.mp4 1921
    bash fin.sh v2 final.mp4                      # join sound, measure

Sources: Frost 1978, J. Exp. Biol. 74:187-195 (treadmill pigeons). Kidde and First Alert support pages (cold battery, night chirps). NFPA 72 via Mississippi press release 2016-10-10 (replace alarms after 10 years).
