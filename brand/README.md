# Simply Weird look (Facebook, YouTube, TikTok)
`make.js` draws everything from frames of our own videos (needs Playwright, ffmpeg; no credits).
- Covers: add an entry to covers.json (`id` = video file name, `at` = fraction of the video, `s` = series, `k` = small line, `t` = 1-2 big lines, optional `x` shift), then `node make.js covers VIDEO_DIR`.
- Page art: `node make.js page VIDEO_DIR` (avatar.png, facebook-cover.png, youtube-banner.png).
- Pick a frame showing the thing in the title, with no captions. Profile grids show only rows 240-1680.
- Series colours: BUILD IT yellow, HOW IT WORKS teal, MYTH CHECK pink, WHAT IF? / BIG NUMBERS purple, NOW WHAT? red-orange, FIRST DAY orange, MONEY green, TRUE STORY dark red.
