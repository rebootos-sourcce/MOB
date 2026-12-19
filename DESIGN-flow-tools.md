# DESIGN-flow-tools

The rules for Flow, which is one page of three columns: inputting new on the
left, the ritual in the centre, the accountability tracker on the right. This
file is the extension of `ATUNED-practice-ritual-accountability-trace-graph-TDD.md`
(section 45 there points here), and it is written so that every rule has a
gate, and every gate is named.

The gate is `tests/flowtools.js`. It runs alone with `node tests/flowtools.js`
and it is called from `tests/functional.js`, so a full run holds it through the
same code. Rule 15 fails the run if this list and that file disagree.

## 0. Round 9, 19 December: the approved frame, and what each rule now holds

Ruling 278, the BLACK version of the ritual builder, approved by the owner
("this is approved"), redraws all three columns to the comp
(`docs/design` lookdev `rit9_field.html`, built in `ui/rit9.js`). The three
column split of section 3 stands: inputting new on the left, the ritual in the
centre, the tracker on the right. What sits in each column changed, and the
rules below are read against the new page as follows. Where a rule's subject
left the page, the rule says so and its gate holds what took its place; no
rule was deleted, so FT15's one list still has one gate per rule.

| Rule | Round 9 reading |
|---|---|
| FT3 | The right rail holds one card, Accountability. The Insight section the 29 November rule put above it is not drawn on Ritual (the comp's one card); asked in `docs/design/BUILD_STATUS.md` row 12. |
| FT4, FT12 | The always open builder is the New ritual pop-up: one black press in the left column, a dialog with name (from the library), kind chips, seven day circles, time, how long and where, Cancel and Add to my week. Escape, the scrim and Cancel shut it. On a first visit it already names the practice called for. |
| FT6, FT36 | The tracker is Accountability: SeaQ in its title row, Streak and Missed, Last 30 days in rows of ten, the picked ritual's summary, Kept today. History, Avatar and Success over time are not on it. |
| FT7, FT8, FT9 | Missed is the ringed boxes; today's due rituals are today's cells; Kept today under the summary is the old Done ring, the same writer; Edit opens the pop-up as Edit ritual. |
| FT11 | A release's log lands in the New ritual pop-up, open on Release with what it worked named once. |
| FT14, FT26 | The heads are Accountability and Challenges; every figure, box, block, kind and level track carries its meaning on its press. |
| FT16, FT24, FT27, FT29, FT37 | What is called for is the left rail's Rituals rows: a row's name opens the same pop-up, its + is the old Add, Save and Dismiss are in the pop-up, a saved practice is a row, Bring back dismissed returns the rest. A release schedule's call is the Releases section's. The If I miss offer rides the challenge's row. |
| FT17, FT30, FT34, FT35 | The centre is the room under the three challenge tiles and the week grid of blocks: Sunday first, today's pill, time rows, every block drawn, the two arrows the whole control. |
| FT18 | The avatar panel left the page. CQ carries the avatar's growth here: the left rail opens on it and the room is coloured by it. |
| FT19 | No goal tile on the comp. The goal's pop-up is held as the bank draws it, with no route on the page; asked in row 12. |
| FT20 | No Keep or delete card. What is ending says so in its block's pop-up, where Delete is; nothing offers Keep a week more; asked in row 12. |
| FT21, FT32 | Last 30 days is the one span, thirty boxes ending today; Success over time and its ten spans are not on the page. |
| FT22, FT28 | No History and no marks on the page. An ended ritual starts again through New ritual; the ladder still earns marks, read on the Avatar page. |
| FT23 | The room is the Body page's renderer drawn still, one frame a paint, so nothing loops at rest. |
| FT31 | The three challenges are the Compass's three laws in their own flat colours, not saboteurs (`ritChallengeSab` is kept, retired). |

## 1. What was ruled, and it has been ruled three times

His words, round QF, 2 October, verbatim and not paraphrased:

> "And if you'll notice, we're re-merging the knowledge base and the
> accountability tracker. Left menu will be for inputting new. Right side of
> the menu is for the accountability tracker. Center piece is for the ritual."

Read as four things, and the reading is stated so it can be corrected:

1. Flow is one page again, not two. Accountability stops being a tool set with
   a door of its own and becomes a column of the Ritual page.
2. The left column comes back, with a job: inputting new. That is the builder,
   closed to one press and seven tags until it is wanted.
3. The centre is the ritual and nothing else: the chain from story to work,
   and the Active list.
4. The right column is the accountability tracker: what is due, what was done,
   what was missed, and the record.

**This reverses round PO on both counts, and the churn is the record.** Round
JQ, 27 September: "attach the accountability tracker to it", so it was built
inside the Ritual page. Round PO, 2 October: "get rid of the left and right
menu. Actually, sorry. Move the new ritual to the right menu. And you're
supposed to move accountability to its own tool set", so the left column went,
the builder went right, and Accountability got a door. Round QF, the same day,
is the shape above. Nothing about the previous rounds was wrong when it was
built, and the integers did not move through any of it.

**What the one sentence in it does not settle, and it is named rather than
guessed.** "Re-merging the knowledge base and the accountability tracker" names
two things, and only one of them has a column in the three he then listed. The
accountability tracker is merged, in full. The Knowledge tab, integer 6 in
Embody, is left where it is: what it holds is the universal laws, the seats,
the cards, the gates, the archetypes, the domains, the masks, moral integrity,
the saboteurs, the child emotions and the fetters, and none of those is a
ritual, an input or a record of days. Dissolving a reference surface into this
page on one clause would cost more to undo than to leave. It is the one open
question in the round and it is written down open.

## 2. Where the repo already said something, and which way it was followed

| Where | What it said | What was done |
|---|---|---|
| `engine/core.js`, the note at `TAB.RITUAL` | "the accountability tracker built inside it rather than beside it" | True again, by his own word of round QF. Both earlier notes are kept beside the new one. |
| `DESIGN-flow-tools.md` at round PO | "Flow has no left column" | Superseded. The left column has a job now, which is the thing it did not have then. |
| `CLAUDE.md`, never renumber TAB | Integers are identity | Followed. Accountability is still 14. It lost its door and kept its integer, through `TABFOLD`. |
| `CLAUDE.md`, a tab host that carries a folded surface cannot also be one | Fold deletes the child | Followed, and it is the reason the tracker is drawn into the right rail and not into a host inside `#rit`. The rails are siblings of the stage, so the stage's own paint cannot reach them. |
| `CLAUDE.md`, Analytics and Games | A folded surface keeps its integer and its renderer and loses its door | Followed exactly. `acctRender` kept its body and became `acctSideHtml`; nothing about what it reads changed. |
| `ui/ui.js`, "the field left panel starts closed" | The left column starts shut | Followed where it was ruled, which is the Field. Flow's left column has its own store key and defaults open, because a menu that arrives shut is a control hidden with no affordance. |
| round PE, "all information is on the right hand side" | The right rail is where detail lives | Followed. The tracker is detail about the ritual and it is on the right. |

## 3. The three columns

| | Inputting new (`#flownew`) | The ritual (`#rit`) | The tracker (`#flowrail`) |
|---|---|---|---|
| Question it answers | What shall I start? | What am I doing, and is it working? | Did I do it? |
| Holds | New ritual closed to one press and seven tags, and Suggested; open, the builder | Six cards, round QN: Ritual to avatar, Ongoing goal, Active today, Did it work, Keep or delete, Practice analytics (the chain is inside it) | Due today, the Thirty day loop, Done, Missed, History, the Record |
| Reads | `PRACTICE`, `ritFor`, the Avatar page's queue `avRituals`, the bank's `relQueueOf` | plans, the record, `avCycles`, `avRows`, `ritBecoming`, `ladderRead.next`, the snapshot history, `compute().loaded` | plans, the record, the ladder |
| Writes | start, edit, move, stop, delete a ritual; start a suggested one; the timer | mark a day done; the timer; a release schedule; keep a week more; delete and put back | mark a day done or take it off; delete an entry and put it back; back in rotation |
| Files | `ui/ritual.js`, `ui/ritstage.js` | `ui/ritual.js`, `ui/ritstage.js` | `ui/accountability.js`, written by `ritRender` |

All three are painted by `ritRender` on every paint, because a column written
only on some paths is a column that goes stale.

## 4. The rules

Each rule is a sentence a gate can fail. The `Gate:` line names the check by
the prefix it opens its message with.

### FT1. Flow is one page with one door, and Accountability keeps its integer.

`TABDEF` carries `TAB.RITUAL` alone with `sec:'flow'`, and the markup carries
one button in the Flow group. `TAB.ACCOUNT` is still 14, no integer is shared,
and `TABFOLD` maps it onto `TAB.RITUAL`, so `TABREAL` answers Ritual and
`SECOF` still answers flow. A tab stored by anybody who used Accountability
while it had a door still resolves to the surface that carries it. Any code
that needs a tab's entry reads it by `.k`, never by position.

Gate: `tests/flowtools.js`, messages beginning `FT1:`. Also `tests/engine.js` and
`tests/functional.js`, which hold the whole TAB table to its values.

### FT2. All three columns are drawn, each holds the thing it is for, and they never overlap.

At 1600 the three sit side by side in the order input, ritual, tracker. At 390
they stack, and the order is the ritual, then the tracker, then inputting new.
No rail section (`.lsec`) is visible on either side.

Gate: `tests/flowtools.js`, `FT2:`.

### FT3. Each rail holds exactly one panel on Flow, and both go away off Flow.

The one visible child of the left panel, apart from its fold control, is
`#flownew`; of the right panel, `#flowrail`. Root Energetics, Awareness, Child
emotions, the Matrix, the Energetic Summary, the Reading, Selection, Running,
Moral integrity and Run a release are not drawn here. Off Flow both menus are
shut and empty and both rails have their sections back. The child selector
hides the rest, so a section added to either rail later does not turn up here.

Gate: `tests/flowtools.js`, `FT3:`.

### FT4. Inputting new is the left column, and only there.

Closed, it is one press and the seven tags. Pressing it opens the builder in
the same place: tags, steps, timer, how often, days, when, where, how long,
Start. No builder control, tag, field or Start is on the stage or in the right
column. The Active list stays on the stage. While the builder is holding
something the body carries `ritbuild`, which is what brings the column to the
front on a phone.

SV16, 5 November, his words over an annotated screenshot: "when I hit new
ritual, I want its default state to be open and accessible ... These tags at
the bottom don't do anything because I'm creating the ritual. Doesn't matter
what I select as a tag." There is no closed state now. The builder is the
column's resting state, opened with no press: steps, timer, how often, days,
when, where, how long, Start. Neither row of seat tags is drawn, the closed
card's "Start from a tag" or the builder's own Tags: a tag only put on the
draft the practice its seat calls for, and every one of those is already a
tile. A plan keeps its tags field, and an edit carries an older plan's tags
through untouched. Cancel is drawn once the builder holds something, empties
it, and leaves it open. `ritbuild` still means holding something.

Gate: `tests/flowtools.js`, `FT4:`.

### FT5. The Ritual stage holds no tracker.

Due today, the streak and its figures, the earned marks, Missed and the Record
month are the right column's and none of them is drawn on the stage. Round QN
put reads on the stage (the six cards of FT17), and none of them is a tracker
part under another name: the avatar's cycles, the next mark, before and after,
and kept days by seat are reads of what the practice did. The one press the
stage shares with the tracker is still the ring on an Active row that marks
today done. Round QX put his "success win ... over a period of a year" in the
centre, as Success over time, and a week and a month of goals in the Goals
card: both carry figures and a key of their own, and both are reads over a
span he picks, not the tracker's parts, so this rule does not count them and
FT30 and FT32 hold them. Due today, the streak, the earned marks shelf,
Missed and the Record month are still the right column's alone.

SV16 put the week at the top of the centre, his "the center panel ... like
a calendar. A weekly calendar." It draws the plans on their days with a key
saying what each fill means, which is the centre's job by his ruling and not
a tracker part, so this rule does not count it and FT34 holds it.

Gate: `tests/flowtools.js`, `FT5:`.

### FT6. The tracker is the right column, in one order, with no door and no host of its own.

`setTab(TAB.ACCOUNT)` lands on the Ritual page, the Flow group has no button
for 14, and there is no `#acct` in the document. The right column holds Due
today, the Thirty day loop, Done, Missed, History and the Record, in that order, on a
blank profile and a loaded one.

SV16, his words: "Ongoing goals, and ritual to avatar move that to the
right menu." Both cards are drawn into this column, after the Record and in
that order, unchanged inside. After and not among: he ruled Accountability
stays as it is, so its parts keep their order and place.

SV19, 5 November, his words on the live page: "Get rid of the section that
says marks. Get rid of the text that says 30-day loop ... Get rid of the
missed section. Get rid of the history on the right-hand side. There should
be a button and if I press it, it shows me the history on my right-hand
menu ... Ongoing goals should be in the center." So the column at rest is the
thirty days, headed by their month and not by Thirty day loop, a History
press shut, and Avatar, the card that read Ritual to avatar ("just have
avatar"). Done, Missed and the Marks shelf are not cards. History keeps one
label, says open and shut in `aria-expanded`, and opens the rituals (headed
Rituals) and the Record under itself in the same column. The Ongoing goal is
in the centre (FT17). The streak is the head's first row (FT36).

Gate: `tests/flowtools.js`, `FT6:`; `tools/monitor.js`, which walks every
surface `TABDEF` names at both widths and exits non zero on an empty one;
`tests/design.js`, whose tap floor sweep walks every `TABDEF` tab.

### FT7. The tracker reads three things and invents nothing.

It reads the plans, the record (`CURP.rituals`) and the ladder (`ladderRead`).
A number printed is a count of days or minutes taken off those. Missed days are
counted over the last 14 days (`ACCT_SPAN`) for a ritual that is still active,
on the days it was due, with no entry marked done, and the count is the same
one the month draws as dashed rings. A ritual kept on one weekday is not missed
on the others. Most missed is first. Edit is offered at `PR_MISS_AT` misses or
more, the engine's own constant, and below that a miss is only counted. The
streak is the ladder's, so this column cannot disagree with the Summary. No
score and no rate anywhere on the page. A percent appears in one place only,
round QS, 3 October, on his words "a UI element that's tied to the system to
show the percent complete": the pill of a percent complete badge (FT25), and
nowhere in running text, where the only word for it is "percent complete". The gate works the expected
counts out from the days and the entries and does not ask the page's own
function.

SV17, 5 November: a ritual's pill is a count now, the days kept (FT25),
because the tracker's own rule above already said no percent on
this page. What is due today is no longer a card in this column: it is
today's column of the week (FT35), and the gate reads it there.

SV19: the Missed card is gone, and with it the per ritual count over 14 days
and its Edit. The one Missed figure is the streak strip's (FT36): a day in
the thirty that a plan covered and on which nothing was marked done, which is
exactly the dashed cubes under it, so the number and the picture cannot
disagree. It replaced a count that called a day missed when any one ritual on
it was missed, which put 10 in the strip beside Success over time's 7 for the
same days. Kept rides on the streak's press beside Best. Edit is on the
ritual's own row and in its sash's sheet.

Gate: `tests/flowtools.js`, `FT7:`.

### FT8. Empty states say what is empty and offer the one press, never a second builder.

Nothing active: the builder is open in the left column, its resting state
since SV16, and the tracker offers no second press to it. Due today carried
that press until SV17 and went with the card. Missed says "Nothing to miss
yet". The streak reads a real 0 as
the house dash. The tracker carries no Start and no field of its own, and it
names no column by its side, because on a phone the columns stack and neither
of them is on a side.

Gate: `tests/flowtools.js`, `FT8:`.

### FT9. Every write goes through the one writer, and says how it went.

Marking a day done, taking it off, deleting an entry and putting it back are
`ritWrite`. SV17: the day's Done ring is in the sheet a sash on the week
opens, the same `ritLog` press Due today carried, and the sheet redraws from
the record after it. Success says Done or Taken off through `status()`. A save that fails
says "Could not save that. Nothing changed.", keeps nothing, and leaves the ring
open. A worked example is refused by name, and the page says once, in the
centre, that nothing there is saved. Edit on a missed ritual opens that ritual
in the left column and never leaves the page.

Gate: `tests/flowtools.js`, `FT9:`.

### FT10. Add to my ritual on the Compass teacher panel still lands, and the ritual shows in two columns at once.

The button writes the plan through `ritStartPlan`, says Added, and the ritual
is on the centre's Active list (as "Toward" the teacher) and in today's
column of the week, on one screen. Until SV17 the second place was the
tracker's Due today.

Gate: `tests/flowtools.js`, `FT10:`; `tests/functional.js`, the group named "a
teacher on the compass opens the behaviour complex and adds a starter ritual".

### FT11. A caller off Flow goes to Flow, and a ritual write off Flow paints nothing.

The release, the avatar's queue, the Summary and the Compass reach the ritual
through `ritOpen`. The builder lives in a column that exists on Flow only, so
`ritOpen` off the tab goes to the tab with the log or the queue already in the
builder. A ritual write while the Compass is showing does not draw a ritual
over it, in any of the three columns.

Gate: `tests/flowtools.js`, `FT11:`.

### FT12. Both widths hold: inside the screen, no sideways scroll, the builder's week fits.

At 1600 and at 390 every column is inside the viewport, the page does not
scroll sideways, and the builder's seven day row, seven presses of the 44 pixel
floor, sits inside the left column. Both side columns are 400 wide for that
reason: the week on the left and the month's seven days on the right are the
same floor, and 360 was tried first and cut the seventh day off, which a shot
caught and a number in a stylesheet would not have.

Gate: `tests/flowtools.js`, `FT12:`; `tests/design.js` gate 8, the tap floor.

### FT13. Both folds are the person's and still work.

Shutting either column on Flow shuts its menu to the one control that opens it
again, and opening it brings the menu back. Nothing forces either open: it is
their arrangement of the screen. The left column's default on Flow is open,
under its own store key, because his ruling that it starts shut names the
Field, where the column is a rail of readings, and here it is the menu the page
is for.

Gate: `tests/flowtools.js`, `FT13:`.

### FT14. Every heading says what it means, in the same place.

Each of the three columns names its job and says in a sentence what it is. Due
today, Done, Missed, Record and Active today each carry a sentence. Since round
QS the sentence is on the heading's press and not under it (FT26): his words,
"more show less tell if you want tell you press on something to get
information".
Streak, Best, Kept and Practised are explained under the figures. The rings on
the month are explained under the key. This is the owner's unpack rule of 2
October (`CLAUDE.md`, "UNPACK EVERY SYMBOL").

SV16: the centre's cards are Week and Today, words a person has before they
open the product, and neither carries a line, on his "get rid of all the
second third tier text". What the week's fills mean is its key, in the same
place. Ritual to avatar and Ongoing goal took their sentences to the right
menu.

Gate: `tests/flowtools.js`, `FT14:`; `python3 .claude/skills/atuned-voice/check.py
--objections` for the voice.

### FT15. The rules and the gates are one list.

Every `### FTn.` in this file has a `Gate:` line naming `tests/flowtools.js`,
every `FTn:` check in that file has a rule here, and the practice TDD links this
file and names the gate.

Gate: `tests/flowtools.js`, `FT15:`.

### FT16. Inputting new lists every ritual suggested, and each one is a real read.

Round QN, his words: "on the left hand side ... I not only want the input there
but I want all the suggested ones that have come from the sniffer." The left
column holds the input, New ritual and the seven tags or the builder they
open, and Suggested under it (FT24 says when). The sniffer
(`engine/sourceai.js`) suggests nothing itself, so Suggested lists the three
reads that already turn the sniffer's seat reading into a practice: the
practice the seat carrying the most calls for (`ritFor`, which was the chain's
own Start and moved here), the Avatar page's own queue (`avRituals`: each
avatar story's bad day line goes through `readSeat`, the seat carries a load,
and the seat names its practice), and the heaviest held place at each seat as
a release schedule (`relQueueOf`). One card per practice, each reason on its
own line, the seat as its tag. The becoming's seat is the Ongoing goal card's,
so the bank offers nothing at that seat. Start for a week goes through
`ritStartPlan`, says so, and the card leaves the list. The chain carries no
Start. Achievements do not exist yet, so nothing on the page names one: the
link point is the row `ritSuggest` returns, named in `ui/ritstage.js`.

Gate: `tests/flowtools.js`, `FT16:`.

### FT17. The centre is six cards in his slots.

Round QN: "ideally this would be about six stack tall my upper right would be my
ongoing goal challenge the middle would be my active challenge and then my top
left would be Ritual to avatar." At 1600, Ritual to avatar is top left and
Ongoing goal top right on one row; Goals is the middle, across both;
Did it work and Keep or delete share the row under it; Success over time is
last, across both. At 390 they stack in that order. Round QX renamed two of
the six on his words, "my complete list of daily, weekly, monthly goals, and
my success win": Active today is now the Today of Goals (his "active
challenge", the Active list unchanged inside it), and Practice analytics is
Success over time, its thirty day charts now drawn for whichever span he
picks.

SV16 made it five: the week across both columns at the top, Today under it
where Goals was (the same rituals, affirmations and challenges, without the
switch), then Did it work beside Keep or delete, Success over time last.

SV19 made it one column: Week, Today, Ongoing goal, Did it work, Keep or
delete, Success over time, every card full width and stacked. The Ongoing
goal is back on his "Ongoing goals should be in the center", which reverses
SV16's "move that to the right menu", on his current word. Did it work and
Keep or delete are stacked on his "I want these stacked". Keep or delete is
drawn only while a ritual is in its last three days, or to offer Put back.
Ritual to avatar and Ongoing goal are in the right menu (FT6). The grid keeps
the class `rv-six`, because the gates, the shot tool and the phone order find
the stage by it. On a phone it is one column in that order.

DID IT WORK IS CUT AND ONGOING GOAL IS NAMED GOAL, 21 November, his words:
"The did it work, remove that and the text underneath" and "Change ongoing
goal to just goal." The centre is five cards now: Week, Today, Goal, Keep or
delete, Success over time. The two reads Did it work made (a ritual's kept
and missed days, and the held places before it started against now) are not
lost: Keep or delete's own row still carries kept days, and Success over
time's own Held places line still carries the before-and-after read, both
through the classes Did it work first drew (`ui/ritstage.js`). Only the card
and its sentence are gone.

Gate: `tests/flowtools.js`, `FT17:`.

### FT18. Ritual to avatar reads the Avatar page's own cycle and the seats it is feeding.

The days kept are `avCycles`, the read the Avatar page draws its Cycles from,
so the two pages cannot disagree: distinct days with a ritual marked done.
Three rings, one a cycle, each cut in three turns of seven days, and a full
cycle takes a tick. Round QS put the avatar's own percent complete beside them
as the hero, `avState().overall`, the figure the Avatar page draws round its
core, in `cr()` at its hero size. Under them, each seat an avatar story sits at
is a tile, a `crBadge` with the Avatar page's own mark for that area (`AV_IC`)
and the area's percent complete as its ring; its press says the line the
person wrote and which active ritual is kept at that seat, or that none is.

SV16: the card is in the right menu, FT6. What it reads and draws is
unchanged.

Gate: `tests/flowtools.js`, `FT18:`.

### FT19. The ongoing goal is the avatar's own line, the place held in its way, and the next mark.

The becoming is the newest avatar line whose seat holds a place at four or
more, quoted and never paraphrased, with that place named and a schedule for
it offered once (A week, Two weeks). Once scheduled it says so and offers
nothing. The next mark is the ladder's own (`ladderRead`) and is on this card
only; the right column keeps the marks already earned.

SV16: the card is in the right menu, FT6. What it reads and draws is
unchanged.

Gate: `tests/flowtools.js`, `FT19:`.

### FT20. Keep or delete says what is ending and offers the decision at the end.

Keep or delete lists a ritual in its last three days. Keep runs it a week
more through the one writer; Delete takes it off with Put back offered in the
same card. A ritual with no end never comes here.

DID IT WORK IS CUT, 21 November (FT17 above has his words). The card this
rule used to describe alongside Keep or delete, a ritual's kept and missed
days from its third day and the held places before it started against the
field now, is gone; the row it shared a heading with is not.

Gate: `tests/flowtools.js`, `FT20:`.

### FT21. The thirty day loop is the record of thirty days, and the figures over it are counts.

Round QS, his words: "the accountability should have the 30 days of cubes
showing my progression and my achievements and badges and whatnot attached to
it". Thirty cubes, one a day. Round QX, "the whole thing should look
effectively like a calendar", made them one: the columns are the days of the
week, Monday first under their letters; each cube carries its date and the
first of a month its month; the month or months are named over the grid; and
the rest of this week is drawn ahead of today, so a ritual set for Tuesday,
Thursday and Saturday shows on the days still to come. A day ahead is never
counted and never a miss. A cube is done, planned, missed or empty off `ritDaySegs`, the month's own
read, so the cubes and the month cannot disagree; a done cube carries the seat
colour of every ritual kept on it. The figures over the cubes are days kept,
days missed and minutes in those thirty, never a rate. The cubes replace round
QN's ring: one read, one drawing of it. Each cube's press says its day.

SV19: the card is headed by its month or months, where Thirty day loop was,
and the figures over the cubes moved to the streak strip (FT36).

Gate: `tests/flowtools.js`, `FT21:`.

### FT22. History is one card per ritual run, and one that ended goes back in rotation with one press.

Read off the plans and the record and no third store, grouped by the steps a
ritual carries. Active cards say Active. An ended one offers Back in rotation,
which starts it again from today through `ritStartPlan`, for the span it ran
last, and says so. The Record list no longer carries Ended rows and Again,
which were the same choice under a second name.

Gate: `tests/flowtools.js`, `FT22:`.

### FT23. Alive at rest, and still for a person who asked for stillness.

Behind the stage, one soft pool per seat holding charge, at the seat's angle
on the Avatar ring, breathing on the product's own breath; with nothing held,
one quiet pool. The readings draw in once when the page is arrived at and not
on every press. Under `prefers-reduced-motion` no animation runs on the page.

Gate: `tests/flowtools.js`, `FT23:`.

### FT24. Suggested is there with the input, on a first visit too, and says each choice once.

Found by walking the built page as Angela, Derek and James rather than by
reading it. The first cut of round QN wrote the left column as the builder or
Suggested, never both, and the builder opened itself whenever nothing was
active, a rule from round JQ written when the builder was the only place the
called practice had a Start. So a person with nothing running, the one who
most needs a suggestion, was shown none. His words ask for both.

The builder no longer opens itself. Suggested sits under the input whether the
builder is shut or open, and goes only while an existing ritual is being
edited, a different job, where a Start would leave the edit half done. A
practice already picked in the builder's draft is not offered again beneath
it. The same practice at the same seat is one card: walking James, the sacral
carried the most charge and held envy, and The Somatic Truth Check was offered
twice at the sacral. The held place is the more particular reason, so the card
already there takes it as a second line and its Start sets the release
schedule for that place.

Measured 3 October on a first visit at 1600, the left column's controls on
screen at once: 28 with the builder open on its own and no suggestion shown,
for Angela, James and a blank profile alike; after, 10 for Angela and the blank
profile and 12 for James, with every suggestion visible.

SV16 renamed the list Called for and opened the builder by default (FT4).
The heading is the narrative director's ruling, from his words "those aren't
suggested, those are pulled from your ritual selectors, it's the stuff it
picks up based off your story": called for is the house's word for a practice
a seat asks for, and From your story was not true of every card. The empty
lines are "Nothing called for yet. Record a story to fill it." and "Nothing
else called for. Each one is added, saved or dismissed." On a blank profile
nothing has called for anything, so the field's old card ("Nothing is read
yet, so this is the lightest place to start.") is not in the list. That
practice is the open builder's first tile, without the words called for. A
practice picked in the builder is still not offered again under it, and a
release schedule for a place still is.

Gate: `tests/flowtools.js`, `FT24:`.

### FT25. A ritual is a symbol carrying its days kept.

SV17, 5 November: the pill is a count, the days kept, and the ring fills no
share. Not kept of set: that is a count against a total, his objection CO-05,
and the days set stay in the tooltip's figure line. The house rule at the head of `ui/accountability.js` is
no percent, no score and no rate on this page, and the no end branch already
printed a plain count, so both branches now read the same way. What follows
is the round QS rule this amends, kept for the record.

Every ritual row, in Active today and in Due today, carries a `crBadge`: its
seat's mark (`SEATGLYPH`) inside, a ring in its seat's colour, the figure in a
pill. The ring is percent complete: days kept over the days its span is set
for, `ritPct`, which only fills. A ritual with no end has nothing to complete,
so its ring is empty and the pill is the days kept. The seat tag is the badge
now, so a row prints no seat word; a second seat is a second mark. The badge's
press says what the ring and the pill are, with the figure and what it is out
of. The gate works the expected percent out from the days and the span.

Gate: `tests/flowtools.js`, `FT25:`.

### FT26. The tell is on the press.

His words, round QS: "more show less tell if you want tell you press on
something to get information". The first sentence of every part moves onto its
heading, which becomes a carrier for the one tooltip (`ui/tip.js`): the shape
the unpack gate already accepts, the term inside a carrier whose tooltip is
its sentence. The sentence stays in the document, folded. A second sentence
that is advice tied to a state stays where the state is.

Gate: `tests/flowtools.js`, `FT26:`.

### FT27. A suggestion wears its seat's colour and its seat's or pattern's mark.

His words, round QS: "the cards that come from the ritual builder they should
be colorized and related to the color of the chakra or fetter with their
symbol." Each Suggested card takes its seat's colour (`seatCol`) as a wash and
an edge. Its mark is a `crBadge`: for a release schedule, the held place's
pattern, the fetter's own mark from `CHILD`, with that place's charge as the
ring (`crbNode`'s shape); otherwise the seat's mark from `SEATGLYPH`, with the
heaviest place held at that seat as the ring. The mark is the press that opens
the reasons in place. Each seat tag carries the seat's mark beside its name.
The active rituals wear their seat as a wash too.

Gate: `tests/flowtools.js`, `FT27:`.

### FT28. The marks are attached to the days that earned them.

The marks are the ladder's (`engine/ladder.js`), with round QS's slice 0 of the
points and achievements TDD: First run reads a ritual marked done, Seven,
Thirty and Ninety days read days practised and not a strict row, and Every
track run and Came back are new. `markDays` dates each earned practice mark off
the record. A mark whose day is in the thirty is pinned on that cube; every
earned mark was on a shelf under the cubes until SV19, when he struck it: "Get
rid of the section that says marks." The pins stay. Only earned marks: the next is the Ongoing goal card's, and the
rest are never listed.

Gate: `tests/flowtools.js`, `FT28:`.

### FT29. A suggestion says what it is, what it is for and your record with it, and takes three answers.

Round QX, his words: "The ones on the left add a text description. And the
success of what it leads to ... allow me to add them to my daily practice or
bank them to my vault or dismiss." At rest each card shows the practice's own
line from the library, what it is for (the coherent opposite of the pattern
held at its place, CHILD's opp, only when a held place gives it one), and the
person's own record with that practice: days kept, or Not tried yet. No rate
is shown, because no measure of how well a practice works exists anywhere in
the engine, for anyone; a made up one would be the status lie. Three answers,
each 44 by 44: Add to daily practice (the old Start for a week), Save for
later, and Dismiss. Save for later is his "bank to my vault": Bank and Vault
already mean the imprints held and what has been released, so the saved
shelf has its own name. Dismiss offers Put back in place, and Bring back
dismissed at the foot returns them all. Both are kept beside the record under
`atuned-ritual-more`, refused on a worked example by name.

SV16, his words: "For the suggested, I want flat solid color background.
And instead of saying things like 2 min a day, just do 2 minutes. Instead of
add to daily practice, just add to practice. Instead of saying save for later,
just do save." Each card is one opaque fill mixed from its seat colour, with
nothing outlined: the card, its chips, its seat tags and its buttons lose
their borders, the Punch lighting's own idiom for solid. The minutes read as
minutes, and the answers are Add to practice, Save and Dismiss. The shelf is
Saved, ruled by the narrative director: everything on it is for later, and a
press called Save beside a shelf called Saved for later is one act in two
wordings.

Gate: `tests/flowtools.js`, `FT29:`.

### FT30. Goals is today, this week and this month.

His words: "my complete list of daily, weekly, monthly goals". Today is the
Active list, three affirmations and the challenges, each with a ring pressed
once done today and pressed again to take it off. A said affirmation or a done
challenge is not a kept ritual day: the record, the streak, the avatar's
cycles and the thirty day loop do not move. This week is a calendar week,
Monday first with each date, one row per active ritual drawn on the days it is
set for: his "Tuesday, Thursday, Saturday" shows on those three days and no
other. This month is each active ritual with where its span ends, and the
month's counts.

Round RB, his words: "The center area of the ritual does not look like a
calendar of what's running this week. It should." So Goals opens on This week
whenever a ritual is running, with today's date in a filled chip and today's
cells ringed, and on Today when nothing is running, because an empty week
draws nothing and Today carries the press that starts one. A view pressed is
kept.

SV16 took the switch off. The week is the centre's first card (FT34) and
Today is its own card under it, carrying exactly what the switch's Today
carried: the Active list, the affirmations and the challenges. This month
went with the switch; its counts are Success over time's one month. The
seven day walk below still holds both: Today's rows on each weekday, and the
Tuesday, Thursday and Saturday ritual under those three days of the week and
no other.

Gate: `tests/flowtools.js`, `FT30:`.

### FT31. The affirmations and the challenges are real content and say where they came from.

His words: "I should see three. Daily affirmations. Three challenges." An
affirmation is the person's own avatar line first, newest first, then one line
per pattern held at four or more from `AFFIRM` (engine/data/affirm.js), each
said as the coherent opposite of that pattern. A challenge is a named
saboteur's own intervention from `SABDEF`, heaviest first; an inferred one
(seat and agent noun, "the Root Mourner") takes its fetter's line from
`CHALLENGE`, and says it is inferred; then a place held. Fewer than three is
said, never padded. Every one of the nine axes has both lines, first draft and
his to change, and none carries a dash.

Gate: `tests/flowtools.js`, `FT31:`.

### FT32. Success over time is his ten spans, counted off the record, and honest before it starts.

His words: "my success win in my accountability tracker that I can look at
over a period of a year, broken up into a year, six months, three months, two
months, one month, two weeks, one week. Five days, three days, one day." Ten
spans in his order. The figures are days kept, days missed, minutes and marks
earned in the span, counts and never a grade. The span is drawn a day a
square: a calendar of weeks for two months or less, and a year folded weeks to
columns past that. A span that reaches back before the record starts draws
those days blank, says how many, and counts none of them missed. A person with
no record is told so.

Gate: `tests/flowtools.js`, `FT32:`.

### FT33. A worked example runs rituals, and the page reads them.

His words, round RB: "For profiles, I want these rituals to have different
configurations for the profile so I can see how it actually looks when it's
being utilized." Every example opened this page on zero plans and zero days.
`engine/ritex.js` writes each example's plans and day log in the shapes
ritStartPlan and ritMarkOn write, every day through the boundary's vRitual,
in memory only, and each example keeps the shape `engine/pracex.js` gives it
on the practitioner page. The page's own kept and missed count for every plan
is the engine's, the centre opens on the week with every running ritual in
it, and an example with no row (James, Gordon, Rosa) still opens on nothing.

SV16: the week is always drawn, so opening on the week is every running
ritual found under a day of this week it covers. A record with nothing
running draws seven empty days, each the house dash.

Gate: `tests/flowtools.js`, `FT33:`.

### FT34. The centre is a week a person can cycle through, and every day carries its own rituals.

SV16, his words: "I'm at the center panel to look at, like a calendar. A
weekly calendar. All 7 days. I can cycle through. Underneath it, every day
shows me which rituals I need to do." The week is seven day columns, Monday
first, each with its weekday and date, today ringed with its date in the
accent chip. Under each date are the rituals that day carries, by name, in
their seat's colour: done is filled, planned is outlined, missed is the
dashed outline every calendar on the page uses for a miss. The read is
ritDaySegs, the one the Record's month draws, so the two calendars cannot
disagree about a day: the record first, then every plan that covered the
day, so a ritual that ended or was stopped still shows on the days it ran. A
day with nothing on it is the house dash. The arrows go back to the week the
record starts and forward four weeks, because every span the builder offers
ends within two weeks except No end, which only repeats. This week is
offered only while away. The week is page state: leaving Flow and coming back
opens on this week. Under 640 of stage each day is a row, date at the left
and its rituals beside it, because seven named columns on a phone are a word
a line.

SV17: a day's rituals are sashes now (FT35), so a ritual is read off a sash's
`data-nm` and its state off its class, and a day past three carries the rest
on its +N as `data-more`. Nothing about which rituals a day carries moved.

Gate: `tests/flowtools.js`, `FT34:`.

### FT35. A day's rituals are sashes, and a sash opens the ritual in the sheet.

SV17, 5 November. His reaction to the SV16 week: too much text, it does not
look like a calendar, nothing leads the eye, and the two pole bar he has
asked for three times is missing from the page. A ritual on a day is one
button at least 44 by 44, filled in `ritCol`, with its seat's `SEATGLYPH`
mark inside and no word; no seat draws no mark. Its name and state are its
accessible name and tooltip, `RIT_DAY_SAY`'s word. Done is filled, planned is
the faint tint outlined, missed is the dashed edge. Every day cell is one
height, three sashes and two gaps, empty or full, staggered six pixels a sash
at desktop width and side by side in a row under 640. A day past three draws
two sashes and a +N, which opens the day's list. On the week that holds
today the other days' sashes sit back. The whole week is on the first screen
at 1600 by 1000 and at 390 by 844.

A sash opens `sheetOpen`, the product's one sheet: the ritual's mark and
name with the day and its state; the two pole bar, `fetBar` in
`ui/component.js`, the bar the Insight cascade draws, only when the ritual is
a release schedule whose address names a `CHILD` pattern, and never for a
ritual with no real opposite; the days kept as a count, with the days left
for a ritual that has an end; each step, what the
practice is (`p.d`, which left the builder's big tile) and how it is done;
Done for today and yesterday, the two days `ritLog` takes; Edit while it
runs; Delete. Due today went from the right column, and the three lines that
told a person how to press a ring went from the page. More practices keeps
one label and says open and shut in `aria-expanded`.

SV19: the head of each day, its weekday and date, is a press at the tap
floor that opens that day in the sheet, every ritual on it each opening its
own sheet, or Nothing set. Opened, More practices lists every practice one
to a row, the column's width, and no tile says called for.

Gate: `tests/flowtools.js`, `FT35:`.

### FT36. The streak is the top right of the page, and Accountability sits under it.

SV19, 5 November, his words: "Where it says streak missed, make the symbolic
icons, the streak should be in the upper right hand side. Move the streak to
the upper right hand side and then accountability will be underneath that."
The right menu's head carries the streak strip as its first row, above the
name Accountability, on the row the fold control ends: Streak, Missed,
Practised and, since 18 November, Marks, each a mark (ring, not fill) and its
figure with its unit, on one
row at 1600 and at 390, each at least 44 tall. The word is the mark's
accessible name and the tooltip's title and is never printed. Streak is the
ladder's; Best and Kept ride on its press. Missed is FT7's. Practised is the
ladder's minutes. Marks is the ladder's marks earned in the last thirty days,
the cubes' own span: his 18 November reason for cutting the figures row under
Success over time was "you already have that in the upper right-hand panel",
and for marks it was not true until this chip. A zero is the house dash. The strip replaces the Done card's
180 pixel ring.

Gate: `tests/flowtools.js`, `FT36:`.

### FT37. One Called for card, one pop-up, one writer, and the week takes a drop.

20 November, `ui/ritbank.js`. The Called for card is `ritBankCard`, so the
Path and Avatar seats draw the same card and call the same writer. Its name is
a press that opens the pop-up, from a click, a tap or the keyboard. The
pop-up's When is seven days, Every day, Weekdays, Any time or a time, and
Once, A week, Two weeks or No end, every press at the tap floor at 1600 and at
390.

Add joins: a practice put on Tuesday and then on Thursday keeps both days, the
defect where the second start replaced the first. A time is HH:MM, 00:00 to
23:59; 24:00 and 7:5 are refused by name, nothing is written, and the pop-up
keeps what was chosen. A day set Once on a running plan rides its `ex` list, so
it is that one day and not every such weekday.

A card, or a block on the week, dragged onto a day ahead writes that one day
and opens the same pop-up on Once. Released on nothing, or on a day gone, the
ghost goes and nothing is written. The drag is pointer events, so a finger can
drag from a card's mark or a block; that route is held here only at 1600 with a
mouse, and a real phone has to be tried by hand. The keyboard route is the
pop-up.

Source AI's own sentences on this tab, the reasons, the goal's held pattern
sentence and each challenge's who line, carry `srcMark` and the `src-ai`
treatment, the 15 November ruling, and the person's own avatar line never does.

Affirmations and challenges have days of their own (`atuned-ritual-sched`,
beside the record, never in an export) and sit on the week as blocks. A
challenge is taken on with Agree and an If I miss choice. Three of its set days
gone in a row unmarked opens one neutral offer, never red and never more than
one; the why question is first, an empty answer is refused, and answering
closes the offer. None of it writes the record, the streak or the ladder. The
choices are `RIT_MISS`: Answer why, the team's default under his 18 November
words (nothing forced, the person's word, something learned and not a
punishment), and In my words. The default is his to change.

A deleted profile takes every key held under its id, the ticks, the kept
affirmations and these days and answers among them.

Gate: `tests/flowtools.js`, `FT37:`.

### FT38. The centre and the rail, 21 November.

His words, 18 November, approved for build on 21 November: "I want the
actions that the user is supposed to do as blocks under the days of the week,
sorted by the action color or type ... everything beneath that, where it says
done, planned, missed, the rituals, the affirmations, that can go away. You
can move the challenges to the very top above the week, so it's front and
center. Same with the goal." `ui/ritweek.js` says what each part is.

- The centre is, top to bottom: the Goal and the challenges as one row of
  equal tiles, the week, Called for as short cards, Keep or delete while one
  ends. There is no Today card. (FT17, FT30 rewritten.)
- Every block on the week and every Called for card wears its kind's colour,
  Affirmation, Action, Meditation or Release, and a day's blocks run in that
  order. Every practice in the library has a kind, by hand, and a practice
  added without one fails the gate. (FT27 and FT35 rewritten.)
- Success over time is in the right rail under Accountability, merged with the
  thirty day cubes: one card, its ten spans one dropdown. (FT6, FT21, FT26 and
  FT32 rewritten.)
- Everything the Today card carried is in the one pop-up: Done, Timer, Stop
  and Release now on a block's, the said rings on the affirmations', the did
  ring on a challenge's and on its tile. (FT9, FT25 rewritten.)
- A Called for card or a block dragged onto a day writes one Once day and
  opens the same pop-up; dropped anywhere else, nothing is written. A finger
  drags from the card's kind word or a block; that is built and has not been
  tried on a real phone.

Gate: `tests/flowtools.js`, `FT38:` (the kind table, read headless), and
`tests/ritweek.js`, RW1 to RW10, each proven against a planted mutant.

## 5. Not built, and why

These are in the practice TDD and are not in this change. Each is named so the
gap is not read as an oversight.

- **A success rate per practice** (round QX, "the success of what it leads
  to"). Nothing in the engine measures how well a practice works, for this
  person or anyone. A suggestion shows the person's own record with it and
  what it is for, and no rate, until the practice domain's Outcome records
  are written by a ritual.
- **Said and done travelling with an export** (round QX). Affirmations said,
  challenges done, and suggestions saved or dismissed sit beside the record
  under `atuned-ritual-more`, like the plans, because adding fields to the
  record is schema v2 and his. They survive a reload and stay in this browser.
- **One calendar where there are now two** (round QX). The thirty day loop is
  a calendar now and the Record month under it is the older one, with day
  presses that mark yesterday and delete an entry. Folding the Record's
  presses into the cubes and retiring the rings is the next cut, and changes
  FT8 and the Record's gates, so it is named and not made here.

- **The reason a day was missed, for a ritual.** For a challenge it is built
  (FT37, the why question of If I miss). For a ritual, TDD section 24 lists the classes
  (`wrong_time`, `too_long` and the rest, `PR_MISS` in the engine). The profile
  has nowhere to keep one yet, and a control that took an answer and dropped it
  would be the status lie. Edit is the only response offered at `PR_MISS_AT`.
- **Evidence and outcome** (TDD sections 11 to 14: what changed because you
  practised). They need the practice domain's own records wired to this
  surface, which is the P1 build order, and the surface would otherwise print
  an outcome nobody recorded.
- **The 30, 60 and 90 day change record** (TDD section 35). Round QN built the
  first thirty as a record of days (FT21) and the held places before and
  after a ritual as a read (FT20). The TDD's change record, an outcome per
  practice event, still waits on the practice domain being written by a
  ritual, which nothing does yet.
- **Achievements, past slice 0.** His round QN words, "links it up with the
  achievements when that system comes online". Round QS built the TDD's slice 0
  for the practice marks and attached them to the cubes (FT28). Points, stored
  marks (`p.progress`), the quarter families and the evidence drawer are not
  built: storing is a schema change and the schema is his. The link point for a
  suggestion is still the row `ritSuggest` returns in `ui/ritstage.js`.
- **What "a second design" means.** Round QN ends "I think I mentioned we're
  going to use a second design." Searched `TASKS.md`, `DECISIONS.md`, the
  `DESIGN-*.md` files, `mockups/` and `proto/` for it. Two older candidates
  exist and neither is certain: round RC, 20 September, "for the ritual design,
  let's start with B" (the board, `proto/ritual/board.html`), and
  `proto/ritual/ritual2.html`, which names itself "the ritual page, second
  rebuild". Both were folded into the build long ago. This round is built in
  the product's current skin and the question is open.
- **Points lost for a miss.** His line from the original ritual brief, "if I
  fail an accountability I lose points", is a gamification rule, and the TDD
  says a miss is investigated and not punished. The two disagree and the
  ruling is his.

## 6. The gate map

| Rule | Gate |
|---|---|
| FT1 to FT37 | `tests/flowtools.js` |
| FT38 | `tests/ritweek.js` |
| FT1, and every TAB integer | `tests/engine.js`, `tests/functional.js` |
| FT6, FT12 | `tests/design.js`, `tools/monitor.js` |
| FT10 | `tests/functional.js` |
| Practice domain, schema and graph under the surface | `tests/practice.js`, `tests/trace.js` |
| FT14 voice | `.claude/skills/atuned-voice/check.py --objections` |
