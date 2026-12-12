# ATÜNED Simple Release Generator — isolated Cloudflare Pages test deployment

Version 1 · 2026-12-09 · Repository: rebootos-sourcce/MOB
Source branch: \`release/simple-generator-demo-mvp-20261208\`
Scope: \`tools/simple-release-generator/\` only. Owner/Claude merges; do not touch main, the existing ATÜNED site, or the separate Attention Studio project.

## What is testable
The static test URL runs the **latest committed standalone interface**: story entry and one Generate button, existing saved practices via Library, 4×50 chapters, manual progress, pair editing/undo, opt-in browser local library, dark/light layout and portable HTML/JSON. It is **not** a connected live-AI demo; pressing Generate currently gives a short inline message that generation is unavailable. Cloudflare Pages will not run the localhost-only \`server.mjs\`. The interface must show no legacy Standalone/interpretation-import panel; the AI consent checkbox should be hidden. Import only synthetic/test content. No Marin voice provider is enabled.

The build bundles **exactly five** files: \`index.html\`, \`_headers\`, \`robots.txt\`, \`404.html\`, \`build-info.json\`. It does not upload \`server.mjs\`, source test files, README documents, private files or environment variables. Headers hash-lock the current inline scripts and restrict network requests. \`build-info.json\` records the exact source commit (Cloudflare's \`CF_PAGES_COMMIT_SHA\`) and HTML SHA-256.

## Preferred: one-time GitHub → Cloudflare Pages setup
1. Sign in to https://dash.cloudflare.com/ → **Workers & Pages** → create a **new Pages project** → **Connect to Git**. Select GitHub repository \`rebootos-sourcce/MOB\`. Do **not** reuse or reconfigure an existing ATÜNED/Attention Studio production deployment.
2. Choose a distinct test-only project name, e.g. \`atuned-release-alpha-preview\` if Cloudflare offers it. This separate project's host name is assigned by Cloudflare; do not assume a URL before the first successful deployment.
3. For this **isolated test-only project**, choose production branch \`release/simple-generator-demo-mvp-20261208\`. That makes the project's \`*.pages.dev\` root point to this test branch, without merging into the repository's \`main\` or deploying the existing ATÜNED production app. Do not attach a production custom domain.
4. Framework preset: **None**. Root directory: repository root (\`/\`). Build command: \`node tools/simple-release-generator/build-cloudflare-preview.mjs\`. Build output directory: \`tools/simple-release-generator/.cloudflare-preview\`. Do not set \`OPENAI_API_KEY\`, \`ATUNED_ENABLE_LIVE_PROVIDER\` or other model credentials. Use Cloudflare's standard Node build environment.
5. Deploy and inspect the **actual URL shown** in Cloudflare → Deployments. Once linked, commits to this selected branch automatically rebuild this isolated test-only site (assuming branch builds remain enabled).
6. Verify \`https://<actual-cloudflare-host>/build-info.json\` and compare \`commit\` to the latest branch commit in GitHub; verify \`aiBackendEnabled:false\`. Check the site itself renders and the browser can save and reopen a synthetic practice. Do not claim visual/mobile/accessibility signoff merely because the deployment is successful.
7. **Access:** Pages URLs are public unless separately protected. Keep this synthetic-only or configure Cloudflare Zero Trust Access for the site's actual host if testing with a private team. \`robots.txt\` and \`noindex\` do not restrict access; they are crawler instructions only. Cloudflare's preview-only Access policy may not cover a test project's production-alias URL; verify your exact hostname policy.

## Alternative: direct upload
From a real repository checkout:
\`\`\`sh
git checkout release/simple-generator-demo-mvp-20261208
node tools/simple-release-generator/build-cloudflare-preview.mjs
\`\`\`
Upload **only the contents** of \`tools/simple-release-generator/.cloudflare-preview\` through a dedicated Cloudflare Pages direct-upload project, not the repository root and not \`tools/simple-release-generator\` itself. Direct uploads are manual snapshots, unlike Git-linked branch rebuilds.

## Exact acceptance checks after deployment
- \`/build-info.json\` has a 40-character commit matching the branch; site source comes from that deployment.
- Home renders on phone and desktop; dark/light; no console uncaught errors; responsive four-channel compass after synthetic 200-line import.
- The hero shows only the main question and Generate. On this unconnected static preview, pressing Generate shows inline backend-unavailable feedback and never opens an interpretation-import panel or fabricates output.
- Manual progress is distinct from reading position; local Save/Resume/Delete works under the chosen browser origin; HTML and JSON round trips work.
- \`/api/analyze\` must **not** behave as a live AI endpoint on the static site. Check that secrets/server code were not published.
- Cloudflare's live URL and actual screenshot/QA results must be recorded in \`TEST_RESULTS.json\` only after independently observed; until then A1/A2/A3 remain OPEN.

## To test connected AI later (not part of this deploy)
Requires separate owner approval and integration: Cloudflare Workers/Pages Functions or a private authenticated backend, secret binding rather than browser key, reliable rate/cost limits, server-validated consent and retention, safety/support routing, independent threat and model-quality review, and beta/owner go/no-go. Do not copy \`server.mjs\` into a public Pages Functions directory: it uses local Node HTTP binding and has no public user authentication.

## Responsibility and release boundary
Builder may commit the preview packaging on the branch and record proof. The Cloudflare account owner must connect GitHub and approve deployment/access in Cloudflare. No existing production site, secret, DNS or main branch is modified by packaging. Owner/Claude retains merge authority. This is an *offline Alpha preview*, not production acceptance or clinical validation.

## Critical distinction after Round 34 UI revision
This Cloudflare Pages setup is static-only. The previous copy/paste interpretation workflow has been removed at product-owner request. Until an authenticated, cost-limited backend is approved and added, the UI is a visual/Library preview, **not a functioning new release generator**. Do not label it a working one-click AI Alpha or enter sensitive personal stories assuming they are processed securely. Connected mode uses the separate `/api/generate-draft` endpoint in the standalone localhost service; it is not hosted by the current Pages build.
