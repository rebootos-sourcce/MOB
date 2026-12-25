# M07 · Sound

Level of done: 2. Written 24 December 2026. Checked against `analyzeSound`, `renderVideo` and `VOICE` in `studio/src/media.js`, `LANE.edit` in `studio/src/app.js`, `tdd/M03`, `tdd/M18`, and research notes R2 and R4. R4 read search titles only. Its numbers are UNVERIFIED and carried that way.

## 1. Purpose

Sound makes his voice clean, even and as loud as each platform expects, with no click at any cut, music that gets out of the way when he speaks, and width where width survives. It replaces "levelled" with numbers read off the finished file. It owns the loudness and true peak KPIs, and answers his request for spatial sound with a plain account of where that reaches a listener.

## 2. State today

| Thing | State | Where |
| --- | --- | --- |
| Level measure | Built. A plain energy average at 8,000 samples a second, aimed at -20 dB, gain held to -12 and +20. Not loudness as platforms measure it | `analyzeSound(blob)` |
| Levelling at render | Built. Compressor, gain, then a second compressor at -1.5 dB standing in for a limiter. Peaks between samples pass | `renderVideo` |
| Noise | The browser's own suppression is on at capture and cannot be undone | `VOICE` |
| Fades at cuts, loudness meter, true peak, clean-up, room tone, music, ducking, levelling between speakers, any width | Not built | |

Rule 4 fault: no finished file is ever measured.

## 3. Components

| Component | What it does | Runs | State |
| --- | --- | --- | --- |
| `Meter` | Loudness and true peak of any sound buffer | Worker | Not built |
| `Cleaner` | Noise removal, with strength and a before and after switch | Worker | Not built |
| `DeEss`, `Rider` | Tame harsh "s" sounds. Ride gain phrase by phrase | Offline audio pass | Not built |
| `RoomTone` | Finds the room's own quiet and loops it | Page | Not built |
| `Bed`, `Widener` | Place music, write the duck curve from word timings, spread music and effects | Offline audio pass | Not built |
| `Limiter` | Look-ahead true peak limiter | Offline audio pass | Not built |
| `FoldCheck` | Sums both channels to one and measures the loss | Worker | Not built |
| `soundChain(buffers, plan)` | Runs the above in order. `SoundPass` in `tdd/M18` calls it | Page | Not built |

## 4. Contracts

**Assets written.** `soundAnalysis` (from the recording): `{ lufs, truePeakDb, noiseFloorDb, quiet: [{ from, to }], phrases: [{ from, to, lufs }] }`. `voiceClean` (from the recording) made once per take. `soundPlan`, which is `plan.sound` in `tdd/M18` plus the fields that file lacks:

```
sound = {
  gainDb, level, fadeMs: 15, targetLufs, peakLimitDb,            // as in M18
  music: { asset, underSpeechDb, duck: [{ t, db }] } | null,
  clean: { mode: 'off'|'light'|'full', strength: 0..1, voice: assetId },
  deEss: 0..1, ride: [{ t, db }],                                // at most 6 dB of movement
  roomTone: { from, to, levelDb } | null,
  space: 'mono'|'stereo'|'wide'|'binaural', voiceCentre: true
}
```

Every `render` asset gets `meta.sound: { lufs, truePeakDb, monoDropDb, target }`, measured on the finished file.

| Tool | Input | Output | Effect |
| --- | --- | --- | --- |
| `sound.analyze` | `{ recording }` | job, then `soundAnalysis` | make |
| `sound.clean` | `{ recording, mode, strength }` | job, then `voiceClean` | make |
| `sound.plan` | `{ piece, deliverable }` | `soundPlan` | make |
| `sound.measure` | `{ asset }` | `{ lufs, truePeakDb, monoDropDb, findings }` | read |
| `sound.setTarget` | `{ piece, platform or number }` | `soundPlan` | change |
| `sound.addMusic` | `{ piece, asset, mode }`: bed or stings | `soundPlan` | make |

Events: `sound.analyzed`, `sound.cleaned`, `sound.planned`, `sound.measured`. Sound is an engine. The Edit lane calls it.

## 5. How it connects

Fed by M03 (voice and screen sound tracks, markers), M04 (word timings, later speakers), M05 (kept ranges), M02 (music in the library). Feeds M18, which applies the plan and whose `Verify` reads the limits below. `tdd/M18` needs its `plan.sound` widened to the shape above. A new cut list keeps `voiceClean` and the analysis. The plan and the renders go out of date.

## 6. Techniques

**Targets.** All from R4, all UNVERIFIED, none an official figure.

| Preset | Integrated loudness | True peak |
| --- | --- | --- |
| YouTube, Shorts, TikTok, Reels, LinkedIn | -14 LUFS | -1 dBTP |
| Podcast feed | -16 LUFS | -1 dBTP |

LUFS is perceived loudness under the BS.1770 standard. True peak, dBTP, is the highest point the wave reaches between samples. Pass: within 1 unit of target, peak at or under -1.0.

**Order.** Decode at 48,000 samples a second. Clean the take once. Cut with equal-power crossfades. De-ess. Ride. Room tone under. Music with its duck curve. Widen music and effects. Sum. Measure. Gain to target. Limit. Measure again and write the numbers.

**Build now**

1. `Meter` (R4): two filters that mimic the ear, 400 ms blocks, two gates, then 4 times oversampling for true peak. Written in house, since the packages R4 names have UNVERIFIED licences. Replaces `analyzeSound`.
2. `Limiter` (R4): look-ahead, after the gain stage. The built-in compressor is not a true peak limiter.
3. `Cleaner` (R4): DeepFilterNet3 in a worker, RNNoise as the fallback. Licences UNVERIFIED. Strength defaults to 0.5 for `light`, 0.9 for `full`. Capture's own suppression must be off for this to be undoable, a choice listed in `tdd/M03`.
4. `DeEss` (R4): a band-limited compressor from 5 to 9 kHz. No model.
5. `RoomTone` (R4): the longest stretch in `soundAnalysis.quiet`, at least 1.5 seconds (starting value), looped with crossfaded ends, under the whole timeline at its natural level. With crossfades of 5 to 20 ms on every cut, edits do not click and the air does not drop out. If no stretch is long enough, a finding says so and only the fades run.
6. `Bed` (R4): the duck curve comes from M04 word timings, not a detector. Music drops 12 to 15 dB, starting 150 ms before a phrase, and recovers over 400 to 800 ms. Gaps under 1 second stay ducked.
7. `Rider` for one voice (R4): short-term loudness per phrase, gain toward target, at most 6 dB so breaths are not pumped. M03's separate tracks let his voice and the screen's sound be levelled apart.

**Build next**

8. Levelling between speakers on one track. It needs speaker labels from M04, which R2 places on the server.
9. Room echo. Noise removers leave the room in. Only generative models take it out, on a server, and they can change words (R4). Resemble Enhance or Auphonic, with a blend control and the original kept. A take's sound leaving the machine is not ruled.
10. Generated effects for stings (R4: ElevenLabs Sound Effects, paid). Music stays a licensed library.

**Spatial sound, stated plainly**

His microphone records one voice from one point, so there is no recorded space to play back. What can be made is placement in the mix.

| What | Where it works today | Where it collapses |
| --- | --- | --- |
| Wide or binaural mix, baked into an ordinary two-channel file | Every platform, heard on headphones | Phone speakers, where it partly cancels, and any one-channel playback. Instagram, TikTok and LinkedIn re-code to plain stereo (R4, UNVERIFIED) |
| True immersive master | YouTube 360 and VR video, and Eclipsa Audio on some televisions and soundbars (device list and upload path UNVERIFIED) | Everywhere else it plays as stereo |

Rule (R4): his voice stays centred, single-channel and dry. Only music and effects go wide. A voice through a head filter is coloured, and thins on a phone.

What a headphone mix takes: music and effects as separate assets, a position for each, the browser's head-filter panner (an HRTF, a filter pair that imitates how each ear hears a direction) run offline, `FoldCheck` passing with a drop under 1.5 dB (starting value), and his own ears on headphones and on a phone speaker. Buildable now for `space: 'wide'` and `'binaural'`.

**Frontier.** An immersive master in Eclipsa Audio or ambisonics, a full-sphere format. The browser cannot write either. It needs a server step whose tooling is UNVERIFIED (R4). For a talking head it adds little. Also frontier: generated music beds, dubbing, a word fix in his own voice. Rejected: widening the voice.

## 7. What the persona and the lookbook control here

`sound.target`, `clean`, `room_tone`, `music`, `music_level_under_speech_db`, `space`. From the lookbook: references of kind `sound`.

## 8. Build steps by stage

**Prototype**

1. Confirm against the primary source before building: each platform's loudness and peak figure, and the BS.1770 filter values.
2. `Meter`. Done when it reads a published test tone within 0.1 unit.
3. Crossfades and `RoomTone`. Done when 20 cuts in a row have no click.
4. Gain to target and `Limiter`. Done when the finished file measures within 1 unit and at or under -1.0.
5. The screen shows the finished file's measured numbers.

**Demo**

6. Confirm against the primary source before building: DeepFilterNet3 and RNNoise licences.
7. `Cleaner`, `DeEss`, `Rider`. Done when he can switch before and after on a phrase.
8. `Bed` and ducking. Done when music is down before his first word of every phrase.
9. `Widener` and `FoldCheck`.

**MVP**

10. Speaker levelling. Server clean-up and a podcast master if he rules them.

## 9. Acceptance tests

Unit: meter against test signals, limiter ceiling, duck curve, loop seam. Smoke: render, then `sound.measure` prints loudness, peak and fold drop. Only he can do: one short on headphones, then on his phone speaker, and say whether his voice changed.

## 10. KPIs this module owns

Loudness within 1 unit of target. True peak at or under -1.0 dBTP. Both read from the rendered file.

## 11. Risks, and decisions that are his

| Risk | What to do |
| --- | --- |
| Targets are community measurements (R4) | One table, easy to change. Show the target beside the reading |
| Clean-up changes his voice | Keep the raw voice. Strength control. Before and after |
| Generated music treated as cleared (R4) | Library by default. Record each track's source |

Decisions that are his:

- **How wide.** Example: music spread around a centred voice on every short, or everything plain stereo.
- **Where music comes from.** Example: a paid library, or the free YouTube Audio Library.
- **A take's sound leaving the machine.** Example: an echoing room fixed by a paid service, with his voice sent out.
- **A podcast or immersive master.** Example: every main video also written as sound only at -16.
