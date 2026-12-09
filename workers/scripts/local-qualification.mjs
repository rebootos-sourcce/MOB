// Local Wrangler/workerd qualification. Linux CI only; no deploy, remote
// bindings, Cloudflare credentials, real customer data or signed URL logs.
import {spawn} from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import {signDeviceToken} from '../src/auth.js';
const cwd=process.cwd(),origin='http://127.0.0.1:8787';
const state=await fs.mkdtemp(path.join(os.tmpdir(),'atune-local-worker-'));
const config=path.join(cwd,'.local-qualification-'+crypto.randomUUID()+'.toml');
const keys={deviceA:crypto.randomBytes(32).toString('hex'),deviceB:crypto.randomBytes(32).toString('hex')};
let child;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const report={fixture:'local Wrangler runtime and isolated R2/DO storage; synthetic bytes',checks:[]};
function pass(name){report.checks.push(name);}
try{
 const vars=JSON.stringify(JSON.stringify(keys));
 await fs.writeFile(config,[
  'name = "atune-local-qualification"','main = "src/index.js"','compatibility_date = "2024-11-01"',
  '[[r2_buckets]]','binding = "MOB_BUCKET"','bucket_name = "atune-local-qualification"',
  '[[durable_objects.bindings]]','name = "COORDINATOR"','class_name = "DistributionCoordinator"',
  '[[migrations]]','tag = "v1"','new_classes = ["DistributionCoordinator"]',
  '[vars]','ENVIRONMENT = "local-qualification"','UPLOAD_TOKEN_TTL_SECONDS = "60"','SHARE_LINK_TTL_SECONDS = "60"',
  'DEVICE_SIGNING_KEYS_JSON = '+vars,'UPLOAD_SIGNING_SECRET = "'+crypto.randomBytes(32).toString('hex')+'"'
 ].join('\n')+'\n',{flag:'wx',mode:0o600});
 const env={PATH:process.env.PATH,HOME:process.env.HOME,TMPDIR:process.env.TMPDIR||os.tmpdir(),CI:'true',WRANGLER_SEND_METRICS:'false',NO_COLOR:'1'};
 child=spawn('npx',['--no-install','wrangler','dev','--local','--config',config,'--ip','127.0.0.1','--port','8787','--persist-to',state],{cwd,env,stdio:['ignore','pipe','pipe'],detached:true});
 // Consume output, do not echo config or request secrets.
 child.stdout.resume();child.stderr.resume();
 let launchError;child.on('error',err=>{launchError=err;});
 const tokens={};for(const id of Object.keys(keys))tokens[id]=await signDeviceToken(id,keys[id],300);
 async function call(route,{id='deviceA',body,token=tokens[id],method=body?'POST':'GET'}={}){
  const url=new URL(route,origin);assert.equal(url.origin,origin);
  return fetch(url,{method,headers:{Authorization:'Bearer '+token,...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{}),redirect:'error',signal:AbortSignal.timeout(10000)});
 }
 let ready=false;
 for(let i=0;i<60;i++){
  if(launchError||child.exitCode!==null)throw Error('Local runtime exited before readiness');
  try{if((await call('/status/qualification-ready')).status===404){ready=true;break;}}catch(_){}
  await sleep(1000);
 }
 assert.ok(ready,'Local runtime readiness failed');
 const localKey='rec-local-fixture.mp4',media=Buffer.from('synthetic qualification bytes'),sha256=crypto.createHash('sha256').update(media).digest('hex');
 const req={key:localKey,mimeType:'video/mp4',bytes:media.length,sha256};
 const forged=await signDeviceToken('deviceB',keys.deviceA,60);
 assert.equal((await call('/presign',{token:forged,body:req})).status,401);pass('cross-device forged token denied');
 assert.equal((await call('/presign',{body:{...req,deviceId:'deviceB'}})).status,403);pass('body identity mismatch denied');
 const p=await call('/presign',{body:req});assert.equal(p.status,200);const signed=await p.json();assert.equal(signed.r2Key,'devices/deviceA/'+localKey);
 const put=async bytes=>{const u=new URL(signed.presignedUrl);assert.equal(u.origin,origin);return fetch(u,{method:'PUT',headers:{'Content-Type':'video/mp4','Content-Length':String(bytes.length)},body:bytes,redirect:'error',signal:AbortSignal.timeout(10000)});};
 assert.equal((await put(Buffer.alloc(media.length))).status,422);pass('checksum mismatch denied');
 const upload=await put(media);assert.equal(upload.status,200);assert.equal((await upload.json()).sha256,sha256);
 const retry=await put(media);assert.equal(retry.status,200);assert.equal((await retry.json()).reused,true);pass('immutable upload and identical retry');
 async function download(id){const r=await call('/presign-download',{id,body:{key:localKey}});assert.equal(r.status,200);const signed=await r.json();const u=new URL(signed.downloadUrl);assert.equal(u.origin,origin);return fetch(u,{redirect:'error',signal:AbortSignal.timeout(10000)});}
 assert.equal((await download('deviceB')).status,404);pass('other device namespace cannot read media');
 const got=await download('deviceA');assert.equal(got.status,200);assert.deepEqual(Buffer.from(await got.arrayBuffer()),media);pass('owner download exact bytes');
 const job={distributionId:'local-job',recordingId:'local-recording',r2Key:localKey,platform:'cloud'};
 assert.equal((await call('/queue',{body:job})).status,200);
 assert.equal((await call('/status/local-job',{id:'deviceB'})).status,404);
 const status=await call('/status/local-job');assert.equal(status.status,200);assert.equal((await status.json()).deviceId,'deviceA');pass('durable object job identity isolated');
 console.log('STUDIO_LOCAL_WORKER_QUALIFICATION '+JSON.stringify(report));
}finally{
 if(child?.pid){try{process.kill(-child.pid,'SIGTERM');}catch(_){}await Promise.race([new Promise(r=>child.once('close',r)),sleep(3000)]);try{process.kill(-child.pid,'SIGKILL');}catch(_){}}
 await fs.rm(config,{force:true});await fs.rm(state,{recursive:true,force:true});
}
