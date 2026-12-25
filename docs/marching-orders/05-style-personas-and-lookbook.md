# Editing style personas and the lookbook

Written 24 December 2026. Level of done: 1 for the starting personas, 2 for the data shapes. Everything named here is a proposal. He names, keeps, changes or throws out every persona.

## Why these exist

He does not want to hand dial. He wants to say "cut it like that" and have every lane follow. A persona is how one sentence reaches eight lanes at once. A lookbook is how "like that" is pinned to things he has actually pointed at.

## The shape of a persona

One persona is one document. Every field has a default, so a persona can be three lines or thirty.

```
persona = {
  id, name, note,                // his words on what it is for
  lookbook: lookbookId,
  edit: {
    pause_keep_ms,               // pauses shorter than this stay. 500 is the current fixed value
    filler: 'all' | 'most' | 'light' | 'none',
    breath: 'keep' | 'trim',
    retakes: 'best' | 'last' | 'ask',
    pace: 'unhurried' | 'even' | 'tight',
    jump_cut: 'hide' | 'allow' | 'punch_in',   // punch_in zooms slightly on a cut so it reads as intended
    max_shot_s                   // longest stretch without a visual change before something is added
  },
  picture: {
    balance: 'auto' | 'hold',
    look: lookId | description,  // a named grade, or words to be turned into one
    relight: 'none' | 'key' | 'key_and_rim',
    background: 'as_shot' | 'soften' | 'replace',
    grain, vignette,
    framing: 'as_shot' | 'follow_face',
    skin: 'protect'              // always on unless he turns it off
  },
  sound: {
    target: 'platform' | number, // loudness
    clean: 'off' | 'light' | 'full',
    room_tone: true,
    music: 'none' | 'bed' | 'stings', music_level_under_speech_db,
    space: 'mono' | 'stereo' | 'wide' | 'binaural'
  },
  captions: {
    on: true, burn: 'shorts' | 'all' | 'none',
    style: styleId,              // see tdd/M11
    words_per_line, case, emphasis: 'none' | 'keyword' | 'spoken_stress',
    position: 'low' | 'mid'
  },
  motion: { titles: styleId | 'none', lower_thirds: boolean, b_roll: 'none' | 'library' | 'generated', transitions: 'cut' | 'dip' | 'styled' },
  package: { title_voice: rules[], title_length, description_form, tags: 'few' | 'full' },
  images: { thumb_layout: layoutId, face: 'yes' | 'no', text_words_max, banner: layoutId },
  clips: { short_length_s: [min, max], hook_first: true, end_card: 'point_back' | 'none', per_piece: number }
}
```

Rules:

- A persona sets defaults. A rule he teaches a lane wins over the persona. A change he makes on a piece wins over both.
- A persona is versioned. A piece records which version it was made with, so re-rendering an old piece does not silently change it.
- Changing persona on a piece marks every lane that read it as out of date. Nothing is deleted.

## Starting personas, as proposals

Five, chosen to be far apart so the differences are easy to see. The names are placeholders in plain words.

| Working name | For | Edit | Picture | Sound | Captions | Shorts |
| --- | --- | --- | --- | --- | --- | --- |
| Straight Cut | Talking to camera, one idea | Most filler out, pauses kept at 400 ms, even pace, jump cuts allowed | Auto balance, natural grade, no relight | Clean light, no music | Plain, low, keyword emphasis | 30 to 45 s, hook first |
| Workbench | Screen walk-throughs | Light filler, dead air out hard, punch in on cuts | Screen sharp, camera inset soft key | Full clean, no music | High contrast, mid position clear of the screen content | 45 to 60 s, one step each |
| Field Notes | Reflective, documentary | Breaths and pauses kept, unhurried | Warm grade, light grain, soft vignette | Light clean, quiet bed, wide | Small, lower, no emphasis | 20 to 40 s, one line each |
| Trailer | Launches and announcements | Tight, all filler out, max 4 s per shot | High contrast grade, key and rim | Music stings, loud and clean | Large, word by word, spoken stress | 15 to 25 s |
| Letter | Written and image posts | No video lanes | Still frames, type led | None | None | None |

Each of these becomes real only when he has watched one piece cut each way and said which he keeps.

## The shape of a lookbook

```
lookbook = {
  id, name, for: 'videos' | 'product',
  refs: [ { id, kind: 'still' | 'clip' | 'palette' | 'type' | 'thumbnail' | 'sound', where, note, tags[] } ],
  read: {                        // what Virgil has extracted from the refs, shown to him for correction
    palette: [colour], contrast, saturation, warmth, grain,
    light: description,          // 'soft key from camera left, dark background'
    type: description, layout: description, pace: description
  },
  looks: [ { id, name, from: [refId], grade } ]   // a grade is a small set of numbers or a lookup table
}
```

How it is used:

1. He drops in references and says a few words about each. Talking is enough.
2. Virgil reads them and writes back what it sees in plain words: the palette, the light, the contrast, the type. He corrects it. That read is the usable part.
3. Lanes pull from the read: Picture takes the grade, Images takes palette, layout and type, Motion takes type and pace, Sound takes any audio references.
4. When he says "like the third one", Virgil resolves that to a reference id.

Two lookbooks exist and never mix: one for how his videos look, one for how the product itself looks.

## What it takes to make looks real

| Level | What works | Needs |
| --- | --- | --- |
| Now | Three dials, set automatically from the footage | Built |
| Next | Named looks as stored dial sets and lookup tables. "Use Field Notes" | Page only |
| Then | Looks read from a reference still: match its palette and contrast | Page, see `tdd/M06` |
| After | Looks from words: "soft morning light, a little grain" becomes a grade | The model |
| Frontier | Relighting his face to match a reference | See `research/R3-picture-and-lighting.md` |

## References he needs to supply before Demo

Not questions for today. This is the list the art direction block will put in front of him, with pictures.

- Ten videos or channels whose edit he likes, and the one thing he likes in each.
- Ten thumbnails he would click.
- Three people whose lighting he wants on his own face.
- Colour and type from his own existing work that should carry.
- One piece of his own that came out the way he wanted.
