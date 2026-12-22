# If you build a drone, don't forget the spin (build-up, ~100 s)

## Lessons from our last videos
- Build-up Shorts have not beaten classic myths yet (best: garbage truck 557 Facebook views). The scout found the topic decides: gadgets everyone knows win (VR headset 486K in a day vs yo-yo 45K), so this one is a drone.
- Real motion in every shot instead of pictures with slow zooms (owner feedback Dec 17); physics must be right.

## Model video
- Format only, no words copied: the "If you build X, don't forget Y" Shorts studied in research/scout/2026-12-20 and 2026-12-21 (@TimeTalkk VR headset, RC car). Used: one object that gains parts, "But / So you / That's the", a callback, an ending that loops. New here: the reaction spin is first the bug and at the end the steering.

## Claims and sources
- Same-direction rotors make the body turn the other way; opposite pairs cancel it; yaw comes from speeding one pair and slowing the other: https://en.wikipedia.org/wiki/Quadcopter and https://learn.parallax.com (multirotor physics)
- Flight controller corrects hundreds of times a second (ArduPilot Copter main loop 400 Hz by default): https://ardupilot.org/copter/docs/high-loop-rate-tuning.html
- Downward camera optical flow holds position without GPS, same principle as an optical mouse: https://www.hackster.io/news/this-drone-knows-where-it-is-without-gps-3672a3869fe8
- Return to home saves the take-off point and turns back with a reserve based on distance and height: https://mavicpilots.com/threads/low-battery-rth.86395 (quotes the DJI manual)
- Two forward cameras give depth for obstacle sensing: DJI Mini 4 Pro product page (forward binocular vision)

## Physics / realism check
- Orange fans turn clockwise seen from above, teal counter-clockwise, blades pitched to match. Body turns opposite to four same-way fans. Final turn: orange faster, teal slower, body turns counter-clockwise.
- The drone tilts into the wind to hold its spot; level drones drift.

## Picture plan
- 34 shots, all drawn in code (three.js, motion3d/). 0 Higgsfield image credits.

## Second opinion
- GPT Astra 6.3 critique (24.5 ElevenLabs credits). Used: "no two motors are exactly alike" instead of "one motor is always stronger"; return to home "turns back while there's still enough power" instead of "saves just enough power"; "Now back outside" bridges the indoor step. Not used: cutting optical flow (it is the best everyday comparison).

## Review of the final file (Dec 22)
- 1080x1920, 30 fps, 93.2 s, no black, frozen or silent stretches; -14.35 LUFS, true peak -4.3 dB, voice about 12 dB over the music. Sound judged by numbers only.
- Whole video looked at on a 2 fps sheet. Must-pass 5/5, quality 11/12 (Q6: the ending loops, no call to action; the question is in the first comment).
- Voice: Liam, ElevenLabs eleven_v4. 0 Higgsfield credits.
