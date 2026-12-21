# Decisions archive

Rulings from `DECISIONS.md` that are executed and done: built and on main, or marked
OVERRIDDEN, superseded or closed. Moved verbatim, nothing reworded. `DECISIONS.md` keeps
every ruling still in force and unbuilt, every standing rule and every open question.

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

## canon.json is ported whole, as records beside the engine, not merged into it. Ruled 29 November.

His instruction, 29 November: the content should all be in one location, with the rest of the app's own records, wired into the graph and the intelligence layer, and it should not compete with the engine's own calibrated tables. His question was whether this needed a field by field merge at all, and the answer he accepted is no.

What that means, as built on 29 November:

- The eight parts of canon.json that had no table here stay where tools/canon-port.js put them (`engine/data/registers.js`). Every other part, the registers this repository already holds its own version of (NODES, SAB33, ARCH18, ARCH, MASKS, DOMAINS, SI and HARM and the rest) and the sections REG_MAP holds out of the product, is now a record set of its own, `CANON_REC` in `engine/data/canonrec.js`, generated from the vendored file by `tools/canon-records.js`. One record per row or key, canon.json's value untouched, under a code, CR001 on.
- The engine's tables stay what a reading is made from. Nothing computes from a canon record, and the gate scrambles every record and finds the reading unchanged. Where the two disagree, D1 to D16 in CANON-MERGE-PLAN.md still say whose call it is.
- A record is reached from the graph by one typed edge, `associated_with`, from the address, fetter, saboteur, complex, named super complex, mask, archetype or domain it describes (`traceCanonJoin`, `engine/canonrec.js`). The Character page's graph and the record graph Source AI reads are joined; the Source AI catalogue (`srcVoiceCanon`) lists every record by name. No profile, stored layer or day can carry one.
- One string is withheld, never reworded: canon.json's contraindication "Structural diagnoses stay with whoever manages them." fails the claims gate's medical rule, and engine.js ships inside the quiz page. It stays whole in the vendored file and the record names the rule that held it.

## The Summary rebuild landed 4 December, and its 27 November ruling outranks the 30 November team's pick on What is running

Found in the 4 December sweep of unmerged work: the Summary rebuild (his 27 November ruling, "The Summary is who I am today and what Source AI is seeing", below) sat on an unmerged branch, so the 30 November seat that took Psyche off the Field's rail could not see it and kept What is running on the Summary as "the team's pick". His ruling names it struck ("no What is running and no masks"), so with the rebuild on main the Summary carries neither, and `tests/psychepanel.js` D holds that. The team's pick is named once here as superseded; nothing else in the 30 November ruling moves.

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
