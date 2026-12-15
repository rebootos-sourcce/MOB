'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),read=p=>fs.readFileSync(p,'utf8');
const base=read('engine.js'),schema=read('atuned_src/engine/schema.js'),av=read('atuned_src/engine/avatargraph.js');
const a=base.indexOf('function storeMergeStoryAnswers('),b=base.indexOf('function saveState(){',a),i=schema.indexOf('function storeMergeStoryAnswers('),j=schema.indexOf('function saveState(){',i);
assert(a>=0&&b>a&&i>=0&&j>i);
const code=base.slice(0,a)+schema.slice(i,j)+base.slice(b)+'\n'+av;
const make=()=>new Function('module','exports',code+';return {blankProfile,bindStore,pStore,pPersist,saveState,validateProfile,practiceDo,prProto,traceFromRecord,traceStorySupportReadEdges,AVATAR_GRAPH,set(p){PROFILES=p;CURP=p[0]},get(){return PROFILES},key:PKEY};')({exports:{}},{});
const t='2026-12-15T08:00:00.000Z',t2='2026-12-15T08:01:00.000Z',story='I feel ashamed and my chest is tight when I speak up at work.';
const entry=(time,text)=>({t:time,text,imprints:0,bands:{}});
let n=0;function check(name,fn){try{fn();n++;console.log('PASS',name)}catch(e){throw Error(name+': '+e.message);}}
function pair(){const a=make(),b=make(),p=a.blankProfile('test');p.id='r057';p.story.entries=[entry(t,story)];let disk=JSON.stringify([p]),writes=0,reads=0,swap=null;
 for(const x of [a,b]){x.bindStore(k=>{if(k!==x.key)return null;reads++;if(swap&&reads===swap.read){disk=swap.bytes;swap=null;}return disk;},(k,v)=>{if(k===x.key){writes++;disk=v;}});x.set(x.pStore());}
 return {a,b,rows:x=>x.get()[0].story.entries,disk:()=>JSON.parse(disk),writes:()=>writes,changeOnSecondRead:bytes=>{swap={read:reads+2,bytes}}};}
for(const mode of ['new','edit','delete'])check('remote unconfirmed story '+mode+' preserved',()=>{let q=pair();if(mode==='new')q.rows(q.a).push(entry(t2,'new remote story'));if(mode==='edit')q.rows(q.a)[0].text='new words';if(mode==='delete')q.rows(q.a).pop();assert(q.a.pPersist());assert.equal(q.b.pPersist(),false);assert.equal(q.writes(),1);});
check('same edit can save',()=>{let q=pair();q.rows(q.a)[0].text=q.rows(q.b)[0].text='same words';assert(q.a.pPersist());assert(q.b.pPersist());});
check('remote answer merges with unrelated local story',()=>{let q=pair();q.rows(q.a)[0].ob={yes:[46],no:[]};assert(q.a.pPersist());q.rows(q.b).push(entry(t2,'new local story'));assert(q.b.pPersist());assert.deepEqual(q.disk()[0].story.entries[0].ob.yes,[46]);});
check('prewrite drift refuses without overwrite',()=>{let q=pair();const other=q.disk();other[0].name='remote';q.changeOnSecondRead(JSON.stringify(other));assert.equal(q.b.pPersist(),false);assert.equal(q.b.saveState().err,'StoreChangedBeforeWrite');assert.equal(q.writes(),0);});
const E=make(),on=read('atuned_src/ui/onboard.js'),rel=read('atuned_src/ui/release.js'),rit=read('atuned_src/ui/ritual.js');
function cut(s,a,b){let i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i);return s.slice(i,j);}
const graph=cut(on,'function obV2GraphReady(','function obV2ReleaseReady(');
function graphHost(mode){let p=E.blankProfile('graph');p.id='g';p.story.entries=[{t,text:story,imprints:3,bands:{},ob:{yes:[46],no:[]}}];p=E.validateProfile(p).profile;let saved=JSON.parse(JSON.stringify(p));
 if(mode==='live-no')p.story.entries[0].ob={yes:[],no:[46]};if(mode==='disk-no')saved.story.entries[0].ob={yes:[],no:[46]};if(mode==='conflict')saved.story.entries.push({t:t2,text:story,imprints:3,bands:{},ob:{yes:[],no:[46]}});if(mode==='unanswered')delete saved.story.entries[0].ob;if(mode==='different-story')saved.story.entries[0].t=t2;if(mode==='different-text')saved.story.entries[0].text=story+' I am ashamed.';
 if(mode==='other-answer')p.story.entries[0].ob.no=[47];
 if(mode==='other-yes')saved.story.entries[0].ob.yes=[46,47];
 if(mode==='same-other-answer'){p.story.entries[0].ob.no=[47];saved.story.entries[0].ob.no=[47];}
 if(mode==='normalized-ob')p.story.entries[0].ob={no:[],yes:[46]};
 if(mode==='verdict-drift'){p.story.entries[0].verdicts=[{seat:'root',v:'yes'}];assert(E.validateProfile(p).ok,'valid changed Journal verdict');}
 if(mode==='invalid-live')p.story.entries[0].ob.no=[46];
 let calls=0;const fn=new Function('CURP','obV2Enabled','STORE_BOUND','STORE','PKEY','validateProfile','traceFromRecord','traceStorySupportReadEdges','AVATAR_GRAPH','srcSafe',graph+';return obV2GraphReady;')(p,()=>mode!=='disabled',true,{get:()=>JSON.stringify([saved])+(mode==='drift'&&++calls>1?' ':'')},'p',E.validateProfile,E.traceFromRecord,E.traceStorySupportReadEdges,E.AVATAR_GRAPH,()=>false);
 return fn(mode==='owner'?{}:p,[46]);}
check('live and durable exact consent',()=>assert(graphHost('yes')));
for(const mode of ['live-no','disk-no','conflict','unanswered','disabled','drift','owner','different-story','different-text'])check('graph refuses '+mode,()=>assert(!graphHost(mode)));
const pick=cut(rel,'function relGraphPick(','function relPick(');
for(const [mode,expected] of [['yes',1],['no',0],['synthetic',0],['owner',0],['legacy',1]])check('graph launch '+mode,()=>{let owner={},calls=0,from;const f=new Function('CURP','obV2Enabled','obV2GraphReady','relPick','status',pick+';return relGraphPick;')(owner,()=>mode!=='legacy',()=>mode!=='no',(ids,o)=>{calls++;from=o},()=>{});assert.equal(f([46],mode==='owner'?{}:owner,mode!=='synthetic'),!!expected);assert.equal(calls,expected);if(expected)assert.equal(!!from,mode!=='legacy');});
const guard=cut(rel,'function relV2Owner(','function relV2Refuse(');
for(const [mode,expected] of [['yes',true],['revoked',false],['outside',false],['owner',false]])check('graph run '+mode,()=>{let owner={},RUN={id:'r',v2Intent:{graph:true,owner,id:'r',ids:[46]},pick:[{i:46}],queue:[{i:46}],plan:[(mode==='outside'?'47':'46')+':LRlimit:0'],quickLimit:null,rerun:false};const f=new Function('RUN','CURP','obV2Enabled','obV2GraphReady','obV2ReleaseReady',guard+';return relV2Current();');assert.equal(f(RUN,mode==='owner'?{}:owner,()=>true,()=>mode!=='revoked',()=>false),expected);});
const rsrc=cut(rit,'var RIT_V2_VIEW=','function ritRender(){');
function practiceHost(state){let p=E.blankProfile('ritual');p.id='r';p.story.entries=[{t,text:story,imprints:3,bands:{},ob:{yes:[46],no:[]}}];let P=p.practice;
 for(const [a,args] of [['goal_create',{id:'g',title:'Goal'}],['behavior_define',{id:'b',goal_id:'g',behavior:'One action'}],['protocol_add',{id:'pr',class:'behavior',objective_id:'b',target_patterns:['addr:46'],steps:[{type:'real_world_action',instruction:'One action'}],generated_by:{system:'v2-becoming',model_version:'0'}}],['protocol_accept',{id:'pr'}],['ritual_create',{id:'rr',protocol_id:'pr',title:'Goal'}],['event_schedule',{id:'ev',ritual_id:'rr',scheduled_at:t}]]){let z=E.practiceDo(P,a,args,t);assert(z.ok);P=z.P;}
 if(state==='available'){let z=E.practiceDo(P,'event_move',{id:'ev',to:'available'},t);assert(z.ok);P=z.P;}p.practice=P;p=E.validateProfile(p).profile;let bytes=JSON.stringify([p]),writes=0;
 const h=new Function('CURP','obV2Enabled','ritOwn','STORE_BOUND','STORE','PKEY','validateProfile','practiceDo','prProto','traceFromRecord','traceStorySupportReadEdges','AVATAR_GRAPH','esc','pSave',rsrc+';return {ritV2HTML,ritV2Act};')(p,()=>true,()=>true,true,{get:()=>bytes},'p',E.validateProfile,E.practiceDo,E.prProto,E.traceFromRecord,E.traceStorySupportReadEdges,E.AVATAR_GRAPH,String,()=>{writes++;bytes=JSON.stringify([p]);return true;});
 return {h,p,writes:()=>writes};}
for(const state of ['scheduled','available'])check('resume existing '+state+' no duplicate',()=>{let q=practiceHost(state);assert(q.h.ritV2HTML().includes('Start practice'));assert(q.h.ritV2Act('rr','start',true));assert.equal(q.p.practice.practice_events.length,1);assert.equal(q.p.practice.practice_events[0].status,'started');assert.equal(q.writes(),1);});
check('explicit skip without completion or evidence',()=>{let q=practiceHost('available');assert(q.h.ritV2HTML().includes('Skip this practice'));assert(q.h.ritV2Act('rr','skip',true));assert.equal(q.p.practice.practice_events[0].status,'skipped');assert.equal(q.p.practice.evidence.length,0);assert.equal(q.p.practice.outcomes.length,0);});
check('optional effect separate and visible',()=>{let q=practiceHost('available');for(const act of ['start','complete','unchanged']){q.h.ritV2HTML();assert(q.h.ritV2Act('rr',act,true));}assert(q.h.ritV2HTML().includes('No change reported'));assert.equal(q.p.practice.outcomes.length,0);});
const nav=cut(on," var k=b.getAttribute('data-ob');"," if(k==='v2practice'){");
for(const [k,step,trusted,slot,top,expected] of [['next',0,true,true,false,true],['next',5,true,true,false,false],['back',6,true,true,false,true],['storydone',5,false,true,false,false],['storyskip',5,true,false,false,false],['endin',8,true,true,false,true],['skip',3,true,false,true,true],['skip',3,false,false,true,false],['done',7,true,false,false,false]])check('navigation '+[k,step,trusted,slot,top].join('/'),()=>{const f=new Function('OB','OB_END','b','e',nav+';return true;');assert.equal(!!f({v2Preview:true,step},8,{getAttribute:()=>k,closest:q=>q.includes('obx-top')?top:slot},{isTrusted:trusted}),expected);});
console.log(n+' balanced actual-source/engine scenarios passed (simulated host and shared store).');

for(const mode of ['other-answer','other-yes'])check('exact source answer drift refuses '+mode,()=>assert(!graphHost(mode)));
check('matching exact source unrelated answer is permitted',()=>assert(graphHost('same-other-answer')));
console.log(n+' R063 actual source checks (3 new, 38 inherited; simulated storage/host).');

check('equivalent omitted defaults and reordered answer keys permit current consent',()=>assert(graphHost('normalized-ob')));
check('changed Journal verdict refuses exact recommendation',()=>assert(!graphHost('verdict-drift')));
check('invalid live answer set refuses exact recommendation',()=>assert(!graphHost('invalid-live')));
console.log(n+' R063 complete actual source checks (6 new, 38 inherited; simulated storage/host).');
