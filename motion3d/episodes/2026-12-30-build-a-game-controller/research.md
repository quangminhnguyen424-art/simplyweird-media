# If you build a game controller, don't forget the dead zone

Sources for every claim in script.json.

- Switch bounce: mechanical contacts bounce for a few to tens of milliseconds, so one press can register as several; firmware waits for the signal to settle (debouncing). eng.libretexts.org (Debouncing), allaboutcircuits.com/technical-articles/switch-bounce-how-to-deal-with-it, picotech.com (switch bounce).
- D-pad: one plastic cross over four switches. Common knowledge; see ifixit.com teardowns.
- Rumble: two motors with eccentric (lopsided) masses, a large mass for low-frequency shake and a small one for high-frequency buzz. patents.justia.com/patent/6585595 and the USPTO 11065537 family.
- Analog stick: two potentiometers; a wiper slides along a resistive carbon track and the voltage gives the position on each axis. ifixit.com/Wiki/Hall-Effect_Joysticks, ifixit.com/News/60702.
- Dead zone: software treats readings near the centre as zero because sticks do not return to exactly the same centre. techradar.com Hall effect explainer; dexerto.com/tech/what-is-the-hall-effect-and-why-does-it-matter-2436200.
- Stick drift: wear and debris on the carbon track shift the reading until it falls outside the dead zone. ifixit.com/News/60702.
- Hall effect stick: a magnet moves with the stick and a sensor reads the field without contact, so there is no track to wear. ifixit.com/Wiki/Hall-Effect_Joysticks.
- 1996: a console controller released in 1996 used Hall effect sticks (and its 1998 successor did too); most controllers since used carbon-track potentiometers, which cost less. ifixit.com/News/60702, dexerto.com (above).

No brand names or logos are shown or spoken. Script reviewed by GPT Astra before recording.
