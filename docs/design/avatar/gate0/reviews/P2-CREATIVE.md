> Review from reading code and headless runs. No browser or server tests. Nothing here was built when it was written. Owner go-ahead, 24 December: build the logic now, content later.

# Pass two: five views on the Avatar, the twelve and quests

24 December 2026. Read on origin/trunk `28445abe9`. No product code was changed and no browser was opened.

**Who wrote this.** One reviewer, looking five ways. These are not five people agreeing with each other. Where two views clash, the clash is real and it is left in.

**What I checked myself.** The handshake, all four pass one files, the four pictures, the Avatar source and the rulings. I ran two small sums on the engine, both shown below. The reactions of Angela, Derek and James are my reading of the example people in the app. They are not user tests.

**Words used.** *CQ* is the coherence score. *SeaQ* is who talks to you. An *archetype* is one of twelve characters. A *saboteur* is a habit that works against you, such as Pleaser. A *kit* is what each archetype comes with. A *seat* is one of the seven places on the body, Root to Crown.

---

## 1. Creative director

**My answer: the idea is right, and half the machinery argues against it.**

The handshake says archaeology: you were whole, and something covered you. Then it asks for twelve sub-avatars, twelve kits, levels, achievements and a development state each. That second list is how you build a collection. Put twelve things with a state in front of a person and they will try to fill all twelve. Nobody digs like that.

**The app's own words already settle it.** The Wisdom school entry says: "Release work changes where a pattern points, not what the archetype is." (`engine/data/kb.js`, line 33.) On 16 October you said: "the archetypes themselves should be 100%. The limiting beliefs are going to drag it down." So an archetype does not level up. It starts whole and gets covered.

**The one idea: nothing is added. Something comes off.**

Every part gets one test. Does this show something coming off, or something being gained?

| Part | Passes? | My call |
|---|---|---|
| One avatar, never reset | Yes | Keep. It is the whole product |
| Twelve archetypes, all open | Yes, as doors | Keep twelve doors |
| A development state for each of twelve | No | Cut. Say what is covering the one you opened |
| Kits | Yes, if the kit starts with what to put down | Belief first, practice second, gift last |
| Chosen level | Neutral | Keep. It is effort, never rank |
| Achievements | Only as a record of what happened | A dated line. Never show an empty slot waiting to be earned |
| Quests | Yes | One at a time. It ends |

**The defect nobody has named: the Pattern tab in the new mock-up.** It is five stacked red bars, each with a percent: 59, 60, 81, 82, 72. A person opens "who I am becoming" and gets a ranked list of what is wrong with them. That tab is also the likely place for archetypes. Put the twelve under it and the whole design reads as a scoreboard of faults.

- **Cause:** Summary's contents were moved across in the order the engine holds them, not the order a person needs them.
- **Move:** show one line, the heaviest pattern, by name. The other rows open on a tap. No bars. This is in the mock-up, so it costs nothing to change now.
- **Risk:** Derek, the example who wants the numbers, has one more tap.

**Grade, my judgement:** the idea is an A. Built exactly as listed, a C plus. With the cuts above, a B plus. It gets to A only when a person can see something come off.

---

## 2. Art director

**What the avatar shows today** (`ui/avatarui.js` 984, `ui/avstagefx.js`)

- One line figure. No face, no clothes, no person's likeness.
- Seven points down the middle. A point gets **smaller** as weight leaves it, and its colour fills as its patterns close. That already is shedding. It is the best thing we have and nobody points at it.
- Coloured bands around the body, and a moving field.

**The finding: the biggest thing on screen barely moves when a person changes.** The bands are shares of a whole. I ran the band sum with the mock-up's own seven figures, treating each as how open that place is, then opened Root from 35 to 60 percent.

| | Before | After |
|---|---|---|
| Root's band | 0.63 | 1.04 |
| The other six | 0.99 to 1.29 | each about 3 percent **thinner** |
| The whole field | 7.23 | 7.45, about 3 percent bigger |

So somebody does a lot of real work at one place, and the glow around them looks the same. Six bands even shrink a little. The sum is your ruling and it is true as a sum. It is the wrong place to promise "watch yourself change".

**The move: show change by comparing, not by adding.** Press and hold, and see the day you started. Let go, and see today. No number needed.

- The date strip on the avatar can already step back to an earlier day.
- Its limit today: only the seven points go back. The body and the field stay at today, and the page greys them. So the honest first promise is "your seven points, then and now". Not "your whole avatar, then and now".

**The sub-avatars**

- **What exists:** twelve line icons. No figure for any archetype.
- **What will not work:** one figure lit differently for each. Five pairs share a seat, so Rebel and Jester would be the same picture. I ran the engine's own archetype figure on the six example people the voice guide uses. The most different answers any of them got across twelve was seven. Angela's twelve sat between 92 and 96. The body reading cannot draw twelve characters.
- **What I would make:** twelve small line poses of our one figure, one for each archetype's own action. The Warrior steps in. The Sage stops. The Rebel pushes back. Same line, same weight, ring and not fill.
- **How a pose changes:** it wears a second, looser outline. That is the habit covering it. The outline opens in places as things are released, and comes off when the person says it is off. Three drawings: on, open, off.
- **What it costs:** 12 poses, 3 states, 36 drawings, plus the phone size. It is the biggest art job in this plan. Draw three first.
- **Fix on the way:** the Lover and Caregiver icons are the same heart. The Lover only adds one line. At 24 pixels they are twins.

**Phone and less motion**

- In the 390 wide mock-up the figure's body is about 100 pixels across and the points are a few pixels wide. A change inside a point cannot be seen there. On a phone the seven lights under the figure must carry it.
- Reduced motion already gets a still field in the code. The change must read in one still picture, or it does not count as shown.
- The art never dims because somebody was away.

**On the percents beside the seven lights:** the light already says it. I would show the number on a tap. Seven percents in a column read as a school report.

**Honest to promise now:** points that shrink, a then and now for those seven, a line icon for each archetype.
**Not honest yet:** twelve characters that grow, or a whole body that transforms.

---

## 3. UI and UX director

**The quest screen asks for eight things. A person holds about four.** Two of your rulings also apply: symbol, then header, then body, and no captions. Nothing has to be cut. It has to be grouped.

| Group | What is in it | How it looks |
|---|---|---|
| 1. The quest | Title, and its intention under it | Archetype icon, then the title large, then one line |
| 2. Today | Release, Reframe, Challenge | One large button for the next one. The other two are small marks beside it |
| 3. Where you are | Duration and progress | One strip: "Day 7 of 21". It says both |
| 4. What it is about | Archetypes, patterns, level | Small named tiles in one row. Each opens on a tap |

- **"Day 7 of 21" is allowed.** The rule against counting toward a total is about readings of a person. This is a calendar.
- **Level** is a tile that opens the choice: minutes, effort and the practices, side by side, before you pick. It never lights up or asks for attention.
- **Meanings** open on tap, hover and keyboard. None is printed. Your handshake wants "labels visible with short plain-language explanation". A visible label with its explanation one tap away meets both rulings.
- **Pause and stop** sit on the screen itself, not in a menu.
- **On a phone** the today button must be on the first screen, with no scrolling.

**Twelve doors without a wall of twelve**

- The page shows **one, at most two**: the archetypes you are working with now.
- Under them, one door: "All twelve".
- It opens a sheet, three across and four down. Icon and name. No bar, no state, no lock, no dimming.
- The ones close to you come first. If the quiz was blank or tied, nothing comes first.
- Do not bring back the old wheel. You could not tell what it was for. The new page answers that by opening on one character and one thing to do.

**Where Summary lands**

| From Summary | Where in Avatar |
|---|---|
| Today's line and one thing to do | Top of the right side, always there |
| Birth chart, numbers, the four points above and below the body | Sky |
| Saboteurs and the layers above them | Pattern. The heaviest shows, the rest on tap |
| Places and nerves | Body |
| Field and momentum | Energy |
| Marks earned | A list behind Whole. Not a fifth tab |
| Quest | Its own screen. Today's step shows in the top card |

**The rule: a quest may take over the one action at the top. It may not add a second one.** Today, a ritual, a story to pick up and a quest could each ask for something on the same morning. One press wins and the rest wait.

**What will go wrong:** the mock-up's left side has an Avatar and Boundary pair, three layer switches and eight rows. That is thirteen presses before archetypes arrive. If "All twelve" is added there, something must leave. I would put the three layer switches behind one Layers button.

---

## 4. Narrative director

**The two questions are the best writing in the handshake.** "Who are you becoming? Who are you releasing?" Short, adult, and answerable by a ten year old. Three notes.

- **Ask releasing first.** Archaeology digs before it finds. It is also easier: people know what they are tired of before they know who they want to be. This is a real change to your order, so it is a suggestion and not a fix.
- **Keep the answer in their words.** Never tidy it into one of our names. "Somebody who stops apologising" stays that.
- **"Becoming" and archaeology pull apart.** Becoming points ahead, digging points down. I would not touch the question. I would never print "become the best version of you" beside it.

**Your example quest has the wrong villain.** "Stand in your truth", about speaking without compromising your truth, is matched to The Negotiator. In the app the Negotiator is the voice that says "I can start tomorrow." It talks you out of starting. The saboteur that fits is **People Pleaser**, which the app describes as "Approval-seeking at the expense of authenticity." (`SABDEF`, `engine/data/kb.js`.) Either the pattern changes or the intention does. **Your call, before anybody writes a kit from it.** My pick is People Pleaser, and the Negotiator gets its own quest about starting.

**A quest's intention line**

- One line, something a person can do. "Express yourself without compromising your truth" is a good idea and a poster.
- A plainer draft for you: "Say the true thing, and stay in the room."
- If they gave SeaQ their own words, those words are the line.

**How an archetype is offered**

- **Never:** "You are a Warrior." Never: "Your first archetype is Warrior."
- **Not this either, from pass one:** "You rated standing your ground highest, 9 out of 10." I ran it through our word check and it fails. Your own objection is on file: a count against a total turns a reading into a mark.
- **Instead, hand back the sentence they agreed to.** The quiz already has one for each archetype. "You agreed with this: when a rule was never mine, I push back on it openly. That is how the Rebel moves. Does that fit?"
- Then yes, not quite, or no. A no is kept and never argued with.
- On a tie: "Nothing stands out yet."

**The kits: what is really there.** Pass one found two sets of descriptions. There are at least four: `ARCH` (one line, already shown in the quiz), `AV_DEF` (the hidden page), `deep_psyche.js` and `canonrec.js`. They do not say the same thing. Pick one before writing.

Here is one kit filled in only from what exists. Nothing in it is new and none of it is approved.

| The Rebel | Words we already have | Where from |
|---|---|---|
| Purpose | "The Rebel refuses the frame it is handed. It marks where you end and other people begin." | `AV_DEF` |
| Gift | "Liberation. You break what must break." | `deep_psyche.js`, as Outlaw |
| Shadow | "It blocks belonging. You burn bridges you need." | `deep_psyche.js`, as Outlaw |
| Limiting belief | "The system is corrupt and I must oppose it." | The book, as Outlaw, from the canon notes |
| Embodied truth | **Empty** | You, or the book |
| Practice | Nearest: "Find one thing that is right about the situation being judged." | It belongs to Judge, the saboteur the app pairs with the Rebel |
| Challenge | **Empty** | You |

- **You must write or approve:** the embodied truths for Rebel and Everyman, and all twelve challenges.
- **From the book:** check the twelve beliefs against the manuscript itself. We read them from notes.
- **Do not start:** Everyman. On 4 November we noted that it is the book's Orphan. But the app still pairs the two with different saboteurs, Pleaser and Worrywart.
- **Words to keep off every screen:** journey, sub-avatar, development state, starter kit, embodiment. They are our words. On screen it is the archetype's name.

---

## 5. Human behaviour and somatic systems

**Shame.** The danger is not a cruel line. It is a neutral screen that a tired person reads as a verdict. Three places it happens:

- "Day 7 of 21" on day fifteen. So the strip counts days kept, and a missed day is not drawn as a hole.
- Twelve archetypes with one or two lit. So the other ten carry no state at all.
- The pattern names. James, the example who comes in defended, sees "Control Freak 82%" and leaves. A name goes with what it does and one way out, or it stays behind a tap.

**Agency.** The handshake is strongest here. You choose, you change the level, you can say no. Two gaps:

- **Stopping.** It lists pause and cancelled. Stopping must take one press, ask no reason and keep everything. Today's button for stopping an old challenge also takes its days off the record (`ui/rit9.js` 216). Do not reuse it for quests.
- **An unsafe challenge.** "Say the true thing" is fine with a colleague. It is not fine in a home where speaking up gets you hurt. Every challenge needs a "swap this one" press, with no question asked.

**What people say about themselves is not a diagnosis.** One quiz statement for each archetype is a leaning, no more. People also say yes to flattering descriptions. So a yes means "I like this one". It does not prove it is true. Store it as their yes, with a date.

**How much at once is humane.** My numbers, from judgement and not from a study:

- **One** active quest. A second only if the person adds it.
- **One or two** archetypes in focus.
- **One** offer a day from SeaQ across everything: threads, rituals and quests together.
- **None** in the first talk, and none on a day the safety line has shown.

**When a pattern comes back.** It will. Patterns come back under load. It does not mean the work failed.

- The mark stays, dated. It says what happened that day, and that stays true.
- The live reading moves, and nobody announces it.
- SeaQ may say one thing, once: "This came back. What was going on this week?"
- Three ways on: go again, rest, or leave it. No restart at day one unless they ask.

**Finishing is not living it. This is the best line in the document.** Handle it with two separate questions.

- On the day: "Did you do it?"
- After it ends: "Has it shown up in your life?" Ask at the end and once more two weeks later. "Not yet" and "once" are full answers.
- Never call it embodied because twenty one days went by. The hidden page still calls a person's top three "embodied" from a sum. That goes before the page is ever shown.

**Checked against two of your rules**

| Rule | Does the design pass? |
|---|---|
| CQ never recommends a doctor | **Yes, with care.** The quest screen offers no outside support and the safety line stays separate. But the filter reads the AI's replies. Written kits do not pass through it, so every kit line needs running through it by hand |
| A body place is named only if the person named it | **Not yet.** Every archetype has a seat, Rebel at the Throat. If SeaQ offers a Rebel quest "at your throat", it has named a place they never did. The handshake also asks us to map wished for qualities to seats |

**Move for the second:** the seat stays on the archetype's own page as part of the map, behind a tap. SeaQ never says it about the person. Linking a quality to a place needs their yes, every time.

---

## 6. Joint: five conflicts and the picks

| # | The clash | The pick |
|---|---|---|
| 1 | The handshake wants a state for each of the twelve. Creative and behaviour want none. Pass one said plain words, no percent, and also cut twelve tracks | **No state on the twelve. One plain line on the one you open: what is covering it.** This finishes what pass one started. It does not meet your ruling 2.1 as written, so it needs your yes |
| 2 | Pass one says the seven lights with percents "can stay". Art and behaviour say a column of percents is a report card. Derek wants the numbers | **The lights stay. The number opens on a tap** |
| 3 | Pass one offers three words for the earned 21 days: stage, steps and round | **Round.** A stage ends somewhere. The loop is a circle by your ruling, and you go round again. Level then means only what you choose |
| 4 | Art wants 36 drawings. UI wants something light that ships. Creative wants change you can see | **Then and now on the main avatar first. Three archetype poses next. The other nine only if those three earn it** |
| 5 | Narrative wants SeaQ to offer the archetype in the talk. Behaviour wants nothing offered in the first talk | **The first talk asks the two questions and stops.** An archetype is offered at the second visit, or at once if the person asks |

**Read against three of the example people.** Angela stays for the figure and the archetype's name, and leaves at a grid of twelve. Derek believes "Day 7 of 21" and the then and now, and wants the number one tap away. James stays if the first thing said is his own sentence, and leaves at a red bar with a label on it.

### The three things the team most wants you to hear

1. **Nothing is added, something comes off.** Twelve doors, one or two in focus, no meters on the rest. Otherwise people will collect archetypes instead of putting something down.
2. **Today's avatar hardly shows real change.** Opening one place a lot grew the whole glow by about 3 percent. A then and now, press and hold, is the first thing to draw.
3. **The kits need you.** Rebel and Everyman have no truth line, and none of the twelve has a challenge. Your example quest also names the Negotiator, which is about putting things off. We think you mean People Pleaser.

### What can honestly be done today without approving the design

**Paper, for your review. Nobody sees it in the app.**

1. One sheet of the twelve: all four sets of words side by side, the book's belief, and every empty box marked empty.
2. Three draft kits: Rebel, Warrior and Caregiver. Built from the sheet, gaps left as gaps. Caregiver is there because its shadow is the plainest.
3. The words for offering an archetype, and for a pattern that comes back, run through the word check.
4. One picture of the quest screen, computer and phone, made from a copy of the real page. It goes to you with the level question, because a question about a drawing should come with the drawing.
5. The mock-up's Pattern tab redrawn with one line instead of five bars.

**Fault fixes. These change what a person sees, because today it is wrong.**

6. "Your first archetype is Warrior" from a blank or tied quiz. Pass one has it first on its list. Use the wording in section 4, not the "9 out of 10" line.
7. "Suggested" on challenges that were not chosen for you. Drop the word.

**Not today:** the archetype page, kits on screen, quests, chosen levels, new art, moving Summary.

### If the owner answers one thing after the level question

"When you open an archetype, should it show how far you have come, or what is covering it?" The team says what is covering it. Everything else in the design follows from that.
