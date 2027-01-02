/* Quick Release generator gate. node tests/quick-release-compose.js [engine.js]
   Runs engine/qrgen.js's qrCompose through the real binder (qrBindPassReview,
   qrBindResponse), the native heads, the request owner with the local
   transport and the rule reviewer, and the reviewed walker, on the built
   engine and the exact ui/release.js and ui/quickrelease.js source.
   Synthetic text only. No network, provider, profile write or meter write.

   CHECKED AGAINST A KNOWN BAD CASE FIRST, the house rule: THE GENERATOR fed
   straight in (relLine's tails, cut at the stems) must fail this gate's own
   run validator and the binder before either is trusted to pass qrCompose. */
'use strict';
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const ENGINE=path.resolve(process.argv[2]||'engine.js');
const E=require(ENGINE);
/* 2 January, P0: a press now composes from the subject of the words (engine/data/
   qrsubject.js, held by tests/quicksubject.js). This gate holds the composer
   before it, his canon and the shared pools, which no press reaches, until he
   says whether his lines come back. */
E.qrLedger(true);
const read=p=>fs.readFileSync(p,'utf8');
const release=read('atuned_src/ui/release.js'),qr=read('atuned_src/ui/quickrelease.js')+'\nfunction atuResize(){}\n',gen=read('atuned_src/engine/qrgen.js');
const get=(t,n,e)=>{const s=t.indexOf('function '+n+'('),i=t.indexOf(e,s);if(s<0||i<0)throw Error(n);return t.slice(s,i+e.length);};
const snips=[release.match(/var CHAN=\[[^\n]+;/)[0],fs.readFileSync('atuned_src/engine/cqflow.js','utf8').match(/var CQ_SIZES=\[[^\n]+;/)[0]+release.match(/var REL_DOSES=[^\n]+;/)[0],get(release,'relPassAt',':at;}'),get(release,'relDoseFor','/k)));}'),get(release,'relDoseOk','===dose;});}'),
 release.match(/var REL_ENTRY=\[[^\n]+;/)[0],release.match(/var REL_KNOW=[^\n]+;/)[0],
 release.match(/var REL_KNOW_PRE=[^\n]+;/)[0],release.match(/var REF_ENTRY=[^\n]+;/)[0],
 release.match(/var REL_THAT=[^\n]+;/)[0],get(release,'relOpp',"||'';}"),
 get(release,'relKnow','t.slice(1));}'),get(release,'relRefTail',":'';}"),
 get(release,'relStemPre','REL_THAT.length);}'),get(release,'relSplit','return null;}'),
 get(release,'relRelTail',".trim();}"),get(release,'relShort','+t+\'.\':head;}'),
 get(release,'relListNext','return {idx:idx,pass:pass};}'),get(release,'relReachedCount','idx+(pass>0?1:0));}')].join('\n');
const names=Object.keys(E).filter(k=>/^[A-Za-z_$][\w$]*$/.test(k));
const A=new Function('E',names.map(k=>'var '+k+'=E.'+k+';').join('\n')+'\n'+snips+'\n'+qr+'\n'+
 'return {CHAN,sizes:REL_DOSES,doseFor:relDoseFor,prepare:qrPreparePassReview,prepare1:qrPrepare,bind:qrBindPassReview,bind1:qrBindResponse,heads:qrNativeHeads,'+
 'owner:qrRequestOwner,transport:qrLocalTransport,reviewer:qrRuleReviewer,mark:qrMarkOf,provOf:qrProvOf,relShort,relSplit,relKnow,'+
 'allSaid:qrAllSaid,fit:qrDoseFit,say:qrStartSay};')(E);

let P=0,F=0;
const ok=(m,c)=>{if(c){P++;}else{F++;console.log('FAIL '+m);}};
const once=new Set();
const okq=(m,c)=>{if(!c||!once.has(m)){once.add(m);ok(m,c);if(c)console.log('PASS '+m);}else P++;};
const SCOPE='fixture-scope';
const seats={};Object.values(E.BY).forEach(n=>{if(n&&n.cf)(seats[n.b]=seats[n.b]||[]).push(n);});
/* seat is a seat's name, six addresses on it, or a list of addresses */
function runOf(seat,dose,limit){
 const profile=E.blankProfile('Synthetic Quick Release fixture'),pick=Array.isArray(seat)?seat:seats[seat].slice(0,6);
 const run={id:'run-'+(Array.isArray(seat)?'spread'+pick.length:seat)+'-'+dose,open:true,phase:'idle',quickLimit:limit||40,dose,rerun:false,pick};
 run.plan=E.meterPlanWhole(profile,pick.map(n=>n.i),A.CHAN.map(c=>c[0]+c[2]),Math.min(E.meterBudget(profile).cap,run.quickLimit),pick.map(n=>n.sq));
 return {run,profile};}
const fold=t=>t.normalize('NFKC').toLowerCase().replace(/\s+/g,' ');
const side=k=>k.split(':')[1].charAt(0), phase=k=>/truth$/.test(k.split(':')[1])?'truth':'limit';
/* this gate's own reading of one run, the rules a whole run must keep */
function validate(resp,prov,dose,mode,spans){
 const bad=[],seen=new Set(),canon=new Set(),seg={},rel={};
 resp.lines.forEach(r=>{if(phase(r.key)==='limit')rel[r.key.split(':')[0]+side(r.key)+'|'+(r.pass||0)]=prov&&prov[r.key+'|'+(r.pass||0)];});
 resp.lines.forEach(r=>{
  const pass=r.pass||0,f=fold(r.tail),pv=prov&&prov[r.key+'|'+pass];
  if(seen.has(f))bad.push('repeat '+r.tail);seen.add(f);
  if(/[<>{}\[\]!?;.:]/.test(r.tail))bad.push('punctuation '+r.tail);
  if(r.tail.length>160)bad.push('length');
  if(phase(r.key)==='truth'&&r.tail.split(/\s+/).length>8)bad.push('install over eight words '+r.tail);
  if(!pv){bad.push('no provenance');return;}
  if(pv.kind.indexOf('canon')===0){const id=pv.kind+pv.set+(pv.opposite||'')+pv.idx;if(canon.has(id))bad.push('canon twice');canon.add(id);}
  /* a person's clause is read off the provenance, not the words: "when
     things get hard" is also his own trigger, and his may sit at any band */
  if(pv.parts&&pv.parts.trigFrom==='you'&&(mode!=='text'||phase(r.key)==='truth'||pv.band>2))bad.push('span out of place '+r.tail);
  /* a belief is never attached to a clause the person typed */
  if(pv.parts&&pv.parts.trigFrom==='you'&&pv.parts.ident)bad.push('identity on a typed clause '+r.tail);
  if(pv.kind==='canon-embody'&&(!E.QR_EMBODY_SAY[pv.opposite]||E.QR_EMBODY_SAY[pv.opposite][pv.idx]!==true||E.QR_EMBODY[pv.opposite][pv.idx]!==r.tail))
   bad.push('install not a predicate of his, or not his line under its own key '+r.tail);
  /* THE INSTALL SAYS ITS RELEASE'S OWN STATE, round QM: "in the same order,
     in the same intensity descriptor". A composed install answering a
     composed release, short and toward forms aside, carries that release's
     state. Nothing held this before: a mutation saying another pool word
     left 5981 of 6045 composed installs unpaired and the gate green. */
  if(pv.kind==='composed'&&phase(r.key)==='truth'&&pv.parts.frame!=='short'&&pv.parts.frame!=='toward'){
   const rp=rel[r.key.split(':')[0]+side(r.key)+'|'+(r.pass||0)];
   if(rp&&rp.kind==='composed'&&pv.parts.state!==rp.parts.state)bad.push('install unpaired '+r.tail+' against '+rp.parts.state);}
  if(phase(r.key)==='truth')for(const s of spans||[])if(r.tail.includes(s))bad.push('span in an install '+r.tail);
  if(pv.kind==='composed'&&phase(r.key)==='limit'){
   const g=r.key.split(':')[0]+side(r.key)+':'+pv.band;(seg[g]=seg[g]||[]).push(pv.parts);
   if(E.qrOtherPole(pv.set,pv.pole).includes(pv.parts.stateW))bad.push('other pole word '+pv.parts.stateW);}});
 for(const g in seg){
  /* CHANGED 21 December, owner ruling (14 December: no degree word; 21 December: one clause per line): a state said again on a side is told apart by its body and trigger now, not by a modifier. Still never the same pair twice. */
  const by={};seg[g].forEach(p=>{(by[p.stateW]=by[p.stateW]||[]).push(p.body+'|'+p.trig);});
  for(const w in by)if(by[w].length>1&&(dose<100||new Set(by[w]).size!==by[w].length))bad.push('state repeats on a side '+g+' '+w);}
 return bad;}

/* ---- 0. the known bad case: THE GENERATOR fed straight in ---- */
{
 const {run,profile}=runOf('Root',100);
 const p=A.prepare(run,profile,SCOPE,'known-bad','I keep bracing for the worst');
 const lines=p.request.steps.map(s=>{
  const b=s.key.split(':'),L=E.relLine(E.BY[+b[0]],b[1],s.line);
  const t=L.text.startsWith(E.C3_STEM)?L.text.slice(E.C3_STEM.length):L.text.startsWith(E.C3_TRUTH)?L.text.slice(E.C3_TRUTH.length):L.text;
  return {key:s.key,pass:s.pass,line:s.line,tail:t.replace(/\.$/,'')};});
 const resp={version:2,requestId:'known-bad',dose:100,lines};
 const fake={};lines.forEach(r=>{fake[r.key+'|'+r.pass]={kind:'composed',set:'fear',band:0,pole:'m',parts:{}};});
 const bad=validate(resp,fake,100,'text',[]);
 ok('known bad: the validator catches THE GENERATOR repeating at a dose of a hundred',bad.some(b=>b.startsWith('repeat')));
 ok('known bad: the validator catches its truths carrying a full stop',bad.some(b=>b.startsWith('punctuation')));
 ok('known bad: the binder refuses it',A.bind(p.snapshot,run,profile,SCOPE,resp).ok!==true);
 console.log('PASS known bad case fails the validator ('+bad.length+' findings) and the binder');
}

/* ---- 1. the canon: verbatim, annotated, complete, frozen, hashed ---- */
const deepFrozen=o=>!o||typeof o!=='object'||(Object.isFrozen(o)&&Object.keys(o).every(k=>deepFrozen(o[k])));
ok('canon deeply frozen',deepFrozen(E.QR_CANON)&&deepFrozen(E.QR_EMBODY));
ok('canon hash matches its record',crypto.createHash('sha256').update(JSON.stringify({canon:E.QR_CANON,embody:E.QR_EMBODY})).digest('hex')===E.QR_CANON_SRC.sha256);
for(const set of E.QR_CANON){
 const N=E.QR_NOTE[set.id];
 ok(set.id+' has twelve lines, a note per line, in order',set.cards.length===12&&Array.isArray(N)&&N.length===12&&N.every((r,i)=>r[0]===i));
 ok(set.id+' has themes',Array.isArray(E.QR_SET_TH[set.id])&&E.QR_SET_TH[set.id].length>0&&E.QR_SET_TH[set.id].every(t=>E.C3_TRIG[t]));
 ok(set.id+' installs resolve',Array.isArray(E.QR_EMBODY[set.opposite.toLowerCase()]||E.QR_EMBODY.safety));
 N.forEach(r=>{
  ok(set.id+' '+r[0]+' band and pole',r[1]>=0&&r[1]<=4&&['m','f','b'].includes(r[2]));
  ok(set.id+' '+r[0]+' state is his word',r[3]===null||set.cards[r[0]].includes(r[3]));
  ok(set.id+' '+r[0]+' trigger is his clause',r[4]===null||(set.cards[r[0]].includes(r[4])&&/^when /.test(r[4])));
  ok(set.id+' '+r[0]+' tail flag matches the rule',(r[5]===false)===!E.qrTailOk(set.cards[r[0]],false));});}
ok('every install is eight words or fewer and passes the tail rule',Object.values(E.QR_EMBODY).every(a=>a.every(t=>E.qrTailOk(t,true))));
ok('every install library has a predicate flag per line',Object.keys(E.QR_EMBODY).every(k=>Array.isArray(E.QR_EMBODY_SAY[k])&&E.QR_EMBODY_SAY[k].length===E.QR_EMBODY[k].length&&E.QR_EMBODY_SAY[k].every(x=>typeof x==='boolean')));
ok('his nine label lines are kept out of the word for word queue',Object.values(E.QR_EMBODY_SAY).flat().filter(x=>x===false).length===9&&E.QR_EMBODY_SAY.safety[4]===false);
console.log('PASS canon: verbatim annotations, four tables a pattern, frozen and hashed');

/* ---- 2. determinism ---- */
{
 ok('no Math.random and no Date in the generator',!/Math\.random|\bDate\b/.test(gen.replace(/\/\*[\s\S]*?\*\//g,'')));
 const {run,profile}=runOf('Heart',40);
 const p=A.prepare(run,profile,SCOPE,'det','I go quiet whenever my partner pulls away and I feel invisible');
 const a=E.qrCompose(p.request,{mode:'text'}),b=E.qrCompose(p.request,{mode:'text'});
 ok('same request composes the same response twice',JSON.stringify(a)===JSON.stringify(b));
 console.log('PASS determinism');
}

/* ---- 3, 4, 5, 10. full coverage through the real binder ---- */
const FIX='my chest goes tight whenever he raises his voice, and I feel abandoned when things get hard';
let cases=0;
/* every run of the sweep goes to the real rule reviewer too, later, in the
   async block. The first cut reviewed one Shame run only, and Rejection and
   Unworthiness were refused at every dose with this gate green. */
const toReview=[];
for(const set of E.QR_CANON.map(s=>s.id))for(const seat of Object.keys(seats))for(const mode of ['text','audio']){
 for(const dose of [20,40,100]){
  const {run,profile}=runOf(seat,dose);
  const p=A.prepare(run,profile,SCOPE,'c-'+set+seat+dose+mode,FIX);
  okq('v2 request prepared',p.ok);
  const out=E.qrCompose(p.request,{mode,set});
  okq('every pattern, seat, mode and dose composes a full run',!!out&&out.response.lines.length===p.request.steps.length);
  if(!out){console.log('  at '+[set,seat,mode,dose].join(' '));continue;}
  const bound=A.bind(p.snapshot,run,profile,SCOPE,out.response);
  okq('every run binds through the real qrBindPassReview',bound.ok===true);
  /* ONE CLAUSE, 21 December, owner: "There should never be a comma and anything after it." */
  okq('no release line of a run carries a comma',out.response.lines.every(l=>!/limit/.test(l.key)||!/,/.test(String(l.tail||''))));
  if(!bound.ok)console.log('  '+bound.code+' at '+[set,seat,mode,dose].join(' '));
  const bad=validate(out.response,out.prov,dose,mode,out.mirror.spans);
  okq('every run keeps the whole run rules (unique, one sentence, pole, no state repeat on a side, canon once, installs paired)',bad.length===0);
  if(bad.length)console.log('  '+bad.slice(0,3).join(' | ')+' at '+[set,seat,mode,dose].join(' '));
  if(bound.ok)toReview.push({at:[set,seat,mode,dose].join(' '),mode,set,pay:{version:2,requestId:p.request.requestId,dose,text:FIX,lines:bound.review.lines}});
  cases++;}
 const {run,profile}=runOf(seat,20);run.dose=1;
 const p1=A.prepare1(run,profile,SCOPE,'v1-'+set+seat+mode,FIX);
 const o1=E.qrCompose(p1.request,{mode,set});
 const b1=o1&&A.bind1(p1.snapshot,run,profile,SCOPE,o1.response);
 okq('dose 1 (v1) composes and binds through qrBindResponse',!!b1&&b1.ok===true);
 okq('dose 1 heads pass qrNativeHeads',!!(b1&&b1.ok&&A.heads({snapshot:p1.snapshot,tails:b1.tails,prov:o1.prov})));
 cases++;}
console.log('     '+cases+' cases');

/* ---- 3a. THE RUNS THE SIZES MAKE, 24 December ----
   The sweep above says every dose at twenty four lanes, more lines than any size
   allows (80 a lane there is 1,920 lines, and the generator does repeat itself).
   These are the runs a person can open: each size, 20 to 100, over one address to
   six, and over the three lanes left of a part spent one, each lane at the
   share relDoseFor gives it. */
let sized=0;
for(const set of E.QR_CANON.map(s=>s.id))for(const seat of Object.keys(seats))for(const mode of ['text','audio'])
 for(const size of A.sizes)for(let k=0;k<=6;k++){
  const pick=seats[seat].slice(0,k||1),{run,profile}=runOf(pick,1,size);
  if(!k){for(const ch of ['Rtruth'])for(let l=0;l<E.LINES_PER_CH;l++)profile.meter.unique.push(E.meterKey(pick[0].i,ch,l));
   run.plan=E.meterPlanWhole(profile,[pick[0].i],A.CHAN.map(c=>c[0]+c[2]),Math.min(E.meterBudget(profile).cap,size),[1]);}
  run.dose=A.doseFor(run.plan.length,size);
  const at=[set,seat,mode,size,k].join(' '),p=A.prepare(run,profile,SCOPE,'z-'+at,FIX);
  okq('every size over one to six addresses is a run the reviewer is given',p.ok);
  if(!p.ok){console.log('  '+p.code+' at '+at);continue;}
  okq('no size says more lines than it reads',p.request.steps.length>0&&p.request.steps.length<=size);
  const out=E.qrCompose(p.request,{mode,set});
  okq('every size composes a full run',!!out&&out.response.lines.length===p.request.steps.length);
  if(!out){console.log('  at '+at);continue;}
  okq('every sized run binds',A.bind(p.snapshot,run,profile,SCOPE,out.response).ok===true);
  const bad=validate(out.response,out.prov,run.dose,mode,out.mirror.spans);
  okq('every sized run keeps the whole run rules',bad.length===0);
  if(bad.length)console.log('  '+bad.slice(0,3).join(' | ')+' at '+at);
  sized++;}
console.log('     '+sized+' sized runs');

/* ---- 3b. picks spread across seats at a dose of a hundred ----
   Every fixture above is six addresses on one seat, which never reached the
   plan where a side brings a state round with the modifier it already said:
   Grief, two addresses a seat, address 18 "acutely powerless" at passes 60
   and 73. Two a seat, every seat, every pattern, both modes. */
{
 const spread=Object.keys(seats).flatMap(s=>seats[s].slice(0,2)).slice(0,12);
 const GT='I am grieving, weighted by the loss, holding the shape of what is missing since my father died';
 for(const set of E.QR_CANON.map(s=>s.id).concat([null]))for(const mode of ['text','audio']){
  const {run,profile}=runOf(spread,100,100);
  const p=A.prepare(run,profile,SCOPE,'x-'+set+mode,GT);
  const out=E.qrCompose(p.request,{mode,set});
  okq('picks across seats at a dose of a hundred compose',!!out);
  if(!out){console.log('  at '+[set,mode].join(' '));continue;}
  const bound=A.bind(p.snapshot,run,profile,SCOPE,out.response);
  okq('and bind',bound.ok===true);
  const bad=validate(out.response,out.prov,100,mode,out.mirror.spans);
  okq('and keep the whole run rules, no modifier said twice with one state on a side',bad.length===0);
  if(bad.length)console.log('  '+bad.slice(0,3).join(' | ')+' at '+[set,mode].join(' '));
  if(bound.ok)toReview.push({at:'spread '+[set,mode].join(' '),mode,set,pay:{version:2,requestId:p.request.requestId,dose:100,text:GT,lines:bound.review.lines}});}
}

/* ---- 3d. a second run on the same addresses ----
   Written failing first, on the engine.js committed before the fix: every
   case below with a reframe left alone came back null, which the panel
   reported as "Quick Release could not start". A run stopped between a
   side's release line and its reframe leaves the reframe planned alone in
   the next run (meterPlanWhole pairs them across the stop on purpose), and
   install() had one fixed line for a reframe with no release beside it.
   The first run is the real plan in the real CHAN order, settled through
   meterRun; the second is planned from what that left. Two shapes: the
   first run stopped one, two, three or four lines into its first address
   (a real prefix), and every address left with one, two or three lines said
   (several stopped runs). Every pattern, both modes, rotating over the seats
   at a dose of a hundred, and the address's own pattern at 25 and 50. */
const CH=A.CHAN.map(c=>c[0]+c[2]);
function secondRun(seat,dose,k,every){
 const pick=seats[seat].slice(0,6),profile=E.blankProfile('Synthetic second run'),cap=Math.min(E.meterBudget(profile).cap,25);
 const first=E.meterPlanWhole(profile,pick.map(n=>n.i),CH,cap,pick.map(n=>n.sq));
 /* every===2: the first address has every RELEASE line said and no reframe, so the next plan can only hold its reframes alone. Since 13 December the planner keeps a reframe beside its release whenever the release has a line left, so a lone reframe is reached only this way (21 December: the sweep read 0 of them without it) */
 const said=every===2?CH.filter(ch=>/limit$/.test(ch)).flatMap(ch=>Array.from({length:E.LINES_PER_CH},(_,l)=>E.meterKey(pick[0].i,ch,l)))
  :every?pick.flatMap(n=>first.filter(x=>+x.split(':')[0]===n.i).slice(0,k)):first.slice(0,k);
 E.meterRun(profile,said);
 const run={id:'run-second-'+seat+'-'+dose+'-'+k+(every?'e':''),open:true,phase:'idle',quickLimit:40,dose,rerun:false,pick};
 run.plan=E.meterPlanWhole(profile,pick.map(n=>n.i),CH,Math.min(E.meterBudget(profile).cap,run.quickLimit),pick.map(n=>n.sq));
 return {run,profile,said};}
{
 const ST=Object.keys(seats),SECOND='I brace for it every time the house goes quiet and I feel abandoned';
 let n2=0,alone=0;
 const shapes=[[1,0],[2,0],[3,0],[4,0],[1,1],[2,1],[3,1],[1,2]];
 const plan2=[];
 E.QR_CANON.map(s=>s.id).concat([null]).forEach((set,si)=>{for(const mode of ['text','audio'])for(const [k,ev] of shapes)
  plan2.push({set,mode,dose:100,k,ev,seat:ST[(si+k+ev)%ST.length]});});
 for(const dose of [20,40])for(const [k,ev] of shapes)plan2.push({set:null,mode:'text',dose,k,ev,seat:ST[(k+ev+dose)%ST.length]});
 for(const c of plan2){
  const {run,profile,said}=secondRun(c.seat,c.dose,c.k,c.ev);
  const at=[c.set,c.seat,c.mode,c.dose,(c.ev?'every address ':'first address ')+c.k+' said'].join(' ');
  okq('a second run is planned after the first charged lines',said.length>0&&run.plan.length>0&&run.plan.every(x=>!said.includes(x)));
  /* a reframe whose release is not in this run: the case that failed */
  const lone=run.plan.filter(x=>/truth$/.test(x.split(':')[1])&&!run.plan.includes(x.replace(/truth:\d+$/,'limit:'+x.split(':')[2])));
  alone+=lone.length;
  const p=A.prepare(run,profile,SCOPE,'s2-'+n2,SECOND);
  okq('second run prepared',p.ok);
  if(!p.ok){console.log('  '+p.code+' at '+at);continue;}
  const out=E.qrCompose(p.request,{mode:c.mode,set:c.set});
  okq('a second run on the same addresses composes, one, two, three or four lines said',!!out&&out.response.lines.length===p.request.steps.length);
  if(!out){console.log('  null at '+at);continue;}
  const bound=A.bind(p.snapshot,run,profile,SCOPE,out.response);
  okq('and binds',bound.ok===true);
  if(!bound.ok){console.log('  '+bound.code+' at '+at);continue;}
  const bad=validate(out.response,out.prov,c.dose,c.mode,out.mirror.spans);
  okq('and keeps the whole run rules',bad.length===0);
  if(bad.length)console.log('  '+bad.slice(0,3).join(' | ')+' at '+at);
  toReview.push({at:'second '+at,mode:c.mode,set:c.set,pay:{version:2,requestId:p.request.requestId,dose:c.dose,text:SECOND,lines:bound.review.lines}});
  n2++;}
 ok('the sweep reached reframes planned without their release ('+alone+')',alone>0);
 /* EVERY LINE SAID. An address open to its last line on every channel plans
    nothing, so Go never reaches the generator, and the panel names why
    rather than calling it the allowance. The generator, handed nothing,
    still fails closed. */
 const pick=seats[ST[0]].slice(0,2),profile=E.blankProfile('Synthetic all said');
 const all=pick.flatMap(n=>CH.flatMap(ch=>Array.from({length:E.LINES_PER_CH},(_,l)=>E.meterKey(n.i,ch,l))));
 profile.meter.unique.push(...all);
 ok('every line said at every picked address plans nothing',E.meterPlanWhole(profile,pick.map(n=>n.i),CH,25,pick.map(n=>n.sq)).length===0);
 ok('and Go reads it as every line said, not the allowance',A.allSaid(profile,pick)===true&&A.allSaid(E.blankProfile('x'),pick)===false);
 ok('one line left at one address is not every line said',(()=>{const q=E.blankProfile('y');q.meter.unique.push(...all.slice(1));return A.allSaid(q,pick)===false;})());
 ok('the panel says so, by name, and that nothing was charged',/every line at the ticked addresses has been said/i.test(A.say('spent'))&&/nothing was charged/i.test(A.say('spent')));
 ok('a run the rules cannot fill is named, never the bare could not start',A.say('generation-failed')!==A.say('unknown-code')&&/nothing was charged/i.test(A.say('generation-failed')));
 ok('the generator handed no steps fails closed',E.qrCompose({version:2,requestId:'none',text:SECOND,dose:25,steps:[]},{mode:'text'})===null);
 console.log('PASS second runs: '+n2+' of '+plan2.length+' composed, bound and kept the rules, '+alone+' reframes planned without their release');
}

/* ---- 3e. a big Quick Release always starts, 24 December ----
   Six picked addresses at a dose of a hundred, at every climb the person's own 0 to 10 can set. The gentlest
   climb is two bands, so a hundred passes need the most lines out of the fewest state words, and nothing here
   had ever asked for a peak. Every pattern, rotating over the seats, in a new run and in one whose first
   reframes stand alone. Then the way down: a run too big for its pools is set to the largest dose that fits. */
{
 const ST=Object.keys(seats);let n=0;
 E.QR_CANON.map(s=>s.id).forEach((set,si)=>[1,2,3,4].forEach(peak=>{
  const seat=ST[(si+peak)%ST.length];
  for(const {run,profile} of [runOf(seat,100),secondRun(seat,100,1,2)]){
   const p=A.prepare(run,profile,SCOPE,'big-'+n,'I brace for it every time the house goes quiet');
   const out=E.qrCompose(p.request,{mode:'audio',set,peak}),at=[set,seat,'peak',peak].join(' ');
   okq('a big Quick Release always starts, at every climb',!!out);
   if(!out){console.log('  null at '+at);continue;}
   okq('a big run binds',A.bind(p.snapshot,run,profile,SCOPE,out.response).ok===true);
   const bad=validate(out.response,out.prov,100,'audio',[]);
   okq('a big run keeps the whole run rules',bad.length===0);if(bad.length)console.log('  '+bad.slice(0,3).join(' | ')+' at '+at);
   okq('a big run names no body place the person did not',out.response.lines.every(l=>!/truth/.test(l.key)?!/ in my (?!hands)/.test(l.tail):!/ my (?!place|footing|own)/.test(' '+l.tail)||E.QR_EMBODY.safety.concat(...Object.values(E.QR_EMBODY)).includes(l.tail)));
   n++;}}));
 const {run,profile}=runOf('Root',100);
 ok('a run that fits keeps its own dose',A.fit(run,profile,SCOPE,'nothing to read here','text')===100);
 const keep=JSON.stringify(E.C3_TRIG);
 for(const t of Object.keys(E.C3_TRIG))for(const p of ['m','f'])E.C3_TRIG[t][p]=['when it ends','when it starts','when it stays'];
 const f=A.fit(run,profile,SCOPE,'nothing to read here','text');
 ok('a run too big for its lines is set to a smaller dose, not refused (got '+f+')',f>0&&f<100&&run.dose===100);
 run.dose=f;ok('and that dose composes and is one a Quick run may carry',!!E.qrCompose(A.prepare(run,profile,SCOPE,'fit2','nothing to read here').request,{mode:'text'}));
 Object.assign(E.C3_TRIG,JSON.parse(keep));
 console.log('PASS '+n+' big runs composed, and a run too big is set smaller');
}

/* ---- 3c. the pattern a person's plain words choose ----
   Written failing first: the first cut gave fear, rejection, shame, fear,
   grief, grief and grief for these seven. */
for(const [t,want] of [['I am not enough','unworthiness'],['never enough','rejection'],['I feel like a burden','unworthiness'],
 ['nobody chooses me','rejection'],['I feel left out','rejection'],['I feel stuck','anger'],['I cannot feel anything','apathy']]){
 const got=E.qrChooseSet(t,null,E.BY[1]);
 ok('"'+t+'" reads as '+want+' (got '+got.set.id+')',got.set.id===want&&got.why==='words');}
ok('a negated phrase chooses nothing: "I do not feel left out"',E.qrChooseSet('I do not feel left out',null,E.BY[1]).why!=='words');

/* ---- 6. the person's words change the output ---- */
{
 const {run,profile}=runOf('Solar',20);
 const texts=['I feel numb and flat, nothing matters and I cannot begin anything',
  'I am so ashamed, I feel defective and I hide what I actually think',
  'I am trapped by my boss and his choices and feel helpless and frozen'];
 const outs=texts.map((t,i)=>E.qrCompose(A.prepare(run,profile,SCOPE,'w'+i,t).request,{mode:'text'}));
 ok('three different texts choose three different patterns',new Set(outs.map(o=>o.mirror.set)).size===3);
 ok('and say different lines',new Set(outs.map(o=>JSON.stringify(o.response.lines.map(l=>l.tail)))).size===3);
 const sp='whenever he raises his voice';
 const t=E.qrCompose(A.prepare(run,profile,SCOPE,'sp','my chest goes tight whenever he raises his voice').request,{mode:'text'});
 const au=E.qrCompose(A.prepare(run,profile,SCOPE,'sp','my chest goes tight whenever he raises his voice').request,{mode:'audio'});
 const has=(o,f)=>o.response.lines.filter(l=>l.tail.includes(sp)&&f(l,o.prov[l.key+'|'+l.pass]));
 ok('a typed clause is read as a span',t.mirror.spans.includes(sp));
 ok('the span appears in band 0 to 2 release lines in Text',has(t,(l,pv)=>phase(l.key)==='limit'&&pv.band<=2).length>0);
 ok('never in an install, never in bands 3 and 4',has(t,(l,pv)=>phase(l.key)==='truth'||pv.band>2).length===0);
 ok('nowhere in Audio',has(au,()=>true).length===0&&au.mirror.spans.length===0);
 const pr=E.qrCompose(A.prepare(run,profile,SCOPE,'pr','I feel panicked and abandoned').request,{mode:'text'});
 ok('a pool word the person said is promoted',pr.mirror.promoted.includes('panicked')&&pr.mirror.promoted.includes('abandoned'));
 const named=E.qrChooseSet('there is grief and acceptance',null,E.BY[1]);
 ok('a pattern\'s own name and opposite score',named.set.id==='grief'&&named.why==='words'&&named.matched.includes('grief'));
 const none=E.qrChooseSet('ok',null,run.pick[0]);
 ok('no signal in the words falls back to the heaviest address\'s axis',none.why==='address'&&none.set.id===(E.QR_AXIS_SET[run.pick[0].cf]||'fear'));
 ok('a person\'s own choice outranks the words',E.qrChooseSet(texts[0],'anger',E.BY[1]).set.id==='anger');
 console.log('PASS the person\'s words change the pattern, the lines and the triggers');
}

/* ---- 7, 8. refused spans and negation ---- */
for(const t of ['when I am alone','when I feel small','when Sarah leaves','when it hits 3am','when I want to die','when I know he is lying'])
 ok('refused span: '+t,E.qrSpans('it gets bad '+t,'text').length===0);
ok('a plain clause is kept',E.qrSpans('it gets bad when the house goes quiet','text')[0]==='when the house goes quiet');
ok('negation: "I am not angry" does not promote angry',!E.qrPromote('I am not angry').includes('angry'));
ok('and "I am angry" does',E.qrPromote('I am angry').includes('angry'));
console.log('PASS refused spans and negation');

/* ---- 9. the mark, and the owner end to end ---- */
(async()=>{
 const {run,profile}=runOf('Throat',20);
 const ctx={run,profile,scope:SCOPE};
 const text='I hide what I actually think whenever my boss walks in and I feel ashamed';
 const fakeAbort=()=>({signal:{aborted:false},abort(){this.signal.aborted=true;}});
 const transport=A.transport('text',null);
 const owner=A.owner(()=>ctx,transport,fakeAbort,A.reviewer('text',null),2);
 const x=await owner.start('e2e',text);
 ok('owner starts a v2 run through the local transport',x.ok===true&&!!x.prov);
 ok('the panel can read the pattern the run used',transport.mirror()&&transport.mirror().set==='shame');
 const v=await owner.review(x);
 ok('the rule reviewer approves the generator\'s own run',v.ok===true);
 const h=owner.claimNative(x);
 ok('claimed for native execution',h.ok===true);
 const w=h.walk();let steps=0,canon=0,composed=0,good=true,yours=0;
 for(;;){const c=w.current();if(!c)break;
  const b=c.key.split(':'),at={n:E.BY[+b[0]],ch:A.CHAN.find(q=>q[0]+q[2]===b[1]),line:+b[2],key:c.key};
  const st=h.step(at,c.pass),pv=x.prov[c.key+'|'+c.pass],row=x.lines[c.idx*run.dose+c.pass];
  if(pv.kind.indexOf('canon')===0){canon++;good=good&&st.ai===false&&st.aitip===null;}
  else{composed++;good=good&&st.ai===true&&(st.aitip===E.QR_GEN_TIP||st.aitip===E.QR_GEN_TIP_YOU);if(st.aitip===E.QR_GEN_TIP_YOU)yours++;}
  good=good&&st.text===c.text&&row.text===st.text;
  if(!w.acknowledge(c))break;steps++;}
 ok('the walker says every step, and the mark is his line unmarked, every composed line marked',good&&steps===x.lines.length&&canon>0&&composed>0&&yours>0);
 console.log('PASS end to end: '+steps+' steps, '+canon+' of his lines unmarked, '+composed+' composed lines marked, '+yours+' around words typed');
 const tail=x.lines.find(l=>x.prov[l.key+'|'+l.pass].kind==='canon-rel');
 ok('word for word canon with provenance is unmarked',A.mark(x.prov,tail.key,tail.pass,tail.tail).ai===false);
 ok('one character changed stays marked',A.mark(x.prov,tail.key,tail.pass,tail.tail+'s').ai===true);
 ok('without provenance stays marked',A.mark(null,tail.key,tail.pass,tail.tail).ai===true);
 const own=await transport(A.prepare(run,profile,SCOPE,'copy',text).request,{aborted:false});
 ok('the response the transport returned carries provenance, and a copy of it none',!!A.provOf(own)&&A.provOf(JSON.parse(JSON.stringify(own)))===null);
 /* the reviewer refuses what it did not build */
 const rev=A.reviewer('text',null);
 const pay=Object.freeze({version:2,requestId:'e2e',dose:run.dose,text,lines:x.lines});
 ok('reviewer approves the exact rows',await rev(pay,{aborted:false})===true);
 const tampered=x.lines.map((l,i)=>i===1?Object.assign({},l,{tail:l.tail+' now'}):l);
 ok('reviewer refuses one tampered row',await rev(Object.assign({},pay,{lines:tampered}),{aborted:false})===false);
 ok('reviewer refuses other words',await rev(Object.assign({},pay,{text:'I am fine today'}),{aborted:false})===false);
 ok('reviewer bound to Audio refuses a Text run with a span',await A.reviewer('audio',null)(pay,{aborted:false})===false);
 ok('reviewer refuses when cancelled',await rev(pay,{aborted:true})===false);
 ok('no meter write',profile.meter.unique.length===0);

 /* every run of the sweep, through the real reviewer bound to its own mode
    and pattern */
 let rv=0;
 for(const c of toReview){const r=await A.reviewer(c.mode,c.set)(c.pay,{aborted:false});
  okq('the rule reviewer approves every run of the sweep, every pattern',r===true);if(r!==true)console.log('  refused at '+c.at);else rv++;}
 console.log('PASS reviewer approved '+rv+' of '+toReview.length+' sweep runs');
 /* Rejection's installs are his Safety lines, read under their own key, so
    they are unmarked and cite Safety, never a Belonging library */
 {
  const rj=runOf('Root',20),pj=A.prepare(rj.run,rj.profile,SCOPE,'rj','I feel left out');
  const oj=E.qrCompose(pj.request,{mode:'audio',set:'rejection'});
  const emb=oj.response.lines.filter(l=>oj.prov[l.key+'|'+l.pass].kind==='canon-embody');
  ok('a Rejection run says his Safety installs',emb.length>0&&emb.every(l=>E.QR_EMBODY.safety.includes(l.tail)));
  ok('unmarked, citing Safety',emb.every(l=>{const m=A.mark(oj.prov,l.key,l.pass,l.tail);return m.ai===false&&/Safety, line/.test(m.src);}));
  ok('and never a line QR_EMBODY_SAY keeps out',!oj.response.lines.some(l=>/the ground holds|breath returns/.test(l.tail)));
 }

 /* ---- 11. fail closed ---- */
 const keep={st:JSON.stringify(E.C3_STATE),mod:JSON.stringify(E.C3_MOD),id:JSON.stringify(E.C3_IDENT),th:E.QR_SET_TH.shame.slice(),tr:JSON.stringify(E.C3_TRIG.shame)};
 for(const p of ['m','f'])for(let b=0;b<5;b++){E.C3_STATE[p][b].length=0;E.C3_STATE[p][b].push('tense');E.C3_IDENT[p][b].length=0;E.C3_IDENT[p][b].push('as if it is mine to fix');}
 for(let b=0;b<5;b++){E.C3_MOD[b].length=0;E.C3_MOD[b].push('slightly');}
 E.QR_SET_TH.shame.length=0;E.QR_SET_TH.shame.push('shame');E.C3_TRIG.shame.m=['when it ends'];E.C3_TRIG.shame.f=['when it ends'];
 const r2=runOf('Root',20);
 const stub=E.qrCompose(A.prepare(r2.run,r2.profile,SCOPE,'stub','nothing to read here').request,{mode:'text',set:'shame'});
 ok('a one word pool fails the whole run closed, never partial or repeated',stub===null);
 const tr2=A.transport('text','shame');
 ok('a transport that has not been refused says so',tr2.refused()===false);
 const owner2=A.owner(()=>({run:r2.run,profile:r2.profile,scope:SCOPE}),tr2,fakeAbort,A.reviewer('text','shame'),2);
 const z=await owner2.start('stub2','nothing to read here');
 ok('and the owner reports it as generation-failed',z.ok===false&&z.code==='generation-failed');
 ok('and the transport records that the rules refused it, so Go names it',tr2.refused()===true);
 const restore=(o,j)=>{const v=JSON.parse(j);for(const k of Object.keys(v)){if(Array.isArray(o[k])){o[k].length=0;o[k].push(...v[k]);}else restore(o[k],JSON.stringify(v[k]));}};
 restore(E.C3_STATE,keep.st);restore(E.C3_MOD,keep.mod);restore(E.C3_IDENT,keep.id);
 E.QR_SET_TH.shame.length=0;E.QR_SET_TH.shame.push(...keep.th);Object.assign(E.C3_TRIG.shame,JSON.parse(keep.tr));
 ok('stubs restored',JSON.stringify(E.C3_STATE)===keep.st&&E.qrCompose(A.prepare(r2.run,r2.profile,SCOPE,'back','nothing to read here').request,{mode:'text',set:'shame'})!==null);
 console.log('PASS the mark, the reviewer and fail closed');
 console.log(P+' passed, '+F+' failed');
 process.exit(F?1:0);
})().catch(e=>{console.log('FAIL '+(e&&e.stack||e));console.log(P+' passed, '+(F+1)+' failed');process.exit(1);});
