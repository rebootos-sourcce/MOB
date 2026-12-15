'use strict';
// Execute actual delegated V2 onboarding handler with controlled DOM-event
// doubles. Not an actual browser; event trust is tested at the handler seam.
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('atuned_src/ui/onboard.js','utf8');
const i=src.indexOf('/* ---- one listener for the whole sheet ---- */'),j=src.indexOf('/* THE HAND OFF, WRITTEN',i);
assert(i>=0&&j>i);new Function(src);
function run(s){
 const OB={open:true,v2Preview:s.preview!==false,step:s.step,ans:{},plan:{ok:true,addrs:[46]},rec:false,commit:{ok:true,t:'t',text:'story'}};
 let listener,commit=0,release=0,redraw=0;
 const el={getAttribute:k=>k==='data-obi'?String(s.addr??46):k==='data-obans'?(s.val??'yes'):k==='data-ob'?s.action:null,
 closest:q=>q==='#ob .obx-slot'?(s.active===false?null:{}):q==='[data-obans]'&&s.action==='answer'?el:q==='[data-ob]'&&s.action!=='answer'?el:null};
 new Function('addEventListener','OB','obV2Stale','obAllRows','obRenderKeep','obCommit','obV2ReleaseReady','obClose','relPick',src.slice(i,j))((type,fn)=>{listener=fn},OB,()=>false,()=>[{n:{i:46}}],()=>redraw++,()=>commit++,()=>true,()=>{},()=>release++);
 listener({isTrusted:s.trusted!==false,target:el});
 return {answer:OB.ans[46]??null,commit,release,redraw,extra:OB.ans[99]??null};
}
const cases=[
 {name:'active trusted exact yes',action:'answer',step:6,allow:true},
 {name:'synthetic yes refused',action:'answer',step:6,trusted:false},
 {name:'outgoing card refused',action:'answer',step:6,active:false},
 {name:'wrong step refused',action:'answer',step:7},
 {name:'address not in mirror refused',action:'answer',step:6,addr:99},
 {name:'active trusted exact no',action:'answer',step:6,val:'no',allow:true},
 {name:'active trusted commit',action:'mirrorcommit',step:6,allow:true},
 {name:'synthetic commit refused',action:'mirrorcommit',step:6,trusted:false},
 {name:'outgoing commit refused',action:'mirrorcommit',step:6,active:false},
 {name:'wrong step commit refused',action:'mirrorcommit',step:7},
 {name:'active trusted release',action:'release',step:7,allow:true},
 {name:'synthetic release refused',action:'release',step:7,trusted:false},
 {name:'wrong step release refused',action:'release',step:6},
 {name:'outgoing release refused',action:'release',step:7,active:false},
 {name:'V1 legacy answer unchanged',action:'answer',step:7,trusted:false,active:false,preview:false,allow:true},
 {name:'V1 legacy commit unchanged',action:'mirrorcommit',step:7,trusted:false,preview:false,allow:true},
 {name:'V1 legacy release unchanged',action:'release',step:6,trusted:false,preview:false,allow:true}
];
for(const s of cases){const q=run(s);assert.equal(!!(q.answer||q.commit||q.release||q.extra),!!s.allow,s.name);
 if(!s.allow)assert.equal(q.redraw,0,s.name);
 if(s.allow&&s.action==='answer')assert.equal(q.answer,s.val??'yes',s.name);
 console.log('PASS '+s.name);}
console.log(cases.length+' V2 trusted gesture seam checks passed.');
