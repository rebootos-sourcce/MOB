# Round 017 — CI correction
R016 lint failed no-unsafe-finally in export-safe.js. Replaced throw-in-finally with explicit restoration on success/failure, retaining both failure causes. Added three tests. R015 isolated and Windows checks passed. R017 CI pending. No gate accepted independently. Next: OAuth transaction and local workflow integration.
