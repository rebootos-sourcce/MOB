# KPIs · how we know it is working

Written 24 December 2026. Level of done: 2. Every target here is a proposal from the build session until Lance sets it. Every number reported against these must be read off a run or a log, never typed from memory.

## The one number

**Hands-on minutes per published minute.** How many minutes of your attention it takes to get one minute of finished video out the door, from pressing Stop to approving the piece.

It is the measure of what he asked for: a system that keeps him in the idea. Everything else explains why this number moves.

| Stage | Proposed target |
| --- | --- |
| Prototype | Measured and written down. No target yet. This is the baseline |
| Demo | Half the Prototype baseline |
| MVP | A quarter of the Prototype baseline, held for four weeks |

How it is measured: the page already stamps every lane completion, every change and every kick-back with a time. Hands-on time is the sum of the stretches where he is the one acting. Add a simple idle cut-off so a walk to the kitchen does not count.

## Flow

| KPI | What it tells us | How it is measured | Proposed target at MVP |
| --- | --- | --- | --- |
| Time from Stop to the review queue | How long the machine takes on its own | Lane time stamps | Under the length of the take |
| Touches per piece | How often he had to use his hands | Count of clicks and typed fields between Stop and approval | Under 10 |
| Spoken share | How much of the driving is by voice | Voice commands over all commands | Over half |
| Stalls | Times Virgil stopped and asked for something it could have known | Log of every stop with its reason | Zero that repeat |
| First-run setup | Minutes from opening the page to the first take | Time stamps | Under 3 on a day after the first |

## Taste, which is what Virgil is for

| KPI | What it tells us | How it is measured | Proposed target at MVP |
| --- | --- | --- | --- |
| Accepted without change, per lane | Whether that lane has learned him | Pieces where he changed nothing the lane made, over pieces it ran | Over 80 percent before a lane is offered for release |
| Kick-back rate | How often the work is wrong enough to send back | Kick-backs over pieces reviewed | Falling week on week, under 1 in 5 |
| Repeat corrections | Whether a correction sticks | The same kind of change made twice after a rule was kept | Zero |
| Rule count per lane | Whether teaching is happening | Rules kept, by lane | Growing early, flat later |

## Craft, measured on the file

| KPI | What it tells us | How it is measured | Proposed target |
| --- | --- | --- | --- |
| Loudness | Sound sits where platforms want it | Integrated loudness of the rendered file | Within 1 unit of the platform target in `tdd/M07` |
| True peak | Nothing clips | Peak of the rendered file | At or under the limit in `tdd/M07` |
| Cut accuracy | Cuts land where they were marked | Rendered length against planned length | Within 2 frames per cut |
| Caption timing | Words appear when spoken | Sampled lines against the sound | Within a quarter second |
| Transcript accuracy | The words are right | Word error rate on a take he corrects by hand once | Under 5 percent on his voice |
| Render speed | Rendering does not hold him up | Length of file over time to render | Faster than playback at Prototype, 4 times at MVP |
| Face exposure | The picture is balanced on him, not on the wall | Brightness measured inside the face area | Inside the band in `tdd/M06` |

## Reliability

| KPI | How it is measured | Proposed target at MVP |
| --- | --- | --- |
| Takes lost | Recordings that did not survive to the library | Zero, ever |
| Sessions without an error | Console errors per session | Over 99 in 100 |
| Posts that went out on time | Scheduled posts sent within 5 minutes of their time | Over 99 in 100 |
| Posts that went out wrong | Wrong file, wrong account, wrong time, or unapproved | Zero, ever |
| Restore proven | A full library restore from a backup file | Done once per month |

## Cost

| KPI | How it is measured | Proposed target |
| --- | --- | --- |
| Model spend per piece | Server log of every model call with its cost | Set with the spending limit |
| Spend against the limit | Month to date over the limit he set | Never over. The server refuses the call |
| Paid calls without his go | Any spend outside what he approved | Zero, ever |

## Audience, tracked and not chased yet

These are read from the platforms once posting is live. They inform the strategy session. They are not targets until he says so, because early numbers on a new channel mostly measure the channel's size.

- Click-through rate on the thumbnail and title.
- How much of the video people watch, and where they leave.
- View-through on shorts.
- Shorts that sent a viewer to the main video. This is the one that tests "in service of".
- Comments answered, and time to answer.
- What the title and thumbnail tests picked.

Reference ranges and what the platforms say they reward are in `research/R6-distribution-and-landscape.md`.

## The three that can stop a release

A lane is offered to him for release only when all three hold for that lane:

1. Accepted without change is over the target for three weeks.
2. No repeat corrections in those weeks.
3. Nothing that lane made has been kicked back in those weeks.

Virgil reports these. It never promotes itself. He gives the word or he does not.
