# ADR-011: Where the browser build keeps its data

**Status:** Draft. Level 2 for what is built, level 1 for the rest. Not reviewed by the seats. Not approved by Lance.
**Supersedes for the browser build:** ADR-001 (SQLite in Electron as the single source of truth) and ADR-006.

## Decision for Build 2

- State is one JSON document in IndexedDB, saved after every change. Recordings are stored as files in a second IndexedDB store, keyed by piece.
- The page asks the browser to mark its storage as persistent, so it is not cleared when the disk runs low. The browser may refuse.
- A Build 1 save in localStorage is read once and carried forward.
- Everything stays on his machine. Nothing is uploaded.

## Measured

See `docs/measured-browser-run.md`. The numbers there are read off a run.

## Known limits

- The data lives in one browser on one machine. Clearing site data deletes it. There is no backup or export of the whole library yet.
- A browser's storage allowance depends on free disk space. The Library screen shows what is used.
- A recording is held in memory while it is being made. Very long takes need writing to disk as they go. Not built.

## Next, not built

- Move the relational schema across with sql.js, with the new tables ADR-010 lists, so the tested desktop queries can cross with it.
- A full export and import, with a test, replacing `portability.js`.
- Sync to his own storage through the small server, once it holds keys properly.
