# Addendum: curiosity, and both charges

22 December. Replaces the happy-word veto. Trunk `b4f298294`.

## 1. Weight and light

**Measured, 22 happy lines:** 10 raise false weight. Only 2 are heard as good. "Happy", "joy" and "alive" read as nothing.

- Some good words ("proud", "calm") are marked `coherent`. They lower all nine charges slightly and make no imprint.
- The good ends in code (`CHILD.opp`): Safety, Calm, Worth, Acceptance, Joy, Groundedness, Happy, Readiness, Presence. No Gratitude or Renewal.

**Smallest change**

- A `sniffLight` pass in `scanStoryRaw` sets polarity.
- `parseStory` tags imprints `polarity:'weight'` and returns a second list, `light`: `{polarity:'light', s, e, axis, seat, over}`.
- Keep the lists apart: `applyStory` adds every imprint to the load, so joy would count as pain.
- `axis` only when the word names it (proud, Shame; alive, Apathy; happy, Sad). `seat` only if they said where.
- Bank and Insight show both. The avatar gets a light bead. Release never offers it.
- New good words score like old ones, capped at 0.2 points a story.
- No record change. Add the new tables to `lexVersion` so old stories reread.

**Jouissance** in our code (`jq`) means a good thing overdone. Keep both: joy is light; joy with "couldn't stop" is light plus `over`.

**Daughter fix:** family word, "passed", then a test word straight after is light. "My mum passed before my exam" stays a loss.

## 2. Curiosity engine

Angle (open dimension): topic phrases the app sends.

- **moment** (trigger, behaviour): how it started; what they did next
- **person** (contact): who was there; what {who} did
- **body** (body): where they felt it
- **first** (belief): the first time
- **family** (belief): who else in the family does it
- **opposite** (goal): when it was the other way
- **repeat** (prediction): where else it happens
- **joy** (feeling): the best part; when they last felt fully alive
- **words** (meaning): another word for {word}
- **contrast** (none): just before; what came after

**New `srcAngle`, beside `srcNext`:**

1. Last reply asked, or they passed or are upset: send nothing.
2. Take open dimensions in `srcDims` order. Today only three are used.
3. Never the last angle. Use every fitting one before repeating.
4. Light caught: joy first. `over`: contrast. Three weights, no light: opposite or joy.
5. Loss in this talk: no joy or opposite.
6. Body waits for `srcPlaceReady`; family, until they mention family.

**Paste into `TALK_FRIEND`:**

> Be curious. Follow one detail they gave you, from a new side each time: the moment, the other person, the first time, the family, the opposite, the next time, the best part, the words they picked, before and after. Never the same side twice running. Good news matters as much as bad. When they light up, stay there and ask what made it good. Don't hunt for a problem in it. If they couldn't stop, ask what came after. Ask what happened, not what it means. Use their words. One question at most. If they pass, let it go.

## 3. Fifteen questions

All pass `srcVetLine` against sample stories.

- **moment:** Cut off mid sentence, or before you started? / Where were you standing when you saw her?
- **person:** What did your brother do after the stare? / Who'd you tell first?
- **body:** Your hands. Are they still going? / A warm chest the whole way home. Is any of it still there?
- **first:** First time you remember that freeze. Who was there?
- **family:** Did he get that from his dad? / Who taught your gran to sing?
- **opposite:** When was home last easy?
- **repeat:** Where else do you go quiet?
- **joy:** What song was on? / When did you last lose track of time and love it?
- **words:** Heavy like a bag, or heavy like weather?
- **contrast:** How was the morning after?

## 4. Threads

- `source.profiles.threads` rows gain `polarity` and `angle`. Still places, never copied words. Twelve open, eight at most of one polarity.
- **Follow** while they add detail, changing angle.
- **Open** when they veer and something new is caught.
- **Rest** on a pass or short answer, for that visit.
- At hello, pull one, alternating light and weight.

## 5. Tests

- **`polarity`:** daughter's test, "crying happy tears" (light); dad passed in March, mum before my exam, "not happy" (weight); "proud of her and so alone" (both); "couldn't stop gaming, amazing" (light, over).
- Light alone never raises a charge.
- **Golden 11, joy:** "We danced till two." / "What song was on?"
- **Golden 12, mixed:** "Loved the trip. Then the bills." Both kept.
- **Golden 13, loss:** no joy question.
- **`srcangle`:** 200 generated talks, no angle twice running.

## 6. Replacement text

**Section 7, change 1:**

> 1. **Polarity, not a veto.** Every catch is weight or light. In one sentence, a good word turns only double-meaning words ("crying", "shaking", "pounding") to light. Plain weight words stay, so a mixed line keeps both. Loss words always win. "Passed" is light only with a test or exam.

**Section 7, gate:**

> **Gate, `sniffrecall`:** 120 new lines, 50 heavy, 50 happy, 20 mixed, written by someone who hasn't seen the rules. Targets: 60% of heavy caught, including maybes; 60% of happy caught as light; 1 false weight in 20 happy; both sides kept in 14 of 20 mixed; no lost loss line. Publish by kind.

**Section 0:** "catches what is heavy" becomes "catches what is heavy and what is alive".

**Section 9, item 11:** "veto, then maybe tier" becomes "polarity, `srcAngle`, then maybe tier".

**Section 10:** "Veto silences" becomes "Light hides".
