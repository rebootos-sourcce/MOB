/* "What should I work on?", quest slice 2. The three worked examples in the
   design to the number, the promise equal to a real release, no release that
   lowers a percent, the bite cut to what is left, no made up pick, and the
   shared reading put back. Node only, against engine.js. */
const E=require('../engine.js');
let st={}; E.bindStore(k=>st[k]||null,(k,v)=>{st[k]=v;return true;});
let n=0,f=0; const ok=(c,m)=>{n++; if(!c){f++; console.log('  FAIL  '+m);} };
const J=JSON.stringify, C=E.CHILD.map(c=>c.nm);
const rec=nm=>{const p=E.PEOPLE.find(x=>x.nm===nm), r=E.blankProfile(); r.name=nm;
 C.forEach(c=>r.axes[c]={held:p.c[c]||0,opp:(p.rep&&p.rep[c])||0});
 const LS=E.LAWSET[p.nm]||{_:E.LAW_DEFAULT}; E.SINAMES.forEach(l=>r.laws[l]=LS[l]!==undefined?LS[l]:LS._);
 r.soul={doms:[p.dom],arcs:[p.a1,p.a2],roots:[]}; return r;};
const load=nm=>{const p=rec(nm); E.loadProfile(p); E.compute(); return p;};
const shared=()=>J([E.S.charge,E.S.replace,E.S.law,E.compute().EX,E.compute().sabs.map(s=>[s.nm,s.w])]);
const found=(p,nm,w)=>{p.achieve={v:1,marks:[{k:'found:sab:'+nm.toLowerCase().replace(/[^a-z0-9]+/g,'_'),at:null,v:1,ev:['nm:'+nm,'seq:0','w:'+w.toFixed(2)]}]};};
/* the writers a release runs, on the record itself */
const real=(p,ids)=>{const places=E.questPickPlaces(E.questPickSab(E.compute(),ids.nm)).filter(x=>ids.at.indexOf(x.i)>=0);
 E.questPickRun(p,places); E.saveProfile(p); E.loadProfile(p); return E.compute();};

/* example 1 */
let p=load('Lance 15');
let before=shared(), x=E.questPickRead(p,'People-Pleaser');
ok(shared()===before,'reading a pattern leaves the shared reading exactly as it was');
ok(x.w===7.1&&x.left===3&&x.end===5.25,'Lance: weight 7.10, three releases, ends at 5.25: '+J([x.w,x.left,x.end]));
ok(Math.abs(E.compute().EX+x.back-10.8)<0.05,'Lance: expressed goes 9.7 to 10.8: '+(E.compute().EX+x.back).toFixed(2));
ok(x.pct===null,'no found weight saved: no percent');
ok(E.questPickSay({ok:true,rule:5,arch:'Rebel',...x}).indexOf('percent')<0,'and none is said');
const path=E.questPickOn(p,fresh=>E.questPickPath(fresh(),'People-Pleaser'));
ok(J(path.steps.map(s=>s.w))==='[6.45,5.8,5.25]','Lance: 6.45, 5.80, 5.25: '+J(path.steps.map(s=>s.w)));
ok(J(path.steps.map(s=>E.questPickPct(7.1,s.w,5.25)))==='[35,70,99]','Lance: 35, 70, held under 100 while it forms');
/* the promise is the release */
const promise=x.bite;
let r=real(p,{nm:'People-Pleaser',at:promise.ids});
ok(E.questPickRead(p,'People-Pleaser').w===promise.w&&promise.w===6.45,'the promised weight is what a real release leaves: '+promise.w);
found(p,'People-Pleaser',7.1);
x=E.questPickRead(p,'People-Pleaser');
ok(x.pct===35&&x.bite.pct===70,'after one: 35 done, the next makes 70: '+J([x.pct,x.bite.pct]));
ok(E.questPickSay({ok:true,rule:2,...x})==='I see something here. Your People-Pleaser. You\'re 35 percent done with it. It takes two small releases. The next one is worth another 35 percent. Do you want to do that, now or later?','after one, said: '+E.questPickSay({ok:true,rule:2,...x}));
real(p,{nm:'People-Pleaser',at:x.bite.ids});
x=E.questPickRead(p,'People-Pleaser');
ok(x.pct===70&&x.left===1&&x.bite.closes&&x.bite.pct===100,'after two: 70 done and one release finishes it: '+J([x.pct,x.left]));
ok(E.questPick(p,{started:['People-Pleaser']}).rule===1,'a started one that one release finishes comes first');
r=real(p,{nm:'People-Pleaser',at:x.bite.ids});
ok(!E.questPickSab(r,'People-Pleaser'),'and the third release stops it forming');

/* example 2 */
p=load('Diane'); x=E.questPickRead(p,'Stickler');
ok(x.w===4&&x.left===1&&x.bite.w===3.5&&x.bite.closes,'Diane: 4.00, one release, 3.50 stops forming: '+J([x.w,x.left,x.bite&&x.bite.w]));
ok(Math.abs(E.compute().EX+x.back-57.5)<0.05,'Diane: expressed 55.9 to 57.5: '+(E.compute().EX+x.back).toFixed(2));
ok(/really close/i.test(E.questPickSay({ok:true,rule:3,...x}))&&!/percent/.test(E.questPickSay({ok:true,rule:3,...x})),'one release from the start: really close, no percent');

/* example 3 */
p=load('Ana');
const pf=E.questPickRead(p,'Perfectionist'), jd=E.questPickRead(p,'Judge'), sk=E.questPickRead(p,'Stickler');
ok(pf.left===5&&Math.abs(pf.back-6)<0.05,'Ana: Perfectionist gives 6.0 back over five releases: '+J([pf.left,pf.back.toFixed(2)]));
ok(Math.abs(sk.back-pf.back)<0.05&&Math.abs(jd.back-4.5)<0.05,'level with Stickler, Judge 4.5: '+J([sk.back.toFixed(2),jd.back.toFixed(2)]));
const james=load('James'), jp=E.questPickRead(james,'People-Pleaser');
ok(jp.left===1,'James: one release finishes People-Pleaser from the start');

/* the bite fits what is left */
ok(jp.bite.cost===16,'James: four places, sixteen patterns: '+jp.bite.cost);
const GIFT=E.questPickRead(james,'People-Pleaser',Date.now());
/* spent down to k patterns left: the gift first and then the week's ten */
const down=(q,k)=>{let i=0; while(E.meterBudget(q).left>k&&i<2000)q.meter.unique.push((900+i++)+':'+E.ONB_CHANS[0]);};
let q=load('James'); down(q,5);
x=E.questPickRead(q,'People-Pleaser');
ok(E.meterBudget(q).left===5&&x.bite.cost<=5&&x.bite.ids.length===1,'five patterns left: one place, not the whole: '+J(x.bite));
q=load('James'); down(q,0);
x=E.questPickRead(q,'People-Pleaser');
ok(E.meterBudget(q).left===0&&x.bite===null,'nothing left and nothing opened: no bite');
E.meterPlan(q,[GIFT.bite.ids[0]],E.ONB_CHANS,40).forEach(k=>q.meter.unique.push(k));
x=E.questPickRead(q,'People-Pleaser');
ok(x.bite&&x.bite.cost===0&&J(x.bite.ids)===J([GIFT.bite.ids[0]]),'nothing left: over opened ground, free: '+J(x.bite));

/* no release lowers a percent, every named saboteur on every sample, and the
   pick is quick */
let checks=0, falls=[], slow=[], picks=0;
E.PEOPLE.filter(y=>y.c).forEach(y=>{
 const q=load(y.nm), names=E.compute().sabs.filter(s=>!s.over&&!s.unnamed).map(s=>s.nm);
 const t=process.hrtime.bigint(), pick=E.questPick(q,{});
 const ms=Number(process.hrtime.bigint()-t)/1e6; if(ms>250)slow.push(y.nm+' '+ms.toFixed(0)); if(pick.ok)picks++;
 names.forEach(nm=>{const at=E.questPickOn(q,fresh=>E.questPickPath(fresh(),nm));
  const w0=(load(y.nm),E.questPickRead(q,nm).w), ws=at.steps.map(s=>s.w);
  if(!at.closes||!ws.length)return;
  let last=0; ws.forEach(w=>{checks++; const v=E.questPickPct(w0,w,ws[ws.length-1])||0; if(v<last)falls.push(y.nm+' '+nm+' '+J([w0].concat(ws))); last=v;});});});
ok(checks>100&&!falls.length,'no release lowers a percent, '+checks+' checked: '+falls.slice(0,3).join(' | '));
ok(picks>=8&&!slow.length,'a pick on each of '+picks+' people, none slow: '+slow.join(', '));

/* nothing made up */
const b=E.blankProfile(); E.loadProfile(b);
ok(E.questPick(b,{}).why==='unread'&&/haven't told me anything yet/.test(E.questPickSay(E.questPick(b,{}))),'a blank record gets no pick');
ok(E.questPickSay({ok:false,why:'example'}).indexOf('worked example')>0,'an example is said to be one');
p=load('Sofia'); let s=E.questPick(p,{});
ok(!s.ok||E.compute().sabs.some(y=>y.nm===s.nm),'only a pattern the reading forms is ever picked');
p=load('Diane'); const first=E.questPick(p,{});
ok(E.questPick(p,{resting:[first.nm]}).nm!==first.nm,'a resting pattern is not offered');

/* put back after an error too */
p=load('Lance 15'); before=shared(); const rj=J(p);
try{E.questPickOn(p,fresh=>{const c=fresh(); E.questPickRun(c,E.questPickPlaces(E.questPickSab(E.compute(),'People-Pleaser'))); throw new Error('x');});}catch(e){}
ok(shared()===before&&J(p)===rj,'an error half way leaves the reading and the record as they were');

/* the words */
['what should I work on?','What should I work on next','where should I start','what do you think I should work on'].forEach(t=>
 ok((E.hubIntent(t,{})||{}).intent==='workon','asked: '+t));
['what should I work on with my boss he is awful','what should I do about my mum'].forEach(t=>ok(!E.hubIntent(t,{}),'a story stays a story: '+t));
E.PEOPLE.filter(y=>y.c).forEach(y=>{const q=load(y.nm), pick=E.questPick(q,{}), say=E.questPickSay(pick);
 const v=E.srcVetLine(say,{kind:'reading'}); if(!v.ok)ok(false,'held: '+say+' | '+v.why);});
[{ok:false,why:'unread'},{ok:false,why:'example'},{ok:false,why:'nothing'},{ok:true,rule:4,said:4,did:1}].forEach(o=>
 ok(E.srcVetLine(E.questPickSay(o),{kind:'reading'}).ok,'passes the line check: '+E.questPickSay(o)));
console.log('\n===== '+n+' checks, '+(n-f)+' passed, '+f+' failed ====='); process.exit(f?1:0);
