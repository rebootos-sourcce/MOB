# ATUNED locked style rules

A rule changes only when Lance changes it.

## How it is measured
Run `python3 docs/briefs/style_check.py frame.png` on every painted frame, `--people` when a face fills it. It exits with an error if any frame fails. Near-black areas are left out.

| Measure | Approved opening | Old street shot (failed) | New street shot | Limit |
|---|---|---|---|---|
| Ruler-straight edges | 7 to 8% | 31 to 56% | 10 to 15% | 20% |
| Flat color | 11 to 28% | 3 to 9% | 1 to 10% | 25%, or 30% with a face |

Straight edges is what caught the old street shot. Flat color is what caught the first Elena and June. It also prints brightness steps, painted area and warm and cool share. Those are for reading, not limits: they did not tell the good frames from the bad ones.

## All painted shots
- Newsprint and grain at 27%, same dot size every shot. A texture patch over flat shapes is not paint.
- Visible brush on walls, cloth, sky and skin. Gradients are not paint.
- No art enlarged into blocks.
- One clear main light, one coloured edge light, small background lamps. You can point to each source.
- Slightly hotter key on shoulder and phone top: each reads 150+ when the face is about 185.
- Calm until it isn't. Fincher blocking, Elmes light. Not campy or childish. Sound words are part of the look, two to four in a film.

## Environments
- Pass the style check.
- Hard edges only at the focus; far edges soft or broken.
- At least three depth layers. In shots over 3 seconds, near and far shift apart by 30+ px (opening: about 50). Never looping.

## Characters
- Pass the style check with `--people`.
- Match the approved character sheet: hair, clothes, face.
- Skin: three tones, soft and hard edges.
- Never cut to a face that is already upset.

## Inside views
- Exempt from the style check. Dark silhouette.
- One smooth, hand-placed line. No traced doubles, scribbles or tangled fingers.
- Line brightness 100+. Body 15 or less. Background at least 10 levels above the body (now about 2).
- Colour only on the knot and its thread. No face.

## Wide shots
- Same limits as environments; distance is no excuse.
- Shrink to 480 px wide: brush and light must still read.
- People are individual silhouettes, never circle-on-oval icons.
- Buildings are uneven and hand-painted. The main character is found within one second.

## Screens and text
- A phone is held, in a real room, lit by it.
- One bubble design, one text size per conversation.

## Pass or fail, before anything ships
One fail stops it.
1. Looks like the same film as the opening, side by side.
2. Passes the style check (inside views: line and background limits).
3. Newsprint and grain 27%; no blocks or torn edges.
4. Every light has a source; shoulder and phone rim read hot.
5. Three depth layers, real parallax, no loop.
6. Brush and focus survive at 480 px.
7. Character matches the sheet; no already-upset face on a cut.
8. Inside view is one clean line on a readable silhouette.
9. Nothing campy, childish or icon-like.
10. Each cut tells something new; if not, delete it.
