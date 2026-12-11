// ATÜNED Simple Release Generator native Alpha acceptance baseline.
// Node >=22. Known synthetic tests only; no billable or real-provider access.
// Run: node qa-native-runner.mjs [--browser-offline | --browser-real] [--json /tmp/qa.json]
// Browser offline uses mock storage; neither mode authorizes live-model traffic.
import {spawn} from 'node:child_process';
import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
const directory=dirname(fileURLToPath(import.meta.url));
const tests=[
 'test.mjs','benchmark-sweep.mjs','offline-adapter.test.mjs','semantic-gate.test.mjs','duplication-metric.test.mjs','six-phase-regression.test.mjs','crisis-routing.test.mjs',
 'service-cancellation.test.mjs','support-retention.test.mjs','server-cancellation.test.mjs',
 'http-request-guard.test.mjs',
 'provider-gate.test.mjs','receipt-replay.test.mjs',
 'cloudflare-preview.test.mjs',
 'cloudflare-online.test.mjs',
 'library-stale-resume.test.mjs','library-delete-focus.test.mjs',
 'support-ui.test.mjs','library-import-race.test.mjs',
 'export-artifact-cleanliness.test.mjs',
 'accessibility-contract.test.mjs',
 'offline-redos-guard.test.mjs',
 'stem-consistency.test.mjs',
 'legacy-render.test.mjs',
 'reduced-motion-contract.test.mjs',
 'print-contract.test.mjs',
 'provider-mode-failsafe.test.mjs',
  'subject-extraction.test.mjs',
 'provider-consent-ui.test.mjs',
 'generate-ux.test.mjs',
 'one-click-service.test.mjs',
 'request-budget.test.mjs',
 'milestone-progress.test.mjs',
 'marin-option.test.mjs','audiobook-player.test.mjs','voice-service.test.mjs','voice-function.test.mjs','qa-native-runner.test.mjs',
 'scope-secret-audit.mjs','scope-secret-audit.test.mjs'
];
const args=process.argv.slice(2),offline=args.includes('--browser-offline'),online=args.includes('--browser-real');
const reportAt=args.indexOf('--json'),expectAt=args.indexOf('--expect-head');
const expectedHead=expectAt>=0?args[expectAt+1]:null;
const optionFlags=args.filter(x=>x.startsWith('--'));
const repeatedOptions=optionFlags.length!==new Set(optionFlags).size;
if(offline&&online||repeatedOptions||reportAt>=0&&(!args[reportAt+1]||args[reportAt+1].startsWith('--'))||expectAt>=0&&!/^[0-9a-f]{40}$/i.test(expectedHead||'')||args.some((a,i)=>!['--browser-offline','--browser-real','--json','--expect-head','--list','--help'].includes(a)&&!['--json','--expect-head'].includes(args[i-1]))){
 console.error('Usage: node qa-native-runner.mjs [--browser-offline | --browser-real] [--json /tmp/report.json] [--expect-head <40-char-commit>]');process.exit(2);
}
if(args.includes('--list')){console.log(JSON.stringify({tests,browser:'browser-gates.mjs'},null,2));process.exit(0)}
if(args.includes('--help')){console.log('Runs all synthetic native Node tests. Browser is optional. --offline uses mocked storage.');process.exit(0)}
const env={...process.env,ATUNED_ENABLE_LIVE_PROVIDER:'false',OPENAI_API_KEY:''};
function execute(file,flags=[],timeoutMs=75000){return new Promise(resolve=>{
 const stdout=[],stderr=[];let done=false,timedOut=false;
 const t0=Date.now(),child=spawn(process.execPath,[join(directory,file),...flags],{cwd:directory,env,stdio:['ignore','pipe','pipe']});
 const add=(array,chunk)=>{if(array.join('').length<130000)array.push(String(chunk))};
 child.stdout.on('data',b=>add(stdout,b));child.stderr.on('data',b=>add(stderr,b));
 const timer=setTimeout(()=>{timedOut=true;child.kill('SIGKILL')},timeoutMs);
 const finish=(code,signal,error)=>{if(done)return;done=true;clearTimeout(timer);
  const out=stdout.join(''),err=stderr.join('');let reportedChecks=null;
  try{const json=JSON.parse(out);reportedChecks=json.passed??json.count??json.cases??null}catch{}
  resolve({file,flags,pass:!error&&!timedOut&&code===0,exitCode:code,signal,timedOut,error:error??null,
   elapsedMs:Date.now()-t0,reportedChecks,stdoutTail:out.slice(-1200),stderrTail:err.slice(-1200)});
 };
 child.on('error',e=>finish(null,null,String(e)));
 child.on('close',(code,signal)=>finish(code,signal,null));
})}
const sourceDigests={};
for(const file of ['index.html','contract.js','service.mjs','test.mjs','browser-gates.mjs','offline-adapter.js','offline-adapter.test.mjs','narration.mjs','audiobook-player.mjs','benchmark.json']){
 const bytes=await readFile(join(directory,file));
 sourceDigests[file]=createHash('sha256').update(bytes).digest('hex');
}
let head=null;
try{const p=await new Promise(resolve=>{
 const child=spawn('git',['rev-parse','HEAD'],{cwd:directory,stdio:['ignore','pipe','ignore']});
 let output='';child.stdout.on('data',b=>output+=String(b));child.on('error',()=>resolve(null));
 child.on('close',code=>resolve(code===0?output.trim():null));
});head=p}catch{}
const results=[];for(const test of tests)results.push(await execute(test));
let browser=null;
if(offline)browser=await execute('browser-gates.mjs',['--offline'],120000);
if(online)browser=await execute('browser-gates.mjs',[],120000);
const passed=results.filter(r=>r.pass).length,headMatched=expectedHead!==null&&head===expectedHead;
const ok=passed===results.length&&(!browser||browser.pass)&&(expectedHead===null||headMatched);
const report={
 schema:'atuned.simple-release.alpha-native-qa',version:1,generatedAt:new Date().toISOString(),
 commit:head,expectedHead,headVerification:expectedHead===null?'not-requested':headMatched?'matched':'mismatch',
 nativeAcceptanceEvidence:ok&&headMatched?'candidate-tests-only':'not-established',sourceDigests,node:process.version,provider:'disabled',
 status:ok?'pass':'fail',suite:{passed,failed:results.length-passed,tests:results},
 browser:browser?{...browser,mode:offline?'actual-source-offline-mock-storage':'actual-source-localhost-mock-provider'}:{status:'not-run'},
 humanSemanticEvaluation:'not-run',humanUXApproval:'not-run',ownerMvpAcceptance:'not-granted',
 notes:'A passing test suite without --expect-head is not exact-head A1 evidence. Head matching alone is not browser, semantic, security or owner acceptance. No live provider or production permissions.'
};
if(reportAt>=0)await writeFile(args[reportAt+1],JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));if(!ok)process.exitCode=1;
