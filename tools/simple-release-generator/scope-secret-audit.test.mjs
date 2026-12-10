// Synthetic-only native test of scope audit; never includes a real token.
import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,rmSync,mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {scanText,scanTree} from './scope-secret-audit.mjs';
const cases=[];
const test=(label,ok)=>{assert.ok(ok,label);cases.push(label)};
const fake='sk-'+'proj-'+'x'.repeat(40);
const results=scanText('fake.txt','line one\n'+fake+'\nend');
test('synthetic credential pattern detected',results.length===1&&results[0].rule==='openai-token'&&results[0].line===2);
test('credential value never appears in report',!JSON.stringify(results).includes(fake));
test('placeholder key variable not treated as credential',scanText('safe.mjs','const OPENAI_API_KEY = process.env.OPENAI_API_KEY;').length===0);
const folder=mkdtempSync(join(tmpdir(),'atuned-credential-scan-'));
try{
 writeFileSync(join(folder,'bad.txt'),'Synthetic value: '+fake);
 const unsafe=await scanTree(folder);
 test('scanner refuses a synthetic key in temp folder',unsafe.passed===false&&unsafe.findings.length===1);
 writeFileSync(join(folder,'bad.txt'),'No credentials or client data');
 const safe=await scanTree(folder);
 test('clean temp folder passes',safe.passed&&safe.scanned===1&&safe.findings.length===0);
 test('no matched value in serialized results',!JSON.stringify(unsafe).includes(fake));
 // The preview skip is allowed only for the real source tree. A caller
 // scanning an arbitrary folder named .cloudflare-preview must still see
 // synthetic findings; no generalized blind spot.
 const nested=join(folder,'.cloudflare-preview');
 mkdirSync(nested);
 writeFileSync(join(nested,'example.js'),'Synthetic token '+fake);
 const nestedScan=await scanTree(folder);
 test('arbitrary generated-looking folder remains auditable',nestedScan.findings.some(x=>x.file==='.cloudflare-preview/example.js'));
 rmSync(nested,{recursive:true,force:true});
 // Regression: a credential in an env-family, config, script or key file must
 // be scanned, not silently skipped. Previously these extensions fell through
 // the allowlist and the audit passed with the secret unseen.
 const secretBearing=['.env.local','.env.production','deploy.yml','pipeline.yaml','settings.toml','app.ini','run.sh','id_rsa.pem','service.key','app.ts'];
 const credFolder=mkdtempSync(join(tmpdir(),'atuned-credential-ext-'));
 try{
  for(const f of secretBearing)writeFileSync(join(credFolder,f),'synthetic config\nAPI_KEY='+fake+'\n');
  const scan=await scanTree(credFolder);
  test('every secret-bearing text format is scanned',scan.scanned===secretBearing.length);
  test('credential in env/config/script/key files is caught',scan.passed===false&&secretBearing.every(f=>scan.findings.some(x=>x.file===f)));
  test('no matched value leaks for extended formats',!JSON.stringify(scan).includes(fake));
 }finally{rmSync(credFolder,{recursive:true,force:true})}
}finally{rmSync(folder,{recursive:true,force:true})}
console.log(JSON.stringify({passed:cases.length,tests:cases,providerCalls:0,syntheticOnly:true},null,2));
