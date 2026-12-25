# The morning run, and achievements as the spine

Ngozi Achebe-Lindgren, game director, 25 December 2026. Read against `origin/trunk` at `063886e5f` and the server at `622c1365`. No code changed, no voice or model called. Line lengths and timings came from the real build, opened offline.

What he asked for comes from an unchecked record of a spoken call. His typed words were only "spec that out", "the achievement system" and "the status board". Where I lean on the call, I say so.

**The loop in one sentence:** say one true thing, let go of what it holds, do one small thing the new you would do, and see your avatar answer. The morning run is the "let go" part, made easy enough to do before getting up.

**Words used here**

| Word | Meaning |
|---|---|
| Line | One sentence the voice says |
| Place | One of the spots on the body map (108 at a named nerve, plus 4 above and below the body) |
| Pattern | What the monthly allowance counts: a line opened for the first time. One place opens 4: release left, release right, new truth left, new truth right. Saying more lines at that place costs nothing extra |
| Repeat | A place already opened. Always free |
| Protocol | What the person's ritual has planned for today |
| Kept day | A day on which a ritual was marked done |

---

**Changed since this was written, 25 December.** He does not want a ritual offered in a sentence. His words: "I kind of want like a secret panel to show up on the right-hand side that's been there all along, but becomes visible as new rituals, releases, or whatever become, or avatar options become available." Every line below where CQ announces a ritual waits on that panel's design, which is his to pick.

## 1. The morning run, waking to done

1. **Wake, open the app.** A web page cannot start itself, so there is always one press.
2. **Start.** One button, a sun symbol named Morning, on Story and on Ritual. Or tell CQ "do my morning". CQ answers "Your morning is ready. Five minutes. Start?" CQ names no feeling and no body place there, because the person has not. The card shows the names.
3. **Set the time.** Four choices: 3, 5, 10, 20 minutes. It opens on 5, then on whatever they used last.
4. **Press Begin.** The voice is fetched. It starts once the first place is ready.
5. **Settle, about 20 seconds.** The four opening lines the release already has: a breath, attention inside the chest, begin, repeat in thought.
6. **The release.** For each place: release left, release right, then the new truth left, new truth right.
7. **Close, about 20 seconds.** One line, then quiet with the tone still under it.
8. **Done.** The record saves first. Then one card: what was released, anything earned, one next step. The release's usual rest of 2 to 5 minutes is offered as extra time, never forced.

**The choice is always theirs.** The full release, the quick release, talking to CQ live, and this. None of them leads to another by itself.

### Who says what

| | The voice | The person |
|---|---|---|
| Opening and close | Says them | Listens |
| Release lines, "I am releasing believing, perceiving, thinking, behaving, acting, and feeling that I am..." then "that I am..." | Says every one | Repeats it in thought |
| New truth lines, "I know that I am..." | Says every one | Repeats it in thought |
| Gratitudes (empty until beta) | Would ask only: "Name one thing that held" | Would say or think their own |
| Affirmations (empty until beta) | Would say each line they kept | Would repeat it |

The record settles this: "Nothing in this product requires a person to say anything out loud and no count may imply that it does" (`DECISIONS.md`). Speaking along is welcome and never checked. The gap after each line is 0.6 seconds, his "one beat", too short to say a line back in. A "leave me room to say it" setting would roughly halve the lines. That waits for beta.

### Order, and why

- **Heaviest place first.** A person who stops early has still done the one that mattered.
- **Every place ends on its new truth.** Stopping between places is always a clean stop.
- Affirmations would come after the releases, gratitudes last, when beta opens them.

### The tone underneath

The release already has a steady tone, following the place being worked, a little different in each ear. That is made for headphones. On a phone's own speaker it will throb, by the sound seat's review. So the morning run needs the speaker setting the harmonizer got on 24 December. Voice in front, tone behind, both as today.

### What fits, from the real pacing

The clock in the code is 0.40 seconds a word plus a 0.6 second gap (`relSec`). About 40 seconds of each run goes to settling and closing. Each place gets at least 5 lines in each of its four parts. Spare time adds lines, not places.

| Time | Places | New patterns if all are new | Lines | Seconds of lines | Whole run |
|---|---|---|---|---|---|
| 3 min | 1 | 4 | 28 | 138 | 2:58 |
| 5 min | 2 | 8 | 48 | 240 | 4:40, then quiet to 5:00 |
| 10 min | 5 | 20 | 100 | 513 | 9:13, then quiet to 10:00 |
| 20 min | 6 | 24 | 240 | 1,160 | 20:00 |

Checked on 30 different sets of places: the seconds moved by 4 per cent at most. Six places is the ceiling because one run opens at most 25 patterns (`RUN_MAX`). The voice's real speed has not been timed, so the clock must correct itself as it runs, as the release already does.

The release screen says 6 seconds a line. The audiobook runs nearer 5, so the morning run must use the real clock, `relSecFrom`.

---

## 2. Choosing the day's content

**Built once a day, at the first press, and held for that day.** Changing the time keeps the order and takes more or fewer from the top.

1. Places in today's ritual that have not been released today, heaviest first.
2. Then the heaviest places on the record not released today.
3. Then repeats, starting with lines the person marked heavy.

If the record is empty, there is nothing to run. The button opens Story and says "Tell a story first".

**When time is short:** whole places only. A place is never cut in half to fit.

**A repeat day** is a morning made mostly of places already opened. It is free, still counts as a kept day, and pays the same ritual point. A place earns its own point only the first time.

### Making 400 last

All new, every day for 30 days: 3 minutes needs 120, 5 needs 240, 10 needs 600, 20 needs 720.

The rule: **divide what is left by the days until new ones arrive, and open only whole places inside that share.** The rest are repeats.

| Allowance | New places each morning | A 10 minute morning |
|---|---|---|
| Free, 10 a week | 2 a week | Nearly all repeats |
| 400 a month | up to 3 | 3 new, 2 repeats |
| 800 a month | up to 6 | All new |
| 1,600 (his number on the call) | up to 13 | All new |

The price list has 400, 800, 1,200 and 1,200. **It has no 1,600.** Nothing changes until he says.

### Running out

- **The allowance:** the run is worked out and fixed before Begin, so it cannot run out halfway. Before Begin the card says "2 new, 3 repeats". With none left it is all repeats, still free.
- **The daily voice limit** can run out. This is the real risk. Fetch ahead. If the limit is hit, finish the place already fetched, say "Today's voice is used up", and offer to read the rest on screen or stop there. What was heard is saved.

---

## 3. The build

### Already there

| Need | Reuse |
|---|---|
| A release read aloud, moving only when a line was heard | Audiobook mode: `relListenMode`, `relSay`, `relStep`, `relListenPause` in `ui/release.js` |
| Whole places inside the allowance | `meterPlanWhole`, `meterBudget`, `meterRerunOrder` in `engine/schema.js` |
| Not twice in a day | `relDayFresh` |
| Today's ritual | `ritPlans`, `ritActive`, `ritCovers` in `ui/ritual.js` |
| Mark the day done | `ritRelDone`, `ritMarkOn` |
| Voice, fetched one line ahead | `speakStudio`, `studioWarm` in `ui/sound.js` |
| Tone | `bedFollow`, `bedVolume` |
| Lock screen play and pause | `ui/keepalive.js` |
| Pick up after a reload | `relJournal`, `relResume` |
| CQ starting an audiobook on a yes | `hubQuick`, `hubBeginAudio` in `ui/hub.js` |
| The card after an achievement | `fsEarned` in `ui/firstturn.js` |

### Three gaps I found

1. **CQ's audiobook is not in audiobook mode.** `hubBeginAudio` turns the voice on but never sets `releaseMode` to listen. Unless the person chose it before, a lost voice lets the run carry on in silence.
2. **A quick release does not mark the ritual day.** Only the ordinary release calls `ritRelDone`.
3. **A morning with no ritual planned earns no kept day.** Fix: after the first run ask once, "Keep this for your mornings?" A yes adds it to the week.

### New

- `engine/morning.js`: takes the record, the time and the minutes; answers the places and lines. No screen, tested alone.
- `ui/morning.js`: button, time choice, start, finish.
- A listen mode for this run only, so it never changes the person's saved setting.
- One phrase for CQ in `engine/hubintent.js`.

### Line by line, or one file

**First version: line by line, on the path we have, with the screen kept awake and nearly black.**
**Beta: all lines joined into one sound file on the phone.** The server sends MP3 at a fixed rate, so pieces can be joined in the page. The phone then plays one track, which is what phones are built to keep playing.

### What a web page can and cannot do with the screen off

| | |
|---|---|
| Can | Keep playing one sound that a press started, in an ordinary Safari or Chrome tab. Show play and pause on the lock screen |
| Can | Hold the screen awake while the page is in front, where the browser allows it |
| Cannot | Start by itself at 7 o'clock, or play a first sound without a press |
| Cannot | Carry on after the tab is closed or the phone shuts it down |
| Not dependable | Starting the next line after an iPhone locks. Apple's own bug list has reports of the second track never starting. Our release makes a new player for every line, so it has exactly this risk |
| Not dependable | Any background sound when the app sits on an iPhone home screen as an icon. Several open reports |
| Not dependable | The tone with the screen locked. It uses a different sound system from the voice, so the voice may go on without it |
| Not dependable | Hearing the person. The run must never need the microphone |

Sources: [WebKit 173332](https://bugs.webkit.org/show_bug.cgi?id=173332), [WebKit 198277](https://bugs.webkit.org/show_bug.cgi?id=198277), [WebKit 261554](https://bugs.webkit.org/show_bug.cgi?id=261554), [Chrome on hidden pages](https://developer.chrome.com/blog/timer-throttling-in-chrome-88). Nothing here has been tried on a real phone. That test comes before any promise about the lock screen.

### What a run costs in voice

The opening is 253 characters and the close about 47, so 300 a run. Prices are the published $0.10 for 1,000 characters on the fuller model and $0.05 on the fast one ([ElevenLabs](https://elevenlabs.io/pricing/api)). Sources disagreed a little, and I do not know which model the live server uses.

| Time | Lines + 300 = characters | One run | Every day for 30 days |
|---|---|---|---|
| 3 min | 1,431 + 300 = 1,731 | $0.09 to $0.17 | $2.60 to $5.19 |
| 5 min | 2,498 + 300 = 2,798 | $0.14 to $0.28 | $4.20 to $8.39 |
| 10 min | 5,450 + 300 = 5,750 | $0.29 to $0.58 | $8.63 to $17.25 |
| 20 min | 11,972 + 300 = 12,272 | $0.61 to $1.23 | $18.41 to $36.82 |

That is the most it can be. Lines that repeat inside one run are not paid for twice while the page holds them.

**Two problems in those numbers.**
- Tier one costs $12 a month. A daily 10 minute run can cost us more than that in voice alone.
- The server stops at 300,000 characters a day for everybody together. That is about 107 five minute runs or 52 ten minute runs, with CQ's own talking taken out of the same pot. One person stops at 20,000 a day.

**The fix: record the card lines once.** Every release line in the app comes from the printed cards. I counted them: 6,709 different sentences, 579,556 characters. Recording them all costs about **$29 to $58, once, for each voice**, and after that a run costs almost nothing. The server's notes already allow this if the list holds only public card text. Lines written from a person's own story, and their name, are never stored there. About half a gigabyte to keep. Recording it all takes about two days of the server's own daily limit, unless that is lifted for the job.

### No connection, and failures

| What happens | What the person sees, through `status()` |
|---|---|
| Offline before Begin | "No connection, so I can't read this aloud." Offers it on screen |
| Drops midway | Finishes what was fetched, holds the place, says why |
| Voice down | Says so before Begin. Nothing starts |
| Phone call | Pauses. Play goes on from the same line |
| Save fails | "Could not save that. Nothing changed." No achievement, no kept day |
| Stopped early | Lines heard are kept. The ritual day is not marked, as today |

### Phases

| Phase | Work | Hours |
|---|---|---|
| **1, before 4 January** | Day's plan and time sums | 4 |
| | Listen mode for one run, opening, close | 3 |
| | Button, time choice, finish card | 4 |
| | CQ starts it, and gap 1 | 2 |
| | Kept day, "Keep this for your mornings?", gap 2 | 2 |
| | Screen kept awake and dark | 1 |
| | Tone on speakers | 2 |
| | Tests, at desktop and phone size | 4 |
| | **Total** | **22** |
| **2, after opening** | Card lines recorded once | 10 |
| | One joined file, tried on an iPhone and an Android phone | 10 |
| | Keep the day's file on the phone, so it plays offline | 5 |
| **3, beta** | Gratitude and affirmation slots | 8 |
| | Room to say it back | 3 |
| | A morning reminder. The server half is built | 6 |

These are builder hours, my estimate.

**Affirmations.** His earlier ruling holds them for beta. The call named affirmations and gratitudes as part of this. I read the call as the finished picture, not a reversal. Phase 1 ships the releases with the new truth lines they already carry. The other two slots exist in the plan, stay empty, and show nothing on screen. The kept affirmation lines are already built (`affKeptLines`). There is no gratitude store anywhere in the app.

---

## 4. Achievements, the spine

### The rules

- Awarded once, on a finished real thing, only after the save succeeded.
- Never taken back. Never for opening the app or a page.
- Never a surprise prize, a countdown, or a count of what is missing.
- A quest adds no points. No meter on any archetype.
- Points stay at today's rates, 1 each: a story day, a place released for the first time, a ritual day, a milestone. **I propose no new rate.** An achievement itself pays nothing.

### The table

"Has it" means it exists and is awarded. "Silent" means it is awarded but nothing says so. The avatar column is what it should show. Only the changing points on the figure are built today.

**First session**

| What they did | Name | On the avatar | Points | State |
|---|---|---|---|---|
| Kept one story | First story | One ring, in the colour of the point it touched | 1, story day | Has it, with its card |
| Finished a first release | First release (draft) | That point, before and after | 1 for each new place | Has it, published last night |
| Did the small act they chose | First run | The ring closes | 1, ritual day | Has it, with its card |
| Signal test, observer test | None | Nothing | 0 | On purpose. Rewarding a feeling teaches people to fake it |

**Morning run**

| What they did | Name | On the avatar | Points | State |
|---|---|---|---|---|
| Finished one morning run | First morning (draft) | A soft light behind the figure | 1 ritual day, plus new places | Missing |
| Seven mornings, any seven | Seven mornings (draft) | The light holds | The same | Missing |
| Twenty one mornings, any | Twenty one mornings (draft) | The light reaches the head | The same | Missing |

"First run" already means the first ritual done. So on screen this is called **Morning**, not "morning run".

**Kept days and milestones**

| What they did | Name | On the avatar | Points | State |
|---|---|---|---|---|
| 7, 30, 90 days practised, any order | Seven days, Thirty days, Ninety days | The point they work most steadies | Through the ritual days | Silent, apart from a sound |
| 60 minutes in all | Sixty minutes | Nothing | 0 | Silent |
| A ritual from every track | Every track run | Nothing | 0 | Silent |
| Came back after two weeks away | Came back | Figure brightens | 0 | Silent. Never shown as a goal |
| 21, 42, 63 kept days on a challenge | First, second, third milestone (draft names) | Figure moves, built | 1 each | Has it. Screens still say level |

**Stories, releases, places**

| What they did | Name | On the avatar | Points | State |
|---|---|---|---|---|
| Stories on ten days | Ten stories | Nothing | Story days | Silent |
| 10, 50 places opened | Ten addresses, Fifty addresses | Those points lit | 1 a place | Silent |
| Released at least once in all seven centres, from the Body page or anywhere | All seven centres (draft) | All seven lit | Through places | Missing. The Body page's part |
| Finished a release started from the Field | From the Field (draft) | That point, before and after | Through places | Missing. The Field page's part |
| One, then five of the nine feelings turned to their opposite | First clearing, Five clear | The point changes colour | 0 | Silent |
| All nine feelings answered, questions finished, type named, values placed, ten readings | Nine axes, Laws measured, Blueprint stated, Purpose set, Ten snapshots | Nothing | 0 | Silent |

**Living it**

| What they did | Name | On the avatar | Points | State |
|---|---|---|---|---|
| Did the new thing at 1, 3, 7 centres, said so, then released there | First point embodied, Three points, Every point | Those points glow | 0 | Has it. The proof asked for is thin and should tighten |

**Challenges and the climb**

| What they did | Name | On the avatar | Points | State |
|---|---|---|---|---|
| Teacher, saboteur and fetter challenges | Their own names | Figure moves | By milestone | Has it |
| A teacher's three parts, for a whole centre | That centre's seal | That centre ringed | 0 | Has it |

**Quests and side quests**

| What they did | Name | On the avatar | Points | State |
|---|---|---|---|---|
| Finished a main quest | First quest (draft) | A mark beside its archetype | 0 | Missing. The engine is ready and no screen calls it |
| Said a finished quest showed up in life | Lived it (draft) | The mark fills | 0 | Missing |
| Finished a side quest | One small mark, no page of its own | On the path | 0 | Missing. The team's pick for his "little bump" |

Taking or declining a quest earns nothing.

**CQ talks**

| What they did | Name | On the avatar | Points | State |
|---|---|---|---|---|
| Talked, then kept the story | First story, the same one | As above | Story day | Has it |
| Followed one thread to a finished release | First thread followed (draft) | The thread meets the point | Through places | Missing |
| Just talked | None | Nothing | 0 | On purpose. Talk is not work to be paid for |

### Why the card sits at 8 of 12

The board shows eight done since 13 December and four open. **It is not blocked. It is unowned.** The reasons:

- Its next step reads "Say how the Field and Body pages feed it". That is a question, and no seat was ever named to answer it.
- It is not marked as alpha work, so everything marked alpha went ahead of it.
- One of the four only arrived on 24 December.
- Real work landed last night (First release, the card that says an achievement was earned) and none of it was a line on this card.

| Open line | Truth in the code | What closes it | Hours |
|---|---|---|---|
| Level and award sounds | Half done. A sound for a new achievement exists (`mark` in `ui/sound.js`). A milestone has none | Play it when a milestone is reached, once, after the save | 2 |
| No award cue during the first run | The new card already waits for the tutorial (`fsBusy`). The sound does not | Hold the sound the same way, and test it | 1 |
| Archetype reveal on a pattern match | The older idea. His 24 December answer replaced it: the quiz finds a primary two, offered, and a tie names nobody | Change the line to "Your two archetypes, offered back for a yes" and build that | 2 |
| Field and Body pages count toward awards | Not defined until now | All seven centres, From the Field. Looking at a page never counts | 3 |

**Eight hours closes it.** First morning belongs to the morning card.

### A missed morning

His ruling on 18 November, as `DECISIONS.md` holds it: the good side of rituals is to be built "with no points and no penalty for a miss." And in his own words: "You just don't get points for the day, or for that particular thing that you didn't do."

So mornings are a **total that only rises**: "12 mornings". Not a run of days. Miss one and nothing on screen changes, no message, no dimming.

**One thing breaks that ruling today.** The Streak elsewhere forgives one skipped day and then **halves** (`streakRead`, `engine/ladder.js`). That halving came from an earlier ruling from the book. It is a penalty for a miss, and it is loss used to pull people back. This product reads somebody's nervous system and I will not put that on the morning.

**The cost, said plainly.** Free to play games elsewhere hold people with loss streaks. Without one I would guess 5 to 10 fewer people in every 100 still opening it on day thirty. That is a guess from elsewhere, not a measurement or a promise. I would pay it.

---

## 5. The game plan

### Each day, a circle

| Part | What happens | Who carries it |
|---|---|---|
| **Play** | Morning. Five minutes, eyes closed | The voice |
| **Flow** | One small act for today, already chosen | The ritual, or today's quest step |
| **Embody** | Did it. One tap, or tell CQ | CQ asks once |
| **Discover** | Evening or whenever: what happened today. Two minutes | CQ |
| Back to play | What they told CQ decides tomorrow's morning | The day's plan |

Any part can be the only one that day, and that day is still whole. It joins anywhere.

### Each week

- One main quest at most. One side quest, only when something finishes, taken or left at no cost.
- Once a week the avatar shows then and now, in the person's own words.
- Milestones at 21, 42 and 63 kept days, not in a row.

### What brings them back tomorrow

**What they said today is what tomorrow's morning is made from.** After an evening talk CQ says "That goes into your morning." That is a reason to return with nothing lost by not returning. The second reason is that the morning made the day easier. If it did not, no badge should drag them back.

### The one screen

**The Avatar page.** The figure in the middle. Around it one faint circle, always whole. The parts done today are lit. Under it, one next step and one button. No numbers of how many, no empty slots. Today's quest sits beside it when there is one. Achievements open from the marks on the figure.

### Build order

| # | Piece | Seat | Hours | When |
|---|---|---|---|---|
| 1 | The alpha must fixes already on the board | Engineering | On those cards | Before |
| 2 | Morning, phase 1 | Engineering, with sound and UX | 22 | Before |
| 3 | Achievements: milestone sound, sound held in the first run | Sound | 3 | Before |
| 4 | First morning, and its card | Engineering | 2 | Before |
| | **Before 4 January** | | **27** | |
| 5 | Two archetypes offered back; Field and Body achievements | Game design, engineering | 5 | First after |
| 6 | Card lines recorded once | Server | 10 | After, on his yes |
| 7 | One joined file, screen off, on real phones | Sound, QA | 10 | After |
| 8 | Daily circle on the Avatar page | UX, engineering | 8 | After |
| 9 | One real quest on screen, start to finish | Game design, engineering | 12 | After |
| 10 | Seven mornings, Twenty one mornings, First thread followed | Engineering | 3 | After |
| 11 | Side quest card | Narrative, engineering | 4 | After |
| 12 | Day's file kept on the phone | Engineering | 5 | After |
| 13 | Affirmations, gratitudes, room to say it back, reminder | Narrative, engineering | 17 | Beta |

If time runs short before 4 January, cut row 2's speaker tone first and leave the tone off for people on speakers. Never cut its tests.

**One warning on rows 3 and 4.** A new kind of achievement makes an older open tab refuse the whole record. First morning must be written as an ordinary mark in the list that exists, and the part that reads it goes live before anything writes it.

**Not before 4 January:** affirmations and gratitudes. Any promise about the screen being off. Reminders on the phone. New point rates. Quest text that is still sample text. New avatar art. A shop for points. Any streak for mornings.

---

## 6. Board lines to paste into `boards/status.json`

New card:

```json
{"name": "Morning, a release read to you", "status": "building", "alpha": true, "since": "2026-12-25", "next": "Build the day's plan and the time sums first", "who": "team", "items": [
 {"n": "The plan is written", "s": "done", "p": "25 December, from your call and your typed yes"},
 {"n": "Built fresh from that day's ritual", "s": "open"},
 {"n": "You set 3, 5, 10 or 20 minutes", "s": "open", "p": "28, 48, 100 or 240 lines"},
 {"n": "One button starts it", "s": "open"},
 {"n": "CQ starts it when you ask", "s": "open"},
 {"n": "It never stops without saying why", "s": "open"},
 {"n": "A finished morning counts as a kept day", "s": "open", "p": "A missed one costs nothing"},
 {"n": "The tone is steady on a phone speaker", "s": "open"},
 {"n": "First morning, an achievement", "s": "open", "p": "Draft name"}]}
```

New card:

```json
{"name": "Morning, what comes later", "status": "held", "next": "After the alpha opens", "who": "team", "items": [
 {"n": "Card lines recorded once, so runs cost little", "s": "open", "p": "6,709 lines, about 29 to 58 dollars for each voice"},
 {"n": "Keeps playing with the screen off", "s": "open", "p": "Needs trying on a real iPhone first"},
 {"n": "Plays without a connection", "s": "open"},
 {"n": "Affirmations in the morning", "s": "open", "p": "Beta, by your earlier ruling"},
 {"n": "Gratitudes in the morning", "s": "open", "p": "Beta. Nothing in the app keeps them yet"},
 {"n": "Room to say each line back", "s": "open"},
 {"n": "A reminder in the morning", "s": "open", "p": "Server half built"}]}
```

New card:

```json
{"name": "The daily circle", "status": "held", "next": "After the alpha opens, start with the Avatar page", "who": "team", "items": [
 {"n": "What you tell CQ shapes tomorrow's morning", "s": "open"},
 {"n": "The Avatar page shows today's circle", "s": "open", "p": "Lit parts only, no counts"},
 {"n": "Then and now, once a week", "s": "open"},
 {"n": "Finishing a thread is an achievement", "s": "open", "p": "Draft name, First thread followed"},
 {"n": "Finishing a quest is an achievement", "s": "open", "p": "It adds no points"}]}
```

On **Achievements**, change `next` to "Milestone sound first, 8 hours in all", keep `who` as team, and change its items:

- Add `{"n": "First release is an achievement", "s": "try", "p": "95cfb14b3, draft name"}`
- Add `{"n": "A card tells you what you earned", "s": "try", "p": "95cfb14b3, first three only"}`
- "Level and award sounds" becomes "A sound when you reach a milestone", `open`, "The achievement sound exists, the milestone one does not"
- "No award cue during the first run" stays `open`, "The card waits already, the sound does not"
- "Archetype reveal on a pattern match" becomes "Your two archetypes, offered for a yes", `open`, "Your 24 December answer replaced the old idea"
- "Field and Body pages count toward awards" stays `open`, "All seven centres, and a release from the Field. Looking never counts"

---

## 7. Three questions, each with our pick

1. **Do affirmations and gratitudes go in the morning now, or in beta as you ruled before?** Our pick: beta. The morning opens with releases and the new truth lines they already carry.
2. **May we spend about 29 to 58 dollars, once for each voice, to record all the release lines?** Without it, one person's daily 10 minutes can cost up to 17 dollars a month in voice, and tier one is 12. Our pick: yes, one voice first, just after the alpha opens.
3. **On the call you said 1,600 patterns. The price list stops at 1,200. Is 1,600 a new number?** Our pick: keep the list as it is. The morning works with any number.

Also a team pick, for him to correct: mornings show a total and never a streak that falls.
