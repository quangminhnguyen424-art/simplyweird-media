# If you build an electric scooter, don't forget the second brake

Checked Dec 22, 2026. Script critiqued by GPT Astra 6.3 before recording; its corrections are applied (see the end).

| Line | Claim | Source |
|---|---|---|
| 0-1 | A friction roller on the tyre slips when wet; a hub motor has no chain or belt, the magnets sit in the wheel shell around a fixed stator on the axle. | instructables.com/Make-Your-Own-Miniature-Electric-Hub-Motor (hub motor layout); friction drives losing grip on a wet tyre is the standard complaint about them |
| 3 | The motor controller meters power from the thumb throttle instead of switching it on and off. | far-mat42.github.io/custom-escooter (build log, controller and throttle) |
| 4 | "Kick to start": the motor stays off until the scooter already rolls at walking pace (about 3 mph / 5 km/h). Sold as a safety feature. | Razor owner's manuals (manualslib.com), help.superpedestrian.com, support.rideneuron.com |
| 5 | Small wheels are the pothole problem: simulated falls show riders pitched over the handlebars. Shown, not quantified. | Imperial College London, 2022: imperial.ac.uk/news/233378 (falls from potholes, 10 inch wheels) |
| 6 | Bigger, air-filled (pneumatic) tyres roll over holes better than small solid ones. | same Imperial study; scooter makers' manuals |
| 7 | Packs are dozens of cells (typically 10 in series, 2-4 in parallel = 20-40; we draw 30). Overcharging a lithium-ion cell can start thermal runaway, which keeps itself going. | far-mat42.github.io/custom-escooter/Battery-and-BMS.html; CPSC: 39 deaths from micromobility battery fires 2019-2023; FDNY 2023: 267 fires, 18 deaths |
| 8 | The battery management system watches cell voltage and cuts charging at the limit (about 4.2 V per cell; the picture shows 4.05 V, below it). | same build log |
| 9 | 15 mph: the usual cap for shared scooters in US cities. | city permit rules (e.g. 15 mph limits) |
| 10 | Regenerative braking: the wheel drives the motor as a generator, which slows the scooter and returns some charge. The gain is small (low single digit percent of range), so the script says "pushes power back", no number. | riderguide.com on scooter regen |
| 11 | With a full battery, regen is reduced or switched off because the pack cannot accept charge. | Askoll ES1 manual (manualslib.com/manual/2215473); FreeFly ARC200 docs (docs.freeflysystems.com, warnings); Lectra VR24 manual |
| 12 | Germany requires two brakes that work independently of each other. | eKFV section 4: lexmea.de/gesetz/ekfv/4 |
| 13 | March 2025: about 220,000 scooters recalled in the US because the folding mechanism can fail while riding; 68 reports, 20 injuries. Brand not named or shown. | CPSC recall 25-193 (recalls.justia.com); nbcnews.com report rcna197687 |

Wording softened after the Astra critique: the wet roller "just slips" (not "stops"); a pothole "can throw you"; overcharging "badly enough ... can catch fire"; the regen brake "can just disappear" right after charging; "two independent brakes are mandatory" instead of a looser phrase. The battery section moved before the braking turn so that "remember that tiny board?" pays off.

No real brand, logo or product shape is shown. Voice: Liam (ElevenLabs, eleven_v4). Narration is AI-generated.
