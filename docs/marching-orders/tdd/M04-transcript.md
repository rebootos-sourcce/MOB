# M04 · Transcript

Level of done: 2. Written 24 December 2026. Checked against `transcribeOnDevice`, `wordsFromText` and `wordsFromCaptionFile` in `studio/src/media.js`, the `words` command in `studio/src/app.js`, and research note R2.

## 1. Purpose

Transcript turns the sound of a take into words, each with a start, an end, a speaker and a measure of how sure the machine is. Every cut, caption, clip, title and search reads those words, so this module owns the one shape they all read. It answers Prototype exit test 3: real word timings on his machine, no pasting.

## 2. State today

| Thing | State | Where |
| --- | --- | --- |
| On-machine transcription | Written, never run. Fetches `@xenova/transformers@2.17.2` and `Xenova/whisper-base.en` from a public address. Word times in 30 second chunks | `transcribeOnDevice(blob, onStep)` |
| How it runs | On the main thread, whole file in memory. Not a job, so a reload loses it | Same |
| Typed text | Built. Words spread evenly, labelled as estimated | `wordsFromText` |
| A caption file | Built. Real time per line | `wordsFromCaptionFile` |
| The words shape | `{ word, start, end }` in seconds, on the piece as `p.words` | `newPiece` in `core/graph.js` |
| Who reads it | `buildEdit`, `suggestClips`, `buildPackage`, through `core/intel.js` | `media.js` |
| Speakers, confidence, alignment, corrections, a paid path | Not built | |
| On failure | The screen says it did not run and offers pasting | `words` in `app.js` |

Two faults in what is written: 30 second chunks are where the open word-time bug sits (R2), and a new transcript replaces `p.words` outright, which would wipe his corrections.

## 3. Components

| Component | What it does | Runs | State |
| --- | --- | --- | --- |
| `AudioPrep` | Voice track to 16 kHz mono, in 29 second pieces | Worker | Not built |
| `LocalEngine` | Loads the model once, transcribes piece by piece | Worker | Written on the page, not run |
| `EdgeRefine` | Moves each word edge to the nearest quiet point | Worker | Not built |
| `Suspects` | Flags words that measure wrong | Page | Not built |
| `Corrections` | His changes, as a list laid over the machine's words | Page | Not built |
| `PaidEngine` | Sends the sound to a paid service | Server | Not built |
| `Speakers` | Labels who spoke when | Server | Not built |
| `Aligner` | Fits known text to the sound | Server | Not built |

## 4. Contracts

**Asset written:** one `transcript` per recording. `from: [recordingId]`. `sig` covers the recording, engine and model. `meta: { engine, model, lang, wordCount, estimated: boolean, textSig, timeSig }`.

**The words contract.** Every other module reads this and nothing else.

```
word = {
  id,                 // stable for the life of the transcript. Never reused
  word, start, end,   // text, and seconds from the start of the take. Unchanged from Build 2
  speaker,            // 'S1', 'S2', or null when not measured
  conf,               // 0 to 1 from the engine, or null when the engine gives none
  suspect,            // null, or a reason: 'in_silence' | 'too_short' | 'too_long' | 'chunk_edge'
  est,                // true when the time was spread evenly, not measured
  src,                // 'local' | 'paid' | 'aligned' | 'typed' | 'caption'
  fixed               // true when he changed it
}
transcript.words(pieceId) -> [word]    // the machine's words with his corrections laid on top
```

Rules: `word`, `start` and `end` keep their Build 2 meaning, so `core/intel.js` runs unchanged. No reader treats `conf: null` as sure. A screen that shows times says so when `est` is true.

**Corrections.** `correction = { id, at, by: 'owner', op: 'replace'|'join'|'split'|'speaker'|'retime'|'strike', wordIds, before, after }`. The machine's words are never edited in place. Corrections are replayed over them. When a take is transcribed again, each correction is carried across by its time span and `before` text. One that cannot be matched is kept and shown as unplaced. None is dropped.

| Tool | Input | Output | Effect |
| --- | --- | --- | --- |
| `edit.readTranscript` | `{ piece }` | `[word]` | read |
| `edit.transcribe` | `{ piece, engine: 'local', model }` | job, then `{ asset }` | make |
| `edit.transcribePaid` | `{ piece, service }` | job, then `{ asset }` | spend |
| `edit.alignText` | `{ piece, text }` | job, then `{ asset }` | spend |
| `edit.suggestCorrection` | `{ piece, wordIds, after, why }` | a suggestion he sees | make |
| `edit.correctWord` | `{ piece, op, wordIds, after }` | `{ correction }` | owner |
| `edit.undoCorrection` | `{ correction }` | `{ ok }` | owner |

Transcript has no lane of its own, so its tools sit under Edit. Job progress is seconds done over seconds total. Each finished piece is saved, so a stopped job resumes at the next one. Events: `transcript.made`, `transcript.corrected`, `transcript.failed`.

## 5. How it connects

Fed by M03 and, for anything paid, M16. Feeds M05, M08, M09, M11, M01 and library search in M02.

A text correction changes `textSig` only: captions, titles and quotes go out of date, the cut list does not. A retime or a fresh transcription changes `timeSig`, and the cut list and everything after it goes out of date. Each reader puts the signature it used into its own `sig`.

## 6. Techniques

**Build now**

1. Whisper base or small through transformers.js on WebGPU, the browser's graphics and compute interface (R2). About 210 and 590 MB, and 5 to 8 and 2 to 4 times faster than playback, per a secondary source (R2). Model licence UNVERIFIED (R2). The code's "about 150MB" comment must be checked against the real download. Start with base. With no WebGPU, the screen says it will be slower.
2. 29 second chunks, not 30, the reported workaround for the open bug (R2). Words within half a second of a chunk edge get `suspect: 'chunk_edge'`.
3. Refine every word edge against the sound (R2, trap 1). Search 80 ms either side for the quietest 10 ms. A starting value.
4. Suspects in place of confidence. R2 lists no per-word confidence for Whisper in the browser, so `conf` is null and the screen says "this model does not report how sure it is". Flag a word that sits in silence, lasts under 40 ms or over 1.5 seconds.
5. Corrections as a list with carry-over. The build session's design, no research note.
6. A worker, a job, and the model files hosted with the page.

**Build next**

7. Parakeet TDT 0.6b v3 through parakeet.js: per-word times and a confidence per word (R2). A 1.24 GB download, desktop only, opt-in. Its 8-bit version gives wrong output on WebGPU (R2).
8. Whisper large-v3-turbo as an opt-in. Size UNVERIFIED (R2).
9. One paid service behind the server. List prices run from $0.12 to $0.36 an hour, from one vendor's comparison. Per-word times from each are UNVERIFIED (R2). Until the server exists and he names a service, the button reads "Not connected".
10. Forced alignment, which fits known text to the sound to get each word's start and end: a wav2vec2 model and the Viterbi algorithm, as in easytranscriber, licence UNVERIFIED, server only (R2). The only way to time a pasted script.
11. Speakers with pyannote community-1 on the server (R2).

**Frontier**

12. Speakers in the browser. A converted model of 6 MB plus 27 MB exists, not stated to run in a browser (R2).
13. Learning his vocabulary from his corrections. No research note. Not designed.

Rejected: a 1 GB model as the default, and trusting word times as they arrive (R2).

## 7. What the persona and the lookbook control here

Nothing. The words are a measurement. `captions.emphasis: 'spoken_stress'` needs a loudness reading per word, which M07 owns.

## 8. Build steps by stage

**Prototype**

1. Worker, job, 29 second pieces. Done when a 10 minute take transcribes with the page responsive and resumes after a reload.
2. Write the words contract and switch `p.words` readers to `transcript.words()`. Done when the 30 existing tests pass unchanged.
3. Edge refine and suspects. Done when no word edge sits inside speech on a test clip with known times.
4. Corrections with carry-over. Done when a transcript made again keeps five of five hand fixes.
5. Host the model with the page. Done when transcription runs with the network off after first load.

**Demo**

6. Virgil reads the transcript and uses `edit.suggestCorrection` on suspects.
7. Parakeet as an opt-in, with real confidence.
8. The paid path, after his go.

**MVP**

9. Speakers and alignment on the server.
10. Word error rate measured on a take he corrected by hand.

## 9. Acceptance tests

1. Unit: correction replay and carry-over, signature split, suspect limits.
2. Fixture: a short clip with hand-marked word times. Median edge error under 50 ms, none over 250 ms.
3. Smoke: `smoke.cjs` runs the local engine on a spoken sample.
4. Model download refused: the job fails with a plain reason and pasting still works.
5. Only he can do: correct one real take by hand. That take becomes the measure.

## 10. KPIs this module owns

Transcript accuracy: word error rate under 5 percent on his voice. It shares caption timing with M11.

## 11. Risks, and decisions that are his

| Risk | What to do |
| --- | --- |
| The chunk edge bug outlives the workaround | Fixture test 2 on every library update |
| Base is not accurate enough on his voice | Measure, then small, then the opt-in models |
| The paid path, alignment and speakers send the sound of his take off the machine. His ruling covers transcript text only | Build none until he rules |

Decisions that are his:

- **Whether the sound of a take may leave the machine.** Example: a 20 minute take sent to a paid service costs a few cents and comes back with speakers named, and his voice has left his disk.
- **Which paid service, and its limit.** Example: one at about 20 cents an hour, under a monthly cap he sets.
- **What Virgil may fix alone.** Example: "soul craft" becomes "SoulCraft" every time without asking, or every fix waits for his yes.
