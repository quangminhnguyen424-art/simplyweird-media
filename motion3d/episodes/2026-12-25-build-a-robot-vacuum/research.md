# If you build a robot vacuum, don't forget the dog (build-up, ~100 s)

## Lessons used
- Gadgets everyone knows win in this format (scout Dec 20-22). One object that keeps its parts, no shot used twice, real motion in every shot (owner feedback Dec 17-18).
- The robot has eyes and brows so every problem is a reaction, not only a diagram.

## Model video
- Format only, no words copied: "If you build X, don't forget Y" (research/scout/2026-12-20, 2026-12-21). New here: the infrared fix for the stairs comes back at the end as the reason it fears a black rug.

## Claims and sources
- Front bumper with a switch, robot backs off and turns; infrared sensors facing down detect drops; lidar spins 360 degrees and builds a floor plan: https://www.techradar.com/home/robot-vacuums/how-do-robot-vacuums-navigate and https://www.eufy.com/uk/blogs/robovac/how-does-a-robot-vacuum-cleaner-work
- Black floors absorb the light, so the sensor reads a drop: https://www.mi.com/global/support/article/KA-07748/ (Xiaomi) and https://www.tp-link.com/mx/support/faq/3464 (TP-Link). It depends on the model, so the script says black CAN swallow the light and the caption says "some robots".
- Wheels slip on thick rugs (example in the patent: wheels count 1.4 m, robot moved 1.0 m): https://patents.justia.com/patent/20200031226 ; laser scan is matched to the map to correct it (SLAM): https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/8255081
- Goes home on low battery by finding the dock's infrared signal: Roomba owner's manuals, https://homesupport.irobot.com/articles/en_US/Knowledge/10224
- Over 100 physical fake poop models built to train the camera (iRobot, Roomba j7+, 2021): https://www.syfy.com/syfy-wire/robot-vacuum-ai-avoids-dog-poop , Play-Doh: https://www.apartmenttherapy.com/roomba-dog-poop-36981089

## Physics / realism check
- Laser rays, hit points and the "believed position" map are computed by ray casting on the same floor plan that is drawn, so the mismatch and the match are real.
- Light path: down from the emitter, back into the receiver; no return over a drop or on black.

## Picture plan
- 37 shots, all drawn in code (three.js, motion3d/). 0 Higgsfield image credits.
