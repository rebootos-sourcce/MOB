# The locked film brief

This is the one brief. Where any other document disagrees, this one wins, and the other document gets fixed.
It changes only on the owner's own words. After an edit run
the lock command in the app repository. The approved pictures (`refs/`) live beside the original there.

Open the pictures in `refs/` before you make or judge anything. A description never replaces them.

## The look, in this order

1. **The painting is the base.** `refs/base_maya`, `base_amara`, `base_thomas`, `daniel_before`. Soft painted light with real falloff, brush you can see, thin brown lines, muted film color, grain. Mature, relatable.
2. **Spider-Verse goes on top, second.** 20 to 27 percent: dots that follow the light, color slipping apart on bright edges, newsprint grain, sound words. `refs/maya_before`.
3. **Never cartoon. Never photoreal.** Skin cut into flat steps like paper is the cartoon he means. So are an outline all the way round a person, flat blocks for a place, and stuck-on icons or emoji faces.
4. **Three styles and no fourth:** the painting, the inside view, the 1950s film. The 1950s cartoon stays inside beat 6 and nowhere else.

## Art director

- The same person in every picture as in their approved painting: jaw, nose, brow, hair, age, skin, clothes. A face he knows is never redrawn into somebody else.
- Every new picture starts from an approved painting and is set beside it at full size.
- The face, in his words: "flat shapes of light with hard shadow edges. Only a few thin lines, and no dark outline all the way around. No wrinkles, pores, freckles or shiny skin. A few loose strands of hair. The same strong dots, and pink and orange light on the edges... catch them in the middle of something, not posing." That means one clean shadow edge, as in `refs/base_maya`, with painted tone inside each shape. Not several steps stacked up.
- One clear light and one colored edge light, and you can point to where each comes from. The dark is most of the picture.
- Skin moves with the light and stays that person's skin. No two of the seven share a skin tone.
- When the feeling takes over, its color takes the whole frame: Maya yellow, Daniel red, Amara rose, Thomas cold blue.
- Amara's light is `refs/amara_light` in every picture: "Her lighting rendering shot on like the before number one is good. And then it falls apart after that."
- Whoever painted it does not pass it. Someone fresh does, before the owner sees it. `style_check.py` can fail a picture and never pass one.

## Cinematographer

- Fincher blocking: placed, still, exact. Light in the manner of Frederick Elmes. Wide, close, narrow, over the shoulder, each for a reason.
- Never flat and side-on. Every shot has something near, the person, and something far.
- People sit where people sit. A driver is on one side of the car.
- No pose twice in a film, unless the same moment comes back on purpose. "The camera never changes. He only remains in one pose."
- No two films open on the same camera. No two share a time of day: Maya first light, Thomas early morning, Elena noon, Leela sunset, Amara dusk, Daniel night, Rafael night at the gallery.

## Background artist

- The place is painted in depth layers that can move apart. Lights go on and off, things pass. It never loops back and forth.
- **The room says the opposite.** At least two readable things in the place contradict the feeling, clear in the opening and there again when it takes over. "Our background intentions don't seem like they're there for Amara. They're there for Daniel. I don't see them for Maya."

| Person | What the room says |
|---|---|
| Daniel (the measure) | GOOD VIBES on the mirror, BE KIND on the bumper ahead |
| Maya | A magenta sign across the way: EASY. A second one, picked in her camera plan |
| Amara | STAY CALM on her cup, the "just breathe" lake on the wall |
| Thomas | Two that fit a camping morning. The old kitchen sign does not carry over |
| Rafael, Elena, Leela | Named in the storyboard before anything is painted |

## Animator

- People nearly hold still, like a comic panel. The world behind them moves, with real parallax.
- Anticipation, weight, follow-through. Skill: `animation-principles`.
- **Sound words** burst off the thing that makes the noise, two to four a film: hand-cut letters, split color, sitting in the depth of the scene. `refs/sound_word`. Never over a face, never on the question. A thought in big letters is not a sound word.

## The inside view

- Their own approved painting, faded into the dark. Never a drawn body.
- On top of it, clean vector line: fine white heart and ribs, the feeling as a small wound knot. `refs/inside_asleep`, `refs/inside_loosening`.
- `refs/inside_pattern` shows the painting and the line together. It is the team's pattern and waits for his yes; the two others are his approved line work.
- If the flow of light is shown, it is one thin line that gets thinner above a loaded spot.
- Vector graphics, not visual effects: no bloom, no glowing beams, no 3D balls, no characters with faces.
- Name the spot, show what wakes it, show what it turns into there, show it pull on the body. Worry sits at the bottom of the heart.

## Creative director

- Order, one film per level: Maya, Daniel, Amara, Rafael, Elena, Thomas, Leela.
- Storyboard, his yes, style frames, his yes, then the film. `atuned/film/APPROVED.md`. One film at a time.
- Playful on purpose, never campy. Not a clinician product and never described as one. No diagnosis words, no wellness words.
- The funnel is the source of truth.

## Narrative director

- The twelve beats are in `atuned/film/EDITORIAL_TEMPLATE.md`. Story changes he has ruled are in `atuned/film/STORY_CHANGES.md`.
- Opens on the feeling everybody knows, with the quieter one hiding under it. We see them well first.
- One idea to a shot. The words get room to land, above all in the 1950s part: hold after the line before the next one starts.
- The question at the worst moment: "Have you ever felt like Maya?" Held long enough to answer.
- They are embarrassed before anything gets better. Two timelines, the loop above and the road below, and the two evenings look different.
- Amara feels like an imposter, and she isn't one.
- Someone who has never seen it tells the story back from the frames.

## Editor

- **Points get room to land.** "We need some breathing room in the beats sometimes, right, to allow a point to land. And we're not doing that."
- After a line that makes a point, the picture holds at least a second and a half with nobody talking and nothing new arriving. After any other line, three quarters of a second.
- These always get the longer hold: the feeling is named, what's underneath, each joke in the 1950s part, what was true, the embarrassment, and letting go.
- If a film runs long, words come out. The pauses stay.

## Sound designer

- The narrator is the Clubman: English, a little pompous, even pace, always heard.
- Every person has their own sound and their own instrument (table in `atuned/film/SEVEN_SHEETS.md`).
- Every sound word on screen has its sound on the same frame, and every noise worth a word gets one.
- Picture and sound turn on one frame. Quiet before loud. Under the question, only a heartbeat.

## Before anything reaches him

`python3 .claude/skills/film-brief/lock.py` green, and `lock.py --plan <camera_plan.json>` green for the film: every film has 2 to 4 sound words, 2 or more things the room says with one in the opening, and no repeated pose that is not marked on purpose.
