// Regression for stale saved-practice modal snapshots. Synthetic only.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
let passed=0;const check=(name,yes)=>{assert.ok(yes,name);passed++};
const start=html.indexOf('function showLibrary(){'),end=html.indexOf("window.addEventListener('storage'",start);
check('reads current library handler',start>=0&&end>start);
const src=html.slice(start,end);
check('Resume refetches by record ID',src.includes("const current=library().list().find(entry=>entry.id===r.id)"));
check('refuses deleted records',src.includes("throw Error('Saved practice no longer exists. Refresh the library.')"));
class El{
 constructor(tag='',text='',cls=''){this.tag=tag;this.textContent=text;this.className=cls;this.children=[];this.handlers={};}
 append(child){this.children.push(child)}
 replaceChildren(){this.children=[]}
 addEventListener(kind,fn){this.handlers[kind]=fn}
 click(){return this.handlers.click?.()}
 focus(){}
 querySelectorAll(query){return query==='.library-row'?this.children.filter(x=>x.className==='library-row'):[]}
 querySelector(query){return query==='button'?this.children.find(x=>x.tag==='button'):null}
}
const nodes=new Map(),$=id=>{if(!nodes.has(id))nodes.set(id,new El());return nodes.get(id)};
function element(parent,tag,text,cls=''){const el=new El(tag,text,cls);parent.append(el);return el}
let revisions=0,entries=[],opened=[],messages=[],writes=0;
const library=()=>({
 list:()=>{revisions++;return entries.map(x=>({...x,artifact:{...x.artifact}}))},
 remove:(id)=>{writes++;entries=entries.filter(x=>x.id!==id)}
});
const openRecord=r=>opened.push(r);
const factory=new Function('library','element','$','openRecord','libraryMessage','saveMessage','syncProgress','window','let savedId=null,savedRevision=null;'+src+'return {showLibrary}');
const ui=factory(library,element,$,openRecord,m=>messages.push(m),()=>{},()=>{}, {confirm:()=>true});
const saved=(id,rev)=>({id,revision:rev,artifact:{title:'Synthetic '+id+' v'+rev},progress:[0,0,0,0]});
entries=[saved('a',1),saved('b',1)];ui.showLibrary();
check('two records rendered',$('library-records').querySelectorAll('.library-row').length===2);
const resume=$('library-records').children[0].children.find(x=>x.tag==='button');
entries[0]=saved('a',2);resume.click();
check('resume retrieves latest revision',opened.length===1&&opened[0].revision===2);
check('resume retrieves latest artifact',opened[0].artifact.title==='Synthetic a v2');
check('resume rereads storage on click',revisions>=2);
check('reading has no storage writes',writes===0);
const b=$('library-records').children[1].children.find(x=>x.tag==='button');
entries=entries.filter(x=>x.id!=='b');b.click();
check('deleted record cannot be reopened',opened.length===1);
check('deleted record reports safe error',messages.at(-1)==='Saved practice no longer exists. Refresh the library.');
check('error does not mutate saved records',writes===0&&entries.length===1);
console.log(JSON.stringify({passed,networkCalls:0,provider:'mocked',nativeBrowser:'not run'}));
