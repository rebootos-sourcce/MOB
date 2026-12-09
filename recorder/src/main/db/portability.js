'use strict';
// Task #75: no way to get data out of the app, or move it to a new
// machine. The database holds everything that isn't the video file itself —
// transcripts, words, segments, EDL cuts, production packages, distribution
// history — so export/import here is both a backup format and the
// migration path.

const db = require('./sqlite');

const {TABLE_ORDER,importMetadata}=require('./import-metadata');

const BUNDLE_VERSION = 1;

function exportAll() {
  const tables = {};
  for (const name of TABLE_ORDER) tables[name] = db.all(`SELECT * FROM ${name}`);
  return { kind: 'mob-library-export', version: BUNDLE_VERSION, exportedAt: new Date().toISOString(), tables };
}

/** Exports one recording's full derived data — everything about it except the video bytes. */
function exportRecording(recordingId) {
  const recording = db.get('SELECT * FROM recordings WHERE id = ?', [recordingId]);
  if (!recording) throw new Error('Recording not found: ' + recordingId);

  const transcript = db.get(
    'SELECT * FROM transcripts WHERE recording_id = ? ORDER BY created_at DESC LIMIT 1',
    [recordingId]
  );
  const transcriptId = transcript ? transcript.id : null;

  const tables = {
    recordings: [recording],
    transcripts: transcript ? [transcript] : [],
    words: transcriptId ? db.all('SELECT * FROM words WHERE transcript_id = ?', [transcriptId]) : [],
    segments: transcriptId ? db.all('SELECT * FROM segments WHERE transcript_id = ?', [transcriptId]) : [],
    edl_entries: db.all('SELECT * FROM edl_entries WHERE recording_id = ?', [recordingId]),
    markers: db.all('SELECT * FROM markers WHERE recording_id = ?', [recordingId]),
    metadata_tags: db.all('SELECT * FROM metadata_tags WHERE recording_id = ?', [recordingId]),
    production_packages: db.all('SELECT * FROM production_packages WHERE recording_id = ?', [recordingId]),
    distributions: db.all('SELECT * FROM distributions WHERE recording_id = ?', [recordingId]),
    clips: db.all('SELECT * FROM clips WHERE recording_id = ?', [recordingId]),
  };

  return { kind: 'mob-recording-export', version: BUNDLE_VERSION, exportedAt: new Date().toISOString(), recordingId, tables };
}

/**
 * Imports an exported bundle (whole-library or single-recording — same
 * table shape either way). A row whose primary key already exists locally
 * is skipped, never overwritten: re-importing the same bundle is a no-op
 * instead of a duplicate-key crash, and an older import can never clobber
 * newer local data. One bad/incompatible row is logged and skipped rather
 * than aborting the whole import.
 * @returns {{inserted: Record<string,number>, skipped: Record<string,number>}}
 */
function importBundle(bundle) { return importMetadata(db,bundle); }

module.exports = { exportAll, exportRecording, importBundle };
