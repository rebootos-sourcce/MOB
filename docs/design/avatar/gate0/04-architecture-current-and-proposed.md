> Review from reading code and headless runs. No browser or server tests. Nothing here was built when it was written. Owner go-ahead, 24 December: build the logic now, content later.

# 04. Architecture, now and proposed

## Now

```
Quiz --link--> record check --> THE RECORD (one per person, in the browser)
Story, talk ----------------->   axes, laws, story entries
Release --------------------->   meter   + receipts in a second browser key
Ritual page ----------------->   rituals, challenge days
Compass, Achievements ------->   achieve: challenges taken on, marks
Hidden archetype page ------->   avatar ratings 1 to 5
(no page uses it) ----------->   practice: intentions, plans, days, evidence
Every save ------------------>   progress: points
                |
                v
   many separate readers --> Avatar, Summary, CQ, Achievements
```

## Proposed

```
[NEW] quest table, later the starter kits   [REUSED] codes AR01 to AR12
              |                                      |
              v                                      v
THE RECORD   [REUSED] everything above, unchanged
             [REUSED] practice: the quest's intention, plan versions and days
             [NEW] quests : only what practice cannot hold: chosen level,
                            archetypes, saboteur, corrections, lived yes or not yet
             [NEW] archrel: the person's yes, no or changed for each archetype
              |
              v
[NEW] one joined read. Stores nothing. Names each act by the id it has
              |
     +--------+-----------+--------------------+
     v                    v                    v
[REUSED] achieve     [REUSED] avatar      [REUSED] CQ cards
 [NEW] two kinds      page and figure      [NEW] quest card
```

## What holds an archetype back: already partly worked out

```
fetter --> saboteur --> complex --> hyper complex --> super complex   (compute.js, bottom up)
super complex --> mask --> archetype --> domain --> character          (trace.js, by body seat,
                                                                        first and second archetype)
archetype --> one saboteur                                             (ARCH18, a fixed table)
```

A quest's pattern line and a kit's shadow lines read from this. No second map is built beside it. See `06`.

## Dependencies

```
Two tabs join, practice store included ---> Keep rule build (R0)
                                               |
                                               v
                              Reader build (R1), two weeks to settle
                                               |
        one approved quest text ---------------+
                                               v
                       One hand written main quest, behind a switch (R2)
                          |                    |
                          v                    v
         "Has it shown up in your life?"   Stored yes or no for archetypes
                          |                    |
                          |                    v
                          |     Primary two, all twelve present
                          |                    |
                          |     How the stack holds each one back (draft, his correction)
                          |                    |
                          |                    v
                          |            Three kits --> nine more
                          v
         Joined read --> CQ offers a quest, with its reason --> quests CQ writes
                          |
                          v
         Achievement kinds (R3) --> archetype art --> Summary moves, last
```

A side quest that opens on a completion needs the quest runs, his word on what the bump is, and his list of which completion opens which. It does not need the joined read.

**Beside the main line:** "then and now" on the avatar needs no new record. The two device join must be done before the server switch goes on.

**The slowest step is words, not code:** written and approved quest text, and the wait for old tabs to close.

## Decisions for the technical seat at Gate 1, not for the owner

- **One home for quest state.** The technical review puts accepted, paused and finished in the new part as dated steps, because steps join cleanly across tabs. The practice store already holds those same states. Holding both breaks the single source of truth. The pick here is the practice store, on condition that its join across tabs is proven first. If it cannot be, the steps win and the practice store holds only the plan.
- **One join.** Tabs and devices call the same function.
- **"No new engine" is only partly true.** No second store, score or achievement engine. Rules for a run, a chosen level, scoped corrections and the joined read are new code, about the size of `engine/achieve.js`.
