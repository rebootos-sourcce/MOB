# Co-dev spec · MOB Recorder (block P0-C)

**Status:** draft. Not reviewed by the seats. Not approved by Lance.
**Read against:** recorder branch `claude/quirky-pasteur-cpog96`, commit `34c9f01`.
**Rulings it rests on:** the four entries in `DECISIONS.md`, 24 December 2026.

Levels of done used here: 1 outline, 2 draft checked against the code, 3 reviewed by the seats, 4 approved by Lance. Each section names its level.

## 1. What the co-dev is (level 2)

The co-dev is a seat: a role in the product with its own duties and permissions, separate from who fills it. For Lance, Emmy fills it. The product is built for him alone for now. Nothing of his is hard-wired where a second person could not replace it later.

The co-dev thinks with a cloud AI model. Transcription stays on his machine, as built. Only the transcript text and the data the routines already produce go out, and only for the thinking steps: picking segments, writing titles and descriptions, planning the week.

No AI model call exists in `recorder/src` today. This seat is new code.

## 2. The four phases (level 1)

1. **Strategy session.** He and the co-dev decide what goes where. Output: a plan for the pieces and the days. New. Nothing in the app does this today.
2. **Guided setup.** The co-dev walks each vertical's checklist, one step at a time, until every line is true.
3. **The go point.** The co-dev says plainly that setup is done and shows what it will run. He says go.
4. **The run.** The co-dev carries the recording through the verticals alone and stops where section 5 says it must.

Guide-only mode: phases 1 to 3 as written. In phase 4 the co-dev names each next step and waits for him to do it. It runs nothing itself.

## 3. Setup checklists (level 2 for what exists, level 1 for the rest)

Each line is something the co-dev can check without asking him, then fix with him if it is false.

| Vertical | Checklist line | How the app can check it today |
|---|---|---|
| Capture | Screen and camera permission granted | `permissions:get` |
| Capture | A source is chosen: screen, window or region | `sources:list`, `settings.source`, `settings.recording.region` |
| Capture | Camera and microphone chosen | `settings.camera`, `settings.mic` |
| Capture | Save folder exists | `settings.recording.saveDir` |
| Transcribe | Whisper base.en model is on disk | `checkModelCached()` in `transcription.js` |
| Edit | A transcript exists for the recording | `transcripts` table |
| Social prep | A transcript exists | same |
| Distribution | Cloudflare worker address and token are set | `cf:getConfig` |
| Voice | Vosk library and its model are present | `voice:init` result |
| Co-dev | Cloud model key is set and a test call answers | not built |
| Scheduler | A plan from the strategy session exists | not built |

## 4. The run path without clicks (level 2)

What already has a start command the co-dev can call:

| Step | Command that exists |
|---|---|
| Start and stop a recording | `recording:start`, `recording:stop` |
| Transcribe | `transcription:start` |
| Apply cuts, remove filler and silence | `edit:applyCuts` plus the filler and silence routines |
| Make a clip | `edit:createClip` |
| Render the output | `edit:renderOutput` |
| Build the title, description, hashtags and chapters | `production:assemble` |
| Export caption and package files | `captions:export`, `production:exportFiles` |
| Upload with a share link | `sync:prepare`, `sync:distribution` |

What is missing for a single go:

- Nothing chains these commands. Each waits on a click or a spoken command in its own tab.
- Voice commands are tied to the tab that is open. The co-dev needs to call the commands directly, not through tabs.
- No suggested segments, no vertical shorts, no scheduler, no posting to social platforms.

## 5. What the co-dev may do without asking (level 1, needs his approval line by line)

**May do alone after go:** transcribe, cut filler and silence, form captions, suggest clips and shorts, render, write titles and descriptions, build the package, place pieces on the plan.

**Always stops and asks:**

- Deleting a recording or any file of his.
- Spending money: any paid call beyond the limit he sets.
- Sending anything to an outside account, while supervised.
- Changing an account setting, a key or a token.

**Posting, supervised to on its own:**

- The co-dev starts supervised. Every post comes to him before it goes out.
- It moves to posting on its own only when he tells Emmy she has it. No counter, no automatic promotion.
- He can take it back the same way, at any time.
- On its own, it posts only what the strategy session's plan holds. Anything off the plan comes to him.

## 6. Open items

- Which cloud provider, and the spending limit.
- Whether a local fallback model is kept for when he is offline.
- Whether the strategy session is weekly.
- The product's name. "MOB Recorder" is the working name.
- Section 5 is a proposal. None of its lines is his ruling yet except the posting block.

## 7. What comes next

- Count the clicks per vertical in the running app, so section 3 reaches level 2 throughout.
- Two gap reviews of this draft against the code and the rulings.
- Seat review: Tomas on the intelligence layer, Dani on flow, Sam on proof. The seats are files, not live agents, until Emmy's pack is committed and the session restarts.
- Then to Lance for approval.
