# motion3d: cel-shaded 3D for "If you build X" Shorts (0 image credits)
Three.js drawn in headless Chromium. Every frame is a pure function of time and every shot is keyed to a spoken word, so a new voice re-times the whole film.

1. `episodes/SLUG/script.json` ([{say}]), then `python3 lib/fake_words.py SLUG` for estimated timing.
2. Model in its own file (one object, `parts(n)` adds parts), shots in `scene.js` (`shot(name, start, run)`, sound cues with `fx(t, name, gain)`).
3. `node render.mjs SLUG shots 0.6` = one still per shot; `FPS=6 node render.mjs SLUG video 2` = quick draft.mp4 for a contact sheet.
4. Voice in: `python3 lib/words.py SLUG transcript.json` (ElevenLabs word timings) or `python3 lib/align.py SLUG voice.mp3` (offline).
5. `node render.mjs SLUG cues`, `node render.mjs SLUG video 3` (about 8 min per 100 s), then `python3 lib/mix.py SLUG out.mp4 voice.mp3 musicA` (-14 LUFS).

`npm ci` first. `sfx/` holds licensed library sounds and is not in git; mix.py lists the names it needs and synthesises the rest.
