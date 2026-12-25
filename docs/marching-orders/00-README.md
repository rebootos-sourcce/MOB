# Marching orders · MOB Recorder

Written 24 and 25 December 2026, Pacific. For the build sessions that come next.

This folder is the full brief for taking MOB Recorder from where it stands to a final product. A builder who has never seen the project should be able to start here.

## Read in this order

| File | What it is |
| --- | --- |
| `01-where-we-are-and-stages.md` | Where the product stands, and what Prototype, Demo and MVP each have to prove |
| `02-creative-brief.md` | What it is for, how it should feel, what science fiction means here in terms that can be built |
| `03-system-architecture.md` | The layers, the fixed words, the five contracts, the module list. Everything else is written against this |
| `04-kpis.md` | How we know it is working |
| `05-style-personas-and-lookbook.md` | Editing style personas and the lookbook: the shapes, and five starting personas as proposals |
| `06-audit-and-recommendations.md` | What exists, what is thin, what is broken, and the moves by discipline |
| `07-open-seams.md` | Where the module documents do not yet meet. Close these first |
| `tdd/M01` to `tdd/M18` | One design document per module, eleven sections each |
| `research/R1` to `R6`, plus `R3b`, `R4b`, `R5b` and `R6b` | The research behind the choices, with sources and what could not be verified. The b files are second passes that arrived late and disagree with the first in places |

Also in the repository: `DECISIONS.md` (the owner's rulings in his exact words), `TASKS.md`, `WAITING-ON-YOU.md`, `docs/handoff/HANDSHAKE-reconciled.md`, `docs/salvage-map.md`, `docs/adr/010` and `011`, `docs/measured-browser-run.md`, and the working build in `studio/`.

## Rules for whoever builds from this

1. **`DECISIONS.md` wins.** Where any file here disagrees with a ruling, the ruling stands. Where a ruling disagrees with Lance, Lance wins.
2. **Check before you ask him.** He has usually already ruled it. Search `DECISIONS.md` and these files first.
3. **One question at a time,** with a concrete example in his terms.
4. **Nothing is faked.** If it is not connected, the screen says so.
5. **Every number is read off a run.**
6. **His words are quoted exactly or not at all.**
7. **No em dashes, in anything.**
8. **Pictures go to him before anything visual is built.**
9. **Done has levels.** 1 outline, 2 draft checked against the code or a run, 3 reviewed by the seats, 4 approved by Lance. Name the level of every piece.
10. **Boundaries hold** (`docs/handoff/HANDSHAKE-reconciled.md`, section 8): no paid action, no post, no account created, no key in the repository or the page, no merge to `main`, without his go-ahead for that thing.
11. **Commit and push to the recorder branch as you go.** Work that sits only in a session gets lost. That has already happened once.
12. **Confirm before you build on R3 to R6.** Those notes could not open pages. Their names are real. Their numbers are not yet checked.

## The build order

From `01-where-we-are-and-stages.md`. Each line names the module documents to open.

**To reach Prototype**

1. Hosting for the page. An account action that needs his go. M16.
2. Write the take to disk as it records. M03.
3. Transcription on the machine with real word timings. M04.
4. Rendering faster than playback, MP4 out. M18.
5. Assets with `from` and `sig`, the event log, a safe restore. M02.
6. His first real take. Everything it shows goes into `TASKS.md`.

**To reach Demo**

7. The small server: sign-in, sealed keys, the model gateway with a hard limit. M16.
8. Virgil on a model: tool registry, permission check, planner, critic, memory. M01.
9. The edit as one shared plan, edit by text, retakes, pacing by persona. M05.
10. Picture: face-aware balance, one colour pipeline, looks, depth light, reframing. M06.
11. Sound: loudness meter, clean-up, room tone, music beds. M07.
12. Mining against the intention, and library search by meaning. M08.
13. Captions, titles and lower thirds. M11.
14. Package in his voice. M09.
15. Thumbnails and banners from the lookbook. M10.
16. Art direction briefs and pictures, then the skin. `02-creative-brief.md`.
17. YouTube end to end. M13, M14.
18. Voice past push to talk. M17.

**To reach MVP**

19. The strategy session, the calendar, the scheduler, the gate that can block. M12.
20. More platforms in the order he rules. M13.
21. Replies in one place, Discord if he rules it. M14.
22. Results in, lessons out. M15.
23. Release by lane, on his word, with the three conditions in `04-kpis.md`.

## How these were made

Six research passes ran in parallel, then eighteen module documents were written against one architecture file and one template, each checked against the code in `studio/`. The audit, the brief, the stages, the KPIs and the personas were written directly. Nothing here has been reviewed by the seats or approved by Lance. It is all level 2 or lower, and each file says which.
