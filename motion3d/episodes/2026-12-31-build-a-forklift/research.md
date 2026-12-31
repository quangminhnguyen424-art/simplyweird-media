# If you build a forklift, don't forget the back

Format: "If you build X" build-up (owner's favourite style, motion3d kit). Code-drawn pictures only: the Higgsfield result host (d8j0ntlcm91z4.cloudfront.net) is still blocked from this session (proxy 403), so 0 Higgsfield credits were spent.
Voice: Kokoro am_michael (placeholder, ElevenLabs is out of credits until about Dec 27). Re-voice with Liam before Jan 19.

## Facts and sources
| Claim in the script | Source |
|---|---|
| A counterbalanced forklift tips forward about the front wheels: the front wheels are the pivot. It tips when the load moment is bigger than the truck's own moment. | OSHA 29 CFR 1910.178 Appendix A, Stability of powered industrial trucks: "The axis of rotation when a truck tips forward is the front wheels' points of contact with the pavement"; "if the load moment slightly exceeds the vehicle-moment, the truck will begin to tip forward." https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.178AppA |
| The counterweight is weight built into the back of the truck. | Same OSHA appendix: "Counterweight is the weight that is built into the truck's basic structure." |
| A forklift that lifts 5,000 lb weighs about 8,000 lb itself. | BigRentz, Forklift weight: 5,000 lb models Toyota 8FGCU25 8,000 lb, CAT C5000 8,100 lb, Komatsu 8,180 lb, Hyster H50FT 8,924 lb; rule of thumb weight is 1.5 to 2 times capacity. https://www.bigrentz.com/blog/forklift-weight |
| The forks ride up the mast pushed by a hydraulic lift cylinder. | OSHA eTool, Mast and carriage. https://osha.gov/etools/powered-industrial-trucks/types-fundamentals/parts/mast-hydraulic-lift |
| A chain over a pulley on top of the cylinder: cylinder up 1 inch, forks up 2. | Fork-lift-training.co.uk, Lift cylinders and chains: "The amount by which the fork carriage and forks lift is exactly double that of the lift cylinder"; "The chain pulley itself is mounted on top of the moving part of the hydraulic cylinder"; 1 inch of cylinder = 2 inches of lift. https://fork-lift-training.co.uk/technical/forklift-masts/lift-cylinders-and-chains.html |
| Forklifts steer with the back wheels; the rear swings wide and the turn is very tight. | EngineerFix, Why do forklifts have rear steering: front wheels are drive wheels and main load bearers and the pivot of the turn; rear wheels turn close to 90 degrees for an "extremely tight turning radius"; "the rear end of the machine swings wide". https://engineerfix.com/why-do-forklifts-have-rear-steering/ |
| Tilt the mast back to keep a load from sliding off. | OSHA eTool, Load handling: "Travel with the mast tilted back to keep the load stable"; falling loads listed as a hazard. https://www.osha.gov/etools/powered-industrial-trucks/operating-forklift/load-handling |
| Tip-overs are the top cause of forklift deaths. Don't jump; stay in, hold on, lean away; use the seat belt. The overhead guard can crush someone who jumps. | NIOSH Alert 2001-109: overturns are "the leading cause of fatalities involving forklifts", about 25% of forklift deaths; operators of sit-down forklifts should not jump, should stay with the truck, hold on firmly, lean away from the point of impact, and use restraints. https://www.cdc.gov/niosh/docs/2001-109/pdfs/2001-109.pdf |

## Picture plan
All 29 shots are drawn in code (three.js toy look): one forklift gains parts in order (cart and forks, counterweight, mast and cylinder, chain and pulley, rear steering, tilt, steel cage and seat belt with driver). No Higgsfield images: download host blocked.

## Checks
- The forward tip pivots on the front wheel contact points, the sideways tip on the side wheels, as OSHA describes.
- Chain geometry in the model: forks height = 2 x cylinder extension (forklift.js lift()).
- The rear wheels steer; the top-down turn pivots near the front axle with the rear swinging wide.
