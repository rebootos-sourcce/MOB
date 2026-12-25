# Verification gates

Four gates. One is headless and runs in under a tenth of a second. Three drive a
real Chromium, not a DOM stub. A stub resolves elements by id regardless of tree
position, so it reports green on a broken document, and it cannot see CSS at all.
Both of those have shipped regressions before.

## The formula gate

`node tests/formula.js`, headless, after `BUILD-engine.sh`: the three parts of
`formulaRead` add to 100, a release never lowers what gets through, and unsaid
reads null.

## The engine gate

No browser, no DOM, no renderers. It requires `engine.js` and asserts the
contract rather than today's numbers, so a legitimate tuning change passes and a
broken invariant does not.

    ./atuned_src/BUILD-engine.sh
    node tests/engine.js       read the count off the run

The counts are not written here: the product grows past any number typed
into a document (CLAUDE.md). Some of the groups: data integrity, determinism, the poled binary (jouissance begins
at 6), monotonicity, CQ bounds and ceiling, saboteur charge ranges are bands and
not floors, the six gates multiply resistance, the lean, schema round trip,
partial intake scoring, the sniffer, the expression deficit model, accuracy,
the chain compounding in order, every persona computing, the front door, the host
seam, and the path.

`BUILD-engine.sh` then runs `atuned_src/hostfree.py`, which strips comments and
string literals and fails on `document`, `window`, `navigator`, `localStorage`,
`sessionStorage`, `requestAnimationFrame`, `alert`, `fetch`, `XMLHttpRequest` or
`new Image`. The engine is not allowed to reach for its host. Stripping first
matters: a comment naming `localStorage` is not a call to it, and the lexicon
data legitimately contains the word window.

## The cascade gate

    node tests/cascade.js      headless, read the count off the run

engine/cascade.js, 20 December, on his ruling: "Whatever you have selected is
the parent, and it does all the children down. Why would it do the children
up?" One level table, one children function for every level, and the
selection is always the root of its own list. The gate shows the defect first:
CX0 lifts irChainFrom, irPick and tsChainLine out of the real ui source, runs
them on Tomas with 3rd Eye picked, and the gate fails on what they draw (a line
from Possession, a root address, climbing to Power). Then it holds
cascadeTree over Tomas, Lance 15 and the heaviest person by weight, on every
selection: the root is the selection, every edge goes down the ladder, nothing
above the root is in its tree, a point, a law or the core never yields a
pattern, children are heaviest first, a level the plan locks cuts the tree
there and says so, the same input is the same tree, and cascadeUp is one
parent and no line. Run in the fast day checks in deploy.yml.

## The claims gate

Headless, no dependencies, and `BUILD.sh` runs it on every build, so a build
with a medical claim on the funnel does not finish.

    node tests/claims.js

It reads every string a stranger can read on the funnel pages, their
sendable copies in `funnel/dist`, the legal pages, the engine's printed
tables and the hooks in `marketing/hooks.js`, and puts each sentence through
the claims rules of `marketing/refuse.js`: medical, cause, ai, testimonial,
scarcity. The forbidden lists in `reviews/ATUNED-Master-BMT-TDD.md` section
20 and section 5 are written in as patterns, one per item.

Before it reads a page it proves itself: every line in a known bad set is
refused by the rule named beside it, every line in a known good set (the
product refusing the thing) passes, the reader finds a line planted in a
meta tag, a paragraph, an alt and a string split across a `+`, and skips one
planted in a comment, and each rule removed alone lets its own lines
through. If any of that fails, no page is read. On 2 October, run against
the rule set from before it, the self test refused 7 of its 28 known bad
lines and stopped; that sentence is dated on purpose.

The owner's own lines that break it are held by exact sentence in `HELD`,
each with whose words they are and where he said them, and every run prints
every hold. A held line changed by one word is caught again, and a hold whose
line no longer ships fails the run until it is deleted. Nothing goes in
`HELD` without his ruling. Read the counts off the run.

## Value felt after session one

Two gates for the measure in `reviews/ATUNED-Creative-Storyboard-TDD.md`
section 49: after a person's first release, how valuable it was, why, and
whether they would spend ten minutes on it again.

    node tests/valuefelt.js
    NODE_PATH=/opt/node22/lib/node_modules node tests/valuefeltui.js

The first is headless and holds `engine/valuefelt.js`: when it is asked,
the one writer, refusals by name with nothing clamped, and that a value
report is never a graph edge. It runs the same suite on copies of the engine
with one rule broken each, and every copy must fail.

The second drives a real Chromium against `source.html` and holds
`ui/valuefelt.js`: asked on the next open and never from the release code,
never over a standing door, Skip writes nothing, Keep reaches the stored
record, and an answered record is not asked again. It first runs the door
check on a copy whose `vfBlocked` cannot see a dialog, and that copy must
fail. Read the counts off the run.

## No way past the door

    NODE_PATH=/usr/local/lib/node_modules_global node tests/nodoor.js
    ATUNED_FILE=old-build.html ... node tests/nodoor.js           shows it red

The owner ruled the skip out on 21 December. The boot sheet's corner Skip
(`#devskip`) is gone, and `?dev=1` is read only on a file, `localhost` and
`127.0.0.1` (`DEV_SKIP`, `ui/login.js`), because the browser gates, `tools/monitor.js`
and `tools/shots.js` reach the instrument through it. The graph editor opens on
the same flag, so it closed with the door. `tests/nodoor.js` serves the build at
`atuned.world`, `www.atuned.world` and two hosts that only contain the word
localhost, with every other request refused, and holds that no button, no flag
and no corner press passes the door or opens the graph editor there, and that a
file and a local address with `?dev=1` still reach the instrument.

## The record in a link

The quiz can open the app with the reading packed into the address after
`#r=`, the part of an address a browser never sends to any server. Two gates.

    node tests/engine.js                                         group 15f
    NODE_PATH=/opt/node22/lib/node_modules node tests/recordlink.js
    SHOTS=dir ... node tests/recordlink.js                       and the pictures

Group 15f is the wire format, headless: `linkWrap` and `linkUnwrap` in
`engine/schema.js` round trip every length and every byte value, write only
characters an address carries unescaped, open with a format version, and
refuse an empty, unversioned, later format, damaged, cut or oversized link by
name through `importError()`, with the profile list and the open profile
untouched.

`tests/recordlink.js` is the whole route in a real Chromium, nothing stubbed:
the quiz builds the link from real answers off the same anchor as its door to
the app; the app opened on it loads the record through `pImport`, says so on
screen once the boot sheet has lifted (on the login door's own line when the
door stands), and takes the record off the address so a reload cannot load it
twice; eight bad links (cut, cut mid group, damaged, a later format, a stray
character, not JSON, a record the boundary refuses, a charge of 9999) are
each refused by name with the list, the open profile and the stored bytes
unmoved; and the built quiz in `funnel/dist` reaches `atuned.html` beside it,
and the packed build, which rewrites its own document, still sees the address.
It first runs on two known bad copies of the app, one that never reads the
link and one whose importer skips the boundary, and each must fail its check.
Read the counts off the run.

## The record on the account

Sync went on 21 November, behind the person's own yes, on the owner's approval
of temporary consent words pending a legal review. One gate, and the engine
group that holds what a pull may never erase.

    node tests/engine.js                                         group 27e
    NODE_PATH=/opt/node22/lib/node_modules node tests/sync.js

`tests/sync.js` is the first gate that ever drove `authProfileSync` against a
server, a stub that keeps the Worker's own higher-version rule. Signed in
without the yes nothing reaches `/v1/sync`; the yes sends the record without
the name; a blank second device gets the story with its own name and one
record under that id after a reload; two devices that each wrote a story the
other lacks are held, nothing replaced or sent, and the person is told by
count; a server refusal is said in its own words; off sends a removal above the
highest version held, and on again writes past it.

## Quitting

The two ways out of a paid account, the owner's words of 9 October: "If they
want to quit the software, that the cancellation." Two gates.

    node tests/engine.js                                         group NZ3
    NODE_PATH=/opt/node22/lib/node_modules node tests/quit.js
    SHOTS=dir ... node tests/quit.js                             and the pictures

Group NZ3 is the read back, headless: a plan stopped on Stripe's page keeps its
tier, status and period, so `planFromServer` carries the day it ends as
`plan.ends`, the host is told it is new, a server too old to send it moves
nothing, and `validateProfile` keeps a date there and refuses anything else by
name.

`tests/quit.js` is both routes in a real Chromium against a stub of the
Worker's own shapes (reboot-os `test/billing.test.mjs`, branch
`claude/paywall-worker`), with the real host refused and counted. The return
from Manage billing is read again while the webhook lands and says the day the
plan stops; Billing carries it on the State row; turning it back on says it
renews. Delete this account is there only while signed in, its confirm says
what goes and what stays, one press sends one DELETE with no body, a yes ends
the sign in, the first visit's session and the sync marker, drops a paid plan
on the record to free, keeps the record, and lists what the server said it
stopped and kept; a refusal, an ended sign in and no network each say what
happened and keep what they should. It failed on the build before the change.
Read the counts off the run.

## Source AI talks on the Summary

One ring already in the Insight panel's corner (`#sumhello`, `ui/stksay.js`'s
"THE FIELD'S TALK" and `ui/sumtalk.js`) speaks the panel's current reading and
talks it through, on the Summary and on every other tab but the Story. It runs
the real voice route against the stand-in in `tests/net.js` and a stand-in
speech recogniser, from file://. Called directly from `deploy.yml`.

    NODE_PATH=/opt/node22/lib/node_modules node tests/sumtalk.js
    SUMTALK_MUTANT=journal ... node tests/sumtalk.js             a known bad case
    ATUNED_FILE=/path/mutant.html ... node tests/sumtalk.js      any build

`tests/sumtalk.js` holds the press and the opening line, the stack and the
reading, that nothing said reaches the Journal, leaving the Summary or
switching profiles, the refusals (nothing read, a worked example, the safety
door), one microphone shared with the Journal's Talk, and, migrated from the
retired `tests/stksay.js` (N5), the closed set of commands through
`stkSayIntent`. `ui/stksay.js` first built this talk as one button on the old
stack rail's own per-tier Reading row, 17 November; that rail was unnested 18
November and the button lost its surface with it. The real decision landed 1
December: the talk moved to `#sumhello`, reading the Insight panel's actual
selection, which is what this gate holds. Read the counts off the run.

## Talk

Talk draws the Source AI loop on the Story page as a thread. No engine
function changed for it, so the gate is the page.

    NODE_PATH=/opt/node22/lib/node_modules node tests/srcchat.js
    SHOTS=dir ... node tests/srcchat.js                          and the pictures

`tests/srcchat.js` holds that a reply is appended to the one entry on a line of
its own, so a "not" in one turn does not reach into the next and a seat that
comes back across turns is asked about; that the ask on screen is the one
that passed the ten question checks, no ask is a why, and an answer is never
followed by the same question again or by the answered one rewritten; that
Move on still ends the asking; that Commit sends a reply still in the line and
the entry keeps exactly the keys a box entry keeps, its `asked` a kind, a seat
and an outcome and never a question's words, the same `asked` the same words
typed in the box keep; that text added or edited in the box comes back as the
thread; and at 390 by 844 under reduced motion, that the pulses stop, nothing
scrolls sideways and the controls are tap sized. It first runs on two known bad
copies of the page, one whose send joins with a space and one whose thread
prints every question, and each must fail its check. Read the counts off the
run.

## Source AI as a conversation

`tests/srcconvo.js` is the page held to the owner's 17 November report, "it
keeps repeating, what are we talking about today? So it's acting more like an
algorithm", and to the three marks he struck on a screenshot: the line that
says it is listening, the paragraph on the circle's hover, and "0 words
hidden". It drives the real built page with a stand-in recogniser and a
stand-in voice, so a result can arrive in the hold after a line, in the middle
of a sentence, or from a recording that ended late.

    NODE_PATH=/opt/node22/lib/node_modules CHROME=/path/to/chromium node tests/srcconvo.js
    ONLY=1,1b,2 ...                      runs only those sections
    ATUNED_FILE=path ...                 runs it against another build

It holds that silence, a lone filler word and Source AI's own voice coming back
are not a turn, that a short answer and every phrase of the safety table is, that
the recording starts a stated time after a line ends, that the opener is said
once a conversation, that fourteen mixed turns never repeat a line, that the
circle is at rest until a sentence with a seat in it is read and goes back to
rest after it, and that no "Listening", no "0 words hidden" and no paragraph
hover is on screen. Every section was run against the build from before the
round (c2bf52a2) and fails there by name, and the door, the echo window and the
hold were each run against a deliberately broken copy. The engine half is in
`tests/evidence.js`, group SK13. Read the counts off the run.
Since round SK it also runs on a page whose ask skips the question check, and
that must fail too.

Talk with nothing said has its own gate, added 18 November after five reports
from one screenshot of the Dashboard.

    NODE_PATH=/opt/node22/lib/node_modules CHROME=<path to chromium> node tests/talksilence.js
    SHOTS=dir ... node tests/talksilence.js                      and the pictures
    ATUNED_FILE=other.html node tests/talksilence.js             a different build
    TS_ONLY=l1,blank,jump  ... node tests/talksilence.js         one group of three

`tests/talksilence.js` holds that pressing Talk and saying nothing leaves the
circle at rest (the lit pixels of the real canvas against its own rest, and the
face's own `engaged`, word and reading), while the greeting is still asked for
and still plays; that a recogniser result with no word in it is not a turn and
that yes, no, I don't know, sad, the spoken yes (mm-hmm, uh huh, mhm, hmm), a
final of only stars (which keeps its hidden-word line), a sentence that holds
an um or a the, and the safety door's own words (alone, behind a hesitation,
and every phrase in SAFE_WORDS) still are; that every stand-in result reached
a live recogniser, because one refused between restarts would let a check on
"nothing landed" pass on nothing; that no word of any kind is on the page
after Talk that was not there before it (the set of visible text nodes, read
before and after, at 1600 and 390), the person's own interim words still show,
and the circle does not move for them; that the bar line is
neither drawn nor logged, a hidden polite region tells a screen reader the
microphone opened and closed, and a real failure still reaches the dock; that
the circle has no hover card (and Talk's own still opens one, the positive
control) while its key text stays in the data; and that the round Commit button
never leaves its place in forty seconds of samples every 50 milliseconds, Talk
on at 1600 and 390 and Talk off, with a recogniser that goes quiet and ends
itself the way Chrome's does. The jump detector is first run on a page that
injects a jump every ten seconds and must flag it, and a real sentence must
still wake the circle, so the probes are shown to see what they look for. Run on
the build from before the fix it fails every check that names one of the five
reports, and run on a copy of the fixed build with one fix undone, the check
for that fix fails. Read the counts off the run.

Source AI's evidence ledger and question check, the Journal Mode blueprint's
P0, are engine code and have their own headless gate.

    node tests/evidence.js

`tests/evidence.js` holds the eight evidence states as data and who may set
each; that with no verdict nothing on the story bank reaches a person state;
that a claim's count is srcHear's and every span slices back to the person's
own letters; that an earlier entry gives its stored seat keys and never its
text; that a no outranks any amount of new evidence; that the root stays
unknown; that the thread follows what the person is writing now; and that
each of the ten question checks refuses the thing it names, the blueprint's
own leading examples included. Since round SK it also maps every state onto
the seam package's lifecycle, reads vent, move on and "that doesn't fit" off a
turn, and runs the package's thirty vectors from `tests/fixtures/`, a byte for
byte copy held to the package manifest's checksum: what holds is asserted, and
what is known not to hold (tense, the conditional, done to read as did) is
expected red, so a fix is noticed. It prints how many of the asks the story bank
produces pass as written and what they become. Read the counts off the run.

## The anatomy gate, the Body page's table

Added 18 November. Headless, no browser, under a second, in gates-fast. Until
then nothing read `ANAT`, `BMPROP` or a nerve name, and
`proto/anatomy-ref/measure.js`, which the figure data and the anatomy skill both
said re-derives the chart rows, was run by no build and no job.

    ./atuned_src/BUILD-engine.sh
    node tests/anatomy.js

It reads `engine.js` (the table, the outline, the names), `atuned_src/ui/map.js`
(`BMPROP` and `BMSPINE`, which live with the renderer) and the research data
under `proto/`. It holds: every row has one source and a sentence; every
somatic address is placed once, by a derived coordinate, by `BMPROP`, or filed
with none (an id twice in `NODES`, twice in a table, or in no table is named by
number), and one filed with none is one `research.js` says names no structure;
every placed point is inside the body outline the page clips to; a place of two
points mirrors, and a single point off the midline is one the gate names as one
sided; no two addresses land on one point unless the table says they share a
structure; every somatic address has a nerve name, the four anchors have none,
the corrected names are pinned, and the addresses that still name no real
structure are `NOSTRUCT` less the ones `nodes.js` records as corrected, read
off the run; the spine and head rulers agree with each other and with the
research; and every `ANAT` row that stands on a reference chart re-derives from
it (the geometry is `proto/anatomy-ref/derive.js`, which `measure.js` calls too).

The addresses with no derived coordinate are not passed off as measured. The
gate prints, read off the run, how many of them there are, that the `BMPROP`
ones are hand placed estimates from standard anatomy (the heading in `map.js`
calls them "the addresses nobody has measured"), and that they are held to the
outline, the mirror and being placed once, never to a measurement, because
there is none. It also says plainly that "54 on each side" is a statement about
the book: the table gives an address a place, not a side, so the gate checks
that each pair mirrors and each single point off the midline is a named one
sided organ, and does not pretend to count sides.

The last group damages a copy of the real tables one way at a time, and each
damage must be named by address (the numbers that follow the word address, so a
coordinate such as 7.80 cannot stand in for address 7), so a check that cannot
fail is caught. Set
`ANATOMY_VERBOSE=1` to see the sentence each one produces. `ENGINE` and
`ANATOMY_MAP` point the gate at a damaged build, which is how its first run was
checked against the real files: a copy of `map.js` or `engine.js` with one
address moved outside the outline, one pair with a half nudged or deleted, one
address dropped, one id twice, or one chart row moved half a unit, run through
`ENGINE=... ANATOMY_MAP=... node tests/anatomy.js`, exits 1 and names it.

One expected red is held open on purpose and printed with its numbers: the two
spine rulers (`ANATSPINE`, which places addresses, and `BMSPINE`, which the
pain lines enter the spine by) give different heights for one vertebra. Its
ceiling is `expected_red_max` in `tests/floors.json`. Checks are counted by
group, not by address, so the count does not move when the table grows. Read
every count off the run.

## The nerve path gate, the Body page's curves

Added 11 December, with `engine/data/nervepath.js`. Headless, under a second,
in gates-fast.

    ./atuned_src/BUILD-engine.sh
    node tests/nervepath.js

`NERVEPATH` is the anatomy skill's sixth pass: a real nerve drawn between the
addresses it joins, as a curve through guide points that are either another
address's placed point or a vertebral level the atlas prints, never a typed
coordinate. `NERVEGAP` is every real relationship left undrawn and why. The
gate places every address the way `bmPlaces` does and holds: every path is
named, classed, cites a printed page and has at least three waypoints (two is a
straight line, which the skill rules wrong); every waypoint is a placed somatic
address and every guide level is on the spine ruler, never past its ends; each
path resolves on at least one side; no span has no length; every curve stays
inside the body outline between its guides, sampled along each span; a gap is
not drawn by any path; and the one sided paths fall on the side their organ is.
The last group damages a copy of the tables one way at a time and each damage
must be named. It prints every path and every gap, read off the run.

## The torus and the aura, as physics

Added 11 December with the torus-aura-physics build (`engine/charfield.js`).
Headless, about a second, in gates-fast.

    ./atuned_src/BUILD-engine.sh
    node tests/torusaura.js

The owner ruled the physics: the torus is inverse square radiation off the
spine read as an antenna, its shape and reach set by where the seats are
blocked, its speed and turbulence by how continuous the flow is from feet to
crown; the aura is not inverse square, reaches a few inches, is dominated by
the strongest seat and weighted to the top. The gate re-derives `torusField()`
from the spec's formulas, written here independently of the engine's code,
with the constants read out of the engine, and holds the two equal on every
reference person, so a tuned constant passes and a changed formula fails by
name. It holds the contract besides: G is 1 only when clear and falls again
for a second block (the case a weakest link misses), shape is 1 on any evenly
loaded chain, turbulence comes from steps and not load, an unanswered seat
radiates at the integrity floor. `auricField(r).biofield` is held to the plain
mean of the opens exactly, because the auric wire reads it; the new `aura` is
held to a power mean between that mean and the strongest seat, and `auraAt` to
exactly zero past its reach. `charOscAt`'s crest is tracked as the phase grows
and must climb toward the crown. `chordOf` is null when unread. The source
check holds that every field a renderer reads off `charSeatState` still
exists, and that `CHC.SEATGY` is exported while anything reads it.

The method is checked first on every run: the crest tracker must read a wave
built to fall as falling (a first cut started on a trough and read both waves
as climbing; the check caught it), and a G off by one percent must read as off.
`charSeatState` still reads an unanswered seat as full integrity; that is
printed, not gated, because the fix is its own ruling.

Checked both ways: on main at 62692eb8 it fails TF0, TF0b, AU1 and OS1 (OS1
being the wave travelling to the feet); against seven mutant engines (the wave
reverted, G as a weakest link, null integrity read as full, biofield swapped
for the aura level, ties going up, an aura with a tail, the crown end left out
of turbulence) six fail by name. Ties going up survives, because no real field
produces an exact tie between two crown-weighted seats. Read every count off
the run.

## Becoming S1 to S3, Knowledge by seat, Summary's lead row

Round RB. Two gates.

    node tests/engine.js                                         group RB
    NODE_PATH=/opt/node22/lib/node_modules node tests/becoming.js

Group RB is the boundary, headless: the avatar's ratings, starting weights and
tags (`arch`, `load0`, `tags`) round trip on the record; a pair written before
ids gets the same id on every load and two pairs with the same words get two;
the monthly look moves the version only when the person says it changed; the
side key is read across once and never again; and a wrong status, a version
that is not whole, a rating off one to five, a weight for a pair not on the
record, a value or a commitment past its cap are each refused by name. The
silent empty string the boundary used to put in place of an over long value
is gone.

`tests/becoming.js` is the same in a real Chromium on the Avatar page, plus
the Knowledge page (seven tiles in the Intake page's order, one seat open, a
kind shown across all seven, both columns shut on arrival on their own keys,
the Field's right column unmoved) and Summary (what to do beside the story at
1600, after the story and before the drivers at 390). It first runs the read
across on a record that already says it was done, which must move nothing.
Read the counts off the run.

## The front door

The engine has one entrance and the three surfaces are separable, so each can be
tested on its own.

    read(profile, opts)     all three at once. what callers want.
      input(profile, opts)  one profile in. it is the only input.
      throughput(profile)   the chain, in the one order it runs in.
      output(profile)       the field written back as schema.

    opts.story              text to apply once before computing
    opts.write              also write the field back into the profile

`read()` is repeatable: twice on one profile gives identical numbers. The chain
underneath was not, because the gate mixes accumulate, and this module is the
only thing permitted to zero them.

The engine ships with a no-op profile store, so a headless run persists nothing
and never throws. A host binds its own with `bindStore(get, set)`. `ui/ui.js`
binds `localStorage`.

## The browser gates

    npm install playwright
    node tests/design.js       shell, one surface per tab, CSS coverage,
                               11px type floor, no all-caps
    node tests/functional.js   10 personas x 5 tabs x 4 depths x 7 layers,
                               drills, figure fallback, zero JS errors
    node tests/collide.js      zero overlapping wheel nameplates,
                               every persona x every depth
    node tests/unpack.js       round PO, unpack every symbol: on the Summary reading,
                               the blueprint card, the sign chips, the left rail and
                               every pole on the Compass, a seeded term with no
                               meaning beside it fails. The table it holds the page
                               to is engine/data/gloss.js. Shown against a known bad
                               block first, and against the build from before the
                               round, which it fails. Read the count off the run.
    node tests/dailyui.js      the daily summary on the page, ui/daily.js: Today in
                               the Summary's side column, one day frozen on the
                               first open, the column printing that day sentence
                               for sentence with every term carried, the aim set
                               and marked through the boundary and kept across a
                               reload, silent on nothing read, never frozen on a
                               worked example, a refused save reported. Holds the
                               Summary's percent and words-twice defects too. Fails
                               on the build from before it. Read the count off the run.
    node tests/earcon.js       the yes sounds: schedule, held moments, real saves
    node tests/sound.js        the fittings, ui/sound.js: every sound rendered
                               offline under its ceiling and its cap, silent
                               off, under Quiet, before a press and inside a
                               release, each proven against a broken engine.
                               It also holds the atmosphere, round OU and OV:
                               the control map against every control on every
                               tab, every row at every pitch measured for peak,
                               rms, length, low and high energy and centroid,
                               the room under a zoom, hover, and the limiters,
                               through real presses and a real pointer.
                               Also called at the end of functional.js.
                               Read the count off the run.
    node tools/soundmap.js     SOUND-MAP.md, rendered from the same code, one
                               line per event; --wav DIR also writes each sound
                               as a wav to listen to. Rerun after any change to
                               the sounds and commit SOUND-MAP.md.
    node tests/msglog.js       the bottom message dock: three seconds, Keep, the
                               last fifty in a log, a failure never swallowed.
    node tests/protocol.js     a release's cross, End on every phase, and End
                               charging only the lines that were said.
    node tests/release-screen.js round QM, the release as the whole screen: no
                               frame, the prompt pinned, the reframe in "I know
                               that I am", left and right counts, swipe to bank
                               or shadow, the scrub, the results. Fails on the
                               build before it, ab6666a, 44 of 50. Round QQ
                               added his feedback on it: Left and Right channel,
                               Release and Reframe on the scrub, numbers only
                               down the list, End session, Pause and Play,
                               Bookmark, the bank pick's count with Submit and
                               Recycle, and CQ with Up landing on the record's
                               own CQ. Those fail on f164f17, the build before.
    node tests/device.js       device settings (Practitioner mode) on a worked
                               example. The last three are also called from
                               functional.js, and each fails on the build from
                               before its change.
    node tests/personas-tier.js every worked example opens on a live tier four
                               plan with nothing locked, read off the record with
                               the SIGHT_PLAN seam off, and the person's own
                               record keeps its own tier and is never written to
                               tier four. Fails on the build from before Round
                               PS (e0c46d6^) and on one example left unexempted.
    node tests/gift.js         a new person from the quiz's link, on the gift:
                               no padlock on any layer, the gift's one line on
                               the first screen at 1600 and 390, still free on
                               every plan read, and the run that spends the
                               last pattern says what closes and that nothing
                               is deleted. Fails on origin/main at 054ca583.
    node tests/feedback.js     the feedback tracker: comment, question and
                               something broken in Help, the outbox losing
                               nothing on a late or refused send, no token on
                               the request, and the Discord door a stub until
                               its invite is a real Discord invite. The engine
                               half runs on a private copy and against broken
                               copies; the surface half against a stubbed
                               feedback address, so nothing leaves the machine.
                               Also called from functional.js. Fails on the
                               build from before it. FB_NO_BROWSER=1 runs the
                               engine half alone.
    node tests/revisit.js          a second visit is answered 304 with no bytes; --live asks atuned.world
    node tests/faultnote.js        the fault note in shell/guard.html: off, and switched on it is seven fixed fields and never a word anybody typed
    node tests/discordfeedback.js  the relay, functions/feedback.js, the Pages
                               Function that reads DISCORD_FEEDBACK_WEBHOOK and
                               posts to Discord. Its key and kind lists held
                               equal to the engine's, every malformed request
                               refused by name, an unset variable a 503 and
                               never a loss, no mention able to ping, and five
                               broken copies that must each fail. Then the app
                               served over http with the real handler at
                               /feedback and Discord stubbed: the profile
                               menu's Discord feedback row, held when the
                               variable is unset, sent only on a Discord yes,
                               the join row only with a real invite, and a
                               file copy that says it cannot send. Fails on
                               the build from before it. DF_NO_BROWSER=1 runs
                               the Function half alone; SHOTS=dir keeps the
                               pictures.

All three resolve `source.html` from the working directory, so run them from the
repo root.

`design.js` reports one expected failure in a sandbox with no outbound network:
Google Fonts cannot be fetched and the two optional figure rasters are absent.
Both are environmental. The vector figure is inline and always renders.

## Screen guides

    node tests/guide.js

The per screen guide in `ui/guide.js`, in a real Chromium at 1600 and 390. It
reads the screen list off `GUIDE` at run time, so a screen whose guide is
written there is walked with no edit here; a key this gate has no route to
reach fails by name rather than passing unwalked. For each: the circle shows
at the tap floor, every row names an element that is on the page, one ring per
row in view, Escape shuts it. Then the profile menu switch hides the circle on
every screen, holds across a reload, and comes back; the card's own off line
does the same; and reduced motion opens it with no transition.

## The paywall

    node tests/paywall.js

Mockup five, built into the app on the owner's ruling of 17 October
(`ui/paywall.js`). Real Chromium at 1600 by 1000 and 390 by 844, on free, on
tier one and signed out, with checkout closed (the build's own state) and open
(the `PAYWALL_PAY_OPEN` harness seam). It holds the sheet to one screen with
nothing out of its card, every target at 44, text at 4.5 and marks at 3 in
every lighting `LIGHTINGS` names, every ring's card by hover, tap and focus,
the cards against `planLadder` and `SIGHT`, and every locked control on every
surface `TABDEF` names opening the sheet at its own ring with focus put back
on close. And the honest half: nothing in the sheet reaches the payment seam
while checkout is closed, Practitioner is never sold while it is not built, a
press while open goes through `planOpen` and nothing else, opening it writes
no storage and sends no request, and on a worked example it reads the
person's own plan. Since the gift sees everything (PR 109), a person inside
the gift meets the mockup's gift state, every ring lit with nothing to buy,
and every paid state is measured on a record past the gift. The count is read
off the run and held by `floors.json`.

## Glass blue

    NODE_PATH=$(npm root -g) CHROME=<path to a chromium> node tests/glassblue.js

The eighth lighting, added on the owner's 18 November ruling ("Let's go with B.
For the palette. And let's add that as a new light mode."). Glass blue is
Glass white with its neutral greys moved from warm cream toward blue, and its
body carries both classes, `glasswhite` and `glassblue`, so every Glass white
rule and canvas check keeps working on it. Real Chromium at 1600 by 1000 and
390 by 844, and for the last two things the widths named below. It holds ten things. The picker: every lighting `LIGHTINGS`
names reaches the bar and the phone menu as a ring mark with its name for a
header and one short sentence for a body, on a real hover at 1600 and a held
press at 390, with the phone entries clear of each other and 44 tall. The
state: both classes and no other lighting's, one entry pressed in each menu,
the choice kept across tab changes, a profile load and a render, Settings
saying it, and a reload never leaving a half state. The colour: eleven
surfaces of the Dashboard, each found by its own element and read from a real
screenshot, against the colours read out of the palette picture, within two
levels. Glass white not moving: its tokens and the same surfaces exactly as they
read before, and with `GLASSBLUE_BASELINE=<a build from before>` every
element's painted colours on every tab. The text still reading: ink and mid at
the 4.5 to 1 text floor, dim and the accent giving up under five percent of
what Glass white reads. The canvases: the light ladder, the Compass well, and
no cream left in what the Field paints after a switch under reduced motion.
And nothing warm left behind, read out of the stylesheet and the script: every
cream a Glass white rule or a canvas carries has its blue twin. Then three that
a review found missing from the first build. The home screen: Discover, where
the app opens, read out of the pixels of the whole stage, blank and loaded, at
1600 and 390, with Glass white's own home screen read first to prove the probe
can see cream. Settings, Lighting: every lighting whole, inside its tray and
the screen, none cut, none under another, at nine widths from 320 up, and an
even grid with a full last row at phone width. And the bar's lighting menu: for
every lighting `LIGHTINGS` names, on Discover, the Dashboard and the Field, at
1600 and 1100, what the browser puts at the centre of each entry is the entry.

The lighting is not stored today, for any of the eight: `S.theme` starts as
`dark` and `setLighting` writes nothing, so a reload opens on Dark. The gate
says so on an `info` line and holds only what can be held, that a reload never
leaves a half state and that choosing it again paints what it painted before.
`GLASSBLUE_ONLY=1,2` runs chosen sections, which is how each check was proved
on its own mutant. The count is read off the run and held by `floors.json`.

## The path simulation

The engine gate asserts the path's contract. The simulation attacks it, by
generating stories out of the app's own vocabulary and checking invariants that
would catch the path being an artifact of scan order, of punctuation, or of
nothing at all.

    node tools/simulate-path.js [stories] [seed]     default 4000, seeded

Roughly 18 assertions per story: determinism, case and punctuation invariance,
unknown words at the ends not moving the route, reversal reversing the route and
flipping the direction while preserving the distance, a different order being a
different route, joined stories concatenating, the geometry not contradicting
itself, every step sitting on a measured seat, and the path moving no number in
the app. The seed is printed, so a failure is reproducible from its seed alone.

It found two defects in the sniffer underneath and three in its own invariants.
Both kinds are worth the run.

## The Field's background

    node tests/fieldwash.js

Added 6 December for the board's field-background item: as a person becomes
more coherent or decoherent, the Field's background responds. `drawAura`
(ui/wheel.js) takes its centre colour from coherence on the core's own ramp
(`auraHue`) and its drift tempo from DQ (`AURA_PH`). The gate holds both, and
the two silences: an unread field and an intake still filling keep the accent,
a field at CQ 76 or over gets exactly the accent it always had, and reduced
motion pins the phase. FW4 reads the painted canvas, not the function, so a
hue that never reaches the screen fails. Checked both ways: 14 of 18 fail on
the build before the change, all pass on it.

## The auric field, from the engine to the paint

    node tests/auricfield.js

Added 11 December for the harmonic-unification task wire-auric-field.
`auricField()` (engine/charfield.js) is the ruled auric field and had no
caller; the aura the Avatar and the Character page paint came from
chcloud.js's own blend (`auraOf`). Part A holds the function itself headless,
on two built states and on Rosa and Gordon. Part B reads the source: a real
caller under `atuned_src/ui`, and no write of the aura target (`auraT`) from a
function that does not read it. Part C is real Chromium at 1600 and 390: the
aura is painted for both people, then `auricField`'s answer is replaced inside
the page with the other person's and the aura redrawn. If the paint does not
move, the paint is not driven by it. The replace and redraw method is held
against a known good case on every run (AK, chData's coherence). The torus
rings' own seat openness (charSeatState over seatField and bandIg) is printed
beside auricField's, seat by seat, and reported, not gated.

It also holds the converse (AV8, AC8): Gordon painted with Rosa's field
paints as Rosa does, with Vitality's breath divided out, so a second aura
source cannot hide behind the first.

Checked both ways: on main at ac49c066 it reads 36 passed, 17 failed, every
red the wiring; merged with the wiring at 688232f3f it reads 53 passed, 0
failed on three runs.

## Equivalence

`tools/equiv.py` extracts every top-level declaration from two bundles and
compares the multiset of name against hashed body. Use it after any move or
resplit of `atuned_src/` to prove nothing changed that was not meant to.

    python3 tools/equiv.py old.html new.html

It exits non-zero if any body differs, so an intended change shows up as a named
diff you have to acknowledge rather than a silent one.

## Structure check

Run whenever markup is touched. Must print 0. `BUILD.sh` runs the same check and
refuses to finish if either number is non-zero.

    python3 -c "
    import re;s=open('source.html',encoding='utf-8').read()
    d=0
    for m in re.finditer(r'<div\b|</div>',s): d+= 1 if m.group(0)=='<div' else -1
    print('div balance',d,'| em dashes',s.count(chr(8212)))"

## The copy walk

The voice gate in `.claude/skills/atuned-voice/check.py` reads the source, and
the owner reads the screen. A string built at run time, a figure held in a
table, or a title a stylesheet capitalises is not a literal in any file, so a
source sweep reported clean while the Field rail printed "Heaviest Root 0.0".

    NODE_PATH=/opt/node22/lib/node_modules node tools/copy-walk.js
    python3 tools/copy-verify.py COPY-VERIFY-strings.json

The walk loads the built page on a blank profile and on loaded ones, at 1600 and
at 390, opens every tab and presses every control once, hovers the carriers, and
collects every string a person can read: text, `title`, `aria-label`,
placeholders, `data-tip`, the one tooltip's panels, the status line, dialogs and
every table in the product. The verify step runs the gates in `check.py` and
`objections.json`, called and not copied, and four rules a source sweep cannot
carry because they depend on whether the profile is unread: a percent on an
unread profile or off zero, a bare number on an unread profile, a count against
a total at any scale, and a zero where a dash belongs. Nothing here is a typed
count. Run it after a change a person can see, and read `COPY-VERIFY.md`.

## Running the browser gates under load

This project's build sessions share one machine with no promise that only one
build runs at a time. Any gate above that launches real Chromium
(`functional.js`, `design.js`, `boot.js`, `tools/monitor.js`) competes with
every other build's own Chromium for the same RAM. Found 28 November, the hard
way: five to eight builds each running their own browser gate at once filled a
15GB box, the kernel OOM-killed the Chrome processes mid-run, and every kill
cost a full wasted retry that produced nothing, over and over, for hours.
Checking `uptime`/`ps aux | grep chrome` by hand before each attempt, which is
what every build did that night, is a convention a build can forget or lose a
race against another build making the same check at the same moment; it is not
a fix.

    tools/gate-lock.sh node tests/functional.js
    tools/gate-lock.sh node tests/design.js
    tools/gate-lock.sh node tools/monitor.js
    tools/gate-lock.sh node tests/boot.js
    tools/gate-status.sh

Wrap every browser-driven gate invocation in it, in a build script or by hand,
whenever more than one build might be running on this box at once. The call
is the same as it was on 28 November and returns the gate's own exit code.

**28 November: one slot.** A real `flock` on one shared lock file, so a second
caller blocked and waited rather than launching its own Chromium alongside the
first. Proven that night: a two-second holder and a caller starting 0.3
seconds in measured a real 1.7 second wait; a caller given a one-second
timeout against a five-second holder measured exit code 1.

**30 November: two slots, because one became the bottleneck.** With every
browser gate on the box behind one mutex, four callers sat queued at once
when it was looked at, the longest for 49 minutes, behind one caller holding
the only slot for a chain of more than twenty gates under a single hold.
Measured on this machine that evening, read off the run and not assumed:

- The box: 4 cores, 16GB of memory with no swap, about 14.5GB of it
  available at rest, and about 1.9GB free on the disk that also holds `/tmp`
  (95 percent used; the disk-full crash earlier that night was this disk).
- One browser gate: 11 to 15 Chrome processes, and a peak of 1.0GB
  (`monitor.js`), 1.2GB (`boot.js`) and 2.5GB (`functional.js`) of
  proportional memory across every Chrome and node process on the box, so
  that figure includes other builds' node work and overstates the gate.
  About 1 to 1.6 cores of the 4. Under 20MB of disk for its browser profile.
- Two at once, for real: `boot.js` from a clean tree in slot 2 while another
  build's `functional.js` held slot 1. 29 passed in 135 seconds, against 139
  seconds for the same gate alone earlier in that chain. Across the pair the
  box averaged 68 percent busy with 24 percent idle, memory never fell below
  13.4GB available and the disk never below 1.7GB free.

So the ceiling on this box is CPU and the disk, not memory. Two gates fit
beside the rest of the box's work with room to spare. Three would put the
four cores at or past full, where timing-sensitive gates start to flake, and
three was not measured, so it is not the default. The default is 2.

How it works, all in `tools/gate-lock.sh`, none of it exotic:

- A counting semaphore of `GATE_LOCK_SLOTS` flock files. Slot 1 is the old
  lock file, `/tmp/mob-browser-gate.lock`, so a build still running the
  one-slot script waits on the same file as slot 1 here and old and new
  callers together never exceed the slot count. Slot K is that path with
  `.K` added.
- Waiters queue on one queue lock, and only the head of the queue polls for
  a free slot, once a second.
- The first gate always runs when it finds every slot free, exactly as
  before. A second gate is admitted only while the box has at least 4000MB
  of memory available and 800MB of disk free, so concurrency is never worse
  than the old mutex and never the thing that fills the disk again. Below
  the floor it says so once and waits.
- The gate inherits the slot, as it did under `flock(1)`, so the slot stays
  held while the gate lives even if the wrapper is killed. Chrome closes
  inherited descriptors, checked in `/proc/<pid>/fd` on a live run. A stop
  signal sent to the wrapper is passed to the gate.
- Every finished gate, and every caller that timed out without running,
  appends one line to `/tmp/mob-browser-gate.d/history.log`: slot, wait,
  hold, exit code, command.

Proven 30 November, timed to the millisecond with sleep stand-ins on a
private lock: one slot and three callers ran strictly one after another (the
old behaviour, as the known good case); two slots and three callers ran
exactly two at once, the third starting when the first finished; two slots
and five callers never exceeded two; three slots and four callers ran exactly
three; with the disk floor set out of reach, two slots ran one at a time and
said why; an old-style `flock(1)` caller holding slot 1 plus three new callers
never exceeded two at once; a full house with a two second timeout exited 1
without running; a stop signal reached the gate and the wrapper returned its
exit code. Then the real `boot.js` run above, on the live lock.

**Checking it, every round.** `tools/gate-status.sh` is read only. It reads
the kernel's own lock table, not the notes the wrapper writes, and shows each
slot, who holds it, what that caller is running right now, how long it has
held it and how long it waited, every waiter longest first (old-style callers
included), memory, disk and load against the floors, and the last five
finished gates. `tools/gate-status.sh --brief` is one line for the end of a
round. It exits 2 when something wants a look: a slot held past
`GATE_STATUS_WARN_MIN` minutes (default 45) is flagged LONG, and a slot whose
caller has exited while something it started still holds it is flagged
ORPHAN with that process named. Neither is killed; a chain of gates under
one hold can legitimately run long, and the board says what it is so a
person or an agent can decide.

**Tuning, with no code change.** `GATE_LOCK_SLOTS` (default 2; 1 is the old
mutex exactly), `GATE_LOCK_TIMEOUT` (seconds to wait, default 1800, then exit
1 without running), `GATE_LOCK_MIN_MEM_MB` (default 4000) and
`GATE_LOCK_MIN_DISK_MB` (default 800) for the second-gate floors, and
`GATE_STATUS_WARN_MIN` for the board. Set the same `GATE_LOCK_SLOTS` for the
board as for the callers. Raise the slot count only after measuring three at
once on the box in hand, the way two was measured above, and write the date
and the numbers here when you do.

**Take a slot once per gate, never once per batch.** A script that wraps a
whole list of gates in one call to the wrapper holds one slot for the whole
list. On 30 November one such call held slot 1 for 1 hour 19 minutes while
another build's single `collide.js` waited behind it for an hour, even though
slot 2 was turning over a gate every two minutes the whole time. Two slots
only help if every caller gives its slot back between gates. So:

    for g in tests/collide.js tests/design.js tools/monitor.js; do
      tools/gate-lock.sh node "$g"
    done

and never `tools/gate-lock.sh bash my-whole-list.sh`. The wrapper does not
force a hold to end, because the only way to end a hold is to kill a gate
mid-run, which is the wasted retry this lock exists to prevent. The board
makes a batch visible instead: its `caller:` line names the script and its
`now:` line names the gate inside it, and past 45 minutes it is flagged LONG.

**A worktree branched before 30 November still has the one-slot script.**
Every checkout carries its own `tools/gate-lock.sh`, and one made before
this change runs the old copy, which only ever waits on slot 1. That is
safe, because slot 1 is the same file and the slot count is never exceeded,
but such a caller never gets slot 2 and queues behind every other old-style
caller. Until that worktree is rebased past this change, call the shared
checkout's copy by its absolute path from inside it, for example
`/home/user/MOB/tools/gate-lock.sh node tests/collide.js`, which is what the
anatomy build did on 30 November to reach slot 2. `tools/gate-status.sh`
marks those callers "old-style" so they can be found.
