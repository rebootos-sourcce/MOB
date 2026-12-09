-- v6: explicit sync freshness/completeness per owned post.
CREATE TABLE IF NOT EXISTS studio_comment_sync (
 owner_id TEXT NOT NULL, platform TEXT NOT NULL, account_id TEXT NOT NULL, post_id TEXT NOT NULL,
 attempted_at TEXT NOT NULL, complete INTEGER NOT NULL CHECK(complete IN (0,1)),
 reason TEXT, received_count INTEGER NOT NULL CHECK(received_count>=0),
 last_complete_at TEXT,
 CHECK(complete=0 OR reason IS NULL),
 PRIMARY KEY(owner_id,platform,account_id,post_id),
 FOREIGN KEY(owner_id,platform,account_id,post_id) REFERENCES studio_posts(owner_id,platform,account_id,post_id) ON DELETE CASCADE
);
