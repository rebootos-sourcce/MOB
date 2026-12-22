# CQ as the hub: game design, round 2

Checked at `ea1c14781`. Costs, scores and targets are estimates.

## 1. Eight conflicts, settled

1. **Buttons.** Experience: cut "Talk button" and "the quick release button" first. The product: he asked for the release icon on 13 December; Talk shipped yesterday under Rule 319.
   - Right end, wrong order. **Remove each only after he has seen its replacement live.**
2. **Doors.** Systems: "one door." My table called functions directly; the current build is mic only.
   - Systems is right: **mic, typing and Can do taps all enter `hubTurn`.**
3. **Voice and caps.** Tech: "new voice live before 6 January. Blocks everything." Systems: raise 300 turns.
   - Both right, both incomplete. The whole server also stops at 20,000 turns a month (66 full users) and 300,000 voice characters a day (15 full users).
   - **Raise all three together.** Pick: 1,500 turns a device, about $7.50 at most.
4. **Speaking before doing.** Tech: "start speech, then act." Systems: done "after the save, never before."
   - Both: **"Okay" may come first. Results only after read-back.**
5. **Pause marks.** Narrative writes `|`. Systems' `{say,do,arg}` never mentions it.
   - **Marks travel inside `say`.** The checker ignores them; screen, captions and history strip them.
6. **His words missing from the release.** Narrative: "On the boss thing?" But runs speak written card lines, so "boss" vanishes.
   - **CQ says his words before the first line and after the last.** Card lines stay untouched. Small build.
7. **When a yes is needed.** Systems: `ritual_done` needs yes. Mine: no.
   - "Breathing's done" is already the yes. **Direct, small, removable: do it and say so.** Runs, CQ-written words, and keeping a story: ask.
8. **How deep, how soon.** Narrative: "How old were you?" Mine: pace by readiness.
   - Good question, wrong first day. **Childhood and family questions wait until he goes there or returns a second time.**

**Free tier:** I withdraw my 25-line question. He ruled ten a week. New people get a 100-line gift, runs can be four lines, reruns are free. CQ states the real count. At zero it offers a rerun, never an upgrade.

## 2. What I adopt

- **Systems:** request ids, spoken cancel, example profiles read-only, knowledge word for word from cards.
- **Systems, one change:** send one picked past line. He ruled recent entries in on 21 December.
- **Narrative:** react more than ask, thread openers, honest failure lines.
- **Tech:** 1.2 s typical, 2.0 s slow. One audio owner, so the book never becomes his story.
- **Experience:** the lens, beads, seat easing after the save.
- **Scope change:** version one uses the existing release screen. The lens run comes later.

## 3. Missing from all five

- **First run:** no quiz needed. Talk works on an empty record. The 21 laws are offered once, never blocking. No CQ number before all 21.
- **Tutorial by doing:** three moments, no tour: talk, see a bead land, finish four lines.
- **Offline:** one design for voice down, words down, no signal, cap reached.
- **Tiers:** never sell mid-story or after a release. Talking and own data stay free.
- **Content:** 20 reviewed knowledge cards and 20 question seeds a month. Owner: narrative.
- **Analytics:** counts only: talk started, intent, refused, yes, saved, finished, returned. Never words. Watch five people too.
- **QA:** 200 phrases, 30 live turns nightly, real iPhone and Android.
- **Don't ship:** streak loss, surprise rewards, guilt messages, voice billing. Cost: 3 to 5 points of day 30 return.

| Risk | Owner | Date |
|---|---|---|
| Voice shuts off 6 January | Tech | Live 2 January |
| Word model stops 14 January | Tech | 9 January |
| Caps empty in alpha | Systems | 3 January |
| Commands saved as story | Systems | 31 December |
| iPhone microphone clash | Tech | 30 December |
| Invented fact about him | Narrative | 3 January |
| Lens delays the hub | Experience | Cut call 29 December |

**Alpha, 4 January:** new voice, one door, five reads (avatar, me, ritual, releases, knowledge), quick release, story, honest failures. The rest follows weekly.

## 4. Scorecard

| Category | Today | Alpha | Full spec |
|---|---|---|---|
| Conversation | 55 | 75 | 90 |
| Voice, speed | 50 | 74 | 90 |
| Hub control | 30 | 72 | 92 |
| Knows me | 40 | 70 | 91 |
| Avatar payoff | 55 | 65 | 91 |
| First session | 45 | 70 | 89 |
| Trust, stability | 60 | 78 | 92 |
| **Overall** | **48** | **72** | **91** |

**What blocks a 90**
- No approved replacement voice.
- Interrupting on iPhone.
- Releases that forget his words.
- No strangers watched yet.
- One invented fact caps us at 70.

**Owner's call:** monthly bill ceiling. Default: 100 testers, five minutes daily: about $225 and 45,000 turns.
