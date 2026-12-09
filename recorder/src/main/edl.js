'use strict';
// ADR-002: Edit Decision List (EDL) — timeline cuts and timestamp remapping.
// Manages edl_entries rows; provides remapTimestamp() for caption/chapter sync.

const db = require('./db/sqlite');

/**
 * Subtract cuts from already-kept source segments, composing on top of previous edits.
 * Each cut is a {start_ms, end_ms} in source-timeline coordinates; the segments are
 * the ranges that survived all prior applyCuts() calls.
 */
function composeCuts(prevEntries, cuts) {
  let remaining = prevEntries.map(e => ({ source_start_ms: e.source_start_ms, source_end_ms: e.source_end_ms }));
  for (const cut of cuts) {
    const next = [];
    for (const seg of remaining) {
      if (cut.end_ms <= seg.source_start_ms || cut.start_ms >= seg.source_end_ms) {
        next.push(seg);
        continue;
      }
      if (cut.start_ms > seg.source_start_ms) next.push({ source_start_ms: seg.source_start_ms, source_end_ms: cut.start_ms });
      if (cut.end_ms < seg.source_end_ms)   next.push({ source_start_ms: cut.end_ms, source_end_ms: seg.source_end_ms });
    }
    remaining = next;
  }
  return remaining;
}

/**
 * Apply a list of cuts to a recording. Each cut removes a [start_ms, end_ms] range.
 * Cuts compose with any previous applyCuts() — running "remove fillers" and then
 * "trim silences" keeps both sets of cuts, not just the last one.
 * Writes edl_entries rows with correct output_start_ms / output_end_ms offsets.
 *
 * @param {string} recordingId
 * @param {number} totalDurationMs  total source duration
 * @param {Array<{start_ms:number, end_ms:number}>} cuts  sorted or unsorted removal ranges
 * @returns {Array<{seq,source_start_ms,source_end_ms,output_start_ms,output_end_ms}>} kept segments
 */
function planCuts(prevEntries,totalDurationMs,cuts){
  if(!Number.isFinite(totalDurationMs)||totalDurationMs<=0)throw Error('Recording duration unavailable');
  if(!Array.isArray(cuts)||cuts.length>10000||!cuts.every(c=>c&&Number.isFinite(c.start_ms)&&Number.isFinite(c.end_ms)&&c.start_ms>=0&&c.end_ms>c.start_ms&&c.end_ms<=totalDurationMs))throw Error('Invalid source cut range');
  if(!cuts.length)return {changed:false,entries:prevEntries};
  const original=prevEntries.length?prevEntries:[{source_start_ms:0,source_end_ms:totalDurationMs}];
  const kept=composeCuts(original,mergeCuts(cuts));
  if(!kept.length)throw Error('Cuts would remove the entire recording');
  const same=kept.length===original.length&&kept.every((s,i)=>s.source_start_ms===original[i].source_start_ms&&s.source_end_ms===original[i].source_end_ms);
  if(same)return {changed:false,entries:prevEntries};
  let cursor=0;
  const entries=kept.map((s,seq)=>{
    const duration=s.source_end_ms-s.source_start_ms;
    const entry={seq,...s,output_start_ms:cursor,output_end_ms:cursor+duration};
    cursor+=duration;return entry;
  });
  return {changed:true,entries};
}

function writeEntries(database,recordingId,entries){
  database.run('DELETE FROM edl_entries WHERE recording_id = ?', [recordingId]);
  for(const entry of entries)database.run(
    'INSERT INTO edl_entries (recording_id,seq,source_start_ms,source_end_ms,output_start_ms,output_end_ms,clip_id) VALUES (?,?,?,?,?,?,?)',
    [recordingId,entry.seq,entry.source_start_ms,entry.source_end_ms,entry.output_start_ms,entry.output_end_ms,entry.clip_id??null]
  );
}
function transaction(database,fn){
  database.exec('BEGIN IMMEDIATE');
  try{const result=fn();database.exec('COMMIT');return result;}
  catch(err){try{database.exec('ROLLBACK');}catch(_){}throw err;}
}
function applyCuts(recordingId,totalDurationMs,cuts,database=db){
  return transaction(database,()=>{
    const prev=loadEdl(recordingId,database);
    const plan=planCuts(prev,totalDurationMs,cuts);
    if(!plan.changed)return prev;
    const next=(database.get('SELECT MAX(revision) AS n FROM edl_undo WHERE recording_id=?',[recordingId]).n??0)+1;
    database.run('INSERT INTO edl_undo VALUES(?,?,?)',[recordingId,next,JSON.stringify(prev)]);
    writeEntries(database,recordingId,plan.entries);
    return plan.entries;
  });
}

/**
 * Remap a source timestamp to its output position using the EDL.
 * Returns null if the timestamp falls inside a cut (removed range).
 *
 * @param {Array<{source_start_ms,source_end_ms,output_start_ms,output_end_ms}>} edlEntries
 * @param {number} sourceMs
 * @returns {number|null}
 */
function remapTimestamp(edlEntries, sourceMs) {
  // The upper bound is exclusive except on the last entry. applyCuts() can
  // emit adjacent kept segments (a zero-length cut between them), so a
  // timestamp sitting exactly on the shared boundary would otherwise match
  // two entries at once — this was the source of a second, independent
  // remap implementation (production.js) disagreeing with this one on
  // exactly that input. Exclusive-except-last makes the match unambiguous
  // while still mapping the recording's final millisecond correctly.
  for (let i = 0; i < edlEntries.length; i++) {
    const entry = edlEntries[i];
    const isLast = i === edlEntries.length - 1;
    const inRange = isLast
      ? sourceMs >= entry.source_start_ms && sourceMs <= entry.source_end_ms
      : sourceMs >= entry.source_start_ms && sourceMs <  entry.source_end_ms;
    if (inRange) {
      const offset = sourceMs - entry.source_start_ms;
      return Math.max(0, entry.output_start_ms + offset);
    }
  }
  return null; // timestamp was cut
}

/**
 * Load the current EDL for a recording from SQLite.
 * @param {string} recordingId
 * @returns {Array}
 */
function loadEdl(recordingId,database=db){
  return database.all('SELECT * FROM edl_entries WHERE recording_id = ? ORDER BY seq',[recordingId]);
}
function canUndo(recordingId,database=db){
  return !!database.get('SELECT revision FROM edl_undo WHERE recording_id=? LIMIT 1',[recordingId]);
}
function undoLastCut(recordingId,database=db){
  return transaction(database,()=>{
    const row=database.get('SELECT revision,snapshot_json FROM edl_undo WHERE recording_id=? ORDER BY revision DESC LIMIT 1',[recordingId]);
    if(!row)throw Error('Nothing to undo');
    const entries=JSON.parse(row.snapshot_json);
    writeEntries(database,recordingId,entries);
    database.run('DELETE FROM edl_undo WHERE recording_id=? AND revision=?',[recordingId,row.revision]);
    return entries;
  });
}

function mergeCuts(cuts) {
  if (!cuts.length) return [];
  const sorted = [...cuts].sort((a, b) => a.start_ms - b.start_ms);
  const out = [{ ...sorted[0] }];
  for (let i = 1; i < sorted.length; i++) {
    const last = out[out.length - 1];
    if (sorted[i].start_ms <= last.end_ms) {
      last.end_ms = Math.max(last.end_ms, sorted[i].end_ms);
    } else {
      out.push({ ...sorted[i] });
    }
  }
  return out;
}

module.exports = { applyCuts, remapTimestamp, loadEdl, canUndo, undoLastCut, _composeCuts: composeCuts, planCuts };
