# M02 · Graph and library

Status: level 2, 24 December 2026. Checked against `studio/src/core/graph.js`, `store.js`, `portable.js`, `app.js`, ADR 010, ADR 011 and `03-system-architecture.md`. Research: R1, R2.

## 1. Purpose
The graph is the one record of what is true, and the rules for moving a piece forward and back. The library is everything kept, and the way to find it again. It answers his ruling that "assets can flow back and forth without breaking the system".

## 2. State today
- **Rules built and tested.** `graph.js`: `complete`, `invalidateAfter`, `kickBack`, `suggestKickBack`, `approve`, `grant`, `revoke`, `reviewQueue`, `checks`, `logChange`, `migrate`. 19 tests in `studio/test/graph.test.js`.
- **State is one JSON document.** `save()` in `app.js` writes the whole of `S` to IndexedDB key `kv/state`, 150 ms after a change. Files sit in the `blobs` store under `pieceId:rec` and `pieceId:out:name` (`store.js`).
- **Assets are fields on the piece:** `rec`, `words`, `cuts`, `captions`, `chapters`, `clips`, `titleA`, `titleB`, `descr`, `tags`, `variants`, `thumbs`, `sound`, `bal`, `dial`, plus `outs`.
- **One fingerprint exists.** `sig(p, k)` in `app.js` is a hand-built string from the cut count, time saved, dials, captions switch, gain and clip range. Only `outs` carry it. Nothing carries `from`.
- **Out of date is coarse.** `kickBack` and `invalidateAfter` mark every done lane after the target as stale, whatever it was made from.
- **No single event log.** There are three partial ones: `p.history`, `S.changes`, `S.release`.
- **Search** is a substring match on `S.q` in the Library screen.
- **Backup.** `pack` and `unpack` in `portable.js`, with 5 tests. `bringLibrary()` deletes every stored file before writing the restored ones, so a failed restore loses the library.
- **Measured:** a 54.8 MB take saved and survived a reload (`docs/measured-browser-run.md`).
- **Not built:** the asset contract, tables, search by meaning, deduplication.

## 3. Components
| Component | Does | Runs | State |
| --- | --- | --- | --- |
| AssetStore | `put`, `get`, `staleFrom`, `sigOf` | Page | Not built |
| EventLog | Append and read. Nothing else records what happened | Page | Not built |
| Db | Tables in SQLite in the page | Worker | Not built |
| FileStore | Asset bytes on the private disk area | Worker | IndexedDB today |
| Indexer | Word index and meaning vectors | Worker | Not built |
| Dedup | Exact and near matches | Worker | Not built |
| Backup | One file out, verified restore | Page | Out built, restore unsafe |
| Migrator | Version 2 document to tables | Page | Not built |

## 4. Contracts
**Asset**, exactly as architecture 3.2. Two computed values are not stored: `current(asset)` and `outOfDate(asset)`.

```
sigOf(asset) = SHA-256 of JSON [ kind, madeBy.lane, toolVersion,
                                 sorted sigs of every asset in from,
                                 params ]        // params: persona version, the lane's kept rule ids, hand settings
put(asset, bytes?) -> assetId                    // never overwrites. A new version is a new row
staleFrom(assetId) -> [assetId]                  // every asset whose from chain reaches it
```

**Event.** `{ seq, at, who:'owner'|'virgil', via:'click'|'voice'|'typed'|'tool', what, piece, lane, before, after, tool, job }`. Append only. `seq` rises by one.

**Tables.**
| Table | Key columns |
| --- | --- |
| `campaigns` | id, name, intent, who, dest, span |
| `pieces` | id, camp, pos, beat, desc, kind, route, plats, persona, persona_rev |
| `lane_state` | piece, lane, s, rev, at |
| `assets` | id, piece, kind, lane, rev, by, sig, where_key, meta, at, reopened |
| `asset_from` | asset, from_asset |
| `plan_items` | piece, item, platform, day, in_plan |
| `events` | seq, at, who, via, what, piece, lane, before, after, tool, job |
| `rules` | id, lane, text, pile, state, from_event, expires |
| `cases`, `examples` | as M01 |
| `release` | scope, words, at |
| `jobs` | as architecture 3.4 |
| `terms` | term, asset, t_ms |
| `chunks`, `vectors` | asset, t0_ms, t1_ms, text; chunk, vector |
| `files` | where_key, sha256, bytes, mime |

**Tools.** `graph.read`, `library.search`, `library.dupes`, `library.backup` are `read`. `library.restore` and `library.delete` are `owner`.
`library.search({q, kinds?, limit}) -> [{asset, piece, t_ms, text, by:'words'|'meaning', score}]`.

## 5. How it connects
Every module reads and writes here. M01 reads rules and events. M12 reads `lane_state` and `plan_items`. M08 reads `terms` and `vectors`. When an asset is reopened or its inputs change, its whole `from` chain downstream is out of date and nothing upstream is.

**Kick-back on the from chain.**
1. `review.kickBack(piece, toLane, note)` runs the existing checks in `kickBack` and stays owner only.
2. The lane's current assets get `reopened = true`. The note becomes a rule, which changes `params` for that lane.
3. `staleFrom` walks `asset_from` outward. An asset is out of date when any ancestor is reopened or its stored `sig` differs from `sigOf` now.
4. A lane shows stale when any current asset it made is out of date. A lane with no migrated assets falls back to `invalidateAfter`.
5. When the lane runs again and a new asset has the same `sig` as before, its children are current again with no rework.

Kicked back to Edit: the cut list reopens, renders go out of date, and the recording, transcript and picture analysis do not.

## 6. Techniques
**Build now**
- Local first: SQLite in the page, sync later (R1, move 5).
- The private disk area for asset bytes, appended from a worker, so a long take never sits in memory (R2, section 4). Clearing site data wipes it (R2), so the backup file stays the safety net.
- Text embeddings in the page through Transformers.js v4, stored in sqlite-vec (R1, section 5). sqlite-vec is before version 1, version number UNVERIFIED (R1). Which embedding model to load is not named in R1 and needs a pick before build.
- Index every recording as text once, and search that (R1, move 2).

**Build next**
- Perceptual hashing, a short fingerprint per frame so near-identical takes match, hand-rolled on canvas (R1, section 5).
- State mirrored to the small server once it holds keys properly (ADR 011). Raw footage does not go.

**Frontier**
- Multimodal embeddings, to search by look and sound across the library (R1). Early: it sends frames or sound out, which is not ruled, and the browser models are UNVERIFIED (R1).

Rejected: ffmpeg in WebAssembly for file work, for its reported 2 GB ceiling (R2). One JSON document, because every save rewrites all of it.

**Search.** By words: `terms` holds each lowercased word with its time. A query must match all its words inside one asset. By meaning: transcripts are cut into chunks of about 60 words on sentence ends, each chunk gets a vector, and the query vector returns the 20 closest. Word hits list first, then meaning hits not already shown. With no model downloaded, the screen says "Search by meaning is not set up on this machine" and word search still works.

**Deduplication.** Exact: `files.sha256`. Two assets with the same hash share one `where_key`. Near: two transcripts whose chunk vectors match at 0.92 or above across 80 percent of chunks are flagged as likely the same take. Nothing is merged or removed by a machine.

**Backup and restore.** Format `MOBREC-LIBRARY-2`: the database file, then every file with its hash in the index. Restore order: unpack into a staging area, check every hash, open the database, count rows, then swap. The old library is kept until he confirms. A failed check changes nothing.

## 7. What the persona and the lookbook control here
The graph stores both as versioned rows and reads no field for behaviour. `pieces.persona_rev` enters `params`, so changing persona marks every asset that read it as out of date.

## 8. Build steps by stage
**Prototype**
1. Add `events` beside the old logs and write both. Done: `p.history` can be rebuilt from `events` for the smoke piece.
2. Fix restore to stage, verify, swap. Done: a file cut short leaves the library untouched.
3. Move files to the private disk area with `sha256`. Done: a 10 minute take reads back byte for byte.

**Demo**
4. AssetStore with `from` and `sig`. Migrate `outs`, `cuts`, `captions`, `clips` first. Done: kick back to Edit leaves the transcript current.
5. Tables, and the Migrator. Done: counts match the version 2 document, which is kept as `kv/state.v2`.
6. `terms`, chunks and vectors. Done: a phrase he said is found with its time.

**MVP**
7. Dedup flags.
8. A real restore on his machine, logged.

**Migration map.** `rec` to `recording`. `words` to `transcript`, from the recording, `by` owner when pasted. `cuts` to `cutlist`, from the transcript. `captions` and `chapters` from the transcript. `sound` and `bal` to analysis assets, from the recording. `clips`, `title`, `description`, `tags` from the transcript. `thumbs` from the recording. Each `outs` entry to `render`, from cut list, look, sound plan and captions. `history`, `changes` and `release` to `events`.

## 9. Acceptance tests
- Unit: `staleFrom(cutlist)` returns captions, clips and renders, never the recording.
- Unit: same inputs, same `sig` after a reload.
- Smoke: kick back, rerun, and no asset is deleted.
- His: restore last month's backup file on a second browser profile and play a piece.

## 10. KPIs this module owns
Takes lost. Restore proven. It is also the source every other KPI is read from, through `events`.

## 11. Risks, and decisions that are his
| Risk | Answer |
| --- | --- |
| Site data cleared | Persistent storage asked for, backup reminder, screen shows last backup date |
| sqlite-vec changes before version 1 | Vectors can be rebuilt from `chunks` |
| Quota fills | Screen shows used and free. Capture refuses to start under 2 GB free |

His decisions:
- **Where backups go.** Example: a file he saves by hand each week, or a copy to his own storage.
- **Whether state mirrors to the server.** Example: text state only, footage stays.
- **Meaning search model download.** Example: fetched on first search, or only when he says so.
