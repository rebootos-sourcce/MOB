'use strict';
// Run on rebuilt engine after applying R021_STORY_ANSWER_RECONCILIATION.patch.
// Two independent actual-engine instances; simulated shared storage.
const fs=require('node:fs'),assert=require('node:assert/strict');
const code=fs.readFileSync(process.env.ENGINE||'engine.js','utf8');
const make=()=>{const m={exports:{}};return new Function('module','exports',code+'\nreturn {blankProfile,bindStore,pStore,pPersist,saveState,setProfiles:function(p){PROFILES=p;CURP=p[0]},getProfiles:function(){return PROFILES},key:PKEY};')(m,m.exports);};
const t='2026-12-14T12:00:00.000Z',t2='2026-12-14T12:01:00.000Z';
const entry=(at,text)=>({t:at,text,imprints:0,bands:{}});
const answer=id=>({yes:[id],no:[]});
function pair(initial){
 const a=make(),b=make(),p=a.blankProfile('synthetic');
 p.id='r021-synthetic';p.story.entries=[entry(t,'I feel ashamed when I speak up.')];
 if(initial)p.story.entries[0].ob=initial;
 let bytes=JSON.stringify([p]);
 for(const x of [a,b]){x.bindStore(k=>k===x.key?bytes:null,(k,v)=>{if(k===x.key)bytes=v;});x.setProfiles(x.pStore());}
 return {a,b,rows:x=>x.getProfiles()[0].story.entries,disk:()=>JSON.parse(bytes)[0].story.entries};
}
let n=0;
function check(name,fn){fn();n++;console.log('PASS',name);}
const yes=q=>assert.deepEqual(q.disk()[0].ob.yes,[46]);
check('remote exact yes survives stale unrelated local story save',()=>{const q=pair();q.rows(q.a)[0].ob=answer(46);assert.equal(q.a.pPersist(),true);q.rows(q.b).push(entry(t2,'An unrelated story.'));assert.equal(q.b.pPersist(),true);yes(q);assert.equal(q.disk().length,2);});
check('competing exact answers refuse without touching disk',()=>{const q=pair();q.rows(q.a)[0].ob=answer(46);assert.equal(q.a.pPersist(),true);q.rows(q.b)[0].ob={yes:[],no:[46]};assert.equal(q.b.pPersist(),false);assert.equal(q.b.saveState().err,'StoryAnswerConflict');yes(q);});
check('same exact answer already stored can save',()=>{const q=pair();q.rows(q.a)[0].ob=answer(46);assert.equal(q.a.pPersist(),true);q.rows(q.b)[0].ob=answer(46);assert.equal(q.b.pPersist(),true);yes(q);});
check('remote new confirmed story is not erased',()=>{const q=pair();const x=entry(t2,'Another story.');x.ob=answer(46);q.rows(q.a).push(x);assert.equal(q.a.pPersist(),true);assert.equal(q.b.pPersist(),false);assert.equal(q.disk().length,2);});
check('remote confirmation removal reconciles legacy normalized record',()=>{const q=pair(answer(46));delete q.rows(q.a)[0].ob;assert.equal(q.a.pPersist(),true);assert.equal(q.b.pPersist(),true);assert.equal(q.disk()[0].ob,undefined);});
check('remote deletion of confirmed story not resurrected',()=>{const q=pair(answer(46));q.rows(q.a).splice(0,1);assert.equal(q.a.pPersist(),true);assert.equal(q.b.pPersist(),false);assert.equal(q.disk().length,0);});
check('single session saves normally',()=>{const q=pair();q.rows(q.a)[0].ob=answer(46);assert.equal(q.a.pPersist(),true);yes(q);});
console.log(n+' actual-engine shared-storage simulation scenarios passed; not browser or atomicity proof.');
