// Round 34: inspect the actual app's one-click Generate handler with synthetic deferred requests.
// Native: node tools/simple-release-generator/generate-ux.test.mjs
// No network, secrets, user stories or provider calls.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8'),passed=[];
const check=(name,v)=>{assert.ok(v,name);passed.push(name)};
const tests=['Simple Release Generator','ONE STORY · ONE IMPRESSION','Try a sample','Bring in an interpretation','Describe what happened, how it feels'];
const beforeBody=html.slice(html.indexOf('<body'),html.indexOf('<script>'));
check('unwanted copy absent from rendered HTML',tests.every(x=>!beforeBody.includes(x)));
check('one primary Generate button',/<button class="generate-button" id="generate" type="submit">Generate<\/button>/.test(beforeBody));
check('legacy handoff contains no visible content',/<section id="handoff" hidden aria-hidden="true"><\/section>/.test(beforeBody));
check('unwanted sample and import controls removed',!beforeBody.includes('id="example"')&&!beforeBody.includes('id="paste"')&&!beforeBody.includes('id="import"'));
check('viewport includes safe-area support',html.includes('viewport-fit=cover'));
check('iOS and Android responsive rules exist',html.includes('data-platform="ios"')&&html.includes('data-platform="android"')&&html.includes('env(safe-area-inset-bottom)'));
check('mobile keyboard is not zoom-prone',html.includes('#story{min-height:210px;padding:19px 18px;font-size:16px'));
const prelude=html.slice(html.indexOf('const platformName='),html.indexOf('const C=ATUNED,'));
function detect(agent,platform,touches=0){const doc={documentElement:{dataset:{}}};new Function('navigator','document',prelude)({userAgent:agent,platform,maxTouchPoints:touches},doc);return doc.documentElement.dataset.platform}
check('iPhone detected',detect('Mozilla/5.0 (iPhone; CPU iPhone OS 19_0)','iPhone')==='ios');
check('iPad desktop user-agent detected',detect('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15)','MacIntel',5)==='ios');
check('Android detected',detect('Mozilla/5.0 (Linux; Android 16; Pixel)','Linux armv8')==='android');
check('desktop not mislabeled mobile',detect('Mozilla/5.0 (Windows NT 10.0)','Win32')==='other');
const core=html.slice(html.indexOf('let flowController=null;'),html.indexOf('function review(a){'));
const form=html.slice(html.indexOf("$('form').addEventListener"),html.indexOf("$('confirm').addEventListener"));
check('real current async source recovered',core.includes('function reset()')&&form.includes("post('/api/generate'"));
const nodes=new Map(),events=[],pending=[];let focused='';
function $(id){if(!nodes.has(id))nodes.set(id,{id,hidden:id==='handoff'||id==='review'||id==='result',value:'',checked:false,disabled:false,open:false,textContent:'',handlers:{},addEventListener(t,fn){this.handlers[t]=fn},close(){this.open=false},focus(){focused=id}});return nodes.get(id)}
class Controller{constructor(){this.signal={aborted:false}}abort(){this.signal.aborted=true}}
const post=(url,data,signal)=>new Promise((resolve,reject)=>pending.push({url,data,signal,resolve,reject}));
const app=new Function('$','post','AbortController','events',
 "let story='',analysis=null,practice=null,artifact=null,stage='',epoch=0,busy=false,previousEdit=null,pairAddress=null,progress=[],savedId=null,savedRevision=null,live=false;\n"+
 "const C={emptyProgress:()=>[0,0,0,0],review:(a)=>a,validate:(p)=>p};\n"+
 "function hide(id){$(id).hidden=true}function status(m,error){events.push({type:'status',m,error})}\n"+
 "function clearMarin(){}function cancelRepair(){}function render(p){practice=p;events.push({type:'render'});}\n"+
 core+'\n'+form+'\n'+
 "return {setLive:v=>live=v,state:()=>({story,analysis,practice,epoch,busy,active:!!flowController})}"
)($,post,Controller,events);
const submit=()=> $('form').handlers.submit({preventDefault(){}});
$('story').value='Synthetic prompt about being unheard.';
await submit();
check('static mode makes no AI request',pending.length===0);
check('static mode gives honest inline feedback',events.at(-1).m.includes('not connected')&&$('handoff').hidden);
app.setLive(true);
await submit();
check('connected generation requires consent',pending.length===0&&focused==='provider-consent');
$('provider-consent').checked=true;
const first=submit();
check('first provider call interprets story',pending.length===1&&pending[0].url==='/api/analyze');
pending[0].resolve({status:'review',title:'Synthetic impression'});
for(let i=0;i<4&&pending.length<2;i++)await Promise.resolve();
check('second provider call generates automatically',pending.length===2&&pending[1].url==='/api/generate'&&pending[1].data.confirmed===true);
check('no intermediate popup appears',!events.some(e=>e.type==='review')&&$('handoff').hidden&&$('review').hidden);
pending[1].resolve({sections:[{label:'synthetic'}]});await first;
check('single Generate action renders output',events.filter(e=>e.type==='render').length===1);
$('story').value='Synthetic urgent situation needing support.';$('provider-consent').checked=true;
const support=submit();
pending[2].resolve({status:'support',coreStory:'Seek appropriate human support.'});await support;
check('support route never triggers practice generation',pending.length===3);
check('support guidance appears inline',events.at(-1).type==='status'&&events.at(-1).m.includes('Seek appropriate human support.'));
$('story').value='Synthetic subsequent narrative.';$('provider-consent').checked=true;
const failure=submit();pending[3].reject(new Error('Synthetic service unavailable'));await failure;
check('provider errors stay inline without import UI',events.some(x=>x.m?.includes('Synthetic service unavailable'))&&$('handoff').hidden);
$('story').value='Synthetic story for cancellation.';$('provider-consent').checked=true;
const obsolete=submit();
check('new request can begin',pending.length===5);
$('story').handlers.input({});
check('editing while generating aborts request',pending[4].signal.aborted);
pending[4].resolve({status:'review',title:'stale'});await obsolete;
check('stale result does not trigger another provider call',pending.length===5);
check('story edit revokes consent',!$('provider-consent').checked);
console.log(JSON.stringify({passed:passed.length,tests:passed,providerCalls:0,mode:'synthetic inline-source'},null,2));
