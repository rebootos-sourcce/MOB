# Online voice (Marin) — what's built, and the one step that only the account owner can do

Date: 2026-12-11 · Branch: `release/simple-generator-demo-mvp-20261208` · Scope: `tools/simple-release-generator/`

## Why the live URL has no audio today
The deployed site (`*.pages.dev`) is the **offline static build** (`build-cloudflare-preview.mjs`). By design its
CSP is `connect-src 'none'` and it has no backend, so the page physically cannot reach a voice service. The only
Marin thing there is a local script-preview. That build is unchanged and still safe.

## What this change adds (built, tested, pushed)
A **second, online build** that makes Marin actually speak, without weakening the offline one.

- `functions/api/voice.js` — the voice backend. Wraps the tested `voice-service.mjs` (NOT `server.mjs`, which is
  localhost-only and must not be published). Key stays server-side; same-origin only; server-validated consent;
  per-request 600-char cap; de-identified request (no account, email, or name ever sent to the provider).
- `build-cloudflare-online.mjs` — emits `.cloudflare-online/` with the app, a self-contained `_worker.js` derived
  from the tested sources, and a CSP that opens exactly two things: `connect-src 'self'` (call its own `/api/voice`)
  and `media-src blob:` (play the returned audio). Everything else stays as locked as the offline build.
- `index.html` — a **▶ Listen with Marin** control on the result screen. It appears only when the backend answers;
  one-time consent is remembered; after that, press and it plays. Text is still generated on the device offline;
  only audio leaves.
- Tests: `voice-function.test.mjs` (23 checks, mocked provider, zero live calls) and `cloudflare-online.test.mjs`
  (deploy-artifact safety). Full native suite stays green (40/40).

## The one step only the Cloudflare account owner can do
Code can't set your secret or deploy to your account. In the Cloudflare Pages project for this site, make this
one-time change, then a push to the branch auto-rebuilds:

1. **Build command:** `node tools/simple-release-generator/build-cloudflare-online.mjs`
2. **Build output directory:** `tools/simple-release-generator/.cloudflare-online`
3. **Environment variable (Production, encrypted):** `OPENAI_API_KEY` = your OpenAI key.
4. **Optional, recommended for a public URL:**
   - bind a **KV namespace** as `VOICE_BUDGET` to enforce a daily character cap (`VOICE_DAILY_CHARS`, default 20000);
   - add a Cloudflare **rate-limit rule** on `/api/voice` — the demo has no accounts yet, so these bound the cost of
     a public endpoint. Proper per-account budgeting is the Atüned backend's job and closes this fully.
   - `OPENAI_TTS_MODEL` (default `gpt-4o-mini-tts`) if the model id changes.

## Verify after deploy
- `https://<host>/build-info.json` → `"mode":"online-marin-voice"`, `"aiBackendEnabled":true`.
- `GET https://<host>/api/voice` → `{"configured":true,...}`.
- Generate a practice → open **Marin narration** → **▶ Listen with Marin** → allow once → Marin speaks.

## Rollback
Point the build command back to `build-cloudflare-preview.mjs` and output to `.cloudflare-preview`. The offline
build returns, audio disappears, nothing else changes.
