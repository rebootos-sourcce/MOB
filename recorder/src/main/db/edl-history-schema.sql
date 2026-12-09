-- v7: persistent, transactional EDL undo history.
CREATE TABLE IF NOT EXISTS edl_undo (
 recording_id TEXT NOT NULL REFERENCES recordings(id) ON DELETE CASCADE,
 revision INTEGER NOT NULL CHECK(revision>0),
 snapshot_json TEXT NOT NULL,
 PRIMARY KEY(recording_id,revision)
);
