# Decisions archive

Rulings from `DECISIONS.md` that are executed and done: built and on main, or marked
OVERRIDDEN, superseded or closed. Moved verbatim, nothing reworded, in their original order.
`DECISIONS.md` keeps every ruling still in force and unbuilt, every standing rule and every open question.

## The core atomizes, and the frame moves

**Zoom resolves the core.** CQ is not a primitive. It is intention times
integrity over resistance, and every one of those is a sum over things the
instrument already measures, so a solid disc with a number on it was the one
place in this product where a figure was drawn as though it had no parts.

Three layers, each a real decomposition, each fading in over its own threshold
rather than snapping:

    1.45  the triad. vitality, awareness and will, which the energy read is
          the mean of.
    2.30  the seven seats, each feather as long as that seat's share of
          integrity, which is bandIg over ten.
    3.40  the twenty one laws, one filament each at its own value. These are
          literally the numerator of CQ.

Feathers because that is what it looks like from the inside: a spine with
barbs, thinning to the tip, and the tip is how far that quantity actually
reaches. A short feather is a quantity that is not carrying. Four quarter-step
rings behind them turn the interior from a texture into a chart, so a person
can answer "how much" by looking rather than by hovering.

**The core grows as it opens**, by a factor that reaches about two at full
resolution. That is the one dimension inside the wheel that is not a reading,
and it is not pretending to be: an exploded view needs somewhere to explode
into, and every length inside it scales with it.

**Left drag was dead at every zoom.** It wrote `S.panx` and called `render()`,
and `render()` draws from `CX` and `CY`, which only `reframe()` ever sets.
Measured: a 72 pixel drag took `panx` from 0 to 72 and left `CX` at 332. The
move handler reframes now. `reframe()` also used to throw the pan away
entirely at zoom 1, which is the zoom everybody is at, so even a correct
handler would have done nothing there.

The travel budget is two terms and each is a reason: half the box, so the
wheel can always be repositioned whatever the zoom, plus however much of the
magnified wheel is currently outside the box, so a person who zoomed in can
reach the far edge of what they zoomed into and no further.

**A press on the core is a grab, and only a press that never moves opens the
reading.** It was opening the drill on pointerdown, so a drag starting on the
core could not happen at all.

**A non finite value can no longer brick the frame.** `CX` is read by every
draw and every hit test, so one NaN reaching it stopped the wheel for the
session with no error and no way back but a reload. Found by a probe that
forgot to pass its own argument, which is the second time this session a tool
lied before the code did.

---

## The boot

**The original arrival is the base, carrying Breath's outside rings and
Ember's address ticks, with thicker bands landing one at a time.** Per
`TASKS.md` EV: "I think the animation's very cool... I want the laws of
animation obeyed. Twelfth principles. I want the center point. That's the soul
itself to go from like collapse to expressed." Per EZ: "ease in and out to
perfection that you can feel. The solid bars come in solid and when they can
actually come in one at a time as well. The animation timing is good." Per FA:
"Breath, the outside rings I like. Ori, not so much. Bloom, not so much.
Ember, the secondary lines. Those are pretty cool... The one I like, needs the
kind of like thicker bands. To come in with better timing and animation."
EQ set the source: pull from "all these cool elements in our Field now"
rather than invent a new look. Built (FC, commits `4c0e533` and `0736da2`).
The design record is `DESIGN.md`, law 7.

## Profile sync, 9 October

*archived from DECISIONS.md, the open part stays there*

A seat finding (P1-E), not a ruling. The profile sync on main is dead code: `profileSyncEligible` in `ui/auth.js:189` asks `typeof profiles==='function'`, which is never true, so `authProfileSync` always skips and would throw at `:222` if it ran. It must not be switched on as is, because it uploads the whole profile, stories included, which contradicts the privacy words; it needs a sync and consent design first. The returning account bypass of the opening that depends on it is parked at `claude/p1e-bypass-parked` (`743df63`), `TASKS.md` PB1.

## Discover is the journal, imprints and release, and the app opens on it, 23 October

His words, across two messages: "I want to get rid of the Story or move the Story link. Sorry, attach the Story link to Discover. So we're removing the word Story. We're keeping the word Discover... the app opens on Discover. So when you click Discover, you only get the journal and the imprints and the release. If I click on play, then I get all the other tools." And: "Yeah, I've changed that rule. The most important portions of the app are core loop. The core loop is discover, play, flow, and embody. That really is the journal to the release. Plus the ritual."

- **Discover is one page, and pressing Discover opens it.** The journal, the imprints and the release are the three columns of the page that was called Story, and they have carried exactly those names since round QB ("I want journal, the word journal and prints and release"). The imprints are the middle column, what the journal reads, with the bank of every imprint held behind its bank button. The release is the third column, and its Run opens the release card. Nothing new was built for either word. Summary and Analytics are readings of the whole field and are not the imprints.
- **The word Story is off the bar and off every line that named the page.** The page's door is called Discover. Above phone width there is no second door under the Discover button, because it would print the word twice; on a phone, where the section buttons leave the bar, the door is the first line of the menu. A story is still what a person writes, so the word stays where it names the writing: the first run's writing step, the release card's grouping by story, the Trace chain's story step, the bank's grouping.
- **Play carries every other tool:** Field, Body, Compass and Character in his Play order, then Avatar, Summary, Intake and Analytics in the order they stood in Discover. The Avatar builds who a person is becoming and the Intake page is the questions, so neither is the journal, the imprints or the release. No identity integer moved.
- **The app opens on Discover** on a device with no memory, and the wordmark's home and the landing when the practitioner door shuts go there too. The opening is named once in the code, `TABHOME` in `engine/core.js`, because four places each named their own and the boot's own note records what that cost.
- **Default taken, his to overrule: the first arrival keeps its one landing on Summary.** The funnel's link and the first run closing, once per device, then wherever the person left off, exactly as ruled on 9 October. Why: that ruling is his and is about exactly this moment, a first time user arriving from the funnel, where the 23 October ruling is about where the app opens and names nothing of the funnel; and the gift's line ("Your gift: 100 patterns, no card. Everything is open.") is drawn on Summary as the page a new person lands on, held there by `tests/gift.js`, so moving the landing would take it off a new person's first screen or need it rebuilt on the journal page, which nobody asked for. Landing them on Discover was the first cut of this change and was measured working (the release column offered three of the record's held addresses with Run lit) before it was reversed for those two reasons. The cost: "the app opens on Discover" is true on every open but the first arrival, which meets Discover as the first section on the bar. Sending it to Discover too is one line, at `tabLandFirst` in `ui/panels.js`, once the gift's line has a place on the journal page.
- **Above phone width the row under Discover is empty and folds to its hairline,** so the journal page takes the line. His model of the bar, round KT, is that a section "opens up a secondary navigation underneath", and this one has none. The section buttons, where a press lands, do not move.
- **CLAUDE.md still says the app opens on the Field** (the 19 September paragraph and the 9 October addition to it). It was left alone in this change, and this entry supersedes it until that paragraph is updated.
- **Held by** `tests/landing.js`, which fails by name on the build from before this change, and `tests/functional.js`, which holds every placement by name.

## The Day One tutorial is deleted, not hidden, 23 October

His words: "Check to see if there's a second onboarding. Right now, there's been two onboardings. There's the one that we see, and there's a hidden one. I want that hidden one completely removed. We're not doing that anymore. We're going to be working on the funnel and we're going to be working on the flow into the site."

- **The hidden one was the Day One tutorial** (`ui/tutorial.js`, round NF): five cards, Journal, Discover, Understand, Release and Flow, on the onboarding's own full screen stage, with its own story entry, its own hand off to a first release and its own door on the journey record. No arrival opened it. Its switch, `DEV_PLAY_TUTORIAL` in `ui/login.js`, defaulted off, and the developer panel that could turn it on was deactivated at round RI on 3 October. Its one door was "Replay the Day One tutorial" in Account, under The opening.
- **The one that is seen is the onboarding** (`ui/onboard.js`): Arrive, Ask, Settle, Feel, Body, Story, Mirror, Next, the first release, then the end card. It opens once behind the login door on a profile that has not been through it. A record arriving from the quiz's link skips it, because `pImport` marks every record it takes as onboarded (`engine/schema.js`). Both unchanged.
- **Removed:** the module, its switch, its Account row, its five poses and its way of hiding the app (`shell/head.html`), the gate sections that walked its screens, and `tools/tutorial-motion.js`. The question left open at round NF, whether the tutorial should replace the onboarding, follow it, or stay a developer path, is answered: none of the three.
- **Kept, on purpose:** the sheet host the welcome after paying borrowed, renamed `#paidwelcome` and now its own; the chain the onboarding's end card draws its rows in; `ui.tutorialSeen` on the record; and `'tutorial'` among the doors a journey walk may name (`JOURNEY_DOORS`), because a record carrying an older value is read and never refused. The journey record landed on 9 October, after the switch panel was gone, so no person could have written that door; only gates did. `tests/journey2.js` still holds that such a walk resumes on the onboarding's own card and ends on its end card.
- **What else changes:** `sniffStory`, the full story reader, has no screen that calls it now. The tutorial was its only one. It stays in the engine, exported and held by `tests/engine.js`, and its route into screens was already ruled for after alpha (the 9 October entry above).
- **Held by** `tests/onboarding2.js`, section 2, which reads the running page: no name of the tutorial on it, no rule of its poses, no host of its own, and no row for it in Account. Those four fail by name on `45fe5649`, the build from before this change. The checks that rode the tutorial's screens and still describe the product moved: the stage checks (no card chrome, a ghost with no live control, nothing running under reduced motion) onto the onboarding's own stage, and the release question gate onto the same two calls the tutorial made, `stCommit` and `obMini` handed to `relPick`.

## Ruler's domain is Imperium. Ruled 21 November, closing the 4 November item below

His own words, 21 November: "Ruler is Imperium." That closes the one open
item PR #177 carried. The archetype to domain port (`engine/archdom.js`,
`engine/data/archdom.js`, `tools/regen-archetype-domain.cjs`) lands on main
with Ruler resolved to Imperium under the Architect root, `how:'ruling'`,
`ruling:true`, nothing open. The two readings recorded below are kept for the
record of why it was open, not as an argument against the ruling. What did
not move: the lookup still feeds nothing (not `affinity()`, not `buildSoul()`,
not `compute()`), and the soul map's ring position still disagrees with the
table for every archetype, recorded below under the 4 November entry and held
by `tests/engine.js`.

## OVERRIDDEN 21 November. Ruler's domain: Imperium or Power, still his to close, 4 November

PR #177 ported Reboot-OS's `canon_ARCHDOM` table and left Ruler open, because that
table's own row reads "Ruler: Architect", and Architect is a root, not one of the
19 domains, so the generator refused to guess which domain under that root. He
first ruled Imperium, on the sense that Imperium and rulership read as the same
word twice. He then reopened it himself, live, in his own words: "So it was
Imperium and Power are they exactly the same, or what's the biggest difference?
Because Imperium seems to suggest rulership, while Power suggests the seeking of
power. They look alike, but they're not the same." That is a question, and his
own reading of the plain English words, not a second ruling. A team member wrote
"Ruled: Power" here on the strength of research alone, with no closing word from
him, and that was wrong to write; corrected the same day. The two readings, so he
can close it with his own word rather than an inference on his behalf:

- **His own plain-English reading, in the quote above: Imperium tracks with
  rulership, Power with "the seeking of power."** On that reading Imperium is
  the better fit for an archetype named Ruler.
- **The book's own technical definitions point the other way, found twice
  independently.** Its own merge note: "Power consolidated from prior Directed
  Force + Royal (one can be a king or a warrior, they are both Power)." Its own
  worked trace example: "Power -> Sovereignty." Royal Consciousness, the book's
  words, is "Sovereignty. Courage, leadership, and responsibility for one's own
  reality... power that does not need to dominate," grouped with Power, not
  Imperium. The book's Imperium is "the executive layer. The capacity that
  selects action across time, sequences decisions, and overrides impulse,"
  grouped with Pattern and Story: self-command, not rulership. The engine's own
  seat data already seats Ruler at Solar (`ARCH[i].b`, `engine/data/canon.js`),
  the same seat as Power and Royal Consciousness; Imperium has no seat overlap
  with Ruler at all.

Not resolved here. Both readings are real; they disagree because the book's own
technical sense of these two words runs against their plain English sense. His
call, with both readings in front of him.

## Seven words that printed with no meaning or with two. Team call, 18 November.

He read "Pull, Overshoot, Installed and Self-read shadow have no definition
yet" on the status board and said he had no idea what it meant. This is what
the team decided, under his 2 October rule that every symbol is unpacked and
his rule of one word per concept. None of it changes a figure.

- **Pull, Overshoot, Installed, Self-read shadow** now have one sentence each
  in `engine/data/gloss.js`, the one meaning table, and every place that
  prints the word carries it on hover and tap: the Analytics tiles and cards,
  the session card, the axis card, the pole drill, the Compass and the
  record's ledger. Pull and Installed keep the wording the Analytics tile
  already had. Overshoot lost "at 60% and above", because the table refuses a
  percent, and says what it does to the fetter instead. Self-read shadow is
  said in one sentence where the tile had two.
- **Mask and Saboteur.** The Wisdom school glossary (`GLOSS`, `engine/data/kb.js`)
  opened on a different sentence from every tooltip. The canon (`mob-canon`
  4.3) makes a mask a developmental way of showing up and a saboteur a set of
  child fetters at magnitude, which is what the tooltip and `compute()` say,
  so the glossary row now opens on the tooltip's sentence and keeps the
  codex's own lines after it. Saboteur's "each one a fetter" became "a set of
  fetters". Mask's sentence gained "that you grow into" and says point for
  seat, to meet the point rename.
- **Integrity.** The word means how well you keep the laws, which is CQ, as
  the table, the glossary and "your integrity is your CQ" already say. The
  Compass and the energy drill printed a second figure under the same word,
  `r.Ig`, which is the law mean lifted by the poles and pulled down by
  overshoot. The canon does not name that figure, so the team took the
  wording the product already had for it, the percent registry's own "the
  laws lifted by the poles and pulled down by overshoot" (`engine/pct.js`),
  said as "your laws, lifted by what is installed and pulled down by
  overshoot". The rail's Will sentence, "how much of your integrity gets
  through the charge you are carrying", was left as it is: it prints no
  figure, and integrity there reads in its one meaning.

`tests/unpack.js` holds all seven: each of the four fails printed bare, each
of the three fails with a second sentence anywhere it is carried, and no
figure may be called integrity.

## canon.json is ported whole, as records beside the engine, not merged into it. Ruled 29 November.

His instruction, 29 November: the content should all be in one location, with the rest of the app's own records, wired into the graph and the intelligence layer, and it should not compete with the engine's own calibrated tables. His question was whether this needed a field by field merge at all, and the answer he accepted is no.

What that means, as built on 29 November:

- The eight parts of canon.json that had no table here stay where tools/canon-port.js put them (`engine/data/registers.js`). Every other part, the registers this repository already holds its own version of (NODES, SAB33, ARCH18, ARCH, MASKS, DOMAINS, SI and HARM and the rest) and the sections REG_MAP holds out of the product, is now a record set of its own, `CANON_REC` in `engine/data/canonrec.js`, generated from the vendored file by `tools/canon-records.js`. One record per row or key, canon.json's value untouched, under a code, CR001 on.
- The engine's tables stay what a reading is made from. Nothing computes from a canon record, and the gate scrambles every record and finds the reading unchanged. Where the two disagree, D1 to D16 in CANON-MERGE-PLAN.md still say whose call it is.
- A record is reached from the graph by one typed edge, `associated_with`, from the address, fetter, saboteur, complex, named super complex, mask, archetype or domain it describes (`traceCanonJoin`, `engine/canonrec.js`). The Character page's graph and the record graph Source AI reads are joined; the Source AI catalogue (`srcVoiceCanon`) lists every record by name. No profile, stored layer or day can carry one.
- One string is withheld, never reworded: canon.json's contraindication "Structural diagnoses stay with whoever manages them." fails the claims gate's medical rule, and engine.js ships inside the quiz page. It stays whole in the vendored file and the record names the rule that held it.

## The Summary rebuild landed 4 December, and its 27 November ruling outranks the 30 November team's pick on What is running

Found in the 4 December sweep of unmerged work: the Summary rebuild (his 27 November ruling, "The Summary is who I am today and what Source AI is seeing", below) sat on an unmerged branch, so the 30 November seat that took Psyche off the Field's rail could not see it and kept What is running on the Summary as "the team's pick". His ruling names it struck ("no What is running and no masks"), so with the rebuild on main the Summary carries neither, and `tests/psychepanel.js` D holds that. The team's pick is named once here as superseded; nothing else in the 30 November ruling moves.

## Source AI asks where it is felt, and stops guessing. Ruled 5 December, live; the picture size is the team's pick.

His words, live, asking for the team's analysis before a build: "The Source AI doesn't need to guess the person's body location. It needs to ask them. And it doesn't need to ask them right out of the gate. It needs to kind of build up a picture before it starts asking. Have your team analyze this because there's a couple buckets in here."

This overrides one clause of the 17 November tone ruling ("it guesses out loud instead of waiting to be sure", `ui/storyui.js`, and point 7's `EV_GUESSABLE` in `engine/qcheck.js`), for the place only. The rest of that ruling stands.

The four buckets, as found in the code:

- **The guess, said out loud.** `srcGuessAt` put "My guess is it sits behind your stomach." in five places: the first reply, the first ask, the Insight panel's summary, the answer rows ("... Does that fit?"), and the unused trigger question. The place was the lexicon's seat for the word, a table lookup, said from the first word. All five are gone, and `srcGuessAt` is retired. The voice reads the same lines, so the spoken conversation changed with the written one.
- **One rule, at every exit.** Point 7 now lets a place be said, flat or as a guess, only about a claim the person's own place words put there (`claim.placed`, from `srcPlaceSaid` in `engine/sourceai.js`, read off the sniffer's own place table). A yes to "Does that sound like you?" is a yes to the word, never to a place, so it no longer makes a place sayable. Because `srcVet`, `srcVetSay` and `srcVetLine` share point 7, this holds the written reply, the spoken reply, the rows, and Stage 7's model-written lines alike.
- **Ask, once the picture is built.** `srcPlaceReady` decides. The team's pick, open to his word: three things said (sentences or lines of the person's own, `SRC_PICTURE`) and the feeling has come back (two mentions, an earlier entry, or the person's yes). Then the question is his own document's body line, word for word: "Where do you feel it right now?". Before that the body questions are not offered at all. Never after Move on, never about a no, never once the person has said where. Their answer is said back in their words ("You said “upper belly”.").
- **Question 13 of `DESIGN-sniffer.md`, the address names.** The seats ruled the narrow form on 9 October ("no renderer prints that a person said they carry an address they did not name") and the Story chips already print the feeling and the point instead of the address (`ui/imprints.js`, 23 October). His words tonight answer the question itself, and go further than either option it named: the instrument does not choose the place and present it, it asks. Built tonight for the place in the body. Not built tonight: the release still runs on the four addresses the sort picked under a named feeling (`stFound`, `stRelModel`), and still shows their names. Asking which address is the follow up, named on the board.

Measured before and after, same words ("I was furious at him." / "He yelled at me in front of everyone." / "I am still furious tonight." / "It sits in my upper belly, like a knot."): the old build's first reply was "You said “furious”. You are carrying that. My guess is it sits behind your stomach." and it never asked where. The new build guesses nothing, asks "Where do you feel it right now?" on the third turn, and says "You said “upper belly”." back. Held by `tests/evidence.js` (group PLACE), `tests/srcline.js` and `tests/srcchat.js` (section PLACE), each run red on the old build first.

Found on the way, not changed: the sniffer's place table seats "stomach" at the sacral point, while Source AI's own wording for the solar plexus is "behind your stomach" (`SRC_WHY_AT`). A person who answers "my stomach" to a solar reading is placed at the sacral. Named for the sniffer seat.

## The answer moves the charge, and the release asks which addresses. Built 5 December on the ruling above; the shape is the team's pick.

The two items the entry above left for the next round, built on his same words ("It needs to ask them"), with no new ruling asked for.

- **The place a person says moves the charge there.** An answer to "Where do you feel it right now?" is kept on the story entry as `placed` (seat the question was about, the seat their place word sits at, their word), checked at the boundary by `vEntryPlaced` in `engine/schema.js`, and read by `storyPlace` in `engine/sniff.js` everywhere a stored entry is read (`parseStoryEntry`) and in the per address write at commit (`applyStoryAddr`). A named feeling keeps its name and lands on its own addresses at the new seat; a seat with none of that feeling takes it as one stated imprint, the rule parseStory already keeps for exhaustion at the solar plexus; a filled in feeling is filled in again there, still marked inferred. The amounts are not touched. Team's picks: only the answer to the body question counts, never a place word elsewhere in the entry; an answer naming two seats moves nothing; an answer at the seat already read is agreement and writes nothing. A record without `placed` loads and reads exactly as before.
- **The release asks which addresses.** After a commit, the Imprints release panel offered the three heaviest addresses the sort picked, all ticked, with Release live. Measured on "I am furious at my brother.": Pride, Arrogance and Competition ticked, and the address actually named Anger cut off as the fourth. It now offers what the words reached as a question, "Which of these fit you?", up to four (one feeling's worth at one seat, parseStory's own cap), none ticked, and Release counts only what the person ticks. The onboarding mirror's own rule, "Only a yes goes into your release", now holds on the ordinary release too. A pick from the bank is the person's own and is not asked again.

One line moved with it: Quick release, which sits above that list, said "Tick an address above to release." while nothing was ticked. It was never seen while the list arrived ticked, and every fresh entry shows it now, so it says "below" (`qrGoReady`, `ui/quickrelease.js`).

Measured on the real app, same words with the body question answered "In my chest.": the old build kept every address at the solar plexus and the entry had no trace of the answer; the new build stores `placed`, writes the per address charge on four Anger addresses at the heart, and asks which of those four fit.

Still open, named for the sniffer seat and not changed here: "stomach" sits at the sacral point in the place table (derived from the lexicon's "stomach knot" and "sick to my stomach"), while Source AI's own solar wording, the pattern catalog and the Plexus definition all say the solar plexus is "behind your stomach". So does the onboarding body picker, which files Stomach under Solar (`engine/data/onboarding.js`), and the Solar gloss, "the upper belly behind the stomach" (`engine/data/gloss.js`, `seat:solar`). The table entry comes from `SOMA_PLACE_WORDS` in `engine/sniff.js` taking its seat from the lexicon's "stomach knot" and "sick to my stomach", both `sacral` (`engine/lexicon.js`). Since this build that disagreement moves charge: "in my stomach" about a solar reading now moves it to the sacral.

**RULED, 5 December, his words: "Sacral is below the belly button, and the solar plex is at the diaphragm. So stomach sounds like it means sacral."** This closes the open item just above. The sniffer's own table was already right; the three other places that claimed the stomach for Solar were wrong, and are fixed to match: `SRC_WHY_AT`'s Solar line now says "at your diaphragm" (`ui/storyui.js`), the onboarding body picker's Stomach entry now files under Sacral (`engine/data/onboarding.js`), and the Solar gloss entry drops "behind the stomach" for "at the diaphragm" (`engine/data/gloss.js`). "In my stomach" now reads the same way everywhere a person can say it: sacral.

## The Release board's last three: the nerve mark on every imprint, connected lights, one imprint carried across. Built 5 December; every shape below is the team's pick, open to his word.

Read off the 3 December Release Executive Handshake in his Drive (its D15 to D18 and its section B), on his 5 December instruction to finish the modules sitting above 80 percent rather than send them for review.

- **Five rungs, his 3 December ruling, drawn for the first time.** `NERVE5` and `nerve5Of` (`engine/data/canon.js`): open under 20 percent, impaired 20 to 39, moderately impaired 40 to 59, heavily impaired 60 to 79, blocked 80 and over, read off the whole percent the screen prints. The board's own line said "four-rung"; his 3 December ruling of five overrides the four, so five is drawn. `NERVESTATE` (four) is left as it is because nothing on a screen draws it any more and its gate holds its words; the Body page's flow steps read a different number (pass) and stay the Capture board's cap-nerve-icon-unify.
- **The mark.** One ring, crossed by how much is held: empty, a bar a third across, a half bar, a full bar, crossed out. Four of those are the Insight rail's 20 November shapes, kept so a person who learned them reads them; the bar a third across is new for the rung he added. `NERVE5GLYPH`, `nerve5Html` (`ui/component.js`).
- **One pill size, and lighter reads more open.** Every Imprints pill is 14px type, one height. Its weight is the mark plus the pill's density: the wash runs 6 to 22 percent of the seat colour and the edge 22 to 52 across the held weight over 10, child patterns 42 to 66 so their band never meets the plain one. A ghost has not landed and carries neither.
- **Selection lights what is connected.** A pick lights, dashed in the pick's own gold, every address one computed saboteur holds with it (`impRelated`, `ui/imprints.js`), and lights the rule under its seat. Nothing is lit that the reading does not hold, an inferred ghost lights nothing, and a plan that cannot see saboteurs sees no lights, because a connection is a saboteur reading. Pressing again puts every light out.
- **One commit repaints every panel.** Measured first: a release already ends in one `render()` that redraws the bank, the release column, the vault count and the Insight reading from the saved record, so this was held rather than rebuilt. The lights are now read off that same reading, so a release that moves a saboteur moves its lights in the same paint.
- **Mockups, built instead of sent: the third of the handoff's three concepts, "imprint constellation", as one imprint recognisable across the release.** The release column row wears its bank pill's mark, and each address on the results shows the mark it wore when picked and the one the record holds after the write, with both meanings on the tip. The other two concepts (a living field, bilateral choreography) were not built: the run already splits left and right channels and names the phase, and the field is the Insight rail's and the Field's, which this does not redraw.

Held by `tests/relsignals.js` (real Chromium, report only first), each group failing on the build before this for the reason it names, and by `tests/engine.js`'s five-rung block.

## OVERRIDDEN, 18 December: Source AI (CQ) is warm, friendly and curious. His ruling, 18 December. Built.

This overrides the earlier "mechanical, no soft wellness language" tone for Source AI's own spoken and written replies only; every other surface keeps the house voice. Warm: it welcomes the person and acknowledges what they said before it asks. Friendly: plain everyday words, short sentences, contractions allowed. Curious: when it asks, it asks one real, specific question that follows what the person just said, never an interrogation. What does not move: the safety line and crisis door win over everything, every line still passes `srcVetLine` and `srcLineOk`, the claims contract holds, no diagnosis, no feeling claimed, no praise or cheerleading, no em dashes, sentence case, never a bare 112. Device lines in `ui/storyui.js` and the clarify family line in `engine/qcheck.js`; the server prompt's `TALK_TONE` in Reboot-OS `atuned/server/src/talk.js`, on branch `claude/cq-personality-18dec`, not merged.

## Undo and redo are removed, 20 December

His words: "Get rid of undo. I'm not having that anymore. There's nothing to
undo anymore. Remove that from the code. It's now junk." This closes round JZ
(27 September, "let's hide undo redo it's not really necessary"), which hid the
arrows and left the engine behind them. Both are gone now: the stack, the
arrows, the Ctrl+Z and Ctrl+Y chords, the undo sound and the receipt and hit
log helpers only undo used. Failure restores (a refused save, an atomic
import) are not undo and stay. A record saved earlier that carries an `undone`
receipt or a `void` session still reads correctly.
