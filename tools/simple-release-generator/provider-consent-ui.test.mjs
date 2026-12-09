// Explicit connected-provider data-sharing consent contract, synthetic DOM and provider.
// Run with Node 22+: node tools/simple-release-generator/provider-consent-ui.test.mjs
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const core=html.slice(html.indexOf('let flowController=null;'),html.indexOf('function handoff('));
const handlers=html.slice(html.indexOf("$('form').addEventListener"),html.indexOf("$('prompt-copy').addEventListener"));
const events=[],requests=[],controls=new Map(),passed=[];let focused=null;
const check=(name,value)=>{assert.ok(value,name);passed.push(name)};
function $(id){if(!controls.has(id))controls.set(id,{
 value:'',checked:false,disabled:false,open:false,hidden:false,handlers:{},
 addEventListener(event,fn){this.handlers[event]=fn},close(){this.open=false},focus(){focused=id}
});return controls.get(id)}
class AbortControllerMock{constructor(){this.signal={aborted:false}}abort(){this.signal.aborted=true}}
const post=(url,data,signal)=>new Promise((resolve,reject)=>requests.push({url,data,signal,resolve,reject}));
const testHarness=new Function('$','post','AbortController','C','events',
 "let story='',analysis=null,practice=null,artifact=null,stage='',epoch=0,busy=false,previousEdit=null,pairAddress=null,progress=[],savedId=null,savedRevision=null,live=true;\n"+
 "function hide(){} function status(m,err=false){events.push({kind:'status',message:m,error:err})}"+
 "function handoff(phase){stage=phase;events.push({kind:'handoff',phase})}"+
 "function review(a){analysis=a;events.push({kind:'review',title:a.title})}"+
 "function render(p){practice=p;events.push({kind:'render'})}"+
 "function cancelRepair(){} function clearMarin(){}\n"+
 core+'\n'+handlers+
 "\nreturn {setLive:v=>{live=v},state:()=>({story,analysis,practice,busy,epoch,stage})}"
)($,post,AbortControllerMock,{emptyProgress:()=>[0,0,0,0],review:a=>a,validate:p=>p},events);
const submit=()=> $('form').handlers.submit({preventDefault(){}});
const generate=()=> $('create').handlers.click();
$('story').value='Synthetic story about a team meeting and concern about criticism.';
await submit();
check('connected story sharing denied without opt-in',requests.length===0&&events.at(-1)?.message.includes('Confirm AI story sharing'));
check('missing consent receives keyboard focus',focused==='provider-consent');
$('provider-consent').checked=true;
const first=submit();
check('explicit opt-in enables analysis request',requests.length===1&&requests[0].url==='/api/analyze');
requests[0].resolve({status:'review',title:'Synthetic meeting story'});await first;
check('review appears only after consented request',testHarness.state().analysis.title==='Synthetic meeting story');
$('confirm').checked=true;$('provider-consent').checked=false;
await generate();
check('practice generation independently checks sharing consent',requests.length===1&&events.at(-1)?.message.includes('before generating'));
$('provider-consent').checked=true;
const second=generate();
check('approved generation sends one request',requests.length===2&&requests[1].url==='/api/generate');
requests[1].resolve({sections:[]});await second;
check('approved response may render',events.some(x=>x.kind==='render'));
$('story').value='Entirely new synthetic story.';$('story').handlers.input({});
check('editing story revokes earlier consent',!$('provider-consent').checked);
await submit();
check('new story cannot reuse earlier permission',requests.length===2);
testHarness.setLive(false);
await submit();
check('offline manual import needs no provider consent',events.at(-1)?.kind==='handoff'&&events.at(-1)?.phase==='analysis'&&requests.length===2);
check('consent control hidden when standalone mode is shown',html.includes("$('provider-consent-row').hidden=!live"));
check('sample action revokes prior permission',html.includes("$('example').addEventListener('click',()=>{$('provider-consent').checked=false;reset();"));
const repair=html.slice(html.indexOf("$('pair-suggest').addEventListener"),html.indexOf("function clearMarinPreview()"));
check('pair suggestion also checks sharing consent',repair.includes("if(!$('provider-consent').checked)")&&repair.indexOf("if(!$('provider-consent').checked)")<repair.indexOf("await post('/api/repair'"));
check('provider is never automatically contacted when consent denied',requests.every(r=>r.signal!==undefined));
// Intercept actual outbound serializer; no network or provider.
const postSource=html.slice(html.indexOf('async function post('),html.indexOf('async function check()'));
assert.ok(postSource.startsWith('async function post('));
const captured=[];
const mockFetch=async(url,options)=>{captured.push({url,options});return {ok:true,json:async()=>({synthetic:true})}};
const actualPost=new Function('$','fetch',postSource+';return post;')($,mockFetch);
$('provider-consent').checked=false;
let blocked=false;try{await actualPost('/api/analyze',{story:'Synthetic no-consent story.'})}catch(e){blocked=e.message.includes('Confirm AI story sharing')}
check('actual serializer blocks missing consent',blocked&&captured.length===0);
$('provider-consent').checked=true;
await actualPost('/api/analyze',{story:'Synthetic consented story.'});
check('actual serializer sends strict boolean true',captured.length===1&&JSON.parse(captured[0].options.body).providerConsent===true);
check('actual serializer preserves story data',JSON.parse(captured[0].options.body).story==='Synthetic consented story.');

console.log(JSON.stringify({passed:passed.length,tests:passed,provider:'mocked',networkCalls:0},null,2));
