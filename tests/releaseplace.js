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
/* CQ names a place only after two answered questions on the thread, and only from the address reading (owner, 22 December). */
const conv='My boss shouted at me today.\nI was furious with him.\nI am still angry and I keep replaying it.';
const told=E.srcPlaceTell(conv,3,2);
/* REPLACED 24 December, owner: "without judgment". This held the line to a list of pattern names ("Pride, Arrogance
   and Competition"), which is a flaw said to the person. It is the place and the feeling now, and no address name. */
ok(!!told&&/^I think it sits in your [a-z ]+\. You are carrying [a-z ]+ there\. Does that fit\?$/.test(told.line),'after two questions it names the place and the feeling, and nothing after them: '+(told&&told.line));
const feels=Object.keys(E.CHG2FET).map(k=>E.CHG2FET[k].toLowerCase());
const flaws=told?E.NODES.map(n=>n.k.toLowerCase().replace(/\s*\([^)]*\)/g,'')).filter(k=>feels.indexOf(k)<0&&new RegExp('\\b'+k.replace(/[^a-z ]/g,'.')+'\\b').test(told.line.toLowerCase())):['no line'];
ok(flaws.length===0,'and no address name is in it: '+JSON.stringify(flaws));
ok(!E.srcPlaceTell('I am furious with my boss.',1,0),'never on the first turn');
ok(!E.srcPlaceTell(conv,3,1),'one question is not enough');
ok(!E.srcPlaceTell('I am furious.',3,2),'never from a single sentence');
ok(!E.srcPlaceTell(conv+' My jaw is tight.',3,2),'a person who named a place is not told one');
ok(!!told&&!/\b(left|right)\b/.test(told.line),'no side the reading does not have');
ok(E.srcPlaceAgreed('Yes, that fits.')&&E.srcPlaceAgreed('yeah'),'a yes agrees');
ok(!E.srcPlaceAgreed('No.')&&!E.srcPlaceAgreed('Not really')&&!E.srcPlaceAgreed('yes and no')&&!E.srcPlaceAgreed('I went home'),'anything else drops it');
ok(!!told&&parts(lines([told.w])).every(x=>x===told.w),'an agreed place is the only one the lines say');
/* CQ never recommends a doctor (owner, 22 December). */
ok(E.srcModelTake('That sounds sore. You should see a doctor.')==='That sounds sore.','a doctor recommendation is dropped');
ok(E.srcModelTake('If it gets worse, see a doctor. When did it start?')==='When did it start?','the conditional one too');
ok(E.srcModelTake('Your doctor said to rest, how did that land?')==='Your doctor said to rest, how did that land?','a mention of their own doctor stays');
console.log('\n'+P+' passed, '+F+' failed'); process.exit(F?1:0);
