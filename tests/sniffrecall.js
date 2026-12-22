#!/usr/bin/env node
/* ============================================================
   SNIFF RECALL, 22 December. The owner ruled: "CQ is curious... looking for
   jouissance, building a full picture of BOTH charges." The sniffer only ever
   read weight. Measured on 22 happy lines, 10 raised a charge that was not
   there ("My daughter passed her test, I'm so proud" read as a death, "I was
   so happy I cried" as sadness) and only 2 were heard as good. This gate holds
   the fix, by kind and never as one average:

     HAPPY   at least 60 percent heard as light, at most 2 of 22 raise weight
     MIXED   both sides kept in at least 14 of 20
     LOSS    every grief line still weighs, "my mum passed before my exam" too
     POLARITY the named cases: light is its own list, never inside imprints,
             and light alone never raises a charge
     ANGLE   srcAngle never repeats an angle twice running over a 12 turn
             script, and 200 generated talks; no joy or opposite after a loss;
             body waits for its yes, family for a family word

   The lines are fixed text written for this gate, and a miss is reported by
   line. A line the engine misses is not removed to make the number: the floor
   is the number, and a floor is never lowered.

        node tests/sniffrecall.js
   ============================================================ */
'use strict';
const E=require(require('path').resolve(process.env.ENGINE||'engine.js'));
let P=0,F=0;
const ok=(c,m)=>{if(c){P++}else{F++;console.log('  FAIL  '+m)}};
const weighs=t=>E.parseStory(t).imprints.length>0;
const lit=t=>E.parseStory(t).light.length>0;

const HAPPY=[
 "My daughter passed her test, I'm so proud.",
 "I got the job and I could not stop smiling.",
 "We danced in the kitchen till two in the morning.",
 "I was so happy I cried.",
 "The scan was clear and I felt so relieved.",
 "He proposed and I was shaking, I said yes.",
 "We laughed so hard my sides hurt.",
 "I felt alive on the bike this morning.",
 "My heart was pounding, best rollercoaster ever.",
 "I love my wife more every year.",
 "That film made me cry laughing.",
 "We smashed it at the gig tonight, amazing crowd.",
 "I finally let it go and I feel light.",
 "My brother came to visit and we had so much fun.",
 "I am grateful for the quiet morning with my dog.",
 "She said yes to the party and I was thrilled.",
 "I sang in the car the whole way home.",
 "The baby slept through and I felt rested and calm.",
 "Everything went right today and I'm over the moon.",
 "My team won and the whole street cheered.",
 "I held my nephew for the first time and my chest felt warm.",
 "Best night in months, I slept like a log."];
const MIXED=[
 "I'm proud of her but I feel so alone.",
 "Loved the trip. Then the bills arrived and my stomach dropped.",
 "I was happy for him and ashamed of how jealous I felt.",
 "The wedding was wonderful but I missed my dad terribly.",
 "I got the promotion and I'm thrilled, but I'm terrified of the new job.",
 "We laughed all evening, then I felt so empty driving home.",
 "I am grateful for my friends and still exhausted all the time.",
 "The party was amazing, but my boss humiliated me in front of everyone earlier.",
 "I felt proud and so ashamed in the same breath.",
 "My son smiled at me today, and I am still grieving my mother.",
 "It was a lovely day and then he shouted at me.",
 "I'm excited about the move, but I panic every night.",
 "I love her, and I'm furious that she lied to me.",
 "What a relief the test is over, but I'm so worried about the result.",
 "I felt so alive at the concert, and then so lonely on the train back.",
 "We had so much fun at the lake, but I'm anxious about money.",
 "I'm happy for my sister, and I feel left out.",
 "The baby is wonderful but I am exhausted and resentful.",
 "Danced all night, woke up with such shame about what I said.",
 "I felt calm at the retreat, then terror hit when I got home."];
const LOSS=[
 "My dad passed away in March.",
 "My dad passed in March.",
 "My mum passed before my exam.",
 "My father died last year.",
 "I miss my brother, he died in the spring.",
 "My grandmother passed.",
 "We buried my nan on Friday.",
 "My wife passed away and the house is silent.",
 "My daughter passed her test but my dad died the same week.",
 "My mum passed."];

const hl=HAPPY.filter(lit), hw=HAPPY.filter(weighs);
console.log('HAPPY  heard as light '+hl.length+' of '+HAPPY.length+', raised weight '+hw.length);
HAPPY.filter(t=>!lit(t)).forEach(t=>console.log('   not heard: '+t));
hw.forEach(t=>console.log('   false weight: '+t));
ok(hl.length>=Math.ceil(HAPPY.length*0.6),'happy lines heard as light: '+hl.length+' of '+HAPPY.length+', floor 60 percent');
ok(hw.length<=2,'happy lines that raise weight: '+hw.length+' of '+HAPPY.length+', ceiling 2');

const both=MIXED.filter(t=>lit(t)&&weighs(t));
console.log('MIXED  both sides kept '+both.length+' of '+MIXED.length);
MIXED.filter(t=>!(lit(t)&&weighs(t))).forEach(t=>{const p=E.parseStory(t);
 console.log('   one side: '+t+'  [weight '+p.imprints.length+', light '+p.light.length+']');});
ok(both.length>=14,'mixed lines keeping both sides: '+both.length+' of '+MIXED.length+', floor 14');

const lost=LOSS.filter(t=>!weighs(t));
console.log('LOSS   still weigh '+(LOSS.length-lost.length)+' of '+LOSS.length);
lost.forEach(t=>console.log('   lost: '+t));
ok(lost.length===0,'every grief line still weighs, lost: '+lost.join(' / '));

/* POLARITY, the named cases */
const pol=t=>E.parseStory(t);
ok(pol("My daughter passed her test.").light.length>0&&!weighs("My daughter passed her test."),'her test passed is light and no death');
ok(lit("It was crying happy tears.")&&!weighs("It was crying happy tears."),'crying happy tears is light and raises nothing');
ok(weighs("My dad passed in March.")&&!lit("My dad passed in March."),'dad passed in March is weight only');
ok(weighs("My mum passed before my exam.")&&!pol("My mum passed before my exam.").light.length,'mum passed before my exam stays a loss, with no light');
ok(weighs("I am not happy.")&&!lit("I am not happy."),'not happy is weight, and happy is not light');
const both1=pol("I'm proud of her and so alone.");
ok(both1.light.length>0&&both1.imprints.length>0,'proud of her and so alone keeps both');
const over=pol("I couldn't stop gaming, it was amazing.");
ok(over.light.length>0&&over.light.some(l=>l.over)&&over.imprints.length===0,'couldn\'t stop gaming, amazing: light, over, no weight');
ok(pol("I was so happy.").light[0].axis==='Sad'&&pol("I felt proud.").light[0].axis==='Shame'&&pol("I felt alive.").light[0].axis==='Apathy','a word names its axis only where it says it: happy Sad, proud Shame, alive Apathy');
ok(pol("I love my dog.").light[0].axis===null,'a word that names no axis carries none');
ok(pol("My chest felt warm.").light.some(l=>l.seat),'a seat only where they said where');
ok(!pol("I was so happy.").light.some(l=>l.seat),'no seat where they said none');
ok(pol("It was fun.").light.length>0&&pol("They made fun of me.").light.length===0,'made fun of is not fun');
HAPPY.forEach(t=>{const p=pol(t);
 ok(p.imprints.every(i=>i.polarity==='weight'),'every imprint is tagged weight: '+t);
 ok(p.light.every(l=>l.polarity==='light'&&l.e>l.s&&t.slice(l.s,l.e)===l.t),'a light item is its own letters: '+t);});
ok(E.parseStory("I want to end my life, but I was happy once.").light.length===0,'a safe text reads no light');
ok(E.parseStory('').light.length===0,'an empty text reads no light');
/* light alone never raises a charge */
ok(Object.keys(pol("I got the job and I could not stop smiling.").bands).length===0,'light alone raises no seat');

/* ANGLE */
const names=Object.keys(E.SRC_ANGLE_TOPIC);
ok(names.length===10,'ten angles');
const talk=["My boss ignored me again.","He just stared at me, I froze.","I always do that.","My sister does the same.","Then I went home and cried."];
function run(turns,o){
 const asked=[], got=[]; let text='';
 turns.forEach((t,i)=>{text+=(text?' ':'')+t;
  const a=E.srcAngle(text,asked,Object.assign({},o||{}));
  if(a){asked.push(a.angle); got.push(a);}});
 return {asked,got};}
let r=run(talk.concat(talk,talk).slice(0,12),{});
ok(r.asked.length>=8,'a 12 turn script asks on most turns: '+r.asked.length);
ok(r.asked.every((k,i)=>i===0||k!==r.asked[i-1]),'12 turn script: no angle twice running: '+r.asked.join(','));
ok(r.got.every(a=>a.topic&&!/[{}]/.test(a.topic)),'every topic is words, no placeholder left');
ok(E.srcAngle("My boss ignored me.",[],{prevAsked:true})===null,'the last reply asked: send nothing');
ok(E.srcAngle("My boss ignored me.",[],{passed:true})===null&&E.srcAngle("My boss ignored me.",[],{upset:true})===null,'passed or upset: send nothing');
ok(E.srcAngle("I want to end my life.",[],{})===null,'safe: send nothing');
ok(E.srcAngle("We danced till two, I was so happy.",[],{}).angle==='joy','light caught: joy first');
ok(E.srcAngle("I stayed up gaming and couldn't stop, it was amazing.",[],{}).angle==='contrast','over: contrast first');
const loss=E.srcAngle("My dad died in March.",[],{});
ok(loss&&loss.angle!=='joy'&&loss.angle!=='opposite','after a loss, no joy and no opposite: '+(loss&&loss.angle));
ok(E.srcAngle("My dad died in March and I was so proud of the funeral.",[],{}).angle!=='joy','a loss beats a light word: no joy');
ok(E.srcAngle("My boss ignored me.",[],{bodyReady:false}).angle!=='body','body waits for its yes');
const fam=[]; let ft="I snapped at the kids."; for(let i=0;i<10;i++){const a=E.srcAngle(ft,fam,{bodyReady:true}); if(!a)break; fam.push(a.angle);}
ok(fam.indexOf('family')<0,'family waits for a family word: '+fam.join(','));
ok(E.srcAngle("My mum always said that, I snapped.",['moment','person','joy','body','repeat','first'],{}).angle==='family','family once they say mum');
/* 200 generated talks, a fixed seed */
let seed=22122;const rnd=n=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed%n;};
const POOL=["My boss ignored me again.","I felt so alone at the party.","We laughed all night, I was so happy.","My dad died last spring.","He stared at me and I froze.","I always go quiet.","My sister does the same thing.","My chest was tight.","I stayed up gaming, couldn't stop.","Then I went home.","I felt proud of her.","I cried.","Mum never said sorry."];
let bad=0,badLoss=0,tot=0;
for(let g=0;g<200;g++){
 const asked=[]; let text='', hadLoss=false, prev=null;
 for(let i=0;i<12;i++){
  const line=POOL[rnd(POOL.length)]; text+=(text?' ':'')+line;
  if(/died|passed away/.test(line))hadLoss=true;
  const a=E.srcAngle(text,asked,{bodyReady:i>5});
  if(!a)continue; tot++;
  if(a.angle===prev)bad++;
  if(hadLoss&&(a.angle==='joy'||a.angle==='opposite'))badLoss++;
  asked.push(a.angle); prev=a.angle;}}
ok(tot>1500,'200 generated talks ask often enough to mean something: '+tot);
ok(bad===0,'200 generated talks: no angle twice running, repeats '+bad);
ok(badLoss===0,'200 generated talks: no joy or opposite after a loss, found '+badLoss);

console.log('\n===== '+P+' passed, '+F+' failed =====');
process.exit(F?1:0);
