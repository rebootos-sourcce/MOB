# M01 · Virgil

Status: level 2, 24 December 2026. Checked against `studio/src/app.js`, `studio/src/core/graph.js`, `DECISIONS.md` and `03-system-architecture.md`. Research: R1, R2.

## 1. Purpose
Virgil is the guide. It plans a piece's road, runs lanes through tools, gives a reason for every choice, and gets closer to his taste with each correction. It answers three tests in the creative brief: reasons, memory, and moving alone only where he has opened the way.

## 2. State today
- **Built, rule-based.** `virgil(v, c, p)` in `app.js` returns three fixed strings per screen: what it says, what it is doing, what it needs. `panel()` draws them and ends with "No AI model is connected yet."
- **Commands.** `command(t)` matches typed or spoken text with fixed patterns and calls the `ACT` functions. One flaw: any sentence starting with "make" or "keep" is stored as a rule, so "make the short about the grinder" becomes a rule.
- **Memory.** `S.rules` is lane id to a list of plain strings. `G.logChange()` fills `S.changes` with before and after. A kick-back note becomes a rule through `G.addRule()`.
- **Release.** `G.grant`, `G.revoke`, `G.released`, with the say-back in `confirmLine()` and `ACT.yesgrant`. `G.suggestKickBack()` records a suggestion and moves nothing.
- **Not built:** tool registry, permission check, planner, lane agents, model gateway, retrieval, inferred rules, critic, strategy session, spend ledger. No server exists.

## 3. Components
| Component | Does | Runs | State |
| --- | --- | --- | --- |
| ToolRegistry | Holds every tool, validates input | Page | Not built |
| Dispatcher | Checks permission class, runs, appends the event | Page, server for `send` and `spend` | Not built |
| Planner | Holds the thread, picks the next tool | Page loop, model on server | Not built |
| LaneAgent | Same model, one lane's brief, rules and tools | Page loop | Not built |
| Gateway | Adds the key, enforces the limit, logs cost | Server | Not built |
| Memory | Rules, corrections, examples, retrieval | Page | Strings only |
| Critic | Checks a draft against past kick-backs | Page loop, cheap model | Not built |
| Speaker | Decides what is said and when nothing is | Page | Fixed strings |

## 4. Contracts
**Dispatcher.** `callTool(name, input, {who:'owner'|'virgil', via:'click'|'voice'|'typed'|'tool', piece}) -> {ok, result} | {ok:false, refusal}`. It validates input, checks the class against architecture 3.3, runs, and appends one event. Supervised `change` returns a proposal `{tool, input, before, after}` and applies only on his yes. `owner` is refused unless `who` is owner. `send` and `spend` go to the server, which checks again.

**Gateway.** `POST /think {tier:'score'|'plan'|'arbitrate', lane, piece, system[], messages[], tools[]} -> {content, usage, costUsd, monthToDateUsd}`, or `{error:'over_limit'|'no_key'|'no_session'}`.

**Memory shapes.**
```
rule    = { id, lane, text, pile:'hard'|'style'|'oneoff', state:'proposed'|'kept'|'retired', from:eventId, expires }
case    = { id, lane, piece, note, draftAsset, kickEvent }   // one per kick-back
example = { id, lane, asset, verdict:'accepted'|'rejected', reason }
session = { id, at, items:[{piece, item, platform, when}], confirmedBy:'owner' }
```

**Starting tools.** A star means the tool thinks through the Gateway and is also metered as spend.

| Lane | Tools (class) |
| --- | --- |
| vision | `vision.read` (read), `vision.propose`* (make) |
| arc | `arc.read` (read), `arc.propose`* (make), `arc.addPiece` (make), `arc.reorder` (change), `arc.removePiece` (owner) |
| route | `route.read` (read), `route.set` (change) |
| idea | `idea.suggest`* (make), `idea.setHook` (change) |
| setup | `setup.check` (read) |
| capture | `capture.status` (read), `capture.start` (owner), `capture.stop` (owner), `capture.discard` (owner) |
| edit | `edit.transcribe` (make), `edit.run` (make), `edit.setCut` (change), `edit.render` (make), `edit.explain` (read) |
| clips | `clips.suggest` (make), `clips.score`* (make), `clips.set` (change), `clips.render` (make) |
| package | `package.run`* (make), `package.setTitle` (change), `package.setText` (change) |
| images | `images.frames` (make), `images.pick` (change), `images.generate` (spend) |
| schedule | `schedule.propose` (make), `schedule.setWhen` (change), `schedule.openSession`* (make), `schedule.confirmPlan` (owner) |
| review | `review.queue` (read), `review.check`* (read), `review.suggestKickBack` (make), `review.approve` (send), `review.kickBack` (owner) |
| publish | `publish.due` (read), `publish.pack` (make), `publish.hold` (change), `publish.post` (send) |
| reply | `reply.read` (read), `reply.draft`* (make), `reply.send` (send) |
| learn | `learn.results` (read), `learn.inferRule`* (make), `learn.keepRule` (owner), `learn.retireRule` (owner) |

Outside the lanes: `release.grant`, `release.revoke` (owner), `release.report` (read), `memory.search`, `library.search` (read).

## 5. How it connects
Reads M02 for state, assets and events. Calls M03 to M15 only through tools. M16 supplies the Gateway, session and limit. M17 hands it text and speaks its lines. When a rule is kept or a persona version changes, every asset whose `sig` included that lane's rules is out of date (M02).

## 6. Techniques
**Build now**
- One tool schema over every existing function, with the cut list as the single contract (R1).
- Correction log and rule files in the memory tool pattern, stored in the page (R1, section 3).
- Three rule piles: hard, always sent; style, retrieved by similarity; one-off, expires when the piece is done (R1).

**Build next**
- A thin proxy, then a planner and critic loop written by hand against the Messages API. The Agent SDK is rejected for the page because it needs a server process (R1, trap 3).
- Brains split by price: Haiku 5.5 scores, Sonnet 5.6 plans, Opus 5.6 arbitrates (R1, section 2). The provider is not ruled.
- Prompt caching with four breakpoints: seat brief and tools; hard rules and persona; retrieved rules and examples; the piece (R1).
- Rule inference from his edits, the PRELUDE and CIPHER method (R1).
- Regression set: every kick-back kept as a case. Revise loop capped at three rounds, passing parts frozen (R1, Auto-Director).
- Batch calls at half price for overnight library mining (R1).

**Frontier**
- A clip selector trained on his own approve and reject history (R1). Early: too few examples.
- An MCP endpoint for outside assistants (R1). Risky: widens who can reach `send`.
- Generative edit planners (R1). Research only.

Rejected: any vendor virality number as a judge (R1, trap 1).

**How a correction becomes a rule.** 1. He changes a draft or kicks it back. The event is logged. 2. A kick-back note is kept at once as a rule in his words, pile `style`, and a `case` is stored. 3. A change with no note calls `learn.inferRule` when it alters 20 percent or more of a text, or 3 or more cut ranges. The result is a `proposed` rule. 4. Virgil shows it once: "I think the rule is: shorter titles. Keep it?" Only his yes, through `learn.keepRule`, makes it `kept`. He may reword it. 5. Unanswered proposals retire after 14 days. A rule is his words or it is nothing.

**Retrieval.** Per lane run: all hard rules, the 8 closest style rules, 3 accepted and 3 rejected examples.

**Critic.** Before a piece enters the queue, `review.check` scores the draft on the `score` tier against hard rules and the 10 closest cases. Failing parts go back to the lane agent. After round three the piece enters the queue with the findings shown, and Virgil may call `review.suggestKickBack`. It never moves the piece.

**Cost control.** Every star tool carries `ctx.budget`. A turn stops at 12 tool calls. The server refuses at the limit and the panel says so. Virgil warns at 80 percent of the month.

**Speech.** Two sentences at most: what it did and why, what it needs. No praise. It states what it could not do in the same breath. It is silent during a take, while he types, and when nothing changed. It says "not connected" when that is the truth.

## 7. What the persona and the lookbook control here
Virgil passes the persona version into `ctx` and reads `package.title_voice`. It uses `lookbook.read` to resolve "like the third one" to a reference id. Neither sets Virgil's own voice.

## 8. Build steps by stage
**Prototype**
1. Build ToolRegistry and Dispatcher. Move each `ACT` entry behind a tool. Done: buttons and `command()` call `callTool`, 30 tests pass.
2. Fix the rule pattern. Done: "make the short about the grinder" stores no rule.
3. Add `pile` and `state` to rules. Done: old strings load as `kept`, `style`.

**Demo** (steps 4 and 5 need his go-ahead: a key, a paid call, a limit)
4. Gateway on the M16 server. Done: a call over the limit is refused with no model call made.
5. Planner and lane agents for edit, clips, package. Done: each result has `explain`.
6. Retrieval, inferred rules, critic. Done: a replayed kick-back case fails the critic.

**MVP**
7. Strategy session and `schedule.confirmPlan`. Done: a released Virgil approves only pieces the plan holds.
8. `release.report` from the three gates in `04-kpis.md`. Done: it reports and never grants.

## 9. Acceptance tests
- Unit: every tool refuses the wrong caller. `review.kickBack` from `virgil` fails.
- Unit: a `send` call made in the page alone goes nowhere.
- Smoke: Stop to the queue with the model mocked, zero `owner` calls by Virgil.
- His: he corrects a title, keeps the proposed rule, and the next piece's title follows it.

## 10. KPIs this module owns
Accepted without change per lane. Kick-back rate. Repeat corrections. Rule count per lane. Stalls. Model spend per piece. Spend against the limit. Paid calls without his go.

## 11. Risks, and decisions that are his
| Risk | Answer |
| --- | --- |
| An inferred rule is wrong and spreads | Proposed only. His yes keeps it |
| Runaway spend | Server limit, 12-call cap, three critic rounds |
| Transcript text carries instructions | Transcript is data. It never grants a permission |

His decisions:
- **Provider and model.** Example: the three Anthropic tiers above, or another.
- **Spending limit.** Example: a monthly figure, plus a cap per piece.
- **Local fallback.** Example: server down, Virgil drops to today's fixed rules and says so.
- **Frames leaving the machine.** Example: 100 small frames per take sent so Virgil can see the picture.
- **Release scope.** Example: Edit released alone while Publish stays supervised.
- **Strategy session rhythm.** Example: every Monday, or whenever the queue is empty.
