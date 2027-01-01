# Cover kit v2 (Jan 1 2027): MrBeast-style, use this for every new video

Owner's rule: every video gets one strong hook and one really beautiful thumbnail, modelled on how MrBeast's work. Never copy his face, logo or channel art.

Rules: one big object cut out of our own video, one huge face that shows the feeling, 1 to 3 huge words (a number or a question works best), one saturated background, nothing else. The words must be true to the video and must not repeat the post title. At 190 px wide you must still read it in one second.

1. Cut the object (free, runs locally, first run downloads the model from GitHub): `pip install rembg onnxruntime scipy` then
   `VIDEOS=/dir/with/mp4s python3 cut.py /tmp/cuts haul:.88` (video name : moment 0..1).
   Tighter box: `heli:.65:0,620,1080,760`. Modes at the end: `fill` for glass, `circle` or `box` for a busy scene (`house:.03:150,420,900,900:house:circle`).
   An own picture: `img:/path/pic.png:NAME`.
2. Write a list: `[{"id":"haul","t":["700","TONS"],"f":"shock","c":"blue"}]`
   `f` face: shock, think, worry, laugh, idea, calm, huh. Leave it out when the object already has a big face.
   `c` background: blue, red, green, yellow, purple, pink, night, teal. Pick one that contrasts with the object.
   Optional: `"fx":"left"` face on the left, `"src"` another cutout PNG, `"o"`/`"ow"` object w,x,y,r (tall/wide), `"arrow"`/`"arrow_w"` [x1,y1,x2,y2].
3. Draw: `node thumb.js list.json OUT` (1080x1920) or `node thumb.js list.json OUT wide` (1280x720 for long YouTube videos).
4. Draw two versions, look at both at 190 px, keep the better one. Then attach through `videoThumbnailUrl`, in BOTH posts when YouTube is split off.

`covers-mrbeast.json` holds 39 worked examples. The bottom right corner of wide covers is where YouTube prints the length: keep words out of it.

---

# Older kit (make.js): page art, and the plain covers used until Jan 1

# Simply Weird look (Facebook, YouTube, TikTok)
`make.js` draws everything from frames of our own videos (needs Playwright, ffmpeg; no credits).
- Covers: add an entry to covers.json (`id` = video file name, `at` = fraction of the video, `s` = series, `k` = small line, `t` = 1-2 big lines, optional `x` shift), then `node make.js covers VIDEO_DIR`.
- Page art: `node make.js page VIDEO_DIR` (avatar.png, facebook-cover.png, youtube-banner.png).
- Pick a frame showing the thing in the title, with no captions. Profile grids show only rows 240-1680.
- Series colours: BUILD IT yellow, HOW IT WORKS teal, MYTH CHECK pink, WHAT IF? / BIG NUMBERS purple, NOW WHAT? red-orange, FIRST DAY orange, MONEY green, TRUE STORY dark red.
