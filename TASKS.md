# Tasks · MOB Recorder

The queue from `docs/handoff/HANDSHAKE-reconciled.md`, section 7, with where each block stands. Levels of done: 1 outline, 2 draft checked against the code or a run, 3 reviewed by the seats, 4 approved by Lance.

Updated 25 December 2026, Pacific.

**The full brief for the next build sessions is in `docs/marching-orders/`. Start at `00-README.md`.** Stage: Assembly is done. Prototype is next.

| Block | Work | Stands at | What is left |
| --- | --- | --- | --- |
| R0 | Reconciled handshake approved | Level 2, in `docs/handoff/` | His read. Then write it back to the live doc |
| R1 | Build into the repository | Done. Build 2 is in `studio/`. Build 1 stays at its artifact link as the animatic it was | Nothing |
| R2 | Salvage map | Level 2, `docs/salvage-map.md` | Seat review: Anders, Priya, Yuki |
| R3 | Measured browser run | Level 2, `docs/measured-browser-run.md`. Camera recording, storage and reload measured | MP4 export and transcription are not measured. Both need a real browser and hosting |
| R4 | Graph and library defined | Level 2. Built and tested. `docs/adr/010`, `011` | Seat review, then his approval. Storage as tables is not built |
| R5 | Co-dev spec redone for Virgil | Level 1. The behaviour is built in `studio/`. The written spec is not redone | Write it from the build. Seat review. His approval |
| R6 | The small server | Not started | Design. Then an account action that needs his go |
| R7 | Voice first | Level 1. Push to talk and spoken lines are built | One real spoken walk on a hosted page |
| R8 | Art and creative direction briefs | Not started | Briefs and pictures to him before any screen gets a look |
| R9 | Real lanes | Capture at three quality settings, edit, automatic sound and picture balancing, rendering, captions drawn on, clips, vertical shorts, package and frames are real at level 2 | Faster-than-playback rendering, named looks by voice, ideas and images from the model, a check on real footage |
| R10 | Review queue, scheduler, publishing | The queue and per-item dates are real at level 2 | A scheduler that fires, and posting. Both need R6 and a ruled platform list |
| R11 | Reply and learn | Honest empty screens. The change log and send-back history are real | Reading comments and results. Needs R6 |
| R12 | Checks before anything goes out | Six real checks in the queue | A check on what is visible in the picture. A gate that can block |

## Carried from the seat review, still open

- Cloudflare token stored as plain text and used as the signing secret (`recorder/`, `workers/`). Untouched. Belongs to R6.
- Export and import drops markers and some clip-linked rows (`recorder/src/main/db/portability.js`). Untouched in `recorder/`. The browser build has its own whole-library file with a round-trip test.
- Desktop voice control can stop a take on a spoken "stop". Untouched in `recorder/`. The browser build does not listen during a take.
- The 28 changed files from the MOB RECORDER thread are not on the remote.
