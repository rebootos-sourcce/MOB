// Synthetic DOM-double safety regression. No provider, network or personal stories.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import './contract.js';
const C=globalThis.ATUNED;
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const passed=[];const check=(label,ok)=>{assert.ok(ok,label);passed.push(label)};
const marker='function review(a){',end="$('form').addEventListener";
const pos=html.indexOf(marker),stop=html.indexOf(end,pos);
check('support UI review handler found exactly once',pos>=0&&stop>pos&&html.split(marker).length===2);
const handler=html.slice(pos,stop);
const nodes=new Map();
function $(id){if(!nodes.has(id))nodes.set(id,{hidden:false,value:'',checked:false,disabled:false,textContent:'',children:[],replaceChildren(){this.children=[]}});return nodes.get(id)}
const hide=id=>$(id).hidden=true,show=id=>$(id).hidden=false;
const element=(parent,tag,text)=>parent.children.push({tag,textContent:text});
let message='',focusTarget='';
const status=s=>{message=s},focus=id=>{focusTarget=id};
const story='Synthetic meeting story: I feel anxious when presenting.';
const make=new Function('C','story','$','hide','show','element','status','focus',
  'let analysis=null;'+handler+';return {review,current:()=>analysis};');
const app=make(C,story,$,hide,show,element,status,focus);
const baseline=Object.fromEntries(C.fields.map(k=>[k,'']));
const support={...baseline,title:'Synthetic support response',coreStory:'Synthetic qualified support guidance.',centralBelief:'',evidence:[],status:'support'};
app.review(support);
check('support view displays message as text', $('support-guidance').textContent===support.coreStory&&!$('support-guidance').hidden);
check('support heading does not ask to accept a belief',$('review-heading').textContent==='Support before practice');
check('support view hides belief editing and other interpretation inputs',['review-title','review-core','review-belief','review-belief-label','review-details'].every(id=>$(id).hidden));
check('support view hides and disables practice acceptance',$('review-consent').hidden&&$('create').hidden&&$('create').disabled&&$('confirm').disabled&&!$('confirm').checked);
check('support is visible in review panel, no result opened',!$('review').hidden&&focusTarget==='review'&&app.current().status==='support');
check('support guidance is announced and practice unavailable',message.includes('Practice generation is unavailable'));
const normal={...baseline,title:'Synthetic situation',coreStory:'Story as reported.',centralBelief:'I might be dismissed.',evidence:['I feel anxious'],status:'review'};
app.review(normal);
check('ordinary review restores all hidden controls',['review-title','review-core','review-belief','review-belief-label','review-consent','review-details','create'].every(id=>!$(id).hidden));
check('ordinary review removes old support guidance',$('support-guidance').hidden&&$('support-guidance').textContent==='');
check('ordinary review retains explicit consent',!$('confirm').disabled&&!$('confirm').checked&&$('create').disabled);
check('ordinary review shows source evidence',$('evidence').children.some(x=>x.textContent.includes('I feel anxious')));
console.log(JSON.stringify({passed:passed.length,checks:passed,providerCalls:0},null,2));
