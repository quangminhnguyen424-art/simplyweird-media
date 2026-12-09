# How a vending machine spots a fake coin — research (2026-12-08)

## Demand check
- Science Channel clip "How vending machines know when coins are fake" (2016) went viral (Gizmodo, Laughing Squid, Labroots, Vending Market Watch coverage). Evergreen "how does it know?" question; Hackaday teardown "Coin acceptors are higher tech than you think" (2022). Angle people click: the coin's hidden "obstacle course" and the magnet trick.
- We do NOT copy any script, title or visuals; own flat vector drawings.

## Facts (each confirmed)
- A coin acceptor identifies a coin by mass, diameter, thickness, metal composition and/or magnetism; newer units test a "metallic signature". Rejected coins fall to a tray / return slot. https://en.wikipedia.org/wiki/Currency_detector
- Size and speed: optical sensors watch the coin roll down a ramp; pulse width = diameter, time between pulses = speed. Coils form a transformer; the coin changes the coupling depending on its material. A solenoid flap opens to keep a recognised coin; otherwise it goes out of the coin return. https://hackaday.com/2022/04/10/coin-acceptors-are-higher-tech-than-you-think
- Light sensors measure size, electromagnets detect metal type. https://gizmodo.com/how-do-vending-machines-tell-the-difference-between-fak-1766392922
- Machines identify a coin by weight, size and "electromagnetic signature"; they test conductivity by passing an alternating current and measuring the induced magnetic field. https://www.sciencenews.org/article/buck-starts-here
- Older mechanical design (patent US3193075A, 1965): pivoted cradles intercept coins; a magnet induces eddy currents that reduce the speed of a coin or slug; a genuine quarter is slowed so it misses the deflector and reaches the accept chute; copper, zinc, brass and lead slugs are rejected. https://patents.google.com/patent/US3193075A/en
- Golden (Sacagawea) dollar, issued 2000: the 1997 law required it to match the Susan B. Anthony dollar closely enough to fool vending machines; size/weight were easy, electromagnetic properties were hard; "All the golden color alloys had three times too much conductivity." Final cladding: manganese brass 77% Cu, 12% Zn, 7% Mn, 4% Ni over a pure copper core. https://www.sciencenews.org/article/buck-starts-here
- It took 30 months of R&D to match the SBA's electromagnetic signature. https://copper.org/publications/newsletters/discover/2000/Ct89/newcoin.php
- Issued 2000–2008; three-layer clad: pure copper sandwiched between manganese brass; 8.1 g, 26.5 mm. https://www.usmint.gov/learn/coins-and-medals/circulating-coins/sacagawea-golden-dollar
- Dropped: "magnet catches steel slugs" (only a forum comment), exact test timings, modern counterfeit rates.

## Angle
- Hook: your coin gets a lie-detector test in a split second-style obstacle course: size, weight, then "what are you made of?" Twist: the US Mint had to forge the old dollar's magnetic fingerprint on purpose so machines would take the new gold coin, and gold-coloured metals were 3x too conductive.
- Beats existing videos: newer (modern sensors + 1965 magnet trick in one story), funnier, ends with the Mint "faking" its own coin.
- Money angle: money + how-things-work.
