// Cloudflare Pages ONLINE build — the connected-voice variant of the static preview.
// Usage:  node tools/simple-release-generator/build-cloudflare-online.mjs
// Output: tools/simple-release-generator/.cloudflare-online/
//
// Difference from build-cloudflare-preview.mjs (which stays byte-for-byte the offline build):
//   - Emits a self-contained `_worker.js` (Cloudflare Pages advanced mode) DERIVED from the tested
//     voice-service.mjs + functions/api/voice.js, so the one source of truth is the tested module,
//     never a hand-copied fork. The worker serves the static app and answers /api/voice.
//   - CSP allows connect-src 'self' (the page may call /api/voice) and media-src blob: (play the
//     returned audio). Everything else stays as locked as the offline build: default-src 'none',
//     hash-pinned inline scripts, no remote scripts, no framing.
//   - The offline text engine is STILL bundled inline and still runs on the device; only audio
//     leaves, de-identified, through the worker. OPENAI_API_KEY is a Pages secret, never built in.
//
// This file makes no provider call and embeds no credential. The real OpenAI call happens only in
// the deployed worker, when a secret is present and a consented, same-origin request arrives.
import {readFile,writeFile,mkdir,rm} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=dirname(fileURLToPath(import.meta.url));
const output=join(root,'.cloudflare-online');

// ---- 1. package index.html with the canonical offline engine bundled inline (same as preview) ----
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
if(/<script\s+[^>]*src\s*=/i.test(html)||/<(?:iframe|object|embed)\b/i.test(html))throw Error('Unexpected remote scripts or embedded content.');
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);
if(scripts.length!==3||scripts.some(s=>!s.trim()))throw Error('Expected exactly three inline app scripts.');

// ---- 2. CSP: as locked as offline, plus the two grants connected voice needs ----
const hash=value=>createHash('sha256').update(value,'utf8').digest('base64');
const scriptPolicy=scripts.map(s=>"'sha256-"+hash(s)+"'").join(' ');
const csp=[
 "default-src 'none'","base-uri 'none'","object-src 'none'",
 "script-src "+scriptPolicy,
 "style-src 'unsafe-inline'","img-src 'self' data:","font-src 'self'",
 "connect-src 'self'",            // the page may call its own /api/voice — and nothing else
 "media-src blob:",               // and play the audio the worker returns, from a local blob URL
 "form-action 'none'","frame-ancestors 'none'"
].join('; ');
if(csp.length>1700)throw Error('Cloudflare Pages CSP header limit approached.');
const docHeaders={
 'X-Robots-Tag':'noindex, nofollow, noarchive',
 'X-Content-Type-Options':'nosniff',
 'Referrer-Policy':'no-referrer',
 'X-Frame-Options':'DENY',
 'Cross-Origin-Resource-Policy':'same-origin',
 'Permissions-Policy':'camera=(), microphone=(), geolocation=(), payment=()',
 'Cache-Control':'no-store',
 'Content-Security-Policy':csp
};
const headers=['/*',...Object.entries(docHeaders).map(([k,v])=>'  '+k+': '+v),''].join('\n');

// ---- 3. derive a self-contained _worker.js from the TESTED voice-service.mjs + voice.js router ----
let vs=await readFile(join(root,'voice-service.mjs'),'utf8');
const exportCount=(vs.match(/\nexport (?:const|function|async function) /g)||[]).length;
if(exportCount!==10)throw Error('voice-service.mjs export count changed ('+exportCount+'); update the online builder deliberately.');
vs=vs.replace(/\nexport ((?:const|function|async function) )/g,'\n$1');
if(/\nexport /.test(vs))throw Error('Residual export in voice-service after stripping.');

let fn=await readFile(join(root,'functions','api','voice.js'),'utf8');
const importLine=/^import \{[^}]*\} from '\.\.\/\.\.\/voice-service\.mjs';\n/m;
if(!importLine.test(fn))throw Error('voice.js voice-service import line not found; update the online builder deliberately.');
fn=fn.replace(importLine,'');
const handlerCount=(fn.match(/\nexport async function onRequest(?:Get|Post)\(/g)||[]).length;
if(handlerCount!==2)throw Error('voice.js handler export count changed ('+handlerCount+'); update the online builder deliberately.');
fn=fn.replace(/\nexport (async function onRequest(?:Get|Post)\()/g,'\n$1');
if(/\nexport |\nimport /.test(fn))throw Error('Residual import/export in voice.js after stripping.');

const docHeaderLiteral=JSON.stringify(docHeaders);
const worker=[
 '// GENERATED by build-cloudflare-online.mjs from voice-service.mjs + functions/api/voice.js.',
 '// Do not edit here; edit those sources and rebuild. Self-contained Pages advanced-mode worker.',
 vs.trim(),
 fn.trim(),
 'const DOC_HEADERS='+docHeaderLiteral+';',
 // The Atüned Marin backend (OpenAI /v1/audio/speech, voice "marin") already holds the key; this
 // build reaches it server-to-server so no key lives on this project. A public Worker URL, not a
 // secret. An env var of the same name overrides it (e.g. to point at a staging backend).
 'const VOICE_UPSTREAM_DEFAULT="https://atuned-api.lance-o-powell.workers.dev/v1/voice/synthesize";',
 'export default {',
 '  async fetch(request, env){',
 '    const url=new URL(request.url);',
 '    const e=Object.assign({VOICE_UPSTREAM:VOICE_UPSTREAM_DEFAULT},env);',
 "    if(url.pathname==='/api/voice'){",
 "      if(request.method==='GET') return onRequestGet({request,env:e});",
 "      if(request.method==='POST') return onRequestPost({request,env:e});",
 "      return json(405,{error:'Method not allowed.'});",
 '    }',
 '    const res=await env.ASSETS.fetch(request);',
 "    const ct=res.headers.get('content-type')||'';",
 "    if(ct.includes('text/html')){",
 '      const h=new Headers(res.headers);',
 '      for(const k in DOC_HEADERS) h.set(k, DOC_HEADERS[k]);',
 '      return new Response(res.body,{status:res.status,headers:h});',
 '    }',
 '    return res;',
 '  }',
 '};',
 ''
].join('\n');
// safety: a generated worker must still carry no credential and exactly one default export
if(/sk-[A-Za-z0-9]/.test(worker))throw Error('Generated worker appears to contain a credential.');
if((worker.match(/export default/g)||[]).length!==1)throw Error('Worker must have exactly one default export.');

// ---- 4. build-info + write output ----
let commit=process.env.CF_PAGES_COMMIT_SHA||null;
if(!commit){
 const p=spawnSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'});
 if(p.status===0&&/^[a-f0-9]{40}$/i.test(p.stdout.trim()))commit=p.stdout.trim();
}
const manifest={
 schema:'atuned.release-online-build',version:1,
 mode:'online-marin-voice',aiBackendEnabled:true,voiceProvider:'openai',voiceEndpoint:'/api/voice',
 voiceUpstream:'https://atuned-api.lance-o-powell.workers.dev/v1/voice/synthesize',
 voiceBackend:'atuned-api (Marin via OpenAI /v1/audio/speech); key held by that backend, never on this project',
 commit:commit&&/^[a-f0-9]{40}$/i.test(commit)?commit:null,
 sourceHtmlSha256:createHash('sha256').update(source,'utf8').digest('hex'),
 packagedHtmlSha256:createHash('sha256').update(html,'utf8').digest('hex'),
 workerSha256:createHash('sha256').update(worker,'utf8').digest('hex'),
 contents:['index.html','_worker.js','_headers','robots.txt','404.html','build-info.json'],
 requires:[],
 optional:['OPENAI_API_KEY (Pages secret) — overrides the upstream and calls OpenAI directly from this project','VOICE_UPSTREAM (override the baked Atüned Marin backend URL)','VOICE_BUDGET (KV namespace for a daily character cap, local-key mode)','VOICE_DAILY_CHARS','OPENAI_TTS_MODEL'],
 notice:'Text generation runs on the device offline. Audio (Marin) is produced server-side via OpenAI: by default through the Atüned voice backend (atuned-api) that already holds the key, reached server-to-server, so no credential lives on this project; or directly from this project if an OPENAI_API_KEY secret is set here. Either way the request is consented, same-origin, and de-identified, and no credential is built into these files.'
};
await rm(output,{recursive:true,force:true});
await mkdir(output,{recursive:true});
await writeFile(join(output,'index.html'),html);
await writeFile(join(output,'_worker.js'),worker);
await writeFile(join(output,'_headers'),headers);
await writeFile(join(output,'robots.txt'),'User-agent: *\nDisallow: /\n');
await writeFile(join(output,'404.html'),'<!doctype html><html lang="en"><meta charset="utf-8"><title>Not found</title><body><main><h1>Not found</h1><a href="/">Return to the release generator</a></main></body></html>\n');
await writeFile(join(output,'build-info.json'),JSON.stringify(manifest,null,2)+'\n');
console.log(JSON.stringify({result:'online-build-built',output,files:manifest.contents,commit:manifest.commit,htmlSha256:manifest.packagedHtmlSha256,workerSha256:manifest.workerSha256,aiBackendEnabled:true,voiceProvider:'openai'},null,2));
