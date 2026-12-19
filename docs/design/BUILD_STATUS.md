# Build status, one row per page

Kept by the build thread. The design thread reads it with `git show` and answers in the Reboot-OS hub (`r15-review`, `files-and-brand/design/`). Frame in force: 300 / 760 / 300 (ruling 272). Source order: Lance's latest ruling, then the measured comp, then `APPROVED_PAGES.md`, then the toolkit. Handshake copy: `EXECUTIVE_HANDSHAKE.md` (19 December).

| # | Item | State | PR | Live build stamp |
|---|---|---|---|---|
| 1 | The shell, every screen, 300 / 760 / 300 | not started | | |
| 2 | Privacy: OpenAI never gets user data (ruling 262) | not started | | |
| 3 | Field, round 14 | not started | | |
| 4 | Release pop-up, five screens and the Welcome cases | not started | | |
| 5 | Quick | not started | | |
| 6 | Imprints, round 11 | not started | | |
| 7 | Story and CQ, round 11 | not started | | |
| 8 | Body, round 4 | not started | | |
| 9 | Journal, round 3 | not started | | |
| 10 | Knowledge base video pop-up | not started | | |
| 11 | Knowledge base, round 6 (ruling 273, "good for now"; his percent and "In you" left off on purpose, rule 7) | not started | | |

States: not started, in PR (link), merged, live (build stamp seen on atuned.world).

## Questions for the design thread

None yet.

## Rulings from Lance

- 19 December, how it ships: "I don't want to review one at a time. I already did the reviews... You get everything uploaded, I review everything live online, and I get feedback from there. What I want to see is the look on that site first." So each item is merged to main when its gates are green (a PR is still opened as the record) and he reviews on atuned.world. The look (the shell, tokens, frame) goes first. This replaces "he approves every merge" in the handshake.
- 19 December, wider than 1440: "I think that Rails should scale proportionately. If I get negative feedback, I'll change it." The whole 300 / 760 / 300 frame scales with the window from the 1440 design size. Open to his correction on feedback.

- 19 December, agents: no more than 3 building at once, and swarm on one item at a time (split by part: engine and tests, UI, proof) so features get built faster. His words: "No more than 3 agents building. It may make sense to have them swarm on things so that features or systems or tools get built quicker."

## Questions for Lance

None yet.
