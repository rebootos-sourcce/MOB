# M16 · Ground

Status: level 2, 25 December 2026. Checked against `workers/src/*`, `workers/DEPLOY.md`, `studio/index.html`, `recorder/src/main/settings.js`, handshake section 8, M01, M02, M13. Research: R6, R1. [U] means UNVERIFIED in the note.

## 1. Purpose
Ground is the small server and the page's address. It knows the caller is him, holds every key, holds every paid call to a hard limit, sends at the minute, and takes messages in from outside. It answers architecture rule 8.

## 2. State today
- **A worker is written, not deployed.** `workers/src/index.js` takes file bytes into a storage bucket, signs upload and share links, and tracks a job in `DistributionCoordinator` (`coordinator.js`). 23 tests sit in `workers/test/`, not run for this document.
- **It serves devices, not him.** No page hosting, sign-in, model call, platform call, scheduler or webhook.
- **The page** is served locally by `studio/scripts/serve.mjs`. `studio/index.html` carries a content security policy in a meta tag.
- **Faults, read in the code.**

| Fault | Where | Fix |
| --- | --- | --- |
| Shared secret. Whoever holds `JWT_SIGNING_SECRET` can sign a token for any device id | `auth.js`, `checkDeviceAuth` | Remove device tokens. Identity is his session, checked on every request |
| Open origin. `cors()` sets `Access-Control-Allow-Origin: *` on every answer | `index.js` | Page and server share one origin. No cross-origin header |
| Token in plain text. The desktop app writes `cloudflare.apiToken` to a JSON settings file, and that value is the signing secret | `settings.js`, `DEPLOY.md` step 3 | No secret sits on his machine. Tokens are sealed on the server |
| A 7 day share link for any file key, to any caller | `handlePresignDownload` | Links tied to one outbox item, 15 minutes |
| Upload takes any key, size and type, and overwrites | `handleUpload` | Server picks the key. Size and hash checked |
| Page policy allows scripts from an outside address | `index.html` line 8 | The policy below |

- **Not built:** everything in section 3.

## 3. Components
| Component | Does | Runs | State |
| --- | --- | --- | --- |
| Host | Serves the page with security headers | Server | Local script only |
| Door, Session | Lets one person in, checks him on every request | Server | Not built |
| Vault | Seals and opens platform tokens | Server | Not built |
| Connectors | Each platform's sign-in and refresh | Server | Not built |
| Gateway, Ledger | Model calls with the key and the limit. Every paid call logged with its cost | Server | Not built |
| Scheduler | Wakes every minute and runs what is due | Server | Not built |
| Intake | Receives webhooks, which are messages a platform sends to an address | Server | Not built |
| Files | Staging for finished files on their way out | Server bucket | Binding written |
| Backup, KillSwitch | Nightly copy of the database. Revoke every token and stop every send | Server | Not built |

## 4. Contracts
**Routes.** All under one origin. All but `/hooks/*` need a session.
| Route | Class | Does |
| --- | --- | --- |
| `GET /me` | read | `{owner, connections:[{platform, state, scopes, expires}], limitUsd, monthToDateUsd}` |
| `POST /think` | spend | M01's Gateway contract, unchanged |
| `/connect/:platform/start`, `/callback`, `/revoke`. `POST /kill` | owner | Sign-in to one platform. Revoke one token, or all |
| `POST /limit {monthUsd, dayUsd, pieceUsd}` | owner | Sets the limit |
| `POST /files`, `PUT /files/:id/:n`, `POST /files/:id/done {sha256}` | make | Staging for M13 |
| `POST /go`, `/posts`, `/replies` | send | M13 and M14 |
| `POST /release`, `DELETE /release` | owner | The server's own copy of his release |
| `POST /hooks/:source`. `GET /export` | signed. owner | Intake. The backup file |

**Tools.** `ground.status`, `ground.spend` (read). `ground.connect`, `ground.disconnect`, `ground.setLimit`, `ground.kill`, `ground.restore` (owner).

**Tables.** `tokens(platform, sealed, iv, scopes, expires, key_version)`. `spend(id, at, tool, piece, tier, tokens_in, tokens_out, usd)`. `limits`. `due(at, kind, ref, state)`. `hooks_seen(source, event_id)`. `audit(seq, at, route, who, result)`. Plus M13's and M14's tables. Every route that changes anything returns an event line for M02's log.

## 5. How it connects
M01 calls the Gateway. M13, M14 and M15 use Connectors, Vault, Scheduler, Files and Intake. The server holds no footage, and no transcript beyond the call that carries it.

## 6. Techniques
**Build now**
- **A web address for the page.** Prototype needs only the Host. No key, no server code.
- **The policy, as a header.** `default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self'; img-src 'self' data: blob:; media-src 'self' blob:; worker-src 'self' blob:; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`. Outside scripts are copied into the build. Model downloads for M04 and M02 need one named address in `connect-src`, added when he approves the download.

**Build next** (R6 section 4)
- **The Door.** Cloudflare Access in front, so only the owner gets in [U]. The Session checks the signed identity Access attaches to each request against one stored owner address. The product holds no password and no shared secret.
- **Platform sign-in.** OAuth with PKCE, a one-time secret tying the start of a login to its finish. The server finishes the login. Tokens never reach the page. Narrowest scopes.
- **Sealed tokens.** AES-GCM through Web Crypto, a fresh 12 byte nonce per seal, the sealing key held as a server secret. `key_version` lets the key be changed.
- **The Gateway and the hard limit.** Three layers (R6): AI Gateway spend limits [T], a hard monthly cap in the vendor's own console, and the server's own count. Order for `POST /think`: check session, read the limit, work out the worst case cost from input size and output ceiling, refuse with `over_limit` if month, day or piece would be passed, call, write the true cost to `spend`. With no limit set, every call is refused. Prices in R1, US dollars per million tokens in and out: Haiku 5.5 at 0.10 and 0.50, Sonnet 5.6 at 2 and 10, Opus 5.6 at 4 and 20. The key lives as a server secret or in Secrets Store [T].
- **The Scheduler.** A Cron Trigger, a timer that wakes the server (R6). Each minute it claims rows in `due` whose time has come and hands them to M13's Sender or M14's Collector. A row not finished in 10 minutes is marked stopped.
- **Intake.** Each source has its own secret. The server checks the signature over the raw body, drops an `event_id` already seen, answers inside 3 seconds, and works after. Discord is the first sender, if he rules the desk (M14).
- **The build gate.** Before any deploy: a scan of the repository and built files for secrets, the package manager's dependency audit failing on high severity, and a test that the built page holds no key-shaped string. The notes name no scanner. Picking one is a build task.
- **Backups.** Nightly export of the database to the bucket, 30 kept. Sealed tokens are left out, so a restore means signing in again. `GET /export` gives him the same file.

**Frontier**
- An MCP endpoint, a standard way for outside assistants to reach tools (R1). Risky: a second door to `send`.

Rejected: the present worker's device tokens. Calling the model from the page, which exposes the key (R1). Hosted agents at 0.08 US dollars per session hour (R1), since M01 writes the loop by hand.

**What the server cannot tell.** His click and Virgil's tool call arrive from the same page, and only the page's Dispatcher marks which is which. The server's defence: a go is pinned to hashes, a release is its own row, and no outside script runs in the page. The policy is part of the sending boundary.

## 7. What the persona and the lookbook control here
Nothing.

## 8. Build steps by stage
A is an account action. P is paid. Each needs his go-ahead for that step. None reuses an Atüned account, domain or credential.

**Prototype**
1. (A) He picks a web address and the account that serves it. Done: the page opens there with camera and microphone allowed.
2. Policy as a header, outside script address removed. Done: the 30 smoke tests pass.
3. Build gate. Done: a planted fake key fails the build.

**Demo**
4. Confirm against the primary source before building: the plan price (about 5 US dollars a month [U]), Access for one user [U], AI Gateway spend limits, the request size limit behind M13's 8 MB parts, and the model prices.
5. (A, P) He approves the server plan and the deploy. Done: `GET /me` answers him and refuses a second address.
6. Delete the device token path and `cors()`. Done: a request from another origin gets no data.
7. Vault. Done: the database dump shows no readable token.
8. (A, P) He creates the model account, sets the vendor cap and the limit. Done: a call past the limit is refused with no model call made.
9. (A) Google project and YouTube sign-in. Done: `/me` lists the connection with its scopes.

**MVP**
10. Scheduler and `due`. Done: a row fires within 60 seconds of its minute, once.
11. Intake. Done: a replayed webhook is dropped.
12. Backup. Done: one real restore into an empty database.
13. KillSwitch. Done: after `/kill`, every send is refused and every token fails at its platform.

## 9. Acceptance tests
- Unit: seal then open returns the token. A changed byte fails.
- Unit: `/think` with no limit, no session or a spent limit makes no outside call.
- Smoke: the built page makes no request to any address but its own.
- His: he opens the address from a second browser that is not signed in and is turned away.

## 10. KPIs this module owns
Spend against the limit. Paid calls without his go: zero, ever. Posts on time depends on the Scheduler.

## 11. Risks, and decisions that are his
Risks: a script gets into the page (answer: the policy, the build gate). The sealing key leaks (key versions, KillSwitch). The server is down at a posting minute (rows stay due, the late post is reported).

His decisions:
- **The server's provider.** Example: Cloudflare, which the old worker and R6 assume, under a new account.
- **The web address.** Example: a subdomain of a domain he already owns, or a new one.
- **Where server backups live.** Example: 30 nightly copies in the same account, plus a monthly file he downloads.
- **What the kill switch covers.** Example: every platform token and the model key, in one press.
