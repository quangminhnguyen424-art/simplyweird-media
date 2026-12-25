# If you build an Antarctic station, don't forget the skis

Status (Dec 23, 2026): script and pictures are ready. NOT voiced, NOT checked by Astra, NOT scheduled.
ElevenLabs credits ran out for the whole workspace; they reset Dec 27 at about 9:56 AM PT.
Planned slot: Sunday 2027-01-17 12:07 PT, YouTube + TikTok + Facebook (moved from Jan 4 08:07 on Dec 23, when the owner went back to 3 videos a day; the calendar thread assigned the new slot). Check the slot is free before scheduling.

## Still to do after the credit reset

1. Astra (GPT Astra 6.3 through ElevenLabs) critique of script.json; fix what it finds. Two claims below are marked "check".
2. Record Liam (eleven_v4) to out/motion3d/SLUG/voice.mp3, then `python3 lib/align.py SLUG ../out/motion3d/SLUG/voice.mp3`
   (words.json in this folder is only an estimate from lib/fake_words.py). "2017" needs an entry in SPOKEN in lib/align.py.
3. Download sound effects (Epidemic Sound through Higgsfield, 0 credits) into motion3d/sfx/SLUG/ and write sfx.json.
   Cue names used that are not built-in synth sounds: ding, whoosh, motor, wind (loop), fire (loop). Music: build-up-assets/music-construction-bed.mp3 as musicA.mp3.
4. `node render.mjs SLUG shots 0.6` + `bash lib/sheet.sh SLUG` to re-check the cut, then cues, video, mix, crf 23, queue.json, Metricool, Sheet.

## Claims and sources

| Line | Claim | Source |
|---|---|---|
| 1 | About 1 m (3 ft) of snow builds up each year; the first four Halley stations were buried and crushed | AECOM Halley VI project page; Phys.org 2013 "New British Antarctic research station"; Wikipedia "Halley Research Station" |
| 2 | Hydraulic legs let the station climb out of the snow each year | Wikipedia "Halley Research Station"; AECOM |
| 3 | Raised, open underneath so wind carries snow under the building | Hugh Broughton Architects / British Council "Behind the architecture of the UK's Antarctic station" |
| 4 | Down to -56 C (-69 F); highly insulated glass-reinforced plastic panels | AECOM; Detail Prize 2014 article |
| 5 | Water is melted snow | Condair "Humidification on ice" (snow meltwater at Halley VI); BAS slides (water generation in the energy modules). "Shovel" and "melt tank" wording: check |
| 6 | Fire is one of the greatest dangers in Antarctica (dry air, wind, little liquid water) | Wikipedia "Firefighting in Antarctica"; Cool Antarctica fire history. That Halley VI's module layout is a fire measure: check |
| 7 | The sun does not rise for 105 days; the central red module is the social space | Detail Prize 2014; Wikipedia |
| 10 | Brunt Ice Shelf is floating ice, about 150 m thick, moving about 400 m (a quarter mile) a year toward the sea | AECOM; ESA "Halley VI" image notes |
| 12 | Giant skis under the legs; in the 2016-17 summer the eight modules were towed 23 km (14 miles) | Wikipedia; SCAR news Feb 14, 2017; Live Science 2017; Dezeen Dec 2016 |
| 13 | January 2023: iceberg A-81 broke off along Chasm-1, taking the part of the shelf the station used to stand on; the station was about 20 km away | Phys.org Jan 2023; EGU cryosphere blog |

The script says "In 2017"; the move ran from late 2016 to early 2017. Astra should confirm the wording.
