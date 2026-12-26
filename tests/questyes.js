/* "I see something here", quest slice 3, the yes. The quest a yes writes, the
   release that counts for it and the one that does not, later, a no rested,
   Closed read and never stored, and the record carried out and back. Node
   only, against engine.js. */
const E=require('../engine.js');
let st={}; E.bindStore(k=>st[k]||null,(k,v)=>{st[k]=v;return true;});
let n=0,f=0; const ok=(c,m)=>{n++; if(!c){f++; console.log('  FAIL  '+m);} };
const J=JSON.stringify, C=E.CHILD.map(c=>c.nm), DAY=86400000, NOW=Date.now();
const load=nm=>{const x=E.PEOPLE.find(y=>y.nm===nm), r=E.blankProfile(); r.name=nm;
 C.forEach(c=>r.axes[c]={held:x.c[c]||0,opp:(x.rep&&x.rep[c])||0});
 const LS=E.LAWSET[x.nm]||{_:E.LAW_DEFAULT}; E.SINAMES.forEach(l=>r.laws[l]=LS[l]!==undefined?LS[l]:LS._);
 r.soul={doms:[x.dom],arcs:[x.a1,x.a2],roots:[]}; const q=E.pImport(J(r)); if(!q)throw new Error(E.importError()); E.compute(); return q;};
const RK=E.PKEY+'.receipts';
const rcpt=(p,id,addr)=>{const o=JSON.parse(st[RK]||'{"v":1,"rows":[]}'); o.rows.push({id,pid:p.id,t:new Date().toISOString(),origin:'release',addr}); st[RK]=J(o);};
/* a release the way the two release screens keep one: the writers, the run line,
   then the quest told its id */
const release=(p,nm,ids,sid)=>{const s=E.questPickSab(E.compute(),nm);
 if(s)E.questPickRun(p,E.questPickPlaces(s).filter(x=>ids.indexOf(x.i)>=0));
 rcpt(p,sid,ids);
 E.relHitExecute(p,sid,[{fam:'sab',nm}],NOW); E.saveProfile(p); E.loadProfile(p); E.compute();};

let p=load('Lance 15'), x=E.questPickRead(p,'People-Pleaser');
ok(E.questPickSay({ok:true,rule:3,...x}).indexOf('I see something here. Your People-Pleaser.')===0,'she leads with his words: '+E.questPickSay({ok:true,rule:3,...x}));
ok(/Do you want to do that, now or later\?$/.test(E.questPickSay({ok:true,rule:3,...x})),'and asks once, last');
const b=E.blankProfile(); E.loadProfile(b);
ok(E.questPickSay(E.questPick(b,{}))==='You haven\'t told me anything yet. Tell me what happened and I\'ll look.','nothing qualifies: one kind line, no question');
p=load("Lance 15");

/* yes, later */
ok(E.questSideMine(p)===false,'nothing saved, nothing lit');
let y=E.questPickYes(p,'People-Pleaser',{start:false,w0:x.w,now:NOW});
ok(y.ok&&y.waits,'later is saved: '+J(y.why));
E.questKeep(p,y);
let run=E.questPickOpen(p,'People-Pleaser');
ok(run&&E.questState(run).status==='accepted','saved, not started: '+J(run&&E.questState(run).status));
ok(E.questSideMine(p)===true,'the pocket lights once it is waiting');
ok(E.questActive(p,'side').length===0,'and it is not under way');
ok(E.validateProfile(JSON.parse(J(p))).ok,'the record with it passes the boundary: '+J(E.validateProfile(JSON.parse(J(p))).why));
ok(E.questPickRead(p,'People-Pleaser').pct===null,'nothing released: no percent is made up');
ok(J(E.questPickMine(p,NOW).started)===J(['People-Pleaser']),'it counts as one of theirs for the next pick');

/* yes, now; a release elsewhere is not its day */
y=E.questStart(p,run.id,{by:'person'}); E.questKeep(p,y);
ok(E.questState(E.questPickOpen(p,'People-Pleaser')).status==='active','started when they say run');
rcpt(p,'release_ELSE1',[1]); E.relHitExecute(p,'release_ELSE1',[{fam:'sab',nm:'Stickler'}],NOW);
let d=E.questDid(p,run.id,{kind:'release',id:'release_ELSE1'},{by:'person'});
ok(!d.ok&&/did not reach/.test(d.errs[0]),'a release that did not reach the pattern does not count: '+J(d.errs||d.ok));
ok(!E.questComplete(p,run.id,{by:'person'}).ok,'and nothing is finished');
x=E.questPickRead(p,'People-Pleaser');
release(p,'People-Pleaser',x.bite.ids,'release_R001');
d=E.questDid(p,run.id,{kind:'release',id:'release_R001'},{by:'person'}); ok(d.ok,'one that reached it counts: '+J(d.errs)); E.questKeep(p,d);
run=E.questPickOpen(p,'People-Pleaser');
x=E.questPickRead(p,'People-Pleaser');
ok(x.pct===35,'the percent is worked from the weight on the day of the yes: '+x.pct);
ok(E.questPickClosed(p,run)===false,'still forming: not closed');
d=E.questComplete(p,run.id,{by:'person'}); ok(!d.ok&&/still running/.test(d.errs[0]),'one kept day does not finish a pattern that still forms: '+J(d.errs||d.ok));
for(let i=2;i<5&&E.questPickRead(p,'People-Pleaser');i++)release(p,'People-Pleaser',E.questPickRead(p,'People-Pleaser').bite.ids,'release_R00'+i);
ok(!E.questPickSab(E.compute(),'People-Pleaser'),'three releases stop it forming');
ok(E.questPickClosed(p,E.questPickOpen(p,'People-Pleaser'))===true,'and it reads closed');
ok(E.questComplete(p,run.id,{by:'person'}).ok,'so it can be finished');

/* a no rests it a week, a second a month */
let q=load('Lance 15');
let t=E.questTurnDown(q,E.questPickDef(q,'People-Pleaser'),{by:'person',now:NOW-3*DAY}); ok(t.ok,'a no is kept: '+J(t.why)); E.questKeep(q,t);
ok(J(E.questPickMine(q,NOW).resting)===J(['People-Pleaser']),'resting after three days');
ok(E.questPick(q,E.questPickMine(q,NOW)).nm!=='People-Pleaser','and not offered again');
ok(E.questPickMine(q,NOW+5*DAY).resting.length===0,'back after a week');
ok(E.questSideMine(q)===false,'a no lights nothing');
t=E.questTurnDown(q,E.questPickDef(q,'People-Pleaser'),{by:'person',now:NOW+8*DAY}); E.questKeep(q,t);
ok(E.questPickMine(q,NOW+20*DAY).resting.length===1&&E.questPickMine(q,NOW+40*DAY).resting.length===0,'a second no rests it a month');

/* one side quest under way; another yes is saved for later */
E.questKeep(q,E.questPickYes(q,'Stickler',{now:NOW}));
y=E.questPickYes(q,'Judge',{now:NOW}); ok(y.ok&&y.waits,'a second yes is saved for later, not refused: '+J(y.why));

/* every saboteur can be a quest the boundary takes */
const bad=E.ALL_SAB.filter(s=>!s.unnamed).filter(s=>{const r=load("Lance 15"), z=E.questPickYes(r,s.nm,{now:NOW}); if(!z.ok)return true;
 E.questKeep(r,z); return !E.validateProfile(JSON.parse(J(r))).ok||!E.questPickOpen(r,s.nm);}).map(s=>s.nm);
ok(!bad.length,'a yes writes a record that loads, for every saboteur: '+bad.join(', '));

console.log('questyes: '+(n-f)+' passed, '+f+' failed');
process.exit(f?1:0);
