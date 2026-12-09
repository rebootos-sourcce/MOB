# Meta / LinkedIn read-adapter qualification (Round 059)

Developer-only injected transport, never enabled through IPC. No live provider calls or writes. Trusted caller must establish actual token/account authorization, granted scopes, explicit supported version and role before construction. Facebook checks Page token identity and post author; Instagram checks owned-media membership, using Instagram Login transport; LinkedIn checks organization author and parent-comment identity. Read-only fixtures cover nested comments, quota, scope rejection and safe cursor reconstruction. This is a partial adapter implementation, not qualified native publishing or reply capability.

Official references reviewed December 9, 2026:
- https://developers.facebook.com/docs/graph-api/reference/pagepost/comments/
- https://developers.facebook.com/docs/graph-api/reference/object/comments/
- https://developers.facebook.com/docs/instagram/platform/instagram-api/changelog/
- https://developers.facebook.com/docs/graph-api/reference/shadow-ig-user/media/
- https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/posts-api?view=li-lms-2026-08
- https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/comments-api?view=li-lms-2026-10

Remaining: confirm supported Meta/LinkedIn versions and actual app approvals; OAuth/token verification, real rate-limit and edit reconciliation, signed webhook delivery, separate durable approved publication/reply adapters, live owned-channel qualification. Meta comment timestamps may not expose edit version; conflicts cannot safely imply deletion or ordering. No scrape fallback.
