// Build/asset safety test for the connected-voice ONLINE Cloudflare build.
// Runs the real builder against the real sources and asserts the deploy artifact is self-contained,
// carries no credential, and opens the network no wider than the voice path needs. Node 22+.
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {dirname,join} from 'node:path';
const dir=dirname(fileURLToPath(import.meta.url));
const passed=[];const check=(name,v)=>{assert.ok(v,name);passed.push(name)};

const build=spawnSync(process.execPath,[join(dir,'build-cloudflare-online.mjs')],{cwd:dir,encoding:'utf8',timeout:20000,env:{...process.env,OPENAI_API_KEY:'voice-key-NOTPUBLISHED'}});
check('online build succeeds',build.status===0&&!build.error);
const out=join(dir,'.cloudflare-online');
check('exact online asset list',JSON.stringify(readdirSync(out).sort())===JSON.stringify(['404.html','_headers','_worker.js','build-info.json','index.html','robots.txt']));

const worker=readFileSync(join(out,'_worker.js'),'utf8');
check('worker is self-contained: no imports',!/\n\s*import\s/.test(worker));
check('worker has exactly one default export',(worker.match(/export default/g)||[]).length===1);
check('worker has no other export statements',!/\n\s*export\s+(?:const|let|var|function|async function|class)\b/.test(worker));
check('worker inlines the voice service',worker.includes('api.openai.com/v1/audio/speech')&&worker.includes('function synthesize'));
check('worker inlines the route handlers',worker.includes('function onRequestGet')&&worker.includes('function onRequestPost'));
check('worker routes /api/voice and serves assets',worker.includes("url.pathname==='/api/voice'")&&worker.includes('env.ASSETS.fetch'));
check('worker enforces same-origin',worker.includes('Same-origin only.'));
check('worker bakes the Atüned Marin upstream endpoint',worker.includes('https://atuned-api.lance-o-powell.workers.dev/v1/voice/synthesize'));
check('worker defaults the upstream into the request env',worker.includes('Object.assign({VOICE_UPSTREAM:VOICE_UPSTREAM_DEFAULT}'));
check('worker inlines the server-to-server upstream proxy',worker.includes('function proxyUpstream')&&worker.includes('x-voice-upstream'));
check('worker embeds no credential',!worker.includes('voice-key-NOTPUBLISHED')&&!/sk-[A-Za-z0-9]{8}/.test(worker));
const workerCheck=spawnSync(process.execPath,['--check',join(out,'_worker.js')],{encoding:'utf8',timeout:10000});
check('worker is syntactically valid',workerCheck.status===0);

const headers=readFileSync(join(out,'_headers'),'utf8');
check('CSP allows the page to call its own backend',headers.includes("connect-src 'self'"));
check('CSP allows playing returned audio from a blob',headers.includes('media-src blob:'));
check('CSP otherwise stays locked down',headers.includes("default-src 'none'")&&headers.includes("object-src 'none'")&&headers.includes("frame-ancestors 'none'")&&!headers.includes('unsafe-eval'));
check('CSP forbids any cross-origin connect',!headers.includes('connect-src *')&&!/connect-src[^;]*https?:/.test(headers));

const html=readFileSync(join(out,'index.html'),'utf8');
check('offline text engine still bundled inline',html.includes('ATUNED_OFFLINE')&&html.includes('function qrCompose('));
check('listen control present in the page',html.includes('id="marin-listen"'));
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);
check('exactly three inline scripts, each hash-pinned',scripts.length===3&&scripts.every(s=>headers.includes("'sha256-"+createHash('sha256').update(s).digest('base64')+"'")));

const info=JSON.parse(readFileSync(join(out,'build-info.json'),'utf8'));
check('build advertises the online voice mode',info.mode==='online-marin-voice'&&info.aiBackendEnabled===true&&info.voiceProvider==='openai');
check('build records the Atüned Marin upstream backend',typeof info.voiceUpstream==='string'&&info.voiceUpstream.includes('/v1/voice/synthesize'));
check('build honestly requires no key on this project',Array.isArray(info.requires)&&info.requires.length===0);
check('build records that a local key is optional (overrides the upstream)',Array.isArray(info.optional)&&info.optional.some(x=>x.includes('OPENAI_API_KEY')));

check('no published file contains a credential',readdirSync(out).every(f=>!readFileSync(join(out,f),'utf8').includes('voice-key-NOTPUBLISHED')));
check('server.mjs is not published',!existsSync(join(out,'server.mjs')));

console.log(JSON.stringify({passed:passed.length,tests:passed,providerCalls:0,mode:'online-build-artifact'},null,2));
