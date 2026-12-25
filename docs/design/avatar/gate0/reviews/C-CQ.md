> Review from reading code and headless runs. No browser or server tests. Nothing here was built when it was written. Owner go-ahead, 24 December: build the logic now, content later.

# What CQ must do in the avatar and quest design, and whether it can today

Tomas Egilsson, 24 December 2026. Read only.

**What was checked.** App code at trunk `d54e309a7`, server code at reboot-os main `369a3a47`, the handshake at `6b7e6b910` (24 December, 11:51 Pacific). CQ is the engine and the voice; SeaQ is its talking name.

**How sure this is.** I read the code and ran the pure engine file in Node for five small checks (marked "ran"). I ran no test suite, no browser and no live model or voice call. "Built and tested" means the code is on trunk and a test for it is wired into the publish. It does not mean anyone has watched it on atuned.world.

**The four CQ commits.** `1d33d8180`, `6aae34df0`, `d794fddbe` and `22743b2f3` are all in trunk's history. Verified.

**Work in progress counted here, so it is not designed twice.** None of these is on trunk yet: `setup-in-the-talk` (the two avatar questions), `day-reading-model` (the daily reading), `lucid-talk`, `pluck-w1`, `sniff-fix-gates` (talk and naming fixes). The last three edit `ui/hub.js` or `ui/storyui.js`, which is where most new CQ work would also go.

Paths are under `atuned_src/` unless they start with `funnel/`, `srv/` or `tests/`.

## 1. The matrix

| Id | What the owner ruled, plainly | What exists today | State | What would change | Test that proves it | Risk | Confidence |
|---|---|---|---|---|---|---|---|
| C01 | CQ guides the quiz (3) | The live quiz is 59 fixed statements with no CQ in it. "SeaQ narrative read: planned, not implemented" `funnel/quiz.html:2919`. A CQ asked quiz of 42 items sits dark behind `?quiz=3` (`engine/data/quizcq.js`, `funnel/quiz.html:3154`) | disconnected | Join the dark quiz to the account and record, then switch it on | Finish the quiz as a new person; every answer is on the one record in the app | High, it is the front door | High |
| C02 | SeaQ is introduced before the funnel ends (3) | Not named to the visitor anywhere on the live quiz | missing | One short introduction near the end | Walk the funnel; the name appears before sign up | Low | High |
| C03 | CQ guides the summary (3) | CQ reads the first two lines of the day (`ui/hub.js:363`) and what changed (371). It does not walk the quiz result | partial | A card that reads the baseline back, one part per turn | Ask "take me through my results" after an imported quiz | Medium | High |
| C04 | Asks "Who are you becoming?" and "Who are you releasing?" in talk (3, A01) | Built on `setup-in-the-talk` `e2b671380` (`engine/hubsetup.js`, `ui/hubsetup.js`), a yes before each save. Not on trunk | built not verified | Merge after the talk branches; try by hand | Its own `tests/hubsetup.js`, then a new person on the site | Medium, shares the hub | High |
| C05 | A half finished setup resumes; skipped, unanswered and confirmed are different (3, A03) | The red ring shows a waiting question (`ui/avatarui.js:3061-3077`). On the branch an answer not yet agreed to is lost on reload, and skipped is not told apart from unanswered | partial | Three stored states per question | Reload mid setup; the same question returns, a skipped one does not | Medium | High |
| C06 | CQ asks more questions in talk to refine the archetypes (2) | No such question exists. "Finish the quiz" and "I want to work on my inner rebel" are not understood (ran) | missing | A question card for archetypes, one per turn, answers stored | Two close archetypes; CQ asks the question that separates them, and stops | High | High |
| C07 | One question at a time (3) | Line check rule 1 (`engine/qcheck.js`); one staged question at a time (`HUB.armed`) | built and tested | Nothing | Existing exam and line gates | Low | High |
| C08 | Archetype tendencies are proposed with evidence, not imposed (2, 3, A04) | CQ says "Your first archetype is X, and your second is Y" (`ui/sumtalk.js:86`, `ui/hub.js:368`). No evidence, no margin, stated as fact. See section 3 for a wrong answer it gives now | partial | Say what they answered, ask if it fits, say nothing when it is a tie | Tie, blank and clear cases each get the right sentence | High, it names a person | High |
| C09 | The person can correct an archetype and CQ respects it (2, A04) | "I am not a warrior" and "change my archetype" are not understood (ran). Nothing stores a yes or no about an archetype | missing | A stored yes, no or changed for each archetype | Say no to one; it is never proposed again until they reopen it | Medium | High |
| C10 | All twelve are open from the start (1, A04) | The page was hidden on his 18 November ruling (`AV_ARCH_SHOWN=false`, `ui/avatarui.js:1722`) | conflicting | The newer ruling wins; redesign, then show | All twelve open on a blank record, by tap and by asking CQ | Medium | High |
| C11 | Personal releases (3) | CQ offers a release from their own words or their heaviest place and says which (`ui/hub.js:173-194`, 320) | partial | Tie it to the quality or quest they chose | Two people, two records, two different releases, each with a true reason | Medium | High |
| C12 | Personal reframes (3) | One affirmation for one quality, kept on a yes (`ui/hub.js:479-511`). It refuses the person's own words | partial | Accept their own words; link to their quality | Say your own line, agree, find it in the record | Low | High |
| C13 | Personal rituals (3) | Trunk opens the ritual page. The setup branch asks practice, days and time, then "Add it?" | partial | Merge the branch, then pick by their own qualities | One yes makes one ritual; asked twice still one | Medium | High |
| C14 | Personal challenges (3) | "Suggested:" plus the first three of a fixed list, the same for everyone (`ui/avatarui.js:4188`, called with an empty reading) | partial | Rank by their reading, or stop calling it a suggestion | Two different records get different picks and different reasons | Medium | High |
| C15 | Desired qualities link to the body seats where supported (3) | The two avatar answers sit by seat and reach CQ's notes. A goal writer exists (`engine/practice.js:1065`) and nothing calls it | disconnected | Use that writer after the person confirms the link | Say a quality, agree the link, see one goal | Medium | High |
| C16 | CQ may recommend a quest; the person decides; never enrol for them (7, A08) | No quest object, no recommend card. "Recommend a quest" and "give me a challenge" are not understood (ran). The rule "a reading never enrols anyone" already holds (`engine/achieve.js:309-311`) | missing | Quest definition first, then a card, then a yes into the existing writer | Recommend, say no: record unchanged. Say yes: one enrolment, one receipt | High | High |
| C17 | CQ never changes or flags a quest level (10, A09) | CQ cannot touch a level today, which is right. But a level is counted from done days, 21, 42, 63 (`engine/practice.js:624`), not chosen | conflicting | Owner question 1, then a level the person picks on the quest screen | Ask CQ to change it: it opens the screen, writes nothing, comments on nothing | High, old receipts | High |
| C18 | CQ detects a pattern and shows the evidence (9) | It finds repeats and quotes one line of theirs, letter for letter (`engine/catch.js`, `engine/threads.js`). The reader misses about two thirds of what it should hear (`SNIFF.md`) | partial | Show dates and quotes behind every pattern claim | Every claim opens to the entries it stands on; no entries, no claim | High | Medium |
| C19 | The person, not CQ, confirms a quality is embodied; finishing is not embodying (8, 9, A07, A12) | Behind the hidden page, code calls the top three archetypes "embodied" by arithmetic (`ui/avatarui.js:611-616`). No place to store a person's own confirmation | conflicting | Remove that label; add a dated confirmation the person makes | Finish a quest: still not embodied until they say so | High | High |
| C20 | A correction stays inside the current quest unless they approve more (11, A14) | Every "no" today is global (`engine/srcmodel.js:543`, `ui/storyui.js:4989`) | conflicting | Give each "no" a scope | A no in quest A leaves quest B and the main reading alone | Medium | High |
| C21 | A big change to a running quest needs a yes, and progress is kept (8, A10) | No plan version, so nothing to approve | missing | Versioned plan on the enrolment; a preview; a yes | Decline: plan and days identical. Accept: old days and receipts still there | High | High |
| C22 | CQ can explain every recommendation and show where to go (3) | It can open any page (`ui/hub.js:377-386`) and gives a reason for a release and an avatar place. Challenge suggestions carry none. "Why did you suggest that", "how do you know that" and "show me where" are not understood (ran) | partial | Every suggestion carries its reason and its page; one "why" ask reads them | For every suggestion, ask why, then where; both answered from the record | Low | High |
| C23 | Never says saved or done without a receipt (A19) | Cards speak after the save returns (`ui/hub.js:228-244`, 505). A model reply that claims a job is replaced by "I have not changed anything." (`ui/storyui.js:5293`) | built and tested | Give each new quest action its own receipt | Make the save fail on each new action; CQ says it did not save | Low now, high for quests | High |
| C24 | Survives an interrupted voice (A03, A19) | You can talk over CQ on desktop Chrome with permission (`ui/talkover.js`). Phones and Safari cannot. Not tried by hand on a phone or Mac | partial | Owned by the talk branches | Cut in during each question; the question is still there and nothing was saved | High | Medium |
| C25 | A repeated command does one thing (A19) | A second yes is ignored for 3 seconds (`ui/hub.js:637`). A second enrolment is refused by name, "it is on already" (ran) | built and tested | Same guard for each new quest action | Say yes twice, slowly and quickly; one row | Low | High |
| C26 | Declined consent blocks what was not allowed (A18) | Past entries can be switched off in Settings and that no is honoured (`ui/storyui.js:3249-3256`). With no answer given, the default is yes for now. Declining the model stops it. There is no way to say it in talk, and a place the person never named is still sent as a guess (`ui/storyui.js:4992`) | partial | Send only named or agreed places; list what may be read | Consent off, inspect the request: nothing earlier is in it | High, private data | High |
| C27 | Two people can never see each other's evidence (A18) | Notes, threads and staged jobs are held by person; a two person test exists (`tests/personbrief.js`) | built and tested | Add every new quest and archetype field to that test | Two people, one browser, no crossing | High if missed | High |
| C28 | A body place is named only if they named it or agreed | CQ asks "Does that fit?" (`engine/sourceai.js:568`), but only after telling them the place, and C26's guess still leaves | partial | Same fix as C26 | A story with no place: no place in the request or the reply as fact | Medium | High |
| C29 | CQ never recommends a doctor | Filter on every brief (`engine/srcmodel.js:598-606`), rule in the server prompt | built and tested | Hold quest and starter kit words to it too | Run every new line through the filter | Low | High |
| C30 | Nothing is kept without a yes | Stories, catches and affirmations ask first. A "no" to a release still writes a thread quietly (`ui/hub.js:571-579`) | partial | Ask, or do not write | Name something, say no; the record is unchanged | Low | High |
| C31 | A person is not hammered; CQ is not stern | One offer a day, seven days rest, dropped for good on a no (`engine/threads.js`). Tone has only met a stand in model | built not verified | Quest reminders share the same daily limit | A person with a quest, a thread and a ritual gets one nudge | Medium | Medium |

## 2. Where two documents say different things

1. **How far a correction reaches.** Handshake 2.11: "scoped to current quest by default, no automatic global learning." Mirror design, same day: "A correction removes it everywhere." The live code is global. The mirror file was written about three and a half hours before the handshake, and by our team, so the handshake is newer and wins inside a quest. **Team pick:** a no given on a quest screen stays there; a no in open talk stays global as now. They can both be true.
2. **Levels.** Handshake 2.10: "Quest levels are entirely user-directed." Live rule of 18 December: a level is earned at 21, 42 and 63 days. The handshake's own example, "21-day quest, Level 2, day 7 of 21", cannot happen under the live rule, where Level 2 starts at day 42. A15 also says "current levels follow verified rule", so the handshake disagrees with itself. Owner question 1.
3. **Embodied.** Handshake 2.9: "person reflects and confirms embodiment." The hidden page calls three archetypes embodied by arithmetic. The handshake is newer. Take the label out before that page is ever shown.
4. **Showing archetypes.** 18 November: "let's hide the archetype tab." Handshake 2.1: "All twelve archetypes available from the beginning." The handshake is newer and wins, after a redesign, since his reason for hiding it was not knowing what it was for.
5. **Talking or tapping.** 21 December: "No spoken answers", tapped in the quiz and the alpha. Handshake 3: "Questions one at a time by conversation; no forced slider in conversational setup." The handshake is newer for setup and silent on the quiz. Owner question 2.
6. **Who may name an archetype.** Handshake 3: CQ "proposes tendencies". The server prompt forbids the model to name a label the person did not say, and the line check blocks archetype names in talk. A line spoken by one of CQ's own cards is allowed (ran). So a proposal must be a card built from the record, never a sentence the model makes up. No rule needs loosening.
7. **No new saved fields.** CQ design D5 changes no saved record. Quests, archetype answers and embodiment all need new fields. Both hold if this is a later stage with its own migration.
8. **An evidence event store.** The CQ design lists it as deliberately not built. The handshake says "Existing event IDs and writers take precedence" and that its event is a logical contract. Compatible: extend existing receipts, build no second store.
9. **Skipping the first run.** Handshake: "no user skip (developer only)", matching his rulings of 19 and 21 December. The card still has a Skip button (`ui/firstrun.js:101`). This is a plain defect, not a question.
10. **Summary.** Handshake 2.12 removes the page. The plan puts that after 4 January. CQ's archetype and stack answers live in a Summary file (`ui/sumtalk.js:76-90`) and its morning lines come from the daily summary, so deleting files would break CQ. Move the page, keep the readers.

**Settled, no question needed.** "The Negotiator" and "Victim" are saboteurs in the app's own tables (`engine/data/canonrec.js:233`, 203), not archetypes. "Inner Rebel" is the Rebel archetype. A quest therefore carries both kinds of name in separate fields.

## 3. What an honest archetype tendency needs that we do not have

**A wrong answer CQ can give now.** I ran the scoring with twelve blank answers, and again with twelve equal answers. Both times it picked Warrior, Sage, Rebel, Caregiver. That is just the order of the list. A blank is written as zero (`funnel/quiz.html:2969`), and a tie keeps list order (`engine/archseed.js:90`). Because a quiz score is then on the record, CQ treats the pick as the person's own and says "Your first archetype is Warrior, and your second is Sage." I did not check how often a real visitor finishes with ties.

**What the quiz gives.** One statement for each archetype, rated 0 to 10. One answer cannot be checked against another, so it is a self rating and nothing stronger.

**What the sniffer (the part that reads stories) gives.** Nothing. It has no archetype in it. It hears distress, not ways of acting. I ran six lines that show how a person acts, such as "I stood up to my boss today"; it found nothing in any of them. The only link from stories to archetypes is the body seat, and five of the seven seats hold two archetypes each (Rebel and Jester share the throat), so a story can never tell those pairs apart. Using it as evidence would be a guess dressed as a finding.

**Answers sit in five places that do not talk to each other:** the quiz, the hand pick, the 18 either or questions in the app, the dark quiz, and the 1 to 5 ratings on the avatar, which nothing reads.

**What it needs, smallest first.**

1. Blank stays blank. Never zero.
2. A margin before a name. The dark quiz already has a good rule (`engine/quizresult.js:89-114`): all twelve answered, the top at 7 or more, and at least 3 above their own average. Reuse it. Otherwise say "Nothing stands out yet."
3. Say the evidence and ask. "You rated standing your ground highest, 9 out of 10. That is the Warrior. Does that fit?"
4. A stored yes, no or changed, with a date. Their answer outranks every score.
5. Either or questions to split close pairs. The 18 already exist.
6. Later, things they said they did, quoted with a date and agreed by them. This needs the model to point at a line, as the story catch does now, with the app checking the quote.

**The simpler thing wins.** Steps 1 to 4 need no model. Do not show a percent: with one answer each there is nothing to calibrate it on.

**How to test it without labels.** Count how often people say yes to the first proposal, against a proposal picked at random from the archetypes they rated above their own average. If CQ does not beat that, it has found nothing. Yes rates alone run high because people agree with flattering names. Too few alpha users will exist to settle this; treat it as a watch, not a result.

**Privacy, checked first.** Steps 1 to 5 can run on the device with no new sharing. If the talk model is on, a confirmed archetype is already part of CQ's notes. Step 6 sends the entry to the model, so it needs the same consent as the catch.

## 4. Size, and what fits before 4 January

Sizes: S is one small change with one test. M is several files. L needs its own design and a record change.

**Can land before 4 January, after the talk branches merge, in this order**

| Piece | Rows | Size | Touches |
|---|---|---|---|
| Blank is not zero, ties name nobody, and the archetype sentence says what they rated | C08 | S | quiz, `engine/archseed.js`, `ui/sumtalk.js`, `ui/hub.js:368` only |
| Stop sending places nobody named | C26, C28 | S | one line in `ui/storyui.js`; already fixed on `day-reading-model` |
| A "no" to a release writes nothing | C30 | S | `ui/hub.js:571-579` |
| Challenges stop saying "Suggested" with no reason | C14, C22 | S | `ui/avatarui.js:4188` |
| Remove the first run Skip | conflict 9 | S | `ui/firstrun.js` |
| Publish the two setup questions | C04, part of C13 | M, already built | hub files; only if the talk fixes are green first |

If time is short, keep the first two. They stop CQ from saying or sending something untrue.

**Must wait**

| Piece | Rows | Size | Why |
|---|---|---|---|
| Archetype yes and no store, close pair questions | C06, C09 | M | New record fields and new hub asks |
| "Why did you say that" for everything | C22 | M | New hub ask while the hub is being repaired |
| Setup that tells skipped from unanswered | C05 | M | Follows the setup merge |
| Twelve archetypes shown, starter kits | C10 | L | Redesign and a lot of writing |
| Quests: definition, recommend, enrol, level, change | C16, C17, C21 | L | No quest object exists; needs migration |
| Embodiment confirmed by the person | C19 | M | Belongs with quests |
| Corrections with a scope | C20 | M | Meaningless until quests exist |
| CQ asks the quiz | C01, C02 | L | Changes the front door |
| Summary page removed | C03 | L | Already planned after 4 January |
| Model reads actions as archetype evidence | C18 | L | Needs consent, exam cases and real use |

**The build order after 4 January.** Record fields first, then archetype yes and no, then one hand written quest from end to end, then CQ recommending it, then generated quests last. A generated quest before a hand written one works gives nothing to compare it with.

## 5. Three questions only the owner can answer

**1. What is a quest level?** Your example says "21-day quest, Level 2, Day 7 of 21". Today Level 2 is what you earn after 42 days.
- A. It is how hard you choose to go. The 21, 42 and 63 days stay, under a different name such as "steps". Cost: large, one new word on screen. Old progress is safe. **My pick.**
- B. Replace earned levels with chosen ones. Cost: large, and old earned levels need converting.
- C. Keep it earned and drop choosing. Cost: small, but it goes against section 2.10.

**2. May people answer CQ's archetype questions out loud in the alpha?** On 21 December you said "No spoken answers". The handshake says "Questions one at a time by conversation".
- A. CQ asks in talk; the person can speak or tap. Cost: medium, and it leans on the voice, which cannot be interrupted on phones.
- B. CQ asks in talk; the person taps for now. Cost: small to medium, the tap questions exist. **My pick until the voice is proven on a phone.**
- C. Keep it out of talk. Cost: none, but the handshake is not met.

**3. What may CQ use as evidence for an archetype?**
- A. Only what they answered and what they said yes to. Cost: small, no new sharing, always explainable. **My pick to start.**
- B. Also things they did in their stories, quoted back and agreed. Cost: large, each story is read by the model for this too, and it needs its own consent line and exam.
- C. Also a guess from where their stories land in the body. Cost: small, and I advise against it: five of the seven places cannot tell two archetypes apart.
