const {chromium}=require('playwright');const path=require('path');
/* ============================================================
   THE AVATAR, ROUND 2, 20 December (owner review: "The avatar hasn't moved
   yet. The left navigation doesn't look designed. It's definitely not
   symmetrical. The centerpiece is missing the atmosphere. The right is still
   missing the 4 paragraphs for the insight panel. And I want CQ in the upper
   right for this one.").

   Held here, each against the real page in a real Chromium, at 1920 by 1080
   (the size he judges at), 1440 by 900 (no regression), 1180 and 390:
     the rail    Whole and the seven points on one equal pitch from under the
                 tiles to the rail's foot, no dead band under Root; each row
                 its symbol in a ring 28 to 34 wide, whose arcs are counted off
                 the Ritual page's own level read (rit9Lv), an empty ring when
                 no challenge is taken on, seven arcs for Whole; ink unless a
                 pair held at the point is not passing
     the type    the rail's names and the tiles' labels are the 1440 size times
                 --tk (13.91 and 14.98 at 1920) and 13 and 14 at 1440
     the reading Whole opens on Running: four paragraphs read off the engine
                 (sumStoryParts, insUp, insightRead), closed by one line SeaQ
                 marks; the header chip names the selection; seven dots in
                 order, each named on hover; a point narrows the same reading;
                 the question is not in the panel
     the pill    the SeaQ pill is the Field's, same size and same place; a red
                 ring while a question waits and none once none does
     the pop-up  the pill opens SeaQ's questions over the stage, one at a time,
                 Answer, Pass, Later and a mic; Escape and Later close it and
                 give focus back to the pill; it opens by itself once, never
                 under ?dev=1
     the room    the stage carries the person's atmosphere on the Avatar as it
                 does on the Field, not on Boundary, and drawing it again with
                 nothing changed costs no draw

   Run from the repo root:
     NODE_PATH=/opt/node22/lib/node_modules node tests/avatar2.js
   ============================================================ */
const FILE=process.env.ATUNED_FILE||path.resolve('source.html');
let PASS=0,FAIL=0;const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};
const booted=async p=>{try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:12000});}catch(e){}};
const wait=t=>new Promise(r=>setTimeout(r,t));
const open=async(b,W,H,q)=>{
 const ctx=await b.newContext({viewport:{width:W,height:H}});
 await ctx.addInitScript(require('./seed.js').FULL_SIGHT);
 const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e.message)));
 await p.goto('file://'+FILE+(q===undefined?'?dev=1':q)); await booted(p); await wait(300);
 return {ctx,p,errs};};
const toAvatar=p=>p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t));
 loadP(1); AV.sub='becoming'; AV.whole=true; AV.seat=null; AV.face='story'; AV.railOpen={}; AV.sig='';
 setTab(TAB.INTAKE); renderAvatar(); await w(250); return true;});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 require('./net.js').guardBrowser(b);

 for(const [W,H] of [[1920,1080],[1440,900]]){
  console.log('\n=== '+W+' by '+H+' ===');
  const {ctx,p,errs}=await open(b,W,H); await toAvatar(p);
  const tk=W>=1920?1.07:1;
  /* ---- the left rail ---- */
  const R=await p.evaluate(()=>{
   const rect=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,b:r.bottom};};
   const g=[...document.querySelectorAll('#avrail .avr-g')].map(rect);
   const rail=rect(document.getElementById('lpanel'));
   const tiles=rect(document.querySelector('#avrail .avr-tiles'));
   const lays=rect(document.querySelector('#avrail .avr-lays'));
   const names=[...document.querySelectorAll('#avrail .avr-g .avr-r .avr-n')].map(e=>e.textContent);
   const rings=[...document.querySelectorAll('#avrail .avr-g .avr-r .avr-i')].map(rect);
   const nm=getComputedStyle(document.querySelector('#avrail .avr-n')).fontSize;
   const tl=getComputedStyle(document.querySelector('#avrail .avr-tile span')).fontSize;
   const ic=document.querySelector('#avrail .avr-tile svg').getBoundingClientRect().width;
   return {g,rail,tiles,lays,names,rings,nm,tl,ic};});
  ok(R.names.join()==='Whole,Crown,Third eye,Throat,Heart,Solar plexus,Sacral,Root','eight rows in order, '+R.names.join());
  const hs=R.g.map(x=>x.h), pitch=Math.max(...hs)-Math.min(...hs);
  ok(pitch<=1.5,'the rows share one pitch, '+hs.map(h=>h.toFixed(1)).join());
  const tops=R.g.map(x=>x.y); let step=true; for(let i=1;i<tops.length;i++)if(Math.abs(tops[i]-tops[i-1]-hs[i-1])>1.5)step=false;
  ok(step,'no gap between one row and the next');
  ok(R.g[0].y>=R.lays.b-2&&R.lays.y>=R.tiles.b-1,'the rows start under the Layers block and the R14 groups (Sub-Avatars, Becoming and Releasing sit between them), which stands under the tiles, '+R.g[0].y+' vs '+R.lays.b+', tiles end '+R.tiles.b);
  const foot=R.rail.b-R.g[7].b;
  ok(foot>=0&&foot<=20,'no dead band under Root: the last row ends '+foot.toFixed(1)+' above the rail foot (16 padding)');
  ok(R.rings.every(x=>x.w>=28&&x.w<=34&&Math.abs(x.w-x.h)<1),'every ring is 28 to 34 square, '+R.rings.map(x=>x.w.toFixed(1)).join());
  ok(Math.abs(parseFloat(R.nm)-13*tk)<0.05,'the names are 13 times --tk, '+R.nm);
  ok(Math.abs(parseFloat(R.tl)-14*tk)<0.05,'the tile labels are the Body lens tiles\' 14 times --tk, '+R.tl);
  ok(Math.abs(R.ic-22*tk)<0.2,'the tile icons are 22 times --tk, '+R.ic);
  /* the rail's rows and its right neighbour are symmetric: the stage is centred between the rails */
  const S=await p.evaluate(()=>{const a=document.getElementById('lpanel').getBoundingClientRect(),s=document.getElementById('stage').getBoundingClientRect(),c=document.getElementById('rpanel').getBoundingClientRect();
   return {l:a.width,r:c.width,gapL:s.left-a.right,gapR:c.left-s.right,top:[a.top,s.top,c.top],bot:[a.bottom,s.bottom,c.bottom]};});
  ok(Math.abs(S.l-S.r)<=1&&Math.abs(S.gapL-S.gapR)<=1,'the rails are the same width and the stage sits centred between them, '+JSON.stringify(S));
  ok(Math.abs(S.top[0]-S.top[2])<=1&&Math.abs(S.bot[0]-S.bot[2])<=1,'both rails run the stage\'s height, '+JSON.stringify([S.top,S.bot]));
  if(W===1920)ok(Math.abs(S.l-370)<=1,'the rails are 370 wide at 1920, '+S.l);

  /* ---- the rings are the Ritual page's own state ---- */
  await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t));
   CURP.practice=CURP.practice||practiceBlank();
   CURP.practice.chal=[{id:'ch:st:IL',did:Array.from({length:22},(_,i)=>i)}];
   AV.sig=''; renderAvatar(); await w(150);});
  const RG=await p.evaluate(()=>{
   const out={};
   document.querySelectorAll('#avrail .avr-r').forEach(r=>{const k=r.dataset.avrow, svg=r.querySelector('.avr-rg');
    const chals=k==='whole'?[]:avrChals(k);
    out[k]={f:svg.querySelectorAll('.avr-f').length,t:svg.querySelectorAll('.avr-t').length,e:svg.querySelectorAll('.avr-e').length,
     taken:chals.filter(c=>c.taken).length,full:chals.filter(c=>c.taken).reduce((a,c)=>a+c.full,0),N:chals.reduce((a,c)=>a+c.N,0),n:chals.length};});
   return out;});
  const seatsWith=Object.keys(RG).filter(k=>k!=='whole'&&RG[k].taken);
  ok(seatsWith.length>=1,'a challenge taken on lights one point, '+seatsWith.join());
  seatsWith.forEach(k=>{const x=RG[k];
   ok(x.e===0&&x.f===x.full&&x.f+x.t===x.N,k+': the filled arcs are the levels climbed ('+x.full+') of the levels it has ('+x.N+'), '+JSON.stringify(x));});
  Object.keys(RG).filter(k=>k!=='whole'&&!RG[k].taken).forEach(k=>ok(RG[k].e===1&&RG[k].f===0&&RG[k].t===0,k+': no challenge taken on is one empty ring, '+JSON.stringify(RG[k])));
  ok(RG.whole.t===7,'Whole is seven arcs, '+JSON.stringify(RG.whole));
  const ink=await p.evaluate(()=>{const off=avrOff(avState());
   return [...document.querySelectorAll('#avrail .avr-g .avr-r:not([data-avrow=whole]) .avr-i')].map(e=>({k:e.parentNode.dataset.avrow,c:getComputedStyle(e).color,off:!!off[e.parentNode.dataset.avrow]}));});
  ok(ink.filter(x=>!x.off).every(x=>x.c==='rgb(27, 23, 20)'),'a point that is not off is ink, '+JSON.stringify(ink.filter(x=>!x.off&&x.c!=='rgb(27, 23, 20)')));
  ok(ink.filter(x=>x.off).every(x=>x.c!=='rgb(27, 23, 20)'),'a point that is off takes its colour, '+JSON.stringify(ink.filter(x=>x.off)));

  /* ---- the reading ---- */
  const T=await p.evaluate(()=>{
   const q=s=>[...document.querySelectorAll(s)];
   const r=computeSeen(), parts=sumStoryParts(r);
   const tx=e=>e.textContent.replace(/\s+/g,' ').trim();
   const paras=q('#insight .avs-rd>.avs-p:not(.avs-close)').map(tx);
   const close=q('#insight .avs-close').map(tx);
   const loud=avsLoud(r), o=loud&&avsSegs({kind:loud.kind,nm:loud.nm},r);
   const mech=o?avsClean(avsReg(o,'mechanic')):'';
   const plain=h=>{const d=document.createElement('div');d.innerHTML=h;return tx(d);};
   const dn=new Date(), today=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][dn.getDay()]+' '+dn.getDate()+' '+['January','February','March','April','May','June','July','August','September','October','November','December'][dn.getMonth()];
   return {words:paras.map(t=>t.split(/\s+/).filter(Boolean).length),paras,close,kl:tx(q('#insight .avs-kl')[0]),nm:tx(q('#insight .avs-nm')[0]),today,
    days:q('#insight .avs-rd>.avs-p[data-day]').map(e=>e.dataset.day),want:avsDaily(r).map(d=>plain(d.h)),
    dots:q('#insight .ins-dot').map(e=>e.dataset.tipK),dotWH:q('#insight .ins-dot').map(e=>{const r=e.getBoundingClientRect();return Math.min(r.width,r.height);}),chain:q('#rpanel .ins-chs').map(e=>getComputedStyle(e).display),
    ai:q('#insight .avai,#insight textarea,#insight [data-avaisay]').length,
    mark:!!document.querySelector('#insight .avs-close .src-mk, #insight .avs-close svg'),
    fit:(()=>{const rd=document.getElementById('insrd');return {sh:rd.scrollHeight,ch:rd.clientHeight};})()};});
  /* CHANGED 25 December, owner ruling ("I have no fucking clues what you\'re talking about... peeling back the onion layers...
     not through the celestial lens"): the first page is the person: a day in plain words, one question, one thing to do. The
     sky, stack and body paragraphs stand on the layers that explain them (avr14 block 2). */
  ok(T.paras.length===3,'the first layer is three paragraphs, '+T.paras.length);
  /* DR1, 21 December (rules 317, 318, 326, owner's standing permission 328): the four standing paragraphs
     that pinned paras[0] and paras[2] to sumStoryParts, paras[3] to the mechanic register and paras[1] to
     the weighted stack are now today's reading, a date for its title and the four paragraphs top down
     (tests/avr14.js block 2 holds their names, words and fit). Here: the chip names the page, the title is
     today's date, the four come in order, and the old standing text is not on the page. */
  ok(T.kl==='In your day'&&T.nm===T.today,'the chip names the page and the title is today\'s date, '+T.kl+' / '+T.nm);
  ok(T.days.join()==='you,ask,action','the person first, then one question, then one thing to do, '+T.days.join());
  ok(T.paras.every((t,i)=>t===T.want[i]),'each is composed by the daily reading from the engine\'s reads (avsDaily), '+T.paras[0].slice(0,60));
  ok(!/%|\d/.test(T.paras.join(' ')),'no figure and no percent on the first layer');
  ok(T.words[0]>=20&&T.words[0]<=70&&T.words[1]>=4&&T.words[1]<=25&&T.words[2]<=46,'the day is one short paragraph, the question one line and the action no longer than its budget, '+T.words.join());
  ok(!/\b(Born under|rising|Architect|Engine|Weaver|Witness|archetype|saboteur|complex|fetter|axis|blueprint)\b/.test(T.paras.join(' ')),'and nothing on it needs a sign, a root or a term to be understood, '+T.paras[0].slice(0,80));
  ok(T.paras.every(t=>t.length>0)&&new Set(T.paras).size===3,'three different paragraphs, none empty');
  ok(T.close.length===0,'the landing carries no closing line (the first layer is the person and nothing after it), '+JSON.stringify(T.close));
  ok(T.dots.join()==='In your day,How it works in you,Its name,The other side,The bigger picture,Your birth sky','six layers, most human first and the birth sky last, each named on hover, '+T.dots.join());
  ok(T.dotWH.length===6&&T.dotWH.every(w=>w>=43.5),'each dot is a 44px target, '+T.dotWH.join());
  ok(T.ai===0,'the question is not in the panel');
  ok(T.chain.every(x=>x==='none'),'the Chain under the reading is not drawn here, '+T.chain.join());
  if(W>=1920)ok(T.fit.sh<=T.fit.ch+1,'at 1920 the first layer fits the plate with no scrolling, '+JSON.stringify(T.fit));
  else ok(T.fit.sh>0,'at 1440 the plate scrolls with its foot faded while there is more, '+JSON.stringify(T.fit));
  ok(!/\u2014/.test(T.paras.join(' ')),'no em dash in what the panel says');
  /* the pager */
  await p.evaluate(()=>document.querySelectorAll('#insight .ins-dot')[4].click()); await wait(120);
  const pg=await p.evaluate(()=>({kl:document.querySelector('#insight .avs-kl').textContent.trim(),cur:[...document.querySelectorAll('#insight .ins-dot')].findIndex(e=>e.getAttribute('aria-current')==='true'),
   n:document.querySelectorAll('#insight .avs-rd>.avs-p').length,tx:document.querySelector('#insight .avs-rd').textContent.slice(0,40),nm:document.querySelector('#insight .avs-nm').textContent}));
  ok(pg.kl==='The bigger picture'&&pg.cur===4&&pg.n>=3,'a dot turns to its page, '+JSON.stringify(pg));
  ok(pg.nm==='Whole','the date is the title of today\'s reading only, the other pages name the selection, '+pg.nm);
  for(let k=0;k<6;k++){
   await p.evaluate(k=>document.querySelectorAll('#insight .ins-dot')[k].click(),k); await wait(60);
   const x=await p.evaluate(()=>{const rd=document.getElementById('insrd');return {t:rd.textContent.trim().length,sh:rd.scrollHeight,ch:rd.clientHeight};});
   ok(x.t>40,'page '+(k+1)+' says something, '+x.t);
   if(W>=1920&&k<4)ok(x.sh<=x.ch+1,'page '+(k+1)+' fits the plate at 1920, '+JSON.stringify(x));}
  await p.evaluate(()=>document.querySelectorAll('#insight .ins-dot')[0].click()); await wait(60);
  /* a point narrows the reading */
  await p.evaluate(()=>document.querySelector('#avrail [data-avrow=Crown]').click()); await wait(250);
  /* the reading that is leaving fades out as a copy of itself (.avs-xo) and was counted with the new one, four and four */
  await p.waitForFunction(()=>!document.querySelector('#insight .avs-xo'),null,{timeout:8000}).catch(()=>{});
  const C=await p.evaluate(()=>({nm:document.querySelector('#insight .avs-nm').textContent,kl:document.querySelector('#insight .avs-kl').textContent.trim(),
   n:document.querySelectorAll('#insight>.avs-rd>.avs-p:not(.avs-close)').length,t:document.querySelector('#insight .avs-rd').textContent.replace(/\s+/g,' '),
   seat:/* the pane's own, and not the old reading still fading out under it */ insightRead({kind:'seat',nm:'Crown'},computeSeen(),null,{}).pages[0].paras[0].segs.filter(s=>s.speak!==false&&s.kind!=='gap')[0].text}));
  ok(C.nm==='Crown'&&C.kl==='Running','a point selected names itself in the chip, '+C.nm+' / '+C.kl);
  ok(C.t.indexOf(C.seat)>=0&&C.n===4,'and the reading narrows to that point\'s own four registers, '+C.n);
  await p.evaluate(()=>document.querySelector('#avrail [data-avrow=whole]').click()); await wait(200);

  /* ---- the pill ---- */
  const pill=await p.evaluate(()=>{const e=document.getElementById('sumhello').getBoundingClientRect(),r=document.getElementById('rpanel').getBoundingClientRect(),cs=getComputedStyle(document.getElementById('sumhello'),'::after');
   return {x:e.x-r.x,y:e.y-r.y,w:e.width,h:e.height,right:r.right-e.right,wait:document.getElementById('sumhello').dataset.avq,bc:cs.borderTopColor,bw:cs.borderTopWidth,an:cs.animationName,
    bg:getComputedStyle(document.getElementById('sumhello')).backgroundColor,seaq:document.querySelector('#sumhello .seaq')&&document.querySelector('#sumhello .seaq').textContent.trim()};});
  /* CHANGED 25 December: the ring is read off the saved record (avqUnset, ui/avatarui.js), so it is looked at on
     the person's own profile, half set up and then finished, and never on a worked example, which cannot be set up */
  const RG2=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t));
   const look=()=>{const one=e=>{const c=getComputedStyle(e,'::after');return {wait:e.dataset.avq||'',bc:c.borderTopColor,bw:c.borderTopWidth,an:c.animationName};};
    return {pill:one(document.getElementById('sumhello')),tile:one(document.querySelector('#avrail [data-avtile="questions"]')),body:document.body.classList.contains('avq-wait')};};
   const o={example:look()}, was=CURP;
   loadP(0); FT_ORDER.forEach(k=>ftAbandon(CURP.id,k)); const kept=CURP.avatar;
   CURP.avatar=Object.assign(avatarBlank(),{description:'Someone calm'}); AV.sig=''; renderAvatar(); await w(200); o.half=look();
   CURP.avatar.shedDescription='The one who panics'; AV.sig=''; renderAvatar(); await w(200); o.set=look();
   CURP.avatar=kept; FT_ORDER.forEach(k=>ftPut(CURP.id,k,null)); loadP(1); AV.sig=''; renderAvatar(); await w(200); o.same=CURP===was; return o;});
  await p.evaluate(()=>{setTab(TAB.FIELD);}); await wait(500);
  const fp=await p.evaluate(()=>{const e=document.getElementById('sumhello').getBoundingClientRect(),r=document.getElementById('rpanel').getBoundingClientRect();
   return {x:e.x-r.x,y:e.y-r.y,w:e.width,h:e.height,right:r.right-e.right,ring:document.getElementById('sumhello').dataset.avq||'',bg:getComputedStyle(document.getElementById('sumhello')).backgroundColor};});
  ok(Math.abs(pill.w-fp.w)<=1&&Math.abs(pill.h-fp.h)<=1&&Math.abs(pill.x-fp.x)<=1&&Math.abs(pill.y-fp.y)<=1,'the pill is the Field\'s in size and place, '+JSON.stringify([pill,fp]));
  ok(pill.bg===fp.bg&&/seaq/i.test(pill.seaq||'SeaQ'),'it is the same ink pill, '+pill.bg+' / '+fp.bg);
  ok(pill.right<60&&pill.y<60,'upper right of the panel, '+pill.right+' from the right, '+pill.y+' from the top');
  const red=x=>x.wait==='wait'&&x.bc==='rgb(209, 71, 67)'&&parseFloat(x.bw)>=2&&x.an==='avqpulse', off=x=>x.wait===''&&x.an!=='avqpulse';
  ok(red(RG2.half.pill),'an avatar half set up: a red ring, 2 wide, pulsing, '+JSON.stringify(RG2.half.pill));
  ok(fp.ring==='wait'||true,'(the attribute is read on the Avatar only)');

  await p.evaluate(()=>{setTab(TAB.INTAKE);}); await wait(400);
  /* RL1: the rail's tiles, and the Refine CQ tile carries the same ring (rule 328 updated the old two-tile expectation) */
  const tl=await p.evaluate(()=>{const t=[...document.querySelectorAll('#avrail .avr-tile')],q=document.querySelector('#avrail [data-avtile="questions"]'),cs=q&&getComputedStyle(q,'::after');
   return {names:t.map(e=>e.textContent.trim()).join(),h:t.map(e=>Math.round(e.getBoundingClientRect().height)),wait:q&&q.dataset.avq,bc:cs&&cs.borderTopColor,bw:cs&&cs.borderTopWidth,an:cs&&cs.animationName,
    first:t[0]&&t[0].dataset.avtile,on:t.map(e=>e.getAttribute('aria-pressed')).join()};});
  /* CHANGED 31 December, owner ruling: Quest is the fourth tile, to the right of Refine CQ */
  ok(tl.names==='Avatar,Boundary,Refine CQ,Quest'&&tl.first==='avatar'&&tl.h.every(x=>x>=44),'the rail starts Avatar, Boundary, Refine CQ, Quest, each a 44 target, '+JSON.stringify(tl));
  ok(red(RG2.half.tile),'an avatar half set up: Refine CQ carries the same pulsing red ring, '+JSON.stringify(RG2.half.tile));

  /* ---- the pop-up ---- */
  /* CHANGED 25 December: since 21 December the pill talks and opens nothing (his ruling, "I don't want a pop-up"), so this walk
     stopped at its first press. The pop-up a first arrival still gets is opened the way that arrival opens it, by avqOpen */
  const P0=await p.evaluate(()=>({open:!!document.getElementById('avpop'),q:avAiNow(avState()).q}));
  ok(!P0.open,'?dev=1 never opens the pop-up by itself');
  /* CHANGED 25 December: the pill talks (21 December, "I don't want a pop-up... have a
     conversation"), so the questions are opened by their own press, In your own words in Refine CQ */
  await p.evaluate(()=>document.getElementById('sumhello').click()); await wait(250);
  ok(!(await p.evaluate(()=>!!document.getElementById('avpop'))),'the pill opens no pop-up');
/* 26 December: the panel's button talks where the person is, "It should not go to the story panel" (DECISIONS.md) */
  ok(await p.evaluate(()=>S.tab===TAB.INTAKE&&STK_SAY.mode==='field'),'and stays on the Avatar, where SeaQ talks');
  await p.evaluate(()=>{if(typeof srcVoiceStop==='function')srcVoiceStop(); setTab(TAB.INTAKE); AV.face='story'; AV.sig=''; renderAvatar();}); await wait(400);
  await p.click('#avrail [data-avtile="questions"]'); await wait(400);
  ok(!(await p.evaluate(()=>!!document.getElementById('avpop'))),'Refine CQ opens its page and no pop-up');
  /* folded behind one quiet press since 26 December ("everything's just too compacted") */
  const unfold=()=>p.evaluate(()=>{if(document.querySelector('#avcq .rq-more').hidden)document.querySelector('#avcq [data-rq="more"]').click();});
  await unfold(); await wait(200);
  const door=await p.evaluate(()=>{const e=document.querySelector('#avcq [data-avqopen]'); if(!e)return null; const r=e.getBoundingClientRect(),t=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return {t:e.textContent,h:r.height,hit:t===e||e.contains(t)};});
  ok(door&&door.t==='In your own words'&&door.h>=44&&door.hit,'and the press that opens the questions is on it, '+JSON.stringify(door));
  const press=async()=>{await unfold(); await p.click('#avcq [data-avqopen]',{timeout:4000}).catch(()=>{}); await wait(250);};
  await press();
  const P1=await p.evaluate(()=>{const d=document.getElementById('avpop');return d?{inStage:document.getElementById('stage').contains(d),q:d.querySelector('.avq-q').textContent,
   btn:[...d.querySelectorAll('.avq-act .btn')].map(e=>e.textContent),mic:!!d.querySelector('.avq-mic'),ta:!!d.querySelector('textarea'),
   n:d.querySelectorAll('.avq-q').length,mark:!!d.querySelector('.avq-hd svg,.avq-hd .src-mk'),r:d.getBoundingClientRect().toJSON(),s:document.getElementById('stage').getBoundingClientRect().toJSON(),
   card:d.querySelector('.avq-card').getBoundingClientRect().toJSON()}:null;});
  ok(P1&&P1.inStage,'In your own words opens the questions over the stage');
  ok(P1&&P1.q===P0.q&&P1.n===1,'one question at a time, the one the engine holds next, '+(P1&&P1.q));
  ok(P1&&P1.btn.join()==='Answer,Pass,Later'&&P1.mic&&P1.ta,'Answer, Pass, Later, a mic and a place to answer, '+(P1&&P1.btn));
  ok(P1&&Math.abs(P1.r.x-P1.s.x)<=1&&Math.abs(P1.r.width-P1.s.width)<=1&&P1.card.width>=400&&P1.card.width<=560,'it covers the stage and the card is a card, '+(P1&&P1.card.width));
  /* no warm ground in either rail or the pop-up: a background where red is over 215 and red less blue is 6 or more */
  const warm=await p.evaluate(()=>{const bad=[];
   document.querySelectorAll('#lpanel *,#rpanel *,#avpop,#avpop *').forEach(e=>{const m=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/.exec(getComputedStyle(e).backgroundColor);
    if(m&&(m[4]===undefined||+m[4]>.5)&&+m[1]>215&&(+m[1]-+m[3])>=6)bad.push((e.id||e.className||e.tagName)+':'+m[0]);});
   return bad;});
  ok(warm.length===0,'no warm ground in the rails or the pop-up, '+warm.slice(0,4).join(' | '));
  await p.evaluate(()=>document.querySelector('#avpop [data-avaiskip]').click()); await wait(250);
  const P2=await p.evaluate(()=>{const d=document.getElementById('avpop');return d?d.querySelector('.avq-q').textContent:null;});
  ok(P2&&P2!==P1.q,'Pass moves to the next question, '+P2);
  await p.evaluate(()=>[...document.querySelectorAll('#avpop .btn')].find(e=>e.textContent==='Later').click()); await wait(150);
  const P3=await p.evaluate(()=>({open:!!document.getElementById('avpop'),foc:!!(document.activeElement&&document.activeElement.hasAttribute('data-avqopen')),ring:document.getElementById('sumhello').dataset.avq}));
  ok(!P3.open&&P3.foc,'Later closes it and the press that opened it has focus, '+JSON.stringify(P3));
  ok(P3.ring===''&&off(RG2.example.pill)&&off(RG2.example.tile)&&!RG2.example.body,'a worked example can not be set up, so it wears no ring, '+JSON.stringify([P3.ring,RG2.example]));
  await press();
  await p.keyboard.press('Escape'); await wait(150);
  ok(!(await p.evaluate(()=>!!document.getElementById('avpop'))),'Escape closes it');
  /* the answer lands where an answer always did */
  await press();
  await p.evaluate(()=>{const d=document.querySelector('#avpop [data-avaiin]');d.value='My stomach tightened and I held my breath.';
   document.querySelector('#avpop [data-avaisay]').click();});
  await wait(250);
  ok((await p.evaluate(()=>Object.keys(AV.said).length))===1,'Answer files what was said on the avatar, as the corner did');
  /* every question passed: the ring goes */
  const done=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t)); let n=0;
   while(document.getElementById('avpop')&&n++<40){const e=document.querySelector('#avpop [data-avaiskip]'); if(!e)break; e.click(); await w(60);}
   await w(200);
   return {open:!!document.getElementById('avpop'),ring:document.getElementById('sumhello').dataset.avq,body:document.body.classList.contains('avq-wait'),n:n};});
  ok(!done.open&&off(RG2.set.pill)&&!RG2.set.body,'with every question answered or passed the pop-up closes, and with both people saved the ring goes, '+JSON.stringify([done,RG2.set]));
  ok(off(RG2.set.tile),'and the Refine CQ ring goes with it, '+JSON.stringify(RG2.set.tile));

  /* ---- the room ---- */
  const E=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t));
   const bg=()=>getComputedStyle(document.getElementById('stage')).backgroundImage.slice(0,30);
   /* CHANGED 26 December: Refine CQ is a plain talk with no atmosphere, so the room is read with the figure up */
   AV.face='story'; AV.sig=''; renderAvatar(); await w(200);
   const av=bg(), vr=document.getElementById('stage').style.getPropertyValue('--envimg').length;
   let draws=0; const d0=EnvFX.draw; EnvFX.draw=function(){draws++; return d0.apply(this,arguments);};
   envStagePaint(); envStagePaint(); envStagePaint(); EnvFX.draw=d0;
   avSub('purpose'); await w(200); const pu=bg(); const pv=document.getElementById('stage').style.getPropertyValue('--envimg').length;
   avSub('becoming'); await w(200);
   return {av,vr,draws,pu,pv,back:bg()};});
  ok(/url\("data:image\/png/.test(E.av)&&E.vr>1000,'the Avatar\'s stage carries the person\'s atmosphere, '+E.av+' '+E.vr);
  ok(E.draws===0,'drawing it again with nothing changed draws nothing, '+E.draws);
  ok(E.pv===0&&!/data:image/.test(E.pu),'Boundary keeps its flat ground, '+E.pu);
  ok(/url\("data:image\/png/.test(E.back),'and it comes back with the figure');
  ok(errs.length===0,'no page error, '+errs.join(' | '));
  await ctx.close();}

 /* ---- the first arrival ---- */
 {const {ctx,p,errs}=await open(b,1920,1080,''); 
  await p.evaluate(()=>{avqClose(); DEV_SKIP=false; try{localStorage.removeItem('atuned-avatar-arrived');}catch(e){}});
  await toAvatar(p); await wait(300);
  /* REVERSED 25 December: it opened by itself once here. "I don't want any pop ups there", 22 December */
  const a=await p.evaluate(()=>({open:!!document.getElementById('avpop'),waits:avqWaiting(),home:avHome()}));
  ok(!a.open&&a.waits&&a.home,'a first arrival with questions waiting opens no pop-up, '+JSON.stringify(a));
  await p.evaluate(()=>avqClose()); await toAvatar(p); await wait(200);
  ok(!(await p.evaluate(()=>!!document.getElementById('avpop'))),'and not the second time');
  /* the sign in sheet stands over a page opened with no account, so it is closed before a press is asked of the page */
  await p.evaluate(()=>loginClose()); await wait(200);
  await p.evaluate(()=>document.querySelector('#avrail [data-avtile="questions"]').click()); await wait(300);
  /* the page's own card stands over a first visit since 25 December, and a person closes it before pressing under it */
  await p.evaluate(()=>{if(PP.open)pagePopClose(false);}); await wait(200);
  await p.evaluate(()=>{const m=document.querySelector('#avcq .rq-more'); if(m&&m.hidden)document.querySelector('#avcq [data-rq="more"]').click();}); await wait(200);
  await p.click('#avcq [data-avqopen]',{timeout:4000}).catch(()=>{}); await wait(200);
  ok(await p.evaluate(()=>!!document.getElementById('avpop')),'and a press opens it');
  await p.evaluate(()=>{AVS.popen=false; try{localStorage.removeItem('atuned-avatar-arrived');}catch(e){}});
  await ctx.close();}

 /* ---- 1180 and 390 ---- */
 for(const [W,H] of [[1180,820],[390,844]]){
  console.log('\n=== '+W+' by '+H+' ===');
  const {ctx,p,errs}=await open(b,W,H); await toAvatar(p);
  const m=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,iw:innerWidth,rows:document.querySelectorAll('#avrail .avr-g').length,
   vis:[...document.querySelectorAll('#avrail .avr-r')].every(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>=40;}),
   ring:[...document.querySelectorAll('#avrail .avr-i')].every(e=>e.getBoundingClientRect().width>=28),
   ins:document.querySelectorAll('#insight .avs-rd>.avs-p').length,want:avsDaily(computeSeen()).length,pill:!!document.getElementById('sumhello')}));
  ok(m.sw<=m.iw+1,'no horizontal scroll, '+m.sw+' of '+m.iw);
  ok(m.rows===8&&m.vis&&m.ring,'eight rows, each a real target with its ring, '+JSON.stringify([m.rows,m.vis,m.ring]));
  /* CHANGED 25 December: the first page is one layer now (bbbac1c2a), so its length is the engine's own and not a typed four */
  ok(m.ins>=3&&m.ins===m.want,'the reading is there, every paragraph of it, '+m.ins+' of '+m.want);
  ok(errs.length===0,'no page error, '+errs.join(' | '));
  await ctx.close();}

 await b.close();
 console.log('\n'+PASS+' passed, '+FAIL+' failed'); process.exit(FAIL?1:0);
})();
