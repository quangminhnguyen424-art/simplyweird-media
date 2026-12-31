# The Simply Weird virtual office

Owner rule (Dec 11, 2026): a professional editing team of AI agents covering every stage, who talk while they work.
Owner rule (Dec 24, 2026, replaces the 25-seat team and the nightly tryout): the core goal is money from YouTube, TikTok and Facebook, so watch views closely and change what gets made; keep only productive agents; full automation with as few tokens as possible; use different models for different jobs; the team must always cover every role of a YouTube team.

What an "agent" is here: a seat in `office/state.json` with a name, a role, a brief, its lessons and a score. The run that makes a video plays each seat in turn. Be honest in reports: one Claude run plays the roles; they are not separate people.

`office/state.json` is the single source of truth (JSON, 2-space indent). `office/site/state.json` is a copy for the office page (keep them identical). Always `git pull --rebase` before editing and push after. Seats removed on Dec 24 are kept in `office/removed-seats.json` (full seat objects and `merged_into`), so any of them can be restored by copying it back into `seats`.

## The team (9 seats, every YouTube role covered)

| Seat id | Covers | Role |
|---|---|---|
| showrunner | producer | final call, run plan, time budget, riskiest step |
| trend (LEAD) | | finds 1M+ view Shorts and tears them down (hook, script, pacing, sound); every topic starts from a teardown |
| research | factcheck | sources and fact check |
| story | script, scripted | script (at least 61 s) and storyboard |
| hook | title, cover | first 3 s, title, caption with AI line, cover frame |
| motion | illus, vfx, type, editor | drawing, animation, on-screen text, edit |
| sfx | voice, music, mix | voice, music, sound effects, final mix |
| qa | comply | quality, rules, safety, AI disclosure, loudness |
| publish | community, analyst | scheduling on 3 platforms, post check, pinned comment, numbers |

Old seat ids that a run may still write (for example `factcheck`) count for the seat in the Covers column.

Owner rule (Dec 24, 2026): the most important seat is the one that finds million-view videos and takes them apart; the channel must hit its targets within 10 days (by Jan 3, 2027). The scout task runs daily and puts its ideas at the top of ideas.md.

## A. During every video run (keep it short: tokens cost money)

1. **Plan.** Read `plan` in state.json (written each night): it says how many of tomorrow's runs go to each style and what to do more or less of. Follow it.
1b. **Million-view gate (story, hook, motion).** Before building a script, read `/mnt/project-files/research/million-view/cong-thuc-trieu-view.md` if it exists and pass its 7-point gate (a new failure round about every 10 s, a person who suffers each one, one place). Learn structure only.
2. **Crew = all 9 seats.** Do each step through that seat's brief and lessons. A seat writes ONE `chat` message (`{"t","thread":"Video <slug>","frm","text"}`, 1-2 sentences in Vietnamese) only when it decided, measured or fixed something real; at most 6 messages per video. No greetings or filler.
3. **Bookkeeping.** For each seat that worked: `videos += 1`, add the slug to `credits` (keep the last 30). Keep `chat` to the newest 120. Set `updated`. Copy to `office/site/state.json`. Commit with the video.
4. **Style and physics.** Write `"style": "<classic|zack|things_explained|build_up>"` on the queue item. Copy recipes only, never scripts, footage, characters, music or voice (RUNBOOK 2F). Every physical effect shown must be realistic.
5. **Higgsfield: stopped (owner, Dec 30, 2026: "ngừng sử dụng higgfields ... chỉ dùng code").** No Higgsfield generation, analysis or spend for any seat; every picture is drawn in code.

## B. Nightly meeting (22:17 America/Los_Angeles; no sub-agents, no tryout)

1. **Numbers.** From Metricool (blogId 7906465): TikTok TKPO02/07, Facebook reels FBRE02/05/10/13, and, when available, YouTube per-video views. Match posts to queue items by caption and publish time (times are UTC). A video counts once it has been out 24 h by its real publish time.
2. **Video score** = 50 at the channel median (`medians`), 100 at 4x or more, 0 at a quarter or less, linear in log scale; average of Facebook and TikTok (Facebook only when there is no TikTok post).
3. **Seat score (real views only).** `real` = average video score over the seat's credited videos; `publish` uses the TikTok score only (it owns distribution); `hook` uses the Facebook average-watch score against `medians.facebook_avg_watch_s` (it owns the first seconds). `score` = `real`; seats with no scored video keep their last score.
4. **Cut rule (replaces the tryout).** A seat whose `score` is under 40 on 6 or more scored videos is `cần cải thiện`; after 3 nights in a row in that state, rewrite its brief with a clearly different approach and a new name, move the old version to `alumni`, and say so in the report. Never leave a role uncovered: a role is merged or rewritten, never just dropped.
5. **Style scoreboard and plan.** (Also use the 48-hour Facebook watch-time rule in the recipe file above: over 35 s and rising, make a sibling; under 15 s, do not reuse the opening.) Rank styles by average Facebook and TikTok views of videos at least 48 h old (fewer than 2 videos = "chưa đủ số liệu"). Write `plan` = `{"date","for","style_split":{style:runs},"do_more":[...],"do_less":[...],"note"}`: the best style gets more runs, but never drop a style to 0 while it has fewer than 4 scored videos. Also list in `do_more` / `do_less` the topic or hook patterns that clearly beat or miss the median.
6. **Money board.** Read the latest follower and view totals per platform (Sheet tab "Kênh theo tuần" or Metricool) and compare with the thresholds in project memory `monetization-goal.md`. Flag problems that block money: posts with near-zero views on one platform, failed uploads, a missing AI line.
6b. **Views log.** Append one line per platform to `office/views-log.csv` (`date,platform,followers,views_total_or_sum_of_posts,posts_counted,note`), so the owner can see the trend; write "chưa có số liệu" for what cannot be read. The owner said on Dec 24 they will check results within 5 days (by Dec 29).
6c. **Production pace.** `plan.videos_per_day` is 1 until the queue of scheduled posts is down to 7 days, then 3. Set it from Metricool scheduled posts.
7. **Meeting.** Append 4-6 `chat` messages in thread "Họp tối DD/MM": publish/analytics (numbers and problems), the seat responsible for the biggest miss (what changes tomorrow), showrunner (the one priority and the plan).
8. **Bookkeeping.** `day += 1`, set `updated`, validate JSON and the 9 seats, copy to `office/site/state.json`, commit "Office: nightly meeting <date>", push. Republish `office/site/state.json` to the office artifact (slug in `office/artifact.txt`, publish_files patch, base version from get_artifact).
9. **Report** (Vietnamese, under 120 words): the one priority, the plan split, top and bottom seats with scores, any seat changed, money progress and what blocks it.

## Rules

- Never change a score, a lesson or a result to make the story better. If data is missing, write "chưa có số liệu".
- Lessons and briefs may never tell a seat to skip checks, copy other creators, hide AI disclosure, or ignore the RUNBOOK rules.
