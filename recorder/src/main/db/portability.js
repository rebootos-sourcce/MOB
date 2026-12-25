'use strict';
// Task #75: no way to get data out of the app, or move it to a new
// machine. The database holds everything that isn't the video file itself —
// transcripts, words, segments, EDL cuts, production packages, distribution
// history — so export/import here is both a backup format and the
// migration path.

const db = require('./sqlite');

// Dependency order matters on import: a row referencing a recording_id,
// transcript_id, clip_id or package_id must be inserted after the row it
// references. Foreign keys are enforced, so a child inserted before its
// parent is rejected — clips used to be last here, which silently dropped
// every edl_entries/production_packages/distributions row that pointed at
// a clip.
const TABLE_ORDER = [
  'recordings', 'clips', 'transcripts', 'words', 'segments',
  'edl_entries', 'metadata_tags', 'markers', 'production_packages', 'distributions',
];

// Tables whose `id` is a machine-local AUTOINCREMENT counter rather than a
// UUID, mapped to the [table, column] of the row that owns them. Their ids
// mean nothing on another machine (every library's words start at 1), so
// "does this id already exist locally" can't decide whether such a row has
// been imported before — the owning recording/transcript decides instead.
const AUTO_ID_PARENT = {
  words: ['transcripts', 'transcript_id'],
  segments: ['transcripts', 'transcript_id'],
  edl_entries: ['recordings', 'recording_id'],
  metadata_tags: ['recordings', 'recording_id'],
  markers: ['recordings', 'recording_id'],
};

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
    metadata_tags: db.all('SELECT * FROM metadata_tags WHERE recording_id = ?', [recordingId]),
    markers: db.all('SELECT * FROM markers WHERE recording_id = ?', [recordingId]),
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
 *
 * Rows of the AUTO_ID_PARENT tables (words, segments, EDL entries, tags,
 * markers) have no portable key of their own: they are skipped when the
 * recording/transcript they belong to was already in this library before
 * the import started, and otherwise inserted under a fresh local id.
 * @returns {{inserted: Record<string,number>, skipped: Record<string,number>}}
 */
function importBundle(bundle) {
  if (!bundle || typeof bundle !== 'object' || !bundle.tables || !String(bundle.kind || '').startsWith('mob-')) {
    throw new Error('Not a recognized MOB export file');
  }
  const inserted = {};
  const skipped = {};
  // Snapshot of what was here before this import touched anything.
  const preExisting = {
    recordings: new Set(db.all('SELECT id FROM recordings').map(r => r.id)),
    transcripts: new Set(db.all('SELECT id FROM transcripts').map(r => r.id)),
  };

  for (const name of TABLE_ORDER) {
    const rows = bundle.tables[name];
    inserted[name] = 0;
    skipped[name] = 0;
    if (!Array.isArray(rows) || !rows.length) continue;

    for (const row of rows) {
      try {
        let cols = Object.keys(row);
        const parent = AUTO_ID_PARENT[name];
        if (parent) {
          if (preExisting[parent[0]].has(row[parent[1]])) {
            skipped[name]++;
            continue;
          }
          cols = cols.filter(c => c !== 'id');
        } else if (cols.includes('id') && db.get(`SELECT id FROM ${name} WHERE id = ?`, [row.id])) {
          skipped[name]++;
          continue;
        }
        const placeholders = cols.map(() => '?').join(', ');
        db.run(`INSERT INTO ${name} (${cols.join(', ')}) VALUES (${placeholders})`, cols.map(c => row[c]));
        inserted[name]++;
      } catch (err) {
        console.error(`[mob] import: skipped a ${name} row:`, err.message);
        skipped[name]++;
      }
    }
  }
  return { inserted, skipped };
}

module.exports = { exportAll, exportRecording, importBundle };
