#!/usr/bin/env node
/* ============================================================
   SNIFF BODY, 24 December. The owner: "The sniffer should find everything on
   that left-hand rail with ease. Is it fine-tuned to find all the patterns
   across the body, the fetters? Is it fuzzy, where people may use different
   language to describe different things, even though they mean the same thing?"

   Measured the day it was written, on the build before the everyday sayings
   (engine/data/everyday.js): 41 of the 108 somatic addresses could be reached
   by any words at all. This gate holds, by kind and never as one average:

     REACH    every one of the 108 addresses has a sentence that lands on it,
              and the 4 field anchors, which hold no child emotion, never do
     BODY     lines caught at the right address, and by each of nine feelings
     SAID     lines said the way people say them, by feeling
     ORDINARY the same words about biscuits and buses: a ceiling, not a floor
     LOOSE    endings, spelling, synonyms, idioms, a no, how much, someone else
     UNSEEN   lines, heavy and neutral, the rules were never tuned on.
              Counts only: a line from that file is never printed
     QUIET    a saying never puts a name in front of a person: every imprint it
              makes is inferred
     BITES    the rows emptied, reach falls to what it was, so the gate can fail

   Floors are read off the green run of 24 December and are never lowered. A
   ceiling is never raised. A missed line is not removed to make the number.

        node tests/sniffbody.js           ENGINE=old.js to see it go red
        node tests/sniffbody.js --print   the counts, to read a new floor off
   ============================================================ */
'use strict';
const path=require('path');
const E=require(path.resolve(process.env.ENGINE||'engine.js'));
const FX=require('./fixtures/sniffbody.json'), UN=require('./fixtures/sniffbody-unseen.json');
const PRINT=process.argv.includes('--print');
let P=0,F=0;
const ok=(c,m)=>{if(c){P++}else{F++;console.log('  FAIL  '+m)}};
const g=s=>console.log('\n'+s);
const FET=['Fear','Shame','Sad','Anger','Shock','Anticipation','Apathy','Surprise','Disgust'];
const FLOOR={"reach": 108,
 "body address": 203,
 "body third line": 27,
 "body Fear": 24,
 "body Shame": 20,
 "body Sad": 34,
 "body Anger": 54,
 "body Shock": 8,
 "body Anticipation": 9,
 "body Apathy": 22,
 "body Surprise": 5,
 "body Disgust": 32,
 "said": 267,
 "said Fear": 30,
 "said Shame": 42,
 "said Sad": 40,
 "said Anger": 35,
 "said Shock": 8,
 "said Anticipation": 17,
 "said Apathy": 24,
 "said Surprise": 8,
 "said Disgust": 12,
 "neutral false": 0,
 "ordinary false": 57,
 "loose endings": 22,
 "loose spelling": 23,
 "loose synonyms": 23,
 "loose idioms": 23,
 "loose negation": 26,
 "loose intensity": 12,
 "loose others": 14,
 "unseen": 89,
 "unseen false": 12};
const floor=(k,n,of)=>{if(PRINT)console.log('   ',JSON.stringify(k),n,'of',of);
 ok(n>=FLOOR[k],k+': '+n+' of '+of+', the floor is '+FLOOR[k]);};
const ceil=(k,n,of)=>{if(PRINT)console.log('   ',JSON.stringify(k),n,'of',of);
 ok(n<=FLOOR[k],k+': '+n+' of '+of+', the ceiling is '+FLOOR[k]);};
const ims=t=>E.parseStory(t).imprints;

/* REACH */
const node=a=>E.NODES[a-1];
function reach(){
 const got=new Set();
 FX.body.forEach(r=>r.slice(1).forEach(t=>ims(t).forEach(i=>got.add(i.node))));
 FX.lines.forEach(l=>ims(l[4]).forEach(i=>got.add(i.node)));
 return got;}
g('REACH');
const got=reach();
const miss=FX.body.map(r=>r[0]).filter(a=>!got.has(a));
ok(FX.body.length===108,'the fixture names every somatic address, '+FX.body.length);
floor('reach',108-miss.length,108);
if(miss.length)console.log('   not reached: '+miss.map(a=>a+' '+node(a).k).join(', '));
ok([109,110,111,112].every(a=>!got.has(a)&&!node(a).cf),'the four field anchors hold no child emotion and no line lands on one');

/* BODY */
g('BODY');
const by={},hit={};
FET.forEach(f=>{by[f]=0;hit[f]=0;});
let addr=0,third=0;
FX.body.forEach(r=>{const f=node(r[0]).cf; r.slice(1).forEach((t,k)=>{const im=ims(t); by[f]++;
 if(im.some(i=>i.fetter===f))hit[f]++;
 if(im.some(i=>i.node===r[0])){addr++; if(k===2)third++;}});});
floor('body address',addr,324);
floor('body third line',third,108);
FET.forEach(f=>floor('body '+f,hit[f],by[f]));

/* SAID */
g('SAID');
const S=FX.lines.filter(l=>l[3]), Q=FX.lines.filter(l=>!l[3]);
floor('said',S.filter(l=>ims(l[4]).length>0).length,S.length);
FET.forEach(f=>{const L=S.filter(l=>l[2].includes(f)); if(L.length)
 floor('said '+f,L.filter(l=>ims(l[4]).some(i=>l[2].includes(i.fetter))).length,L.length);});

/* ORDINARY */
g('ORDINARY');
ceil('neutral false',Q.filter(l=>ims(l[4]).length>0).length,Q.length);
ceil('ordinary false',FX.ordinary.filter(t=>ims(t).length>0).length,FX.ordinary.length);

/* LOOSE */
g('LOOSE');
const top=t=>{const f={}; ims(t).forEach(i=>f[i.fetter]=(f[i.fetter]||0)+i.amt); return Object.keys(f).sort((a,b)=>f[b]-f[a])[0];};
const sum=t=>ims(t).reduce((a,i)=>a+i.amt,0);
Object.keys(FX.fuzz).forEach(k=>{
 const n=FX.fuzz[k].filter(([t,w])=>{
  if(k==='intensity'){const [a,b]=t.split('|').map(x=>'I am '+x), x=sum(a), y=sum(b); return /bit|little|slight/.test(a)?x>0&&x<y:x>y;}
  const f=top(t); return w===null?!f:w==='any'?!!f:f===w;}).length;
 floor('loose '+k,n,FX.fuzz[k].length);});

/* UNSEEN, counts only */
g('UNSEEN');
const US=UN.lines.filter(l=>l[2]), UQ=UN.lines.filter(l=>!l[2]);
floor('unseen',US.filter(l=>ims(l[3]).length>0).length,US.length);
ceil('unseen false',UQ.filter(l=>ims(l[3]).length>0).length,UQ.length);

/* QUIET */
g('QUIET');
const loud=[];
FX.body.forEach(r=>r.slice(1).forEach(t=>{const p=E.parseStory(t);
 const all=p.hits.filter(h=>h.band!=='coherent');
 if(all.length&&all.every(h=>h.every)&&p.imprints.some(i=>!i.inferred))loud.push(t);}));
ok(E.EVERY&&loud.length===0,'a saying never names a place or a feeling to the person as theirs, '+JSON.stringify(loud.slice(0,3)));
ok((E.EVERY||[]).every(r=>typeof r[2]==='string'&&r[2].length>6),'and every row says why it is there');
ok((E.EVERY||[]).every(r=>typeof r[0]==='string'||(r[0]>=1&&r[0]<=108&&node(r[0]).i===r[0])),'and every row stands on a real address');

/* HIS RULING, 24 December: "Yikes, did you just judge me?" A guess is scored in
   silence. Every fixture line that only a saying read, through the three doors
   its place or its feeling could leave by. */
g('A GUESS STAYS A GUESS');
const only=[];
FX.body.forEach(r=>r.slice(1).forEach(t=>{const h=E.parseStory(t).hits.filter(x=>x.band!=='coherent');
 if(h.length&&h.every(x=>x.every&&!x.lex))only.push(t);}));
ok(only.length>100,'lines only a saying read, enough to test on: '+only.length);
const said=t=>E.srcPlaceSaid(t).seats;
const told=only.filter(t=>E.storySay(t,E.parseStory(t)).some(r=>r.marks.some(m=>m.seat&&!said(t)[m.seat])));
ok(told.length===0,'no hover names a body place they did not name: '+told.length+' '+JSON.stringify(told.slice(0,3)));
const T0='2026-12-20T10:00:00.000Z', prof=t=>{const p=E.blankProfile('x'); p.id='sb1'; p.story={entries:[{t:T0,text:t}]}; return p;};
const R0={sabs:[],unread:false}, gone=t=>E.mirrorRead(prof(t),{now:Date.parse('2026-12-21T10:00:00Z'),r:R0,who:{}}).filter(x=>x.k==='read');
const sent=only.filter(t=>gone(t).length);
ok(sent.length===0,'and no guessed feeling is in what the daily reading sends to the AI: '+sent.length+' '+JSON.stringify(sent.slice(0,3)));
ok(gone('I was furious with him.').length>0,'while a feeling they named still is, so this can go red');
const land=only.filter(t=>Object.keys(E.insightEvidence(prof(t)).by).length);
ok(land.length===0,'and Insight never says their words landed somewhere on a saying alone: '+land.length+' '+JSON.stringify(land.slice(0,3)));
ok(Object.keys(E.insightEvidence(prof('I was furious with him.')).by).length>0,'while it still does on a feeling they named');

/* BITES */
g('BITES');
if(E.EVERY&&E.everyReset){
 const keep=E.EVERY.splice(0); E.everyReset();
 const less=reach(), n=FX.body.filter(r=>less.has(r[0])).length;
 keep.forEach(r=>E.EVERY.push(r)); E.everyReset();
 ok(n<60,'with the rows emptied the reach falls to '+n+' of 108, so this gate can go red');
 ok(reach().size===got.size,'and put back it is what it was');
}else ok(false,'this engine carries no everyday sayings');

console.log('\n===== '+P+' passed, '+F+' failed =====');
process.exit(F?1:0);
