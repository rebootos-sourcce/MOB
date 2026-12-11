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

console.log(JSON.stringify({passed,provider:'stubbed',liveCalls:0},null,2));
