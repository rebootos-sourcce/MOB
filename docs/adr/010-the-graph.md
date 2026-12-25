# ADR-010: The graph. Pieces, lanes, and sending a piece back

**Status:** Draft, built and tested. Level 2. Not reviewed by the seats. Not approved by Lance.
**Implements:** `DECISIONS.md` entries of 24 December 2026 on the review queue, kick-back, who kicks back, and release.
**Code:** `studio/src/core/graph.js`. **Tests:** `studio/test/graph.test.js`, 19 tests.

## Context

The desktop recorder's schema hangs everything off a recording. Clips, packages and distributions each require one. His lanes are optional per piece, a piece may have no video at all, and a piece must be able to go backward: "assets can flow back and forth without breaking the system."

## Decision

1. **The piece is the root, not the recording.** A campaign holds an intention and an ordered arc of pieces. A piece holds its route (which lanes are on), its assets, its dates and its history. A recording is one asset of a piece.
2. **Every lane on a piece has one of four states.** Off, not done, done, or out of date. Each done lane carries a revision number.
3. **A piece stands at the first lane that is on and not done.** Nothing else stores "where it is", so it cannot drift.
4. **Sending a piece back reopens one lane and marks every done lane after it as out of date.** Nothing is deleted. The work made from the old version stays visible, labelled, until the lane is run again. Approval is pulled. The note he gives becomes a rule for the lane it went back to.
5. **Only the owner sends a piece back.** The guide can record a suggestion with a reason. The suggestion never moves the piece.
6. **Redoing a done lane does the same marking,** so a new take or a new transcript cannot leave stale captions looking current.
7. **Review is a queue.** A piece enters when every lane before Review that is on is done. The queue is ordered by each piece's first date. Each item a piece sends out has its own date. Approval is one piece at a time and needs every item dated.
8. **Release is separate from approval.** The owner can release the guide for everything or for one lane, in any words. The words and the time are kept. He can take it back. When released for Publish, the guide may approve only a piece marked as on the strategy session's plan.
9. **Every change he makes to something the guide made is logged** with the lane, the field, before and after, and whether the guide was supervised at the time. This is the record the lane agents learn from.

## Consequences

- A written post or an image post is a normal piece with three lanes off. It needs no recording.
- "One approval covers the week" from Build 1 is gone. So is the weekly day grid.
- The state is one JSON document today. It maps cleanly to tables (campaigns, pieces, lane_state, assets, plan_items, history, rules, changes, release) when ADR 011 settles storage.

## Not decided here

- Whether release is given once or lane by lane. Both work. He has not ruled.
- Whether the strategy session is weekly.
- The audience side (the working name DANTE). Nothing is modelled for it.
