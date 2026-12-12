// Native Node QA-runner integration tests. All files and provider keys are synthetic.
// Run: node tools/simple-release-generator/qa-native-runner.test.mjs
import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,readFileSync,rmSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
const here=fileURLToPath(new URL('.',import.meta.url));
const original=readFileSync(new URL('./qa-native-runner.mjs',import.meta.url),'utf8');
const match=original.match(/const tests=\[([\s\S]*?)\];/);
assert.ok(match,'native runner test list must be visible');
const testFiles=[...match[1].matchAll(/'([^']+\.mjs)'/g)].map(m=>m[1]);
assert.ok(testFiles.length>=10);
const folder=mkdtempSync(join(tmpdir(),'atuned-native-qa-selftest-'));
const digestMatch=original.match(/for\(const file of \[([^\]]+)\]\)\{/);
assert.ok(digestMatch,'native runner source digest list must be visible');
const names=[...digestMatch[1].matchAll(/'([^']+)'/g)].map(m=>m[1]);
const required=['index.html','contract.js','service.mjs','test.mjs','browser-gates.mjs'];
assert.ok(required.every(name=>names.includes(name)),'baseline digests must remain present');
const passed=[];
const check=(name,value)=>{assert.ok(value,name);passed.push(name)};
try{
 writeFileSync(join(folder,'qa-native-runner.mjs'),original);
 for(const f of names)writeFileSync(join(folder,f),'synthetic '+f);
 for(const f of testFiles)writeFileSync(join(folder,f),
   "if(process.env.OPENAI_API_KEY||process.env.ATUNED_ENABLE_LIVE_PROVIDER!=='false')process.exit(91);console.log(JSON.stringify({passed:3}));\n");
 writeFileSync(join(folder,'browser-gates.mjs'),
   "if(process.env.OPENAI_API_KEY||process.env.ATUNED_ENABLE_LIVE_PROVIDER!=='false'||!process.argv.includes('--offline'))process.exit(92);console.log(JSON.stringify({passed:4}));\n");
 const run=(args=[])=>spawnSync(process.execPath,[join(folder,'qa-native-runner.mjs'),...args],{cwd:folder,encoding:'utf8',timeout:15000,env:{...process.env,OPENAI_API_KEY:'synthetic-should-be-cleared',ATUNED_ENABLE_LIVE_PROVIDER:'true'}});
 let out=run(['--json',join(folder,'report.json')]);
 check('all synthetic subprocesses pass',out.status===0&&!out.error);
 let report=JSON.parse(readFileSync(join(folder,'report.json'),'utf8'));
 check('runner counts each script independently',report.suite.passed===testFiles.length&&report.suite.failed===0);
 check('runner does not invent semantic or owner approval',report.humanSemanticEvaluation==='not-run'&&report.ownerMvpAcceptance==='not-granted');
 check('runner disables provider credentials for child processes',report.provider==='disabled'&&report.suite.tests.every(t=>t.pass));
 check('source SHA-256 digests are captured',Object.keys(report.sourceDigests).length===names.length&&names.every(name=>/^[a-f0-9]{64}$/.test(report.sourceDigests[name]||'')));
 check('synthetic no-git checkout is not exact-head acceptance',report.headVerification==='not-requested'&&report.nativeAcceptanceEvidence==='not-established');
 out=run(['--json','--browser-offline']);
 check('json option cannot absorb a browser flag as an output path',out.status===2);
 out=run(['--expect-head','invalid-sha']);
 check('malformed expected head rejected before tests',out.status===2);
 out=run(['--expect-head','0'.repeat(40)]);
 report=JSON.parse(out.stdout);
 check('unexpected commit causes nonzero result even when synthetic tests pass',out.status===1&&report.suite.failed===0);
 check('head mismatch cannot count as native acceptance',report.headVerification==='mismatch'&&report.nativeAcceptanceEvidence==='not-established');
 out=run(['--json',join(folder,'report.json'),'--json',join(folder,'another.json')]);
 check('repeated report arguments fail closed',out.status===2);
 out=run(['--browser-offline']);
 check('offline synthetic browser fixture passes',out.status===0&&JSON.parse(out.stdout).browser.mode==='actual-source-offline-mock-storage');
 out=run(['--browser-real','--browser-offline']);
 check('conflicting browser flags fail closed',out.status===2);
 const breakFile=testFiles.find(f=>f!=='qa-native-runner.test.mjs')||testFiles[0];
 writeFileSync(join(folder,breakFile),'process.exit(7);\n');
 out=run();
 report=JSON.parse(out.stdout);
 check('failed test produces nonzero aggregate status',out.status===1&&report.status==='fail');
 check('one synthetic child failure is identified',report.suite.failed===1&&report.suite.tests.some(t=>t.file===breakFile&&t.exitCode===7));
 check('failure does not grant Alpha acceptance',report.ownerMvpAcceptance==='not-granted');
}finally{rmSync(folder,{recursive:true,force:true})}
console.log(JSON.stringify({passed:passed.length,tests:passed,syntheticOnly:true,providerCalls:0},null,2));
