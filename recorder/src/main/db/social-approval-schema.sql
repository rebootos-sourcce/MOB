-- v5: immutable approved reply payloads for the local outbox.
-- This is a local persistence contract, not provider authorization.
CREATE TABLE IF NOT EXISTS studio_approved_replies (
 owner_id TEXT NOT NULL, platform TEXT NOT NULL, account_id TEXT NOT NULL,
 intent_id TEXT NOT NULL, draft_id TEXT NOT NULL, version INTEGER NOT NULL CHECK(version>0),
 post_id TEXT NOT NULL, comment_id TEXT NOT NULL, payload_json TEXT NOT NULL,
 approved_at TEXT NOT NULL, expires_at TEXT NOT NULL,
 PRIMARY KEY(owner_id,platform,account_id,intent_id),
 UNIQUE(owner_id,platform,account_id,draft_id,version),
 FOREIGN KEY(owner_id,platform,account_id,intent_id) REFERENCES studio_outbox(owner_id,platform,account_id,intent_id) ON DELETE CASCADE
);
