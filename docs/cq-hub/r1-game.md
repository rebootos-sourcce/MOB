# CQ as the hub: game design, round 1

Read at trunk `9512ae98d`. Targets are proposals.

## 1. Fantasy and loops

**Fantasy:** I carry a friend who remembers what I said, acts on it, and is glad when I leave.

**Core loop:** I say what's on me, CQ catches the heavy part, I let it go, and my avatar changes.

- **30 seconds:** speak, one true thing back, one offer.
- **5 minutes:** Discover (tell it), Play (see it land on the avatar), Flow (release it), Embody (hear what changed), which gives you something new to tell. A circle.
- **Daily:** CQ recalls one thread, names today's ritual, stops. Two minutes is a full visit.

**The missing brain:** most of the code below exists. Nothing maps speech to it, and the reply call (`authTalk2`) sends only the turn, recent turns and a short hint. No avatar, ritual or release facts. So CQ can't talk to him about him.

**Build:** one router. Hear, look up the record, run the function, say only what came back.

## 2. Capability catalogue

First eight are his.

| Say | Runs | CQ says | Yes needed | Feeds |
|---|---|---|---|---|
| How's my avatar? | `avsRead`, `avatarBecoming` | "Throat's lighter. Chest is still holding." | No | Embody |
| Rituals today? | `ritPlans`, `ritDue` | "Two. Breathing's open." | No | Flow |
| My releases? | `rcptRead` | "Last was Tuesday, anger." | No | Embody |
| Quick release | `qpgRun` | "Anger, throat. Up to 25 lines. Ready?" | Yes | Avatar |
| Run an audiobook | `relAudioSet`, `qpgRun` | "I'll read, you repeat. Ready?" | Yes | Avatar |
| Tell me about... | `kbxFind`, `unpackOf` | One fact, tied to their words | No | Understanding |
| New affirmation | `affCompose`, `affKeptWrite`, `pSave` | Reads it. "Keep it?" | Yes | Ritual |
| Let me tell you a story | `srcTurnCommit`, `stCommit` | Listens. "Keep this?" | At end | Imprints |
| What changed? | `avatarTimeline` | One change, its cause | No | Embody |
| What's heaviest? | `insightRead` | One place, one feeling | No | Release |
| Breathing's done | `ritMarkOn` in `ritWrite` | "Marked for today." | No | Practice days |
| Give me a practice | `avRituals`, `ritStartPlan` | "Two minutes, evenings?" | Yes | Flow |
| My aim today is... | `dlyDayOpen`, `dlyAimSet` | Repeats it. "Right?" | Yes | Tomorrow |
| That's not me | `srcIntentLand` | "Okay, dropped." | No | Accuracy |
| Why'd you say that? | Turn evidence, `dlyWhy` | Quotes their words | No | Trust |
| Deal me a card | `lgStart` | Reads it | No | Play |
| What have I earned? | `achievementsRead` | Newest mark, why | No | Marks |
| Show my body | `setTab` | "Here." | No | Access |

"Stop" always wins.

**Traps in the code:**

- Catch commands **before** `srcTurnCommit`, or "release my anger" is written into the story and read as charge.
- `ritLog` is a toggle: "done" twice removes the day. Use `ritMarkOn`.
- `affKeptWrite` replaces the kept set. Merge first, seven lines maximum. `affAdd` jumps to Ritual, so skip it here.
- `kbxFind` matches law names only. Wider questions need a real search.
- Undo is gone by ruling, so writes that matter need a spoken yes.
- Free is ten lines a week; Quick sessions are set at 25, 50 or 100. Say what's left before offering.

## 3. Progression and return

- **Avatar as character:** after a saved release, the worked seat visibly settles while CQ names it. Never before the save. It never decays from absence.
- **Tomorrow's hook, chosen by them:** "Want me to ask about your brother tomorrow?" No means dropped.
- **After a gap:** "Hey, good to see you." No missed days.
- **Week one:** day 1 release; day 2 thread returns; day 4 a pattern across two stories; day 7 then and now.

**First 60 seconds:** CQ speaks first (0 to 5). They talk, the seat lights (to 25). CQ returns their exact words with one connection (to 35). "Want to let that go?" (to 50). First line begins.

**Delight:** it remembers a name from last week, acts without changing page, and knows when to be quiet.

**Hard line:** this reads a nervous system. No random rewards, streak loss, scarcity timers, guilt, or offers mid story. My estimate, not a measurement: 3 to 5 points of day 30 retention lost against free to play games. Pay it.

## 4. Order and cuts

- **First (medium):** router, record facts, read-only intents.
- **Second (medium):** quick release, audiobook, story, ritual done.
- **Third (large):** affirmation, aim, practice, thread memory, knowledge search.
- **Cut:** voice control of billing, deletion, sharing.
- **Defer:** audiobook library (none exists; v1 is the narrated release), phone push, social, currencies.

## 5. Metrics and scorecard

- Right intent on 200 fixed phrases: 95%
- Unapproved writes: 0
- Claims about the person found in the record: 100%
- Typical first sound: under 2.0 s (logged 18 Dec: 3.6 s)
- First release in session one: 40%
- Back on day 2, 7, 30: 40, 20, 10%
- "Glad I used it" at exit: 80%
- Watch five new people in person.

**A 90:** talks like a friend, right thread on the right day, everything from here, avatar changes with a clear cause, releases feel short and land, admits what it doesn't know.

**A 70:** phone menu, generic memory, "go to that page", decorative avatar, a list read aloud. **One invented fact about the person caps us at 70.**

**Open, owner's call:** should free cover one full Quick session a week? Team pick: yes, 25 lines.
