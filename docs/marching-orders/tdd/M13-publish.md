# M13 · Publish

Status: level 2, 25 December 2026. Checked against `studio/src/app.js`, `core/graph.js`, `workers/src/*`, `DECISIONS.md`, the architecture file, M01, M02. Research: R6, R5. [U] means UNVERIFIED in the note.

## 1. Purpose
Publish sends each approved deliverable to each platform at its time, proves what went out, and sends nothing without his go. It answers his ruling "We review them in a queue and we determine what the schedule is for each piece".

## 2. State today
- **Screen built, posts nothing.** The `publish` view in `app.js` lists items, dates and rendered files, and says "This build posts nothing anywhere."
- **Hand package built.** `ACT.pack()` downloads a JSON package, a captions file and each render in `p.outs`.
- **Due list built.** `G.due(S, todayIso)` returns approved, unheld items. `p.plan[item]` is a date with no clock time and no platform.
- **Hold built.** `p.hold`, per piece.
- **Approval built.** `G.approve(S, pieceId, by)` accepts `'guide'` only when Publish is released and the plan holds the piece.
- **Old upload path, not usable.** `workers/src/index.js` stores file bytes and records a job in `coordinator.js`. It never calls a platform. Faults in M16.
- **Not built:** adapters, connections, staging, the go record, proof, retries, labels, clock times.

## 3. Components
| Component | Does | Runs | State |
| --- | --- | --- | --- |
| Outbox | One row per deliverable per platform | Server, mirrored to page | Not built |
| GoRecord | His approval pinned to the exact file and text | Server | Not built |
| Stager | Sends the finished file from the page to the server in parts | Page job, server | Not built |
| Adapter | One per platform, one shape. `RentedAdapter` is the same shape over a rented posting service | Server | Not built |
| Sender | Wakes at the minute, sends, retries | Server (M16 scheduler) | Not built |
| Prover | Reads the post back and stores proof | Server | Not built |

## 4. Contracts
**Adapter.**
```
adapter = {
  id,
  caps(conn) -> { video, schedule:'native'|'server', comments, reply, publicAllowed, publicBlockedWhy,
                  aiLabel:'api'|'hand'|'none', daily:{posts, left}, checkedOn:{field: date|null} }
  validate(item, file) -> [finding]
  send(item, file, conn, key) -> { remoteId, url, privacy, publishAt }
  confirm(remoteId, conn) -> { title, privacy, publishAt, aiLabel, state }
  hold(remoteId, conn), takeDown(remoteId, conn)
  listComments(remoteId, since, conn), reply(commentId, text, conn)   // M14
  results(remoteId, conn)                                             // M15
}
```
`checkedOn` is when each limit was last read from the platform's own page. Null shows as "not confirmed". A platform with no connection shows "Not connected" and offers the hand route.

**Outbox item.**
```
item = { id, piece, deliverable, platform, route:'native'|'rented'|'hand', when,   // ISO time with zone
         file:{asset, sha256, bytes}, text:{title, body, tags, sha256}, thumb, aiLabel, privacy,
         state:'waiting'|'staged'|'sending'|'sent'|'verified'|'failed'|'held', tries, goId, proofAsset }
go   = { id, item, fileSha, textSha, when, by:'owner'|'virgil', via, at, plan }
```

**Tools.** `due`, `pack`, `hold` and `post` are M01's. The rest are new and need adding there.
| Tool | Class | In, out |
| --- | --- | --- |
| `publish.due`, `publish.caps`, `publish.proof` | read | `{day}` to `[item]`. `{platform}` to `caps`. `{item}` to the `post` asset |
| `publish.pack` | make | `{piece}` to files for the hand route |
| `publish.stage` | make, job | `{item}` to `{sha256, bytes}` |
| `publish.hold` | change | `{item or piece, on}` |
| `publish.post`, `publish.retry` | send | `{item}` to `{state}`. Refused with no matching go |
| `publish.takeDown` | owner | `{item}` |

**Assets.** `post`: `{remoteId, url, platform, route, fileSha, textSha, aiLabel, privacy, publishAt, sentAt, readBack}`, `from` the render, title and thumb. **Events.** `publish.staged`, `.sent`, `.verified`, `.failed`, `.held`.

## 5. How it connects
Fed by M18 (renders), M09 (text), M10 (thumbnails), M12 (plan, approval) and M16 (connections, scheduler, storage). Feeds M14 and M15 with `remoteId`.

When a render or a title changes after go, the hashes stop matching. The go is void and the item returns to the review queue. A kick-back holds every unsent item on the piece.

## 6. Techniques
**Build now**
- One interface, vendors hidden behind it (R6 move 1, R5 move 5). The hand route stays.
- A record of every generated or altered asset, so the label is a by-product (R5 move 4): `asset.meta.ai = {made:'camera'|'generated'|'altered', realistic}`, read down the `from` chain.

**Build next**
- **YouTube native adapter first** (R6). Upload private with a publish time, so YouTube holds the minute itself [U]. Thumbnail through `thumbnails.set` (R5, [T]).
- **Rented or native.** R6 advises renting one service first for public posting with no audit, then building native adapters behind the same shape. Named there: Ayrshare, about 100 to 150 US dollars a month [U]. Zernio, free tier then low monthly [U]. Buffer. Postiz, self-hosted, which still needs his own audits. Chosen: both built to one shape, routed per platform. A rented service holds his sign-ins and sees every file.
- **Private until audited.** An unaudited YouTube project has uploads locked private [U]. An unaudited TikTok app posts private only, comments off [T]. `caps().publicAllowed` stays false until the audit passes, and the card says so. Audits take weeks [U].
- **Labels at upload.** If any asset in the chain is `generated` or `altered` and `realistic`, the item carries `aiLabel: true`. YouTube's API is said to carry a synthetic-media flag [U] (R5). Where `caps().aiLabel` is `'hand'`, the item stops and says he must set the label in the platform's own screen.
- **Server-timed platforms.** Only YouTube holds a publish time itself (R6). Elsewhere the Sender posts at the minute.

**Frontier**
- Content Credentials, a signed record inside the file of what made it. Needs a certificate on the server (R5). Early.

Rejected: thumbnail rotation through the API, since the real test lives in YouTube Studio with no confirmed API (R5 trap 2). Unofficial posting routes, for ban risk (R6).

**Order of operations for one item.**
1. His approval in the queue creates a go with `fileSha` and `textSha`.
2. `publish.stage` sends the render in 8 MB parts. The server checks the whole-file hash against the go. A mismatch discards the upload.
3. `validate` runs. A finding stops the item and shows on the card.
4. Native schedule: the Sender calls `send` 60 minutes before `when`, private, with the publish time. Server-timed: it calls `send` at `when`, starting within 60 seconds.
5. `confirm` reads the post back. Title, privacy, time and label must match. A match writes the `post` asset. A difference is `failed`, shown.
6. The staged file is deleted 72 hours after. The proof stays.

**Retries.** The key is the SHA-256 of item id, platform and `fileSha`. Before a retry the adapter looks for a post already made under that key, so nothing posts twice. Network and server errors retry after 1, 5 and 15 minutes, then stop at `failed`. A sign-in fault or a policy refusal never retries and says what he must do. A spent daily allowance waits for the platform's reset. YouTube's default is 10,000 units a day [T] with an upload costing 1,600 [U], so six uploads a day at most.

**The go rule.** The server refuses `publish.post` unless a go matches the item's hashes and time. Supervised, only his click or his confirmed spoken yes makes a go. Released, Virgil may make one only for an item the confirmed plan holds.

## 7. What the persona and the lookbook control here
Nothing. Persona fields reach Publish as finished assets. A persona never sets privacy, time or label.

## 8. Build steps by stage
**Prototype**
1. Give plan entries a clock time, a zone and a platform. Done: `G.due` returns items by minute.
2. After `pack`, he marks an item posted by hand, with its link. Done: a `post` asset with `route:'hand'`.

**Demo** (steps 5 to 8 are account actions. Each needs his go-ahead. Step 7 may be paid)
3. Outbox, GoRecord and a fake adapter. Done: a changed title voids the go.
4. Stager. Done: a 1 GB file arrives with a matching hash after a cut connection.
5. Confirm against the primary source before building: YouTube's quota, the 1,600 unit upload cost, native scheduling, the private lock, the synthetic-media flag, and whether he can make a locked video public by hand.
6. He creates the Google project and signs in (M16). The audit is filed the same week.
7. If he rules rented: confirm against the primary source before building, for that service's price, coverage and terms.
8. YouTube adapter with `send`, `confirm`, `hold`. Done: a private scheduled upload reads back equal, three times.

**MVP**
9. Sender with retries. Done: a forced server error retries on schedule and posts once.
10. One adapter per ruled platform. Confirm against the primary source before building, for each row of R6 section 1.
11. Release path. Done: a released Virgil is refused an item outside the plan.

## 9. Acceptance tests
- Unit: `publish.post` with no go, a wrong hash or `who:'virgil'` while supervised is refused by the server.
- Unit: two retries with one key make one post.
- Unit: a realistic generated asset with no label fails `validate`.
- Smoke: stage, send, confirm and proof on the fake adapter with the page closed after go.
- His: he approves one real piece and checks the proof card against what YouTube shows.

## 10. KPIs this module owns
Posts that went out on time, within 5 minutes. Posts that went out wrong: zero, ever.

## 11. Risks, and decisions that are his
Risks: a [U] limit is wrong (answer: `checkedOn` dates and the confirm steps). A double post (one key, look before retry). A file changed after go (hashes void the go).

His decisions:
- **Rented service or native only.** Example: pay monthly so YouTube and TikTok post public now, or post by hand until audits clear.
- **Platform list and order.** Example: YouTube, then Threads and Bluesky, which R6 ranks open and free.
- **The file leaving before its posting time.** Example: staged on the server at his go on Monday for a Thursday post.
- **Labels the API cannot set.** Example: he ticks it in the platform's own screen and marks it done.
