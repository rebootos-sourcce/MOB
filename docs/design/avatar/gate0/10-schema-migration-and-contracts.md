> Review from reading code and headless runs. No browser or server tests. Nothing here was built when it was written. Owner go-ahead, 24 December: build the logic now, content later.

# 10. Record change, migration and contracts

A proposal. **No code yet writes a quest into a person's saved record.**

## The change

Two small parts at the **top** of the record. Inside the avatar they would be dropped by an older app. Inside the practice store or a challenge they would lock the record out **of today's app**.

**Builder's choice.** The keep rule goes out first, and if it also covers the practice store, runs can sit there instead. Where the code and this page differ, the code and `WIRING.md` win.

```
quests:  { v:1, runs:[ {
   id         made once, random, never reused
   q, qv      quest id and version
   kind       main or side
   by         hand or cq
   arch       archetype codes, such as AR03
   pat        pattern ids: a saboteur, a complex or something deeper
   goal, plan ids in the practice store
   steps      [ {id, at, act, value} ]
} ] }
archrel: { v:1, steps:[ {id, at, ar, act, value} ] }
```

- `act` covers what the practice store cannot hold: level set, corrected, lived yes, lived not yet. Whether offered, accepted, paused and finished also live here is a technical decision for Gate 1, see `04`.
- `kind` and the wider `pat` were added after his answers of 24 December. The reviews did not have them.
- The primary two are worked out from the quiz answers and `archrel`. They are not a new stored score.
- **Never held:** a score, a day count, story text, a name, an account id.
- **Cap:** 64 KB for each part. Estimated under 1 KB for a run.
- **The record's own version stays at 2.** Every save stamps the whole record, so a version 3 would lock out everyone who saved once if we went back. Pass two ran it: today's app refuses a version 3 record. The new parts carry their own `v`.
- **Placeholder content** is marked as placeholder in the quest table itself. One switch shows or hides it. On now so he can check the wiring on the live site, and off or replaced before 4 January. Each sample reads plainly as a sample.

**What the check does**

- Refuses a pasted import that has a score, an account field, an unknown archetype code or two runs with one id.
- On the person's own record, a broken run is set aside by name and the rest opens.
- An unknown quest is kept and shown as past.

## Old records

Nothing to migrate. No `quests` part means no quests. Ratings, challenge days, receipts and the score do not move. The daily rule still kept outside the record (`atuned-avatar-side`) moves in once.

## Release order: read before write

| Release | What it does | Safe to go back to | Before the next |
|---|---|---|---|
| R0, the keep rule | Keeps what it does not know, up to the cap, and writes nothing new. Published alone and first | Any build | Live before testers arrive. The two tabs join follows it |
| R1, reader | Knows, checks, joins, exports and imports the new parts. Writes none | R0 | Two weeks |
| R2, writer | Writes runs and archetype answers, behind a switch, our own accounts first | R1 | One whole quest by real people |
| R3, receipts | Writes the new achievement kinds | R2 | Then Summary |

Going back is always one step. `tools/rollback-reader.js` gets a fixture with both parts and an unknown receipt, run on the build before the writer at every publish. An app from before R0 will still drop new parts. The app listens for another tab's save, and if a newer build wrote, it stops saving and asks for a reload.

## Two tabs

- **Join by id:** challenge days, challenges taken on, receipts, points, rituals, **and the practice store's intentions, plans, days and evidence.**
- Compare against what this tab last saw, or a day taken off comes back.
- **A story is harder.** Its weight is already in the body numbers. Keep the text always. If only the other tab changed those numbers, take its numbers. If both did, do not save, and say why.

## Two devices

The same join, called from `ladderKeep`. Done before the server switch goes on. Merging by step id avoids trusting two clocks. The server holds a record in one row of at most 200,000 characters (`MAX_RECORD_BODY`), which a person with many long stories could pass. Fix that first.

## Export

Both parts travel with the record. Release receipts sit in a second browser key today, so a mark can point at a receipt that did not travel. Carry them from R1. Threads stay out, by his rule. An import does not use the keep rule: it says what it left out.

## Event contract

No new event list. Each act keeps the id its writer already gives it.

| Act | Written by | Id |
|---|---|---|
| Release | `rcptWrite` | Run id. A repeat is refused |
| Quick release spend | `qrSettle` | Run id |
| Practice day | `practiceDo('event_move')` | Event id |
| Real life act | `practiceDo('evidence_record')` | Evidence id |
| Challenge day | `chalToggle` | Challenge and day. An on and off switch, so voice needs a "make it done" writer |
| Point | `progressSettle` | Keyed by the act |
| Quest step, archetype answer | New | Step id |

**The joined read** returns, for each act: id, kind, time, source, confirmed or not, and links to patterns, qualities, archetypes and quest. It stores nothing.

**Said and done:** CQ says saved only after the save returns true. A repeat does one thing.

## API contract

No new route. Quests CQ writes would use the talk route that exists. Consent is checked before any quest or archetype word goes out, as short facts and never story text. **Not done in Gate 0:** the exact request and reply shape for a quest CQ writes, since that comes last.
