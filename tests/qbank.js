#!/usr/bin/env node
/* ============================================================
   THE DEEP QUESTION BANK, 19 December. Headless, node only, run from the
   repo root:

        node tests/qbank.js

   atuned_src/engine/data/qbank.js is the bank Source AI will ask from,
   DECISIONS.md "Source AI listens for any negative impression, and asks to
   tease it out". His words on the voice: "It has to sound like a normal
   conversation. Nobody would say wrathful. It has to sound like you're
   asking a curious question, not setting them up. This isn't an
   inquisition." This holds every row to that, and to the app's own line
   check.

   WHAT IT HOLDS
     TOOL     the word checks below are run on planted bad rows first, and
              each must catch its own fault, so a check that has gone blind
              cannot pass the bank
     SHAPE    every row has its fields, a known stage, frame and depth, and
              probes whose names are read off the engine's own tables
              (SINAMES, CHILD, ARCH, SAB33, CIRCLES), never typed here
     WORDS    text, direct and followup: one question each, a question mark,
              no em or en dash, no why, no makes you, no specifically, no
              sin or circle name, no feeling word, no therapy word
     UNIQUE   no id, text or direct form said twice
     COVER    every Law, axis, archetype, sin, circle, parent archetype,
              limiter, stage and frame is listened for somewhere
     LINE     every text and followup passes srcVetLine, the one check on
              every Source AI line, in an ordinary conversation. A direct
              form the check holds is listed by name and not counted: the
              check is never loosened to pass the bank. A direct form held
              for naming the people at home must pass once the person has
              named them, since that is when the blunter form is asked
     NEXT     qbankNext never repeats a question, never chooses a row whose
              primary probe is read, puts the Laws first, keeps to light on
              ask, and runs out to null

   The bank is read from the engine when the engine carries it and from the
   source file when it does not (a branch whose engine is not rebuilt yet),
   and when both exist they must be the same rows. Every count printed is
   read off this run.
   ============================================================ */
'use strict';
const fs=require('fs'), path=require('path'), vm=require('vm');
const E=require(path.resolve(process.env.ENGINE||'engine.js'));
const SRC=path.resolve('atuned_src/engine/data/qbank.js');
let P=0,F=0;
const g=n=>console.log('\n'+n);
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL  '+m);}};

/* the source file, run alone, so a stale engine still has a bank to read */
const box={}; vm.createContext(box);
vm.runInContext(fs.readFileSync(SRC,'utf8')+'\n;this.__q={QBANK,QBANK_STAGE,QBANK_FRAME,QBANK_PROBE,QBANK_LIMITER,QBANK_PARENT,QBANK_SIN,QBANK_WEIGHT,qbankNext};',box);
const S=box.__q;
const B=E.QBANK?E:S;
const {QBANK,QBANK_STAGE,QBANK_FRAME,QBANK_PROBE,QBANK_LIMITER,QBANK_PARENT,QBANK_SIN,qbankNext}=B;
console.log('bank read from '+(E.QBANK?'the engine':'the source file, the engine carries none yet')+', '+QBANK.length+' rows');
if(E.QBANK)ok(JSON.stringify(E.QBANK)===JSON.stringify(S.QBANK),'the engine carries the same bank as atuned_src/engine/data/qbank.js; rebuild the engine');

/* ---- the word lists. Sin and circle names come off CIRCLES where it can,
   so a renamed circle is banned the day it is renamed. ---- */
const CIRC=(E.CIRCLES||[]).map(c=>c.nm.toLowerCase());
const BAN=['why','makes you','made you','make you','specifically','wrathful','greedy','lustful','slothful',
 'gluttonous','envious','prideful','sinful','sin','sins','wrath','greed','lust','sloth','gluttony','envy','pride',
 'limbo','heresy','violence','fraud','treachery','inferno','deadly','vice','shadow','jouissance','limiter','bias']
 .concat(...CIRC.map(n=>n.split(/\s+and\s+/)));
/* feeling words the person has not said. The nine axes and their usual
   neighbours: the bank asks what happened and what was done. */
const FEEL=['afraid','scared','fear','fearful','angry','anger','mad','furious','rage','ashamed','shame','guilty','guilt',
 'disgust','disgusted','sad','sadness','grief','grieving','apathy','apathetic','shock','shocked','happy','jealous',
 'anxious','anxiety','lonely','upset','depressed','embarrassed','humiliated','resentful','bitter','hurt','proud',
 'nervous','worried','worry','frustrated','hate','love'];
const THERAPY=['trauma','traumatic','trigger','triggered','boundaries','boundary','inner child','heal','healing',
 'process','cope','coping','toxic','narcissist','codependent','gaslight','wound','wounded','journey','self care',
 'attachment','validate','validation','unpack','safe space','hold space','therapy','therapist'];
/* canon names said to the person: a probe is heard for, never named */
const CANON=['warrior','sage','rebel','caregiver','creator','magician','ruler','explorer','lover','jester','everyman',
 'innocent','victim','perfectionist','judge','saboteur','archetype','pattern'];
const words=s=>' '+String(s).toLowerCase().replace(/[’']/g,'').replace(/[^a-z ]+/g,' ').replace(/\s+/g,' ').trim()+' ';
const has=(s,list)=>{const w=words(s); return list.filter(x=>w.indexOf(' '+x.replace(/'/g,'')+' ')>=0);};
function lineFaults(s){
 const f=[]; s=String(s);
 if(!/\?$/.test(s))f.push('does not end with a question mark');
 if((s.match(/\?/g)||[]).length!==1)f.push('is not one question');
 if(/[.!](\s|$)/.test(s.replace(/\?$/,'')))f.push('is more than one sentence');
 if(/[\u2014\u2013]/.test(s))f.push('has an em or en dash');
 if(s[0]!==s[0].toUpperCase())f.push('does not start with a capital');
 const b=has(s,BAN); if(b.length)f.push('says '+b.join(', '));
 const fe=has(s,FEEL); if(fe.length)f.push('names a feeling: '+fe.join(', '));
 const t=has(s,THERAPY); if(t.length)f.push('therapy word: '+t.join(', '));
 const c=has(s,CANON); if(c.length)f.push('canon name: '+c.join(', '));
 return f;}

/* ---- the probe tables, read off the engine ---- */
const LAWS=(E.SINAMES||[]).slice();
const AXES=(E.CHILD||[]).map(c=>c.nm);
const ARCHS=(E.ARCH||[]).map(a=>a.nm);
const SABS=(E.SAB33||[]).map(s=>s[0]);
const SEATS=['Root','Sacral','Solar','Heart','Throat','3rd Eye','Crown'];
const NAMES={law:LAWS, axis:AXES, arch:ARCHS, parent:QBANK_PARENT, sab:SABS,
 circle:(E.CIRCLES||[]).map(c=>String(c.c)), sin:QBANK_SIN, seat:SEATS, limiter:QBANK_LIMITER};
function probeFault(p){
 const m=/^([a-z]+):(.+)$/.exec(p); if(!m)return 'is not kind:name';
 if(QBANK_PROBE.indexOf(m[1])<0)return 'kind '+m[1]+' is not a probe kind';
 if((NAMES[m[1]]||[]).indexOf(m[2])<0)return m[2]+' is not a known '+m[1];
 return '';}
function rowFaults(q){
 const f=[];
 ['id','text','direct','stage','frame','depth'].forEach(k=>{if(typeof q[k]!=='string'||!q[k])f.push('no '+k);});
 if(typeof q.followup!=='string')f.push('followup is not a string');
 if(QBANK_STAGE.indexOf(q.stage)<0)f.push('stage '+q.stage);
 if(QBANK_FRAME.indexOf(q.frame)<0)f.push('frame '+q.frame);
 if(q.depth!=='light'&&q.depth!=='deep')f.push('depth '+q.depth);
 if(!Array.isArray(q.probes)||!q.probes.length)f.push('no probes');
 else q.probes.forEach(p=>{const e=probeFault(p); if(e)f.push('probe '+p+' '+e);});
 ['text','direct'].concat(q.followup?['followup']:[]).forEach(k=>lineFaults(q[k]).forEach(e=>f.push(k+' '+e)));
 return f;}

g('TOOL · each check catches its own planted fault first');
{
 const good={id:'x', text:'When did you last take a whole day off?', direct:'Can you stop working?', stage:'now',
  frame:'last_time', probes:['law:Presence'], depth:'light', followup:''};
 ok(rowFaults(good).length===0,'a good row passes the row check: '+rowFaults(good).join('; '));
 const plant=[
  ['text','When were you last greedy?','greedy'],
  ['text','Why did you do that?','why'],
  ['text','What makes you snap?','makes you'],
  ['text','When did you last feel ashamed?','feeling'],
  ['text','What specifically happened?','specifically'],
  ['text','When were you last in limbo?','limbo'],
  ['text','Is that your inner child talking?','therapy'],
  ['text','Were you the warrior at school?','canon'],
  ['text','When did you last take a day off \u2014 a real one?','dash'],
  ['text','When did you last take a day off.','question mark'],
  ['text','Fine. When did you last rest?','sentence'],
  ['direct','Do you have an envy problem?','envy'],
  ['followup','When did you last lose it with wrath?','wrath'],
  ['probes',['law:Wisdom'],'not a known'],
  ['probes',['circle:10'],'not a known'],
  ['probes',['limiter:laziness'],'not a known'],
  ['stage','adult','stage'],
  ['frame','when','frame']];
 plant.forEach(([k,v,want])=>{const r=Object.assign({},good,{[k]:v}), f=rowFaults(r).join('; ');
  ok(f.toLowerCase().indexOf(want)>=0,'a planted '+k+' '+JSON.stringify(v)+' is caught for '+want+', got: '+(f||'nothing'));});
}

g('SHAPE and WORDS · every row');
{
 ok(QBANK.length>=80&&QBANK.length<=120,'the bank holds 80 to 120 questions, holds '+QBANK.length);
 let bad=0; QBANK.forEach(q=>{const f=rowFaults(q); if(f.length){bad++; ok(false,q.id+': '+f.join('; '));} else P++;});
 console.log('  '+(QBANK.length-bad)+' of '+QBANK.length+' rows well formed and clean');
}

g('UNIQUE · no id, text or direct said twice');
['id','text','direct'].forEach(k=>{const seen={}, dup=[];
 QBANK.forEach(q=>{const v=k==='id'?q[k]:words(q[k]); if(seen[v])dup.push(q.id); seen[v]=1;});
 ok(!dup.length,'every '+k+' is unique, repeated at: '+dup.join(', '));});
{const all={}, dup=[]; QBANK.forEach(q=>[q.text,q.direct].forEach(s=>{const v=words(s); if(all[v])dup.push(q.id); all[v]=1;}));
 ok(!dup.length,'no text is another row\'s direct form, repeated at: '+dup.join(', '));}

g('COVER · everything he named is listened for');
{
 const heard={}; QBANK.forEach(q=>q.probes.forEach(p=>{heard[p]=(heard[p]||0)+1;}));
 const cover=(kind,list,label)=>{const miss=list.filter(n=>!heard[kind+':'+n]);
  ok(list.length&&!miss.length,label+': '+(list.length-miss.length)+' of '+list.length+' covered'+(miss.length?', missing '+miss.join(', '):''));
  console.log('  '+label+' '+(list.length-miss.length)+' of '+list.length);};
 ok(LAWS.length===21,'the engine names 21 Laws, names '+LAWS.length);
 cover('law',LAWS,'Laws');
 cover('axis',AXES,'emotional axes');
 cover('arch',ARCHS,'archetypes');
 cover('sin',QBANK_SIN,'the seven');
 cover('circle',NAMES.circle,'Inferno circles');
 cover('parent',QBANK_PARENT,'parent archetypes');
 cover('limiter',QBANK_LIMITER,'limiters');
 const st=QBANK_STAGE.filter(s=>!QBANK.some(q=>q.stage===s)); ok(!st.length,'every stage is asked, missing '+st.join(', '));
 const fr=QBANK_FRAME.filter(s=>!QBANK.some(q=>q.frame===s)); ok(!fr.length,'every frame is used, missing '+fr.join(', '));
 const lawQ=QBANK.filter(q=>q.probes.some(p=>/^law:/.test(p))).length;
 console.log('  '+lawQ+' of '+QBANK.length+' questions listen for a Law');
 ok(QBANK.some(q=>q.depth==='light')&&QBANK.some(q=>q.depth==='deep'),'both depths are present');
}

g('LINE · every line through srcVetLine, the one check on every Source AI line');
{
 const {srcVetLine,evLedger}=E;
 /* an ordinary turn before the question, with no feeling word, no place
    and no name in it, so nothing the line says is excused by the person
    having said it first */
 const SAID='Not much going on today. Work ran long and I got home late.';
 const ctx={text:SAID, ledger:evLedger(SAID,[],{}), kind:'talk', asked:[]};
 const held=[];
 let lines=0;
 QBANK.forEach(q=>{
  [['text',q.text],['followup',q.followup],['direct',q.direct]].forEach(([k,s])=>{
   if(!s)return; lines++;
   const r=srcVetLine(s,ctx);
   if(k==='direct'){ if(r.ok)P++; else held.push(q.id+' direct: '+s+'  ['+r.fails.map(f=>f.n+' '+f.why).join('; ')+']'); return; }
   ok(r.ok,q.id+' '+k+' is held by the line check: '+s+'  ['+r.fails.map(f=>f.n+' '+f.why).join('; ')+']');});});
 console.log('  '+lines+' lines read, '+held.length+' direct forms held');
 held.forEach(h=>console.log('  HELD  '+h));
 /* A direct form is the one asked once the person has gone there in their
    own words. A form held above only for naming the people at home must
    pass once the person has named them, so it is held for the right
    reason and not for something else in it. */
 const SAID2='My mom and dad fought a lot. My parents never said sorry and my family never talked about it.';
 const ctx2={text:SAID2, ledger:evLedger(SAID2,[],{}), kind:'talk', asked:[]};
 QBANK.forEach(q=>{if(srcVetLine(q.direct,ctx).ok)return;
  const r=srcVetLine(q.direct,ctx2);
  ok(r.ok,q.id+' direct is still held once the person has named their family: '+q.direct+'  ['+r.fails.map(f=>f.n+' '+f.why).join('; ')+']');});
}

g('NEXT · qbankNext');
{
 const first=qbankNext([],[]);
 ok(first&&first.probes.some(p=>/^law:/.test(p)),'the first pick listens for a Law, got '+(first&&first.id));
 const lite=qbankNext([],[],{light:true});
 ok(lite&&lite.depth==='light','light:true returns a light question, got '+(lite&&lite.id));
 const st=qbankNext([],[],{stage:'ancestry'});
 ok(st&&st.stage==='ancestry','stage narrows to that stage, got '+(st&&st.id));
 ok(qbankNext([first.id],[]).id!==first.id,'a question asked is not asked again');
 const r2=qbankNext([],[first.probes[0]]);
 ok(r2&&r2.probes[0]!==first.probes[0],'a row whose primary probe is read is never chosen');
 let asked=[], read=[], n=0, rep=0, prim=0;
 for(;;){const q=qbankNext(asked,read); if(!q)break; n++;
  if(asked.indexOf(q.id)>=0)rep++; if(read.indexOf(q.probes[0])>=0)prim++;
  asked.push(q.id); read.push(q.probes[0]); if(n>QBANK.length+1)break;}
 ok(n>0&&n<=QBANK.length,'a full walk ends in null, after '+n+' questions');
 ok(!rep&&!prim,'a full walk never repeats a question ('+rep+') or a read primary probe ('+prim+')');
 const before=QBANK.map(q=>q.id).join();
 qbankNext(['ch_hours'],['law:Truth'],{light:true});
 ok(QBANK.map(q=>q.id).join()===before,'qbankNext does not move the bank');
}

console.log('\n===== '+P+' passed, '+F+' failed =====');
process.exit(F?1:0);
