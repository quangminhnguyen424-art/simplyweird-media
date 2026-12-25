# If you build an excavator, don't forget the swivel (build-up, ~118 s)

## Lessons from our last videos
- The owner's favourite style is the drone and concrete truck build-ups (Dec 22): one machine gains real parts, every part fixes a problem the machine just had.
- The concrete truck's turning point was a part nobody thinks about (reverse). Here it is the swivel joint, which every tracked excavator has and almost nobody has seen.

## Model video
- Format only: videos/2026-12-24-build-a-concrete-truck.mp4 and 2026-12-23-build-a-drone.mp4. No words copied.

## Claims and sources
- A 20-ton class excavator (Cat 320): operating weight about 22,500 kg, counterweight 4.2 t, ground pressure 46 kPa (6.7 psi) on 600 mm shoes, boom cylinder bore 120 mm, system pressure 35 MPa: https://www.barloworld-equipment.com/media/inliqs05/cat-320gc.pdf and https://manualmachine.com/cat/320hydraulicexcavator/17917554-user-manual
- "Up to forty tons of force": 35 MPa x area of a 120 mm bore (pi x 0.06 m squared = 0.0113 m2) = about 396 kN, about 40 tonnes-force for one boom cylinder. Said as "up to".
- Oil "barely squashes": hydraulic oil compresses roughly 0.5% per 7 MPa (bulk modulus about 1.4 to 1.8 GPa). General fluid power fact.
- Tracks "press more gently than a person taking a step": 46 kPa for the machine against 60 to 80 kPa under a walking adult's foot: https://en.wikipedia.org/wiki/Ground_pressure . A person standing still on both feet presses less than the excavator, so the line says "taking a step" on purpose.
- Bucket teeth concentrate breakout force on a few points and are replaceable wear parts (pinned adapters): manufacturer service literature, e.g. Cat J-series and Advansys tips.
- Counterweight at the rear balances the load on the boom; without it the machine tips over its front edge (tipping line). Cat 320 spec sheet above.
- Swing bearing (slewing ring) carries the upper structure, a hydraulic swing motor turns it through a ring gear: Cat 320 spec sheet, swing mechanism section.
- Swivel joint (rotary manifold, centre joint): passes hydraulic oil from the pump in the upper structure to the travel motors in the undercarriage through a shaft with ring grooves and seals, so the top can rotate without limit: https://www.fridayparts.com/blog/excavator-swivel-joints-everything-you-need-to-know and US patents 10968605 and 7798738.
- 811 before digging; marks show the horizontal position of lines, not the depth: https://call811.com/Start-Here/Excavators and https://ngridsafety.com/?p=705
- Tolerance zone (18 to 24 inches either side of the marks, by state): hand digging or vacuum excavation required in most states: PHMSA and Duke Energy contractor guidance, https://811beforeyoudig.com/for-professionals/ . Said as "most states".
- Paint colours (APWA): yellow = gas, red = electric, blue = water.

## Physics / realism check
- One model through the whole film; parts stay on once added: shovel, one cylinder, boom/stick/bucket with three cylinder sets, teeth, counterweight, tracks, swing bearing, swivel joint.
- Boom, stick and bucket angles come from one set of keyframes, and the cylinders are drawn between their real pin points, so rods extend and retract with the arm.
- Tip-over happens about the front wheels with a full bucket at full reach, before the counterweight exists.
- Swivel cutaway: shaft is fixed to the undercarriage, sleeve turns with the house; each line keeps its own groove at every angle.
- Underground section: pipes at different depths under marks that look the same on the surface.
- Script critique by GPT Astra 6.3 before recording (7.5/10): fixed a contradiction in line 2, "up to" on the force figure, order of teeth and counterweight, the footstep comparison, and the ending.

## Picture plan
- 54 shots, all drawn in code (three.js, motion3d/). 0 Higgsfield credits. Voice: Liam (eleven_v4), one take. Sound: 24 Epidemic Sound effects through Higgsfield (0 credits) plus synth cues, one ElevenLabs instrumental bed.
