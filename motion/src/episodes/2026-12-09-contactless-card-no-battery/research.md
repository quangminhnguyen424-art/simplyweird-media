# how does a contactless card pay with no battery? research (2026-12-04)

## Demand check
- Searched `site:youtube.com how contactless card works without battery explained`: evergreen money + tech niche. Strong demand signals: Veritasium "I Dissolved My Credit Card To Understand How It Works" (very high views), plus many "how contactless / NFC works" explainers (bank and tech sites, teardown articles like "ever wanted to rip open an NFC travel card"). People click on the "no battery, so how?" mystery and on "is it safe / can thieves copy it?".
- Our angle: start from the everyday puzzle (no battery, no plug, still pays), show the hidden copper coil, the reader's wiggling magnetic field powering it from the air, the tiny range, then the one-time code and what the chip does NOT send. Own script, own flat-vector visuals.

## Facts used (checked today)
1. A contactless card / NFC tag has no power source of its own; the reader (which has power) releases an alternating magnetic field, and "using an induced magnetic field, a passive device has enough power to send the data it contains." https://www.androidcentral.com/phones/tech-talk-nfc-is-getting-an-upgrade-but-how-does-nfc-work
2. NFC devices operate around 13.56 MHz; NFC antennas are "simply loops of wire, occupying as much surface area as the device allows"; an alternating magnetic field passing through a second coil induces a current: "contactless energy transfer"; the chip needs under 1 mA; used in access badges, hotel keys and credit cards. https://www.antenna-theory.com/definitions/nfc-antenna.php
3. A CT scan of a contactless credit card shows "the copper antenna coil, dual-interface EMV chip, and laminated PVC construction." https://www.lumafield.com/first-article/posts/inside-a-contactless-credit-card
4. Range: transactions happen only when the card is 0 to 4 cm from the terminal (Mastercard); "typically within 1 to 2 inches" (Chase). https://www.mastercard.com/contactless/doc/MasterCardContactless_SecurityFactSheet_2015.pdf , https://www.chase.com/personal/credit-cards/education/basics/what-is-a-contactless-credit-card
5. The chip sends "the card number, a one-time code, and other transaction details"; "each transaction is accompanied by a one-time encrypted security code". https://www.chase.com/personal/credit-cards/education/basics/what-is-a-contactless-credit-card
6. "Fraudulent reuse of transaction data is prevented by requiring a unique cryptogram for each authorization." The consumer's name must not be included in the transaction data; the CVC2 (three-digit code) "is not present in the data on the chip"; higher-value transactions may require PIN or signature. https://www.mastercard.com/contactless/doc/MasterCardContactless_SecurityFactSheet_2015.pdf

Dropped: ISO/IEC 14443 and "load modulation" (not confirmed on a page read today), exact tap time, number of coil turns.

## Angle
Hook: no battery, no plug, yet it pays in a blink: where does the power come from? Twist: the reader powers the card through the air, the code changes every tap, and your name and back-of-card code aren't even sent. Beats existing videos: one drawn card that lights up as the field hits it, short and funny, every claim sourced, plus a "is it safe?" payoff.
