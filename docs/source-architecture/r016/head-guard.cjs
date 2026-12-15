#!/usr/bin/env node
'use strict';
// Read-only preflight for a separately approved architecture integration run.
// This guard does not replace explicit scoped leases, native tests, or independent review.
const cp = require('node:child_process');
const fs = require('node:fs');
function git(...args) { return cp.execFileSync('git', args, {encoding:'utf8', stdio:['ignore','pipe','pipe']}).trim(); }
function fail(message) { console.error('HEAD_GUARD_REFUSED: '+message); process.exitCode=1; }
function run(argv) {
  if(argv.length!==1 || !/^[0-9a-f]{40}$/.test(argv[0])) return fail('supply exactly one reviewed full 40-character commit SHA');
  const expected=argv[0];
  try {
    const root=git('rev-parse','--show-toplevel');
    process.chdir(root);
    if(git('branch','--show-current')!=='source/architecture-consolidation-20261215') return fail('wrong branch');
    if(git('status','--porcelain','--untracked-files=all')) return fail('dirty worktree');
    const actual=git('rev-parse','HEAD');
    if(actual!==expected) return fail('unreviewed HEAD: expected '+expected+' actual '+actual);
    if(!fs.existsSync('docs/source-architecture/r009/native-gate.sh')) return fail('native gate absent');
    console.log('HEAD_GUARD_OK '+actual+' (read-only; does not grant file leases or authorize application)');
  } catch(e) { fail('git preflight unavailable: '+String(e.message).slice(0,160)); }
}
run(process.argv.slice(2));
