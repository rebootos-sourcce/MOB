# Measured browser run

Block R3 of the reconciled handshake. Every number is read off a run on 24 December 2026, Pacific. Level of done: 2.

## How it was run

`studio/scripts/smoke.cjs` loads the real page in Chromium, through the Electron 33 that the desktop recorder already installs, with Chromium's built-in fake camera and microphone. It runs with no screen attached, on two CPU cores with no graphics card. It walks one piece from intention to an approved review, sends it back once, reloads the page, and prints what it measured.

This is the browser's engine, not a person's Chrome with a real camera. A real camera makes a busier picture and a bigger file.

## A 10 minute take

| Measure | Result |
| --- | --- |
| Recording length | 600,013 ms |
| File size | 54,767,756 bytes, about 54.8 MB |
| Format the browser chose | WebM, VP9 video, Opus sound |
| Time from Stop to a saved file | 222 ms |
| Saved to browser storage | Yes, the same 54,767,756 bytes read back |
| Survived a page reload | Yes. The recording, the approval and the piece's 16 history entries |
| Frames pulled for thumbnails | 4 of 4 |
| Errors in the page's console | 0 |

## The same run, the rest of the flow

| Step | Result |
| --- | --- |
| Transcript given as typed text | 50 words |
| Edit | 2 filler words marked, 50 caption lines |
| Clips | 2 segments and 3 shorts suggested |
| Package | Title B chosen from his own words: "A coarser grind fixes the bitter cup". 15 tags |
| Schedule | 6 items, one date each |
| Review queue | 1 piece waiting |
| Sent back to Edit with a note | Clips, Package, Images and Schedule marked out of date. Queue dropped to 0. The note became a rule for Edit |
| Run again | Nothing out of date. Queue back to 1. Clips at revision 2 |
| "you have got it on publish" | Virgil said back what it heard and changed nothing until "yes". "take it back" returned it to supervised |
| Approve | Approved by the owner. 6 items set to go out |

The transcript in this run is typed text spread evenly over 10 minutes, so the caption count is one line per word. That is an artifact of the test input, not of the routine.

## Not measured

- **MP4 export.** The browser recorded WebM here. Chrome on a Mac and Safari can record MP4 directly, and the page asks for MP4 first. Not confirmed on a real machine.
- **Transcription on the machine.** Needs the page hosted and a model download of about 150MB. This workspace cannot reach the model.
- **Screen capture.** The share picker needs a person.
- **The microphone, push to talk and spoken lines.** Need a real device.
- **A take longer than 10 minutes,** and how much memory a long take holds before Stop.
