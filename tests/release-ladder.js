/* Release ladder gate. node tests/release-ladder.js [FILE.json ...]
   With no file it runs its own self test and prints the count, the form every other gate prints, so
   tools/floors.js can hold it (below). With files it checks each, as the narrative seat wrote it.

   22 December: this is the narrative seat's release-ladder.js, unchanged in its limits, and the gate the
   written release is held to on the server too (Reboot-OS atuned/server/src/release-ladder.js is the same
   check, held by its own test). The owner's two original releases are the reference it was built from,
   and neither is committed here, so the self test uses a made-up release in which every content word is
   an invented token: it passes, and each deliberate break of it fails by the rule it breaks. A gate that
   passes everything fails here.
   Each FILE is one written release: {title, core, belief, mechanic, distortion, map:{7 seats}, somatic,
   fetters, note, rL:[50], rR:[50], tL:[50], tR:[50]}, lines WITHOUT the stem ("that I am" / "I know that I am").
   Every limit below was set from the owner's two originals, which pass. The app's output of
   22 December fails. Pure: no network, no profile, no app code. */
'use strict';
const fs=require('fs');
const N=50,CH=['rL','rR','tL','tR'];
/* his own feeling words, by block of ten, both originals pooled; the writer may use any word in the block */
const FAMILY=[
 ['uneasy','uncomfortable','unsettled','worried','insecure','apprehensive','uncertain','doubtful','preoccupied','disturbed','disappointed','burdened','troubled','hurt','hesitant','unable','bothered','tense','wary','restless','nervous','unsure'],
 ['anxious','fearful','scared','frightened','afraid','terrified','overwhelmed','unsafe','powerless','threatened','alarmed','exposed','vulnerable','insecure'],
 ['frustrated','irritated','angry','resentful','furious','bitter','enraged','desperate','outraged','consumed','trapped','convinced','indignant','hostile'],
 ['panicked','terrified','horrified','petrified','overwhelmed','paralyzed','trapped','suffocating','helpless','defeated','desperate','devastated','powerless','imprisoned','unable','crushed','frantic'],
 ['embarrassed','humiliated','ashamed','guilty','disappointed','remorseful','sorrowful','grieving','hopeless','heartbroken','regretful','despairing','worthless','afraid']];
const LIM={maxRel:15,maxRef:18,min50:25,max50:80,openRel:7,openRef:6,near:0.6,family:8,doing:45,restate:6,phrase:4,phraseMax:2};
const words=t=>(String(t).toLowerCase().match(/[a-z'’-]+/g)||[]);
const opener=t=>words(t)[0]||'';
const jac=(a,b)=>{const A=new Set(a),B=new Set(b);let i=0;A.forEach(x=>{if(B.has(x))i++;});return i/(A.size+B.size-i);};
const STOP=new Set('a an and are as at be been but by can do for from had has have how i if in into is it its me more my myself no not of on or so than that the their them there they this to was what when which who will with without am any all every'.split(' '));
const content=t=>words(t).filter(w=>w.length>3&&!STOP.has(w));
/* a numbered line names a body place only when the story did (the owner, 22 December: "We want the user to identify
   the location first. We don't want the software to tell them."). Matched as a phrase, never a bare word, so "back to work",
   "the head of the team" and "the heart of it" pass. FELT parts are rarely anything but a place; IDIOM parts
   ("has my back", "in my hands") count only inside something or doing something a body does. */
const FELT='(?:shoulders?|chest|stomach|belly|abdomen|jaw|neck|throat|gut|spine|hips|pelvis|lungs|ribs|diaphragm|forehead|solar plexus)';
const IDIOM='(?:head|back|heart|hands?|face|arms|legs|feet|knees|eyes|skin)';
const SIDE='(?:(?:own|whole|lower|upper|left|right|tight|tense) )?';
const DOES='(?:tighten|clench|knot|ach|pound|rac|shak|trembl|sink|churn|burn|freez|lock)(?:e|es|s|ed|ing)?';
const PLACE=new RegExp('\\b(?:'+[
 'my '+SIDE+FELT,
 '(?:in|into|across|down|through|around) (?:the|a) '+SIDE+FELT,
 '(?:tight|tense|clenched|knotted|aching|heavy|hunched) '+FELT,
 '(?:in|across|through) my (?:(?:whole|lower|upper|left|right) )?(?!hands\\b|eyes\\b|face\\b)'+IDIOM+'(?! of\\b)',
 '(?:my )?(?:'+FELT+'|'+IDIOM+') (?:(?:goes|go|going|gets|get|getting|feels|feel) )?(?:tight|heavy|numb|tense)',
 '(?:my )(?:'+IDIOM+') '+DOES].join('|')+')\\b','i');
/* the places the person named themselves, the page's storyPlaces (MOB engine/data/cards.js) */
function storyPlaces(text){
 var t=String(text||'').toLowerCase().replace(/pain in the neck/g,''), found=[], out=[];
 var SIDE='(?:(?:lower|upper|left|right) )?';
 var FELT='(?:lower back|upper back|solar plexus|shoulders?|chest|stomach|belly|abdomen|jaw|neck|throat|gut|spine|hips|pelvis|lungs|ribs|diaphragm|forehead|scalp)';
 var IDIOM='(?:head|back|heart|hands|face|arms|legs|feet|knees|eyes|skin)';
 var NOT='(?! (?:of|says?|tells?|told|feeling|instinct)\\b)';
 [ '\\bmy (?:(?:own|whole|poor|tight|tense) )?('+SIDE+FELT+')\\b'+NOT,
   '\\b(?:in|into|across|down|through|around) (?:the|a) (?:(?:tight|tense) )?('+SIDE+FELT+')\\b'+NOT,
   '\\b(?:tight|tense|clenched|knotted|aching|hunched) ('+SIDE+FELT+')\\b',
   '\\b(?:in|across|through) my (?:whole )?('+SIDE+'(?!hands\\b|eyes\\b|face\\b)'+IDIOM+')\\b(?! of\\b)',
   '\\bmy ('+IDIOM+') (?:(?:is|goes|go|gets|get|feels|feel) )?(?:tight|heavy|numb|tense|hurt|ach|clench|pound|rac|shak|trembl|sink|churn|burn|freez|lock)'
 ].forEach(function(p){var re=new RegExp(p,'g'), m; while((m=re.exec(t)))found.push({at:m.index,w:m[1]});});
 found.sort(function(a,b){return a.at-b.at;});
 found.forEach(function(f){if(out.indexOf(f.w)<0)out.push(f.w);});
 return out;}

function check(d,story){
 const said=storyPlaces(story), own=said.length?new RegExp('\\b(?:'+said.join('|')+')\\b','gi'):null;
 const places=t=>PLACE.test(own?String(t).replace(own,'it'):t);
 const bad=[],no=(r,m)=>bad.push(r+': '+m);
 ['title','core','belief','mechanic','distortion','somatic','fetters','note'].forEach(k=>{if(!d[k])no('sections','no '+k);});
 if(d.mechanic&&(d.mechanic.match(/→/g)||[]).length<4)no('sections','the root mechanic is not a chain');
 ['Root','Sacral','Solar plexus','Heart','Throat','Third eye','Crown'].forEach(s=>{if(!d.map||!d.map[s])no('sections','map has no '+s);});
 CH.forEach(c=>{
  const L=d[c]||[],ref=c[0]==='t',cap=ref?LIM.maxRef:LIM.maxRel;
  if(L.length!==N)no('count',c+' has '+L.length);
  L.slice(0,N-1).forEach((t,i)=>{if(words(t).length>cap)no('length',c+' '+(i+1)+' is '+words(t).length+' words');});
  L.forEach((t,i)=>{if(/\u2014/.test(t))no('dash',c+' '+(i+1));
   for(let j=0;j<i;j++)if(jac(words(t),words(L[j]))>LIM.near){no('near',c+' '+(j+1)+' and '+(i+1)+': '+t);break;}});
  for(let b=0;b*10<L.length;b++){const n=new Set(L.slice(b*10,b*10+10).map(opener)).size;
   if(L.length>=(b+1)*10&&n<(ref?LIM.openRef:LIM.openRel))no('openers',c+' '+(b*10+1)+' to '+(b*10+10)+' has '+n);}
  /* a run of four words may be said twice in a channel and never a third time */
  const g={};L.forEach(t=>{const w=words(t),mine=new Set();for(let i=0;i+LIM.phrase<=w.length;i++)mine.add(w.slice(i,i+LIM.phrase).join(' '));mine.forEach(x=>g[x]=(g[x]||0)+1);});
  Object.keys(g).filter(x=>g[x]>LIM.phraseMax).forEach(x=>no('phrase',c+' says "'+x+'" '+g[x]+' times'));
  const last=L[N-1];
  if(last){const n=words(last).length;if(n<LIM.min50||n>LIM.max50)no('synthesis',c+' line 50 is '+n+' words');
   const lw=new Set(content(last).map(w=>w.slice(0,5))),hit=new Set();
   L.slice(0,N-1).forEach((t,i)=>{if(content(t).some(w=>lw.has(w.slice(0,5))))hit.add(Math.floor(i/10));});
   if(hit.size<3)no('synthesis',c+' line 50 gathers '+hit.size+' of the five blocks');}
 });
 CH.forEach(c=>{(d[c]||[]).forEach((t,i)=>{if(places(t))no('body',c+' '+(i+1)+' names a body place the story did not: '+t);});
  ((d.about&&d.about[c])||[]).forEach((t,i)=>{if(places(t))no('body','about '+c+' '+(i+1)+' names a body place the story did not: '+t);});});
 /* the rungs. left: each block of ten opens on its own family. right: things done, not feelings. */
 const rL=d.rL||[],rR=d.rR||[];
 FAMILY.forEach((f,b)=>{const s=rL.slice(b*10,b*10+10).filter(t=>f.indexOf(opener(t))>=0).length,m=Math.min(10,rL.slice(b*10,b*10+10).length);
  if(m&&s<LIM.family*m/10)no('rung','rL block '+(b+1)+' has '+s+' of '+m+' in its family');});
 const doing=rR.filter(t=>/^(?:[a-z]+ly )?[a-z-]+ing\b/i.test(t)||/^(?:hesitant|reluctant|uncomfortable)\b/i.test(t)).length;
 if(doing<LIM.doing)no('rung','rR has '+doing+' lines of behavior');
 /* the mirror: answer the thought, do not say the wound again */
 [['rL','tL'],['rR','tR']].forEach(p=>{const R=d[p[0]]||[],T=d[p[1]]||[];
  const n=R.filter((t,i)=>T[i]&&words(T[i]).join(' ').includes(opener(t).slice(0,5))).length;
  if(n>LIM.restate)no('mirror',p[1]+' repeats the release word on '+n+' lines');
  if(d.about){const a=d.about[p[0]]||[],b=d.about[p[1]]||[];a.forEach((x,i)=>{if(x!==b[i])no('mirror',p[1]+' '+(i+1)+' is about '+b[i]+', its release is about '+x);});}});
 return bad;}
module.exports={check,FAMILY,LIM};
/* ------------------------------------------------------------------ the self test */
let seq=0;
const C='bdfgklmnprstvz',V='aeiou';
const tok=()=>{let n=seq++,t='';for(let i=0;i<3;i++){t+=C[n%C.length]+V[Math.floor(n/C.length)%V.length];n=Math.floor(n/(C.length*V.length));}return t+'x'+(seq%7===0?'ar':'on');};
const OPEN=(ch,b,k)=>ch==='rL'?FAMILY[b][k%FAMILY[b].length]
 :ch==='rR'?['checking','hesitating','postponing','calculating','comparing','seeking','restricting','avoiding','guarding','fighting'][k]
 :['able','ready','free','willing','steady','clear','allowed','learning','choosing','calm'][k];
function made(){
 const out={};
 CH.forEach(ch=>{out[ch]=[];for(let n=0;n<49;n++){const b=Math.min(4,Math.floor(n/10)),k=n%10;
  out[ch].push(OPEN(ch,b,k)+' '+tok()+' with '+tok()+' and '+tok()+' while '+tok()+' '+tok()+' stays near');}});
 const tail=(ch,seed)=>{const w=[];[0,22,44].forEach(i=>{const m=out[ch][i].split(' ');w.push(m[1],m[3]);});
  return seed+' '+w.join(' ')+' '+Array.from({length:22},()=>tok()).join(' ');};
 out.rL.push(tail('rL','afraid'));out.rR.push(tail('rR','checking'));out.tL.push(tail('tL','able'));out.tR.push(tail('tR','choosing'));
 const about=p=>Array.from({length:50},(_,i)=>p+i);
 return Object.assign({title:'Money and the house',core:'I am afraid the house and the money will go.',narrative:'a\n\nb',belief:'I will lose what I have.',
  mechanic:'a → b → c → d → e → a',distortion:'scarcity is permanent',distinction:null,
  map:{Root:'fear of loss',Sacral:'x','Solar plexus':'x',Heart:'x',Throat:'x','Third eye':'x',Crown:'x'},somatic:'tight low belly',
  fetters:'Scarcity, Control',note:'These are symbolic and experiential maps, not medical diagnoses.',
  about:{rL:about('s'),tL:about('s'),rR:about('t'),tR:about('t')}},out);}
function selfTest(){
 let P=0,F=0;
 const ok=(c,m)=>{if(c){P++;console.log('  ok    '+m);}else{F++;console.log('  FAIL  '+m);}};
 const clone=d=>JSON.parse(JSON.stringify(d));
 const rule=(d,r)=>check(d).some(x=>x.split(':')[0]===r);
 const good=made();
 ok(check(good).length===0,'a release that climbs, never repeats and mirrors passes every check: '+JSON.stringify(check(good).slice(0,3)));
 let d=clone(good);d.rL=d.rL.slice(0,49);ok(rule(d,'count'),'forty nine lines in a channel fail by count');
 d=clone(good);d.rL[10]=d.rL[3]+' too';ok(rule(d,'near'),'a line that nearly copies another fails by near');
 d=clone(good);for(let i=0;i<10;i++)d.tL[i]=d.tL[0].replace(/\S+ \S+ with/,'x'+i+'a y'+i+'b with');ok(rule(d,'openers'),'ten lines on one first word fail by openers');
 d=clone(good);d.rL[5]=d.rL[5]+' '+Array(16).fill('word').join(' ');ok(rule(d,'length'),'a release line over fifteen words fails by length');
 d=clone(good);d.rL[49]='afraid '+tok();ok(rule(d,'synthesis'),'a short line 50 fails by synthesis');
 d=clone(good);d.rL=d.rL.slice().reverse().slice(1).concat(d.rL[49]);ok(rule(d,'rung'),'the climb run backwards fails by rung');
 d=clone(good);d.rR=d.rR.map(t=>'worried '+t.split(' ').slice(1).join(' '));ok(rule(d,'rung'),'a right channel of feelings and not behaviour fails by rung');
 d=clone(good);d.tL=d.tL.map((t,i)=>d.rL[i].split(' ')[0]+' '+t);ok(rule(d,'mirror'),'a reframe that says the wound word again fails by mirror');
 d=clone(good);d.about.tL[3]='other';ok(rule(d,'mirror'),'a reframe about another subject than its release fails by mirror');
 d=clone(good);d.rL[7]=d.rL[7]+' \u2014 more';ok(rule(d,'dash'),'an em dash fails by dash');
 d=clone(good);delete d.belief;ok(rule(d,'sections'),'a missing section fails by sections');
 d=clone(good);d.rR[2]+=' tensing in my shoulders';ok(rule(d,'body'),'a line that names a body place fails by body');
 d=clone(good);d.about.rL[2]=d.about.tL[2]='my chest';ok(rule(d,'body'),'a subject that names a body place fails by body');
 d=clone(good);d.rL[2]+=' back to work, head of it, in my hands';ok(!rule(d,'body'),'an idiom with a body word in it is not a body place');
 console.log('\n'+P+' passed, '+F+' failed');
 return F===0;}
module.exports.made=made;
if(require.main===module){
 if(process.argv.length<3)process.exit(selfTest()?0:1);
 let F=0;
 process.argv.slice(2).forEach(f=>{const b=check(JSON.parse(fs.readFileSync(f,'utf8')));const by={};b.forEach(x=>{const k=x.split(':')[0];(by[k]=by[k]||[]).push(x);});
  console.log((b.length?'FAIL ':'PASS ')+f+(b.length?' '+Object.keys(by).map(k=>k+' '+by[k].length).join(', '):''));
  Object.keys(by).forEach(k=>by[k].slice(0,+process.env.SHOW||2).forEach(x=>console.log('   '+x)));if(b.length)F++;});
 process.exit(F?1:0);}
