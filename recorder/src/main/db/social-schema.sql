-- Atune Studio local social read-model and outbox foundation, v4.
-- No provider tokens or secrets stored in these tables. A trusted server
-- identity and authorization layer is still required before remote actions.
CREATE TABLE IF NOT EXISTS studio_accounts (
 owner_id TEXT NOT NULL, platform TEXT NOT NULL CHECK(platform IN ('youtube','instagram','facebook','linkedin','tiktok','x')),
 account_id TEXT NOT NULL, display_name TEXT NOT NULL DEFAULT '',
 status TEXT NOT NULL DEFAULT 'unverified' CHECK(status IN ('unverified','connected','revoked','disconnected')),
 capabilities_json TEXT NOT NULL DEFAULT '{}', updated_at TEXT NOT NULL,
 PRIMARY KEY(owner_id,platform,account_id)
);
CREATE TABLE IF NOT EXISTS studio_posts (
 owner_id TEXT NOT NULL, platform TEXT NOT NULL, account_id TEXT NOT NULL, post_id TEXT NOT NULL,
 content_id TEXT, content_version TEXT, remote_url TEXT, title TEXT, updated_at TEXT NOT NULL,
 PRIMARY KEY(owner_id,platform,account_id,post_id),
 FOREIGN KEY(owner_id,platform,account_id) REFERENCES studio_accounts(owner_id,platform,account_id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS studio_comments (
 owner_id TEXT NOT NULL, platform TEXT NOT NULL, account_id TEXT NOT NULL, post_id TEXT NOT NULL, comment_id TEXT NOT NULL,
 parent_id TEXT, author_label TEXT, body TEXT NOT NULL DEFAULT '', updated_at TEXT NOT NULL,
 deleted INTEGER NOT NULL DEFAULT 0 CHECK(deleted IN (0,1)), read_state TEXT NOT NULL DEFAULT 'unread' CHECK(read_state IN ('unread','read','archived')),
 CHECK(parent_id IS NULL OR parent_id<>comment_id), CHECK(deleted=0 OR body=''),
 PRIMARY KEY(owner_id,platform,account_id,post_id,comment_id),
 FOREIGN KEY(owner_id,platform,account_id,post_id) REFERENCES studio_posts(owner_id,platform,account_id,post_id) ON DELETE CASCADE
);
-- Parent references may arrive later from paginated provider responses.
-- They are resolved within the same owner/account/post, not globally.
CREATE TABLE IF NOT EXISTS studio_sync_cursors (
 owner_id TEXT NOT NULL, platform TEXT NOT NULL, account_id TEXT NOT NULL, stream TEXT NOT NULL,
 cursor TEXT, updated_at TEXT NOT NULL,
 PRIMARY KEY(owner_id,platform,account_id,stream),
 FOREIGN KEY(owner_id,platform,account_id) REFERENCES studio_accounts(owner_id,platform,account_id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS studio_reply_drafts (
 owner_id TEXT NOT NULL, platform TEXT NOT NULL, account_id TEXT NOT NULL, draft_id TEXT NOT NULL, version INTEGER NOT NULL CHECK(version>0),
 post_id TEXT NOT NULL, comment_id TEXT NOT NULL, body TEXT NOT NULL, updated_at TEXT NOT NULL,
 PRIMARY KEY(owner_id,platform,account_id,draft_id,version),
 FOREIGN KEY(owner_id,platform,account_id,post_id,comment_id) REFERENCES studio_comments(owner_id,platform,account_id,post_id,comment_id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS studio_outbox (
 owner_id TEXT NOT NULL, platform TEXT NOT NULL, account_id TEXT NOT NULL, job_id TEXT NOT NULL, intent_id TEXT NOT NULL,
 operation TEXT NOT NULL CHECK(operation IN ('publish','reply')), payload_digest TEXT NOT NULL,
 approved_at TEXT NOT NULL, state TEXT NOT NULL DEFAULT 'pending' CHECK(state IN ('pending','sending','unknown','sent','failed','canceled')),
 remote_id TEXT, updated_at TEXT NOT NULL,
 PRIMARY KEY(owner_id,platform,account_id,job_id),
 UNIQUE(owner_id,platform,account_id,intent_id),
 FOREIGN KEY(owner_id,platform,account_id) REFERENCES studio_accounts(owner_id,platform,account_id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_studio_comments_inbox ON studio_comments(owner_id,platform,account_id,read_state,updated_at);
CREATE INDEX IF NOT EXISTS idx_studio_outbox_state ON studio_outbox(owner_id,platform,account_id,state);
