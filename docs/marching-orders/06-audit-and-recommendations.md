# Audit and recommendations, by discipline

Written 25 December 2026. Level of done: 2. The audit is read off the code and the runs. The recommendations draw on the six research notes in `research/`.

## How far to trust the research

| Note | Covers | How it was checked |
| --- | --- | --- |
| R1 | Intelligence and mining | Pages were opened and read. Sources dated |
| R2 | Speech and the browser media stack | Pages were opened and read. Sources dated |
| R3 | Picture and lighting | Search result titles only. Most numbers marked UNVERIFIED |
| R4 | Sound and spatial | Search result titles only. Most numbers marked UNVERIFIED |
| R5 | Generated visuals and packaging | Search result titles only. Most numbers marked UNVERIFIED |
| R6 | Distribution and landscape | Search result titles only. Most numbers marked UNVERIFIED |

| R4b | Sound and spatial, second pass | A separate pass that opened some pages before it was stopped. Arrived after the module documents were written |
| R5b | Generated visuals, second pass | Same. Prices from third-party trackers, licence terms unverified |
| R6b | Distribution and landscape, second pass | Same. It opened Google's own pages, dated 23 November and 3 December 2026, and reports that YouTube no longer locks uploads to private for an unaudited project and now counts an upload as 1 unit in a bucket of 100 a day. The first pass says the opposite from older guides. Confirm at Google's page before M13 is built |

The two passes on generated visuals disagree on the name and price of the current image model from one vendor. Neither is settled. That disagreement is the clearest reason to confirm at the vendor's own page before M10 is built. M07 and M10 were written against R4 and R5. Read R4b and R5b beside them.

R3 to R6 could not open pages in this session. What they name exists. What they say it costs, how fast it is and what a platform allows must be confirmed at the primary source before anything is built on it. Every module document that leans on them carries a step that says so.

## Audit of what exists

### Solid. Do not rebuild.

| Thing | Where | Proof |
| --- | --- | --- |
| The graph rules: lanes, queue, kick-back, release, change log | `studio/src/core/graph.js` | 19 tests |
| The six carried-over routines | `studio/src/core/intel.js`, generated | Proven equal to the desktop originals by test |
| Library as one file, out and back | `studio/src/portable.js` | Round-trip test |
| The flow from intention to an approved review | `studio/src/app.js` | Smoke run in a real browser engine |
| The owner's rulings | `DECISIONS.md` | His exact words |

### Works at first level. Replace the insides, keep the contract.

| Thing | What is thin about it | Replace with | Module |
| --- | --- | --- | --- |
| Rendering | Plays the video into a canvas at playback speed. WebM out on most browsers | Frame-accurate encode with WebCodecs and a muxing library, MP4 out | M18 |
| Recording | Held in memory until Stop. A crash loses the take | Written to disk in the page as it records | M03 |
| Transcript | Pasted text with even timing, or an on-machine path never run | On-machine speech to text with real word timings | M04 |
| Picture balance | Whole-frame averages. A bright wall fools it | Measured on his face, with skin protected | M06 |
| Sound levelling | Average level and a limiter | A real loudness meter with per-platform targets | M07 |
| Clip suggestions | Pace and word mix. No sense of meaning | The model reading the transcript against the intention, with the pace score as a cheap first pass | M08 |
| Virgil | Fixed sentences and pattern matching. A sentence starting with "make" is stored as a rule | A planner calling tools through a permission check | M01 |
| Voice | The browser's own recogniser, one sentence at a time, untested on a real microphone | See M17 | M17 |
| State | One document, assets as loose fields | Assets with `from` and `sig`, an event log | M02 |

### Faults to fix before anything is connected to the outside

1. The desktop worker treats its one token as both password and signing key, stores it as plain text, and accepts any origin. No model key or platform key goes behind it. M16.
2. Bringing a library back deletes the current files before the new ones are checked. A bad file loses both. M02.
3. Spoken "approve" and spoken "send it back" act at once. Owner-only actions by voice need a say-back. M17.
4. Nothing checks what is visible in the picture before a piece goes out. The review screen says so. M12.
5. The desktop app's voice control can stop a take on a spoken "stop". Untouched, in `recorder/`. The browser build does not listen during a take.

### Not started

The small server. The model. Posting. Comments. Results. Generated images. Motion graphics. The product's own look.

## Recommendations by discipline

Each line is a move, where it lands, and how far out it is. **Now** means it runs in the page today. **Next** needs the server or a paid model. **Frontier** is real and early.

### Intelligence

| Move | When | Module |
| --- | --- | --- |
| Make the cut list the one plan every tool reads and writes. Every agent editor that works does this | Now | M05 |
| Virgil plans over a text index of the take and calls tools. A second, cheaper pass criticises the draft against his past kick-backs | Next | M01 |
| Three tiers of model by job: cheap for scoring, middle for planning and writing, top only to break ties | Next | M01 |
| Taste as written rules inferred from his corrections, shown to him, kept only on his yes | Next | M01 |
| A model that watches the video directly, for what the transcript cannot see | Frontier | M08 |

### Mining and organising

| Move | When | Module |
| --- | --- | --- |
| Search the library by meaning, in the page, with a small embedding model and a vector index | Now | M02 |
| Hooks, quotes and clip picks scored against the campaign's intention, each with its reason | Next | M08 |
| Topics clustered across every piece, so the arc can see what he has and has not covered | Next | M08 |

### Editing

| Move | When | Module |
| --- | --- | --- |
| Edit by text: delete a sentence in the transcript, the cut follows | Now | M05 |
| Retake and repeated-sentence detection, keeping the best or the last by persona | Now | M05 |
| Punch in slightly on a cut so a jump reads as intended | Now | M05 |
| Pacing as a persona setting, not a fixed number | Now | M05 |
| Rendering several times faster than playback | Now | M18 |

### Picture and lighting

| Move | When | Module |
| --- | --- | --- |
| A coach before the take: exposure on his face, colour of the light, contrast, mixed sources. Fix the light, not the file | Now | M03 |
| Face-aware balance with skin protection | Now | M06 |
| One colour pipeline for preview and render, with lookup tables for named looks | Now | M06 |
| Depth from a small model: soften the background, add a virtual key or rim light | Now | M06 |
| A crop for shorts that follows his face | Now | M06 |
| A look from words, through one model call | Next | M06 |
| True relighting of his face. Shipping tools are desktop or cloud, and the open ones are research | Frontier | M06 |

### Sound

| Move | When | Module |
| --- | --- | --- |
| A real loudness meter and a true-peak limiter, with a target per platform | Now | M07 |
| Room tone and short crossfades on every cut, so edits do not click | Now | M07 |
| Noise removal in a worker | Now | M07 |
| Music beds that duck under his voice, timed from the transcript | Now | M07 |
| Fixing one flubbed word in his own voice, with consent on file and disclosure on by default | Frontier | M07 |

### 3D spatial audio, stated plainly

He asked for it, so here is where it stands. The research could confirm that immersive formats exist and that YouTube has announced support for one. It could not confirm what an ordinary upload plays back as on a phone. The working position until that is confirmed:

- A voice to camera should stay centred. Spatial effects on speech make it harder to follow and collapse on a phone speaker.
- Width belongs on music, room sound and effects. A wide or binaural bed under a centred voice is buildable in the page now.
- A full immersive master is frontier work for one platform at most.

M07 carries this in full, with the first step being to confirm each platform's behaviour.

### Generated visuals, banners and packaging

| Move | When | Module |
| --- | --- | --- |
| Thumbnails anchored on his real frame, with text drawn by the page from a brand kit, never by the image model | Now for the layout, Next for generated parts | M10 |
| YouTube channel banners built to the safe areas, from the lookbook | Next | M10 |
| One adapter in front of any image or video model, so a vendor can be swapped | Next | M10, M11 |
| A record of everything AI made in a piece, used to set each platform's label | Next | M10, M13 |
| Generated b-roll. One major vendor is reported to be shutting its video product down. Do not build on a single one | Frontier | M11 |

### Motion and captions

| Move | When | Module |
| --- | --- | --- |
| Captions as pages, lines and words, with styles and emphasis | Now | M11 |
| Titles and lower thirds built from code, in the lookbook's type | Now | M11 |
| B-roll from his own library first | Next | M11 |

### Distribution and feedback

| Move | When | Module |
| --- | --- | --- |
| YouTube first. It is the one platform where the full loop looks open | Next | M13 |
| Rent one posting service at the start and build native adapters later | Next | M13 |
| The Discord reply desk he raised as a thought: comments in, his reply out through buttons | Next | M14 |
| Title and thumbnail tests read by hand. No programmatic access to the platform's own test was found | Next | M15 |

### Where this product is alone

Every editor surveyed now has an agent inside it. None was found that holds one campaign's intention across many pieces, or that learns one person's taste from his corrections. That is unverified in the sense that absence is hard to prove. It is still the right place to put the effort: the graph, the persona, the lookbook and the change log are the parts nobody else has, and they are the parts already built or specified here.
