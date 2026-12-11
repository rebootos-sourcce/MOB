// R46 / C06 — Offline denial-of-service guard for the rule-grammar adapter.
//
// The adapter accepts up to 6000 characters of arbitrary user text and runs a
// large battery of regular expressions over it. Two properties keep that safe,
// and this test locks both in as regressions-that-would-have-caught-it:
//
//  1. WORK IS BOUNDED BY INPUT LENGTH. generate() rejects anything longer than
//     6000 characters BEFORE the domain-regex sweep runs, so an attacker cannot
//     enlarge the input to enlarge the work. (It also rejects < 4.)
//
//  2. NO CATASTROPHIC BACKTRACKING. Within the 6000-char cap, no adversarial
//     input drives any regex into super-linear (ReDoS) blow-up. The adapter's
//     patterns use bounded gaps ([^.!?]{0,N}) and capped repetitions ({0,6}),
//     not unbounded .* with overlap, so worst-case stays in the low tens of ms.
//
// How (2) is checked cleanly: a catastrophic regex does not return, and a native
// regex match cannot be interrupted in-process (a vm timeout does not stop it),
// so timing it in-process would HANG the suite instead of failing. The
// adversarial battery therefore runs in a CHILD process under a kill-timeout: a
// future pattern edit that turns a lookup into seconds-to-minutes of
// backtracking makes the child exceed the timeout, the child is killed, and the
// assertion goes red — a clean failure, not a hang. The timeout is generous
// (orders of magnitude above the observed worst case) so it never flakes on a
// slow or loaded CI box; it exists to catch the catastrophic class, not a 2×
// drift. The adapter/engine/contract paths are overridable via env so the guard
// can be proven to bite against a deliberately-vulnerable copy.
//
// Synthetic adversarial inputs only. No provider, no network, no personal data.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import vm from 'node:vm';

const ENGINE  =process.env.REDOS_ENGINE  ||fileURLToPath(new URL('../../engine.js',import.meta.url));
const CONTRACT =process.env.REDOS_CONTRACT||fileURLToPath(new URL('./contract.js',import.meta.url));
const ADAPTER =process.env.REDOS_ADAPTER ||fileURLToPath(new URL('./offline-adapter.js',import.meta.url));
const CHILD_TIMEOUT_MS=15000;   // generous: real battery is well under 1s incl. startup

const passed=[];const check=(label,ok)=>{assert.ok(ok,label);passed.push(label)};

// Load the adapter in-process ONLY for the length-gate checks, which use safe
// (non-adversarial) inputs and cannot hang.
const box={module:{exports:{}}};box.exports=box.module.exports;vm.createContext(box);
vm.runInContext(readFileSync(ENGINE,'utf8'),box);
vm.runInContext(readFileSync(CONTRACT,'utf8'),box);
vm.runInContext(readFileSync(ADAPTER,'utf8'),box);
const generate=box.ATUNED_OFFLINE.generate;
const C=box.ATUNED;

// ---- 1) length gate bounds the work, and short-circuits before the sweep ----
for(const n of [6001,50000,500000]){
  let threw=false,msg='';
  const t=process.hrtime.bigint();
  try{generate('a'.repeat(n),C);}catch(e){threw=true;msg=e.message;}
  const ms=Number(process.hrtime.bigint()-t)/1e6;
  check('oversized input ('+n+' chars) is rejected', threw && /6000|characters/i.test(msg));
  // rejection is an O(1) length check, so it is effectively instant — proving the
  // cap runs BEFORE the regex sweep, not after.
  check('oversized input ('+n+' chars) rejected without the sweep (<200ms)', ms<200);
}
let shortThrew=false;try{generate('hi',C);}catch{shortThrew=true;}
check('under-length input is rejected', shortThrew);

// ---- 2) adversarial battery runs in a child under a kill-timeout ------------
const childSrc=`
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const box={module:{exports:{}}};box.exports=box.module.exports;vm.createContext(box);
vm.runInContext(readFileSync(${JSON.stringify(ENGINE)},'utf8'),box);
vm.runInContext(readFileSync(${JSON.stringify(CONTRACT)},'utf8'),box);
vm.runInContext(readFileSync(${JSON.stringify(ADAPTER)},'utf8'),box);
const g=box.ATUNED_OFFLINE.generate, C=box.ATUNED, MAX=6000;
const pad=s=>s.repeat(Math.ceil(MAX/s.length)).slice(0,MAX);
const cases=[
  'a'.repeat(MAX-1)+'!',            // single-char run + non-matching terminator
  pad('sad '), pad('not i am '), pad('i feel '),
  pad('because I feel anxious about work, '),
  pad("i'm going to overdose "), pad('.,;!? \\t'),
  pad('frustrated at myself and '), pad('compare myself with others and '),
  pad('i am not really feeling afraid or '),
  pad('because I worry but however since when of for '),
  pad('kept checking my bank balance '+('x'.repeat(150))+' rent is due. '),
  pad('grieving the loss of my friend who died and '),
];
let worst=0;
for(const input of cases){
  const t=process.hrtime.bigint();
  try{g(input,C);}catch{/* a routing throw is fine; we are timing the work */}
  const ms=Number(process.hrtime.bigint()-t)/1e6; if(ms>worst)worst=ms;
}
const d=process.hrtime.bigint();
for(let i=0;i<1000;i++) box.ATUNED_OFFLINE._imminentSelfHarmIntent(pad("i'm going to jump off the bridge and overdose "));
const detMs=Number(process.hrtime.bigint()-d)/1e6;
console.log(JSON.stringify({ok:true,worstGenerateMs:Number(worst.toFixed(2)),detector1000Ms:Number(detMs.toFixed(2))}));
`;
const dir=mkdtempSync(join(tmpdir(),'atuned-redos-'));
let childReport={};
try{
  const childPath=join(dir,'child.mjs');writeFileSync(childPath,childSrc);
  const r=spawnSync(process.execPath,[childPath],{encoding:'utf8',timeout:CHILD_TIMEOUT_MS});
  const killed = r.signal!=null || (r.error && r.error.code==='ETIMEDOUT');
  check('adversarial battery did not exceed the '+CHILD_TIMEOUT_MS+'ms kill-timeout', !killed);
  check('adversarial battery completed cleanly (exit 0)', r.status===0);
  try{childReport=JSON.parse((r.stdout||'').trim().split('\n').pop()||'{}');}catch{childReport={};}
  check('adversarial battery reported success', childReport.ok===true);
}finally{rmSync(dir,{recursive:true,force:true});}

console.log(JSON.stringify({passed:passed.length,tests:passed,child:childReport,childTimeoutMs:CHILD_TIMEOUT_MS,adapter:ADAPTER,providerCalls:0,mode:'native-adversarial-childproc'},null,2));
