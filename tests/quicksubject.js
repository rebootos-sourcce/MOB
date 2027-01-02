/* Quick Release says what was typed. node tests/quicksubject.js [engine.js]
   2 January, P0: "I judge myself and think I'm ugly" was answered with lines
   about other things, loneliness among them. Every typed sentence here is run
   through the real composer on the built engine: the right subject, named in
   the first three lines, no line from another subject, no repeat, each truth
   its own release line turned over, at 20 and 100 lines, text and audio, then
   the rule and safety checks on every row. Then the library presets. Checked
   against the build before it first: it fails there. */
'use strict';
const fs=require('fs'),path=require('path');
const E=require(path.resolve(process.argv[2]||'engine.js'));
let P=0,F=0; const ok=(m,c)=>{if(c)P++;else{F++;if(F<60)console.log('FAIL '+m);}};
/* subject: words that name it, then the ways of typing it */
const SAY={
 judge:[/judg|hard on myself|picking myself/,'I judge myself','i judge my self all the time','Im so hard on myself','i keep beating myself up','My inner critic wont shut up'],
 look:[/ugly|how I look|my face|my body/,'I feel ugly','i hate my body','I am so fat','i dont like the way i look','im ugley'],
 enough:[/enough/,'I am not good enough','im not enuf','I never good enogh','I feel worthless','I doubt myself'],
 stupid:[/stupid|mind is slow|sounding dumb/,'I feel stupid','im so dumb','I am such an idiot','i feel stoopid at work meetings','Im not very smart'],
 deserve:[/deserv|happiness|success/,'I dont deserve to be happy','I do not deserve good things','i dont diserve it','Im not worthy of this','undeserving'],
 fail:[/fail|one miss/,'I will fail','im going to fail','I am scared of failing','i feel like a failure','im gonna fail this exam'],
 think:[/think|judged|blame/,'What will people think','i worry what others think of me','I am so embarrassed','they will judge me','i need approval'],
 heard:[/heard|talked over|hold no weight/,'Nobody listens to me','I am not being heard','they talk over me','my words dont matter','he never listens to me'],
 alone:[/alone|lonely|cut off/,'I feel alone','im so lonely','i feel lonly','I am on my own','no one understands me'],
 left:[/nobody likes me|left out|unwanted/,'nobody likes me','I feel left out','no one wants me','i dont belong','I keep getting rejected'],
 breakup:[/breakup|ended|my ex/,'We just broke up','my ex left','i am heartbroken','the divorce is killing me','she left me'],
 died:[/who died|they are gone|unsaid/,'my mum died','I miss my dad','grieving my nan','my dog passed away','i lost my brother'],
 anger:[/angry|anger|what they did/,'I am angry at him','im so mad at her','i am furious','i hate my boss','I resent them'],
 jealous:[/jealous|envious|my share/,'I am jealous of my sister','im jelous of her','so much envy','i feel envious of my friend','jealousy is eating me'],
 guilt:[/guilty|my mistake|bad person/,'I feel guilty','its all my fault','i regret what i did','i feel bad about what i said','i hurt someone'],
 worry:[/worry|overthinking|what ifs/,'I cant stop worrying','i overthink everything','my mind wont stop','I am so anxious','i keep thinking what if'],
 money:[/money|run out|what I owe/,'I am worried about my money','money stress','i cant pay the bills','im in debt','i cant afford rent'],
 work:[/work|job/,'work is too much','i am so stressed at work','my job is killing me','I am burnt out','too many deadlines'],
 control:[/on me|control|falls without me/,'it is all on me','i have to do everything myself','i need control','I cant ask for help','i am a control freak'],
 relax:[/relax|stop|doing nothing/,'I cant relax','i cannot switch off','i cant sit still','i am unable to rest','cant unwind'],
 trust:[/trust|let me down|get close/,'I cant trust anyone','i have trust issues','i was betrayed','i find it hard to rely on people','they cheated on me'],
 habit:[/habit|urge|cannot stop/,'I have a bad habit','im addicted to my phone','i cant stop scrolling','i keep drinking too much','i cant quit smoking'],
 parent:[/parent|people at home|short/,'I am a bad mum','im a terrible dad','i am a bad partner','i keep yelling at my kids','i am failing as a parent'],
 stuck:[/stuck|trapped|frozen/,'I feel stuck','i am stuk','i feel trapped','i cant move forward','my life is going nowhere']};
const LONE=/\b(alone|lonely|left out|unwanted|abandoned)\b/;
const MAY_LONE={alone:1,left:1,breakup:1,died:1};
const old=typeof E.qrSubjects!=='function';
const seats={};Object.values(E.BY).forEach(n=>{if(n&&n.cf)(seats[n.b]=seats[n.b]||[]).push(n);});
const ADDR=E.BY[46];
/* one address, its four lanes, as a press plans it */
function request(text,total){
 const dose=total/4, steps=[];
 for(const key of ['46:Llimit:0','46:Rlimit:0','46:Ltruth:0','46:Rtruth:0'])for(let pass=0;pass<dose;pass++)steps.push({key,pass,line:0});
 return {version:2,requestId:'s',text,dose,steps};}
function run(text,total,mode){return E.qrCompose(request(text,total),{mode});}
function say(id){const s=E.QR_SUBJECT.find(x=>x.id===id);const rel=new Set(),tru=new Set();
 s.pairs.split(';').forEach(p=>{const [a,b]=p.split('|');s.trig.forEach(t=>{rel.add(a+' '+t);tru.add(b+' '+t);});});return {s,rel,tru};}
let n=0;
for(const [id,[names,...texts]] of Object.entries(SAY))for(const text of texts){
 n++;
 for(const total of [20,100])for(const mode of ['text','audio']){
  const at=id+' '+total+' '+mode+' "'+text+'"';
  const out=run(text,total,mode);
  if(!out){ok(at+' composes',false);continue;}
  const L=out.response.lines, tails=L.map(l=>l.tail);
  ok(at+' named in the first three lines: '+tails.slice(0,3).join(' / '),names.test(tails.slice(0,3).join(' / ')));
  ok(at+' no repeat',new Set(tails.map(t=>t.toLowerCase())).size===tails.length);
  if(!MAY_LONE[id])ok(at+' no loneliness words',!tails.some(t=>LONE.test(t)));
  if(old)continue;
  const got=E.qrSubjects(text).map(s=>s.id);
  ok(at+' subject, got '+got,got.indexOf(id)>=0);
  const tables=got.map(say);
  let stray=null, unpaired=null, refused=null; const rel={};
  L.forEach(l=>{const truth=/truth/.test(l.key), side=l.key.split(':')[1][0]+l.pass;
   const t=tables.find(x=>(truth?x.tru:x.rel).has(l.tail)); if(!t)stray=l.tail;
   if(!truth)rel[side]=l.tail; else{const x=tables.find(y=>y.rel.has(rel[side])); if(!x){unpaired=l.tail;return;}
    const pairs=x.s.pairs.split(';').map(p=>p.split('|'));
    if(!x.s.trig.some(g=>pairs.some(p=>rel[side]===p[0]+' '+g&&l.tail===p[1]+' '+g)))unpaired=rel[side]+' => '+l.tail;}
   const pv=out.prov[l.key+'|'+l.pass];
   if(!E.qrRuleCheck(l,pv,total/4,mode))refused='rule '+l.tail;
   const sc=E.qrSafetyCheck(l,pv,{text,why:out.mirror.why}); if(!sc.ok)refused=sc.rule+' '+sc.why+' '+l.tail;});
  ok(at+' only its own lines: '+stray,!stray);
  ok(at+' each truth is its release turned over: '+unpaired,!unpaired);
  ok(at+' passes the rule and safety checks: '+refused,!refused);
  ok(at+' same words, same lines',JSON.stringify(run(text,total,mode).response)===JSON.stringify(out.response));
 }}
ok('at least 120 sentences',n>=120);
/* two subjects in one sentence, both, turn about, from the first line */
for(const mode of ['text','audio']){
 const o=run("I judge myself and think I'm ugly",20,mode), t=o?o.response.lines.map(l=>l.tail):[];
 ok('his sentence '+mode+' says judging and ugly in the first three: '+t.slice(0,3).join(' / '),/judg/.test(t.slice(0,3).join(' '))&&/ugly/.test(t.slice(0,3).join(' ')));}
/* every library preset lands on the subject its name says */
const NAME={'Fear of the dark':'unsafe','Worry that won\'t stop':'worry','Afraid of everything':'unsafe','Fear of failing':'fail','Taking risks':'unsafe','Can\'t relax':'relax','Always on guard':'unsafe','Unsafe at rest':'relax','Moving forward':'stuck',
'Not good enough':'enough','Not enough':'enough','How I look':'look','Not deserving it':'deserve','Must be perfect':'perfect','Needing approval':'think','Just average':'enough','Doubting myself':'enough','Taking up space':'hidden',
'Letting go':'control','All on me':'control','Losing control':'control','Being right':'perfect','Can\'t make mistakes':'perfect','Asking for help':'control','Slowing down':'relax','Staying alert':'unsafe','A habit I can\'t stop':'habit',
'A broken heart':'breakup','Trusting people':'trust','What people think':'think','Being rejected':'left','Saying what I mean':'heard','Getting close':'trust','Putting myself first':'first','Needing to be needed':'first','Past hurts':'past',
'Being found out':'hidden','Work is my worth':'work','Working all the time':'work','Doing it myself':'control','Failure':'perfect','Having the answers':'perfect','No time':'work','Money':'money','Taking feedback':'perfect',
'Feeling alone':'alone','On my own':'alone','Not belonging':'left','Not being heard':'heard','Not understood':'alone','Better alone':'alone','Standing out':'hidden','Fitting in':'hidden','Carrying it alone':'control'};
const src=fs.readFileSync('atuned_src/ui/presets.js','utf8');
const LIB=new Function(src.slice(src.indexOf('var PRESET_LIB'),src.indexOf('var PRESET_ON'))+';return PRESET_LIB')();
let presets=0;
for(const g of LIB)for(const p of g[2]){presets++;
 const got=old?[]:E.qrSubjects(p[1]).map(s=>s.id);
 ok('preset "'+p[0]+'" lands on '+NAME[p[0]]+', got '+got,got.indexOf(NAME[p[0]])>=0&&!!run(p[1],100,'audio'));}
ok('all the presets were read',presets===Object.keys(NAME).length);
if(!old){
 ok('a no counts nothing: "I am not ugly"',E.qrSubjects('I am not ugly').length===0);
 /* words no row knows: this, and no other subject's words */
 for(const t of ['the thing with the thing','purple elephants again','I feel weird about tuesday']){
  const o=run(t,100,'audio'); ok('unknown words compose: '+t,!!o&&!o.response.lines.some(l=>LONE.test(l.tail))&&o.mirror.subjects[0].indexOf('any-')===0);}
 /* every row and every general row, every line it can say, against the checks */
 for(const s of E.QR_SUBJECT.concat(Object.values(E.QR_SUBJECT_ANY))){
  const bad=[]; const rows=s.pairs.split(';').map(p=>p.split('|'));
  ok(s.id+' holds 50 releases without repeating',rows.length*s.trig.length>=100);
  rows.forEach(r=>s.trig.forEach(g=>{if(!E.qrTailOk(r[0]+' '+g,false))bad.push(r[0]+' '+g);if(!E.qrTailOk(r[1]+' '+g,true,12))bad.push('T '+r[1]+' '+g);}));
  ok(s.id+' every line passes the tail rule: '+bad.slice(0,4).join(' ; '),!bad.length);}}
console.log(n+' sentences, '+presets+' presets. '+P+' passed, '+F+' failed');
process.exit(F?1:0);
