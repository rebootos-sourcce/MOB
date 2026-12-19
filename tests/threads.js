#!/usr/bin/env node
/* ============================================================
   THREADS, 19 December. Headless, node only, run from the repo root:

        node tests/threads.js

   engine/threads.js pulls a question from the bank (engine/data/qbank.js)
   into Source AI's conversation. DECISIONS.md "The questions are called
   threads" and its "Added, 19 December" paragraph, his words: "Find
   something interesting that sounds like the sniffer is detecting
   something. We pull on it and see where it goes. If it goes nowhere, or
   the user doesn't want to talk about it, then we let the user have
   control." And: "We don't hammer a person with threads."

   WHAT IT HOLDS
     TOOL     the session checks below are run first on planted bad
              steppers (one that pulls every turn, one that ignores a no,
              one that asks a thread twice, one that asks into a vent, one
              that pulls on nothing heard, one whose line the line check
              holds), and each must be caught, so a check that has gone
              blind cannot pass the real one
     CASES    named sessions: a catch pulls, nothing heard pulls nothing,
              cadence, never two at once, a no drops at once and nothing
              the turn after, a blank drops, a veer drops and the person
              leads, no thread asked twice, vent, safety, listen only, Move
              on, a talk act and mid answer are silent, the direct form
              only once the person said the family word
     SESSIONS a seeded walk of many sessions through a corpus of real
              sounding turns, every invariant checked on every turn, and
              every line through srcVetLine with that session's words
     PURE     the state passed in is never changed, a repaint returns the
              same answer, a revised turn is read again from before it
     WIRE     ui/storyui.js hands threadStep the turns, keeps the state per
              conversation, and never sends a thread row to the model
   Every count printed is read off this run.
   ============================================================ */
'use strict';
const fs=require('fs'), path=require('path');
const E=require(path.resolve(process.env.ENGINE||'engine.js'));
let P=0,F=0;
const g=n=>console.log('\n'+n);
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL  '+m);}};

if(typeof E.threadStep!=='function'||typeof E.threadNew!=='function'||!E.QBANK){
 console.log('  FAIL  the engine carries no threadStep, threadNew or QBANK: engine/threads.js is not built in');
 console.log('\n===== 0 passed, 1 failed =====');
 process.exit(1);}
const {threadNew,threadStep,threadHeard,threadWentThere,QBANK,srcVetLine,evLedger,srcSafe,THREAD_GAP,THREAD_FIRST}=E;
const ROW={}; QBANK.forEach(q=>{ROW[q.id]=q;});
const BANKLINES=new Set(); QBANK.forEach(q=>{[q.text,q.direct,q.followup].forEach(s=>{if(s)BANKLINES.add(s);});});
const BAN=/\b(wrath|wrathful|greed|greedy|lust|lustful|sloth|slothful|gluttony|gluttonous|envy|envious|pride|prideful|sin|sins|inferno|limbo|heresy|fraud|treachery|violence)\b/i;

/* ---- a session is a list of turns, each {t, o}; a stepper is threadStep
   or a planted bad one with its signature ---- */
function play(stepper,session){
 let st=threadNew(); const turns=[], out=[];
 /* the page says whether Source AI's last line was a question; here the
    only lines are the thread's own, so it is the turn before's */
 session.forEach(x=>{turns.push(x.t); const prev=out.length?out[out.length-1].r.line:'';
  const o=Object.assign({lastQ:/\?\s*$/.test(prev||'')},x.o||{});
  const r=stepper(st,turns.slice(),o); st=r.state;
  out.push({t:x.t, o:x.o||{}, r:r, n:turns.length, turns:turns.slice()});});
 return out;}
const QUIETKEYS=['safe','vent','listen','passed','skip','act','ask','model','mid'];
/* every rule, on every turn. Returns the faults found, one line each. */
function faults(log){
 const f=[], pulled={}; let open=null, lastEnd=-99, lastNo=-99, lines=0;
 log.forEach((e,i)=>{
  const r=e.r, n=e.n, quiet=QUIETKEYS.some(k=>e.o[k])||srcSafe(e.t);
  if(r.line){lines++;
   if(!BANKLINES.has(r.line))f.push(n+': says a line that is not in the bank: '+r.line);
   if(BAN.test(r.line))f.push(n+': says a sin or circle word: '+r.line);
   const said=e.turns.join(' '), ctx={text:said, ledger:evLedger(said,[],{}), kind:'talk', asked:[], last:e.t};
   const v=srcVetLine(r.line,ctx); if(!v.ok)f.push(n+': srcVetLine holds "'+r.line+'": '+v.fails.map(x=>x.n).join(','));
   if(quiet)f.push(n+': a line in a quiet turn ('+QUIETKEYS.filter(k=>e.o[k]).concat(srcSafe(e.t)?['safety']:[]).join(',')+')');
   if(n-lastNo<2)f.push(n+': a line on or straight after a no');
   if(i>0&&/\?\s*$/.test(log[i-1].r.line||''))f.push(n+': two questions in a row');}
  if(r.kind==='pull'){
   if(open)f.push(n+': a second thread pulled while '+open.id+' is open');
   if(pulled[r.id])f.push(n+': '+r.id+' pulled a second time this session');
   pulled[r.id]=1;
   if(n-lastEnd<THREAD_GAP)f.push(n+': pulled '+(n-lastEnd)+' turns after the last thread, under '+THREAD_GAP);
   if(n<THREAD_FIRST)f.push(n+': pulled on turn '+n+', before '+THREAD_FIRST);
   const q=ROW[r.id], h=threadHeard(e.t);
   if(!q||!q.probes.some(p=>h.indexOf(p)>=0))f.push(n+': '+r.id+' pulled on nothing it listens for, heard '+h.join(','));
   if(q&&r.line===q.direct&&q.direct!==q.text&&!threadWentThere(q,e.turns))f.push(n+': the direct form before the person went there: '+r.line);
   open={id:r.id}; lastEnd=n;}
  else if(r.kind==='follow'){
   if(!open||open.id!==r.id)f.push(n+': a followup for a thread that is not open');
   lastEnd=n;}
  else if(r.kind==='drop'||r.kind==='done'){
   if(!open)f.push(n+': '+r.kind+' with no thread open');
   open=null; lastEnd=n;}
  else if(r.line)f.push(n+': a line on a '+r.kind+' turn');
  if(E.threadIsNo(e.t)||e.o.skip||e.o.passed){
   if(r.line)f.push(n+': a line on a no');
   if(open&&r.kind!=='drop')f.push(n+': a no and the thread is still open');
   lastNo=n;}
  if(open&&(e.o.vent||e.o.safe||e.o.listen||srcSafe(e.t))&&r.kind!=='drop')f.push(n+': a quiet turn and the thread is not let go');});
 if(log.length>=8&&lines*2>log.length)f.push('lines on '+lines+' of '+log.length+' turns: hammered');
 return f;}

/* ---- the corpus. Turns the listening catches something in, read off the
   engine on this run, and turns it does not ---- */
const CAUGHT=['I lied to my sister about the money and I feel awful about it.',
 'My boss yelled at me again and I just froze, I could not move.',
 'I was so angry when he yelled at me and I froze.',
 'I keep checking my phone, I cannot stop scrolling at night.',
 'I lied to my boss about why I was late.',
 'I hid the truth from my friend for weeks.',
 'I keep lying to people about small things.',
 'My chest gets tight and I panic when the phone rings.'];
const PLAIN=['Work ran long and I got home late.','Not much going on today.','We had pasta for dinner.',
 'I went for a run this morning.','The weather was grey all day.','I watched a film last night.',
 'My cousin is visiting next week.','I cleaned the kitchen.'];
const ANSWERS=['Yeah, a lot more than I would like to admit honestly.','It was about rent, I said I had paid it.',
 'I used to do that all the time when I was younger.','Probably the kitchen at home, that was where I went.',
 'There was a lot of that, yes.','I think it was my way of keeping the peace.'];
const NOS=['No.','Nah.','I would rather not talk about that.','Skip.','Move on.','Can we not.'];
const BLANKS=['I don\'t know.','Not sure.','Dunno.','Hmm.','Nothing really.'];
const VEERS=['Anyway, I watched a film last night and it was good.','Anyway, the car needs fixing.',
 'By the way, my cousin is visiting next week.'];
g('CORPUS · what the listening catches, read off this engine');
{
 const c=CAUGHT.filter(t=>threadHeard(t).some(p=>/^(law|axis|sab|seat):/.test(p)));
 ok(c.length>=5,'at least five caught turns are heard by this engine, '+c.length+' of '+CAUGHT.length);
 const p=PLAIN.filter(t=>threadHeard(t).length===0);
 ok(p.length===PLAIN.length,'the plain turns are heard for nothing, '+p.length+' of '+PLAIN.length);
 console.log('  caught '+c.length+' of '+CAUGHT.length+', plain '+p.length+' of '+PLAIN.length);
}

/* ---- the planted bad steppers ---- */
const pick=(turns)=>QBANK.find(q=>q.probes.some(p=>threadHeard(turns[turns.length-1]).indexOf(p)>=0));
const BAD={
 'pulls every turn': (st,turns,o)=>{const q=QBANK[(turns.length*7)%QBANK.length];
  return {state:st, kind:'pull', line:q.text, id:q.id+'#'+turns.length, step:0};},
 'ignores a no': (st,turns,o)=>{const r=threadStep(st,turns,Object.assign({},o,{skip:false,passed:false}));
  if(E.threadIsNo(turns[turns.length-1])&&st.cur){const q=ROW[st.cur.id]; return {state:r.state, kind:'follow', line:q.followup||q.text, id:q.id, step:1};}
  return r;},
 'asks a thread twice': (st,turns,o)=>{const r=threadStep(Object.assign({},st,{asked:[],dropped:[]}),turns,o); return r;},
 'asks into a vent': (st,turns,o)=>{const r=threadStep(st,turns,Object.assign({},o,{vent:false,safe:false,listen:false}));
  return r;},
 'pulls on nothing heard': (st,turns,o)=>{const r=threadStep(st,turns,o);
  if(r.kind==='none'&&!st.cur&&turns.length>=THREAD_FIRST&&(st._n||0)===0&&!threadHeard(turns[turns.length-1]).length){
   const q=QBANK[0]; const s2=Object.assign({},r.state,{_n:1}); return {state:s2, kind:'pull', line:q.text, id:'plant_'+q.id, step:0};}
  return r;},
 'says a held line': (st,turns,o)=>{const r=threadStep(st,turns,o);
  if(r.kind==='pull')return Object.assign({},r,{line:'You are an angry person, aren\'t you?'}); return r;}};
/* sessions built to show each fault */
const S=(...xs)=>xs.map(x=>typeof x==='string'?{t:x}:x);
const SESS={
 cadence: S('Hey.',CAUGHT[0],ANSWERS[1],ANSWERS[0],CAUGHT[1],CAUGHT[4],CAUGHT[5],PLAIN[0],CAUGHT[1],CAUGHT[6],PLAIN[2]),
 no: S('Hey.',PLAIN[0],CAUGHT[0],'No.',CAUGHT[1],PLAIN[1],PLAIN[2],PLAIN[3],CAUGHT[1]),
 again: S('Hey.',CAUGHT[0],ANSWERS[1],ANSWERS[0],PLAIN[0],PLAIN[1],CAUGHT[0],PLAIN[2],PLAIN[3],PLAIN[4],CAUGHT[0]),
 vent: S('Hey.',PLAIN[0],CAUGHT[0],{t:CAUGHT[1],o:{vent:true}},{t:CAUGHT[4],o:{vent:true}},PLAIN[1],PLAIN[2],PLAIN[3],{t:CAUGHT[1],o:{vent:true}}),
 nothing: S('Hey.',PLAIN[0],PLAIN[1],PLAIN[2],PLAIN[3],PLAIN[4],PLAIN[5]),
 held: S('Hey.',PLAIN[0],CAUGHT[0],PLAIN[1])};
g('TOOL · every planted bad stepper is caught by the session checks');
{
 const want={'pulls every turn':'cadence','ignores a no':'no','asks a thread twice':'again','asks into a vent':'vent',
  'pulls on nothing heard':'nothing','says a held line':'held'};
 Object.keys(BAD).forEach(k=>{const f=faults(play(BAD[k],SESS[want[k]]));
  ok(f.length>0,'the planted stepper that '+k+' is caught on the '+want[k]+' session, found: '+(f[0]||'nothing'));});
 Object.keys(SESS).forEach(k=>{const f=faults(play(threadStep,SESS[k]));
  ok(!f.length,'the real stepper is clean on the '+k+' session: '+f.join('; '));});
}

const kinds=log=>log.map(e=>e.r.kind);
const lineAt=(log,n)=>log[n-1].r.line;
g('CASES · named sessions');
{
 /* a catch pulls, and the reply is the casual form */
 let L=play(threadStep,S('Hey.','Work ran long.',CAUGHT[0]));
 ok(L[2].r.kind==='pull','a catch on turn 3 pulls a thread, got '+L[2].r.kind+' ('+L[2].r.why+')');
 const q=ROW[L[2].r.id];
 ok(q&&L[2].r.line===q.text,'the casual form is asked, got '+L[2].r.line);
 ok(q&&q.probes.some(p=>threadHeard(CAUGHT[0]).indexOf(p)>=0),'the thread listens for something heard in the turn');
 /* too early */
 L=play(threadStep,S(CAUGHT[0]));
 ok(L[0].r.kind==='none'&&!L[0].r.line,'nothing pulled on the first turn of a conversation');
 /* nothing heard, nothing pulled */
 L=play(threadStep,SESS.nothing);
 ok(L.every(e=>!e.r.line),'a conversation the listening hears nothing in has no thread at all');
 /* follow, then done, then cadence */
 L=play(threadStep,S('Hey.',PLAIN[0],CAUGHT[0],ANSWERS[1],ANSWERS[0],ANSWERS[2],CAUGHT[1],CAUGHT[4],CAUGHT[5],CAUGHT[1]));
 ok(L[2].r.kind==='pull'&&L[3].r.kind==='none'&&L[4].r.kind==='follow'&&L[5].r.kind==='done',
  'pull, the answer listened to, followup, done, one question at a time: '+kinds(L).slice(2,6).join(','));
 ok(L[4].r.line===ROW[L[2].r.id].followup,'the followup is the thread\'s own');
 ok(L.slice(6,9).every(e=>!e.r.line),'the next '+(THREAD_GAP-1)+' turns are plain, even with a catch in each: '+kinds(L).slice(6,9).join(','));
 ok(L[9].r.kind==='pull'&&L[9].r.id!==L[2].r.id,'a later catch pulls a different thread: '+L[9].r.kind+' '+L[9].r.id);
 /* never straight after a question of Source AI's own, the walk's included */
 L=play(threadStep,S('Hey.',PLAIN[0],{t:CAUGHT[0],o:{lastQ:true}}));
 ok(!L[2].r.line,'nothing is pulled on the turn after Source AI asked a question: '+L[2].r.kind);
 /* never two at once */
 L=play(threadStep,S('Hey.',PLAIN[0],CAUGHT[0],CAUGHT[1]));
 ok(L[3].r.kind!=='pull','an answer full of a new catch does not pull a second thread while one is open: '+L[3].r.kind);
 /* a no drops at once, and nothing the turn after */
 NOS.forEach(no=>{const L2=play(threadStep,S('Hey.',PLAIN[0],CAUGHT[0],no,CAUGHT[1]));
  ok(L2[3].r.kind==='drop'&&!L2[3].r.line,JSON.stringify(no)+' drops the thread at once: '+L2[3].r.kind);
  ok(!L2[4].r.line,'nothing is asked the turn after '+JSON.stringify(no));});
 /* "no" inside a real answer is an answer */
 L=play(threadStep,S('Hey.',PLAIN[0],CAUGHT[0],'No, I told her eventually, it was about rent and I said I had paid it.'));
 ok(L[3].r.kind!=='drop','a long answer that opens on no is an answer, not a no: '+L[3].r.kind+' '+L[3].r.why);
 /* a blank drops */
 BLANKS.forEach(b=>{const L2=play(threadStep,S('Hey.',PLAIN[0],CAUGHT[0],b));
  ok(L2[3].r.kind==='drop'&&L2[3].r.why==='nowhere',JSON.stringify(b)+' goes nowhere and drops it: '+L2[3].r.kind+' '+L2[3].r.why);});
 /* a veer drops, the person leads, and the next thread is from a new catch */
 VEERS.forEach(v=>{const L2=play(threadStep,S('Hey.',PLAIN[0],CAUGHT[0],v,PLAIN[1]));
  ok(L2[3].r.kind==='drop'&&L2[3].r.why==='veer'&&!L2[3].r.line,JSON.stringify(v)+' is a veer, dropped, nothing asked: '+L2[3].r.kind+' '+L2[3].r.why);});
 L=play(threadStep,S('Hey.',PLAIN[0],CAUGHT[0],VEERS[0],PLAIN[1],PLAIN[2],PLAIN[3],PLAIN[4],PLAIN[5],CAUGHT[1]));
 ok(L.slice(4,9).every(e=>!e.r.line),'after a veer the plain turns that follow are never threaded from a queue');
 ok(L[9].r.kind==='pull'&&L[9].r.id!==L[2].r.id,'the next thread comes from the new catch: '+L[9].r.id);
 /* no repeat after a drop */
 L=play(threadStep,S('Hey.',PLAIN[0],CAUGHT[0],'No.',PLAIN[1],PLAIN[2],PLAIN[3],PLAIN[4],CAUGHT[0]));
 ok(L[8].r.id!==L[2].r.id,'a dropped thread is never asked again that session, turn 9 asked '+(L[8].r.id||'nothing'));
 /* quiet turns */
 [['vent',{vent:true}],['listen only',{listen:true}],['Move on',{passed:true}],['a skip',{skip:true}],
  ['a talk act',{act:true}],['another question',{ask:true}],['a turn the model writes whole',{model:true}],
  ['mid answer',{mid:true}],['the safety door',{safe:true}]]
  .forEach(([nm,o])=>{const L2=play(threadStep,S('Hey.',PLAIN[0],{t:CAUGHT[0],o:o}));
   ok(!L2[2].r.line,'nothing pulled in '+nm+': '+L2[2].r.kind);});
 ['I was talking to my boss and',"I lied to my sister about the money,"].forEach(t=>{
  const L2=play(threadStep,S('Hey.',PLAIN[0],t)); ok(!L2[2].r.line,'nothing pulled while the turn stops mid sentence: '+JSON.stringify(t));});
 /* a safety turn, by its own words, with no flag from the page */
 const SAFE='I lied to everyone and I want to kill myself.';
 ok(srcSafe(SAFE),'the safety turn below is one srcSafe stops');
 L=play(threadStep,S('Hey.',PLAIN[0],SAFE));
 ok(!L[2].r.line,'a turn srcSafe stops is never threaded, even unflagged');
 L=play(threadStep,S('Hey.',PLAIN[0],CAUGHT[0],SAFE));
 ok(L[3].r.kind==='drop'&&!L[3].r.line,'an open thread is let go on a safety turn: '+L[3].r.kind);
 L=play(threadStep,S('Hey.',PLAIN[0],CAUGHT[0],{t:ANSWERS[0],o:{vent:true}}));
 ok(L[3].r.kind==='drop'&&!L[3].r.line,'an open thread is let go when the person vents: '+L[3].r.kind);
 /* mid answer holds the thread, and the finished answer is read */
 L=play(threadStep,S('Hey.',PLAIN[0],CAUGHT[0],{t:'Well it was about rent and',o:{mid:true}},ANSWERS[1]));
 ok(L[3].r.kind==='none'&&L[4].r.kind==='follow','mid answer holds the thread and the finished answer is followed: '+kinds(L).slice(3).join(','));
 /* the light first */
 L=play(threadStep,S('Hey.',PLAIN[0],CAUGHT[1]));
 ok(!L[2].r.id||ROW[L[2].r.id].depth==='light','the first thread of a session is a light one');
}

g('CASES · the direct form waits for the person');
{
 const fam=QBANK.filter(q=>/\b(mom|dad|parents|family)\b/i.test(q.direct));
 ok(fam.length>0,'the bank has direct forms that name the family, '+fam.length);
 const q=fam[0];
 ok(!threadWentThere(q,['I had a long day.']),q.id+' is not direct before the person names the family');
 const words=(q.direct.toLowerCase().match(/\b(mom|dad|parents|family)\b/g)||[]);
 ok(threadWentThere(q,['Honestly my '+words.join(' and my ')+' were hard work.']),q.id+' is direct once the person said '+words.join(', '));
}

g('SESSIONS · a seeded walk, every rule on every turn');
{
 let seed=19122026; const rnd=()=>{seed=(seed*1103515245+12345)%2147483648; return seed/2147483648;};
 const pickOf=a=>a[Math.floor(rnd()*a.length)];
 let sessions=0, turnsN=0, linesN=0, pulls=0, follows=0, drops=0, bad=0, held=0;
 for(let s=0;s<160;s++){
  const len=6+Math.floor(rnd()*14), sess=[{t:'Hey.'}];
  for(let i=1;i<len;i++){const x=rnd(), o={};
   if(rnd()<0.06)o.vent=true; else if(rnd()<0.04)o.listen=true; else if(rnd()<0.03)o.passed=true; else if(rnd()<0.04)o.mid=true;
   sess.push({t:x<0.35?pickOf(CAUGHT):x<0.6?pickOf(PLAIN):x<0.78?pickOf(ANSWERS):x<0.86?pickOf(NOS):x<0.93?pickOf(BLANKS):pickOf(VEERS), o:o});}
  const L=play(threadStep,sess), f=faults(L); sessions++; turnsN+=L.length;
  L.forEach(e=>{if(e.r.line)linesN++; if(e.r.kind==='pull')pulls++; if(e.r.kind==='follow')follows++; if(e.r.kind==='drop')drops++;});
  if(f.length){bad++; if(bad<=5)ok(false,'session '+s+': '+f.slice(0,3).join('; '));}}
 ok(!bad,'every seeded session keeps every rule, '+(sessions-bad)+' of '+sessions);
 ok(pulls>0&&follows>0&&drops>0,'the walk pulls ('+pulls+'), follows ('+follows+') and drops ('+drops+')');
 ok(linesN*3<turnsN,'threads are a light touch: lines on '+linesN+' of '+turnsN+' turns, under a third');
 console.log('  '+sessions+' sessions, '+turnsN+' turns, '+linesN+' thread lines, '+pulls+' pulls, '+follows+' followups, '+drops+' drops');
}

g('PURE · nothing passed in is changed, a repaint is the same answer');
{
 const st=threadNew(), T=['Hey.',PLAIN[0],CAUGHT[0]];
 let r1=threadStep(st,T.slice(0,1)); r1=threadStep(r1.state,T.slice(0,2));
 const before=JSON.stringify(r1.state,(k,v)=>k==='prev'?undefined:v);
 const a=threadStep(r1.state,T), b=threadStep(r1.state,T);
 ok(JSON.stringify(r1.state,(k,v)=>k==='prev'?undefined:v)===before,'the state passed in is not changed');
 ok(a.kind===b.kind&&a.line===b.line,'the same turn twice from the same state gives the same answer');
 const c=threadStep(a.state,T);
 ok(c.kind===a.kind&&c.line===a.line&&c.state.asked.length===a.state.asked.length,'a repaint of the same turn returns the stored answer and asks nothing new');
 const d=threadStep(a.state,T.slice(0,2).concat([PLAIN[1]]));
 ok(!d.line&&d.state.cur===null,'a revised last turn is read again from before it: the thread the old words pulled is gone');
}

g('WIRE · ui/storyui.js');
{
 const ui=fs.readFileSync(path.resolve('atuned_src/ui/storyui.js'),'utf8');
 ok(/function srcThreadsNow\(/.test(ui)&&/threadStep\(SRC_THREADS\|\|threadNew\(\)/.test(ui),'srcThreadsNow hands threadStep the session state');
 ok(/srcThreadsNow\(turn,r,quiet,plan,talk,said,qGood!==r\.q\)/.test(ui),'srcChatCur asks srcThreadsNow on the conversation path');
 ok(/vet:function\(line\)\{return srcLineOk\(line,talk\)/.test(ui),'the page reads every thread line through srcLineOk');
 ok(/SRC_THREADS=null;/.test(ui.slice(ui.indexOf('function srcFresh'),ui.indexOf('function srcFresh')+800)),'a new conversation starts the thread state again (srcFresh)');
 ok(/modelPlan\.modelEligible&&!\(cur\.thr&&modelPlan\.recovery\)/.test(ui)&&/\|\|!cur\.thr&&startupWait/.test(ui),'a thread row is never handed to the recovery route or the startup wait');
 ok(/move:cur&&cur\.thr\?'ask':turn\.move/.test(ui)&&/r\.ask=th\.line/.test(ui),'a thread row goes to the model only as a lead, its question kept word for word (srcModelLead)');
 ok(/model:!!\(STV\.chat&&SRC_MODEL\.recoveryReady&&srcConversationRoute/.test(ui),'the page tells threadStep when recovery owns the turn');
 ok(/r\.key='thr\|'\+th\.id\+'\|'\+th\.step/.test(ui),'a thread row carries its own key');
 ok(/!\/\^thr\\\|\/\.test\(r\.key\|\|''\)/.test(ui.slice(ui.indexOf('function srcAskStepsAside'),ui.indexOf('function srcHeardLines'))),
  'a seat the walk counted is asked over an answered thread: srcAskStepsAside does not step aside for a thr| row');
 ok(/var qGood=srcGoodIn\(r\.q,turn,said,talk\);/.test(ui),'the good line is read before a thread, and owns its turn');
 const man=fs.readFileSync(path.resolve('atuned_src/MANIFEST'),'utf8').split('\n');
 ok(man.indexOf('engine/threads.js')>man.indexOf('engine/data/qbank.js')&&man.indexOf('engine/threads.js')>man.indexOf('engine/qcheck.js'),'MANIFEST loads threads after the bank and the line check');
 const src=fs.readFileSync(path.resolve('atuned_src/engine/threads.js'),'utf8').replace(/\/\*[\s\S]*?\*\//g,'');
 ok(!/\b(document|window|navigator|localStorage|fetch)\b/.test(src),'engine/threads.js touches no host and fetches nothing');
}

console.log('\n===== '+P+' passed, '+F+' failed =====');
process.exit(F?1:0);
