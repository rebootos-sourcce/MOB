# M12 · Schedule and review

Status: level 2, 25 December 2026. Checked against `proposePlan`, `setWhen`, `reviewQueue`, `checks`, `approve`, `due`, `kickBack` and `suggestKickBack` in `studio/src/core/graph.js`, `DO.schedule`, `VIEW.schedule`, `VIEW.review`, `approve()`, `kick()` and `ACT.hold` in `studio/src/app.js`, `DECISIONS.md`, M01 and M02. Research: R1, R6. R6 read search titles only, so its numbers are carried as UNVERIFIED.

## 1. Purpose
This module decides what goes where and when, and stands between finished work and the outside world. It holds the strategy session, the review queue, a time for every deliverable, the calendar, the pre-send gate, holds, and the scheduler on the server. It answers his ruling: "We review them in a queue and we determine what the schedule is for each piece."

## 2. State today
- **Queue built and tested.** `reviewQueue(S)` lists pieces where every lane before Review is done, sorted by first date.
- **Dates, not times.** `p.plan` maps a deliverable name to `YYYY-MM-DD`. `proposePlan` places one item per day from tomorrow. `setWhen` takes only a date. A plan entry has no time, zone or platform.
- **Six checks.** `checks(p)`: recording kept, transcript kept, every item dated, title length, nothing out of date, played back. They are shown and do not block: `approve` tests only readiness and dates.
- **Approval.** `approve(S, id, by)`. The owner always can. The guide can only when `released(S, 'publish')` and `p.inPlan`.
- **The plan is a tick box**, `p.inPlan`, on the Schedule screen. No session record exists.
- **Kick-back built, owner only.** `kickBack` reopens the lane, marks later lanes stale, clears approval and keeps the note as a rule.
- **Hold.** `p.hold` per piece, set by `ACT.hold`. `due(S, today)` skips held pieces. Nothing sends.
- **Not built:** the session, times, a calendar, a blocking gate, lane `check` functions, a hold over everything, any server or scheduler.

## 3. Components
| Component | Does | Runs | State |
| --- | --- | --- | --- |
| Session | Runs the strategy session and records the plan | Page, model on server | Not built |
| Planner | Proposes a time for each deliverable and platform | Page | Dates only |
| Calendar | One view of every campaign's plan, with clashes | Page | Not built |
| Queue | The pieces waiting on him | Page | Built |
| Gate | Runs every lane's `check` and sorts the findings | Page, again on server | Six fixed checks |
| Holds | Stops one deliverable, one piece or everything | Page and server | Per piece, page only |
| SendQueue | The armed posts | Server | Not built |
| Scheduler | Fires armed posts at their minute | Server | Not built |

## 4. Contracts
```
plan_item = { piece, item, platform, at,            // at: an instant in UTC
              zone,                                  // IANA name, shown in his local time
              in_plan: sessionId|null, state:'proposed'|'set'|'armed'|'sent'|'failed'|'missed'|'blocked'|'disarmed'|'unknown' }
session   = { id, at, window:{from, to}, brief: assetId|null,
              items:[{piece, item, platform, when}], notes, confirmedBy:'owner', said }   // extends M01
finding   = { lane, id, level:'block'|'warn'|'note', text, asset, fix:{lane} }
gate      = { piece, at, findings[], pass:boolean, sigs:{assetId:sig} }
send_row  = { key, piece, item, platform, at, file:{where, sha256}, text: assetId, approval: eventSeq, state, tries, remoteId, url }
```
`key` is the SHA-256 of piece, item, platform and approval. A key is sent once, ever.

| Tool | Class | Notes |
| --- | --- | --- |
| `schedule.openSession`* | make | Proposes a plan |
| `schedule.confirmPlan` | owner | Said back, waits for yes |
| `schedule.propose` | make | Times for one piece |
| `schedule.setWhen` | change | `{piece, item, platform, at}` |
| `schedule.calendar` | read | `{from, to}` to `[plan_item]` plus clashes |
| `review.queue` | read | |
| `review.check`* | read | Runs the gate, returns `gate` |
| `review.suggestKickBack` | make | Moves nothing |
| `review.approve` | send | Arms the piece's rows on the server |
| `review.kickBack` | owner | |
| `review.override` | owner | Passes one named block, with his reason |
| `publish.hold` | change | `{scope:'item'|'piece'|'all'}` |
| `publish.releaseHold` | owner | New. Not yet in M01's list |

## 5. How it connects
Fed by every lane through `check`, and by M15 for the brief. Feeds M13, which owns the platform adapters the Scheduler calls through `publish.post`, and M15, which ties results to the sent row. M16 supplies the server, his sign-in, the timer and the token store. When any asset in `gate.sigs` changes, the gate result is out of date, approval drops, and the piece's armed rows are disarmed.

## 6. Techniques
**Build now**
- One finding shape and a gate built from each lane's `check` (architecture 3.1). Today's six checks become findings owned by their lanes.
- A time on every plan entry, as a UTC instant plus his zone.

**Build next**
- The Scheduler as a timer that wakes a small server function each minute, the Cloudflare Cron Trigger and Worker pattern (R6, sections 3 and 4). Cost of about 5 dollars a month is UNVERIFIED.
- YouTube holds a future publish time itself: upload private with a publish time (R6, UNVERIFIED). Every other platform is posted by the server at the minute (R6).
- Rent posting first through one unified service, build native adapters behind the same interface later (R6, section 2). Prices are UNVERIFIED. An account and a paid plan need his go-ahead.
- Clash and cap findings from platform limits (R6, section 1): YouTube 10,000 quota units a day, with an upload at 1,600 units UNVERIFIED; TikTok near 15 posts a day, third party; Instagram about 100 a day, UNVERIFIED; Threads about 250 a day, UNVERIFIED.

**Frontier**
- Times proposed from his own results once M15 has enough (R6, frontier). Early. Until then the time comes from him in the session.

Rejected: a posting time from a rule of thumb. No research note supports one.

**The strategy session.** 1. `schedule.openSession` reads the queue, each arc's next pieces, the calendar and the M15 brief. 2. Virgil proposes what goes where and when, each line with a reason. 3. He moves things by voice or hand. 4. Virgil says the plan back. 5. His yes calls `schedule.confirmPlan`. Only then do items carry `in_plan`.

**The gate.** Run when a piece enters the queue, again on Approve, and again on the server at the minute of sending.
| Level | Meaning | Effect |
| --- | --- | --- |
| block | Wrong to send | Approve is refused. He may use `review.override` on that one finding |
| warn | He should look | Approve works. Virgil may not approve alone |
| note | For the record | None |

Server checks at the minute, which no override passes: the approval event exists for this key, the staged file's hash matches the approved one, no hold covers it, the platform token is valid, the day's cap is not reached.

**What Virgil may approve alone.** All of: Publish is released by his word; the piece, item, platform and time are in a confirmed plan, with the time within 60 minutes of the plan's; the gate has no block and no warn; no asset changed since the session unless its lane is released. Anything else waits for him. The server keeps its own copy of the release record and the plan, written only under his sign-in, and refuses an arm call that does not match.

**Kick-back from the queue.** 1. He picks the lane and says why. 2. `review.kickBack` runs (M02). 3. Approval drops. 4. Every armed row for the piece is disarmed on the server. 5. If the server cannot be reached, the screen says "The server still holds this post. I could not reach it." and retries every 30 seconds. 6. A deliverable already sent is listed as sent. Kick-back does not take it down.

**The Scheduler, each minute.** 1. Select armed rows with `at` at or before now. 2. Claim each by setting `firing`. 3. Run the server checks. A failure sets `blocked`. 4. Call the adapter. 5. Success sets `sent` with `remoteId` and `url`. 6. A clean failure retries at 1, 5 and 15 minutes, then `failed`. 7. A row more than 60 minutes late is not sent. It becomes `missed` and goes back to him. 8. A row stuck in `firing` for 10 minutes becomes `unknown` and is never retried by machine, because the post may have gone out.

**Holds.** Honoured on the server, not the page. `all` stops every row. Placing one is immediate. Lifting one is his alone.

**Staging.** To fire with the page closed, the approved file must already sit on the server. The architecture says it leaves at its posting time. This module needs it to leave at approval.

## 7. What the persona and the lookbook control here
Nothing in behaviour. The queue card shows `pieces.persona_rev`. A persona change marks lanes out of date (M02), which the gate reports.

## 8. Build steps by stage
**Prototype**
1. Add `finding` and move the six checks behind their lanes' `check`. Done: `review.check` returns the same six results.
2. Make block findings refuse Approve, with `review.override`. Done: a piece with a stale lane cannot be approved.
3. Add `at`, `zone` and `platform` to plan entries. Migrate each old date to 09:00 in his zone, state `proposed`. Done: the smoke run passes and `setWhen` logs a time change.
4. Calendar view over all campaigns. Done: two items on one platform within 60 minutes show a warn.

**Demo** (steps 6 to 8 need his go-ahead: an account, a sign-in, a post)
5. Session record, say-back and `schedule.confirmPlan`. Remove the tick box. Done: `in_plan` is set only by a confirmed session.
6. SendQueue and Scheduler on the M16 server, with a test adapter that posts nowhere. Done: 20 rows fire within 60 seconds of their minute, and none fires twice after a forced restart.
7. Confirm against the primary source before building: YouTube native scheduling, the private lock on unaudited projects, the daily quota and the cost of an upload (R6). Done: page and date recorded beside each number.
8. Wire YouTube through M13. Done: one approved video goes public at its time with the page closed.

**MVP**
9. Confirm against the primary source before building: each ruled platform's daily post cap and audit rule (R6). Done: an unconfirmed cap shows as "limit not confirmed".
10. Hold over everything, honoured on the server. Done: with `all` held, a due row stays armed and unsent.
11. Released approval with the server's plan check. Done: an off-plan arm call from Virgil is refused by the server.

## 9. Acceptance tests
- Unit: `review.approve` from `virgil` fails when supervised, off plan, or with any warn.
- Unit: one key cannot reach `sent` twice.
- Smoke: approve, hold, release, fire, on the test adapter.
- His: he runs one session by voice, hears the plan said back, and says whether it is what he meant.

## 10. KPIs this module owns
Posts that went out on time. Posts that went out wrong. Time from Stop to the review queue.

## 11. Risks, and decisions that are his
| Risk | Answer |
| --- | --- |
| A double post | One key, one send. `unknown` goes to him |
| A hold set while offline | The screen says the server was not reached, and keeps trying |

His decisions:
- **Which checks block.** Example: an unbacked title blocks, a clash on the calendar only warns.
- **Default time of day.** Example: 09:00 Pacific until his own results say otherwise.
- **Whether a finished file may wait on the server.** Example: staged at approval, or uploaded only while the page is open.
