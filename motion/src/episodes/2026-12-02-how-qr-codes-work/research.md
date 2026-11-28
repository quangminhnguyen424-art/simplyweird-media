# Research: how a QR code still works when part of it is torn (2026-11-28)

## Demand check
- Search "site:youtube.com how QR codes work explained" (Nov 28, 2026): strong evergreen demand. Veritasium "I built a QR code with my bare hands to see how it works" (Jan 2025, big view count, veritasium.com/videos/2025/1/17/...), Common Craft "QR Codes" explainer, many Shorts/gifs (r/educationalgifs "how do QR codes work", Feb 2025). Long-form explainers dominate; few short, visual answers to the single question "why does a torn QR code still scan?".
- Angle people click on: the damage-survival mystery and the "three squares" question (BGR: "Here's why QR codes have 3 squares instead of 4"). We never copy titles, scripts or visuals.

## Facts used (checked today)
- Invented/introduced 1994 by Denso (later Denso Wave), engineer Masahiro Hara, to speed up tracking of car parts; boxes carried several barcodes and scanning slowed production. IEEE Spectrum: https://spectrum.ieee.org/how-a-board-game-and-skyscrapers-inspired-the-development-of-the-qr-code ; Japan Patent Office: https://www.jpo.go.jp/e/news/koho/innovation/01_qrcode_e.html
- QR = Quick Response. JPO, Keyence: https://www.keyence.com/ss/products/auto_id/codereader/basic_2d/qr.jsp
- Inspired by the board game Go (black and white stones on a grid). IEEE Spectrum; Wikipedia (Masahiro Hara): https://en.wikipedia.org/wiki/Masahiro_Hara
- Smallest black/white square = "module". Keyence.
- Finder (position detection) patterns in three corners let the reader find position and orientation fast; readable from any direction. JPO, Keyence, Scandit: https://www.scandit.com/blog/how-qr-code-personalization-works-an-in-depth-look-at-qr-code-error-correction/
- Ratio 1:1:3:1:1 chosen after surveying printed matter for a pattern that seldom appears; team scanned newspapers for about three months. JPO, IEEE.
- A conventional barcode records ~20 alphanumeric characters (JPO). Largest QR (version 40, 177x177) holds 7,089 numeric digits (Keyence, Scandit) -> said as "over seven thousand digits".
- Error correction: Reed-Solomon; levels L 7%, M 15%, Q 25%, H 30% of the code can be restored (Keyence, Scandit). IEEE: readable "even if 30 percent of the code area is soiled or damaged".
- Denso made the specification open and the patent available to everyone (JPO).
- Dropped: "10x faster" (not confirmed; IEEE quotes 5x), "360 degrees" wording, kanban.

## Angle
- Hook: rip a chunk off and it still scans. Twist: spare data + Reed-Solomon math rebuilds up to 30%, and the patent was given away free, which is why QR codes are everywhere.
- Beats existing videos: one question answered in 75 s with every part drawn and animated (modules, finder squares, the 1:1:3:1:1 stripe, a torn corner rebuilding). Tech niche (better RPM than trivia).
