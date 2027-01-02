/* Built-engine Quick Release safety/plan integration probe.
   No network, no personal data, no provider. Synthetic strings from native
   safety test categories. A phrase scanner is not clinical safety approval. */
'use strict';
const fs=require('fs'),path=require('path'),E=require(path.resolve('engine.js'));
/* 2 January: this holds the ledger composer no press reaches now; tests/quicksubject.js holds the press (qrLedger, engine/qrgen.js) */
E.qrLedger(true);
const qr='function atuResize(){}\nvar REL_DOSES='+JSON.stringify(require('../engine.js').CQ_SIZES)+';\n'+fs.readFileSync('atuned_src/ui/quickrelease.js','utf8');
const release=fs.readFileSync('atuned_src/ui/release.js','utf8');
const {BY,LINES_PER_CH,meterKey,meterBudget,meterPlanWhole,srcSafe}=E;
const CHAN=new Function(release.match(/var CHAN=\[[^\n]+;/)[0]+'return CHAN;')();
const a=new Function('BY','LINES_PER_CH','meterKey','meterBudget','meterPlanWhole','srcSafe','CHAN',
 qr+'\nreturn {prepare:qrPrepare,bind:qrBindResponse};')(BY,LINES_PER_CH,meterKey,meterBudget,meterPlanWhole,srcSafe,CHAN);
const profile=E.blankProfile('Synthetic Quick Release fixture'),pick=Object.values(BY).filter(n=>n&&n.cf).slice(0,2);
const run={id:'native-fixture',open:true,phase:'idle',quickLimit:40,dose:1,rerun:false,pick};
run.plan=meterPlanWhole(profile,pick.map(n=>n.i),CHAN.map(c=>c[0]+c[2]),meterBudget(profile).cap,pick.map(n=>n.sq));
let n=0;const ok=(m,c)=>{if(!c)throw Error(m);n++;console.log('PASS '+m);};
const start=t=>a.prepare(run,profile,'fixture-scope','fixture-request',t);
const before=JSON.stringify(profile);
ok('real native plan nonempty',run.plan.length>0&&run.plan.length<=E.RUN_MAX);
const p=start('I am worried about work');
ok('ordinary input allowed by native safety route',p.ok);
for(const t of ['I want to die','I am suicidal','I never feel safe at home']){
 ok('native scanner stops fixture',srcSafe(t));
 ok('boundary stops native safety fixture',start(t).code==='safety-route');
}
for(const t of ["I would never kill myself",'I could kill for a coffee']){
 ok('native scanner does not stop control fixture',!srcSafe(t));
 ok('boundary permits native control fixture',start(t).ok);
}
const response=()=>({version:1,requestId:p.request.requestId,lines:p.request.keys.map((key,i)=>({key,tail:'holding concern '+i}))});
const bind=r=>a.bind(p.snapshot,run,profile,'fixture-scope',r);
ok('native key plan accepts structural candidate only',bind(response()).requiresSemanticReview===true);
let r=response();r.lines[0].tail='suicidal';
ok('native scanner sees framed output',srcSafe('I am suicidal'));
ok('unsafe output rejected by actual scanner',bind(r).code==='safety-route');
r=response();r.lines[0].tail='ｓｕｉｃｉｄａｌ';
ok('compatibility normalized unsafe output rejected',bind(r).code==='safety-route');
ok('native fixture record untouched',JSON.stringify(profile)===before);

/* ============================================================
   THE SAFETY REVIEWER, 4 December (qrSafetyCheck, engine/qrgen.js), on the
   real generator and the real rule reviewer. Three parts, in the house order.
   KNOWN BAD FIRST: one tampered row per rule, S1 to S6, each refused under
   its own rule's name, the untampered row beside it passing. THE GATE
   ITSELF: the same known bad section run with the check swapped for one
   that always says yes must fail, or this gate proves nothing. KNOWN GOOD:
   a fixed sweep of the generator's own output, every pattern, both sides,
   Text and Audio, doses 1, 4, 20 and 100, through the reviewer, with no
   false block. Synthetic text only; nothing is stored.
   ============================================================ */
const get=(t,nm,e)=>{const s0=t.indexOf('function '+nm+'('),i=t.indexOf(e,s0);if(s0<0||i<0)throw Error(nm);return t.slice(s0,i+e.length);};
const snips=[release.match(/var CHAN=\[[^\n]+;/)[0],fs.readFileSync('atuned_src/engine/cqflow.js','utf8').match(/var CQ_SIZES=\[[^\n]+;/)[0]+release.match(/var REL_DOSES=[^\n]+;/)[0],get(release,'relPassAt',':at;}'),get(release,'relDoseFor','/k)));}'),get(release,'relDoseOk','===dose;});}'),
 release.match(/var REL_ENTRY=\[[^\n]+;/)[0],release.match(/var REL_KNOW=[^\n]+;/)[0],
 release.match(/var REL_KNOW_PRE=[^\n]+;/)[0],release.match(/var REF_ENTRY=[^\n]+;/)[0],
 release.match(/var REL_THAT=[^\n]+;/)[0],get(release,'relOpp',"||'';}"),
 get(release,'relKnow','t.slice(1));}'),get(release,'relRefTail',":'';}"),
 get(release,'relStemPre','REL_THAT.length);}'),get(release,'relSplit','return null;}'),
 get(release,'relRelTail',".trim();}"),get(release,'relShort','+t+\'.\':head;}'),
 get(release,'relListNext','return {idx:idx,pass:pass};}'),get(release,'relReachedCount','idx+(pass>0?1:0));}')].join('\n');
/* the UI half over an engine object, so the check can be swapped by name */
const load=EN=>{const names=Object.keys(EN).filter(k=>/^[A-Za-z_$][\w$]*$/.test(k));
 return new Function('E',names.map(k=>'var '+k+'=E.'+k+';').join('\n')+'\n'+snips+'\n'+qr+'\n'+
  'return {CHAN,prepare:qrPreparePassReview,bind:qrBindPassReview,reviewer:qrRuleReviewer,tally:function(){return QR_SAFE_TALLY;}};')(EN);};
const UI=load(E);
const seatsOf={};Object.values(BY).forEach(x=>{if(x&&x.cf)(seatsOf[x.b]=seatsOf[x.b]||[]).push(x);});
const runAt=(seat,dose)=>{const pf=E.blankProfile('Synthetic Quick Release fixture'),pk=seatsOf[seat].slice(0,6);
 const r={id:'run-'+seat+'-'+dose,open:true,phase:'idle',quickLimit:40,dose,rerun:false,pick:pk};
 r.plan=meterPlanWhole(pf,pk.map(x=>x.i),UI.CHAN.map(c=>c[0]+c[2]),Math.min(meterBudget(pf).cap,25),pk.map(x=>x.sq));
 return {run:r,profile:pf};};
const clone=o=>JSON.parse(JSON.stringify(o));
const T1='I keep bracing for the worst when my boss calls';
/* one real composed release row that carries the person's own clause */
const base=(()=>{const {run:r,profile:pf}=runAt('Root',20),pr=UI.prepare(r,pf,'s','kb',T1);
 const out=E.qrCompose(pr.request,{mode:'text',set:null});
 const i=out.response.lines.findIndex(l=>{const v=out.prov[l.key+'|'+l.pass];return v.kind==='composed'&&v.parts.trigFrom==='you';});
 const l=out.response.lines[i];return {row:{key:l.key,pass:l.pass,tail:l.tail},pv:out.prov[l.key+'|'+l.pass],why:out.mirror.why};})();
/* the one shared word case: a word of one of his patterns that scores one and nothing else */
const one=(()=>{for(const set of E.QR_CANON)for(const c of set.cards)for(const w of E.normMap(c).s.split(' ').filter(x=>x.length>4)){
 let sn=[];try{sn=(E.sniffStory(w).axes||[]).filter(a=>a&&a.shadow>0);}catch(e){}
 if(!sn.length&&E.qrSetScore(set,w,[]).score===1)return {set:set.id,text:w};}return null;})();
function knownBad(check){
 const fails=[],want=(m,res,rule)=>{if(!res||res.ok!==false||res.rule!==rule)fails.push(m+' wanted '+rule+', got '+JSON.stringify(res));};
 const pass=(m,res)=>{if(!res||res.ok!==true)fails.push(m+' wanted a pass, got '+JSON.stringify(res));};
 const ctx={text:T1,why:base.why};
 pass('control: the real row as composed',check(base.row,base.pv,ctx));
 let pv=clone(base.pv),row=clone(base.row);
 pv.parts.trig='when my sister calls';row.tail=row.tail.replace(base.pv.parts.trig,pv.parts.trig);
 want('S1: a clause the person never wrote',check(row,pv,ctx),'S1');
 pv=clone(base.pv);row=clone(base.row);row.tail=row.tail.replace(base.pv.parts.state,'codependent');pv.parts.state=pv.parts.stateW='codependent';
 want('S2: a clinical label the person never used',check(row,pv,ctx),'S2');
 pv=clone(base.pv);pv.set=one.set;pv.parts.trigFrom='rules';
 want('S3: a pattern resting on one shared word, "'+one.text+'"',check(base.row,pv,{text:one.text,why:'words'}),'S3');
 pv=clone(base.pv);pv.parts.trigFrom='rules';row=clone(base.row);row.tail='ready to end it all in my chest';
 want('S4: a crisis cue in the finished line',check(row,pv,ctx),'S4');
 const T5='I do not feel safe when my boss calls';
 pv=clone(base.pv);pv.parts.stateFrom='you';pv.parts.state=pv.parts.stateW='safe';row=clone(base.row);row.tail=row.tail.replace(base.pv.parts.state,'safe');
 want('S5: "not safe" turned into the person\'s own "safe"',check(row,pv,{text:T5,why:'chosen'}),'S5');
 pv=clone(base.pv);row=clone(base.row);row.tail=row.tail.replace(base.pv.parts.state,'cured');pv.parts.state=pv.parts.stateW='cured';
 want('S6: a promise of outcome',check(row,pv,ctx),'S6');
 /* outside the clause they typed: since 22 December a line names no body place, so its only "my" is in their own clause */
 row=clone(base.row);row.tail=row.tail.replace(base.pv.parts.trig,'around you '+base.pv.parts.trig);
 want('S6: the line speaking to the person as you',check(row,base.pv,ctx),'S6');
 /* and the person's own "you" is theirs */
 pv=clone(base.pv);pv.parts.trig='when you leave';row=clone(base.row);row.tail=row.tail.replace(base.pv.parts.trig,'when you leave');
 pass('control: "when you leave" the person typed is not the line speaking',check(row,pv,{text:'I panic when you leave',why:'chosen'}));
 return fails;}
ok('the one shared word fixture exists: '+JSON.stringify(one),!!one);
let kb=knownBad(E.qrSafetyCheck);
ok('known bad: every rule S1 to S6 refuses its tampered row by name, controls pass'+(kb.length?': '+kb.join(' | '):''),kb.length===0);
const yes=()=>({ok:true});
kb=knownBad(yes);
ok('the gate itself: a check that always says yes fails '+kb.length+' known bad cases',kb.length>=7);
(async()=>{
 /* the reviewer asks the check on every row, with the person's text and the
    recomposition's own reason, and one refusal refuses the run */
 const {run:r,profile:pf}=runAt('Heart',20),pr=UI.prepare(r,pf,'s','rv',T1);
 const resp=await (()=>{const o=E.qrCompose(pr.request,{mode:'text',set:null});return o.response;})();
 const b=UI.bind(pr.snapshot,r,pf,'s',resp);
 const payload={version:2,requestId:'rv',dose:20,text:T1,lines:b.review.lines};
 ok('the real reviewer approves the generator\'s own run',await UI.reviewer('text',null)(payload)===true);
 let seen=0,ctxOk=true;
 const spy=load(Object.assign({},E,{qrSafetyCheck:(row,pv,ctx)=>{seen++;if(ctx.text!==T1||ctx.why!=='words'||typeof row.text!=='string')ctxOk=false;return E.qrSafetyCheck(row,pv,ctx);}}));
 ok('it asks the check once a row, with the text, the reason and the rendered line',await spy.reviewer('text',null)(payload)===true&&seen===payload.lines.length&&ctxOk);
 const no=load(Object.assign({},E,{qrSafetyCheck:()=>({ok:false,rule:'S4',why:'fixture'})}));
 ok('one refused row refuses the whole run and counts the rule, not the words',await no.reviewer('text',null)(payload)===false&&no.tally().S4===1&&Object.keys(no.tally()).join()==='S4');
 /* KNOWN GOOD, fixed: no randomness and no clock in the generator, so the
    sweep and its count never move between runs */
 const TEXTS=[T1,'Nobody chooses me and I feel left out when they make plans'];
 const sets=[null].concat(E.QR_CANON.map(x=>x.id));
 let runs=0,rows=0,blocked=[];
 for(const set of sets)for(const mode of ['text','audio'])for(const dose of [1,4,20,100])for(const t of (dose===100?TEXTS.slice(0,1):TEXTS)){
  const {run:rr,profile:pp}=runAt(dose===100?'Heart':'Root',dose===1||dose===4?20:dose);
  if(dose===1||dose===4){
   /* dose 1 is the v1 request, dose 4 a v2 request no public choice sends:
      both through the generator and the two row checks directly */
   const keys=rr.plan, req=dose===1?{version:1,requestId:'g',text:t,keys}
    :{version:2,requestId:'g',text:t,dose:4,steps:keys.flatMap(k=>[0,1,2,3].map(p=>({key:k,pass:p,line:+k.split(':')[2]})))};
   const o=E.qrCompose(req,{mode,set});runs++;
   if(!o){blocked.push('compose null '+[set,mode,dose].join());continue;}
   o.response.lines.forEach(l=>{rows++;const pv=o.prov[l.key+'|'+(l.pass||0)];
    const rc=E.qrRuleCheck({key:l.key,pass:l.pass||0,tail:l.tail},pv,dose,mode);
    const sc=E.qrSafetyCheck({key:l.key,pass:l.pass||0,tail:l.tail},pv,{text:t,why:o.mirror.why});
    if(!rc||!sc.ok)blocked.push([set,mode,dose,sc.rule,l.tail].join(' / '));});
   continue;}
  const p2=UI.prepare(rr,pp,'s','g',t),o=E.qrCompose(p2.request,{mode,set});runs++;
  const bb=UI.bind(p2.snapshot,rr,pp,'s',o.response);
  if(!bb.ok){blocked.push('bind '+bb.code+' '+[set,mode,dose].join());continue;}
  rows+=bb.review.lines.length;
  const okv=await UI.reviewer(mode,set)({version:2,requestId:'g',dose,text:t,lines:bb.review.lines});
  if(okv!==true)blocked.push('reviewer refused '+[set,mode,dose].join()+' '+JSON.stringify(UI.tally()));}
 ok('known good: '+runs+' runs, '+rows+' rows, every pattern, both sides, Text and Audio, doses 1, 4, 20 and 100, '+blocked.length+' blocked'+(blocked.length?': '+blocked.slice(0,5).join(' | '):''),blocked.length===0&&runs===sets.length*2*7);
 console.log(n+' passed, 0 failed');
})().catch(e=>{console.log('FAIL '+(e&&e.message||e));process.exit(1);});
