# MOB Recorder handshake addendum

From the first build thread, 24 December 2026, Pacific time. The handshake stamps the same evening as 25 December.

Read this after the handshake. It carries what this thread verified, what Lance ruled here, and where those rulings and the handshake disagree. Nothing made in this thread is committed or pushed. The files listed in section 5 exist only as attachments.

## 1. Verified state of the recorder

Run in this thread on a clean clone. Every number below is read off a run.

| Item | Result |
|---|---|
| Branch | `claude/quirky-pasteur-cpog96` |
| Head commit | `34c9f01`, dated 19 November 2026. Rechecked on the remote at the end of this thread, unchanged |
| Tests | 69 run, 69 pass, 0 fail, after `npm ci` in `recorder/`. Before installing, `test/edl.test.js` could not load |
| Syntax check | 42 files, all OK |
| Lint | Clean |
| Launch | `xvfb-run -a npm run smoke`: every window loaded, recorded 4.0 seconds, saved an MP4, exit code 0 |
| Voice | Off in that run. Vosk, an optional dependency, did not install on Linux |
| 28 unpushed files | Still not on the remote |

Two corrections to the handshake's checkpoint (section 6):

- It says about 7,500 lines. `recorder/src` holds 9,765 lines of JavaScript.
- It says a Claude title path exists as dead code. No AI model call was found anywhere in `recorder/src`. The dead call is only described in `docs/adr/009`.

Confirmed as written: eleven tables in `schema.sql` (one is the version bookkeeping table), six routines in `recorder/src/main/intelligence/`.

## 2. Emmy and the team

- Emmy was not installed. Her pack was copied into the working copy with the handshake's `git checkout origin/main -- .claude/agents .claude/emmy` and left uncommitted. Committing needs Lance's go-ahead, then a session restart.
- All eight director skills are on the account and callable.
- All nineteen seat files are on `main`. They are files, not live agents, until the commit and restart.
- No seat was briefed. The plan and the spec in this thread were written to Emmy's method by the build session, not by Emmy.
- Not read in this thread: the Reboot-OS repository and the shared history in handshake section 4.

## 3. What Lance ruled in this thread

All by voice, passed into the thread word for word. Full entries are in `DECISIONS.md`.

| Decision | His words | Read as |
|---|---|---|
| 1. Cloud or local | "Oh, then fuck it. Put them in the fucking cloud." | A cloud AI model may read his transcripts. Provider and spending limit not chosen. No paid call without his go-ahead |
| 2. Is Emmy the co-dev | On the third option put to him: "Boom. That's it. That's really good." Then: "They get their own R2D2. That's what we call it." | The co-dev is a seat. Emmy sits in it for him. Another creator would get their own assistant in that seat. "R2D2" is a working word only |
| 3. Who it is for | "I think it'll eventually be for other creators potentially, but for now it will be just for me." | Build for him alone. Keep the seat separate from who fills it. Name not ruled |
| 5. Approval of posts | "We have a strategy session, and in that strategy session, we figure out what goes where." Then: "I think we tune the system to where we feel confident, and then we allow it to move on its own." | A strategy session sets the plan. Supervised first, on its own later |
| 5, the flip | "I tell Emmy you've got it." | No counter. It moves to posting on its own only on his word |

## 4. Where this thread and the handshake disagree

The handshake was updated from another thread while this one ran, from revision 15 to revision 42. Lance has not reconciled these. Put them to him one at a time before building on either side.

1. **Emmy or Virgil.** The handshake makes Virgil the guide's working name and lists decision 2 as not asked. Here he ruled that the co-dev is a seat and Emmy sits in it. Possible reading: the seat is called Virgil and Emmy fills it for him. He has not said so.
2. **Approval of posts.** The handshake lists decision 5 as settled: one approval covers the whole week. Here he said the system is tuned until he is confident, then moves on its own on his word. Possible reading: one weekly approval is the supervised stage. He has not said so.
3. **Decision 3.** The handshake lists it as not asked. It was answered here.
4. **The target moved.** The handshake now says the product runs in the browser as HTML and the desktop app is no longer the target. `CODEV-SPEC.md` and `C1-setup-inventory.md` were read against the desktop app at `34c9f01`. Use them as a record of what the desktop app can do. Their checklists and run path need redoing for the browser build.
5. **Scope grew.** The handshake now holds lanes, the library layer, the core loop, the customer layer and Build 1. The spec in this thread covers none of them.

First question for the new thread, by the handshake's own order: number 1 above.

## 5. Files from this thread

| File | What it is | Level of done |
|---|---|---|
| `MOB Recorder executive handshake.md` | The handshake, exported at revision 42. The live copy is at https://claude.ai/artifact/8rKXjiHBVXTi35vryGC4ZG and wins if they differ | As written by its authors |
| `MOB Recorder handshake addendum.md` | This file | Checked against this thread's runs |
| `DECISIONS.md` | Four rulings in his exact words | Recorded, uncommitted |
| `CODEV-SPEC.md` | Co-dev spec, first draft, desktop app | Draft. Not reviewed by the seats, not approved |
| `C1-setup-inventory.md` | What each built vertical needs set up | Outline. Clicks not counted |

## 6. To start the new thread

Open it on `rebootos-sourcce/MOB` at branch `claude/quirky-pasteur-cpog96`, add `rebootos-sourcce/Reboot-OS` for reading, attach the five files above, and send this:

> Read the MOB Recorder executive handshake at https://claude.ai/artifact/8rKXjiHBVXTi35vryGC4ZG with your docs tools, then the attached addendum, DECISIONS.md, CODEV-SPEC.md and C1-setup-inventory.md. The addendum's section 4 lists where the handshake and my rulings disagree. Activate Emmy and the director team as the handshake describes. Verify the recorder's current state yourself. Then send me the five-part first report from section 1, with the first disagreement as your one question.

The boundaries in handshake section 8 stand. Nothing in this addendum lifts one.
