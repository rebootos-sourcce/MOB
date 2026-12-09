// Cloudflare Pages static preview packaging for the standalone Release Generator.
// Usage: node tools/simple-release-generator/build-cloudflare-preview.mjs
// Output: tools/simple-release-generator/.cloudflare-preview/
// Does not deploy, make provider calls, include credentials, or publish source/tests.
import {readFile,writeFile,mkdir,rm} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=dirname(fileURLToPath(import.meta.url));
const output=join(root,'.cloudflare-preview');
const source=await readFile(join(root,'index.html'),'utf8');
const engine=await readFile(join(root,'..','..','engine.js'),'utf8');
const bridge=await readFile(join(root,'offline-adapter.js'),'utf8');
if(!engine.includes('function qrCompose(')||!bridge.includes('ATUNED_OFFLINE')||/<\/script/i.test(engine+bridge))throw Error('Canonical offline engine or bridge missing/unsafe.');
const bundled='(function(){\nconst module={exports:{}};const exports=module.exports;\n'+engine+'\n'+bridge+'\n})();';
const sourceScripts=[...source.matchAll(/<script>([\s\S]*?)<\/script>/g)];
if(sourceScripts.length!==2)throw Error('Expected two source scripts.');
const insertAt=sourceScripts[1].index;
const html=source.slice(0,insertAt)+'<script>'+bundled+'</script>\n'+source.slice(insertAt);
if(!html.startsWith('<!doctype html>')||!html.includes('<title>ATÜNED · Release</title>'))throw Error('Unexpected source HTML.');
if(/<script\s+[^>]*src\s*=/i.test(html)||/<(?:iframe|object|embed)\b/i.test(html))throw Error('Unexpected remote scripts or embedded content; preview must remain static.');
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);
if(scripts.length!==3||scripts.some(s=>!s.trim()))throw Error('Expected exactly three inline app scripts; inspect before previewing.');
const hash=value=>createHash('sha256').update(value,'utf8').digest('base64');
const scriptPolicy=scripts.map(s=>"'sha256-"+hash(s)+"'").join(' ');
const csp=[
 "default-src 'none'","base-uri 'none'","object-src 'none'",
 "script-src "+scriptPolicy,
 "style-src 'unsafe-inline'","img-src 'self' data:","font-src 'self'",
 "connect-src 'none'","form-action 'none'","frame-ancestors 'none'"
].join('; ');
if(csp.length>1700)throw Error('Cloudflare Pages CSP header limit approached.');
const headers=[
 '/*',
 '  X-Robots-Tag: noindex, nofollow, noarchive',
 '  X-Content-Type-Options: nosniff',
 '  Referrer-Policy: no-referrer',
 '  X-Frame-Options: DENY',
 '  Cross-Origin-Resource-Policy: same-origin',
 '  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()',
 '  Cache-Control: no-store',
 '  Content-Security-Policy: '+csp,
 ''
].join('\n');
let commit=process.env.CF_PAGES_COMMIT_SHA||null;
if(!commit){
 const p=spawnSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'});
 if(p.status===0&&/^[a-f0-9]{40}$/i.test(p.stdout.trim()))commit=p.stdout.trim();
}
const manifest={
 schema:'atuned.release-static-preview',version:1,
 mode:'offline-canonical-3c',aiBackendEnabled:false,
 commit:commit&&/^[a-f0-9]{40}$/i.test(commit)?commit:null,
 sourceHtmlSha256:createHash('sha256').update(source,'utf8').digest('hex'),
 engineSha256:createHash('sha256').update(engine,'utf8').digest('hex'),
 packagedHtmlSha256:createHash('sha256').update(html,'utf8').digest('hex'),
 contents:['index.html','_headers','robots.txt','404.html','build-info.json'],
 notice:'Canonical 3C release generation runs on the device. No AI provider or network requests. Review candidate practices before use.'
};
await rm(output,{recursive:true,force:true});
await mkdir(output,{recursive:true});
await writeFile(join(output,'index.html'),html);
await writeFile(join(output,'_headers'),headers);
await writeFile(join(output,'robots.txt'),'User-agent: *\nDisallow: /\n');
await writeFile(join(output,'404.html'),'<!doctype html><html lang="en"><meta charset="utf-8"><title>Preview only</title><body><main><h1>Preview only</h1><p>Release generation runs locally in the browser.</p><a href="/">Return to demo</a></main></body></html>\n');
await writeFile(join(output,'build-info.json'),JSON.stringify(manifest,null,2)+'\n');
console.log(JSON.stringify({result:'static-preview-built',output,files:manifest.contents,commit:manifest.commit,htmlSha256:manifest.packagedHtmlSha256,aiBackendEnabled:false},null,2));
