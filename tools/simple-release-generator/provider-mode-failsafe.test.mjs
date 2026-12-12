// R51 / A5 (C06·C08) — Provider mode-selection fail-safe for the app source.
//
// check() decides whether the app will ever offer to send a person's story to a
// network provider. It is the load-bearing privacy gate, and it is designed to
// fail safe three ways: (1) the offline build (globalThis.ATUNED_OFFLINE) forces
// live=false, hides the consent control, and never probes the network; (2) a
// file: origin never calls /api/status; (3) over http it goes live ONLY when
// /api/status returns ok AND configured===true, and any network error or
// non-ok response leaves it offline. Whenever it is not live, the consent row is
// hidden and the checkbox is forced unchecked.
//
// provider-consent-ui.test.mjs covers the consent control and the post() guard,
// but nothing executed check() itself, so a regression that dropped the offline
// guard, probed on file:, or went live without confirming configured===true
// would ship silently and start offering to transmit stories. R47 audited this
// path (no defect); per the standing rule this locks the verified behaviour with
// a committed, proven-to-bite test rather than manufacturing a change.
//
// Executes the real check() source sliced from index.html against mocked
// globalThis.ATUNED_OFFLINE, location, fetch and DOM accessors. Synthetic; no
// real provider, no real network. Adds assertions; changes nothing.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const passed=[];const check=(label,ok)=>{assert.ok(ok,label);passed.push(label)};

// --- slice the real check() source (without its trailing auto-call) ----------
const s=html.indexOf('async function check(){');
const term=html.indexOf('}check();',s);
assert.ok(s>=0&&term>s,'check() source located in index.html');
const checkSrc=html.slice(s,term+1);
// sanity: the three fail-safe conditions are present in the real source
check('check() has the offline-build early return', /if\(globalThis\.ATUNED_OFFLINE\)\{live=false;/.test(checkSrc));
check('check() skips the status probe on a file: origin', /location\.protocol!=='file:'/.test(checkSrc));
check('check() requires configured===true to go live', /live=r\.ok&&j\.configured===true/.test(checkSrc));

// A runner that executes the real check() with injected globals and reports the
// resulting mode. live initialises false, exactly as the module scope does.
const makeRunner=()=>new Function('$','location','fetch',
  'let live=false;'+checkSrc+'return check().then(()=>live);');

// Run one scenario; returns {live, rowHidden, consentChecked, fetched}.
async function run({offline=false,protocol='https:',status}){
  const row={hidden:false};const consent={checked:true}; // start shown+checked to prove forcing-off
  const $=id=>id==='provider-consent-row'?row:id==='provider-consent'?consent:{};
  let fetched=false;
  const fetch=async()=>{fetched=true;
    if(!status)throw new Error('network down');
    return {ok:status.ok!==false,json:async()=>({configured:status.configured})};};
  if(offline)globalThis.ATUNED_OFFLINE=true; else delete globalThis.ATUNED_OFFLINE;
  try{
    const live=await makeRunner()($,{protocol},fetch);
    return {live,rowHidden:row.hidden,consentChecked:consent.checked,fetched};
  } finally { delete globalThis.ATUNED_OFFLINE; }
}

// 1) Offline build: forced offline, consent hidden+unchecked, network never touched.
//    (a configured provider is offered on fetch, so dropping the guard would bite.)
const off=await run({offline:true,protocol:'https:',status:{ok:true,configured:true}});
check('offline build forces live=false', off.live===false);
check('offline build hides the consent row', off.rowHidden===true);
check('offline build unchecks consent', off.consentChecked===false);
check('offline build never probes the network', off.fetched===false);

// 2) file: origin: never probes, stays offline, consent hidden+unchecked.
const file=await run({protocol:'file:',status:{ok:true,configured:true}});
check('file: origin never probes /api/status', file.fetched===false);
check('file: origin stays offline', file.live===false);
check('file: origin hides consent', file.rowHidden===true&&file.consentChecked===false);

// 3) http + configured provider: goes live, consent shown, consent not forced off.
const liveOk=await run({protocol:'https:',status:{ok:true,configured:true}});
check('configured provider over http goes live', liveOk.live===true);
check('live mode shows the consent row', liveOk.rowHidden===false);
check('live mode leaves an existing consent choice intact', liveOk.consentChecked===true);

// 4) http + configured:false: stays offline, consent hidden+unchecked.
const unconf=await run({protocol:'https:',status:{ok:true,configured:false}});
check('an unconfigured endpoint stays offline', unconf.live===false);
check('an unconfigured endpoint hides+unchecks consent', unconf.rowHidden===true&&unconf.consentChecked===false);

// 5) http + network error: catch leaves it offline.
const neterr=await run({protocol:'https:',status:undefined});
check('a status probe network error stays offline', neterr.live===false&&neterr.rowHidden===true);

// 6) http + non-ok response (configured:true but r.ok false): stays offline.
const notok=await run({protocol:'https:',status:{ok:false,configured:true}});
check('a non-ok status response stays offline', notok.live===false&&notok.rowHidden===true);

console.log(JSON.stringify({passed:passed.length,tests:passed,
  providerCalls:0,mode:'native-executed-source'},null,2));
