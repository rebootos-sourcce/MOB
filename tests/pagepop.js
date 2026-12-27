/* THE PAGE POP-UPS' OWN GATE, 25 December, rewritten 26 December for the card
   that asks (ui/pagepop.js, version A, his pick). "It looks like a 1990s
   Microsoft image... It feels like no one asked me any questions." and "the
   artwork needs to be more around."

   Real Chromium at 1600, 1440 and 390: every page on the bar, plus Quick and
   Games, opens one card on the first visit each time the app opens, until
   turned off for that page. The card is the page's own art in one dark round
   instrument, the name, one question, up to four answers and Start, on one
   middle line with nothing else printed. EVERY answer is pressed and Start is
   pressed on it, and the thing it promised is looked for on the page. Story has
   no card and says its line aloud; X, Escape and Start close it; the top bar
   circle brings it back and Show me opens the screen guide; the Screen guides
   switch turns it all off; Settings lists a switch a page; it never opens over
   a release, safety text, the microphone, a sheet or the first tutorial.

   WHAT THE REWRITE REPLACED, so nobody reads a removed check as a lost one:
   the old card copied the live page and put three lettered marks on the copy,
   and most checks here measured that copy (marks on words, crossing lines,
   bands, the worked example's tag). That card no longer exists. Every check on
   behavior that survived it is kept.
   SHOTS=dir writes one picture per page and width. */
const {chromium}=require('playwright');
const path=require('path');
const APP=path.resolve(process.env.ATUNED_FILE||'source.html');
let pass=0, fail=0;
const ok=(c,m)=>{ if(c)pass++; else{fail++; console.log('  FAIL '+m);} };
const booted=p=>p.waitForFunction(()=>typeof isBooted==='function'&&isBooted(),null,{timeout:30000});
const PAGES=['journal','avatar','quest','quickpg','field','emap','cone','rit','know','sum','iqp','ana','ach','prac','games','jrny'];
const TABOF={journal:'REFLECT',avatar:'INTAKE',quest:'INTAKE',quickpg:'QUICK',field:'FIELD',emap:'ENERGY',cone:'COMPASS',rit:'RITUAL',know:'KNOW',sum:'SUMMARY',iqp:'QUESTIONS',ana:'ANALYTICS',ach:'ACHIEVE',prac:'PRACTITIONER',games:'GAMES',jrny:'JOURNEY'};
/* what Start must have done, per page and answer, read off the page under the
   card. Where an entry is missing, the answer's own report is the check: it
   returns false when there was nothing to land on */
const DID={
 journal:[()=>/j3line|sttype/.test(document.activeElement.id)],
 avatar:[()=>AV.sub==='becoming',()=>AV.sub==='becoming',()=>AV.sub==='purpose',()=>AV.sub==='quest'],
 /* each answer is a length the Quick page offers, and Start leaves that one set */
 quickpg:[0,1,2,4].map(i=>new Function('return document.activeElement.id==="qpg-text"&&QPG.total===REL_DOSES['+i+']&&document.querySelector("#qpg-stops [aria-checked=true]").textContent===String(qpgMin(QPG.total))')),
 field:[0,1,2].map(()=>()=>document.getElementById('rpanel').textContent.trim().length>20),
 emap:['head','neck','chest','belly'].map(k=>new Function('return !!document.querySelector(\'.bm-pt.on[data-bmpart="'+k+'"]\')')),
 rit:[()=>!!document.querySelector('.r9-pop')],
 know:[0,1,2,3].map(()=>()=>!!document.querySelector('#kbxl .kbx-sh[aria-expanded="true"]')),
 /* the journey named is the one on the player */
 jrny:['sleep','anxious','calm','work'].map(k=>new Function('return MEDV.view==="play"&&MEDV.cur&&MEDV.cur.id==="'+k+'"')),
 games:[()=>document.querySelectorAll('#games .gm-card').length>0,()=>document.querySelectorAll('#games .gm-card, #games .mt-card').length>0]};
async function show(p,g){
 await p.evaluate(async([g,t])=>{ const w=ms=>new Promise(r=>setTimeout(r,ms));
  if(typeof MEDP!=='undefined'){ if(MEDP.on)medStop(); MEDV.care=null; MEDV.view='home'; MEDV.cur=null; }
  if(PP.open)pagePopClose(false); if(RUN.open)relClose(); if(GD.open)guideShut();
  if(typeof RIT9!=='undefined'&&RIT9.pop){ const x=document.getElementById('rit9pop'); if(x)x.remove(); RIT9.pop=null; }
  if(t==='INTAKE'){ AV.sub='becoming'; AV.face='story'; }
  setTab(TAB[t]); render();
  if(g==='quest'){ AV.sub='quest'; renderAvatar('centre'); renderAvatar(); }
  await w(350); pagePopOpen(true); },[g,TABOF[g]]);
 await p.waitForTimeout(250); await rest(p); }
/* the card rises in since 27 December, so it is measured once it has arrived */
const rest=p=>p.evaluate(()=>Promise.all(document.getAnimations()
 .filter(a=>a.effect&&a.effect.target&&a.effect.target.closest&&a.effect.target.closest('#pgpop')&&a.transitionProperty==='translate')
 .map(a=>a.finished.catch(()=>{}))));
const keeps=p=>p.evaluate(()=>JSON.stringify([S.charge,S.law,S.doms,S.arcs,(CURP.rituals||[]).length,((CURP.story||{}).entries||[]).length,CURP.purpose]));
/* every card, every answer, on one record */
async function cards(p,W,H,who){
 for(const g of PAGES){
  const nm=who+' '+g;
  await show(p,g);
  const o=await p.evaluate(()=>{ const c=document.querySelector('#pgpop .pp-card'); if(!c)return null;
   const R=e=>e.getBoundingClientRect(), r=R(c), mid=e=>{const b=R(e); return b.left+b.width/2-(r.left+r.width/2);};
   const picks=[...c.querySelectorAll('[data-ppq]')], art=c.querySelector('.ppa'), cv=c.querySelector('canvas.pp-art'), k=ppPage(PP.key), W=ppCard(k);
   let lit=0; if(cv){ const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data; for(let i=3;i<d.length;i+=64)if(d[i]>0)lit++; }
   const gaps=picks.slice(1).map((e,i)=>Math.round(R(e).left-R(picks[i]).right));
   const tool=[...c.querySelectorAll('.pp-ft button')];
   return {k, name:c.querySelector('h2').textContent, want:W.nm, q:c.querySelector('.pp-ask').textContent, asks:c.querySelectorAll('.pp-ask').length, ok:[...c.querySelectorAll('.pp-ok')].map(e=>e.textContent).join(),
    n:picks.length, names:picks.map(e=>e.textContent.trim()), tips:picks.every((e,i)=>e.getAttribute('data-tip')===W.picks[i][1]), size:picks.every(e=>R(e).width>=44&&R(e).height>=44),
    marks:picks.every(e=>!!e.querySelector('i.pp-seat, i svg path, i svg circle')), gaps, widths:picks.map(e=>Math.round(R(e).width)),
    mids:['.pp-stage','h2','.pp-ask','.pp-picks','.pp-ok'].map(q=>Math.abs(mid(c.querySelector(q)))), art:art?[...art.querySelectorAll('g[data-g]')].map(e=>+e.getAttribute('data-g')).join():null, lit, body:!!W.body,
    why:c.querySelector('.pp-stage').getAttribute('data-tip')===PP_PAGES[k].why&&PP_PAGES[k].why.length>40, stage:[R(c.querySelector('.pp-stage')).width,R(c.querySelector('.pp-stage')).height],
    over:c.scrollHeight-c.clientHeight, side:c.scrollWidth-c.clientWidth, inside:r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight, mx:r.left-(innerWidth-r.right), my:r.top-(innerHeight-r.bottom),
    x:R(c.querySelector('.pp-x')).height, tools:tool.map(e=>[e.getAttribute('aria-label'),e.getAttribute('data-tip-k'),!!e.getAttribute('data-tip'),R(e).height]),
    text:c.textContent, words:c.innerText.split(/\s+/).filter(Boolean).length, bank:!!c.querySelector('.pp-bank')}; });
  ok(!!o, nm+': the card opens'); if(!o)continue;
  ok(o.k===g&&o.name===o.want, nm+': its own name, '+o.name);
  ok(o.asks===1&&/\?$/.test(o.q), nm+': one question, '+o.q);
  ok(o.ok==='Start', nm+': one Start');
  ok(o.n>=1&&o.n<=4&&o.marks&&o.size, nm+': up to four answers, each a ring with a mark, 44 px '+JSON.stringify(o.names));
  ok(o.tips, nm+': each answer carries its meaning behind hover, hold and focus');
  if(g==='quickpg')ok(await p.evaluate(n=>{const m=REL_DOSES.map(d=>qpgMin(d)+' min'); return n.join()===m.slice(0,3).concat(m[m.length-1]).join();},o.names), nm+': the answers are the release lengths '+JSON.stringify(o.names));
  ok(o.gaps.every(x=>Math.abs(x-o.gaps[0])<=1)&&o.widths.every(x=>Math.abs(x-o.widths[0])<=1), nm+': the answers are evenly spaced '+JSON.stringify([o.gaps,o.widths]));
  ok(o.mids.every(x=>x<1.5), nm+': art, name, question, answers and Start on one middle line '+JSON.stringify(o.mids));
  ok(o.body?o.lit>50:o.art===o.names.map((x,i)=>i).join()||(g==='quickpg'||o.art!==null&&o.art.split(',').length>=o.n), nm+': its own art, a part for each answer '+JSON.stringify([o.art,o.lit]));
  ok(o.why, nm+': the longer words are behind the art');
  ok(o.stage[0]>=180&&Math.abs(o.stage[0]-o.stage[1])<1, nm+': one round instrument '+JSON.stringify(o.stage));
  ok(o.over<2&&o.side<2&&o.inside, nm+': fits the screen, nothing scrolls '+JSON.stringify([o.over,o.side]));
  ok(Math.abs(o.mx)<2&&Math.abs(o.my)<2, nm+': centered');
  ok(o.x>=44&&o.tools.every(t=>t[0]&&t[0]===t[1]&&t[2]&&t[3]>=44), nm+': the corner symbols are named for a screen reader and for a hold, 44 px '+JSON.stringify(o.tools));
  ok(o.words<=(o.bank?45:30), nm+': few words on it, '+o.words);
  ok(!/\u2014|not a doctor|most people|pluck|practis|centre|colour/i.test(o.text), nm+': no em dash, no doctor words, American spelling');
  if(process.env.SHOTS&&(who==='filled'||W===1440))await p.screenshot({path:path.join(process.env.SHOTS,'pagepop-'+g+'-'+W+'.png')});
  for(let i=0;i<o.n;i++){
   const an=nm+' / '+o.names[i];
   if(i)await show(p,g);
   const before=await keeps(p);
   const s=await p.evaluate(i=>{ const b=[...document.querySelectorAll('#pgpop [data-ppq]')]; if(!b[i])return null; b[i].click();
     const art=document.querySelector('#pgpop .ppa'), pick=PP.pick;
     return {on:b.map(e=>e.getAttribute('aria-pressed')==='true'?1:0).join(''), line:document.querySelector('#pgpop .pp-ask').textContent===pick[1],
      art:!art||[...art.querySelectorAll('g.lit')].every(e=>+e.getAttribute('data-g')===i)&&(art.querySelectorAll('g.lit').length>=1)}; },i);
   ok(!!s&&s.on===o.names.map((x,j)=>j===i?1:0).join('')&&s.line, an+': pressed, only that one, and the line answers');
   ok(!!s&&s.art, an+': its own part of the art lights');
   const did=await p.evaluate(async()=>{ const pick=PP.pick, was=pick[3]; let ret=null; pick[3]=function(){ ret=was(); return ret; };
     document.querySelector('#pgpop .pp-ok').click(); pick[3]=was; const shut=!document.getElementById('pgpop'), seen=!!PP.mem[ppPage(PP.key)];
     await new Promise(r=>setTimeout(r,350)); return {ret,shut,seen}; });
   ok(did.shut&&did.seen, an+': Start puts the card away, seen');
   const chk=DID[g]&&DID[g][i];
   /* a worked example has no quest of its own to size, and says so on the card it lands on */
   ok(did.ret===true&&(!chk||who!=='filled'||await p.evaluate(chk)), an+': and Start goes where the answer said '+JSON.stringify(did));
   ok(before===await keeps(p), an+': nothing the person keeps changed'); }
  await p.evaluate(()=>{ if(RUN.open)relClose(); if(typeof RIT9!=='undefined'&&RIT9.pop){ const x=document.getElementById('rit9pop'); if(x)x.remove(); RIT9.pop=null; } }); }
 /* Start with nothing picked does what the old button did: it puts the card away */
 await show(p,'field');
 const tab=await p.evaluate(()=>S.tab);
 await p.click('#pgpop [data-ppok]'); await p.waitForTimeout(200);
 ok(await p.evaluate(t=>!document.getElementById('pgpop')&&S.tab===t,tab), who+': Start with nothing picked only closes'); }
/* a finger held on a corner symbol says its name, and a tap still acts */
async function held(b,errs){
 const n=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true}), q=await n.newPage(); q.on('pageerror',e=>errs.push(String(e.message)));
 await q.goto('file://'+APP+'?dev=1'); await booted(q); await q.evaluate(()=>loadP(3));
 const cdp=await n.newCDPSession(q);
 for(const [sel,name] of [['[data-ppoff]','Turn off for this page'],['[data-ppshow]','Show me']]){
  await show(q,'field');
  const at=await q.evaluate(s=>{const r=document.querySelector('#pgpop '+s).getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2};},sel);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[at]}); await q.waitForTimeout(1900);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]}); await q.waitForTimeout(400);
  const t=await q.evaluate(()=>{const e=document.getElementById('tip'); return {say:e&&e.classList.contains('on')?e.textContent:'', up:!!document.getElementById('pgpop'), on:pagePopOn('field')};});
  ok(t.say.indexOf(name)>=0&&t.up&&t.on, 'phone: held, '+name+' says its name and does not act '+JSON.stringify(t)); }
 await n.close(); }
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 /* WIDTHS=1440 runs one width alone, so the three can run side by side; unset it runs all three */
 for(const [W,H] of [[1600,1000],[1440,900],[390,844]].filter(x=>!process.env.WIDTHS||process.env.WIDTHS.split(',').includes(String(x[0])))){
  console.log('\n=== '+W+' ===');
  const cx=await b.newContext({viewport:{width:W,height:H}});
  const p=await cx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e.message)));
  const wait=ms=>p.waitForTimeout(ms);
  const up=()=>p.evaluate(()=>!!document.getElementById('pgpop'));
  const go=async k=>{ await p.evaluate(k=>{ setTab(k); render(); },k); await wait(1000); };
  /* the quiet way in the other gates use: under dev=1 alone, no card */
  await p.goto('file://'+APP+'?dev=1'); await booted(p); await p.evaluate(()=>loadP(3));
  await go(2); ok(!(await up()), 'dev=1 without pops=1 opens no card');
  await p.goto('file://'+APP+'?dev=1&pops=1'); await booted(p);
  ok(await p.evaluate(()=>typeof pagePopSeenAll==='function'), 'pagePopSeenAll exists');
  if(!(await p.evaluate(()=>typeof pagePopSeenAll==='function'))){ await cx.close(); continue; }
  await p.evaluate(()=>{ loadP(3); });
  await wait(1000);
  if(await up())await p.click('#pgpop [data-ppok]');
  const fresh=()=>p.evaluate(()=>{ devSet('pagepopoff',{}); PP.mem={}; PP.off={}; });
  const shut=async()=>{ if(await up())await p.click('#pgpop [data-ppok]'); };
  const away=async()=>{ await p.evaluate(()=>{ setTab(TAB.SETTINGS); render(); }); await wait(300); };
  await fresh();
  const pages=await p.evaluate(()=>TABDEF.filter(d=>d.k!==TAB.REFLECT&&d.k!==TAB.IMPRINTS).map(d=>[d.k,d.nm])
   .concat([[TAB.REFLECT,'Journal'],[TAB.QUICK,'Quick'],[TAB.GAMES,'Games']]));
  await away(); await wait(600);
  ok(!(await up()), 'Settings has no card');
  const still=()=>p.evaluate(()=>['.top','#stage','#cv','#srcface','#lcol','#rcol'].map(q=>{const e=document.querySelector(q); if(!e)return ''; const r=e.getBoundingClientRect(); return [r.x,r.y,r.width,r.height].map(Math.round).join();}).join('|'));
  let how=0;
  for(const [k,nm] of pages){
   await go(k);
   /* Story: no text ever pops up there. The circle says the line aloud */
   if(nm==='Story'){ ok(!(await up()), 'Story: the first visit opens nothing');
    await p.evaluate(()=>{ window.__said=[]; window.__spk=stSrcSpeak; stSrcSpeak=function(l){ __said.push(l); }; });
    await p.evaluate(()=>document.getElementById('guidebtn').click()); await wait(500);
    const said=await p.evaluate(()=>{ stSrcSpeak=__spk; return {s:__said, gd:GD.open, ok:__said.length===1&&srcLineOk(__said[0],{kind:'reading'})}; });
    ok(!(await up())&&!said.gd&&said.ok&&/^Hey\. You have won that argument.*What.s going on\?$/.test(said.s[0]||''), 'Story: the circle says the opening line and puts no card up '+JSON.stringify(said));
    continue; }
   const shown=await up(); ok(shown, nm+': first visit opens its card');
   if(!shown)continue;
   const a=await still();
   const way=how++%3;
   if(way===0)await p.click('#pgpop [data-ppok]'); else if(way===1)await p.click('#pgpop .pp-x'); else await p.keyboard.press('Escape');
   await wait(400);
   ok(!(await up()), nm+': '+['Start','X','Escape'][way]+' closes it');
   ok(a===(await still()), nm+': nothing behind moved');
   await away(); await go(k); ok(!(await up()), nm+': a second visit opens nothing');}
  await go(15); ok(!(await up()), 'the Journal and Imprints are one entry');
  /* each time the app is opened, until turned off for that page */
  await p.reload(); await booted(p); await p.evaluate(()=>loadP(3)); await wait(900); await shut(); await away(); await p.evaluate(()=>{ PP.mem={}; }); await go(2);
  ok(await up(), 'it comes again the next time the app is opened');
  await p.click('#pgpop [data-ppoff]'); await wait(300);
  ok(!(await up()), 'Turn off for this page closes it');
  await p.reload(); await booted(p); await p.evaluate(()=>loadP(3)); await wait(900); await shut(); await away(); await go(2);
  ok(!(await up()), 'turned off stays off after a reload');
  await go(3); ok(await up(), 'another page still has its card'); await shut();
  /* the settings list */
  await away();
  await p.evaluate(()=>{ setTab(TAB.SETTINGS); render(); }); await wait(300);
  await p.click('#profbtn'); await wait(300); await p.click('[data-pms="display"]'); await wait(600);
  ok(await p.evaluate(()=>!document.getElementById('acpp-story')), 'no switch for Story, which has no card');
  const list=await p.evaluate(()=>Object.keys(PP_PAGES).filter(g=>g!=='story').map(g=>{const e=document.getElementById('acpp-'+g); return e?e.getAttribute('aria-checked'):null;}));
  ok(list.every(x=>x!==null)&&list.filter(x=>x==='false').length===1, 'Settings lists a switch a page, one off '+JSON.stringify(list));
  ok(await p.evaluate(()=>!!document.getElementById('acguides')), 'and the one switch for all of them');
  if(process.env.SHOTS){ await p.evaluate(()=>document.getElementById('acguides').scrollIntoView({block:'start'})); await wait(300);
   await p.screenshot({path:path.join(process.env.SHOTS,'pagepop-settings-'+W+'.png')}); }
  await p.click('#acpp-field'); await wait(300);
  ok(await p.evaluate(()=>pagePopOn('field')&&document.getElementById('acpp-field').getAttribute('aria-checked')==='true'), 'the switch turns the page back on');
  await go(2); ok(await up(), 'and its card comes back');
  await shut();
  /* the circle brings it back, and Show me opens the screen guide */
  await p.evaluate(()=>document.getElementById('guidebtn').click()); await wait(400);
  ok(await up(), 'the top bar circle brings the card back');
  await p.click('#pgpop [data-ppshow]'); await wait(400);
  ok(!(await up())&&await p.evaluate(()=>GD.open), 'Show me shuts the card and opens the screen guide');
  await p.keyboard.press('Escape'); await wait(200);
  /* never over */
  const holds=[['a release','RUN.open=true','RUN.open=false'],['safety text','STV.safeSaid=true','STV.safeSaid=false'],
   ['SeaQ listening','ST_LISTEN=true','ST_LISTEN=false'],['SeaQ speaking','SRC_VOICE.el=new Audio()','SRC_VOICE.el=null'],
   ['the tutorial','TUT.open=true','TUT.open=false'],['sign in','LOGIN.open=true','LOGIN.open=false'],
   ['a sheet',"document.getElementById('sheet').hidden=false","document.getElementById('sheet').hidden=true"]];
  for(const [nm,on,off] of holds){
   await away(); await fresh(); await p.evaluate(on); await go(8);
   ok(!(await up()), 'never over '+nm);
   await p.evaluate(off); await away(); await go(8); ok(await up(), 'after '+nm+' it comes on a later visit');
   await shut();}
  await away(); await fresh(); await go(8);
  if(await up()){ await p.evaluate('ST_LISTEN=true'); await wait(900);
   ok(!(await up())&&!(await p.evaluate(()=>PP.mem.cone)), 'the microphone opening takes the card down, unseen'); await p.evaluate('ST_LISTEN=false'); }
  else ok(false,'no card to interrupt');
  await away(); await fresh(); await p.evaluate(()=>pagePopSeenAll()); await go(8);
  ok(!(await up()), 'pagePopSeenAll: no card anywhere');
  await away(); await fresh(); await p.evaluate(()=>guideSwitch(false)); await go(8);
  ok(!(await up()), 'Screen guides off: no card');
  await p.evaluate(()=>guideSwitch(true));
  await p.emulateMedia({reducedMotion:'reduce'}); await away(); await go(3);
  ok(await up()&&await p.evaluate(()=>getComputedStyle(document.getElementById('pgpop')).transitionDuration)==='0s', 'reduced motion: no transition');
  await p.emulateMedia({reducedMotion:'no-preference'});
  /* Talk opens short; the Story words are behind the guide button, 26 December */
  const hello=await p.evaluate(()=>{ try{
    setTab(TAB.STORY); render(); const real=stSrcSpeak; let said=''; stSrcSpeak=l=>{said=l;};
    const took=ppStorySay(); stSrcSpeak=real;
    return {said,took,ok:srcLineOk(said,{kind:'reading'}),asks:/ppStorySay\(|ppHello\(|PP_PAGES\./.test(String(stMic)),open:srcOpen()}; }catch(e){ return {err:e.message}; }});
  ok(hello.took&&/You have won/.test(hello.said), 'the guide button says the Story words '+JSON.stringify(hello));
  ok(hello.ok, 'and the line passes the line check');
  ok(hello.asks===false, 'the first press of Talk does not say them');
  ok(!!hello.open&&hello.open.length<=50&&/\?$/.test(hello.open), 'it opens with one short line that ends in the question');
  /* SAY BANK, 25 December, "that should also be added to the pop up". On the
     release's own cards (Quick's page card, and the release's first card),
     never on a page card with no release in sight, and never a word nobody is
     hearing */
  const tail=' if you feel strong resistance and want to keep it in rotation.';
  const line=async(k,set)=>{ await p.evaluate(([k,set])=>{ window.SpeechRecognition=window.SpeechRecognition||function(){this.start=this.stop=this.abort=function(){};};
     devSet('pagepopoff',{}); PP.mem={}; PP.off={}; pagePopClose(true); CURP.demo=false; CURP.ui.voice=true; if(set)eval(set); setTab(TAB[k]); render(); pagePopOpen(true); },[k,set||'']);
    await wait(500); const t=await p.evaluate(()=>{ const e=document.querySelector('#pgpop .pp-bank'); return e?e.textContent:''; }); await shut(); return t; };
  const mine=await p.evaluate(()=>{ const id=CURP.id; return id; });
  await p.evaluate(()=>{ showOnly=function(){return false;}; });
  for(const k of ['QUICK']){
   ok(await line(k)==='Say bank'+tail, k+': the card says Say bank');
   ok(await line(k,'CURP.ui.voice=false')==='Tap the line'+tail, k+': Voice off, the card says tap');
   ok(await line(k,'REL_LV.denied=true')==='Tap the line'+tail, k+': a refused microphone, the card says tap');
   await p.evaluate(()=>{REL_LV.denied=false;});}
  ok(await line('REFLECT')==='', 'the Journal card does not offer it, with no release in sight');
  ok(await line('ENERGY')==='', 'the Body card does not offer it');
  ok(await line('RITUAL')==='', 'the Ritual card does not offer it');
  const first=async set=>p.evaluate(set=>{ CURP.ui.voice=true; REL_LV.denied=false; if(set)eval(set); setTab(TAB.FIELD); render(); relOpen(NODES.slice(0,40).map(n=>n.i));
     const e=document.querySelector('#rel .rel-bankline'), r=e&&e.getBoundingClientRect(), d=document.querySelector('#rel .rel-wd'), l=document.querySelector('#rel .rel-rd');
     const o={ph:RUN.phase, t:e?e.textContent:'', clear:!!(r&&r.height&&r.top>=l.getBoundingClientRect().bottom&&(!d||r.bottom<=d.getBoundingClientRect().top)), at:r&&[r.top,r.bottom,l.getBoundingClientRect().bottom,d&&d.getBoundingClientRect().top]}; relClose(); REL_LV.denied=false; CURP.ui.voice=true; return o; },set||'');
  { const a=await first(), v=await first('CURP.ui.voice=false'), d=await first('REL_LV.denied=true');
    ok(a.ph==='welcome'&&a.t==='In a release, say bank'+tail, 'the release\u2019s first card says it, where it is used '+JSON.stringify(a));
    ok(a.clear, 'under the four lines and over the dial, covering neither '+JSON.stringify(a.at));
    await p.evaluate(()=>{ setTab(TAB.FIELD); render(); relOpen(NODES.slice(0,40).map(n=>n.i)); });
    await wait(600);
    const at=await p.evaluate(()=>{ const c=document.querySelector('#rel .rel-scroll'); if(c){ c.style.scrollBehavior='auto'; c.scrollTop=c.scrollHeight; }
      const r=document.querySelector('#rel .rel-bankline').getBoundingClientRect(), b=document.getElementById('relbegin').getBoundingClientRect(); return [r.top,r.bottom,b.top]; });
    ok(at[0]>0&&at[1]<=at[2], 'and Begin does not lie over it '+JSON.stringify(at));
    await p.evaluate(()=>relClose());
    ok(v.t==='In a release, tap the line'+tail, 'Voice off, the release card says tap '+v.t);
    ok(d.t==='In a release, tap the line'+tail, 'a refused microphone, the release card says tap '+d.t); }
  /* and the word is heard: a run that is reading a line, the word handed to the
     run's own ear, one mark in the bank pile and the bank sound */
  await p.evaluate(()=>{ CURP.ui.voice=true; setTab(TAB.FIELD); render(); });
  await p.mouse.click(5,5);
  const got=await p.evaluate(()=>{ relOpen(relRerunPick().slice(0,2)); if(!RUN.plan.length)relOpen(NODES.slice(0,40).map(n=>n.i)); relBegin();
    RUN.phase='run'; RUN.idx=0; RUN.pass=0; relStep(); REL_LV.cur={rid:RUN.id,idx:0,pass:0,at:-1e9,text:'a line'}; REL_LV.prev=null;
    const open=RUN.open&&Object.keys(RUN.heavy).length===0; SFX_ROW=null; relLvHeard('Bank.',0.95);
    const r={open, mark:RUN.heavy['0:0']||'', sound:SFX_ROW&&SFX_ROW.k}; relClose(); return r; });
  ok(got.open&&got.mark==='bank', 'bank said during a run marks the line '+JSON.stringify(got));
  ok(got.sound==='bank', 'and the bank sound answers it '+JSON.stringify(got));
  { await fresh(); await p.evaluate(()=>loadP(3)); await go(3); if(!(await up()))await p.evaluate(()=>pagePopOpen(true));
    await wait(300); const two=[await p.evaluate(()=>PP.raf)];
    await p.evaluate(()=>pagePopClose(true)); await wait(400); two.push(await p.evaluate(()=>PP.raf));
    ok(two[0]>0&&two[1]===0, 'the Body art draws while the card is up and not once after '+JSON.stringify(two)); }
  /* every card and every answer */
  { await fresh(); const n=await b.newContext({viewport:{width:W,height:H}}), q=await n.newPage(); q.on('pageerror',e=>errs.push(String(e.message)));
    await q.goto('file://'+APP+'?dev=1'); await booted(q); /* one record a width, or the walk outruns the job's clock: a new record at 1440, a filled one at 1600 and 390 */
    if(W===1440)await cards(q,W,H,'new'); else { await q.evaluate(()=>loadP(3)); await cards(q,W,H,'filled'); }
    await n.close(); }
  /* "press one that holds stress": on a phone the block is a few pixels wide
     under the seats' and fetters' dots, and the press takes it all the same */
  if(W<600){ await fresh(); await p.evaluate(()=>loadP(3)); await go(2); await shut(); await wait(800);
    const r=await p.evaluate(()=>HIT.filter(h=>h.k==='node'&&h.n.sq>=1).map(h=>{ const a=(h.a0+h.a1)/2, m=(h.r0+h.r1)/2, t=hitTest(h.cx+Math.cos(a)*m,h.cy+Math.sin(a)*m); return !!t&&t.k==='node'&&t.n===h.n; }));
    ok(r.length>0&&r.every(Boolean), 'a press on a block holding stress picks that block, all '+r.length+' of them: missed '+r.filter(x=>!x).length); }
  { const n=await b.newContext({viewport:{width:W,height:H},reducedMotion:'reduce'}), q=await n.newPage(); q.on('pageerror',e=>errs.push(String(e.message)));
    await q.goto('file://'+APP+'?dev=1'); await booted(q);
    for(const g of ['field','emap']){ await show(q,g);
     const o=await q.evaluate(()=>({raf:PP.raf, anim:[...document.querySelectorAll('#pgpop .ppa [pathLength]')].map(e=>getComputedStyle(e).animationName).filter(x=>x!=='none').length, move:getComputedStyle(document.getElementById('pgpop')).transitionDuration}));
     ok(!o.raf&&o.anim===0&&o.move==='0s', 'reduced motion, '+g+': the card is simply there, nothing draws on '+JSON.stringify(o)); }
    await n.close(); }
  if(W<600)await held(b,errs);
  ok(errs.length===0, 'no page errors'+(errs.length?': '+errs.join(' | '):''));
  await cx.close();}
 await b.close();
 console.log('\n===== '+pass+' passed, '+fail+' failed =====');
 process.exit(fail?1:0);})();
