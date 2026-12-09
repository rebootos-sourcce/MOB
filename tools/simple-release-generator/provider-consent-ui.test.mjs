// Connected AI consent checks for simplified one-click Generate UI.
// Synthetic only; no external provider or network. Node 22+.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const passed=[];
function check(label,v){assert.ok(v,label);passed.push(label)}
check('explicit consent control present',html.includes('id="provider-consent" type="checkbox"'));
check('provider consent hidden by default',html.includes('id="provider-consent-row" class="consent" hidden'));
check('offline connection hides provider consent',html.includes("$('provider-consent-row').hidden=!live"));
check('story edit revokes provider permission',html.includes("$('provider-consent').checked=false;reset()"));
check('Generate refuses unchecked consent',html.includes("if(!$('provider-consent').checked){status('Confirm AI story sharing to generate.'"));
check('no manual import popup in the DOM',!html.includes('id="paste"')&&!html.includes('id="import"'));
check('repair suggestion separately requires consent',html.includes("if(!$('provider-consent').checked){pairMessage("));
check('one Generate call requests draft',html.includes("const response=await post('/api/generate-draft'"));
check('draft response is explicitly unconfirmed',html.includes("response.reviewStatus!=='unconfirmed-draft'"));
check('support-only analysis never requests practice',html.includes("if(analysis.status==='support'){status("));
check('generation catches errors inline',html.includes("status(error.message||'Generation failed. Please try again.',true)"));
const snippet=html.slice(html.indexOf('async function post('),html.indexOf('async function check()'));
check('actual post function found',snippet.startsWith('async function post('));
const captured=[],controls=new Map();
function $(id){if(!controls.has(id))controls.set(id,{checked:false});return controls.get(id)}
const fetch=async(url,options)=>{captured.push({url,options});return{ok:true,json:async()=>({test:true})}};
const post=new Function('$','fetch',snippet+';return post;')($,fetch);
let denied=false;try{await post('/api/analyze',{story:'Synthetic denied.'})}catch(e){denied=e.message.includes('Confirm AI story sharing')}
check('unchecked POST is refused',denied&&captured.length===0);
$('provider-consent').checked=true;
await post('/api/analyze',{story:'Synthetic accepted.'});
check('checked POST includes boolean consent',captured.length===1&&JSON.parse(captured[0].options.body).providerConsent===true);
check('POST preserves synthetic story',JSON.parse(captured[0].options.body).story==='Synthetic accepted.');
check('POST keeps same-origin path',captured[0].url==='/api/analyze');
$('provider-consent').checked=false;
let secondDenied=false;try{await post('/api/generate',{story:'Another synthetic.'})}catch{secondDenied=true}
check('revoked consent blocks later practice request',secondDenied&&captured.length===1);
console.log(JSON.stringify({passed:passed.length,tests:passed,provider:'mocked',networkCalls:0},null,2));
