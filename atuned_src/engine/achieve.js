/* ============================================================
   ACHIEVEMENTS, THE ENGINE HALF. Compass and Achievements, Phases 0 and 1
   of the board module of that name, 6 December.

   THE LOOP IN ONE LINE, the board's: choose a pattern, do its work on days
   you pick, and each finished level lights a mark that never goes dark.

   WHY A MODULE OF ITS OWN, LAST IN THE ENGINE. Everything here reads tables
   other modules define (MARKS in ladder.js, the challenge rows in
   practice.js, the crosswalk in engine/data/crosswalk.js), and it adds to
   the export contract with Object.assign after export.js has written it,
   so nothing here edits the contract's own literal. The points ledger is a
   separate module with a separate field (engine/progress.js, p.progress)
   and a separate seat; nothing in this file pays or counts a point.

   Pure, host free, and the caller passes the moment.
   ============================================================ */
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{
 XW_LABELS:XW_LABELS, XW_RESEARCH:XW_RESEARCH, xwRows:xwRows, xwOf:xwOf, xwIsChallenge:xwIsChallenge,
 xwSabId:xwSabId, xwFetterId:xwFetterId, xwStationId:xwStationId, xwStationKeys:xwStationKeys,
 /* two source tables the crosswalk reads that the contract never carried,
    so a headless check had no route to compare against them */
 CHALLENGE:CHALLENGE, BECOMING_SAME:BECOMING_SAME,
 /* the level table, engine/practice.js (ca-01), and the hover text a gate
    holds to it */
 CHAL_RULES:CHAL_RULES, CHAL_RULE:CHAL_RULE, chalAt:chalAt, chalLevelOfDays:chalLevelOfDays,
 UNPACK_BASE:UNPACK_BASE});
