# Airport fire truck: build-up format sample (Dec 18, 2026)

Format copied from the storm-chaser truck Short (@codebruh, IzzqN5A73O0): "If you X, you have Y. But <problem>. So you <fix>. That's the <part>." Recipe only, our own script and pictures.

- Video: project files `simply-weird/samples/2026-12-18-airport-fire-truck-build-up-mau.mp4` (86.5 s, 1080x1920, -14.7 LUFS). NOT scheduled, waiting for owner review.
- Voice: ElevenLabs Liam, eleven_v4, sped 1.08x. Word timings from eleven_scribe_v1.
- Pictures: 14 nano_banana_2_1 stills (hero truck job 9d579ba7-8598-48b0-8b2b-ccca5b8cb4e5 used as reference in every truck scene), 14 minimax-2.3-fast 6 s clips. Clip 13 (spike) was unusable (arm swung away, foam on the truck), so scene 13 is the still with a code zoom.
- Higgsfield credits: about 21 (stills) + 56 (clips) = ~77.
- Music: ElevenLabs eleven_music_v2_5, 90 s instrumental. SFX: 7 ElevenLabs sound effects.
- Build: `build.py` here (ffmpeg, ASS captions, parts-list HUD, labels, ducked music).

## Fact sources
- 3-minute rule: FAA 14 CFR 139.319, first truck reaches the midpoint of the farthest air carrier runway within 3 minutes.
- Two engines, 0-50 mph under 20 s, 8x8 tanks 4,500 gal water / 630 gal foam: Oshkosh Striker comparison page.
- All-wheel drive, pump-and-roll, under-body nozzles, roof and bumper turrets: Fire Apparatus Magazine "Anatomy of an ARFF Truck"; FAA AC 150/5220-10F.
- Piercing nozzle punches the fuselage to put agent inside the cabin: NTSB via Wikipedia "Snozzle".
- Jet fuel floats on water, foam blankets it: Fire Engineering "Fighting flammable liquid fires" primer.

## v2 (Dec 18, owner feedback: not smooth, repeated scenes, parts must attach logically)
- Studied the storm-chaser Short's visuals with Higgsfield video analysis: one truck, same side angle, every part drops/pops onto it and stays (cumulative), problem shots happen to that same truck, no shot is reused, ~5 s per shot, label pops next to the part.
- Rebuilt: 8 stage stills made by editing the previous stage (empty truck > water tank > twin engines > 8x8 > foam tank > turrets > undertruck nozzles > piercing boom). The AI kept drawing 3 wheels per side, so the 4-wheel (8x8) side and the nozzle bar were fixed in code.
- Part-attach shots are code (`stage.py`: difference mask, the new part falls/pops/rises in, landing shake, yellow glow). Problem shots are 11 minimax-2.3-fast clips. No shot repeats.
- File: simply-weird/samples/2026-12-18-airport-fire-truck-build-up-v2.mp4 (86.5 s). About 79 more Higgsfield credits.
