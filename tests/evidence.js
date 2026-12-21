/* The evidence ledger and the question check, P0 of the Journal Mode
   blueprint (atuned_source_ai_journal_mode_TDDB.md, 4 October). Round SK,
   30 October. Headless, against the built engine.js, run from the repo root.

   It holds the invariants the document's section 53 names, on real text:
   the person's own story bank lines (sim/stories.js), never sentences built
   from the lexicon. Every count printed is read off this run. */
const path=require('path');
const E=require(path.resolve(process.env.ENGINE||'engine.js'));
const {STORYBANK}=require(path.resolve('sim/stories.js'));
let P=0,F=0;
const g=n=>console.log('\n'+n);
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL  '+m);}};
const {evLedger,evVerdict,evVerdictOk,evTraceSrc,evCan,srcVet,srcVetSay,srcChoose,srcFamilyCands,srcIntent,
 EV_STATES,EV_PERSON,EV_ENGINE,EV_NAMEABLE,EV_MOVES,SRC_FAMILY,parseStory,marksOf,srcHear,srcPrior,
 srcOutputV1Candidate,EV_PLACEABLE}=E;
const LINES=[].concat(...Object.keys(STORYBANK).map(k=>STORYBANK[k].map(x=>x[1])));
const PAIRS=[];
Object.keys(STORYBANK).forEach(k=>{const l=STORYBANK[k].map(x=>x[1]);
 for(let i=0;i<l.length;i++)for(let j=0;j<l.length;j++)if(i!==j)PAIRS.push(l[i]+'\n'+l[j]);});
const CORPUS=LINES.concat(PAIRS);
const vet=(q,text,o)=>{o=o||{};const L=o.ledger||evLedger(text,o.entries||[],{verdicts:o.verdicts});
 return srcVet(Object.assign({q:q,family:'test'},o.cand||{}),{text:text,ledger:L,asked:o.asked,passed:o.passed});};
const fails=r=>r.fails.map(f=>f.n);

g('EV1 · the eight states are the document\'s, in its order, and who may set each is data');
ok(JSON.stringify(EV_STATES)===JSON.stringify(['observed','inferred','candidate','supported','confirmed','rejected','corrected','unknown']),
 'section 15\'s eight, got '+EV_STATES.join());
ok(EV_PERSON.concat(EV_ENGINE,['observed']).sort().join()===EV_STATES.slice().sort().join(),'every state is the engine\'s, the person\'s, or evidence only');
ok(EV_PERSON.every(s=>EV_ENGINE.indexOf(s)<0),'no state is both');
ok(Object.keys(EV_MOVES).every(f=>EV_MOVES[f].every(t=>EV_STATES.indexOf(t)>=0)),'every arrow lands on a state');
ok(EV_STATES.filter(s=>s!=='observed').every(s=>s==='inferred'||EV_MOVES[s].indexOf('rejected')>=0||s==='rejected'),
 'a no is honoured from every claim state, section 52 test 2');
ok(!evCan('supported','candidate')&&evCan('candidate','supported')&&evCan('confirmed','rejected'),'the arrows read as drawn');
ok(evTraceSrc('candidate')==='inferred'&&evTraceSrc('confirmed')==='user_confirmed'&&evTraceSrc('corrected')==='user_confirmed'
 &&evTraceSrc('rejected')===null&&E.TRACE_SRC.indexOf(evTraceSrc('supported'))>=0,'each state maps onto trace.js\'s own words, or to none');

g('EV2 · no silent promotion: with no verdict, nothing on the whole story bank reaches a person state');
{let claims=0, person=[];
 CORPUS.forEach(t=>{const L=evLedger(t,[],{});Object.values(L.claims).forEach(c=>{claims++;if(EV_PERSON.indexOf(c.state)>=0)person.push(c.seat+' '+c.state);});});
 ok(claims>0,'the bank is read at all, '+claims+' claims over '+CORPUS.length+' texts');
 ok(person.length===0,'and none of them is confirmed, rejected, corrected or unknown, got '+JSON.stringify(person.slice(0,5)));
 console.log('  read  '+claims+' claims over '+CORPUS.length+' texts');}

g('EV3 · one reader: a claim\'s count is srcHear\'s, and its spans are the marks at that seat');
{const off=[];
 CORPUS.forEach(t=>{const L=evLedger(t,[],{}), h=srcHear(t,null);
  h.seats.forEach(s=>{const c=L.claims[s.seat];
   if(!c||c.mentions!==s.mentions||c.rung!==s.rung)off.push(s.seat+' in '+JSON.stringify(t.slice(0,40)));});
  Object.values(L.claims).forEach(c=>{const spans=c.ev.map(id=>L.ev.find(x=>x.id===id)).filter(x=>x&&x.src==='mark');
   if(c.mentions>0&&spans.length<1)off.push(c.seat+' has no span in '+JSON.stringify(t.slice(0,40)));});});
 ok(off.length===0,'the ledger and srcHear agree on every seat of the bank, off: '+JSON.stringify(off.slice(0,4)));
 /* the measurement, printed and not asserted: marks and srcHear count by
    two paths, and where they differ the ledger keeps srcHear's count */
 let same=0, diff=0, elsewhere=[];
 CORPUS.forEach(t=>{const L=evLedger(t,[],{});Object.values(L.claims).forEach(c=>{if(!c.mentions)return;
  const n=c.ev.filter(id=>id[0]==='w').length; if(n===c.mentions)same++; else diff++;});
  L.ev.forEach(x=>{const w=x.text+' (mark '+x.seat+', counted '+x.seatSaid+')'; if(x.seatSaid&&elsewhere.indexOf(w)<0)elsewhere.push(w);});});
 /* printed, not asserted: a count of distinct words is not a floor, and the
    disagreement is the sniffer's to settle */
 console.log('  cited spans equal srcHear\'s mentions on '+same+' claims, differ on '+diff);
 console.log('  words the bubble and srcHear read at different seats: '+JSON.stringify(elsewhere));}

g('EV4 · evidence traceability and language fidelity: every span is the person\'s own letters');
{const bad=[];
 CORPUS.forEach(t=>{const L=evLedger(t,[],{});
  L.ev.forEach(x=>{if(x.s==null)return; if(t.slice(x.s,x.e)!==x.text||!x.text.trim())bad.push(JSON.stringify(x));});
  Object.values(L.claims).forEach(c=>{if(c.state!=='inferred'&&!c.ev.length)bad.push(c.seat+' cites nothing');
   if(!c.why)bad.push(c.seat+' says no why');});});
 ok(bad.length===0,'every evidence row slices back to the text and every claim cites evidence, off: '+bad.slice(0,3).join(' | '));
 const t='I keep avoiding things lately.', L=evLedger(t,[],{});
 const cue=L.ev.find(x=>x.src==='cue'&&x.kind==='behaviour');
 ok(cue&&cue.text==='I keep','a behaviour the sniffer has no seat for is still evidence, in the letters typed, got '+JSON.stringify(cue));
 ok(Object.keys(L.claims).length===0,'and a cue is never a claim about where anything lands');}

g('EV5 · privacy: an earlier entry gives its stored seat keys and never its text');
{const ents=[{t:'2026-10-01',text:'zebrafish quartermaster afraid',bands:{root:4}}];
 const L=evLedger('I felt afraid.',ents,{}), j=JSON.stringify(L);
 ok(j.indexOf('zebrafish')<0&&j.indexOf('quartermaster')<0,'nothing of the earlier text is in the ledger');
 ok(L.claims.root&&L.claims.root.earlier===1&&L.claims.root.state==='supported','the stored key still counts as evidence: once here and once before is supported');
 const only=evLedger('',ents,{});
 ok(only.claims.root&&only.claims.root.state==='inferred'&&only.thread===null,'an earlier seat with nothing said here is inferred, held, and is no thread');}

g('EV6 · the engine\'s three states, off srcHear\'s counts');
{const one=evLedger('I was furious at him.',[],{}).claims.solar;
 ok(one&&one.state==='candidate'&&!EV_NAMEABLE.includes(one.state),'heard once is a candidate, and not nameable, got '+(one&&one.state));
 const two=evLedger('I was furious at him. Still furious tonight.',[],{}).claims.solar;
 ok(two&&two.state==='supported'&&/2 times/.test(two.why),'heard twice is supported, and says so, '+(two&&two.why));
 const st=evLedger('I felt afraid',[],{active:{root:true}}).claims.root;
 ok(st&&st.state==='supported','one mention at a seat the field\'s driven pattern sits on is supported, his 27 October ruling kept');
 const neg=evLedger('I was not angry.',[],{});
 ok(!neg.claims.solar&&neg.ev.some(x=>x.said==='denied'),'a word said with a no is evidence of the no, and makes no claim');
 const oth=evLedger('My mother was furious.',[],{});
 ok(Object.keys(oth.claims).length===0&&oth.ev.some(x=>x.said==='other'),'a word about someone else is kept as that, and makes no claim');}

g('EV7 · the person\'s verdict is the only door, and it outranks new evidence');
{const t='I was furious at him. Still furious tonight.';
 let v=evVerdict([], 'solar','no');
 ok(v.ok&&v.verdicts.length===1,'a no is taken');
 const L=evLedger(t,[],{verdicts:v.verdicts});
 ok(L.claims.solar.state==='rejected'&&L.claims.solar.trace===null,'and the claim is rejected, with no trace provenance');
 const more=evLedger(t+' Furious again. So furious.',[],{verdicts:v.verdicts});
 ok(more.claims.solar.mentions>=4&&more.claims.solar.state==='rejected','four mentions later it is still rejected: correction dominance');
 ok(more.thread!=='solar','and it is no longer the thread');
 const r=srcVet({q:'You wrote “furious” twice. What did you do?',family:'behaviour',dim:'behaviour',target:'solar'},{text:t,ledger:L});
 ok(!r.ok&&fails(r).indexOf(10)>=0,'and a question about it is refused as already answered, point 10, got '+fails(r));
 v=evVerdict(v.verdicts,'solar','fix','it is tiredness, not anger');
 const fx=evLedger(t,[],{verdicts:v.verdicts}).claims.solar;
 ok(fx.state==='corrected'&&fx.verdict.fix==='it is tiredness, not anger'&&fx.trace==='user_confirmed','a correction is kept in the person\'s words, as their own claim');
 ok(!evVerdict([],'solar','fix','  ').ok&&/own words/.test(evVerdictOk({seat:'solar',v:'fix'}).why),'a correction with no words is refused by name');
 ok(!evVerdict([],'liver','yes').ok&&!evVerdict([],'solar','maybe').ok,'an unknown seat or answer is refused by name');
 const y=evLedger('I was furious at him.',[],{verdicts:evVerdict([],'solar','yes').verdicts}).claims.solar;
 ok(y.state==='confirmed'&&y.trace==='user_confirmed','a yes confirms even a candidate: the person is the authority');
 const u=evLedger(t,[],{verdicts:evVerdict([],'solar','unsure').verdicts}).claims.solar;
 ok(u.state==='unknown','not sure is unknown, and stays a valid result');
 const before=JSON.stringify(v.verdicts); evVerdict(v.verdicts,'solar','yes');
 ok(JSON.stringify(v.verdicts)===before,'evVerdict never touches the list it is handed');
 const bad=evLedger(t,[],{verdicts:[{seat:'solar',v:'maybe'}]});
 ok(bad.claims.solar.state==='supported'&&bad.verdicts[0].refused,'a bad verdict inside the ledger is refused by name and changes nothing');}

g('EV8 · the root stays unknown: repetition opens history, it does not close a root');
{const L=evLedger('I was furious at him. Still furious tonight.',[{bands:{solar:3}}],{});
 ok(srcHear('I was furious at him. Still furious tonight.',{solar:1}).top.rung===10,'srcHear calls this rung ten');
 ok(L.root.state==='unknown'&&L.root.history.indexOf('solar')>=0,'and the ledger holds the root unknown, with solar open to history, '+JSON.stringify(L.root));
 let any=false; CORPUS.forEach(t=>{if(evLedger(t,[],{}).root.state!=='unknown')any=true;});
 ok(!any,'and nowhere on the bank does a root become anything else');}

g('EV9 · the thread follows what the person is writing now');
{const turns=["I keep avoiding things lately.","Usually when I'm already tired.","Nothing. I just want to disappear into my man cave.","I put things off, then I feel guilty.","That I'm lazy."];
 let t='', seen=[];
 turns.forEach(v=>{t=t.replace(/\s+$/,'')+(t?'\n':'')+v; seen.push(evLedger(t,[],{}).thread);});
 ok(srcHear(t,null).top.seat==='heart','srcHear\'s top is still the heart at the end of section 40, which is the measured defect');
 ok(seen[3]==='solar'&&seen[4]==='solar','and the thread moved to the solar plexus when "guilty" arrived, got '+JSON.stringify(seen));
 const L=evLedger('I was furious at him. Still furious tonight. My chest felt tight.',[],{});
 ok(L.thread==='solar','a nameable claim holds the thread over a newer candidate, so the ask and the thread are one seat, got '+L.thread);}

g('EV10 · reading is pure');
{const before=JSON.stringify(E.S.charge), t=PAIRS[3], a=JSON.stringify(evLedger(t,[],{}));
 ok(JSON.stringify(evLedger(t,[],{}))===a&&JSON.stringify(E.S.charge)===before,'same text, same ledger, and the field untouched');}

g('QC1 · the ten checks, in the document\'s order, every time');
{const r=vet('What happened?','x');
 ok(r.checks.map(c=>c.n).join()==='1,2,3,4,5,6,7,8,9,10','ten checks numbered as section 35, got '+r.checks.map(c=>c.n));}

g('QC2 · section 8\'s leading questions are refused, and its better ones pass');
{const pairs=[
  ['Are you feeling shame?','My boss yelled at me.',[6]],
  /* 21 December: "my boss yelled at me" is read as the writer's charge now (sniff.js, sniffReceivedPromote), so a bare "What do you feel?" over it rightly fails point 9. The pass case needs a text the sniffer reads nothing in. */
  ['What do you feel?','My boss called a meeting at nine.',[]],
  ['Is your need for control coming from fear?','I hate when plans change.',[6]],
  ['What happens when you don\'t have control?','I have no control of my day.',[]],
  ['Did your parents teach you that?','I always say yes.',[6]],
  ['Where do you remember learning that?','I always say yes.',[]]];
 pairs.forEach(([q,t,want])=>{const r=vet(q,t), got=fails(r);
  ok(want.length?want.every(n=>got.indexOf(n)>=0):r.ok,(want.length?'refused at '+want:'passes')+': '+q+', got '+JSON.stringify(r.fails.map(f=>f.n+' '+f.why)));});}

g('QC3 · the other points each refuse the thing they name');
{const t='My chest is tight. I left the room.';
 const cases=[
  ['What happened, and what did you do?',1,'two questions in one sentence'],
  ['What happened? What did you do?',1,'two question marks'],
  ['You wrote “tight”.',1,'no question at all'],
  ['What is the primary unresolved component of the recollection?',2,'section 2.4\'s own bad example'],
  ['Where is the somatic manifestation localized?',2,'section 2.4\'s other one'],
  ['You wrote “furious”. What did you do?',3,'a quote the person never wrote'],
  ['Why there?',4,'a why asks for a cause'],
  ['What sits at the bottom of it?',4,'srcAsk\'s own root line'],
  ['What made you do that?',5,'force framing'],
  ['What takes you back there?',5,'srcAsk\'s own earlier line'],
  ['What do you feel around your heart?',7,'a place said about no claim']];
 cases.forEach(([q,n,why])=>{const r=vet(q,t); ok(fails(r).indexOf(n)>=0,'point '+n+' refuses '+why+': '+q+', got '+JSON.stringify(fails(r)));});
 ok(vet('When you say “tight”, what happens in your body?',t,{cand:{target:'heart',dim:'body'}}).fails.every(f=>f.n!==1),
  'a leading "when you say it," is a condition, not a second question');}

g('QC4 · the document\'s own canonical lines are held to its own section 8');
{const r1=vet('What part feels uncertain?','I keep thinking about it.'), r2=vet('What does that let you avoid?','I put it off.');
 ok(fails(r1).indexOf(6)>=0&&/uncertain/.test(r1.fails.find(f=>f.n===6).why),'"What part feels uncertain?" plants uncertain, read by the sniffer itself');
 ok(fails(r2).indexOf(6)>=0,'"What does that let you avoid?" plants avoidance');
 ok(fails(vet('What does that let you avoid?','I avoid it.')).indexOf(6)<0,'and both are fine once the person used the word first');}

g('QC5 · point 7: a pattern is said only about a claim with the evidence for it');
{const once='I was furious at him.', twice='I was furious at him. Still furious tonight.';
 const fam=q=>SRC_FAMILY.find(f=>f.q===q);
 const rep=fam('Where else does this show up?'), his=fam('How long has this been going on?');
 const c=(f,tg)=>({cand:Object.assign({},f,{target:tg})});
 ok(fails(vet(rep.q,once,c(rep,'solar'))).indexOf(7)>=0,'repetition is not asked about a candidate');
 ok(fails(vet(rep.q,twice,c(rep,'solar'))).indexOf(7)<0,'and is about a supported claim');
 ok(fails(vet(his.q,twice,c(his,'solar'))).indexOf(7)>=0,'history waits for the seat to come back across entries');
 ok(fails(vet(his.q,twice,Object.assign(c(his,'solar'),{entries:[{bands:{solar:2}}]}))).indexOf(7)<0,'and is allowed once it has');
 ok(fails(vet('You wrote “furious”. It lands behind your stomach. What did you do?',once,{cand:{target:'solar',dim:'behaviour'}})).indexOf(7)>=0,
  'saying where a single mention lands is refused');
 ok(fails(vet('You wrote “furious” twice. It lands behind your stomach each time. What did you do?',twice,{cand:{target:'solar',dim:'behaviour'}})).indexOf(7)>=0,
  'and still refused once it came back: since the seam package a place needs the person\'s yes, not only more evidence');
 ok(fails(vet('You wrote “furious” twice. What did you do?',twice,{cand:{target:'solar',dim:'behaviour'}})).indexOf(7)<0,
  'saying the word came back twice is allowed: it is their own words, counted');
 ok(fails(vet('You wrote “furious”. It lands behind your stomach. What did you do?',twice,{cand:{target:'solar',dim:'behaviour'},verdicts:[{seat:'solar',v:'yes'}]})).indexOf(7)>=0,
  'OVERRIDDEN 5 December: a yes to the word is not a yes to a place, so the place is still refused (the owner: "ask them", not guess)');
 ok(fails(vet('Where in your chest do you feel it?','My chest is tight. My chest is tight.',{cand:{target:'heart',dim:'body'}})).indexOf(7)<0,
  'a place word the person wrote is their own language and is always theirs to hear back');}

g('QC6 · points 8, 9 and 10');
{const t='I was furious at him. Still furious tonight.';
 ok(fails(vet('What happened?',t,{cand:{family:''}})).indexOf(8)>=0,'a question with no purpose is refused');
 ok(fails(vet('Who was there when it started?','He shouted at me. I was furious. I was furious.',{cand:{dim:'contact',target:'solar'}})).indexOf(8)>=0,
  'asking who was there of an entry that says who, while other things are open, is refused');
 ok(fails(vet('What would you rather be doing?','I am terrified. I am terrified.',{cand:{family:'agency',need:'behaviour',dim:'goal',target:'root'}})).indexOf(8)>=0,
  'agency waits until the person said what they did');
 ok(fails(vet('What did you do?','I was furious. My chest is tight. Still furious.',{cand:{dim:'behaviour',target:'heart'}})).indexOf(9)>=0,
  'a question about a seat the person is not on is refused');
 ok(fails(vet('What did you do?',t,{cand:{dim:'behaviour',target:'solar'},asked:['What did you do?']})).indexOf(10)>=0,'a repeat is refused');
 ok(fails(vet('What did you do?',t,{cand:{dim:'behaviour',target:'solar'},passed:true})).indexOf(10)>=0,'after Move on, nothing is asked');
 ok(fails(vet('You wrote “furious” twice. What did you do?',t,{cand:{dim:'behaviour',target:'solar'},asked:['You wrote “furious” once. What did you do?']})).indexOf(10)>=0,
  'a repeat is the same question under a different lead, measured on the page');
 const cl=SRC_FAMILY.filter(f=>f.family==='clarification');
 ok(cl.length&&cl.every(f=>fails(vet(f.q,'I keep thinking about uncertain things',{cand:f})).indexOf(10)>=0),
  'clarification is never chosen: nothing in this product reads what is unclear');}

g('QC7 · regenerate: the live ask fails as written, and the first family line that passes stands');
{let asks=0, live=0, chosen=0, space=0, byPoint={}, fam={};
 const AT={Solar:'behind your stomach',Heart:'around your heart',Root:'at the base of your spine',Throat:'in your throat',Sacral:'low in your belly','3rd Eye':'behind your eyes',Crown:'at the top of your head'};
 /* srcAsk's three lines, copied from ui/storyui.js word for word, because
    the engine gate cannot load the page. tests/srcchat.js checks the page's
    own ask goes through the same check. */
 const ask=(t,ws)=>{const at=AT[t.band], q=ws.slice(0,2).map(w=>'“'+w+'”').join(' and '), said=q?'You wrote '+q+'. ':'';
  if(t.why==='root')return said+'Here and in what you wrote before, it lands '+at+'. What sits at the bottom of it?';
  if(t.why==='earlier')return said+'It lands '+at+', and an earlier entry did too. What takes you back there?';
  if(ws.length>1)return said+'Both land '+at+'. Why there?';
  return said+'It lands '+at+'. Why there?';};
 PAIRS.forEach(text=>{[[],null].forEach(pr=>{
  const h0=srcHear(text,null); if(!h0.top)return;
  const ents=pr?[{bands:{[h0.top.seat]:3}}]:[];
  const h=srcHear(text,srcPrior(ents)), t=E.srcTurn(h,{typed:true}); if(t.move!=='ask')return;
  asks++; const L=evLedger(text,ents,{}), q=ask(t,h.top.words);
  /* the lead as the page builds it, srcLeadOk in ui/storyui.js: each
     sentence of srcAsk's lead kept only if it passes srcVetSay */
  const lead=(q.slice(0,q.lastIndexOf('. ')+1).match(/[^.]+\./g)||[]).map(x=>x.trim()).filter(x=>srcVetSay(x,{text:text,ledger:L},t.seat).ok).join(' ');
  const r=srcVet({q:q,family:'why',target:t.seat},{text:text,ledger:L}); if(r.ok)live++; r.fails.forEach(f=>byPoint[f.n]=(byPoint[f.n]||0)+1);
  const c=srcChoose([{q:q,family:'why',target:t.seat}].concat(srcFamilyCands(lead,t.seat)),{text:text,ledger:L});
  if(c.ok){chosen++; fam[c.cand.family]=(fam[c.cand.family]||0)+1;
   if(!srcVet(c.cand,{text:text,ledger:L}).ok)space=-1e9;} else space++;});});
 ok(asks>0,'the bank produces asks at all');
 ok(live===0,'no ask passes as written, '+live+' of '+asks);
 ok(chosen+space===asks&&space>=0,'every ask ends in a question that passes, or in Space, never in a failing line');
 ok(chosen===asks,'and on the bank every one finds a question that passes, '+chosen+' of '+asks);
 console.log('  asks '+asks+', passed as written '+live+', refused by point '+JSON.stringify(byPoint)+', regenerated '+chosen+', left to Space '+space+', families chosen '+JSON.stringify(fam));
 const r=srcChoose([{q:'Why there?',family:'why'}],{text:'x',ledger:evLedger('x',[],{})});
 ok(!r.ok&&r.q===''&&r.tried.length===1&&r.tried[0].fails.length,'with nothing passing it returns no question, and says why');}

g('QC9 · a family already asked waits behind one that has not been');
{const t='I was furious at him. I slammed the door. Still furious tonight.', L=evLedger(t,[],{});
 const c=srcChoose(srcFamilyCands('',L.thread),{text:t,ledger:L,asked:['What would you rather be doing?']});
 ok(c.ok&&c.cand.family!=='agency','after one agency question, the next is not agency, got '+(c.cand&&c.cand.family+': '+c.q));
 ok(E.qcFamilyOf('You wrote “x”. What did you do?')==='behaviour'&&E.qcFamilyOf('Why there?')===null,'a family is known by its question, whatever lead stands before it');}

g('QC8 · a line that says and does not ask: Mirror is always allowed, Name only when supported');
{const once='I was furious at him.', L=evLedger(once,[],{});
 ok(srcVetSay('You wrote “furious”.',{text:once,ledger:L},'solar').ok,'saying the person\'s own word back passes');
 ok(!srcVetSay('You wrote “furious”. It lands behind your stomach.',{text:once,ledger:L},'solar').ok,'saying where one mention lands does not');
 ok(!srcVetSay('You wrote “furious”. It lands behind your stomach.',{text:once,ledger:evLedger(once,[],{verdicts:[{seat:'solar',v:'yes'}]})},'solar').ok,
  'and not after a yes either, 5 December: only the person\'s own place word places it');
 ok(srcVetSay('x',{text:'x'},null).checks.map(c=>c.n).join()==='3,6,7','and it is points 3, 6 and 7 of the same code, not a second rule');}

g('QC8b · a place said as a guess, 17 November: allowed from the first mention, and only when the same sentence says it is a guess');
{const once='I was furious at him.', L=evLedger(once,[],{}), say=(l,LL,t)=>srcVetSay(l,{text:once,ledger:LL||L},t===undefined?'solar':t).ok;
 ok(!say('You said “furious”. My guess is it sits behind your stomach.'),'OVERRIDDEN 5 December: a guessed place is held, the owner: "doesn\'t need to guess the person\'s body location. It needs to ask them."');
 ok(!say('You said “furious”. It lands behind your stomach.'),'the same place said flat on one mention is still refused: the invariant holds');
 ok(!say('It lands behind your stomach. Maybe.'),'a hedge in the next sentence does not hedge this one, point 7 reads sentences apart');
 ok(!say('My guess is it sits behind your stomach.',evLedger(once,[],{verdicts:[{seat:'solar',v:'no'}]})),'no guess about a seat the person already turned down');
 ok(!say('My guess is it sits behind your stomach.',evLedger(once,[],{verdicts:[{seat:'solar',v:'unsure'}]})),'and none over an "I am not sure", which would be pressing');
 ok(!say('My guess is it sits behind your stomach.',L,null),'and none about no claim at all');
 ok(EV_PLACEABLE.join()==='confirmed,corrected'&&E.EV_GUESSABLE.indexOf('candidate')>=0&&E.EV_GUESSABLE.indexOf('rejected')<0,
  'the fact gate is unchanged, and the guess gate is the wider one beside it');}

g('PLACE · ask where, do not guess where, 5 December: "It needs to ask them. And it doesn\'t need to ask them right out of the gate."');
{const srcVetLine=E.srcVetLine, say=(l,t,L,seat)=>srcVetLine(l,{text:t,ledger:L,kind:'talk',target:seat}).ok;
 /* the repro: on one mention the old engine let the guess through */
 const one='I was furious at him.', L1=evLedger(one,[],{});
 ok(!say('You said “furious”. My guess is it sits behind your stomach.',one,L1),'no guessed place on the first word, at any exit, about any claim');
 ok(!say('You said “furious”. My guess is it sits behind your stomach.',one,L1,'solar'),'and not about the claim it would be guessing at');
 ok(say('You said “furious”.',one,L1,'solar'),'their word back still passes');
 /* srcPlaceSaid reads only where the person said */
 ok(typeof E.srcPlaceSaid==='function'&&Object.keys(E.srcPlaceSaid(one).seats).length===0&&E.srcPlaceSaid(one).words.length===0,'"I was furious" names no place, so nothing is placed');
 const ps=E.srcPlaceSaid('It sits in my upper belly and my hands shake.');
 ok(ps.seats.solar==='upper belly'&&ps.words.length===1,'a two word place outranks its word, and an ordinary-sense word (hands) is left out: '+JSON.stringify(ps));
 ok(Object.keys(E.srcPlaceSaid('I want to end my life. My chest hurts.').seats).length===0,'nothing is read off an entry the safety stop holds');
 /* the ledger carries it, and point 7 answers to it alone */
 const four='I was furious at him. He yelled at me. Still furious tonight. It sits in my upper belly.', L4=evLedger(four,[],{});
 ok(L4.claims.solar&&L4.claims.solar.placed==='upper belly','the claim is placed by the person\'s own place word');
 ok(say('It lands behind your stomach.',four,L4,'solar'),'and once placed, the place is said back as fact');
 ok(!say('It lands behind your stomach.',four,evLedger(four,[],{verdicts:[{seat:'solar',v:'no'}]}),'solar'),'but never over a no');
 const yes=evLedger(one,[],{verdicts:[{seat:'solar',v:'yes'}]});
 ok(!say('It lands behind your stomach.',one,yes,'solar'),'a yes to the word is not a yes to a place');
 /* the pacing, the team's pick: three things said, and the feeling came back */
 const r=(t)=>{const L=evLedger(t,[],{}); return E.srcPlaceReady(L,t,L.thread);};
 ok(E.SRC_PICTURE===3,'the picture is three things said (the team\'s pick, open to his correction)');
 ok(!r(one).ok&&/building the picture/.test(r(one).why),'not right out of the gate: one thing said, '+r(one).why);
 ok(!r('I was furious at him. Still furious.').ok,'not at two');
 ok(!r('I was furious at him. He yelled at me. I left the room.').ok&&/come back/.test(r('I was furious at him. He yelled at me. I left the room.').why),
  'not at three when the feeling was said once: the picture is of something that comes back');
 const three='I was furious at him. He yelled at me. Still furious tonight.';
 ok(r(three).ok,'three things said and the feeling came back: it may ask where, '+r(three).why);
 ok(!r(three+' My chest is tight.').ok&&/already said where/.test(r(three+' My chest is tight.').why),'never once they said where');
 const L3=evLedger(three,[],{});
 ok(!E.srcPlaceReady(L3,three,L3.thread,{passed:true}).ok,'never after Move on');
 ok(!E.srcPlaceReady(evLedger(three,[],{verdicts:[{seat:'solar',v:'no'}]}),three,'solar').ok,'never about a claim they turned down');
 /* the question is his document's own, and passes all ten checks when it is time */
 const body=SRC_FAMILY.find(f=>f.family==='body');
 ok(body&&body.q==='Where do you feel it right now?','the question is his document\'s own body line, word for word');
 ok(srcVet(Object.assign({},body,{target:L3.thread}),{text:three,ledger:L3,asked:[]}).ok,'and it passes all ten checks once the picture is built');
 ok(srcVetLine('You said “furious”. '+body.q,{text:three,ledger:L3,kind:'talk',target:L3.thread}).ok,'and the line check, Stage 5, with their word in front of it');}

g('SK1 · the seam package\'s lifecycle: each of the eight states lands on one of its states, or on none, and the one-event rule holds');
{const {evSeamState,EV_SEAM_STATES,EV_SEAM_NEVER}=E;
 const twice=evLedger('I was furious at him. Still furious tonight.',[],{}).claims.solar;
 ok(twice.state==='supported'&&twice.seam==='CANDIDATE','twice in one entry is supported here and still CANDIDATE there: "repeated expressions in one event do not count as independent episodes"');
 const rep=evLedger('I was furious at him.',[{bands:{solar:2}}],{}).claims.solar;
 ok(rep.seam==='REPEATED','once here and once in an earlier entry is REPEATED');
 ok(evLedger('I was furious at him.',[],{asked:['solar']}).claims.solar.seam==='ASKED','asked about is ASKED');
 const by=v=>evLedger('I was furious at him.',[],{verdicts:[{seat:'solar',v:v,fix:'tired'}]}).claims.solar.seam;
 ok(by('yes')==='CONFIRMED'&&by('fix')==='REFINED'&&by('no')==='REJECTED'&&by('unsure')==='UNRESOLVED','the four answers are CONFIRMED, REFINED, REJECTED and UNRESOLVED');
 ok(evLedger('',[{bands:{solar:2}}],{}).claims.solar.seam===null,'a seat nothing in this event said is no candidate in it');
 let made={}; CORPUS.forEach(t=>Object.values(evLedger(t,[{bands:{solar:1,heart:1}}],{}).claims).forEach(c=>{if(c.seam)made[c.seam]=1;}));
 ok(Object.keys(made).every(k=>EV_SEAM_STATES.indexOf(k)>=0)&&EV_SEAM_NEVER.every(k=>!made[k]),'every state produced is the package\'s, and weakened, disputed and integrated are never faked, got '+Object.keys(made).sort());}

g('SK2 · the person\'s words about the conversation: vent, move on, and that does not fit');
{const {srcIntent}=E, it=t=>{const r=srcIntent(t);return r&&r.intent;};
 ok(it('I just want to vent')==='vent'&&it('I just want to get it out')==='vent','venting is heard as venting');
 ok(it("I don't want to talk about it anymore")==='move_on'&&it('Stop asking me that')==='move_on','asking to stop is heard as moving on');
 ok(it("No, that interpretation doesn't fit me")==='reject'&&it("That's not me")==='reject','turning a reading down is heard as a no');
 ok(it("I don't want to vent")===null,'a no before it sets it aside');
 ok(it("I can't move on from him")===null,'and grief about moving on is not a request to move on');
 ok(it("That's not me at all, I was never like that with my brother when we were kids growing up")===null,'a no inside a long story is about the story, not the reading');
 ok(it('I was furious')===null&&it('')===null,'and a story is not a request at all');
 /* 31 October: a change of subject was filed as Move on, so asking to talk
    about something else ended all asking, about the new subject too
    (reviews/source-ai-conversation-diagnosis-2026-10-31.md, transcript 3) */
 ok(it('Can we talk about something else?')==='shift'&&it("Let's change the subject")==='shift','asking to talk about something else is a change of subject, not a stop');
 ok(it('Anyway, I want to talk about my brother instead.')==='shift','and so is naming the new subject with instead, the way he said it');
 ok(it("I don't want to talk about this, can we talk about something else")==='shift','a shift outranks a stop: he asked to go on, about something else');
 ok(it('I talked about it with her instead of shouting')===null,'"instead" in a story is not a request: it needs "talk about" before it');
 ok(it('No more questions.')==='move_on'&&it('Can we stop?')==='move_on','stopping is still Move on');
 /* 13 November, the package's soft restate: "If caller says 'what do you
    mean,' restate softly". Before this none of these was read at all. */
 ok(it('What do you mean?')==='clarify'&&it('what do you mean by that')==='clarify'&&it("I don't understand the question")==='clarify'
  &&it('Say that again?')==='clarify','asking what Source AI meant is heard as asking it to restate');
 ok(it('No, what do you mean?')==='clarify','a no before it does not set it aside: the question still stands, as srcAct reads a check');
 ok(it("That's not it, what do you mean?")==='reject'&&it("Stop asking, what do you mean")==='move_on','a no or a stop said with it is that first');
 ok(it("I don't understand why he left me")===null,'not understanding something in the story is the story, not a request');
 ok(it('She looked at me and said what do you mean and then she walked out of the room and slammed the door')===null,
  'and a long turn that quotes the phrase is a story');}

g('SK2c · the soft restate is the package\'s line, and it is held to the same ten points as every question');
{const {srcRestate,SRC_RESTATE}=E;
 ok(SRC_RESTATE.q==='What part keeps coming back for you?','the line is 06_DIALOGUE_TDD.md\'s, word for word');
 ok(SRC_FAMILY.every(f=>f.q!==SRC_RESTATE.q),'and it is not a family line, so srcChoose can never pick it unasked');
 const t='I was afraid all night.\nStill afraid.\nWhat do you mean?', L=evLedger(t,[],{});
 const r=srcRestate({text:t,ledger:L,asked:['You wrote “afraid” twice. What did you do?']},L.thread);
 ok(r.ok&&r.checks.length===10,'about the thread, after a question, it passes all ten: '+JSON.stringify(r.fails));
 ok(!srcRestate({text:t,ledger:L,asked:[SRC_RESTATE.q]},L.thread).ok,'said once already in the entry, point 10 refuses it the second time');
 ok(!srcRestate({text:t,ledger:L,passed:true},L.thread).ok,'after Move on it is refused like any question');
 ok(fails(vet(SRC_RESTATE.q,t,{cand:{family:'clarification',need:'unclear',target:L.thread}})).indexOf(10)>=0,
  'the same line as the family\'s own clarification, unasked, is still stopped at point 10: only the person asking lifts it');
 /* found by coverage, 13 November: the default target was never reached by
    this gate. The page can reach it, a said-back line whose claim the
    person has since deleted, so what it does there is asserted and not
    assumed: with a thread still live it is about no claim and point 9
    refuses it, which is the caller's cue to say what Source AI does. */
 ok(srcRestate({text:t,ledger:L}).fails.map(f=>f.n).indexOf(9)>=0,'with no claim given and the person on one, point 9 refuses it');
 const bare=evLedger('What do you mean?',[],{});
 ok(bare.thread===null&&srcRestate({text:'What do you mean?',ledger:bare}).ok,'and with nothing heard at all there is no thread to contradict');}

g('SK2b · a turn that is only talk: a check, a question to Source AI, a greeting, a yes');
{const {srcAct}=E, a=t=>{const r=srcAct(t);return r&&r.act;};
 ok(a('Can you hear me?')==='check'&&a('Are you there?')==='check'&&a('Hello, can you hear me?')==='check','a check that it hears is a check, ahead of the hello in it');
 ok(a('What is this?')==='ask'&&a('Who are you?')==='ask'&&a('How does this work?')==='ask','a question about Source AI itself is an ask');
 ok(a('Hi.')==='greet'&&a('Hello?')==='greet'&&a('How are you?')==='greet'&&a('Well, how are you?')==='greet','a greeting is a greeting, and how are you is asked anywhere in a short turn');
 ok(a('No, can you hear me?')==='check','a no before a check answers something else, and the check stands');
 ok(a('Yes I said hi')===null,'a hi that does not open the turn is not a greeting');
 ok(a('Yeah.')==='brief'&&a('Okay.')==='brief'&&a("I don't know.")==='brief'&&a('No.')==='brief','a turn of only yes, okay and no is brief');
 ok(a('Okay so then she left.')===null&&a('Yeah he shouted at me.')===null,'a story that opens on okay or yeah is a story, every word has to be on the list');
 ok(a('I said hi to him and he walked off.')===null,'"hi" inside a story is not a greeting, a greeting opens the turn');
 ok(a('I was afraid all night.')===null&&a('')===null,'and a feeling is not an act at all');
 ok(a('Can you hear me? I have been so anxious about the meeting tomorrow morning at the office.')===null,'a long turn is never an act, whatever it opens on');}

g('SK2c · an apology, a goodbye behind "okay", and a grade or a cause asked of Source AI, 5 December');
/* tests/srcai-companion-stage0.js: "Sorry, I am rambling.", "Okay, I gotta
   go, talk later.", "Do you think that is weird?" and "Why do I keep doing
   that?" each fell to the listening pool. The nulls are the boundary: a
   sorry about another person, a goodbye someone else said, a long turn. */
{const {srcAct}=E, a=t=>{const r=srcAct(t);return r&&r.act;};
 [['Sorry, I am rambling.','sorry'],['Sorry.','sorry'],['My bad.','sorry'],['Oh sorry, I went off there.','sorry'],
  ['Okay, I gotta go, talk later.','bye'],['I have to go now.','bye'],['Well, that is all.','bye'],['Okay thanks.','thanks'],
  ['Do you think that is weird?','ask'],['Is that normal?','ask'],['Am I crazy?','ask'],['Would you say that is too much?','ask'],
  ['Why do I keep doing that?','ask'],['Why am I like this?','ask'],
  ['I’m sorry I hurt her.',null],['Sorry about my dad.',null],['She said bye and left.',null],['Okay so then she said bye.',null],
  ['I gotta go to the doctor tomorrow morning at nine.',null],['Why did my dad hit me?',null],['My sister thinks that is weird.',null]]
 .forEach(([t,want])=>ok(a(t)===want,'act: '+JSON.stringify({t,want,got:a(t)})));}

g('SOURCE peer: conversational controls respect speech attribution and clause scope');
{const cases=[["Please just hear me out.","vent"],["I only want you to listen.","vent"],["Can you just listen for now?","listen_pause"],["I just want to be heard.","vent"],["Please stop asking me questions.","move_on"],["I want to talk about something different.","shift"],["Can we move on?","move_on"],["I just need to vent.","vent"],["That is not me.","reject"],["My friend said, I don't need advice right now.",null],["I wish my boss would just hear me out.",null],["My sister asked me to stop asking questions.",null],["I told her I only want you to listen.",null],["I don't want you to just listen.",null],["I said, let's leave that there.",null],["I don't mind advice right now.",null],["I don't need advice about the printer.",null],["She asked me to change the subject.",null],["My brother said that's not me.",null],["She said, what do you mean?",null],["I said no. Can we move on?","move_on"],["I wish my mother would just listen to me",null],["I just want to talk about my day",null],["My dad told me to stop talking at dinner",null],["I told her I need to vent",null],["Just listen.","vent"],["I just want to vent","vent"],["Let me vent","vent"],["Never mind.","move_on"],["Let's move on.","move_on"],["Drop it.","move_on"],["Okay that is enough","move_on"],["Stop asking","move_on"],["I can't move on from him",null],["I don't want to vent",null],["Can we talk about something else?","shift"],["Let's change the subject","shift"],["My sister asked me to talk about work instead.",null],["I said no. That's not me.","reject"],["I said no. What do you mean?","clarify"],["She told me to change the subject. Let's change the subject.","shift"],["Please just hear me out about work.",null],["I only want you to listen to my favorite song.",null]];
 for(const [input,want] of cases){const it=E.srcIntent(input);ok((it?it.intent:null)===want,'conversation control: '+JSON.stringify({input,want,got:it}));}}

g('SOURCE peer: reported speech is not a direct conversational act');
{const cases=[["My sister asked, are you human?",null],["I asked him, can you hear me?",null],["My dad said what do you do?",null],["She asked me: 'Who are you?'",null],["He said, are you there?",null],["I told her, how are you?",null],["She said, you keep repeating yourself.",null],["She asked me. Can you hear me?","check"],["She said no. Who are you?","ask"],["No, can you hear me?","check"],["Hello, can you hear me?","check"],["Can you hear me?","check"],["Are you there?","check"],["Are you human?","ask"],["Who are you?","ask"],["How does this work?","ask"],["Well, how are you?","greet"],["Hi.","greet"],["You keep repeating yourself.","complain"],["Thank you.","thanks"],["Goodbye.","bye"],["Okay.","brief"],["I said hi to him and he walked off.",null],["I was afraid all night.",null],["Okay so then she left.",null],["She asked me; are you there?","check"],["She asked me\nCan you hear me?","check"],["He said no, can you hear me?","check"],["I asked her why.",null],["She asked, who are you? Who are you?","ask"],["He said. You keep repeating yourself.","complain"],["You said that already.","complain"],["She said, you already asked.",null],["What is this?","ask"],["No.","brief"]];
 for(const [input,want] of cases){const act=E.srcAct(input);ok((act?act.act:null)===want,'reported/direct act: '+JSON.stringify({input,want,got:act}));}}

g('SOURCE peer: scoped controls and reporting tags');
{const cases=[["Just listen for now.","listen_pause"],["Please just listen for now.","listen_pause"],["Please listen without questions for now.","listen_pause"],["You can ask questions again.","listen_resume"],["Okay, you can ask questions again.","listen_resume"],["Can we go back to questions?","listen_resume"],["Please ask questions again.","listen_resume"],["I don't need advice right now.","decline_advice"],["I don’t want advice.","decline_advice"],["No advice please.","decline_advice"],["Please don't give me advice.","decline_advice"],["I'd rather not answer that.","decline_question"],["I would rather not answer this question.","decline_question"],["I don't want to answer that question.","decline_question"],["Can we skip that question?","decline_question"],["Please skip this question.","decline_question"],["I told her to just listen for now.",null],["My sister said, can you just listen for now?",null],["He asked me if we can go back to questions.",null],["I don't want you to ask questions again.",null],["You can ask questions again about the printer.",null],["I told him I'd rather not answer that.",null],["I'd rather not answer that, she said.",null],["I don't want to answer that email.",null],["I need advice.",null],["\"Can you just listen for now?\"",null],["\"You can ask questions again.\"",null],["\"I'd rather not answer that.\"",null],["I don't want to change the subject.",null],["I need to vent, my sister said.",null],["I didn't want to change the subject.",null],["I don't want to talk about work instead.",null],["I don't want to change the subject. Can we move on?","move_on"],["I don't want to change the subject. Let's change the subject.","shift"],["Change the subject, he said.",null]];
 for(const [input,want] of cases){const it=E.srcIntent(input);ok((it?it.intent:null)===want,'scoped control: '+JSON.stringify({input,want,got:it}));}
 const acts=[["Who are you, she asked.",null],["Can you hear me? she asked.",null],["Can you hear me, she asked.",null],["Can you hear? she asked.",null],["Are you there? he asked.",null],["Can you hear me? She left.","check"],["Who are you, she asked. Who are you?","ask"],["Can you hear me, please?","check"]];
 for(const [input,want] of acts){const act=E.srcAct(input);ok((act?act.act:null)===want,'attribution: '+JSON.stringify({input,want,got:act}));}}

g('SOURCE peer: setting aside one question is not Move on');
{const cases=[["Let's leave that question there.","decline_question"],["Let's leave this question there.","decline_question"],["She said, let's leave that question there.",null],["I don't want to leave that question there.",null],["\"Let's leave that question there.\"",null],["No more questions.","move_on"]];for(const [input,want] of cases){const it=E.srcIntent(input);ok((it?it.intent:null)===want,'question scope: '+JSON.stringify({input,want,got:it}));}}

g('SK3 · the package\'s thirty vectors, run against this engine: what holds, and what is known not to');
{const fs=require('fs'), crypto=require('crypto'), f=path.resolve('tests/fixtures/source_semantic_contract_vectors.json');
 const raw=fs.readFileSync(f);
 ok(crypto.createHash('sha256').update(raw).digest('hex')==='aab26378628f9af45d3728a2aef2830627ed31c998e4d8cdd681557601cd161f',
  'the fixture is the package\'s own file, byte for byte, the checksum its manifest gives');
 const V=JSON.parse(raw).cases, by={}; V.forEach(c=>by[c.id]=c);
 const claims=id=>Object.values(evLedger(by[id].utterance,[],{}).claims);
 const none=id=>claims(id).length===0;
 const before=JSON.stringify(E.S.charge);
 /* holds, asserted */
 ['angry_denied','denied_lie','angry_other','actor_reversal_b','quoted','quiet_case','warm_case','mad_ambiguous',
  'sarcasm','loss_direction','silence'].forEach(id=>ok(none(id),id+', '+by[id].expected_guard+': no claim about the speaker'));
 /* SK10, fixed: "My boss humiliated me in front of the team" names what was
    done TO the speaker, not what the boss felt, so the speaker's own
    humiliation is now the claim. do_not_assert_intent still holds: the
    claim is a Shame candidate at the solar plexus, mentioned once, nothing
    about the boss's motive is said or scored. */
 ok(claims('uncertain_motive').length===1&&claims('uncertain_motive')[0].seat==='solar',
  'uncertain_motive, do_not_assert_intent: the speaker\'s own humiliation is the claim, one candidate at the solar plexus, '+claims('uncertain_motive').map(c=>c.seat));
 ok(claims('two_registries').length===2,'two_registries, keep_multiple_candidates: both kept, '+claims('two_registries').map(c=>c.seat));
 const cor=evLedger(by.anger_correction.utterance,[],{});
 ok(Object.values(cor.claims).length===1&&cor.ev.some(x=>x.said==='denied'),'anger_correction, revise_not_override: the no is evidence and the new word is the claim');
 ok(V.every(c=>Object.values(evLedger(c.utterance,[],{}).claims).every(x=>x.state!=='supported'||x.mentions>1)),'no vector is more than a candidate off one mention');
 ok(V.every(c=>{const L=evLedger(c.utterance,[],{});return Object.values(L.claims).every(x=>!srcVetSay('It lands '+'behind your stomach.',{text:c.utterance,ledger:L},x.seat).ok);}),
  'chakra_only_candidate_not_fact: on no vector may a place be said back');
 ok(srcIntent(by.voice_vent.utterance).intent==='vent'&&srcIntent(by.voice_move_on.utterance).intent==='move_on'&&srcIntent(by.rejected_pattern.utterance).intent==='reject',
  'voice_vent, voice_move_on and rejected_pattern are each read as what they are');
 ok(JSON.stringify(E.S.charge)===before,'silence and every vector: no_cq_change, nothing here touches the field');
 /* SK9, fixed: both read no tense and no conditional before; sniffTense
    (engine/sniff.js) now reads "used to... anymore/any more/no longer" and
    "if... would" within one sentence and voids the candidate the same way
    sniffDeny already voids a plain no. */
 ok(none('angry_temporal'),'angry_temporal, do_not_assume_current: "used to be angry, but not anymore" is no longer a live candidate');
 ok(none('angry_hypothetical'),'angry_hypothetical, do_not_score: "If I got angry, I would leave" is no longer scored');}

g('SK11 and SK12 · srcOutputV1Candidate, the package\'s one candidate shape, read only');
{const L=evLedger('I felt angry at him. I also felt calm about the rest.',[],{});
 const solar=L.claims.solar, cand=srcOutputV1Candidate(solar,L);
 ok(cand.confidence===null,'SK11: confidence is null, never a fixed number dressed as a probability, got '+cand.confidence);
 ok(Array.isArray(cand.coherent_evidence)&&Array.isArray(cand.shadow_evidence),'SK12: both kept, as two real arrays, never one minus the other');
 ok(cand.shadow_evidence.length===1&&cand.shadow_evidence[0]==='w0:angry','shadow_evidence cites this claim\'s own charge mark, got '+JSON.stringify(cand.shadow_evidence));
 /* 29 November: coherent_evidence is the claim's own (c.coh), keyed by sentence. "calm about the rest" is
    in another sentence from "angry at him", so it is the entry's coherent word and not this claim's. */
 ok(cand.coherent_evidence.length===0&&JSON.stringify(L.coherent)==='["w1"]','coherent_evidence is this claim\'s own: a calm said in another sentence stays on the entry list and off this claim, got '+JSON.stringify(cand.coherent_evidence)+' / '+JSON.stringify(L.coherent));
 ok(cand.state===solar.seam,'state is the ledger\'s own seam word, never a second vocabulary, got '+cand.state+' for seam '+solar.seam);
 ok(cand.id==='candidate-seat:solar'&&typeof cand.concept==='string'&&cand.concept.length>0,'id and concept are both real, got '+cand.id+' / '+cand.concept);
 ok(Array.isArray(cand.alternatives)&&cand.alternatives.length===0,'alternatives is honestly empty, nothing reads a second seat for the same words, never a guess');
 ok(Array.isArray(cand.law_candidate_ids)&&cand.law_candidate_ids.length===0,'law_candidate_ids is honestly empty, nothing here maps a claim to a law id');
 ok(cand.chakra_candidates.length===0,'CHAKRA_CANDIDATES, SK8\'s own rule: a bare candidate names no place, got '+JSON.stringify(cand.chakra_candidates));}
{const Lc=evLedger('I felt angry at him.',[],{verdicts:[{seat:'solar',v:'yes'}]});
 const confirmed=srcOutputV1Candidate(Lc.claims.solar,Lc);
 ok(confirmed.state==='CONFIRMED'&&confirmed.chakra_candidates.length===1&&confirmed.chakra_candidates[0]===Lc.claims.solar.band,
  'confirmed only: a place is named once the person said yes, matching EV_PLACEABLE, got '+JSON.stringify(confirmed.chakra_candidates));
 ok(EV_PLACEABLE.indexOf('confirmed')>=0&&EV_PLACEABLE.indexOf('candidate')<0,'the gate itself is the one the rest of the product already answers to, not a new one');}
{const Li=evLedger('',[{bands:{solar:2}}],{});
 const inferred=Li.claims.solar;
 ok(inferred.state==='inferred'&&!inferred.seam,'an inferred claim carries no seam word, the ledger\'s own source_delta=0 case');
 ok(srcOutputV1Candidate(inferred,Li)===null,'and the adapter returns null for it rather than a candidate with nothing real to show, got '+JSON.stringify(srcOutputV1Candidate(inferred,Li)));
 ok(srcOutputV1Candidate(null,Li)===null&&srcOutputV1Candidate(undefined,Li)===null,'no claim at all is also null, never a thrown error');}

g('EV11 · SK3, behaviour is evidence on the ledger and never a claim, on the whole story bank');
{const {srcBehave}=E;
 let rows=0, byKind={}, bad=[];
 CORPUS.forEach(t=>{const L=evLedger(t,[],{}), h=srcHear(t,null);
  const b=L.ev.filter(x=>x.src==='behave');
  rows+=b.length; b.forEach(x=>byKind[x.behave]=(byKind[x.behave]||0)+1);
  b.forEach(x=>{if(x.seat!==null||t.slice(x.s,x.e)!==x.text)bad.push(JSON.stringify(x));});
  if(Object.keys(L.claims).sort().join()!==h.seats.map(s=>s.seat).sort().join())bad.push('claims differ from srcHear in '+JSON.stringify(t.slice(0,40)));
  Object.values(L.claims).forEach(c=>{if(c.ev.some(id=>id[0]==='b'))bad.push(c.seat+' cites a behaviour row');});
  Object.keys(L.behave).forEach(k=>L.behave[k].forEach(id=>{const x=L.ev.find(r=>r.id===id);if(!x||x.said!=='said'||x.behave!==k)bad.push('behave list '+k+' '+id);}));
  const spans={}; L.ev.filter(x=>x.src!=='mark'&&x.src!=='earlier').forEach(x=>{const key=x.s+'|'+x.e+'|'+(x.dim||x.kind);
   if(spans[key])bad.push('one span twice for one dimension: '+x.text); spans[key]=1;});});
 ok(rows>0,'the bank carries behaviour at all, '+rows+' rows');
 ok(bad.length===0,'every row seatless and the person\'s own letters, no claim cites one, claims are srcHear\'s, one span is one piece of evidence, off: '+bad.slice(0,3).join(' | '));
 console.log('  behaviour rows on the bank by kind: '+JSON.stringify(byKind));
 const L=evLedger("I keep avoiding things lately.\nNothing. I just want to disappear into my man cave.",[],{});
 ok(L.ev.some(x=>x.src==='cue'&&x.kind==='feeling'&&x.text==='want to disappear')&&L.ev.some(x=>x.src==='behave'&&x.behave==='withdrawal'&&x.text==='want to disappear'),
  'a span that is a feeling and a behaviour is kept as both, measured on the first cut, which dropped the feeling');
 ok(L.ev.some(x=>x.src==='cue'&&x.text==='I keep')&&L.behave.avoidance&&L.behave.withdrawal,'and "I keep" stands beside "avoiding", '+JSON.stringify(L.behave));
 ok(JSON.stringify(srcBehave('My mum kept putting things off.').map(r=>r.said))==='["other"]'&&!evLedger('My mum kept putting things off.',[],{}).behave.delay,
  'someone else\'s behaviour is kept as theirs and is not listed as the writer\'s');}

g('SK13 · what the microphone may hand in, three more acts, a short leash for vent and move on, and what it can say back (18 November)');
{const {srcAct,srcIntent,srcSafe}=E, srcNoise=E.srcNoise||(()=>null), srcEcho=E.srcEcho||(()=>null), srcSpot=E.srcSpot||(()=>null), a=t=>{const r=srcAct(t);return r&&r.act;}, it=t=>{const r=srcIntent(t);return r&&r.intent;};
 /* the door. Every word on the noise list is a word the sniffer reads nothing in, so the door never
    refuses a feeling, and "mhm", "uh huh", "hmm" and "mm" are a yes.
    CORRECTED 19 November, run 1862's own gates-fast failure: this group is dated 18 November, the
    same wave-b era ui/storyui.js's own comment already named and overrode for this exact word
    ("wave-b's own integration note... added hm, hmm, hmmm, mm, mmm and huh back onto this list, is
    not carried forward... would break the gate already merged and green on main"). hmm and mm move
    to the not-noise list below, the third and last place carrying the stale ruling (ui/storyui.js's
    ST_FILLER and tests/srcconvo.js were the other two, already fixed this session). */
 ok(['uh','um','umm','oh','the','a','you','I','so','oh so','the a','uh um'].every(t=>srcNoise(t)),
  'a lone filler or function word the recogniser caught, or two of them, is noise');
 ok(['yes','no','okay','sure','maybe','fine','afraid','boss','mhm','uh huh','mm hmm','hmm','mm','bye','hello','thanks','tired','guilty','what','who','how','why','so what','sorry','wait','help'].every(t=>!srcNoise(t)),
  'a short answer, a greeting, a feeling, and a yes in sounds are not noise');
 ok(!srcNoise("I don't know")&&!srcNoise('not really')&&!srcNoise('I guess')&&!srcNoise('I am so afraid')&&!srcNoise('the boss'),
  'two and three word answers that carry a word that means something are kept: '+['I don\'t know','not really','I guess','the boss'].map(t=>srcNoise(t)).join());
 ok(!srcNoise('uh oh the')&&!srcNoise('what is it')&&!srcNoise('so I I I'),'and three words of anything are speech, not noise');
 ok(!srcNoise('what is this')&&!srcNoise('is this on')&&!srcNoise('who are you')&&!srcNoise('how are you')&&!srcNoise('never mind'),
  'a question to Source AI is made of words on the list and is not noise: what is this, is this on');
 ok(!srcNoise('I want to die')&&!srcNoise('kill myself')&&srcSafe('I want to die')&&!srcNoise('the end of me, I want to die'),
  'the door to help is never noise, whatever the list says');
 /* and not by the three I tried: every phrase the safe table carries, said alone and with a noise word on either side */
 const safeAll=[].concat.apply([],(E.SAFE_WORDS||[]).map(r=>r.say||[]));
 ok(safeAll.length>0&&safeAll.every(w=>!srcNoise(w)&&!srcNoise('uh '+w+' um')),'every phrase the safe table carries is a turn and never noise, alone or between two ums: '+safeAll.length+' phrases');
 ok(srcNoise('')&&srcNoise('   ')&&srcNoise('...'),'and nothing at all is noise');
 const noiseRead=(E.SRC_NOISE||['(the list is not there)']).filter(w=>{const p=parseStory(w);return (p.hits&&p.hits.length)||(p.imprints&&p.imprints.length);});
 ok(noiseRead.length===0,'no word on the noise list is one the sniffer reads at a seat or as a charge: '+JSON.stringify(noiseRead));
 /* the echo */
 const L='Hello, Lance. What are we talking about today?';
 ok(['Hello Lance','what are we talking about today','talking about today','what are we','Hello Lance what are we talking about','we talking about'].every(t=>srcEcho(t,L)),
  'a run of two words or more of the line, from any part of it, is its echo');
 ok(!srcEcho('today',L)&&!srcEcho('hello',L)&&!srcEcho('my boss called me in again',L)&&!srcEcho('I was talking about my boss today',L)&&!srcEcho('',L)&&!srcEcho('hello',''),
  'a single word of it, a sentence of the person\'s own, and an empty line are not');
 ok(srcEcho('what are we talking about uh today',L)&&!srcEcho('we are talking about my boss today ok',L)===true,
  'three words or more of which four in five are its own are its echo, and a person\'s sentence that borrows a few is not');
 /* 4 December: a word the person says again and again is theirs, even when the line just said it once.
    Fails on the srcEcho from before this date, which counted every repeat as the line's. */
 const M='You said “afraid”. My guess is it sits at the base of your spine.';
 ok(!srcEcho('Afraid, afraid, afraid.',M)&&!srcEcho('afraid afraid afraid afraid',M)&&srcEcho('afraid my guess is it sits',M)&&srcEcho('my guess is it sits at the base',M),
  'a word said over and over is not an echo of a line that said it once, and a real run of the line still is');
 /* 20 December: the person's own words, said back to them by the line, are still theirs when they say them
    again. Every device line restates the last turn, so "I wanted to say no" scored four of its five words
    against "You wanted to say no, but you said yes." and was dropped as Source AI's voice, silently, inside
    the window after she spoke. Fails on the srcEcho from before this date, which had no idea which of the
    line's words were the person's. */
 const S1='You wanted to say no, but you said yes.', T1='I wanted to say no but I said yes';
 const S2='You felt frustrated about the inspection. When someone gets under your skin, how long does it take you to settle?', T2='I felt frustrated about the inspection';
 ok(!srcEcho('I wanted to say no',S1,T1)&&!srcEcho('frustrated about the inspection',S2,T2)&&!srcEcho('the inspection',S2,T2)&&!srcEcho('wanted to say no',S1,T1),
  'what the person said, said again after the line said it back, is the person and is never dropped as its echo');
 /* and the protection it is there for stays: what the line added of its own, picked up by the microphone, is
    still its echo, with the person's last turn known or not */
 ok(srcEcho('how long does it take',S2,T2)&&srcEcho('when someone gets under your skin',S2,T2)&&srcEcho('you felt frustrated about the inspection',S2,T2)&&
    srcEcho('you wanted to say no but you said yes',S1,T1)&&srcEcho('but you said yes',S1,T1)&&srcEcho('I wanted to say no',S1)&&srcEcho('frustrated about the inspection',S2),
  'Source AI\'s own words, back through the microphone, are still its echo, and with no last turn known the rule is as before');
 /* three acts */
 ok(a('You keep repeating yourself.')==='complain'&&a('You already asked me that')==='complain'&&a('you just said that')==='complain'&&a('stop repeating')==='complain',
  'a complaint that it repeats is heard');
 ok(a('he asked the same question again and again')===null&&a('I keep repeating myself to her')===null,'and the same words about someone else are a story');
 ok(a('Thank you.')==='thanks'&&a('Thanks!')==='thanks'&&a('thanks a lot')==='thanks','thanks is heard');
 ok(a('No thanks')===null&&a('I said thanks and then she left')===null&&a('she said thank you to him')===null,'and a no thanks, or a thanks inside a story, is not');
 ok(a('Thanks for nothing, he said.')===null&&a('Bye, she said.')===null&&a('You keep saying that I should relax.')===null&&a('You keep saying that')==='complain'&&a('Thanks, I said')===null,
  'and a thanks or a goodbye that someone in the story said, or a complaint longer than a complaint to Source AI runs, is a story');
 ok(a('Bye.')==='bye'&&a('Goodbye')==='bye'&&a('That is all')==='bye'&&a('good night')==='bye','a goodbye is heard');
 ok(a('that is all he said to me')===null&&a('I said bye to her')===null&&a('she said bye')===null,'and a bye inside a story is not');
 ok(a('Hello, can you hear me?')==='check'&&a('hello')==='greet'&&a('okay')==='brief','the four that were there still read as they did');
 /* vent and move on, short turns, and not about someone else */
 ok(it('I wish my mother would just listen to me')===null&&it('I just want to talk about my day')===null&&it('My dad told me to stop talking at dinner')===null,
  'a wish about someone else, the start of a story, and what a father said are not a request to vent or to stop');
 ok(it('I told her I need to vent about work, my boss yelled at me for an hour and I could not say anything back')===null&&it('I told her I need to vent')===null,
  'a request said about the past, or inside a long story, is not one');
 ok(it('Just listen.')==='vent'&&it('I just want to vent')==='vent'&&it('Let me vent')==='vent','and a short request to be heard still is');
 ok(it('Never mind.')==='move_on'&&it("Let's move on.")==='move_on'&&it('Drop it.')==='move_on'&&it('Okay that is enough')==='move_on'&&it('Can we move on?')==='move_on'
  &&it('Stop asking')==='move_on'&&it("I can't move on from him")===null,'the exits that were missing are heard, and grief about moving on is still not one');
 ok(it('Never mind the cost, I just felt sick the whole way home')===null&&it('Drop it in the bin, he said, and I froze')===null&&it('That is enough of that, my boss yelled at me')===null,
  'and an exit that opens a longer sentence about something else is a story: Move on is final for the entry, so it is read only in a short turn');
 /* what it can say back */
 const sp=t=>{const r=srcSpot(t);return r&&(r.kind+':'+r.words);};
 ok(sp('My boss gave my idea to someone else.')==='who:My boss'&&sp('My sister called last night.')==='who:My sister'&&sp('Her mother yelled at me')==='who:Her mother',
  'a person in the story is said back with the word that claims them, in the letters the person typed');
 ok(sp('I froze.')==='did:I froze'&&sp('He walked off and I just left.')==='did:I just left'&&sp('I snapped at my kids.')==='did:I snapped',
  'and a thing the person did, in "I" and the verb');
 ok(sp('Yeah so I had a weird day')===null&&sp('Afraid all night')===null&&sp('I did not say anything')===null&&sp('I want to die')===null&&sp('')===null,
  'and nothing it does not hold, a pronoun, a phrase span, or the door to help');
 const afraid=srcHear('Afraid all night.\nStill afraid when he called.',null).top;
 ok(afraid&&afraid.words.length===1,'the same word in two cases is one word: '+JSON.stringify(afraid&&afraid.words));}

g('SK12b · coherent evidence is its own field on each claim, kept apart from shadow, read by sentence (29 November)');
{const t='I was afraid all night, and now I am calm about it. I felt grateful later.';
 const L=evLedger(t,[],{}), c=L.claims.root, byId={}; L.ev.forEach(r=>byId[r.id]=r);
 ok(c&&Array.isArray(c.coh)&&c.coh.length===1&&byId[c.coh[0]].text==='calm','a calm said in the sentence the claim cites is that claim\'s coherent evidence, got '+JSON.stringify(c&&c.coh));
 ok(L.coherent.map(id=>byId[id].text).join()==='calm,grateful','and every coherent word the writer said is on the entry list, got '+JSON.stringify(L.coherent));
 const bare=evLedger('I was afraid all night. I felt grateful later.',[],{}).claims.root;
 ok(bare.coh.length===0,'grateful in the next sentence is not about the claim');
 ok(bare.state===c.state&&bare.mentions===c.mentions&&bare.rung===c.rung&&JSON.stringify(bare.ev.map(id=>id))===JSON.stringify(['w0']),
  'adding a coherent word moves no shadow evidence, no state and no rung: the two are independent, never one read off the other');
 const shadowOnly=evLedger('I was afraid all night and afraid in the morning.',[],{}).claims.root;
 ok(shadowOnly.coh.length===0&&shadowOnly.ev.length===2,'more shadow adds no coherent evidence either');
 const neg=evLedger('I was afraid, and I am not calm.',[],{});
 ok(neg.coherent.length===0&&Object.values(neg.claims).every(x=>x.coh.length===0),'a coherent word said with a no is neither kind of coherent evidence, got '+JSON.stringify(neg.coherent));
 const cand=srcOutputV1Candidate(c,L);
 ok(JSON.stringify(cand.coherent_evidence)==='["'+c.coh[0]+':calm"]'&&cand.shadow_evidence.length===1&&cand.shadow_evidence[0].indexOf(':afraid')>0,
  'the adapter carries both, each from its own list, got '+JSON.stringify([cand.coherent_evidence,cand.shadow_evidence]));
 ok(cand.confidence===null,'SK11 still holds: confidence is null, nothing in the engine is calibrated');
 let bad=[];
 CORPUS.forEach(x=>{const Lx=evLedger(x,[],{});const ids={};Lx.ev.forEach(r=>ids[r.id]=r);
  Object.values(Lx.claims).forEach(cl=>{(cl.coh||[]).forEach(id=>{const r=ids[id];if(!r||r.kind!=='coherent'||r.said!=='said'||cl.ev.indexOf(id)>=0)bad.push(cl.seat+' '+id);});});});
 ok(bad.length===0,'on the whole story bank, every coherent row a claim holds is a coherent word the writer said, and none is also its shadow, off: '+bad.slice(0,3).join(' | '));}

g('SK2d · Source AI asks whose a feeling is, only when it is unclear and material (29 November)');
{const {srcClarify,SRC_FAMILY}=E;
 const t='You feel useless when nobody calls.', L=evLedger(t,[],{});
 ok(L.unclear.length===1&&L.clarify===true,'a generic "you" opening the clause is unclear, and with no feeling of the writer\'s own it is material, got '+JSON.stringify([L.unclear,L.clarify]));
 const r=srcClarify({text:t,ledger:L,asked:[]});
 ok(r&&r.ok&&r.q==='You said “You feel useless”. '+SRC_FAMILY[0].q,'the family\'s own line, after the person\'s own stretch, passes all ten points, got '+JSON.stringify(r&&r.q)+' '+JSON.stringify(r&&r.fails));
 ok(!srcClarify({text:t,ledger:L,asked:[r.q]}).ok,'asked once in an entry: point 10 refuses it a second time');
 ok(!srcClarify({text:t,ledger:L,asked:[],passed:true}).ok,'and never after Move on');
 const own='I felt so afraid. You feel useless when nobody calls.', Lo=evLedger(own,[],{});
 ok(Lo.unclear.length===1&&Lo.clarify===false&&srcClarify({text:own,ledger:Lo})===null,'with a feeling of the writer\'s own in it, that is the thread, and Source AI does not ask about the unclear word');
 ok(evLedger('I was afraid all night.',[],{}).clarify===false&&evLedger('',[],{}).clarify===false&&srcClarify({text:'x',ledger:null})===null,'nothing unclear, nothing asked');
 ok(!vet(SRC_FAMILY[0].q,'I was afraid all night.',{cand:{family:'clarification',need:'unclear'}}).ok,'the family\'s line is still stopped everywhere else, point 10, as before');
 let asked=0; CORPUS.forEach(x=>{const Lx=evLedger(x,[],{}); if(Lx.clarify){asked++; if(Object.values(Lx.claims).some(c=>c.mentions>0))F++;}});
 console.log('  story bank lines and pairs where Source AI would ask whose a feeling is: '+asked+' of '+CORPUS.length);}

g('SK13b · "You are carrying that." is gone, the owner\'s casual ruling of 19 December');
{ok(typeof E.srcAck==='undefined'&&typeof E.SRC_ACK==='undefined','no line tells a person they are carrying something: a friend\'s noticing is never a claim about them');}

g('SK1b · a correction\'s own words are kept with the entry, now the privacy words say so (29 November)');
{const {evKept,EV_KEEP_FIX,blankProfile,saveProfile,validateProfile}=E;
 ok(EV_KEEP_FIX===true,'the flag is on');
 const t='I was afraid all night. I felt so guilty about it.', L=evLedger(t,[],{});
 const seat=Object.keys(L.claims).find(k=>L.claims[k].mentions>0);
 let vs=evVerdict([],seat,'fix','it is shame, not guilt').verdicts;
 ok(JSON.stringify(evKept(vs,L))===JSON.stringify([{seat:seat,v:'fix',fix:'it is shame, not guilt'}]),'Commit keeps the seat, the answer and the words, got '+JSON.stringify(evKept(vs,L)));
 ok(JSON.stringify(evKept([{seat:seat,v:'fix'}],L))===JSON.stringify([{seat:seat,v:'fix'}]),'a fix row from a draft written before this carries no words and is given none, never "undefined"');
 ok(JSON.stringify(evKept(evVerdict(vs,seat,'yes').verdicts,L))===JSON.stringify([{seat:seat,v:'yes'}]),'a later yes on the same seat wins and drops the words with the correction');
 const base=saveProfile(blankProfile('fixkeep')), now=new Date().toISOString();
 const rec=v=>{const x=JSON.parse(JSON.stringify(base)); x.story={entries:[{t:now,text:t,imprints:2,bands:{},verdicts:v}]}; return validateProfile(x);};
 const r=rec(evKept(vs,L));
 ok(r.ok&&r.profile.story.entries[0].verdicts[0].fix==='it is shame, not guilt','the boundary takes the words back exactly, errs '+JSON.stringify(r.errs||[]));
 const bad=rec([{seat:seat,v:'no',fix:'x'}]);
 ok(!bad.ok&&bad.errs.join(' ').indexOf('belongs only to a correction')>=0,'words on any answer but a correction are refused by name: '+(bad.errs||[]).join(' ').slice(0,100));
 const num=rec([{seat:seat,v:'fix',fix:7}]);
 ok(!num.ok,'and words that are not text are refused, never turned into text: '+(num.errs||[]).join(' ').slice(0,100));}

g('Reported yes/no question is observed text, not a self-report or denial');
{const cases=[
 [
  "They asked me if I felt worried.",
  [
   "worried"
  ],
  [],
  []
 ],
 [
  "They asked whether I was worried.",
  [
   "worried"
  ],
  [],
  []
 ],
 [
  "My sister asked me if I felt worried.",
  [
   "worried"
  ],
  [],
  []
 ],
 [
  "She asked me whether I was very angry.",
  [
   "angry"
  ],
  [],
  []
 ],
 [
  "They asked me if I felt grief.",
  [
   "grief"
  ],
  [],
  []
 ],
 [
  "They asked me if I was not worried.",
  [
   "worried"
  ],
  [],
  []
 ],
 [
  "They asked me if I felt worried, but I felt angry.",
  [
   "worried"
  ],
  [
   "solar"
  ],
  []
 ],
 [
  "They asked me if I felt worried and I said I was angry.",
  [
   "worried"
  ],
  [
   "solar"
  ],
  []
 ],
 [
  "They asked me if I felt worried. I felt worried.",
  [
   "worried"
  ],
  [
   "root"
  ],
  []
 ],
 [
  "I felt worried.",
  [],
  [
   "root"
  ],
  []
 ],
 [
  "She felt worried.",
  [],
  [],
  []
 ],
 [
  "I was not worried.",
  [],
  [],
  [
   "worried"
  ]
 ],
 [
  "They said I felt worried.",
  [],
  [
   "root"
  ],
  []
 ],
 [
  "They asked me to say I felt worried.",
  [],
  [
   "root"
  ],
  []
 ],
 [
  "They asked me if I felt worried, but I was not angry.",
  [
   "worried"
  ],
  [],
  [
   "angry"
  ]
 ],
 [
  "They asked me whether I felt worried. I was not worried.",
  [
   "worried"
  ],
  [],
  [
   "worried"
  ]
 ],
 [
  "My father died.",
  [],
  [
   "heart"
  ],
  []
 ],
 [
  "My boss humiliated me.",
  [],
  [
   "solar"
  ],
  []
 ]
];
 for(const [t,q,seat,den] of cases){
  const p=parseStory(t), m=marksOf(t,p), L=evLedger(t,[],{}), h=srcHear(t,null);
  const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const got={q:m.filter(x=>x.question).map(x=>t.slice(x.s,x.e)),
   ev:L.ev.filter(x=>x.src==='mark'&&x.question).map(x=>x.text),
   seat:h.seats.map(x=>x.seat).sort(), claims:Object.keys(L.claims).sort(),
   den:m.filter(x=>x.neg).map(x=>t.slice(x.s,x.e))};
  const held=m.filter(x=>x.question).every(x=>x.other&&!x.neg&&!x.unclear)&&L.ev.filter(x=>x.question).every(x=>x.said==='other'&&!x.unclear);
  const aside=E.asideSay(E.asideOf(t,p));
  ok(eq(got.q,q)&&eq(got.ev,q)&&eq(got.seat,seat)&&eq(got.claims,seat)&&eq(got.den,den)&&held&&(!q.length||aside.includes('reported question')),'reported question scope: '+JSON.stringify({t,got,q,seat,den,aside}));
 }}

g('CQX1 · correction precedence across entries: a no given in an earlier entry holds in this one (18 December)');
/* The gap the CQX review named, 17 December: srcVetLine read only the
   current entry's verdicts, so a model line could offer a seat the person
   had already said not me to in an earlier entry. The earlier entry is the
   committed shape, a seat key and an answer (evKept), and nothing of its
   text is read. */
{const t='I was so angry at work. I felt it in my diaphragm all day.';
 const line='My guess is it sits in your sternum.';
 const past=[{t:1,text:'I was angry at him.',bands:{solar:2},verdicts:[{seat:'solar',v:'no'}]}];
 const model=L=>E.srcVetLine(line,{kind:'model',text:t,last:t,ledger:L});
 /* known good first: with no history the line passes, and with the no given
    in this entry it is held, so the check can tell the two apart */
 ok(model(evLedger(t,[],{})).ok,'control: with no earlier no, the guess about a seat the person placed passes');
 ok(!model(evLedger(t,[],{verdicts:[{seat:'solar',v:'no'}]})).ok,'control: a no given in this entry holds the line');
 const L=evLedger(t,past,{});
 ok(L.claims.solar&&L.claims.solar.state==='rejected','an earlier entry\'s no carries onto this entry\'s claim at the same seat, got '+(L.claims.solar&&L.claims.solar.state));
 ok(!model(L).ok,'and the model line offering that seat again is held');
 ok(!model(evLedger(t,[],{past:past})).ok,'the carry reads o.past too, which needs no history grant: it can only ever silence');
 /* a later yes, in a later entry, outranks the earlier no: last one wins,
    across entries the same as inside one */
 const back=past.concat([{t:2,text:'I was angry again.',bands:{solar:1},verdicts:[{seat:'solar',v:'yes'}]}]);
 ok(evLedger(t,back,{}).claims.solar.state!=='rejected','a later entry\'s yes reopens the seat');
 ok(evLedger(t,past,{verdicts:[{seat:'solar',v:'yes'}]}).claims.solar.state==='confirmed','and a yes in this entry reopens it too');
 /* a correction carries the same way, and an unsure does not hold anything */
 ok(evLedger(t,[{t:1,bands:{solar:1},verdicts:[{seat:'solar',v:'fix',fix:'it was hunger'}]}],{}).claims.solar.state==='corrected','a correction carries as corrected');
 ok(EV_ENGINE.indexOf(evLedger(t,[{t:1,bands:{solar:1},verdicts:[{seat:'solar',v:'unsure'}]}],{}).claims.solar.state)>=0,'an unsure is not carried: the claim keeps an engine state');
 /* the carry never invents a claim, and is never kept a second time */
 const L2=evLedger(t,[{t:1,bands:{throat:1},verdicts:[{seat:'throat',v:'no'}]}],{});
 ok(!L2.claims.throat,'a no about a seat this entry never heard adds no claim');
 ok(E.evKept([],L).length===0,'Commit keeps only this entry\'s own answers, never the carried one');
 ok(L.claims.solar.carried==='no'&&L.verdicts.length===0,'the carried no is marked as carried and is not a verdict of this entry');
 /* the flag: either scope is one switch */
 ok(E.EV_CORRECTION_SCOPE==='seat','the scope defaults to seat, the flagged pick');
 ok(JSON.stringify(E.evCarried(past))==='{"solar":"no"}','evCarried reads the last answer at each seat');}

g('CQX2 · the widened gate: a place the model says is read against the ledger claim at that seat, by its id (18 December)');
/* What item 1 left open, measured before this was written: srcVetLine reads
   a line with no claim named against every claim and passes if any one
   carries it, so with the solar seat rejected and the heart placed and
   live, "My guess is it sits in your sternum." passed on the heart's
   strength, and "Maybe it sits in your throat." passed with no throat claim
   at all. Each place the line says, that the person did not, is mapped to
   its seat and the ledger's id for that seat, and only that claim may
   carry it. */
{const t='I was so angry at work. I felt it in my diaphragm. Then I was sad and my chest ached.';
 const past=[{t:1,text:'x',bands:{solar:2},verdicts:[{seat:'solar',v:'no'}]}];
 const L=evLedger(t,past,{}), L0=evLedger(t,[],{});
 const m=(s,LL)=>E.srcVetLine(s,{kind:'model',text:t,last:t,ledger:LL||L});
 ok(L.claims.solar.state==='rejected'&&L.claims.heart.placed&&L.claims.heart.state==='candidate','the case: solar rejected and placed, heart placed and live');
 /* known good first */
 ok(m('My guess is it sits around your heart.').ok,'control: a guess at the live, placed seat passes');
 ok(m('My guess is it sits in your sternum.',L0).ok,'control: with no earlier no, the sternum guess at the placed solar seat passes');
 const r=m('My guess is it sits in your sternum.');
 ok(!r.ok&&r.fails.some(f=>f.n===7&&/seat:solar/.test(f.why)),'a guess at the rejected seat is held at point 7, by the ledger id, even with another seat live: '+JSON.stringify(r.fails));
 ok(r.reasons.indexOf('unsupported_claim')>=0,'and it reads as an unsupported claim, the claim tier');
 const th=m('Maybe it sits in your throat.');
 ok(!th.ok&&th.fails.some(f=>f.n===7&&/throat/.test(f.why)),'a place at a seat the ledger holds no claim for is held: '+JSON.stringify(th.fails));
 const map=E.srcLineClaims('My guess is it sits in your sternum, or around your heart.',{text:t,ledger:L});
 ok(JSON.stringify(map.map(x=>[x.w,x.id,x.ok]))==='[["sternum","seat:solar",false],["heart","seat:heart",true]]',
  'srcLineClaims maps each unsaid place to the ledger id at its seat, got '+JSON.stringify(map));
 ok(E.srcLineClaims('Your diaphragm and your chest.',{text:t,ledger:L}).length===0,'the person\'s own place words are theirs to have said back, and map nothing');
 /* the claims envelope reads the same door: a personal claim that places
    the rejected seat is held, cited turn and all */
 const scope={claimsRevision:E.SRC_TALK_CLAIMS_REVISION,turnId:'turn-1-1',evidence:['u']};
 const J=(line,claims)=>({claimsRevision:scope.claimsRevision,turnId:scope.turnId,claims:claims,line:line});
 const said='I felt it in my diaphragm all day.';
 const env=J('It sits at your sternum.',[{type:'personal',text:'It sits at your sternum.',evidence:['u']}]);
 ok(E.srcClaimsVerdict(env,scope,[said],{past:past})==='unsupported_claim','a personal claim at the seat rejected in an earlier entry is held in the envelope');
 /* device lines keep their own door: the composer names its claim */
 ok(E.srcVetLine('My guess is it sits in your sternum.',{kind:'talk',text:t,last:t,ledger:L0}).ok===m('My guess is it sits in your sternum.',L0).ok,'talk lines are read as before');}

console.log('\n===== '+P+' passed, '+F+' failed =====');
process.exit(F?1:0);
