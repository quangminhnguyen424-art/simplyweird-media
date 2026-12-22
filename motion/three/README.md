# Toy 3D scenes (three.js)

Code-rendered toy 3D for story Shorts: real physics, no credits spent. Used by `train-wheels-steer` and `bridge-gaps`.

    cd motion/three && npm ci && mkdir -p out
    bash sheet.sh bridge gap:5:1.5,2.6 grow:7:1,6.5     # contact sheet of MODULE scene:duration:times -> out/sheet.jpg
    bash render.sh bridge /path/to/outdir gap:5.4 grow:9 # 1080x1920 30 fps mp4s, 3 at a time (~0.7 s a frame in all)

- `kit.js`: materials, light, sky dome, "you" and Gus, trees, houses, track, wheelset, sparks, toy car.
- A module exports `scenes = {name: (renderer, D) => ({scene, cam, at(t)})}`; `at(t)` poses the scene at t seconds of D.
- Copy the mp4s to `motion/public/hf/` (not committed) and play them with `Shot` from `motion/src/toy.tsx` (`fit` keeps the timing).
- Keep the action between y 400 and 1420 of 1920: title and meter sit above, captions below.
