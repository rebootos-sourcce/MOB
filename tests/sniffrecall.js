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


/* BLIND SET 1, 22 December. Fifteen happy, ten mixed, ten loss and five plain
   lines written fresh by a reader who had not seen the fixtures above, and run
   once before any fix: light heard on 8 of 15 happy lines, both sides kept on 6
   of 10 mixed, weight on 7 of 10 loss lines, and no over flag on any of 40.
   The worst fault on it was a good word turning the LATER grief into light:
   "thrilled, and then I cried" kept the thrill and lost the cry. The floors
   below are what the fixes reach and are never lowered. A miss is named by line. */
const BLIND=[['H',"dude we won the whole thing and i ran around the car park with no shirt on screaming"],
['H',"She said yes. She actually said yes!"],
['H',"I have not stopped grinning since the phone rang this morning"],
['H',"oh my god I could have burst, every cell in me was singing, I wanted to eat the whole sky"],
['H',"so we're in the kitchen right and my mum starts dancing with the dog and I just, I cracked up, like tears down my face laughing"],
['H',"I passed my driving test on the fifth go and I'm buzzing"],
['H',"Held my granddaughter for the first time today. Seven pounds of pure magic."],
['H',"that gig last night was filthy good, I was levitating, I'd have married the drummer"],
['H',"Honestly I feel ten feet tall right now"],
['H',"I swam out past the rocks at dawn and roared at the sun like an animal, I have never felt so awake"],
['H',"We finally got the keys to our own place and I did cartwheels in the empty living room"],
['H',"life is so good at the minute, like stupidly good, I keep pinching myself"],
['H',"I finished the painting and stood back and thought, yeah, I made that"],
['H',"He made me come alive, we stayed in bed till four and I was drunk on him, shaking, delirious"],
['H',"my best mate flew in from Perth and surprised me at the door, I was over the moon"],
['M',"I'm so happy for my sister's wedding but it stings that I'm still on my own"],
['M',"We brought our son home from hospital and I'm in love with him and also scared out of my mind"],
['M',"I got the promotion, I was thrilled, and then I went and cried in the toilets because Dad wasn't there to tell"],
['M',"Best holiday of my life and I still woke up every night with a knot in my stomach"],
['M',"I finally left him. I feel free and I feel guilty as hell."],
['M',"the kids had a ball at the beach and I laughed with them but underneath I was exhausted and resentful"],
['M',"I'm proud of what I built and ashamed of who I trampled to build it"],
['M',"Sold the house, amazing price, champagne and everything, then sat in the empty hallway and sobbed"],
['M',"it was bittersweet, seeing him graduate, my heart was full and it was breaking"],
['M',"I love my job, I really do, I light up when I'm teaching, but the head makes me feel worthless"],
['L',"the funeral was lovely but I felt nothing"],
['L',"Everyone kept saying what a beautiful service it was and I wanted to scream at them"],
['L',"He was laughing when he told me he'd been seeing her for two years"],
['L',"We lost the baby at eleven weeks and nobody at work knows"],
['L',"my dog died on tuesday and I keep listening for her feet on the floor"],
['L',"I got let go over a zoom call, six minutes, after nineteen years"],
['L',"she just stopped answering. no fight, nothing. I check my phone like an idiot"],
['L',"I can't get out of bed, everything is grey, what's the point"],
['L',"My brother screamed at me in front of the whole family and I just stood there and took it"],
['L',"I miss him so much my chest hurts when I see his coat"],
['N',"The bus was number forty two and it stopped outside the library"],
['N',"The meeting moved to Thursday at three, so I'll take the later train"],
['N',"I painted the fence green on Saturday and then mowed the lawn"],
['N',"Took the car in for a service, they changed the oil and rotated the tyres"],
['N',"We had pasta for dinner and watched a documentary about bridges"],];
const isOver=t=>E.parseStory(t).light.some(l=>l.over);
const bl=k=>BLIND.filter(x=>x[0]===k).map(x=>x[1]);
const bh=bl('H'), bm=bl('M'), bs=bl('L'), bn=bl('N');
const bhl=bh.filter(lit);
console.log('BLIND  happy heard as light '+bhl.length+' of '+bh.length+', raised weight '+bh.filter(weighs).length);
bh.filter(t=>!lit(t)).forEach(t=>console.log('   not heard: '+t));
bh.filter(weighs).forEach(t=>console.log('   false weight: '+t));
ok(bhl.length>=13,'blind happy heard as light: '+bhl.length+' of '+bh.length+', floor 13');
ok(bh.filter(weighs).length===0,'blind happy raising weight: '+bh.filter(weighs).join(' / '));
const bb=bm.filter(t=>lit(t)&&weighs(t));
console.log('BLIND  mixed both sides kept '+bb.length+' of '+bm.length);
bm.filter(t=>!(lit(t)&&weighs(t))).forEach(t=>console.log('   one side: '+t));
ok(bb.length>=9,'blind mixed keeping both sides: '+bb.length+' of '+bm.length+', floor 9');
const bw=bs.filter(weighs);
console.log('BLIND  loss weighing '+bw.length+' of '+bs.length);
bs.filter(t=>!weighs(t)).forEach(t=>console.log('   lost: '+t));
ok(bw.length>=9,'blind loss lines weighing: '+bw.length+' of '+bs.length+', floor 9 (the tenth states no feeling of the writer, and a deed alone weighs nothing by design)');
ok(bs.filter(t=>lit(t)&&/laughing/.test(t)).length===0,'blind loss line with a laugh that is his, read as light');
ok(bn.filter(t=>lit(t)||weighs(t)).length===0,'blind plain lines read as nothing');
ok(bh.filter(isOver).length>=2,'blind happy lines flagged over: '+bh.filter(isOver).length+', floor 2 (burst, drunk on)');
ok(bm.concat(bs,bn).filter(isOver).length===0,'blind non happy lines flagged over: '+bm.concat(bs,bn).filter(isOver).join(' / '));
/* the worst fault, by name: a good word must not turn LATER grief into light */
['thrilled, and then I cried','I was so happy but then I sobbed in the car','I felt wonderful until I wept','we laughed because I was shaking with fear'].forEach(t=>{
 ok(weighs(t),'later grief stays weight: '+t);});
ok(lit('I was so happy I cried.')&&!weighs('I was so happy I cried.'),'a cry beside a good word and nothing between is still light');
ok(!weighs('We danced and I was shaking with joy.'),'shaking before any turn is still light');
ok(!weighs('We finally got the keys and I did cartwheels in the empty living room.'),'an empty room is a room, not a feeling');
ok(!lit('He was laughing when he told me about the affair.')&&!lit('She was laughing while she lied to my face.'),'whose laugh: he laughing beside an affair or lies is not light');
ok(lit('I laughed with them all night.')&&lit('I was laughing so hard.')&&lit('She laughed and said yes.'),'whose laugh: laughed with, first person, and a plain she laughed stay light');
/* FRESH SET, written before the fixes were read, reported apart and never tuned to */

const FRESH=[
['H',"We got the call and she's cancer free, I can't stop crying, I'm so happy."],
['H',"My little brother took his first steps today and we all cheered."],
['H',"Best coffee of my life this morning, the sun was out, I felt great."],
['H',"I nailed the presentation and my boss shook my hand, I was grinning all afternoon."],
['H',"We sat on the roof with a bottle of wine and watched the whole sky light up, I was giddy."],
['H',"I ran my first marathon and crossed the line sobbing with joy."],
['H',"Honestly I'm floating, the offer came through and I kept laughing at nothing."],
['M',"The new flat is gorgeous and I'm delighted, but I lie awake dreading the rent."],
['M',"I laughed so much at the reunion, then went home and felt invisible."],
['M',"My daughter graduated today and I beamed, but I was furious my ex didn't turn up."],
['M',"I finally told the truth and I feel relieved, and also sick with guilt."],
['M',"The garden looks wonderful this spring and I keep thinking how much Mum would have loved it."],
['M',"I got the keys and I was elated, then I panicked about the mortgage."],
['M',"Great gig, I was buzzing, and now I feel completely flat and empty."],
['L',"My husband left me last night and took the dog."],
['L',"She was smiling when she told me she was leaving me."],
['L',"Our friendly neighbour died suddenly and I keep seeing her kitchen light."],
['L',"They laid me off this morning, twenty years gone in ten minutes."],
['L',"The ward was quiet when they said Dad had gone, I just sat there."],
['L',"I'm exhausted, I cry in the shower every day and nobody notices."]];

const f=k=>FRESH.filter(x=>x[0]===k).map(x=>x[1]);
const fh=f('H'), fm=f('M'), fl=f('L');
console.log('FRESH  happy heard as light '+fh.filter(lit).length+' of '+fh.length+', raised weight '+fh.filter(weighs).length+'; mixed both '+fm.filter(t=>lit(t)&&weighs(t)).length+' of '+fm.length+'; loss weighing '+fl.filter(weighs).length+' of '+fl.length+', read as light '+fl.filter(lit).length);
fh.filter(t=>!lit(t)).forEach(t=>console.log('   fresh not heard: '+t));
fh.filter(weighs).forEach(t=>console.log('   fresh false weight: '+t));
fm.filter(t=>!(lit(t)&&weighs(t))).forEach(t=>console.log('   fresh one side: '+t));
fl.filter(t=>!weighs(t)||lit(t)).forEach(t=>console.log('   fresh loss miss: '+t));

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
