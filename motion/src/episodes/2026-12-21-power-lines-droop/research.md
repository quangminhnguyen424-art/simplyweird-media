# Why do power lines droop? (Things Explained format, RUNBOOK 2T)

## Model video and lessons
- Format: Things Explained style (newcomer "you" + mentor Gus + running gag, ~2 min, toy look). Gag: Gus naps in a saggy hammock; the hammock is the planted object that gives the answer.
- Story: rookie cranks the wire tight -> cold snap pulls harder -> loosen it too much -> summer sag hits trees (real 2003 blackout) -> hammock eureka -> engineers choose the sag for the coldest night and hottest day.

## Facts (all checked)
- Sag and pull: horizontal tension H = w·S²/(8·D) (parabolic approximation). Half the sag D -> double the pull. USDA RUS UEP Bulletin 1724E-152: https://rd.usda.gov/sites/default/files/UEP_Bulletin_1724E-152.pdf
- Cold: conductors contract in cold; a tight line has no slack, so tension rises and can damage the line/structures. https://www.electricaltechnology.org/2015/02/why-power-transmission-cables-lines-are-loose-on-electric-poles-transmission-towers.html/amp ; winter sag < summer sag: https://howeverythingworks.com/power-lines-are-designed-to-sag/
- Heat + current: "in the summer, power lines sag as they expand, due to air temperature and heavy use" (FERC tree-trimming FAQ): https://ferc.gov/frequently-asked-questions-faqs-0/tree-trimming-and-vegetation-management-landowners-faq
- 2003: "Tree contact with transmission lines was the leading cause of the August 2003 blackout" (FERC, same page). Aug 14 2003, sagging lines in Ohio shorted on overgrown trees, ~50 million people in the U.S. and Canada lost power (CBC): https://www.cbc.ca/news2/background/poweroutage/explained.html
- Clearance: utilities trim trees to keep minimum clearance at maximum sag (NERC FAC-003, via FERC FAQ).

## Picture plan (crew discussion, office chat)
- Planned: Higgsfield toy-diorama stills for 11 scenes (hook, gus, job, instinct, crank, cold, pole, summer, blackout, hammock, payoff), code for math, loose, stuck, eureka, answer, end. 11 x nano_banana_2_1 generated (16.5 credits).
- What shipped: this session's network blocks d8j0ntlcm91z4.cloudfront.net (proxy 403), so the 11 stills could not be downloaded. Every scene was redrawn in code (poles, parabola wire with real sag changes, tree, sky, hammock) with the channel's toy characters cut out of engine/assets/avatar-engineer and avatar-gus (public/powerline/*.png). The 11 Higgsfield stills stay in the Higgsfield library for a re-cut once the host is allowed.
- Physics check on pictures: wire drawn as parabola; sag shrinks in cold, grows in heat; summer wire stays above canopy until the blackout scene; answer scene shows cold (blue) and hot (orange) sag both clear of a trimmed tree.

## Sound plan
- 12 foley cues synthesized locally (hum 60 Hz, clamp clip, ratchet, wire twang, wind, pole groan, cicadas, arc zap, power-down, grunt, plus creak/saw/tick). Epidemic host blocked here too. Music drop on the cold snap, dings on math and eureka.
- Voice: Kokoro am_michael (ElevenLabs download host blocked in this environment).
