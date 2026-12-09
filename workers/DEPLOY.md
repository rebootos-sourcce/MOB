# Atune Studio Worker — isolated staging only

Do not use the legacy shared JWT key or deploy this branch over existing production data. The current Worker uses per-device HMAC keys, namespaced R2 object keys and owner-scoped Durable Object job names. Existing objects and signed links require explicit migration/retirement. No live environment was provisioned by this development work.

## Local qualification
From workers/ install the existing Wrangler development dependency and run node scripts/local-qualification.mjs on Linux. It creates a temporary local-only configuration, random fixture keys, ephemeral local R2/DO storage and a loopback runtime. It does not use any production credential or deploy. CI executes the same script. The desktop client enforces HTTPS, so this test exercises Worker HTTP boundaries directly, not desktop-to-cloud TLS. The Worker toolchain has no committed lockfile yet; record its resolved version in release evidence.

## Approved staging procedure (requires owner authorization)
1. Confirm a separate staging Worker name, a distinct nonproduction R2 bucket and separate Durable Object namespace. Use an explicit staging config; never run an unqualified default deploy. Disable any public bucket endpoint and approve retention/cleanup, logs, usage budget and migration.
2. Provision DEVICE_SIGNING_KEYS_JSON as a Worker secret mapping each authorized device ID to a different cryptographically random secret of at least 32 characters. Provision a separate UPLOAD_SIGNING_SECRET. Never commit or log secrets. Use approved per-device enrollment only; the old JWT_SIGNING_SECRET is not accepted.
3. Configure short upload/share TTLs and verify the exact Worker version and bindings before deploying to the isolated staging target. Approval is separate from this guide.
4. Configure each desktop with the approved staging HTTPS origin and ONLY its own per-device key, stored through OS-backed credential storage. Do not share credentials in chat, commit them or use plaintext fallback.
5. Upload a synthetic ready rendered recording (32 MiB max). Request /presign using a signed device token and local rec-...mp4 or rec-...webm key, exact MIME, bytes and SHA-256. Verify checksum-bound receipt, exact retry and different payload conflict. Queue and read status; validate cross-device denial, tampered links, expiry and missing object. A signed share link is a bearer URL, not private to an authenticated account.
6. Revoke one enrolled device and confirm new requests fail. Existing signed links remain usable until expiry; this is a known limitation. Confirm no sensitive content or credentials in operational logs.
7. Record exact commit, Worker version, distinct binding IDs, device test IDs, evidence and independent reviewer. Remove only disposable staging fixtures under approved retention/cleanup procedure. Do not remove production objects.

No large-file resumable transfer, automatic enrollment lifecycle, public release, or live provider qualification is claimed. Remote staging and owner approval remain outstanding.
