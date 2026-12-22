# How do trains turn with no steering wheel?

Things Explained recipe (RUNBOOK 2T): "you" the rookie, Gus and his rolling paper cup, three tries, deadline 5:00 PM.

## Lessons from our last videos
1. Topics that win are everyday heavy vehicles with a visible oddity (research/models/things-explained-deep-dive.md), so the hook is a train nobody can steer.
2. Still pictures with slow zooms lost viewers. Every shot moves here: 8 animated character clips plus 10 code-rendered 3D scenes.
3. Physics must be real. The outside wheel, the direction of drift, which part of the cone touches the rail and the cup's circle were all checked in the 3D scenes.

## Model video
Things Explained vehicle stories (first day, mentor with one rule, fail twice, everyday object solves it, contrast ending). Ours: own topic, characters, words, pictures and voice.

## Facts and sources
- Both wheels are fixed to one solid axle and must turn together. Tread is cone-shaped; in a curve the wheelset shifts outward, so the outer wheel rolls on a larger radius. https://en.wikipedia.org/wiki/Wheelset_(rail_transport) , https://www.scientificamerican.com/article/train-wheel-science/
- "Over seven extra feet": in a quarter turn the outer rail is longer by (pi/2) x the distance between contact points, about 1.5 m, so 2.36 m or 7.7 ft whatever the curve radius.
- Taper 1 in 20 is a standard conical tread; drawn bigger than real, and the video says so on screen.
- The flange ("lip") is a backup on ordinary curves and does touch on tight ones: the script says "just a backup".
- BART ran cylindrical (flat) wheels for decades and moved to a tapered profile; BART reports noise complaints down 73 percent. https://www.bart.gov/node/31351 , https://www.nbcbayarea.com/news/local/bart-to-roll-out-new-less-noisy-train-wheels/2006576/ , https://www.railwayage.com/?p=10546
- Gus, the mayor and the train yard are fictional.

## Picture plan
Higgsfield: 9 stills (13.5 credits) and 8 clips (32 credits). Code: motion/three/train.js (axle, rails, slip, flange, cup, cone, steer, roll, car, size).

## Sound plan
Steady quirky music bed; music drops out on "Four forty". Real effects from Epidemic Sound: rail clack x3, latch, cup drop x3, grumble x2, toy whistle, lathe x2, brake squeal x2, crowd groan, grinder, fast clock, electric train x2, car pass, cheer. Ding on the reveals.
