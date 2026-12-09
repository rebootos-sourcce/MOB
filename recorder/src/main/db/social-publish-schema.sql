-- v8: exact publication intent, bound to a single account and outbox job.
-- Provider session URLs are secrets and must not be stored here.
CREATE TABLE IF NOT EXISTS studio_approved_publications (
 owner_id TEXT NOT NULL, platform TEXT NOT NULL, account_id TEXT NOT NULL,
 intent_id TEXT NOT NULL, content_id TEXT NOT NULL, content_version TEXT NOT NULL,
 payload_json TEXT NOT NULL, approved_at TEXT NOT NULL, expires_at TEXT NOT NULL,
 PRIMARY KEY(owner_id,platform,account_id,intent_id),
 UNIQUE(owner_id,platform,account_id,content_id,content_version),
 FOREIGN KEY(owner_id,platform,account_id,intent_id) REFERENCES studio_outbox(owner_id,platform,account_id,intent_id) ON DELETE CASCADE
);
