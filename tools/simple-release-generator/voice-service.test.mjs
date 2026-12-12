// Voice seam acceptance — drives the REAL synthesize()/resolveVoice()/voiceChoices() from
// voice-service.mjs through a MOCK fetcher, mock cache and in-memory budget. No network, no real
// provider, no key, no generated audio. Provider is OpenAI (Marin, gpt-4o-mini-tts,
// /v1/audio/speech). Borrows the Atüned voice route's discipline: it proves the safeguards that
// make a release safe to speak — the client can never choose an off-list voice, nothing that names
// the person is sent to the provider, a rendered line is cached once, a day's spend is bounded —
// not that a voice sounds right (that is human listening acceptance, still unverified until a keyed
// backend is deployed; see AUDIOBOOK_VOICE_DECISION).
import {synthesize, resolveVoice, voiceChoices, cacheKey, VOICE_REGISTRY, DEFAULT_VOICE, VOICE_STYLE, VOICE_MAX_CHARS, AUDIO_FORMATS, DEFAULT_FORMAT} from './voice-service.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const passed=[];const check=(label,ok)=>{assert.ok(ok,label);passed.push(label)};

const source=readFileSync(new URL('./voice-service.mjs',import.meta.url),'utf8');
check('no un-injected network call in the seam',!/[^.]\bfetch\(|XMLHttpRequest|WebSocket|sendBeacon/.test(source.replace(/env\.FETCH\|\|fetch/,'')));
check('no provider api key literal committed',!/sk-[A-Za-z0-9]{12,}/.test(source));

// A mock OpenAI speech endpoint. Records every outgoing request so the test can inspect what left.
function mockProvider({ok=true,status=200,error=null,bytes=[1,2,3,4]}={}){
  const calls=[];
  const fetchImpl=async(url,init)=>{
    calls.push({url,init,body:JSON.parse(init.body)});
    if(!ok)return {ok:false,status,json:async()=>(error?{error}:null)};
    return {ok:true,status:200,arrayBuffer:async()=>Uint8Array.from(bytes).buffer};
  };
  return {fetchImpl,calls};
}
function mockCache(){
  const store=new Map();
  return {store,
    match:async(k)=>store.has(k)?{arrayBuffer:async()=>store.get(k)}:undefined,
    put:async(k,res)=>{store.set(k,await res.arrayBuffer())}};
}
function mockBudget(){
  const used=new Map();const key=(a,d)=>a+'|'+d;
  return {used,
    add:async(a,d,n,cap)=>{const cur=used.get(key(a,d))||0;if(cur+n>cap)return false;used.set(key(a,d),cur+n);return true},
    subtract:async(a,d,n)=>{const cur=used.get(key(a,d))||0;used.set(key(a,d),Math.max(0,cur-n))}};
}
const account={id:'acct_123',email:'someone@example.com',researchId:'rid_999'};

// ---- voice registry / default / choices ----
check('Marin is the default voice',DEFAULT_VOICE==='marin'&&VOICE_REGISTRY.marin);
check('Marin is an OpenAI gpt-4o-mini-tts voice',VOICE_REGISTRY.marin.provider==='openai'&&VOICE_REGISTRY.marin.model==='gpt-4o-mini-tts'&&VOICE_REGISTRY.marin.id==='marin');
check('unknown voice key resolves to the default, never an error',resolveVoice('no-such-voice')===VOICE_REGISTRY[DEFAULT_VOICE]);
const choices=voiceChoices();
check('voiceChoices exposes keys + labels only, no provider ids',choices.every(c=>c.key&&c.label&&!('id'in c))&&choices.some(c=>c.default));
check('mp3 is the default playback format',DEFAULT_FORMAT==='mp3'&&AUDIO_FORMATS.includes('wav'));

// ---- happy path: what leaves the device ----
{
  const p=mockProvider();const env={OPENAI_API_KEY:'dummy-local',FETCH:p.fetchImpl,VOICE_CACHE:mockCache(),BUDGET:mockBudget(),NOW:()=>1_000_000_000_000};
  const out=await synthesize(env,account,{text:'I am releasing the fear about the relocation.',style:'list',voice:'marin'});
  check('returns audio for a real line',out.audio&&out.audio.byteLength===4&&out.cached===false&&out.voice==='marin'&&out.format==='mp3');
  const sent=p.calls[0];
  check('calls the OpenAI speech endpoint',sent.url==='https://api.openai.com/v1/audio/speech');
  check('key travels as an OpenAI bearer token',sent.init.headers.Authorization==='Bearer dummy-local');
  check('body uses the Marin voice and gpt-4o-mini-tts model',sent.body.voice==='marin'&&sent.body.model==='gpt-4o-mini-tts');
  // NOTHING THAT NAMES THE PERSON: the outgoing body is exactly the five speech fields.
  const bodyKeys=Object.keys(sent.body).sort();
  check('outgoing body is only {input, instructions, model, response_format, voice}',JSON.stringify(bodyKeys)===JSON.stringify(['input','instructions','model','response_format','voice']));
  const bodyStr=JSON.stringify(sent.body);
  check('no account id / email / research id reaches the provider',!bodyStr.includes('acct_123')&&!bodyStr.includes('example.com')&&!bodyStr.includes('rid_999'));
  check('the release text is the input, verbatim',sent.body.input==='I am releasing the fear about the relocation.');
  check('list direction steers tone, no theatrical delivery',/steadily/.test(sent.body.instructions)&&/no theatrical/.test(sent.body.instructions));
}

// ---- an off-list voice from the client can never be billed ----
{
  const p=mockProvider();const env={OPENAI_API_KEY:'dummy-local',FETCH:p.fetchImpl};
  const out=await synthesize(env,account,{text:'a line',style:'list',voice:'some-premium-voice'});
  check('an unknown client voice falls back to Marin',out.voice==='marin');
  check('the provider is still asked for Marin only',p.calls[0].body.voice==='marin');
}

// ---- validation order: malformed is rejected even with no key ----
await assert.rejects(()=>synthesize({},account,{text:'x',style:'nope'}),e=>e.status===400);check('unknown style → 400',true);
await assert.rejects(()=>synthesize({},account,{text:'x',style:'list',format:'ogg'}),e=>e.status===400);check('unknown audio format → 400',true);
await assert.rejects(()=>synthesize({},account,{text:'   ',style:'list'}),e=>e.status===400);check('empty text → 400',true);
await assert.rejects(()=>synthesize({},account,{text:'x'.repeat(VOICE_MAX_CHARS+1),style:'list'}),e=>e.status===413);check('over the char cap → 413',true);
await assert.rejects(()=>synthesize({},account,{text:'a real line',style:'list'}),e=>e.status===503);check('no OPENAI_API_KEY → 503 by name',true);

// ---- cache: a rendered line is never paid for twice; voice, style and format are part of the key ----
{
  const p=mockProvider();const cache=mockCache();const budget=mockBudget();
  const env={OPENAI_API_KEY:'dummy-local',FETCH:p.fetchImpl,VOICE_CACHE:cache,BUDGET:budget,NOW:()=>1e12};
  await synthesize(env,account,{text:'repeated line',style:'list'});
  const hit=await synthesize(env,account,{text:'repeated line',style:'list'});
  check('second identical line is served from cache',hit.cached===true);
  check('cache hit makes no second provider call',p.calls.length===1);
  const kList=await cacheKey(VOICE_REGISTRY.marin,'list','mp3','repeated line');
  const kFrame=await cacheKey(VOICE_REGISTRY.marin,'frame','mp3','repeated line');
  const kWav=await cacheKey(VOICE_REGISTRY.marin,'list','wav','repeated line');
  check('style and format are part of the cache key',kList!==kFrame&&kList!==kWav);
}

// ---- daily budget: over the cap → 429; a provider failure refunds the charge ----
{
  const p=mockProvider();const budget=mockBudget();
  const env={OPENAI_API_KEY:'dummy-local',FETCH:p.fetchImpl,BUDGET:budget,VOICE_DAILY_CHARS:'700',NOW:()=>1e12};
  await synthesize(env,account,{text:'a'.repeat(400),style:'list'}); // 400 ≤ 700
  await assert.rejects(()=>synthesize(env,account,{text:'b'.repeat(400),style:'list'}),e=>e.status===429);check('past the daily budget → 429',true);
}
{
  const p=mockProvider({ok:false,status:502,error:{message:'provider said no'}});const budget=mockBudget();
  const env={OPENAI_API_KEY:'dummy-local',FETCH:p.fetchImpl,BUDGET:budget,VOICE_DAILY_CHARS:'100',NOW:()=>1e12};
  await assert.rejects(()=>synthesize(env,account,{text:'abcdef',style:'list'}),e=>e.status===502);check('provider failure surfaces its status',true);
  check('a failed render is refunded, not charged against the day',(budget.used.get('acct_123|'+Math.floor(1e12/86400000))||0)===0);
}

console.log(JSON.stringify({passed:passed.length,checks:passed,provider:'openai mock, not real',audio:'mock bytes, not generated',network:'none'},null,2));
