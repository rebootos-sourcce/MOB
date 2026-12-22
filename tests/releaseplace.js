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
console.log('\n'+P+' passed, '+F+' failed'); process.exit(F?1:0);
