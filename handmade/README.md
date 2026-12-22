# Handmade styles (Dec 22 samples)
Two code-drawn looks, no picture credits. Each sample is a folder with `scenes.js`, `timing.json` (word times) and `events.py` (sound cues).
- `raindrop/`: whiteboard marker doodle (`sketch.js`), first-person diary. `thermostat/`: paper cut-out stop-motion at 12 poses a second (`paper.js`), Earl vs June.
- Look at frames: `node film.cjs FOLDER still OUTDIR 0,2.5,10`. Render: `node film.cjs FOLDER video silent.mp4 4` (about 1 minute).
- Raindrop marker sounds: `node film.cjs raindrop log log.json`, then `python3 raindrop/events.py log.json ev.json`. Thermostat: `python3 thermostat/events.py ev.json`.
- Mix: `python3 mix.py voice.wav music.mp3 ev.json silent.mp4 out.mp4 [-14]` (needs numpy, scipy, soundfile).
- New narration: `prep_audio.py` (one voice) or `thermostat/dialogue.py` (two voices, one take each).

Sources. Raindrop: USGS "Are raindrops shaped like teardrops", NASA GPM "How fast do raindrops fall", van der Ent & Tuinenburg 2017 (8.9 days), Univ. of Hawaii Atmospheric Processes ch. 7 (about 1 million droplets).
Thermostat: Park City "10 home energy myths", archived GSA/Energy Dept "Power Smarts" (also backup heat on heat pumps). True for a single-stage furnace; multi-speed systems can differ, which June says.
