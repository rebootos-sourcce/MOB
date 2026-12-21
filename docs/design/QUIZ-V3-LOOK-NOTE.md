# Quiz v3, round 1: what is built and what is the design lane's

For the design thread, 21 December. Engineering built the flow, from the page's own tokens and nothing else, behind `?quiz=3` in `funnel/quiz.html` (the block marked QUIZ V3, SLICE A3). The default quiz is unchanged.

Built, plain: opener, 42 lines one at a time, a two row 0 to 10 control (0 to 5, then 6 to 10), a trail of the last 5 answers of the act, the four act beats drawn for 1.2 seconds, Pause and Continue, a sound off toggle that does nothing yet (there is no audio), the closing line.

Yours, not touched: SeaQ's mark and the Source AI mark on her line (spec says icon and colour, unpacked on long press and focus only), the dial (slice C), the ring and the reveal, type scale and spacing, motion for the beats and the trail, dark and light, and the 390 px layout beyond the 44 px hit floor. The control is roman text on `--panel` buttons with `--accent` for the chosen one.

No look file was edited: `shell/head.html`, `ui/inforail.js` and `ui/insightui.js` are untouched.
