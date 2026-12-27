#!/usr/bin/env node
/* A generated line names a body place only if the person named it (owner, 22 December). */
'use strict';
const E=require('../engine.js');
let P=0,F=0; const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL '+m);}};
const PART=/\b(shoulders?|chest|stomach|belly|jaw|neck|throat|gut|spine|hips|pelvis|lungs|ribs|forehead|scalp|solar plexus|lower back|upper back|heart|skin|dermis|my (?:head|back|body|face))\b/gi;
function lines(places){const out=[];
 E.W.filter(n=>n.cf).forEach(n=>['m','f'].forEach(p=>{for(let i=0;i<50;i++){const L=E.addrLine(n,p,i,places);if(L&&L.gen)out.push(L.rel,L.tru);else if(L&&!L.split)out.push(L.rel,L.tru);}}));
 return out;}
const parts=a=>[...new Set(a.flatMap(t=>(t.match(PART)||[]).map(x=>x.toLowerCase())))];
const story='My shoulders tense up when I am around my boss. He has my back, head of the team.';
ok(JSON.stringify(E.storyPlaces(story))==='["shoulders"]','the story names shoulders only: '+E.storyPlaces(story));
ok(E.storyPlaces('I went back to work and faced the head of the team. My gut says no.').length===0,'idioms name no place');
ok(JSON.stringify(E.storyPlaces('I am furious',[{w:'chest'}]))==='["chest"]','an answer to where do you feel it counts');
const some=lines(E.storyPlaces(story)), none=lines([]);
ok(some.length>1000,'lines were built: '+some.length);
ok(JSON.stringify(parts(some))==='["shoulders"]','shoulders and no other part: '+parts(some));
ok(parts(none).length===0,'no place named, none said: '+parts(none));
/* REPLACED 24 December, owner: "Yikes, did you just judge me?" These held a line that told him the place after two
   answered questions. There is no such line now: CQ asks, and says a place only once he has. The offer to release
   that hung on it hangs on a feeling he named. */
const conv=['My boss shouted at me today.','I was furious with him.','I am still angry and I keep replaying it.','He walks past me every day.'], ALL=conv.join('\n');
const told=E.srcReleaseOffer(conv,2), V=(l,t)=>E.srcVetLine(l,{kind:'friend',text:t||ALL,last:conv[3]}).ok;
/* REPLACED 24 December, owner: "without judgment". This held the line to a list of pattern names ("Pride, Arrogance
   and Competition"), which is a flaw said to the person. It is the place and the feeling now, and no address name. */
ok(!!told&&told.line==='You said \u201cangry.\u201d Release it?','after two questions it says his word and asks: '+(told&&told.line));
const feels=Object.keys(E.CHG2FET).map(k=>E.CHG2FET[k].toLowerCase());
const flaws=told?E.NODES.map(n=>n.k.toLowerCase().replace(/\s*\([^)]*\)/g,'')).filter(k=>feels.indexOf(k)<0&&new RegExp('\\b'+k.replace(/[^a-z ]/g,'.')+'\\b').test(told.line.toLowerCase())):['no line'];
ok(flaws.length===0,'and no address name is in it: '+JSON.stringify(flaws));
ok(!E.srcPictureAgreed([{w:'me',t:'Being pulled under.'}]),'a picture nobody agreed');
ok(E.srcPictureAgreed([{w:'src',t:'The water, then the pull. Is that it, or is a thread missing?'},{w:'me',t:'Yes, that is it.'}]),'their yes to the picture');
ok(!E.srcPictureAgreed([{w:'src',t:'Is it off?'},{w:'me',t:'No, not that.'}]),'a no agrees nothing');
ok(!E.srcReleaseOffer(['I am furious with my boss.'],0),'never on the first turn');
ok(!E.srcReleaseOffer(conv,1),'one question is not enough');
ok(!E.srcReleaseOffer(['I am furious.'],2),'never from a single sentence');
ok(!V('Is it in your jaw?')&&V('Is it in your jaw?',ALL+' My jaw is tight.'),'a place he named may be said, and no other');
ok(!!told&&parts([told.line]).length===0,'the offer names no place');
ok(!V('I think it sits in your chest. Does that fit?')&&!V('That sits in your lower belly.'),'no place is told, asked or not');
ok(V('Where do you feel that?')&&V('Where does that land in your body?'),'where is still asked');
ok(!E.srcReleaseOffer(conv.concat('Yikes, did you just judge me?'),3),'and nothing is offered on a complaint');
/* CQ never recommends a doctor (owner, 22 December). */
ok(E.srcModelTake('That sounds sore. You should see a doctor.')==='That sounds sore.','a doctor recommendation is dropped');
ok(E.srcModelTake('If it gets worse, see a doctor. When did it start?')==='When did it start?','the conditional one too');
ok(E.srcModelTake('Your doctor said to rest, how did that land?')==='Your doctor said to rest, how did that land?','a mention of their own doctor stays');
console.log('\n'+P+' passed, '+F+' failed'); process.exit(F?1:0);
