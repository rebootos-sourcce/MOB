// Build/asset safety test for the Cloudflare Pages static-only preview.
// Node 22+: node tools/simple-release-generator/cloudflare-preview.test.mjs
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,existsSync,readdirSync,mkdtempSync,rmSync,mkdirSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const builder=readFileSync(new URL('./build-cloudflare-preview.mjs',import.meta.url),'utf8');
const temp=mkdtempSync(join(tmpdir(),'atuned-cf-preview-'));
const folder=join(temp,'tools','simple-release-generator');mkdirSync(folder,{recursive:true});
const engine='function qrCompose(){}';const bridge='globalThis.ATUNED_OFFLINE={};';
writeFileSync(join(temp,'engine.js'),engine);writeFileSync(join(folder,'offline-adapter.js'),bridge);
const passed=[];
function check(name,valid){assert.ok(valid,name);passed.push(name)}
const sample='<!doctype html>\n<html lang="en"><head><title>ATÜNED · Release</title><style>body{color:black}</style></head><body><main>Synthetic preview</main><script>globalThis.mockContract=true;</script><script>globalThis.mockApp=true;</script></body></html>\n';
const commit='0123456789abcdef0123456789abcdef01234567';
const exec=()=>spawnSync(process.execPath,[join(folder,'build-cloudflare-preview.mjs')],{
  cwd:folder,encoding:'utf8',timeout:10000,env:{...process.env,CF_PAGES_COMMIT_SHA:commit,OPENAI_API_KEY:'synthetic-not-to-be-published'}
});
try{
 writeFileSync(join(folder,'build-cloudflare-preview.mjs'),builder);
 writeFileSync(join(folder,'index.html'),sample);
 writeFileSync(join(folder,'server.mjs'),'synthetic server PRIVATE and must never be uploaded');
 writeFileSync(join(folder,'test.mjs'),'synthetic test fixture PRIVATE and must never be uploaded');
 const result=exec();
 check('static build succeeds on synthetic app',result.status===0&&!result.error);
 const out=join(folder,'.cloudflare-preview');
 check('exact static asset list',JSON.stringify(readdirSync(out).sort())===JSON.stringify(['404.html','_headers','build-info.json','index.html','robots.txt']));
 const packaged=readFileSync(join(out,'index.html'),'utf8');
 check('source HTML and canonical engine bundled',packaged.includes(engine)&&packaged.includes(bridge)&&packaged.includes('Synthetic preview'));
 const meta=JSON.parse(readFileSync(join(out,'build-info.json'),'utf8'));
 check('build records checked commit',meta.commit===commit);
 check('build advertises no AI provider',meta.aiBackendEnabled===false&&meta.mode==='offline-canonical-3c');
 check('source HTML digest verified',meta.sourceHtmlSha256===createHash('sha256').update(sample).digest('hex'));
 const head=readFileSync(join(out,'_headers'),'utf8');
 const scripts=[...packaged.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);
 check('all three inline scripts require exact hashes',scripts.length===3&&scripts.every(t=>head.includes("'sha256-"+createHash('sha256').update(t).digest('base64')+"'")));
 check('preview blocks external scripts and providers',head.includes("default-src 'none'")&&head.includes("connect-src 'none'")&&!head.includes('unsafe-eval'));
 check('public pages opt out of indexing',head.includes('X-Robots-Tag: noindex')&&readFileSync(join(out,'robots.txt'),'utf8').includes('Disallow: /'));
 check('no private files published',!existsSync(join(out,'server.mjs'))&&!existsSync(join(out,'test.mjs')));
 check('provider key absent from all public files',readdirSync(out).every(f=>!readFileSync(join(out,f),'utf8').includes('synthetic-not-to-be-published')));
 writeFileSync(join(folder,'index.html'),sample.replace('<script>globalThis.mockApp=true;</script>','<script src="https://invalid.example/app.js"></script><script>globalThis.mockApp=true;</script>'));
 const rejected=exec();
 check('remote script fails closed',rejected.status!==0);
}finally{rmSync(temp,{recursive:true,force:true})}
console.log(JSON.stringify({passed:passed.length,tests:passed,providerCalls:0,mode:'native-synthetic-fixture'},null,2));
