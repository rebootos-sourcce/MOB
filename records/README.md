# The record library

Written by `node tools/records.js --library` and held by `node tools/records.js --gate`. Do not edit by hand.

- **Passes**: every component of the four depth check is filled. It is a shape check, not a quality check, and nothing is owner approved unless the last column says so.
- **Stock**: one sentence pattern with the name or a quoted line swapped in. It fills the fields and says nothing about the thing.
- **Own**: passes and is not stock.

## Kinds the app counts

| Kind | Where its record is | How many | Passes | Own | Stock | Owner approved |
|---|---|---|---|---|---|---|
| Saboteur, named | records/depth/saboteurs-pilot-2026-10-31.json holds 3 as drafts; all are in atuned_src/engine/data/recdepth.js (no file of their own in records/) | 33 | 32 | 32 | 0 | 0 |
| Saboteur, generated | records/depth/generated-overshot-saboteurs.json | 16 | 16 | 0 | 16 | 0 |
| Saboteur, overshot | records/depth/generated-overshot-saboteurs.json | 48 | 48 | 0 | 48 | 0 |
| Hyper complex, family | records/depth/hyper-complexes.json | 6 | 6 | 0 | 6 | 0 |
| Hyper complex, overshoot | records/depth/hyper-complexes.json | 6 | 6 | 0 | 6 | 0 |
| Descent | records/depth/descent-ladder.json | 27 | 27 | 8 | 19 | 0 |
| Axis (child emotion) | no file. atuned_src/engine/data/canon.js CHILD, atuned_src/engine/data/cards.js AXCARD | 9 | 9 | 9 | 0 | 0 |
| Field anchor | records/addresses/address-prose.json, atuned_src/engine/data/nodes.js | 4 | 0 | 0 | 0 | 0 |
| Fetter address | records/addresses/address-prose.json, atuned_src/engine/data/nodes.js | 108 | 0 | 0 | 0 | 0 |
| Mask | records/depth/masks.json | 6 | 6 | 0 | 6 | 0 |
| Archetype | records/depth/archetypes.json | 12 | 12 | 0 | 12 | 0 |
| Domain | records/depth/domains.json | 19 | 19 | 0 | 19 | 0 |
| Law of action (gate) | records/depth/laws-of-action.json | 6 | 6 | 0 | 6 | 0 |
| Compass pole and recipe | records/depth/compass-poles.json | 14 | 14 | 0 | 14 | 0 |
| Circle of the descent | records/depth/circles.json | 9 | 4 | 0 | 9 | 0 |
| Governor corner | records/depth/governors.json | 5 | 5 | 0 | 5 | 0 |
| Blueprint inversion | records/depth/blueprint-inversions.json | 4 | 4 | 0 | 4 | 0 |
| Cascade state | records/depth/cascade.json | 6 | 0 | 0 | 6 | 0 |
| Blueprint line | records/depth/celestial-lines.json | 70 | 41 | 0 | 70 | 0 |
| **All** | | 408 | 255 | 49 | 246 | 0 |

## Kinds with no file here, and not counted above

- **The 21 laws of integrity**: `atuned_src/engine/data/canon.js` SI (name, seat), `atuned_src/engine/data/kb.js` HARM (definition), `atuned_src/engine/data/lawrec.js` and `index.html` Chapter 10 (the failing and holding sides, for some of them).
- **The nine feelings** have a row above and no file.
- **The named saboteurs** beyond the pilot have no file: the engine table is their one home.
- **The complexes**: `atuned_src/engine/data/registers.js` CX_DEEP, `atuned_src/engine/data/cxcard.js`.
- **The gates' virtues and vices, the quests, the cards and the release lines**: engine tables only, `atuned_src/engine/data/`.

## What reads these

- `tools/build-recdepth-scoped.js` turns the files in `records/depth/` (not the pilot) into `atuned_src/engine/data/recdepth_scoped.js`.
- `tools/records.js` and the depth tests read the built tables through `engine.js`.
- **The app a person opens carries neither depth table** (`atuned_src/BUILD.sh`, APP_OMIT). No screen shows these records.
- `records/addresses/address-prose.json` is read by `tools/address-prose.js --check` and the sweep. No screen shows it.
- `records/LOCATIONS.json` is the sweep: where else content for each record was found. `node tools/records.js --sweep`.
