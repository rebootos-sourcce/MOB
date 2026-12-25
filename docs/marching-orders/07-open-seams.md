# Open seams · where the module documents do not yet meet

Written 25 December 2026. The eighteen module documents were written in six groups against one architecture file. Each group reported where its modules need something another module does not yet say. None of these is a design disagreement. They are joins to close, and the first build session closes them before writing code.

The architecture file has already taken the changes that belonged to it: the `model` flag on tools, `seq` and `via` on events, typed owner commands, engine tool names, the finding shape, channel-level assets, and the two open rows on what leaves the machine.

## Joins to close

| Seam | Needs | Asked for by |
| --- | --- | --- |
| The tool list in M01 | Add every tool the other documents name: the edit, clips and library tools (M05, M08); `package.check`, `package.pickLead`, `package.testPack`, `package.addSample` (M09); `schedule.calendar`, `review.override`, `publish.releaseHold` (M12); the publish, reply and ground tools (M13, M14, M16); the `learn.*` tools (M15) | M05, M08, M09, M12 to M16 |
| The render plan in M18 | `plan.look` carries the full grade from M06. `plan.sound` takes the wider shape in M07. Add `captions.asset`. Do not sort `keep`: a short may put its hook first, out of source order | M05, M06, M07, M11 |
| `plan_items` in M02 | Holds a day only. Needs time, time zone, state and the strategy session it came from | M12 |
| New tables in M02 | `posts`, `results`, `sessions`, `voice_samples` | M09, M12, M13, M15 |
| Release for the Reply lane | Release today means "post what the plan holds". Replies are not on a plan. Either Reply is never released, or it gets its own rule | M14 |
| Where render and transcript tools live | No lane owns them. The documents use `render.*`, `transcript.*` and `edit.*`. The architecture now allows engine tool names. M01's list must match | M03, M04, M18 |
| Lighting coach numbers in M03 | Written before R3 arrived. The face-aware checks are marked as waiting. Fill them from R3 and R3b, and confirm the ranges first | M03 |

## One research conflict that changes a design

M13 was written on the first distribution pass, which says an unaudited YouTube project can only post private. The second pass, `research/R6b`, read Google's own pages and reports that lock is gone. If that holds, the private-until-audited steps in M13 come out, and YouTube is simpler than the document says. Confirm at Google's page first.

## Three decisions that surfaced and are his

Not asked here. They are listed in the module documents and in `WAITING-ON-YOU.md` when their turn comes.

1. **When a finished file leaves the machine.** At its posting time, which means the page must be open then. Or at his approval, held on the server until its time, which lets it post with everything closed. M12, M13.
2. **Whether the sound of a take may ever leave the machine.** Only matters if a paid service is used for transcription. On-machine is the default, so this can stay unasked. M04.
3. **Whether a frame of his face may be sent to an image model.** The default design keeps his face on the machine and has the model draw only the background. M10.

## Found in the build while writing these

- Spoken "approve" and spoken "send it back" act at once. M17 adds a say-back.
- Bringing a library back deletes the current one before the new one is checked. M02 changes the order.
- A sentence to Virgil that starts with "make" or "keep" is stored as a rule. M01 replaces the pattern matching.
- The platform text limits inside the carried-over routine (100, 5,000, 2,200 and 2,800 characters) appear in no research note. Confirm them before relying on them.
- The Reply screen named LinkedIn as allowing replies without qualification. Corrected in `studio/src/app.js` to say LinkedIn vets access.
