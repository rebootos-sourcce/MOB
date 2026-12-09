// Offline library deletion keyboard focus regression; synthetic data only.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const passed=[];const check=(name,ok)=>{assert.ok(ok,name);passed.push(name)};
const start=html.indexOf('function showLibrary(){');
const stop=html.indexOf("window.addEventListener('storage'",start);
check('find current library implementation',start>=0&&stop>start);
const source=html.slice(start,stop);
check('focus restoration is in the shipped handler',source.includes("(successor||$('library-close')).focus()"));
let focused=null,confirmed=true,throwOnRemove=false,savedMessages=[],libraryMessages=[],syncs=0;
class Node {
 constructor(tag='',text='',className=''){this.tag=tag;this.textContent=text;this.className=className;this.children=[];this.handlers={};this.type=''}
 append(child){this.children.push(child)}
 replaceChildren(){this.children=[]}
 addEventListener(event,handler){this.handlers[event]=handler}
 focus(){focused=this}
 querySelectorAll(selector){if(selector==='.library-row')return this.children.filter(n=>n.className==='library-row');return []}
 querySelector(selector){if(selector==='button')return this.children.find(n=>n.tag==='button')||null;return null}
 click(){this.handlers.click?.()}
}
const list=new Node('div'),close=new Node('button'),$=id=>id==='library-records'?list:id==='library-close'?close:null;
function element(parent,tag,value,cls=''){const n=new Node(tag,value,cls);parent.append(n);return n}
let records=[];
function record(id){return {id,revision:1,artifact:{title:'Synthetic practice '+id},progress:[0,0,0,0]}}
const library=()=>({
 list:()=>records.map(x=>({...x})),
 remove:(id,revision)=>{if(throwOnRemove)throw Error('synthetic storage failure');const i=records.findIndex(r=>r.id===id&&r.revision===revision);if(i<0)throw Error('stale');records.splice(i,1)}
});
const create=new Function('library','element','$','libraryMessage','saveMessage','syncProgress','window', 'let savedId=null,savedRevision=null;'+source+';return {showLibrary,setSaved:(id,revision)=>{savedId=id;savedRevision=revision},saved:()=>({savedId,savedRevision})}');
const a=create(library,element,$,s=>libraryMessages.push(s),s=>savedMessages.push(s),()=>{syncs++},{confirm:()=>confirmed});
const button=(row,i)=>row.children.filter(n=>n.tag==='button')[i];
records=[record('one'),record('two'),record('three')];a.showLibrary();
check('three saved records rendered',list.querySelectorAll('.library-row').length===3);
const firstDel=button(list.children[0],1);firstDel.focus();firstDel.click();
check('delete removes selected entry',records.map(x=>x.id).join(',')==='two,three');
check('keyboard focus moves to next Resume button',focused===button(list.children[0],0));
check('success is announced',libraryMessages.at(-1)==='Saved practice deleted.');
const lastDel=button(list.children[1],1);lastDel.focus();lastDel.click();
check('deleting last row focuses surviving previous row',records.length===1&&focused===button(list.children[0],0));
a.setSaved('two',1);const finalDel=button(list.children[0],1);finalDel.focus();finalDel.click();
check('deleting final record focuses stable Close button',records.length===0&&focused===close);
check('deletion clears current saved reference',a.saved().savedId===null&&a.saved().savedRevision===null&&syncs===1&&savedMessages.length===1);
records=[record('cancel')];a.showLibrary();confirmed=false;const cancel=button(list.children[0],1);cancel.focus();cancel.click();
check('cancel preserves record and existing focus',records.length===1&&focused===cancel);
confirmed=true;throwOnRemove=true;const fail=button(list.children[0],1);fail.focus();fail.click();
check('failed deletion preserves record and focus',records.length===1&&focused===fail);
check('failure is announced without success message',libraryMessages.at(-1)==='Not deleted: synthetic storage failure');
console.log(JSON.stringify({passed:passed.length,checks:passed,mode:'isolated DOM double',providerCalls:0},null,2));
