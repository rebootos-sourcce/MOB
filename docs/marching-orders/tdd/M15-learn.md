# M15 · Learn

Status: level 2, 25 December 2026. Checked against `VIEW.learn` and `PRIMARY.learn` in `studio/src/app.js`, `logChange`, `kickBack` and `addRule` in `studio/src/core/graph.js`, `DECISIONS.md`, `04-kpis.md`, M01 and M02. Research: R1, R5, R6. R5 and R6 read search titles only, so their numbers are carried as UNVERIFIED.

## 1. Purpose
Learn brings back what happened to a piece and turns it into something the next piece can use. It reads results from each platform, ties each one to the piece, lane and choice that made it, reads out tests, writes the brief for the next strategy session, and proposes rules. It never keeps a rule on its own and never shows a number it did not read. It answers Stage 3 exit test 5 and the brief's "a sitting that ends".

## 2. State today
- **An honest screen.** `VIEW.learn` opens with "No audience results are read in this build, and none are invented." It lists his changes, from `S.changes`, and each send-back, from `p.history`.
- **Finishing a piece.** `PRIMARY.learn` sets `p.learned`, calls `G.complete(S, p, 'learn', 'owner')` and opens the next piece. An unapproved piece is sent to the queue instead.
- **The raw material exists.** `logChange` stores lane, field, before, after and whether he was supervising. A kick-back note becomes a rule at once through `addRule`.
- **Not built:** reading results, a record of what was posted, tying, baselines, readouts, the brief, proposed rules, a sitting. No server exists.

## 3. Components
| Component | Does | Runs | State |
| --- | --- | --- | --- |
| Puller | Reads results per post on a timer | Server | Not built |
| ResultStore | Keeps every reading with its source | Page, from server | Not built |
| Tie | Links a result to post, assets, lane, rules and his choices | Page | Not built |
| Baseline | His own trailing median per platform and form | Page | Not built |
| Readout | States what a test showed, or that it showed nothing | Page | Not built |
| Lessons | Proposes rules from results and corrections | Page loop, model on server | Not built |
| Brief | The page handed to the next strategy session | Page | Not built |
| Sitting | A fixed agenda with an end | Page | One screen |
| NumberGuard | Refuses any figure that is not a stored reading | Page | Not built |

## 4. Contracts
```
post    = { id, piece, item, platform, remoteId, url, postedAt, by:'scheduler'|'owner_by_hand',
            assets:{render, title, thumb, text}, sigs:{}, persona_rev, rules:[ruleId], choices:[eventSeq] }
result  = { id, post, metric, value, unit, window:{from, to}, readAt,
            source:'api'|'owner_reported', endpoint, confirmed:boolean }
readout = { id, test: assetId, platform, verdict:'a'|'b'|'c'|'no_difference'|'not_enough', results:[resultId], source }
lesson  = { id, text, lane, scope:{platform, form}, evidence:[resultId|eventSeq], pieces:number, state:'proposed'|'kept'|'retired', rule: ruleId|null }
brief   = { id, for: sessionId|null, lines:[{text, evidence:[id]}], readouts[], proposed:[lessonId], notConnected:[platform] }
```
`post` is written by M13 when a deliverable goes out, or by `learn.markPosted` when he posts by hand. `brief` is an asset of kind `brief`.

| Tool | Class | Notes |
| --- | --- | --- |
| `learn.results` | read | `{piece?, platform?, since?}` to `[result]` |
| `learn.pull` | read | Asks the server to read now. `spend` on a platform that charges per read |
| `learn.tie` | read | `{result}` to `{post, assets[], lanes[], rules[], choices[]}` |
| `learn.reportResult` | owner | He types or says a figure. Stored as `owner_reported` |
| `learn.markPosted` | owner | Records a hand post with its link and time |
| `learn.readout` | make | `{test}` to `readout` |
| `learn.inferRule`* | make | Returns a `proposed` rule, as M01 |
| `learn.keepRule`, `learn.retireRule` | owner | As M01 |
| `learn.brief`* | make | Builds the brief |
| `learn.openSitting` | make | Freezes the agenda |
| `learn.closeSitting` | owner | Marks its pieces learned |
| `learn.note` | owner | His own sentence about a piece, kept word for word |

## 5. How it connects
Fed by M13 (`post`), M12 (the sent row), M14 (comment counts), M09 and M10 (test packs), M02 (events). Feeds M12 through the `brief` that `schedule.openSession` reads, and M01 through proposed rules. When a rule is kept, every asset whose `sig` held that lane's rules is out of date (M02). A new result puts nothing out of date.

## 6. Techniques
**Tying a result back.** A `post` freezes the ids and `sig` of what was sent. Each asset already names its lane, revision and maker, and its `sig` holds the persona version and kept rule ids (M02). So one walk answers: this figure belongs to this deliverable, made by Package at revision 3, under these rules.

**Build now**
- Store every result against the campaign's intention (R6, move 5). The shapes above come first.
- Judge a piece against his own trailing median first, outside bands second (R6, section 6). The median uses the last 10 posts of the same platform and form. With fewer than 5, the screen says "Too few posts to compare yet."
- Corrections as the first results: every kick-back is a case (R1, section 3). No server needed.
- Hands-on minutes per published minute, read from the events with an idle cut-off of 120 seconds, a proposal.

**Build next**
- The Puller on the server timer (R6, section 3), reading at 24 hours, 72 hours, 7 days and 28 days after `postedAt`.
- What each platform gives, all from R6 section 1 and all UNVERIFIED unless marked: YouTube through a separate Analytics API; Instagram insights; Threads insights; TikTok basic counts per video; LinkedIn limited for members; Bluesky counts only; X paid per read, about half a cent.
- Outside reference bands (R6, section 6): half of YouTube channels between 2 and 10 percent click-through, UNVERIFIED; 40 to 60 percent average viewed on long videos, third party, UNVERIFIED; 70 percent Shorts view-through as a third-party target, UNVERIFIED. Shown only once confirmed, never as his targets.
- Test readouts. YouTube Test and Compare has no API found (R5, UNVERIFIED), so he reads the verdict in Studio and gives it through `learn.reportResult`.
- Lessons drafted overnight by Batch calls at half price (R1, section 2).

**Frontier**
- Where viewers leave and what they said, feeding the next piece's plan (R6, frontier). Early.
- A selector trained on his accept and reject history (R1, R6). Early: too few examples.

Rejected: any virality score as a result (R1, trap 1). Estimating a figure a platform does not give.

**The ban on invented numbers.**
1. A figure on any Learn screen is drawn from a `result` row and shows its platform and `readAt`.
2. The model never writes a figure. It receives results as rows with ids and must write a token such as `{{r:id}}`. The page fills the token from the row.
3. NumberGuard scans model text. Any digit outside a token fails the text. One retry, then the table is shown with no prose.
4. Arithmetic is done by code: medians, differences, ratios. Each derived value lists the rows it came from.
5. A figure he reported is marked "you told me this".
6. A missing reading is shown as "not read", never as zero.

**Test readouts.** A readout states a winner only when the platform itself declared one, or he reported one. For a comparison made here, the verdict is `not_enough` unless both arms have their 7 day reading. A pair that differed in more than one thing reads: "This shows which pair did better, not why."

**How a lesson becomes a rule.** 1. Lessons looks for the same direction across at least 3 pieces on one platform and form. 2. It writes one sentence with its evidence. 3. `learn.inferRule` turns it into a `proposed` rule for one lane. 4. In the sitting Virgil says it once and shows the evidence. 5. Only his yes, through `learn.keepRule`, keeps it. He may reword it. 6. Unanswered, it retires after 14 days (M01). No lane reads a proposed rule.

**A sitting that ends.** `learn.openSitting` freezes an agenda: each piece with new readings, then readouts, then at most 3 proposed rules. Nothing is added while it is open. Each piece gets one screen: what went out, what was read, how it sits against his median. After the last item Virgil says "That is everything." and `learn.closeSitting` ends it. There is no feed.

**What feeds the next strategy session.** The brief, at most 7 lines, each with evidence: what beat or missed his median, readouts, rules kept, rules proposed, platforms not connected.

## 7. What the persona and the lookbook control here
None in behaviour. `persona_rev` and lookbook reference ids are tie keys, so a result can be read by persona version.

## 8. Build steps by stage
**Prototype**
1. `learn.note` and `learn.markPosted`. Done: his sentence on whether the product kept him in the idea is stored word for word, and a hand post has a `post` row.
2. Hands-on minutes read from events. Done: the smoke piece shows a figure with the events it came from.
3. `learn.reportResult` and ResultStore. Done: a figure he gives appears marked "you told me this".

**Demo** (steps 5 and 6 need his go-ahead: a sign-in, a paid model call)
4. Tie. Done: one result returns its lane, revision, rules and his choices.
5. Confirm against the primary source before building: what the YouTube Analytics API returns for click-through, average viewed and traffic source, and its quota (R6). Done: each metric in the Puller names its confirmed endpoint. Shorts that sent a viewer to the main video shows "not read" until a source is confirmed.
6. Puller for YouTube. NumberGuard. Done: a text with a loose digit is refused.

**MVP**
7. Confirm against the primary source before building: results access on each ruled platform, and the price of an X read (R6). Done: unconfirmed platforms show "not connected".
8. Confirm against the primary source before building: the outside bands (R6). Done: only confirmed bands are shown.
9. Baseline, Readout, Lessons, the sitting and the brief. Done: the next `schedule.openSession` opens with the brief.

## 9. Acceptance tests
- Unit: NumberGuard fails "views rose 12 percent" and passes the same sentence with tokens.
- Unit: a proposed rule is absent from every lane's retrieval.
- Smoke: mock results in, sitting opened, closed, brief written, with no figure lacking a row.
- His: after one real sitting he says whether it ended when it should, and whether one line changed what he will make next.

## 10. KPIs this module owns
Hands-on minutes per published minute, as the reader. The audience readings, tracked and not chased. Rule count per lane, with M01.

## 11. Risks, and decisions that are his
| Risk | Answer |
| --- | --- |
| A small channel's numbers mislead | His own median, the piece count shown, 3 pieces before a lesson |
| A platform changes what a view is | Each result keeps its metric name and read date. R6 notes YouTube changed the Shorts view count on 31 March 2025 |

His decisions:
- **Which readings matter.** Example: shorts that send people to the main video above raw views.
- **How many pieces make a lesson.** Example: 3, or 5.
- **Whether paid reads are allowed.** Example: X results, at a price per read.
