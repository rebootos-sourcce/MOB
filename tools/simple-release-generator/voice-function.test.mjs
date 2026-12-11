// Tests the deployed voice backend handler (functions/api/voice.js) against mocks only.
// No real provider call: the OpenAI endpoint is a stub that records what it was sent, so we can
// assert the request is de-identified and correctly shaped. Node 22+.
import assert from 'node:assert/strict';
import {onRequestGet, onRequestPost} from './functions/api/voice.js';

let passed=0;const check=(label,x)=>{assert.ok(x,label);passed++};

function mkRequest({method='POST',url='https://app.example/api/voice',headers={},body=null}={}){
  const h=new Headers(headers);
  return {method,url,headers:h,json:async()=>{if(body===null)throw new Error('no body');return body;}};
}
function stubProvider(){
  const calls=[];
  globalThis.fetch=async(endpoint,init)=>{
    calls.push({endpoint,init});
    return {ok:true,status:200,arrayBuffer:async()=>new TextEncoder().encode('SYNTHETIC-MP3').buffer,json:async()=>({})};
  };
  return calls;
}
function stubProviderFail(status,message){
  globalThis.fetch=async()=>({ok:false,status,arrayBuffer:async()=>new ArrayBuffer(0),json:async()=>({error:{message}})});
}
// A cache that never hits, so every happy-path request reaches the (stubbed) provider.
globalThis.caches={default:{match:async()=>undefined,put:async()=>{}}};

const LINE='I am letting go of the belief that I must earn rest.';

// 1. GET with no key: not configured, but still reports the voice menu.
let r=await onRequestGet({request:mkRequest({method:'GET'}),env:{}});
let j=await r.json();
check('GET ok without key',r.status===200);
check('GET reports not configured when no key',j.configured===false);
check('GET still lists Marin as a voice',Array.isArray(j.voices)&&j.voices.some(v=>v.key==='marin'));
check('GET names Marin the default',j.defaultVoice==='marin'&&j.maxChars===600);

// 2. GET with key: configured true, and NO key value leaks into the response.
r=await onRequestGet({request:mkRequest({method:'GET'}),env:{OPENAI_API_KEY:'test-voice-key'}});
j=await r.json();
check('GET reports configured when key present',j.configured===true);
check('GET never leaks the key',!JSON.stringify(j).includes('test-voice-key'));

// 3. GET from a cross-site caller is refused.
r=await onRequestGet({request:mkRequest({method:'GET',headers:{'sec-fetch-site':'cross-site'}}),env:{OPENAI_API_KEY:'k'}});
check('GET cross-site refused',r.status===403);

// 4. POST without consent is refused before anything else.
r=await onRequestPost({request:mkRequest({headers:{'content-type':'application/json'},body:{text:LINE,style:'list'}}),env:{OPENAI_API_KEY:'k'}});
check('POST without consent refused 403',r.status===403);

// 5. POST happy path: returns audio, and the provider call is correctly shaped AND de-identified.
let calls=stubProvider();
r=await onRequestPost({request:mkRequest({headers:{'content-type':'application/json','sec-fetch-site':'same-origin'},body:{text:LINE,style:'list',voice:'marin',format:'mp3',consent:true}}),env:{OPENAI_API_KEY:'test-voice-key'}});
check('POST happy path returns 200',r.status===200);
check('POST returns mp3 content-type',r.headers.get('content-type')==='audio/mpeg');
const bytes=new Uint8Array(await r.arrayBuffer());
check('POST returns audio bytes',bytes.length>0);
check('exactly one provider call',calls.length===1);
check('calls the OpenAI speech endpoint',calls[0].endpoint==='https://api.openai.com/v1/audio/speech');
check('authorizes with the server key',calls[0].init.headers.Authorization==='Bearer test-voice-key');
const sent=JSON.parse(calls[0].init.body);
check('sends Marin voice and the exact line',sent.voice==='marin'&&sent.input===LINE&&sent.response_format==='mp3');
check('sends the list direction',typeof sent.instructions==='string'&&sent.instructions.length>0);
check('nothing that names the person is sent',!('account' in sent)&&!JSON.stringify(sent).toLowerCase().includes('anonymous')&&!JSON.stringify(sent).includes('@'));

// 6. POST with no key configured: 503, and no provider call is made.
calls=stubProvider();
r=await onRequestPost({request:mkRequest({headers:{'content-type':'application/json','sec-fetch-site':'same-origin'},body:{text:LINE,style:'list',consent:true}}),env:{}});
check('POST without server key returns 503',r.status===503);
check('no provider call without a key',calls.length===0);

// 7. POST over the per-request character cap: 413, no provider call.
calls=stubProvider();
r=await onRequestPost({request:mkRequest({headers:{'content-type':'application/json','sec-fetch-site':'same-origin'},body:{text:'x'.repeat(601),style:'list',consent:true}}),env:{OPENAI_API_KEY:'k'}});
check('POST over character cap returns 413',r.status===413);
check('no provider call over the cap',calls.length===0);

// 8. POST cross-site refused even with consent and a key.
r=await onRequestPost({request:mkRequest({headers:{'content-type':'application/json','sec-fetch-site':'cross-site'},body:{text:LINE,consent:true}}),env:{OPENAI_API_KEY:'k'}});
check('POST cross-site refused 403',r.status===403);

// 9. Provider failure surfaces as an upstream error status, not a false success.
stubProviderFail(429,'rate limited upstream');
r=await onRequestPost({request:mkRequest({headers:{'content-type':'application/json','sec-fetch-site':'same-origin'},body:{text:LINE,style:'list',consent:true}}),env:{OPENAI_API_KEY:'k'}});
check('provider failure is not a 200',r.status!==200&&r.status>=400);

// ---- UPSTREAM (shared-tool) MODE: no local key, the Atüned Marin backend holds it ----
const UP='https://atuned-api.example/v1/voice/synthesize';
// A stub that answers like the Atüned backend: audio/mpeg on success, recording what it was sent.
function stubUpstream(){
  const calls=[];
  globalThis.fetch=async(endpoint,init)=>{
    calls.push({endpoint,init});
    return {ok:true,status:200,headers:new Headers({'content-type':'audio/mpeg'}),body:new TextEncoder().encode('UPSTREAM-MP3'),json:async()=>({})};
  };
  return calls;
}
function stubUpstreamFail(status,message){
  globalThis.fetch=async(endpoint,init)=>({ok:false,status,headers:new Headers({'content-type':'application/json'}),body:null,json:async()=>({error:message})});
}

// 10. GET with an upstream configured (and NO local key): reports connected.
r=await onRequestGet({request:mkRequest({method:'GET'}),env:{VOICE_UPSTREAM:UP}});
j=await r.json();
check('GET reports configured when upstream set without a local key',j.configured===true);
check('GET still names Marin in upstream mode',Array.isArray(j.voices)&&j.voices.some(v=>v.key==='marin'));

// 11. POST upstream happy path: audio back; the backend is called, de-identified, correctly shaped.
let ups=stubUpstream();
r=await onRequestPost({request:mkRequest({headers:{'content-type':'application/json','sec-fetch-site':'same-origin'},body:{text:LINE,style:'list',voice:'marin',device:'browser-device-0001ABCD',consent:true}}),env:{VOICE_UPSTREAM:UP}});
check('POST upstream returns 200',r.status===200);
check('POST upstream returns audio content-type',(r.headers.get('content-type')||'').indexOf('audio/')===0);
check('POST upstream marks the hop',r.headers.get('x-voice-upstream')==='1');
const upBytes=new Uint8Array(await r.arrayBuffer());
check('POST upstream returns audio bytes',upBytes.length>0);
check('exactly one upstream call',ups.length===1);
check('calls the configured Atüned voice endpoint',ups[0].endpoint===UP);
const upSent=JSON.parse(ups[0].init.body);
check('forwards the exact line, style, Marin voice and device',upSent.text===LINE&&upSent.style==='list'&&upSent.voice==='marin'&&upSent.device==='browser-device-0001ABCD');
check('does NOT forward the consent flag upstream',!('consent' in upSent));
check('nothing that names the person goes upstream',!('account' in upSent)&&!JSON.stringify(upSent).toLowerCase().includes('anonymous')&&!JSON.stringify(upSent).includes('@'));

// 12. POST upstream with no client device: a valid random device code is minted (never rejected).
ups=stubUpstream();
r=await onRequestPost({request:mkRequest({headers:{'content-type':'application/json','sec-fetch-site':'same-origin'},body:{text:LINE,style:'frame',consent:true}}),env:{VOICE_UPSTREAM:UP}});
check('POST upstream without a client device still returns 200',r.status===200);
check('a valid device code was minted',/^[A-Za-z0-9_-]{16,64}$/.test(JSON.parse(ups[0].init.body).device));

// 13. Upstream failure surfaces its status, not a false success.
stubUpstreamFail(429,'the voice has reached today’s limit');
r=await onRequestPost({request:mkRequest({headers:{'content-type':'application/json','sec-fetch-site':'same-origin'},body:{text:LINE,style:'list',consent:true}}),env:{VOICE_UPSTREAM:UP}});
check('upstream failure is surfaced, not a 200',r.status===429);

// 14. A local key takes precedence over an upstream URL (no upstream hop when the key is present).
calls=stubProvider();
r=await onRequestPost({request:mkRequest({headers:{'content-type':'application/json','sec-fetch-site':'same-origin'},body:{text:LINE,style:'list',consent:true}}),env:{OPENAI_API_KEY:'test-voice-key',VOICE_UPSTREAM:UP}});
const sentDirect=JSON.parse(calls[0].init.body);
check('with a local key the provider is OpenAI directly, not the upstream',calls[0].endpoint==='https://api.openai.com/v1/audio/speech'&&!('device' in sentDirect));

console.log(JSON.stringify({passed,provider:'stubbed',liveCalls:0},null,2));
