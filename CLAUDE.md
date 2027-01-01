# Atüned / SOURCE

A somatic diagnostic instrument. One HTML file, no dependencies, no network,
no backend, no accounts. A person records a story, the engine reads charge out
of it, and the app renders where that charge sits in the body and what it
costs.

`source.html` is a BUILD PRODUCT. Never edit it. Edit `atuned_src/` and run
the build. The same goes for `engine.js`.

## The shape of the thing

    atuned_src/MANIFEST        the load order, and it is load bearing
    atuned_src/BUILD.sh        -> source.html
    atuned_src/BUILD-engine.sh -> engine.js, the DOM free half
    atuned_src/engine/         data, math, schema. no browser, ever.
    atuned_src/ui/             renderers. the only half allowed a document.
    atuned_src/shell/          head, body, foot

Data before engine, engine before renderers, renderers before ui. A var used
before its declaration throws at parse. MANIFEST decides the order and nothing
else may.

## Before you commit. Every time.

    ./atuned_src/BUILD.sh              parse checks, div balance, no em dashes
    ./atuned_src/BUILD-engine.sh       and asserts the engine is host free
    node tests/engine.js               headless, and fast
    node tests/insightread.js          headless, the Insight reading's traces
    node tests/cascade.js              headless, the selection is the parent, children only go down
    node tests/functional.js           real Chromium
    node tests/collide.js              no overlapping nameplates
    node tests/design.js               the look, held to its floors
    node tests/insightrail.js          the right rail: Insight, its dots, the stack
    node tools/monitor.js             every surface renders, and it logs
    node tests/funnel.js               the funnel, which nothing gated before
    node tests/boot.js                 the guard, against a real throwing extension
    python3 .claude/skills/atuned-voice/check.py --objections
                                       his own objections, as rules
    node tests/srcline.js              one check on every Source AI line
    node tests/srclinepage.js          and every place the mark is drawn asks it

THE COUNTS ARE GONE FROM THIS COLUMN, AND THAT IS THE FIX. They read 279, 262,
40 and 22, then 843, 740, 100 and 94, and every set was wrong within days. On
the last pass two separate seats stopped mid task to report that this paragraph
disagreed with their own green run, which is a document costing time instead of
saving it. When it was cut the runs read 1083, 741, 100 and 105, and that
sentence is dated on purpose: it says what was true on a day, which is
something a column of numbers above a command cannot say about itself.

A number typed into a document that the product then grows past is the same
defect as a number typed into a gate, and this repository has now been bitten
by it nine times: three gates that counted by hand, a heading that said "the
twelve" above a list of eleven, this paragraph three times, a backlog line that
said eight definitions were reachable only by hover where the measured number
was 195, and a test that said loadP(8) and meant the heaviest person in a
roster that then grew. Read the count off the run.

`monitor.js` is the render watch. It reads TABDEF and TABEXTRA at run time and
walks every surface they name, at 1600 and at 390, on a blank profile and a
loaded one, asserts the noscript notice, and
appends one stamped block to `MONITOR.log` carrying the commit, the md5,
whether the tree was dirty and the markup size of every surface. It exits non
zero on an empty surface, so "the centre column is broken again" is answered
by diffing two blocks of the log rather than by starting from a screenshot.

Three lessons are built into the check and must not be optimised out. innerText
does not see SVG, so the Body page reports zero characters of text while
rendering forty seven elements correctly, and a surface therefore passes on
markup size with text recorded beside it. A canvas has no innerHTML at all, so
the Field is counted in lit pixels against its own floor: counting its markup
reported zero for a surface that was drawing correctly. And a CSS animation
runs without scripts, so the boot sheet fades on its own and uncovers a
complete looking shell with nothing in it, which is exactly what a preview pane
showed the owner and why the noscript assertion is in there.

`boot.js` is the guard's own gate, added 27 September after the owner kept
seeing "This build stopped while it was starting up." over an app that had
finished booting. The cause was never our code: a real browser extension's
content script throws on the page, the guard held that error until the
document parsed, and by then the instrument had started in full. The gate
reproduces it with a real unpacked extension that throws, on both the raw and
the packed file, and asserts the guard stays quiet when boot finished, speaks
first with our own error when it truly did not, and never lets an extension's
line read as the cause. Checked against a known bad case first: it fails on
the guard from before this fix and passes on the fix, twice each.

And one lesson learned by this file failing. The watch took the first visible
child of `.stage` as the surface host. The Field's two key strips are visible
children of `.stage` on every tab, so from the moment they landed it measured
the same strip nine times and printed nine identical numbers under the heading
"all surfaces render". It looks the host up by its id now. The rule the project
already carries covers it: anything needing a tab's entry looks it up by
identity, never by where it happens to sit.

Browser gates need `NODE_PATH` pointing at a playwright install and are run
from the repo root. `design.js` used to fail one check in a sandbox with no
font egress. It does not any more: the typeface is carried in the file and the
product makes no outbound request at all, which gate 7 now watches. Every
failure is yours.

Changed a data table, split a file, or moved code between modules:

    python3 tools/equiv.py old.html source.html

Coverage, when you have added or changed engine logic. Most engine functions
execute under `tests/engine.js` alone, and the share is read off the run
rather than out of this paragraph, which said 96.1 while the measurement read
95.3. That is the twelfth time this file has been bitten by its own number and
it is the reason the gate counts were cut out of the column above. An
aggregate hides a hole: the whole birth module sat at zero while the average
read 92 percent, so check the unexecuted list and not only the number.

    rm -rf /tmp/cov && NODE_V8_COVERAGE=/tmp/cov node tests/engine.js

It compares every top level declaration by name and hashed body and exits non
zero on any difference, so an intended change is a named diff you acknowledge
rather than a silent one. It has already caught a boundary that landed inside
an object literal, which concatenation would have hidden forever.

Changed anything a person can see:

    node tools/shots.js OUT 1600 1000 && node tools/shots.js OUT 390 844
    python3 tools/terms.py

Then LOOK at the images. Reading CSS is not reviewing a screen.

## Rules learned the expensive way

**The claude.ai Artifact board is never written to again. `WHATS-RUNNING.md` is
the only board, permanently. Ruled 12 December, after it cost him a night's
sleep twice.** A write to that Artifact (`https://claude.ai/artifact/
Mp6ZS8AZjcqhp9r9c3NZJu`, "Atuned, what's running") shows him a live "Allow
Claude to edit the data" prompt in the app. He is not always there to click
it. Two separate times the same night, a write sat on that unanswered prompt
for most of an hour while he slept, and he woke up to a board that looked
exactly like nothing had happened, after real work had. His words, the second
time: "had I gone back to sleep, you just would have fucked up my whole night
again. Again." This is not a preference or a tooling inconvenience to work
around with retries or by timing writes for when he's likely awake: the
Artifact is permanently retired as a status surface, full stop, no exception
for a module doc, a task list, or anything else that used to live there.
`WHATS-RUNNING.md`, committed to git in this repo, is the only board a
session reports status through. A git push needs no approval from him, ever,
which is the whole reason it is the permanent fix and not a one-time
workaround: read `WHATS-RUNNING.md` before writing to it, same discipline as
`DECISIONS.md` and `TASKS.md`, and push there. The old Artifact may still be
read for historical reference (task lists written before 12 December), never
written to, by any session, for any reason, again.

**This section used to only grow by someone remembering to write it down.**
`.claude/skills/skill-observer/SKILL.md`, built 26 November, is this project's
own version of a task observer: at the end of a round, or when asked to check
whether a skill needs updating, it reads for a correction that landed twice,
a review finding that recurred, or a real confirmed gap no skill covers, and
drafts a proposed edit to the right file, named here or into the right
`SKILL.md`, for the owner to approve. It never writes one on its own. Load it
there; this section stays the place the approved result lands.

**Symmetry in space, everywhere, forever.** Ruled 16 November, his words, as a
standing instruction for the whole UI/UX team and not one screen: "symmetry in
space, your spacing should be even, your symmetry should be even at the very
start. I don't like things brushed up and pressed up against one another. I
like space." This generalizes the Dashboard's own permanent ruling below to
every surface this product ever shows: nothing is laid out pressed flush
against its neighbor by default, spacing is even rather than tight in one
place and loose in another, and symmetry is a property checked before a
surface ships, not noticed after. Named here once so a future pass does not
relitigate it; any surface graded against it is graded against this paragraph
by name.

**The Dashboard is clean, even, symmetrical, and that is permanent.** Ruled
14 November, after a design pass sent him mockups rebuilt from a screenshot
instead of edited from the real file, and the reconstruction drifted on
every axis he cares about at once: it left an asymmetric dead zone instead
of maximizing the space, floated the left rail as its own disconnected card
with no visual connector binding it to the rest of the page, sized the
Imprints panel too big against its own content, dropped the keyboard-toggle
icon under Uni's area, and read as three separate split panels rather than
one continuous frame. His words: "when I come to this dashboard, it's
clean, it's even, it's symmetrical. There's no weird space and everything
is even. This is a permanent." Not a one-round note: any future pass on
this surface is held to all of it, by that name, not re-litigated from
scratch. And the method that caused the drift is also ruled out going
forward: a mockup of a real, already-shipped surface is built by editing a
copy of the real file (or the real file itself, then reverted), never by
reconstructing the page from a screenshot and a spec, however carefully
measured. A reconstruction is a second, competing layout by construction,
even when every number in it was read off the real one.

**Never renumber the TAB integers.** They are identity, persisted and
compared. `TABDEF` is display order and may be reordered freely. Anything
needing the entry for a tab looks it up by `.k`, never by position. Compass is
integer 8, appended for that reason. Analytics (4) is a folded surface: it kept
its integer and its renderer and lost its tab, so `TABREAL` maps it to the tab
that now carries it and every caller of `setTab` goes through it.

Games (7) was folded into Knowledge and has been unfolded again, on the ruling
recorded at `engine/core.js`: they are independent games, somewhere a person
goes for brain release, and a game folded into a reference page is neither. This paragraph
said otherwise for longer than it was true, which is how a file that describes
the code stops being usable as one.

Knowledge (6) is called Wisdom school on the bar since 18 November, his words:
"Change the words knowledge base to wisdom school." Only the name a person
reads moved. `TAB.KNOW`, the id `know`, `#know`, `ui/knowledge.js` and the `kb`
prefix are identity and keep their spelling, so a comment or a paragraph here
that says Knowledge means this tab. The Knowledge domain under the Architect
root is a different thing and keeps its name. `DECISIONS.md` has the ruling.

And then it said the bar is eight, in that same sentence, for longer than that
was true either. TABDEF carries nine. A count typed into the paragraph warning
against counts typed into paragraphs is the tenth time this repository has been
bitten by exactly this, and it is the reason the gate counts were cut out of
this file rather than corrected. The number is not written here any more:
`TABDEF` is the bar, and its length is the answer.

**A tab host that carries a folded surface cannot also be one.** `#sum` holds
`#sumbody` and `#ana`. `#know` held `#knowbody` and `#games` until Games was
unfolded, and the lesson is the reason it is still written down. The first cut
put the child straight inside the parent and the parent's renderer, which
writes the whole innerHTML of its host, deleted the child on the way past. The
functional gate caught it.

**The app opens on Discover, ruled 23 October, reversing the Field.**
`core.js` has `const TABHOME=TAB.STORY` and the initial state carries
`tab:TABHOME`. This paragraph said Field for longer than it was true, which
Emmy's 23 October audit caught: the paragraph below still describes the
ruling it replaced. Anything that renders on a surface with no reading
renders to somebody who has entered nothing. Both surfaces that print a
reading silence themselves on `r.unread` and show the four doors instead, and
Summary empties itself on the way out so a hidden surface never sits in the
document asserting a stale reading.
And on 9 October he ruled the first arrival: a first time visitor, from the funnel's link or the first run closing, lands on Summary once, with their reading on it (OVERRIDDEN 21 December for a person with no reading: they land on the journal and the once is not spent), and every open after that is wherever they left off (`tabLandFirst`, `tabKeep`, `tabRead` in `ui/panels.js`; `source.tab` and `source.landed` in the browser store, never the record). A device with no memory now opens on Discover, which is TABHOME, so this paragraph's first-arrival ruling for a returning device still stands, only the default itself moved. `tests/landing.js` holds it.

**The engine may not touch the host.** No `document`, `window`, `navigator`,
`localStorage`, `fetch`, `new Image`. `hostfree.py` enforces it after
stripping comments and strings. A host binds storage with `bindStore(get,set)`.

**Validate at the boundary, and never lie about a failure.** `validateProfile`
is the boundary. A missing field is an older profile and is filled from the
blank; a field of the wrong type or out of range is refused by name and never
silently clamped, because a clamped 9999 reads as a 10 the person never
entered. `pImport` is atomic: nothing is pushed and `CURP` does not move until
the profile has validated, loaded and saved, and a failure restores what was
there and says why through `importError()`. `loadProfile` itself still trusts
its input, which is correct only because everything a person can paste now
goes through the boundary first. This paragraph used to say there was no
import control in the UI, and that stopped being true at `a54a16b` on 20
September: `recordImportHtml` and `recordImportWire` in `ui/panels.js` put a
paste box and a file picker in the profile sheet, and that is the boundary's
first real caller. The record fetch at sign in will be the second. Checked 27
September against HEAD `18238fe`. That stopped being the whole list on 3
October, round QZ: the quiz can open the app with the record in the address
after `#r=`, and `recordLinkBoot` in `ui/panels.js` unpacks it and hands the
text to `pImport`, so the link is a caller of the same boundary and not a
second importer. The format is `linkWrap`/`linkUnwrap` in `engine/schema.js`,
a refusal before the boundary is named through `importRefuse`, and
`tests/recordlink.js` holds the route.

Every write that can fail reports through `status()`; a control must never
claim success before it has it.

**Reproduce a failure before fixing it, and re-measure after.** Twice this
session a probe reported a defect that was the probe's own bug: one read the
background wash canvas instead of the wheel and declared the depth ladder
broken, another counted object keys at every nesting depth and declared three
literals duplicated. Both were wrong. A tool that lies is worse than no tool,
so check the tool against a known good case first.

**One word per concept.** See `.claude/skills/atuned-ux/SKILL.md`, which loads
before any user facing change and carries the measured UX floors.

**Symbol first, header second, body text third.** Ruled 16 November, for the
copy team as a standing rule and not one screen, his words: "symbolism, icon
first, header secondary, header second, body information third... we're
trying to reduce friction for people, and there's so much text, it's
introducing friction. Everything into the profile should be more visual, more
interactive, more interaction with text overlays so I can hover and get
information on the thing. But I should not have to read a bunch of text if
it forced me." Named on the Account/Billing page's own dense paragraphs
(three short paragraphs of plain prose above the tier rows, stating things a
symbol and a hover could say instead), but the rule is general, across the
board: a screen leads with a symbol or icon a person recognizes, a short
header names it, and the explanatory paragraph a person is never forced to
read moves behind a hover or a tap. The 27 November ruling under UNPACK EVERY SYMBOL makes this the only reading of both: reachable on hover and tap, never pasted on the screen.

**No blockers. Pick the best real answer and ship it.** Ruled 21 November,
after the status board held 5 Body map addresses marked blocked on his word
choice for a nerve or plexus name, when the real position already had a
real, cited landmark to place against; position and naming had been bundled
as if both needed his sign-off, and only one of them did. His words: "we have
no blockers. You should have no blockers. Blockers are reviewed in software
where I can't progress anymore... the fact that you're waiting, you're
failing me." This escalates "the seats decide and ask at most one question,
only when blocked" (round PD, 1 October, below) by closing the gap that round
left open: picking between two real, cited, defensible options is not a
blocker, even where the choice is costly to redo or genuinely a matter of
taste. It ships now, flagged as the team's pick, and the only thing that may
still sit open on a board is a genuine, confirmed absence of any real
material anywhere, not an undecided preference between two things that are
both real. He also ruled, same breath, that a board must show this
difference visually: a module that is stuck or stale reads as a flagged
problem, never as a plain, neutral row indistinguishable from one that is
simply in progress ("the fact that it's not written in red is pissing me
off"). `DECISIONS.md`, "No blockers: position ships on any real, cited
landmark now; naming can stay open", carries the ruling in full.

**He reviews on atuned.world, not in a chat message. Ruled 6 December,
escalating the no-blockers ruling above to cover reporting itself, not only
building.** His words: "our primary motive is to stand everything up and get
it on atuned world so I can see it and look at it. That's where I evaluate
everything. I don't do everything in theory... my job is to catch it live on
atuned world, not for you to flag it and then send me a wall of text and for
me to miss it for two days." The named case: a Discord post sat on
`status: draft`, an owner-approval switch, while it was explained to him in
chat instead of simply being flipped. His call on it was exactly the no
blockers rule already says: pick the default, ship it, let him catch a
problem live rather than hold it for his reply. The same breath drew the
line this does not erase: "should you have a question, you ask, but you
don't make an assumption without me, unless I give you permission to
continue doing it without me, like the banned words." A real pre-authorized
default (the voice rules, a cited landmark, a design pick with no
engineering reason to prefer one side) ships and is flagged in the board's
own text, briefly, never as a chat message asking him to read and approve
it first; a genuine missing-input gap, or anything he has not already
pre-authorized a default for, is still asked, in one question, same as
round PD below. What changes is where a flagged pick is caught: on the live
site he opens, not in a paragraph sent to him first.

## Voice. These are rulings, not preferences.

No em dashes, anywhere, including commit messages and docs. Sentence case, no
all caps UI copy. Mechanical and precise, no soft wellness language, short
sentences, physical metaphors only. Muted palette argued from autonomic
response. Icons are ring, not fill.

**CQ's talk has its own dial.** Precise is the spine and never turns down. On
top of it, CQ may be warm, plain spoken, a little witty and a little playful,
and may use one clean physical comparison when it makes the point land. Direct
when a thing is asked straight, repeated, dodged or about to be saved or
deleted. Looser when the person is light. Never a joke or a comparison on a
first telling, a loss, a hard feeling just named, a complaint or a no. This
covers what CQ says in a talk, spoken or written. Every other string on a
screen stays mechanical and precise. The rules a line is held to are V25 in the
`atuned-voice` skill.

**OVERRIDDEN, 28 October: say the real structure, not a flat 112.** His
words: "We should never talk about 112. It's 108 in the physical body, 4
non-physical. You already know this. It's in the software. Please stop
talking about it. Make that change everywhere so it's just done." The
engine's own data already carried this split before either ruling was
written, `engine/data/nodes.js`'s own header: "THE 112 ADDRESSES. 108
somatic, seated at a named plexus or nerve, plus 4 field anchors above and
below the body." The total is still 112 and nothing in the arithmetic moves;
what changes is never stating that total as a flat, undifferentiated number
again. Say the structure: 108 somatic, at a named plexus or nerve, plus 4
field anchors, two above the body and two below. A screen that already
established the structure once may still use a bare 112 afterward on that
same screen, where the reader has the context; a screen that has not is
never allowed to open on a bare 112. What follows is the ruling this
replaces, kept for the record: "Never say 108; the count stated to users is
112."

**Port, do not rebuild.** The arithmetic core keeps its bodies and signatures.

## The loop, and the centre. Ruled 20 September.

**The process is discover, play, flow, embody.** His words, corrected by him:
the last one is embody and not body. It is the spine everything else serves and
nothing ships that does not move a person through those four.

**And it is a circle, never a list.** Ruled, with his reason: "we're showing a
core game loop mechanic." A numbered column of four says the fourth one is the
end, which is the opposite of a loop. Anywhere the four appear together they
close.

**The avatar is the centrepiece.** "What is Atuned? Your avatar." Not a page in
the product, the centre of it. A person watches their avatar improve and the
improvement is driven by releases and by going through the loop above. The
layers are sewn: the avatar to the ritual, the ritual to the psyche, the psyche
to the body locations, the body to the story. One complete system.

**The content chain, also his words.** What a person enters in the journal is
added to the imprints. Part of that becomes a story they have to release. Part
becomes a practice inside the ritual. Sometimes it becomes an affirmation, also
in the ritual. The gamification exists to keep that turning, which means the
content has to be driven enough to make it sticky.

## What this project is becoming

**The fork is called. This becomes an accounts product.** Ruled by the owner.
A web quiz as its own product flow, a record store, sign in, a practitioner
who can be granted sight of a person's data, paid tiers, and push
notifications for ritual accountability.

That does not license building it all at once, and it does not retire the
engineering posture. What holds:

- `source.html` stays one file with no dependencies. The app gains network at
  exactly one seam, fetching a record at sign in.
- The engine stays host free. No `fetch` in `engine/`.
- Storage is still the person's own browser for everything except the quiz
  record, so save failures still must be reported rather than swallowed.
- A practitioner seeing somatic and psychological self report is a
  consequential grant. It needs explicit consent, a visible list of who has
  sight, and revocation. Never a silent default.
- Records off device mean a controller exists. Access, deletion and breach
  obligations attach.

What is now in scope that was not: auth, paywall and tiers, push
notifications, a points and badge ladder, and a practitioner view. Each still
needs designing before building.

## Open, and whose call

**Decided this round.** Strong default rather than a hard gate on the intake.
A new tab exposes every question in the centre, taken out of the left rail. A
third theme called Punch, where nothing is outlined and everything is solid.
The fork goes to accounts. Situational questions modelled on the Ultima virtue
dilemmas, pending the format ruling. He gave the shape at round JQ, 27
September, for the laws of integrity questions: "You see a beggar on the
street, do you walk over them or give them money? You see two kids fighting,
do you choose sides or break it up? We kind of want to mix it up so that we can
pin down where a person is." Recorded in `DECISIONS.md`; not built at
`18238fe`.

**Google Fonts is gone.** Settled. Inter as a variable font, latin subset,
three hundred to seven hundred in one file, embedded as base64. Forty eight
kilobytes raw and sixty four as base64, which is about a tenth of the build
for the last network dependency it had. `tests/design.js` gate 7 watches the
network and fails on any request that is not one of the two local rasters.

Mine to build when asked:

- **Undo was removed on 20 December, on the owner's ruling.** His words:
  "Get rid of undo. I'm not having that anymore. There's nothing to undo
  anymore. Remove that from the code. It's now junk." Gone: `engine/undo.js`
  (the stacks, `undoPush`, `undoPop`, `redoPop` and the rest), every
  `undoPush` call, the arrows' painter and handlers and the Ctrl+Z and Ctrl+Y
  chords in `ui/panels.js`, the arrows' markup in `shell/body.html`, the
  `undo` sound, the engine's receipt and hit-log restore helpers that only
  undo called (`rcptRestore`, `rcptLive`, `relHitVoid`, `relHitSince`). Kept
  on purpose: `pImport`'s atomic restore and the refused-save restores in the
  release and the Quick Release, which are failure handling and not undo; the
  ritual's delete-and-put-back and mark-done toggle, which are their own
  controls; the `undone` mark on a receipt and the `void` mark on a hit log
  session, because a record saved before this may carry them and the readers
  still honour them. Ruling JZ's note that the arrows were hidden is
  retired with them. Do not add a history stack back without a new ruling.
- **A seed decay policy.** A stated four letter type writes charge onto the
  nine axes and `seedShare` reports how much of the field is still that seed.
  Whether it should fade on its own, or only move when the person moves it,
  is open.
- **Cognitive load.** Too many simultaneous choices per screen against a
  working memory of about four. Architectural, needs a decision first. The
  figure that stood here, 57 to 71, was undated and has been contradicted
  since: `BIBLE.md` 5.7 records 81 to 98 on the shell at `1c021f4`, and
  `STABILITY.md` records the Field's first desktop screen going from 103 to 47
  at `1341796`. Re-measure on the build in hand before quoting any figure.
- **The impure core.** `compute()` and friends read shared state. A front door
  contains it. Purifying is a signature rewrite and is deliberately deferred.

His, not mine:

- **Schema v2.** The gates bump is additive and v1 still loads, but it is the
  cross compatibility contract with SOURCE.
- `Root_08_Unnamed`, the compressed CQ mid range, domain weighting, the depth
  button names, the Matrix wiring.
- Whether the kink sits at the highest charge or the lowest. The code assumed
  highest by a sort order. `parseStory().path` now reports both ends.

## Handing the build over

**Every build goes to the owner as a download, not a preview.** Ruled. An HTML
file sent without saying how to present it renders inline in the view pane,
which looks like the app and cannot be saved, so the one thing a build is for
is the one thing it will not do. Send `source.html` as an attachment, named
`atuned.html` so the download says what it is, and state the commit and the
md5 so it is clear which build it is. The file is one file with no
dependencies and no network, so it runs from wherever it lands.

**And the file is packed, because it kept arriving cut.** The owner saw the
boot guard's own message three times, which is the guard working and the
delivery failing: the file is short, the end of it never arrived. There was
nothing to trim. The build is 821 kilobytes of script and 199 of style with no
blob to remove, so it is compressed instead and carries its own decompressor.
`tools/pack.js` gzips the whole build, base64s it, and wraps it in a few
hundred bytes that inflate it with DecompressionStream and write it into the
document. 417 kilobytes against 1.03 megabytes when it was first measured,
still one file, still nothing fetched: the bytes are in the page. Those sizes
are the day the packer was written and are not today's. On 27 September the
committed `source.html` at `18238fe` measured 2,450,666 bytes, more than
twice that, so the font's "about a tenth of the build" above is also out of
date. Read the size off the file.

**The committed `atuned-packed.html` is not the committed build.** Measured
27 September at `18238fe`: the packed file inflates to a build stamped
`020bcf8 2026-09-27 05:47`, while `source.html` is stamped `1a7083c
2026-09-27 22:29` (md5 prefix `420ac5ef`). So the raw address route named in
`DECISIONS.md`, "Every file handed to him is packed", currently serves a build
about seventeen hours old, without the Compass wire in, the spoken release,
the Story wire in or the copy sweeps. Repack before the next time that route
is offered, and state the stamp inside the packed file, not only the one on
`source.html`.

It also turns the silent failure loud. A truncated gzip stream cannot inflate,
where a truncated script parses most of the way and leaves a shell. The
watchdog sits ahead of the payload, because the first cut put the length check
inside the loader and a cut file cuts the loader: measured at eighty percent it
sat on "Opening the instrument" for ever, which is the same silent failure in a
new coat. Measured at 100, 99, 95 and 50 percent on both widths: whole it
opens, and cut it says it was cut.

**Attach the file, never render it.** The rule above was followed and the build
still would not come off the screen. An HTML file sent without saying how to
present it defaults to render, and in the view pane a rendered file has no
download in its dropdown and no right click save, so the owner sat looking at a
working app he could not keep. Send it with the card set to attach. State the
second route beside it: the branch is pushed, so every file also has a raw
address he can save from a browser. A build he cannot save has not shipped.

**Testing the voice locally needs a real address, not a double click.** Ruled
29 October, his words: "I should be able to do all this local. I should not
have to go to a pushed website. That's a problem." Opening `source.html`
straight off disk sends the browser's origin as `null`, and the voice server
(reboot-os, `atuned/server/src/index.js`) has refused that origin on purpose
since 16 October: nothing tells a stranger's downloaded copy apart from the
owner's own, so a flat-out local allowance would have reopened the hole that
rule closed. `http://localhost` is different, a stranger's browser never
visits a local port on its own the way it opens a downloaded file, so the
server now also answers it (`LOCAL_ORIGIN`, reboot-os `index.js`, 29
October). `tools/serve-local.sh [port]`, run from this repo's root, puts the
build at `http://localhost:<port>/source.html` instead of `file://`; opened
there in a real browser, the voice and anything else gated the same way work
exactly as they do on atuned.world. A file opened straight off disk still
reads `null` and is still refused, on purpose.

## Reporting to the owner. Ruled 21 September.

**Four headings, in his order, and nothing else.** His words: "the output is
so dense constantly that I cannot read this all the time, I have got decision
fatigue. If the output is just like, this is what I did, this is how it
impacts you, this is what I am doing next, and this is what I need from you,
in bullets. That helps. With questions already listed."

    What I did
    How it impacts you
    What I am doing next
    What I need from you

Bullets, not paragraphs. The questions are listed in full under the last
heading, never referred to as a list he has to go and find. A finding that
does not change what he decides goes in the backlog, not in the reply.

**And a question about a drawing is asked with the drawing.** Ruled the same
day, after a geometry question was put to him in prose and he said, correctly,
that he could not tell what it meant. Both answers, side by side, same
profile, both widths.

**OVERRIDDEN, round PD, 1 October: the seats decide and ask at most one question, only when blocked** (his words: "super brain fatigue from all your questions"; see DECISIONS.md). What follows is the earlier ruling, kept for the record.

**OVERRIDDEN, round PH, 1 October: no fixed headings, plain words as if he is ten.** His words: "you don't need to say the order as if I was 10, just give me the output as if I was 10." Read as: drop the four-heading template and the ceremony around it. Write the reply itself in plain, short words a ten year old could follow, in bullets, with any term of art explained in the same sentence. Say what was done, what it changes for him, what is next, and ask only if blocked (round PD still holds). Recorded in `DECISIONS.md`.

**The board carries the status. Chat carries only what needs him. Ruled 11 December, escalating PH and PD.** His words: "I don't want to read you talking to yourself. I don't want to read you debating with what you need to do... Excuses are for weak people... Your job is to make my life easier, not harder, and your wall of text makes things harder." What this changes, concretely:

- No self-narration in a reply to him, ever: no "I was debating," no reasoning shown, no explaining why something went wrong before saying what's fixed. State the fact and the fix, in that order, nothing between them.
- A reply to him is bullets, short, under what PH already called for, tighter than PH already called for: not a paragraph with bullets in it, a short list a person can scan in five seconds.
- Status, progress, and what's running live on the board (`boards/main` and its modules, the "what's running" artifact), never narrated in chat as prose. A chat reply points at the board or quotes the one line that changed; it does not restate what the board already shows.
- Chat is reserved for: a direct question that blocks something real, a link he needs, and the shortest possible statement of a result. Everything else is board content, said once, there.
- A failure gets named and fixed, never excused. "This broke because X, here's the fix" in one line is fine; a paragraph of justification is not.
- Nothing he already told the team gets lost for lack of being written down. A spec, a ruling, or a correction he gives goes into the board or this file the same round, in full, so it never has to be asked for twice.
- Don't let a slow gate hold up what he can see live. The nightly-vs-day split (functional.js, design.js, boot.js, collide.js on nightly only; fast checks during the day, documented above and in `.github/workflows/deploy.yml`) exists precisely so a build reaches atuned.world fast; never reintroduce a slow local gate as a merge blocker during the day without his say-so.

**Nothing stalls on him, and every card is held to 80. Ruled 25 December.** His words: "don't have it stalling all of production", and "The areas where I stall shouldn't stop production. They should have you adjust and keep moving forward while you wait for me." CBB, could be better, is his bar: "everything across the board at 80% ... this product isn't complete. But it's solid." What this changes: a thing that waits only on him ships on the team's pick and counts as done, marked. He fixes only P0s for now, a P0 being what the alpha cannot open without. His steps live on one list on the board that he can clear in a day, and chat stops asking him anything that is not a P0. A new idea from him goes to the backlog ("not to derail constantly") and pulls nobody off a card close to done unless he calls it a P0. A thing switched off on purpose for the alpha is done for the alpha and goes to the beta backlog. A line that is built and live counts as done and he validates it on atuned.world ("If I don't say anything about it, just keep moving on"); it stays open only when it is not built, not on trunk, or shown broken by a test. `DECISIONS.md`, "Could be better means 80 percent", carries it in full.

**Animation is shown at quarter resolution first. Ruled 1 January.** His words: "Let me see the thing at quarter resolution first. Approve it at a low resolution, then we can upres it from there." Any animation, video or moving mockup goes to him first at a quarter of its final size, marked as a low resolution look. Nothing renders at full size until he says yes to that look. Whoever builds it is told this in the brief.

**A new instruction from him is new information, not a challenge to litigate. Ruled 15 November.** His words: "when you say you ruled last time, if I'm changing the plans, it's because I've got new information. So I need you to stop pushing back on me. If I make a change, then make that change." When he changes a prior ruling, the seats make the change. A prior ruling is named once, in one clause, so the record stays honest about what changed and when (the same `OVERRIDDEN` convention this file already uses throughout), never as a reason offered back to him for why the change should not happen. This does not retire the single standing exception already ruled: a seat still names a real, measured, technical reason a literal instruction would break something (a test floor, a load-bearing order, a security boundary) rather than silently comply, but names it once and moves on to his call, never as repeated pushback. And per the same round: "if I don't see it in software, it doesn't exist." A finding reported in text without a build, a push and a live confirmation has not shipped.

**Source AI's own self-initiated content is marked, visually, everywhere it appears. Ruled 15 November.** His words, on a clarifying question Source AI asks unprompted and on a generated reading alike: "make sure when the AI does its own prompting that it looks like a slightly different format or color so I can draw my attention to it." A sentence Source AI composed (a reading, a self-triggered clarifying question, any narrated text built from `insightSay` or the same family of composers) carries a mark distinct from the person's own words and from plain computed facts, both an icon and a visual treatment (colour or format), never the icon alone. The mark's meaning is unpacked on hover and tap, per the standing "unpack every symbol" rule. One concept, one mark, reused everywhere Source AI composes rather than invented per surface. Since 4 December the mark is drawn only over a line that passed `srcVetLine` (`engine/qcheck.js`), asked through `srcLineOk` (`ui/storyui.js`) at every site that draws it, the voice included; a held line is not shown, spoken or read out, and the safety line is never read by it.

**The team is always asking. Ruled 25 September.** He is the executive
producer who holds the vision; the seats are his eyes and ears technically.
So every round ends with questions under the fourth heading, framed for the
person with the vision and not for an engineer, and a seat with nothing to
ask has not looked hard enough. He may not have the answer; then the question
is written down open, with the ways it could go and what each costs, and it
is never answered for him by default. The full ruling is in `DECISIONS.md`.

**No shorthand. Provide context, every time. Ruled 25 September**, after a
report used "1e-9" with nothing beside it and he had no way to know it meant
the two codebases agreed with each other, not a claim about his own body.
His words: "We don't use shorthand, we provide context." A term of art, a
metric, an internal label, a code identifier: it gets a plain explanation of
what it means in the same sentence, not after he asks. And any question
about something from earlier, his own or the team's, carries a quoted
snippet of that earlier thing with it, the way a question about a drawing
carries the drawing. He should never have to go find what a question is
about.

**Steps as if he is ten. Ruled 30 September**, after a set of Cloudflare
steps skipped the one thing he actually needed, which website to open and
where to log in, and he had to ask "change where?" His words: "always give
me steps like I'm 10 with context for your output." Any walkthrough outside
this codebase, a dashboard, a registrar, a setting on someone else's
website, names the site to open, that logging in there is a separate
account from this one if it might be, and where on the page the next
button or field actually sits. Never assume he is already looking at the
right screen.

## Emmy, the owner's personal agent. Added 16 October.

She is a read only reviewer (product manager, development supervisor, taste-maker). Her definition is
`.claude/agents/emmy.md` and her library is `.claude/emmy/`. Read `.claude/emmy/MOB-NOTES.md` before using
her: it lists where her library is stale or in conflict, and in every case this file and `DECISIONS.md` win.
Her files are copied unchanged from the master copy, so edit the notes and not her files.

## Records

`MILESTONES.md` is the sequenced plan, scrubbed by five disciplines, and it
records what each milestone unlocks and what must be decided before it starts.
`TASKS.md` is the single backlog. It merges the technical items with the
review feedback so there are not two competing lists. Read it first.
`STABILITY.md` is the measured snapshot behind the technical half of it.
`FEEDBACK-alexander.md` is a review session with numbers attached, and it
separates what can be built in one file from what needs a backend this project
does not have.
`REVIEW-source.md` is the original review and the rebuild. `REVIEW-pass2.md`
is the second engineering pass. `tests/README.md` explains the gates.
`BOOK-ERRATA.md` is every place the codex and the engine disagree, with the
line number and the quotation, and which of the two should move.
`DECISIONS.md` is what the owner has ruled, including the tier ladder, the
snippet privacy boundary and the practitioner model, with the open items named
as open. Read it before proposing anything it already settles.
`FEEDBACK-log.md` is one entry per piece of feedback that moved the product.

**DELIVER, DO NOT POINT. Ruled 2 October, round PL.** His words: "Don't make me have to hunt for shit." Anything he needs to read or look at is SENT to him in the reply (attached, rendered, as a file or picture), never described as "it is in folder X". Reviews end with their tally attached. Mockups are sent as a playable file plus pictures. The live plan is re-sent after any change he asks about. Documents also go to his Drive folder `Atuned / From Claude`. A reply that says "see REVIEW-arch/..." is a defect.

**UNPACK EVERY SYMBOL, as hover and tap only. OVERRIDDEN in part, 27 November:** this retires the on-screen reading of the 2 October ruling (round PO, "in the same place and in one short sentence") and the 16 November clause "does not repeal unpack every symbol"; the two rulings now say one thing. His words: "Get rid of all the text that says an axis is a line from a feeling to its opposite… all that is junk. Strip it out. Everywhere on this page, even the things I didn't mention." What holds: every label, symbol, sign, number or term of art has a plain meaning a person can reach, from `engine/data/gloss.js`, through `unp()` or `unpAttr()`, on hover, tap and keyboard focus. A term with no reachable meaning still fails. What is gone: printing that meaning, or how a thing is drawn, counted, scored or sourced, or what to do with it, as a line beside or under a label. `unpSay()` is for a drill the person opened, never a surface. On a surface a person reads only the question, a name, a value, a reading about them, an empty state or refusal that names what puts it in, a `status()` report, and a disclosure about their data. A second control that sets what the questions already set is the same defect. `tests/nocaption.js` fails on anything else.
