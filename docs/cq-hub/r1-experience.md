# CQ hub, experience spec, round 1

**The idea: one lens.** The circle on Story is the stage. CQ speaks and the inside of the lens becomes what it is talking about. No panels.

**Cut first**
- Talk button, top right: lopsided, and pressing the lens already talks.
- The quick release button and its two-choice sheet. Release becomes a Can do symbol.

## 1. The hub
Three things: lens centred, **Can do** lower left, **Imprints** lower right, mirrored. Same on 390 and 1600.

| State | Lens |
|---|---|
| Idle | Slow turn, dim. Heaviest seat a little brighter |
| Listening | Outer rim swells with the person's own voice, live |
| Thinking | Rim still, rings draw slowly inward |
| Speaking | Rim still, centre moves with CQ's voice |
| Acting | A bright arc travels the rim, closing only when the save is confirmed |
| Failed | The arc stops open, then fades |

Today listening and thinking share one breath (`ui/srcface.js`), so "I hear you" looks like "wait". Each state gets its own place, never colour alone.

**Imprints appearing.** A word is caught: its seat ring lights, a bead forms and drops into Imprints, the count rises. No words on screen (his 1 December ruling). CQ never announces it. Tap Imprints for the list, each with a remove.

## 2. Actions that show themselves

| Said | Lens shows |
|---|---|
| How's my avatar? | Avatar stands in the lens. Each seat lights as CQ names it |
| Today's rituals | One arc per practice. Done ones closed |
| My releases | One bead per release, at its seat |
| Quick release | A slip under the lens: name, Yes, No. After yes, the lens breathes the run |
| Audiobook | Sound wave, progress on the rim |
| Knowledge base | The one drawing for that subject |
| New affirmation | The line itself, large |
| Tell a story | Lens dims, CQ goes quiet, beads fall |

- The tab where it lives glows once. Nobody is moved.
- "Open it" slides to that page, a small lens still listening at the bottom. "Back" returns.
- Anything that writes, runs or deletes shows the slip first. Yes by voice or tap.
- One thing in the lens at a time. After 6 quiet seconds it clears.

**Can do.** Tap: seven symbols in an arc under the lens: avatar, ritual, release, audiobook, knowledge, affirmation, keyboard. Hover, focus or long press gives the name and one example to say. Tap does it. Shut at rest, because seven is too many to hold.

## 3. First 60 seconds
Browsers block sound and microphone until a tap. So:

- 0 s: lens assembles from the centre. One soft pulse says press.
- Tap: microphone asked for. "Hey, I'm CQ. Tell me about your day, or ask me for something."
- First sentence: rim moves with their voice. First bead within a second of the sniffer's hit.
- About 25 s: short reply, one question.
- About 50 s: section 4 happens.

**They say nothing:** 8 s, silence. Then once, "Take your time." At 20 s Can do opens itself. At 60 s the microphone closes with a soft sound.
**They never tap:** nothing talks. Pulse repeats every 10 s, three times.

**Return:** lens opens on what changed since last time, drawn as today's arcs and beads. Tap: "Hey, Sam. How'd the call go?" Fifth visit: same tap, faster open, no pulse.

## 4. "I see myself"
The bead forms, their avatar fades up behind it, and the bead settles on the body at that seat. CQ says nothing for 900 ms. Then their own words back, in three or four.

After a finished release, the same seat eases from tight to open, before and after overlapped. Only if the record truly moved. Once a talk, so the fifth is still felt.

## 5. Sound
| Moment | Sound | Phone |
|---|---|---|
| Microphone opens | Two soft notes up, 120 ms, first turn only | 8 ms |
| Thinking | Silence. After 1.5 s, low air | none |
| Acting | One tick | 8 ms |
| Done | Existing `done` seal, after the save | 30 ms |
| Refused | Existing `refuse` | two knocks |
| Microphone closes | Two notes down | 8 ms |

- No pitch per seat: sound never gives a reading.
- No fake breaths for CQ, pauses do that. Breath is heard only inside a release.
- Music drops to two thirds under CQ (built). Under the audiobook, one third.
- Person speaks over the audiobook: dips in 100 ms, pauses once it is speech, resumes at the sentence start.
- iPhones do not vibrate from a web page.

## 6. Access
- Typing: press any letter, or the keyboard symbol. Replies are written.
- Microphone refused or missing: keyboard line opens itself.
- Noisy room: after two misses, hold the lens to talk.
- Captions: off by default, one toggle, remembered. One line, CQ's marked, theirs plain.
- Reduced motion: states swap as still frames. Beads appear in place.
- Screen reader hears state and result. Symbols 44 px, keyboard reachable.

## 7. Sketches
```
IDLE                 LISTENING            ACTING
                     . : | | : .
   .-----.            .-----.              .--===.
  /  (*)  \          / (( )) \            / avatar\
  \       /          \  o->  /            \   o   /
   '-----'            '-----'              '-----'
                     ' : | | : '          Release "boss"?
 [::]   [o 4]       [::]   [o 5]           [Yes] [No]
 can do imprints     bead falls, +1       [::]   [o 5]
```

**Pass if** a stranger with sound off names all four talk states, and a first bead lands inside 30 seconds of talking.
