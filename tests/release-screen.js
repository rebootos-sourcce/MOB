/* THE RELEASE SCREEN, ROUND QM. His words, 2 October: "I don't want a frame
   around anything. I want it to be the entire screen ... the prompt which is
   important to keep visible at all times ... the next set is the reframe, it's
   the I know that I am ... We want visual representations for left and right,
   how many have been released and how many have been recharged ... I can
   interrupt the scroll, scrub through it, and I can flag which patterns felt
   heaviest. Those heaviest I can swipe either way."

   Drives a real run on the person's own record through the real controls, at
   1600 and at 390, and reads the page rather than the source:

     1  no frame: the release covers the viewport, carries no border, radius or
        shadow, and the app is out of the picture while it is up and back after
     2  the prompt is pinned: it is outside the part that scrolls and does not
        move when that part scrolls, on the opening and on the list
     3  the reframe is his register: every reframe line, head and pass, opens
        "I know that", and pass k of a reframe sits on the same rung index as
        pass k of the release; the release side is untouched
     4  left and right: the two side panels print the run's own per side
        counts, and the four add up to what relCounts says was said
     5  swipe either way: right keeps a line in the bank, left in the shadow, a
        tap still marks and unmarks, the arrow keys reach both, and every mark,
        either pile, reaches the record's heavy lines at the end of the run
     6  the scrub moves the list and never the run
     7  the results: each of his sections is there, and the bank, vault and
        mark figures are the record's own, read before and after the write
     8  the switch is named Binaural tone and keeps its hertz note
     9  no page error at either width

   Known bad first: run against the build before this round (ATUNED_FILE
   pointing at ab6666a's source.html) it fails on 1, 2, 3, 4, 5, 6, 7 and 8.

   ROUND QQ, his feedback on those pictures, added at the foot: the sides are
   Left channel and Right channel; the scrub reads Release and Reframe; the
   rows carry numbers only, no Now or Next; End session, Pause and Play, and
   Bookmark are on the running screen at the tap floor; the heavy count
   sentence is gone and the bank pick has its own count, Submit and Recycle,
   acting on RUN.heavy; CQ and Up count up on the run and land exactly on the
   record's CQ after the write, and the results show both. Known bad: run
   against f164f17's own source.html, the build before it, every one of those
   checks fails.

   ROUND QR, "simplify the UI and remember the progression starts with dot dot
   dot that I am and it's the color of the chakra being", added after QQ: every
   release pass is "that I am" and the head's own words; every row is in its
   seat's colour; the channel heading is heard and not drawn; the scrub drops
   its side words; the top word hides on the list; This session moves to the
   plate; and at 1600 by 1000 the readings end above the controls. */
const {chromium}=require('playwright');
const path=require('path');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
let PASS=0,FAIL=0;
const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};
const booted=async p=>{
 try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:12000});}catch(e){}
 try{ await p.waitForTimeout(600);
   await p.evaluate(()=>{ if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose(); });
   /* 21 December: the pop-up's open transition (head.html, rel-enter) is held still here so its card is measured where it settles; relnight proves the transition itself */
   await p.addStyleTag({content:'#rel.rel,#rel.rel *{animation:none!important}'});
   await p.waitForTimeout(120); }catch(e){}};
/* a read that throws on a build missing what it reads reports as a failed
   check rather than ending the run, so a known bad build names every miss */
const ev=async(page,fn,arg)=>{try{return await page.evaluate(fn,arg);}catch(e){return {err:String(e.message).split('\n')[0]};}};
const STORY='I am afraid I will be left. When she goes quiet I panic and try to control everything, and my chest goes tight.';

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
require('./net.js').guardBrowser(browser);
 for(const [W,H] of [[1600,1000],[390,844]]){
  console.log('\n=== the release screen at '+W+' ===');
  const page=await browser.newPage({viewport:{width:W,height:H}});
  const errs=[]; page.on('pageerror',e=>errs.push(e.message));
  await page.goto(FILE,{waitUntil:'load'}); await booted(page);
  await page.evaluate(t=>{loadP(0); ST_TEXT=t; ST_PARSED=parseStory(t); stCommit(); compute(); setTab(TAB.FIELD); render();
   relPick(W.filter(function(n){return n.cf&&n.sq>=1;}).sort(function(a,b){return b.sq-a.sq;}).slice(0,3).map(function(n){return n.i;}));
   /* a short dose so the walk below covers whole blocks quickly */
   RUN.dose=4; RUN.plan=relPlan(); relRender();
   var d=document.getElementById('msgdock'); if(d)d.style.visibility='hidden';},STORY);
  await page.waitForTimeout(300);

  /* 1. THE APPROVED POP-UP, 19 December (docs/design/APPROVED_PAGES.md): one
     card over the page, 55.9 percent of the width and 85.7 percent of the
     height, under a grey scrim, with the app still in the picture. This was
     "no frame, the whole screen" until then. */
  const f1=await ev(page,()=>{
   var c=document.querySelector('#rel .rel-card'), r=c.getBoundingClientRect(), cs=getComputedStyle(c);
   var app=document.querySelector('.app');
   return {x:r.left,y:r.top,w:r.width,h:r.height,iw:innerWidth,ih:innerHeight,keep:(function(){var q=document.createElement('div'); q.style.cssText='position:absolute;visibility:hidden;height:var(--keep-h,0px)'; document.documentElement.appendChild(q); var v=q.offsetHeight; q.remove(); return v;})(),
    radius:cs.borderTopLeftRadius,bg:getComputedStyle(document.getElementById('rel')).backgroundColor,
    app:getComputedStyle(app).visibility, rel:getComputedStyle(document.getElementById('rel')).visibility};});
  /* on a phone (760 or under) the Set up card is not under the 120 pixel header band: it stands 12 down and ends 12 above the keep line,
     so its cost line is never under its action bar (QA round 3, tests/allowance.js at 390); everywhere else it is the comp's card at 120 */
  /* CHANGED 21 December, owner ruling: the card is centred on the screen, equal space above and below, not 120 from the top */
  const ph=f1.iw<=760, hWant=ph?f1.ih-24-f1.keep:Math.min(764,f1.ih-48-2*f1.keep), topY=ph?12:(f1.ih-hWant)/2;
  ok(Math.abs(f1.h-hWant)<2&&Math.abs(f1.w-Math.min(798,f1.iw-32))<2&&Math.abs(f1.y-topY)<2&&Math.abs((f1.x+f1.w/2)-f1.iw/2)<2,'the release is one card over the page, centred: '+JSON.stringify([f1.x,f1.y,f1.w,f1.h,f1.keep]));
  ok(f1.radius==='20px'&&/rgba\(17, 20, 22, 0\.46/.test(f1.bg),'with its rounded edge and a grey scrim: radius '+f1.radius+', scrim '+f1.bg);
  ok(f1.app==='visible'&&f1.rel==='visible','the app stays in the picture under it: app '+f1.app+', release '+f1.rel);
  const x=await ev(page,()=>{var b=document.getElementById('relx'); if(!b)return null; var r=b.getBoundingClientRect(), c=document.querySelector('#rel .rel-card').getBoundingClientRect();
   return {top:r.top-c.top,right:c.right-r.right,w:r.width,h:r.height};});
  ok(x&&x.top<60&&x.right<=40&&x.w>=44&&x.h>=44,'the cross sits at the top right of the card at the tap floor: '+JSON.stringify(x));

  /* 2. the prompt is pinned, on the opening and on the list */
  for(const ph of ['opening','run']){
   const p2=await ev(page,ph=>{relTicker(false); RUN.phase=ph; RUN.line=ph==='opening'&&typeof relGuidedN==='function'?relGuidedN():0; /* CHANGED 22 December, owner ruling: the guided opening comes first and has no prompt row, so the opening is measured on the intro line after it */ RUN.idx=0; RUN.pass=1; RUN.paused=true; relRender();
    var pr=document.getElementById('relpr'), sc=document.getElementById('relsc');
    if(!pr||!sc)return {pr:!!pr,sc:!!sc};
    var y0=pr.getBoundingClientRect().top; sc.scrollTop=sc.scrollHeight;
    var y1=pr.getBoundingClientRect().top;
    return {pr:true,sc:true,inside:sc.contains(pr),moved:Math.abs(y1-y0),scrolls:sc.scrollHeight>sc.clientHeight,
     text:pr.textContent};},ph);
   ok(p2.pr&&p2.sc&&!p2.inside,ph+': the prompt is outside the part that scrolls: '+JSON.stringify(p2));
   ok(p2.moved===0,ph+': and it does not move when that part scrolls, moved '+p2.moved+'px'+(p2.scrolls?'':' (nothing to scroll)'));
   ok(/I am releasing believing, perceiving, thinking, behaving, acting, and feeling/.test(p2.text||'')&&!/letting go/.test(p2.text||''),ph+': it is the six channel prompt, "I am releasing": '+p2.text);} /* CHANGED 22 December, owner ruling: "I am releasing", guided opening */
  await page.evaluate(()=>{var sc=document.getElementById('relsc'); if(sc)sc.scrollTop=0;});
  /* 2b. the intro line has its own slot: it touches neither the pinned prompt, the address row nor the foot. 21 December, owner: "is overlapping. That's a bug." */
  {const o=await ev(page,()=>{relTicker(false); RUN.phase='opening'; RUN.line=typeof relGuidedN==='function'?relGuidedN():0; RUN.idx=0; RUN.pass=0; RUN.paused=true; relRender();
   const R=s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return {t:r.top,b:r.bottom,l:r.left,r:r.right};};
   return {speak:R('#rel .rel-stage>.rel-speak'),pr:R('#relpr'),chips:R('#relpr .rel-chips'),hd:R('#relhd'),foot:R('#relft'),card:R('#rel .rel-card')};});
   const hit=(a,b)=>!!(a&&b&&a.t<b.b&&a.b>b.t&&a.l<b.r&&a.r>b.l);
   ok(!!o.speak&&!hit(o.speak,o.pr)&&!hit(o.speak,o.chips)&&!hit(o.speak,o.hd)&&!hit(o.speak,o.foot),'opening: the intro line overlaps none of the prompt, its chips, the address row or the foot: '+JSON.stringify(o.speak)+' vs '+JSON.stringify(o.pr));
   ok(!!o.speak&&!!o.card&&o.speak.t>=o.card.t&&o.speak.b<=o.card.b+0.5&&o.speak.l>=o.card.l&&o.speak.r<=o.card.r+0.5,'opening: the intro line is inside the card');}

  /* 2c. THE GUIDED OPENING, 22 December, owner ruling: after Begin and before the prompt row, three lines with the person's first name, in order; the prompt row is absent while one shows; the clock holds; then the row and the intro follow. */
  {const g=await ev(page,()=>{
    var out={steps:[],nm:(typeof relFirstName==='function'?relFirstName():null)};
    relTicker(false); RUN.paused=true; RUN.phase='opening'; RUN.idx=0; RUN.pass=0; RUN.t0=Date.now()-90000; RUN.pauseAt=0; RUN.pausedMs=0;
    var N=typeof relGuidedN==='function'?relGuidedN():0;
    for(var i=0;i<N+1;i++){RUN.line=i; relRender();
     var sp=document.querySelector('#rel .rel-stage>.rel-speak');
     out.steps.push({i:i,text:sp?sp.textContent:null,row:!!document.getElementById('relpr'),el:relElapsed(),left:relNomSec({phase:'opening',idx:0,pass:0})});}
    out.total=relNomSec(null);
    out.said=typeof relGuided==='function'?relGuided():null;
    out.attrs=Array.prototype.map.call(document.querySelectorAll('#rel [aria-label]'),function(e){return e.getAttribute('aria-label');}).join('|');
    return out;});
   const nm=g.nm, T=g.steps||[];
   ok(T.length===4&&T[0].text===('Okay, '+(nm?nm+'. ':'')+'When you\'re ready, take a deep breath, and exhale.').replace('Okay, When','Okay. When'),'guided opening, first line, with the real first name ('+nm+'): '+JSON.stringify(T[0]&&T[0].text));
   ok(T.length===4&&T[1].text==='Move your awareness inside the top of your chest, to follow along and feel what comes up as you release.'&&T[2].text==='When you\'re ready, let\'s begin.','guided opening, second and third lines, in order: '+JSON.stringify(T.map(t=>t.text)));
   ok(T.length===4&&T.slice(0,3).every(t=>t.row===false),'the prompt row is absent while a guided line shows: '+JSON.stringify(T.map(t=>t.row)));
   ok(T.length===4&&T[3].row===true&&/^Each line names one pattern/.test(T[3].text||''),'then the prompt row and the existing intro follow: '+JSON.stringify(T[3]));
   ok(T.length===4&&T.slice(0,3).every(t=>t.el===0)&&T[3].el>=89,'the session clock holds at 0:00 through the guided lines and runs after them: '+JSON.stringify(T.map(t=>t.el)));
   ok(T.length===4&&T.slice(0,4).every(t=>t.left===g.total),'the time left does not count down through the opening: '+JSON.stringify([T.map(t=>t.left),g.total]));
   ok(!/letting go/i.test(g.attrs||''),'no aria label says "letting go": '+g.attrs);}
  /* 2d. the real order through Begin: the first thing a started run shows is the guided line, not the prompt */
  {const b=await ev(page,()=>{relTicker(false); clearTimeout(RUN.timer); RUN.tok++; RUN.phase='welcome'; RUN.line=0; RUN.paused=false; RUN.t0=0; relRender();
    var begin=document.getElementById('relbegin'); if(!begin)return {nobegin:true};
    begin.click(); clearTimeout(RUN.timer); RUN.tok++;
    var sp=document.querySelector('#rel .rel-stage>.rel-speak');
    var r={phase:RUN.phase,line:RUN.line,text:sp?sp.textContent:null,row:!!document.getElementById('relpr'),el:relElapsed(),kind:relCur().kind,guided:relCur().guided};
    RUN.paused=true; return r;});
   ok(!b.nobegin&&b.phase==='opening'&&b.line===0&&b.guided===true&&/^Okay[,.]/.test(b.text||'')&&b.row===false&&b.el===0,'Begin lands on the first guided line, no prompt row, clock at 0: '+JSON.stringify(b));}
  /* 2e. "letting go of" is nowhere in what the Release shows or says as its prompt */
  {const l=await ev(page,()=>{var all=[];
    RUN.paused=true; RUN.phase='run'; RUN.idx=0; RUN.pass=0; RUN.line=0; relRender();
    all.push(document.getElementById('relpr')?document.getElementById('relpr').textContent:'');
    for(var i=0;i<(RUN.plan||[]).length;i++)for(var p=0;p<RUN.dose;p++){var st=relStepAt(relAt(i),p); if(st)all.push(st.text);}
    return {bad:all.filter(function(t){return /letting go/i.test(t);}).length,n:all.length,sample:all[0]};});
   ok(l.bad===0&&l.n>4&&/I am releasing/.test(l.sample||''),'"letting go of" appears in no release line or prompt, and the prompt says "I am releasing": '+JSON.stringify(l));}
  await page.evaluate(()=>{RUN.phase='run'; RUN.line=0; relRender();});

  try{
  /* 3. the reframe in his register, rung for rung with the release */
  const r3=await ev(page,()=>{
   var out={rel:[],ref:[],prompts:{}};
   (RUN.plan||[]).forEach(function(k,i){var at=relAt(i);
    for(var p=0;p<RUN.dose;p++){var st=relStepAt(at,p); (at.ch[2]==='truth'?out.ref:out.rel).push({i:i,p:p,t:st.text});}
    out.prompts[relPrompt(at).half]=relPrompt(at).text;});
   out.entries=[REL_ENTRY.slice(),REF_ENTRY.slice()];
   return out;});
  ok(r3.ref.length>0&&r3.ref.every(l=>/^I know that /.test(l.t)),'every reframe line, head and pass, opens "I know that": '
   +r3.ref.filter(l=>!/^I know that /.test(l.t)).slice(0,3).map(l=>l.t).join(' | '));
  ok(r3.ref.filter(l=>l.p>0).every(l=>l.t.indexOf(r3.entries[1][(l.p-1)%r3.entries[1].length])===0),
   'a reframe pass opens on REF_ENTRY at the same rung index a release pass uses');
  ok(r3.rel.filter(l=>l.p>0).every(l=>l.t.indexOf(r3.entries[0][(l.p-1)%r3.entries[0].length])===0)
   &&r3.rel.filter(l=>l.p===0).every(l=>/^I am releasing believing/.test(l.t)) /* CHANGED 22 December, owner ruling: "I am releasing", guided opening */,'and the release side keeps its own: six channels on the head, REL_ENTRY on the passes');
  ok(r3.prompts.Reframe==='I know'&&/^I am releasing/.test(r3.prompts.Release||'') /* CHANGED 22 December, owner ruling: "I am releasing", guided opening */,'the reframe prompt is "I know", the release prompt the six channels: '+JSON.stringify(r3.prompts));
  const shown=await ev(page,()=>{var i=RUN.plan.findIndex(function(k){return /truth/.test(k);});
   RUN.phase='run'; RUN.idx=i; RUN.pass=2; RUN.look=false; relRender();
   return {line:(document.querySelector('#rel .rel-line')||{}).textContent||'',
    tail:(document.querySelector('#rel .rel-cr-i.now .rel-tail')||{}).textContent||'',
    pr:(document.querySelector('#relpr b')||{}).textContent||''};});
  ok(/^I know that /.test(shown.line)&&/^that /.test(shown.tail)&&shown.pr==='I know',
   'on screen the reframe line shows "... that" under the pinned "I know", and is said whole: '+JSON.stringify(shown));

  }catch(e){ok(false,'section 3 the reframe could not run: '+e.message.split('\n')[0]);}
  try{
  /* 4. left and right, counted off the run, as four lanes on two rails */
  const s4=await ev(page,()=>{var c=relCounts(), out={c:c.side,said:c.said,put:c.put,lanes:{}};
   ['rel','ref'].forEach(function(k){var e=document.getElementById('relrl'+k); if(!e)return;
    out.lanes[k]=[].slice.call(e.querySelectorAll('.rel-ln')).map(function(l){return {s:l.getAttribute('data-s'),p:parseFloat(l.firstChild.style.getPropertyValue('--p')),on:l.classList.contains('on')};});});
   out.live=relAt(RUN.idx).ch[0]; out.truth=relAt(RUN.idx).ch[2]==='truth'; return out;});
  const want=(d,k)=>d[k+'Of']?Math.min(1,d[k]/d[k+'Of']):0;
  ok(s4.lanes.rel&&s4.lanes.ref&&s4.lanes.rel.length===2&&s4.lanes.ref.length===2,'two rails of two lanes each: '+JSON.stringify(s4.lanes));
  ok(['rel','ref'].every(k=>s4.lanes[k].every(l=>Math.abs(l.p-want(s4.c[l.s],k))<0.002)),'each lane fills with its own block\'s share of lines said: '+JSON.stringify([s4.lanes,s4.c]));
  ok(s4.c.L.rel+s4.c.R.rel===s4.said&&s4.c.L.ref+s4.c.R.ref===s4.put,'and the sides add up to the run: '+JSON.stringify([s4.said,s4.put]));
  const lit=(s4.truth?s4.lanes.ref:s4.lanes.rel).filter(l=>l.on).map(l=>l.s);
  ok(lit.length===1&&lit[0]===s4.live,'the lane the line is on is the lit one: '+lit+' for '+s4.live);

  }catch(e){ok(false,'section 4 left and right could not run: '+e.message.split('\n')[0]);}
  try{
  /* 5. swipe either way, tap, keys, and the record */
  await page.evaluate(()=>{RUN.idx=0; RUN.pass=1; RUN.look=false; RUN.heavy={}; relRender();});
  await page.waitForTimeout(450);
  const swipe=async(sel,dx,idx)=>{const b=await page.evaluate(a=>{var r=document.querySelectorAll(a[0])[a[1]||0]; if(!r)return null;
    var q=r.getBoundingClientRect();
    /* the row below the live line is pressed 14px under its top edge: on a wide screen the Submit and Recycle bar sits over the foot of the list once a line is banked; a phone has them beside the dial since 25 December */
    return {k:r.getAttribute('data-relh'),x:q.left+q.width/2,y:a[1]===1?q.top+14:q.top+q.height/2};},[sel,idx]);
   if(!b)return null;
   await page.mouse.move(b.x,b.y); await page.mouse.down();
   for(let s=1;s<=10;s++){await page.mouse.move(b.x+dx*s/10,b.y); await page.waitForTimeout(16);}
   await page.mouse.up(); await page.waitForTimeout(800); return b.k;};
  /* the list is shorter in the approved pop-up, so the two rows either side of
     the live one are the ones in reach: the one above takes the right swipe,
     the one below the left */
  const kR=await swipe('#relcarl .rel-cr-i[data-d="1"]',110,0);
  /* BOTH ROWS ARE IN REACH AT EVERY SIZE, a hard check: the row below the live
     one must be under the finger on a phone too, or the card is too short */
  const h5R=await ev(page,()=>Object.assign({},RUN.heavy));
  /* with the bank bar up after that swipe, 14px under the row's top edge is the finger's place, as in swipe() above */
  const lowOk=await ev(page,()=>{var r=document.querySelectorAll('#relcarl .rel-cr-i[data-d="1"]')[1]; if(!r)return false;
   var q=r.getBoundingClientRect(), e=document.elementFromPoint(q.left+q.width/2,q.top+14); return !!e&&r.contains(e);});
  ok(lowOk,'the row below the live line is in reach of a finger, at '+W+' by '+H);
  /* 25 December: on a phone Submit and Recycle lay over the next line, and on
     one shorter than about 780 Pause lay under End session. Read as presses:
     the middle of each must be the thing itself, with a pick standing. */
  if(W<600){for(const [w,h] of [[390,844],[390,700],[360,640]]){
    await page.setViewportSize({width:w,height:h}); await page.waitForTimeout(250);
    const hit=await ev(page,()=>{var on=function(e){if(!e)return false; var q=e.getBoundingClientRect(), t=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2); return !!t&&(e===t||e.contains(t));};
     var bar=document.getElementById('relbk').getBoundingClientRect(), list=document.getElementById('relcarl').getBoundingClientRect();
     return {pause:on(document.getElementById('relpause')),submit:on(document.getElementById('relbksub')),recycle:on(document.getElementById('relbkrec')),clear:bar.height>0&&bar.top>=list.bottom};});
    ok(hit.pause&&hit.submit&&hit.recycle&&hit.clear,'Pause, Submit and Recycle are each pressable and off the list, at '+w+' by '+h+': '+JSON.stringify(hit));}
   await page.setViewportSize({width:W,height:H}); await page.waitForTimeout(250);}
  const kL=await swipe('#relcarl .rel-cr-i[data-d="1"]',-110,1);
  const kS=await swipe('#relcarl .rel-cr-i[data-d="0"]',30);
  const h5=await ev(page,()=>Object.assign({},RUN.heavy));
  ok(kR&&h5R[kR]==='bank','a swipe right keeps the line in the bank: '+JSON.stringify([kR,h5R]));
  ok(kL&&h5[kL]==='shadow','a swipe left weights it in the shadow: '+JSON.stringify([kL,h5]));
  ok(kS&&!h5[kS],'a drag short of the line marks nothing and goes home: '+kS);
  const t5=await ev(page,k=>{var r=document.querySelector('#relcarl [data-relh="'+k+'"]');
   r.click(); var a=RUN.heavy[k]; r.click(); var b=RUN.heavy[k];
   r.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowLeft',bubbles:true})); var c=RUN.heavy[k];
   return {a:a,b:b===undefined,c:c,word:(r.querySelector('.rel-cr-hv')||{}).textContent,pile:r.getAttribute('data-pile')};},kS);
  ok(t5.a==='bank'&&t5.b,'a tap still marks, into the bank, and a second tap takes it off: '+JSON.stringify(t5));
  ok(t5.c==='shadow'&&t5.pile==='shadow'&&t5.word==='Shadow','and Left on a line reaches the shadow from a keyboard: '+JSON.stringify(t5));
  const rec=await ev(page,()=>{var want=relHeavyKeys(); RUN.halted=false; RUN.idx=RUN.plan.length; relCoolDown();
   var held=(CURP.meter&&CURP.meter.heavy)||[];
   return {want:want,kept:want.filter(function(k){return held.indexOf(k)>=0;}).length,phase:RUN.phase};});
  /* a mark is kept per position since 5 December (plan R3.1, relHeavyMarks
     in ui/release.js): a pass walks the card, so each mark is the sentence
     it was made on and relHeavyKeys names those positions */
  ok(rec.want.length>=1&&rec.kept===rec.want.length,'every mark, bank and shadow alike, is kept on the record as a heavy line: '+JSON.stringify(rec));

  }catch(e){ok(false,'section 5 swipe could not run: '+e.message.split('\n')[0]);}
  try{
  /* 7. the results */
  await page.evaluate(()=>{if(RUN.settleAt){RUN.settleAt-=REL_SETTLE_S*1000; relSecond();}});
  await page.waitForTimeout(500);
  const r7=await ev(page,()=>({sec:[].slice.call(document.querySelectorAll('#rel .rel-rs-h')).map(function(e){return e.textContent;}),
   hero:(document.querySelector('#rel .rel-hero')||{}).textContent||'',
   figs:[].slice.call(document.querySelectorAll('#rel .rel-rs-f')).map(function(e){return [e.querySelector('.rel-rs-l').textContent,e.querySelector('.rel-rs-n').textContent];}),
   bank:[RUN.bank0,RUN.bank1,relBankN()], vault:[RUN.vault0,RUN.vault1,relVaultN()],
   newMarks:(RUN.marksNew||[]).map(function(m){return m.k;}), marks0:RUN.marks0, now:relMarksNow(),
   again:!!document.getElementById('relagain'), rit:!!document.getElementById('relrit'),
   dq:[].slice.call(document.querySelectorAll('#rel .rel-fig span')).map(function(e){return e.textContent;})}));
  ['Left and right','Your patterns','Shadow weight','Why this release ran','Your ritual'].forEach(s=>
   ok(r7.sec.indexOf(s)>=0,'the results carry '+s+': '+r7.sec.join(' | ')));
  /* lines and not patterns since 17 October: a pattern is the allowance's unit,
     and this counts release lines said (tests/allowance.js, 8) */
  ok(/^Congratulations! You released \d+ lines?\.$/.test(r7.hero),'and lead with the congratulations and the lines released, the word that is what the number counts (the allowance\'s pattern is a different count, tests/allowance.js 8): '+r7.hero);
  ok(r7.figs.some(f=>f[0]==='Bank'&&+f[1]===r7.bank[1])&&r7.bank[1]===r7.bank[2],'the bank is the record\'s held count after the write: '+JSON.stringify([r7.figs,r7.bank]));
  ok(r7.figs.some(f=>f[0]==='Vault'&&+f[1]===r7.vault[1])&&r7.vault[1]===r7.vault[2]&&r7.vault[1]>r7.vault[0],'the vault grew by the run and is the Story\'s own count: '+JSON.stringify(r7.vault));
  ok(r7.newMarks.every(k=>r7.marks0.indexOf(k)<0&&r7.now.indexOf(k)>=0),'a new mark is one the ladder reads now and did not before: '+JSON.stringify(r7.newMarks));
  ok(r7.dq.indexOf('DQ')>=0&&r7.dq.indexOf('Down')>=0,'the shadow weight shows DQ and how far it came down');
  /* NO NEXT RUN IS PUSHED, 5 December (ui/release.js, relResults 8): the
     Release flagship handoff's "no unsolicited release recommendations, user
     initiates" took Run another off this card. A ritual stays offered. */
  ok(!r7.again&&r7.rit&&r7.sec.indexOf('Run another')<0,'and offers a ritual, and no next run: '+r7.sec.join(' | '));

  }catch(e){ok(false,'section 7 the results could not run: '+e.message.split('\n')[0]);}
  try{
  /* 6 and 8, on a fresh run: the list by hand, and the switch.
     1 December, his screenshot struck the Release and Reframe bar under the
     list (a second copy of the stepper at the top) and the buttons under it
     ("I don't know what those buttons beneath them do, so let's remove
     that"). So the scrub and Back, Now and Forward are held absent, a hand on
     the list still never moves the run, and with the hand off the list goes
     back to the line being said on its own, which is what Now did. Known
     bad: against 281fe849's source.html the absence check fails. */
  const s6=await ev(page,()=>{relPick(RUN.pick.map(function(n){return n.i;}));
   /* the switch is read on the setup: since 13 December the live run carries
      no settings ("I don't want to see more settings") */
   var tg0=document.getElementById('reltone'), lab0=tg0?tg0.getAttribute('aria-label'):null;
   RUN.dose=4; RUN.plan=relPlan();
   relTicker(false); RUN.phase='run'; RUN.idx=0; RUN.pass=1; RUN.paused=true; RUN.look=false; relRender();
   var L=document.getElementById('relcarl'); if(!L)return null;
   var gone=['relscrub','relscrnow','relback','relnow','relfwd','relhv'].filter(function(id){return !!document.getElementById(id);})
    .concat(document.querySelector('#rel .rel-scr, #rel .rel-cr-nav')?['scrub or nav']:[]);
   var before=[RUN.idx,RUN.pass,L.scrollTop];
   REL_LOOK_MS=150; L.dispatchEvent(new WheelEvent('wheel',{deltaY:200})); L.scrollTop=L.scrollHeight;
   return {gone:gone,before:before,after:[RUN.idx,RUN.pass,L.scrollTop],look:RUN.look,
    label:lab0,onRun:!!document.querySelector('#rel .rel-sws')||!!document.getElementById('reltone')};});
  ok(s6&&s6.gone.length===0,'the scrub, Back, Now, Forward and the hint are off the run screen: '+JSON.stringify(s6&&s6.gone));
  ok(s6&&s6.after[2]>s6.before[2]&&s6.look,'a hand on the list moves it and counts as looking: '+JSON.stringify(s6));
  ok(s6&&s6.after[0]===s6.before[0]&&s6.after[1]===s6.before[1],'and never moves the run');
  await page.waitForTimeout(700);
  const s6b=await ev(page,()=>{var L=document.getElementById('relcarl'), live=document.querySelector('#relcarl .rel-cr-i[aria-current="step"]');
   var r=live&&L?Math.abs(live.offsetTop+live.offsetHeight/2-L.clientHeight/2-L.scrollTop):null; REL_LOOK_MS=6000;
   return {look:RUN.look,off:r};});
  ok(s6b&&s6b.look===false&&s6b.off!=null&&s6b.off<4,'with the hand off it, the list goes back to the line being said on its own: '+JSON.stringify(s6b));
  ok(s6&&s6.label==='Binaural tone','the tone switch is named for what it is, Binaural tone: '+(s6&&s6.label));
  ok(s6&&s6.onRun===false,'and the settings are on the setup and not on the live run');

  }catch(e){ok(false,'section 6 and 8 scrub and switch could not run: '+e.message.split('\n')[0]);}
  /* ============================================================
     ROUND QQ, his feedback on the round QM pictures. Read off the page on a
     fresh run, the same discipline as above.
     ============================================================ */
  try{
  const q=await ev(page,()=>{relPick(RUN.pick.map(function(n){return n.i;})); RUN.dose=4; RUN.plan=relPlan();
   relTicker(false); RUN.phase='run'; RUN.idx=0; RUN.pass=1; RUN.paused=false; RUN.look=false; RUN.heavy={}; relRender();
   var rel=document.getElementById('rel'), o={};
   o.sides=[].slice.call(document.querySelectorAll('#rel .rel-ln')).map(function(e){return e.getAttribute('aria-label');});o.rails=[].slice.call(document.querySelectorAll('#rel .rel-rh b')).map(function(e){return e.textContent;});
   o.inout=/inward|outward/i.test(rel.innerText);
   o.scr=!!document.querySelector('#rel .rel-scr, #rel .rel-scr-h');
   var i=RUN.plan.findIndex(function(k){return /truth/.test(k);}); RUN.idx=i; RUN.pass=1; relRender();
   o.prRef=(document.querySelector('#relpr .rel-prh')||{}).textContent; o.prHalf=(document.querySelector('#relpr .rel-sr:not(b)')||{}).textContent;
   o.recharge=/the recharge/.test(rel.innerText);
   RUN.idx=0; RUN.pass=1; relRender();
   /* the number column: a number on every row, and no Now or Next among them */
   var rows=[].slice.call(document.querySelectorAll('#relcarl .rel-cr-i[data-relh]')).filter(function(r){return r.getAttribute('data-relh')!=='end';});
   o.words=rows.map(function(r){return r.querySelector('.rel-cr-n').textContent;}).filter(function(t){return /now|next/i.test(t);});
   o.nums=rows.every(function(r){var p=+r.getAttribute('data-relh').split(':')[1]; return r.querySelector('.rel-cr-n').textContent===String(p+1);});
   var live=document.querySelector('#relcarl .rel-cr-i[aria-current="step"]');
   o.live=live?live.getAttribute('data-relh'):null;
   /* the three controls he named, on the screen and at the tap floor */
   o.ctl=['relpause','relstop','relbook'].map(function(id){var e=document.getElementById(id); if(!e)return {id:id};
    var r=e.getBoundingClientRect(); return {id:id,t:(e.getAttribute('aria-label')||e.textContent).trim(),w:r.width,h:r.height,
     seen:r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth};});
   return o;});
  ok(q.sides&&q.sides.length===4&&q.rails.join('|')==='Release|Reframe'&&q.sides.filter(x=>/left channel/.test(x)).length===2&&q.sides.filter(x=>/right channel/.test(x)).length===2&&!q.inout,'the two sides are Left channel and Right channel, and inward and outward are gone: '+JSON.stringify(q.sides));
  ok(q.scr===false&&q.prRef==='And now, reframe.'&&q.prHalf==='Reframe'&&!q.recharge,'no Release and Reframe bar under the list (1 December), the prompt names the half, and nothing says "the recharge": '+JSON.stringify([q.scr,q.prRef]));
  ok(q.words&&q.words.length===0&&q.nums,'every row carries its number, and no row reads Now or Next: '+JSON.stringify(q.words));
  ok(q.live==='0:1','the live row is still marked for a screen reader, aria-current on '+q.live);
  const cmap={}; (q.ctl||[]).forEach(c=>cmap[c.id]=c);
  ok(cmap.relstop&&cmap.relstop.t==='End session'&&cmap.relpause&&cmap.relpause.t==='Pause'&&cmap.relbook&&cmap.relbook.t==='Bookmark this line',
   'End session, Pause and Bookmark are on the running screen in his words: '+JSON.stringify(q.ctl&&q.ctl.map(c=>c.t)));
  ok((q.ctl||[]).length===3&&q.ctl.every(c=>c.w>=44&&c.h>=44&&c.seen),'each is at least 44 by 44 and inside the screen: '+JSON.stringify(q.ctl));
  await page.click('#relpause'); await page.waitForTimeout(120);
  const play=await ev(page,()=>({t:(document.getElementById('relpause')||{getAttribute:function(){return '';}}).getAttribute('aria-label'),p:RUN.paused}));
  ok(play.p===true&&/^Play$/.test((play.t||'').trim()),'Pause turns to Play while the run is held: '+JSON.stringify(play));
  await page.click('#relpause'); await page.waitForTimeout(120);
  await ev(page,()=>{relHush(); RUN.paused=true; relRender();});

  /* the bank pick: a count, Submit and Recycle, on RUN.heavy itself */
  await page.waitForTimeout(400);
  const kB=await (async()=>{const b=await page.evaluate(()=>{var r=document.querySelector('#relcarl .rel-cr-i[data-d="1"]'); if(!r)return null;
    var q=r.getBoundingClientRect(); return {k:r.getAttribute('data-relh'),x:q.left+q.width/2,y:q.top+q.height/2};});
   if(!b)return null;
   await page.mouse.move(b.x,b.y); await page.mouse.down();
   for(let s=1;s<=10;s++){await page.mouse.move(b.x+110*s/10,b.y); await page.waitForTimeout(16);}
   await page.mouse.up(); await page.waitForTimeout(350); return b.k;})();
  const bk=await ev(page,k=>{var o={k:k,h1:Object.assign({},RUN.heavy)};
   /* the printed count was struck 1 December; Submit carries it in its label */
   var n=function(){var m=/^Submit (\d+)/.exec((document.getElementById('relbksub')||{getAttribute:function(){return '';}}).getAttribute('aria-label')||'');
    return m&&+m[1]?m[1]:'\u2013';};
   o.label=!!document.getElementById('relbkn')||/lines? picked|swipe right on a line/i.test(document.getElementById('rel').innerText);
   o.n1=n(); o.heavyWords=/marked heavy|kept in your bank|weighted in your shadow/.test(document.getElementById('rel').innerText);
   /* a second pick by tap and a shadow mark beside them */
   var rows=[].slice.call(document.querySelectorAll('#relcarl .rel-cr-i[data-relh]')).filter(function(r){return r.getAttribute('data-relh')!==k&&r.getAttribute('data-relh')!=='end';});
   rows[0].click(); relMarkSet(rows[1].getAttribute('data-relh'),'shadow',rows[1]);
   o.n2=n(); o.sub0=document.getElementById('relbksub').disabled;
   document.getElementById('relbksub').click();
   o.h3=Object.assign({},RUN.heavy); o.n3=n(); o.sub1=document.getElementById('relbksub').disabled;
   o.word=(document.querySelector('#relcarl [data-relh="'+k+'"] .rel-cr-hv')||{}).textContent;
   /* a submitted line stays put under a tap, and Recycle leaves it */
   document.querySelector('#relcarl [data-relh="'+k+'"]').click(); o.h4=RUN.heavy[k];
   rows[2].click(); o.n5=n(); var tb=document.getElementById('relbksub').getBoundingClientRect(); o.tap=[tb.width,tb.height];
   document.getElementById('relbkrec').click(); o.h6=Object.assign({},RUN.heavy); o.n6=n();
   o.r2=rows[2].getAttribute('aria-pressed');
      return o;},kB);
  ok(bk.h1&&bk.h1[kB]==='bank'&&bk.n1==='1','a swipe right picks the line, and Submit says 1: '+JSON.stringify([bk.h1,bk.n1]));
  ok(bk.label===false,'no "Bank, lines picked" and no swipe instruction on the screen (1 December): '+JSON.stringify(bk.label));
  /* read on its own, with one mark in each pile, so a build that cannot reach
     the bank pick above still answers this one */
  const hw=await ev(page,()=>{var rows=[].slice.call(document.querySelectorAll('#relcarl .rel-cr-i[data-relh]')).filter(function(r){return r.getAttribute('data-relh')!=='end';});
   var keep=Object.assign({},RUN.heavy), a=rows[rows.length-1], b=rows[rows.length-2];
   relMarkSet(a.getAttribute('data-relh'),'bank',a); relMarkSet(b.getAttribute('data-relh'),'shadow',b);
   var t=document.getElementById('rel').innerText;
   RUN.heavy=keep; if(typeof relMarksRedraw==='function')relMarksRedraw(); else relRender();
   return /marked heavy|kept in your bank|weighted in your shadow/.test(t);});
  ok(hw===false,'the sentence counting lines marked heavy is gone from the screen, with a mark in each pile: '+JSON.stringify(hw));
  ok(bk.n2==='2'&&bk.sub0===false,'a tap picks a second, the shadow mark is not counted, and Submit is live: '+bk.n2);
  ok(bk.h3&&Object.keys(bk.h3).filter(k=>bk.h3[k]==='kept').length===2&&Object.keys(bk.h3).filter(k=>bk.h3[k]==='shadow').length===1
   &&bk.n3==='–'&&bk.sub1===true&&bk.word==='Banked','Submit moves both picks into the bank, leaves the shadow mark, and the count empties: '+JSON.stringify([bk.h3,bk.n3,bk.word]));
  ok(bk.h4==='kept','a submitted line is not taken off by a tap: '+bk.h4);
  ok(bk.n5==='1'&&Object.keys(bk.h6).filter(k=>bk.h6[k]==='kept').length===2&&Object.keys(bk.h6).filter(k=>bk.h6[k]==='bank').length===0
   &&bk.n6==='–'&&bk.r2==='false','Recycle takes back the one unsubmitted pick, unmarked, and leaves what was submitted: '+JSON.stringify([bk.n5,bk.h6,bk.n6]));
  ok(bk.tap&&bk.tap[0]>=44&&bk.tap[1]>=44,'Submit is at the tap floor: '+JSON.stringify(bk.tap));

  /* bookmark: the line being said, on the row, off again, and on the results */
  const bm=await ev(page,()=>{var o={}; RUN.look=false; relRender();
   var k=RUN.idx+':'+RUN.pass;
   document.getElementById('relbook').click(); o.on=!!RUN.books[k]; o.row=!!document.querySelector('#relcarl [data-relh="'+k+'"][data-book]');
   o.pressed=document.getElementById('relbook').getAttribute('aria-pressed');
   document.getElementById('relbook').click(); o.off=!RUN.books[k]&&!document.querySelector('#relcarl [data-relh="'+k+'"][data-book]');
   document.getElementById('relbook').click();
   o.u0=CURP.meter.unique.length; o.c0=compute().DQ;
   return o;});
  ok(bm.on&&bm.row&&bm.pressed==='true','Bookmark marks the line being said, on its row: '+JSON.stringify(bm));
  ok(bm.off,'and a second press takes it off');

  /* CQ, DQ AND THEIR MOVES ARE HELD FOR THE END, 6 December, his words on
     the live screen: "the CQ, DQ stuff, save that for the congratulations end
     screen." Round QQ printed CQ and Up on the run; nothing of the four is on
     the running screen now, read or not read, and the results carry them. */
  const cq0=await ev(page,()=>{RUN.proj=null; relRender();
   return {fig:!!document.getElementById('relcq'),up:!!document.getElementById('relcqup'),
    figs:document.querySelectorAll('#rel .rel-fig').length,
    mean:(document.getElementById('relfigmean')||{}).textContent,answered:compute().answered};});
  ok(cq0.answered===0&&!cq0.fig&&!cq0.up&&cq0.figs===0&&cq0.mean==null,
   'on the run, with no law answered, no CQ, DQ, Down or Up figure is on the screen: '+JSON.stringify(cq0));
  const cq=await ev(page,()=>{SI.forEach(function(l){CURP.laws[l.nm]=5; S.law[l.nm]=5;}); compute();
   RUN.proj=null; RUN.idx=Math.min(5,RUN.plan.length-1); RUN.pass=2; relRender();
   var o={proj:RUN.proj&&RUN.proj.cq, cq0:compute().CQ, work:JSON.stringify(CURP.work||{})};
   o.runFigs=document.querySelectorAll('#rel .rel-fig').length;
   o.mean=(document.getElementById('relfigmean')||{}).textContent;
   var j=RUN.idx; o.want=o.proj?o.proj[j]+(RUN.pass/RUN.dose)*(o.proj[j+1]-o.proj[j]):null;
   RUN.halted=false; RUN.idx=RUN.plan.length; relCoolDown();
   o.after=compute().CQ; o.end=o.proj?o.proj[o.proj.length-1]:null; o.rec0=RUN.cq0;
   if(RUN.settleAt){RUN.settleAt-=REL_SETTLE_S*1000;relSecond();}
   o.res=[].slice.call(document.querySelectorAll('#relrscq .rel-basev b')).map(function(e){return +e.textContent;});
   o.tips=[].slice.call(document.querySelectorAll('#rel .rel-fig > span, #rel .rel-baseh .tipu')).map(function(e){return [e.textContent,e.getAttribute('data-tip')||''];});
   o.sec=[].slice.call(document.querySelectorAll('#rel .rel-rs-h')).map(function(e){return e.textContent;});
   o.books=(document.getElementById('relbooks')||{}).textContent;
   return o;});
  ok(cq.proj&&cq.proj.length>1&&cq.proj[cq.proj.length-1]>cq.proj[0],'with laws answered the run projects CQ rising: '+JSON.stringify(cq.proj&&[cq.proj[0],cq.proj[cq.proj.length-1]]));
  ok(cq.want!=null&&cq.runFigs===0&&cq.mean==null,'with laws answered the run still projects, and still prints no figure mid run: '+JSON.stringify([cq.runFigs,cq.want]));
  ok(['DQ','Down','Your baseline, CQ'].every(w=>cq.tips.some(t=>t[0]===w&&t[1].length>10)),
   'on the results CQ, DQ and Down each say what they are on hover and tap: '+JSON.stringify(cq.tips));
  ok(cq.end!=null&&Math.abs(cq.end-cq.after)<1e-9,'the projection lands exactly on the CQ the record reads after the write: '+JSON.stringify([cq.end,cq.after]));
  ok(Math.abs(cq.res[0]-cq.rec0)<0.006&&Math.abs(cq.res[1]-cq.after)<0.006&&cq.res[1]>cq.res[0],
   'the results show the baseline CQ before and after, and it rose: '+JSON.stringify([cq.res,cq.after,cq.rec0]));
  ok(cq.sec.indexOf('Bookmarked')>=0&&/not saved to your record/.test(cq.books||''),'the bookmarked line is on the results, and they say it is not saved to the record: '+JSON.stringify(cq.books));
  }catch(e){ok(false,'round QQ could not run: '+e.message.split('\n')[0]);}
  /* ============================================================
     ROUND QR, 3 October. His words over a picture of the run: "this version
     just simplify the UI and remember the progression starts with dot dot dot
     that I am and it's the color of the chakra being." Read off the page on a
     fresh run. Known bad: run against 0634a16's own source.html, the build
     before it, every check in this block fails.
     ============================================================ */
  try{
  /* the results of the run above are still drawing; Chromium's headless shell
     intermittently dies on a relPick that lands while they draw, so they are given a moment first */
  await page.waitForTimeout(900);
  const qr=await ev(page,()=>{relPick(RUN.pick.map(function(n){return n.i;})); RUN.dose=4; RUN.plan=relPlan();
   relTicker(false); RUN.phase='run'; RUN.idx=0; RUN.pass=2; RUN.paused=true; RUN.look=false; RUN.heavy={}; relRender();
   var o={passes:[]};
   /* every release pass is "that I am" and the card's own line p places on
      from the head, read straight off the engine's card (relLine), 1 December */
   (RUN.plan||[]).forEach(function(k,i){var at=relAt(i); if(!at||at.ch[2]!=='limit')return;
    for(var p=1;p<RUN.dose;p++){var L=relLine(at.n,at.ch[0]+at.ch[2],at.line+p), h=L?L.text:'';
     var tail=h.indexOf(C3_STEM)===0?h.slice(C3_STEM.length).split(/\.\s/)[0].replace(/\.$/,'').trim():null;
     o.passes.push({t:relStepAt(at,p).text,want:tail?'that I am '+tail+'.':null});}});
   var tl=document.querySelector('#rel .rel-cr-i.now .rel-tail');
   o.liveTail=tl?tl.textContent:null;
   o.liveDot=tl?getComputedStyle(tl,'::before').content:null;
   o.liveLine=(document.querySelector('#rel .rel-line')||{}).textContent||'';
   o.prompt=(document.querySelector('#relpr b')||{}).textContent||'';
   /* every row in its seat's colour, the next address in its own */
   var rows=[].slice.call(document.querySelectorAll('#relcarl .rel-cr-i[data-relh]')).filter(function(r){return r.getAttribute('data-relh')!=='end';});
   o.cols=rows.map(function(r){var at=relAt(+r.getAttribute('data-relh').split(':')[0]);
    return {got:r.style.getPropertyValue('--c'),want:at&&at.n?seatCol(at.n.b):null};});
   o.cBad=o.cols.filter(function(c){return !c.want||c.got!==c.want;}).length;
   var now=document.querySelector('#relcarl .rel-cr-i.now');
   o.nowCol=now?getComputedStyle(now).color:null; var nx=document.querySelector('#relcarl .rel-cr-i[data-d="1"]'); o.nextCol=nx?getComputedStyle(nx).color:null; o.inkCol=getComputedStyle(document.querySelector('#relpr b')).color;
   /* the channel heading is heard and not drawn, and says no pole */
   o.heads=[].slice.call(document.querySelectorAll('#relcarl .rel-cr-h')).filter(function(h){return /channel/.test(h.textContent);})
    .map(function(h){var r=h.getBoundingClientRect(); return {t:h.textContent,w:r.width,h:r.height};});
   /* no side word under the scrub, the top word hidden on the list */
   o.scrWords=((document.querySelector('#rel .rel-scr-sg')||{}).textContent||'').trim();
   var wd=document.querySelector('#rel .rel-word'); o.word=wd?getComputedStyle(wd).visibility:null;
   /* the row carries what moves; the session's size is on the plate */
   o.figs=[].slice.call(document.querySelectorAll('#relft .rel-figs .rel-fig span')).map(function(e){return e.textContent;});
   o.plate=(document.querySelector('#relhd')||{}).textContent||'';
   var fg=document.querySelector('#relft .rel-figs'), ft=document.getElementById('relfoot');
   o.figB=fg?fg.getBoundingClientRect().bottom:null; o.footT=ft?ft.getBoundingClientRect().top:null;
   return o;});
  const bad=qr.passes.filter(p=>!p.want||p.t!==p.want);
  ok(qr.passes.length>0&&bad.length===0,'every release pass reads "that I am" and the card\'s own line at its place, '+qr.passes.length+' checked'
   +(bad.length?': '+bad.slice(0,3).map(p=>p.t+' (want '+p.want+')').join(' | '):', first "'+(qr.passes[0]||{}).t+'"'));
  ok(qr.passes.every(p=>!/^I (let go of|give up|forgive myself for) /.test(p.t)),'and none says I let go of, I give up or I forgive myself for');
  ok(/^that I am /.test(qr.liveTail||'')&&/…/.test(qr.liveDot||'')&&qr.liveLine===qr.liveTail&&/feeling$/.test(qr.prompt),
   'on screen the live pass continues the pinned prompt, "... that I am", and is said as shown: '+JSON.stringify([qr.prompt,qr.liveDot,qr.liveTail]));
  ok(qr.cols.length>0&&qr.cBad===0,'every row of the list is set in its own seat\'s colour, '+qr.cols.length+' rows, '+qr.cBad+' wrong: '+JSON.stringify(qr.cols.slice(0,2)));
  ok(qr.nowCol&&qr.nextCol&&qr.nowCol!==qr.nextCol,'and the live line is set apart from the lines either side of it (full ink against grey, the approved pop-up): '+JSON.stringify([qr.nowCol,qr.nextCol]));
  ok(qr.heads.length>0&&qr.heads.every(h=>h.w<=1&&h.h<=1&&/^(Release|Reframe), (left|right) channel$/.test(h.t)),
   'the channel heading is for a screen reader only and names no pole: '+JSON.stringify(qr.heads.slice(0,2)));
  ok(qr.scrWords==='','the scrub carries no left or right under its segments: '+JSON.stringify(qr.scrWords));
  ok(qr.word==='visible','the top word names the page on the list, as the approved pop-up has it: '+qr.word);
  /* release lines since 17 October, the setup's own count: the plate added
     the reframe half and said twice the setup's number (tests/releasechain.js 6) */
  /* 1 December: the plate's "Pass 2 of 100 · address 1 of 3 · 600 release
     lines this session" and Remaining are struck; the top right has the time */
  /* 6 December: the readings row itself is held for the results */
  ok(qr.figs.length===0&&qr.figB==null&&!/Pass \d|this session|address \d/.test(qr.plate),
   'no readings row on the run, and the plate counts no passes, addresses or session: '+JSON.stringify([qr.figs,qr.plate]));
  }catch(e){ok(false,'round QR could not run: '+e.message.split('\n')[0]);}
  /* ============================================================
     P0, 1 December. His words over a screenshot of five rows at Pride, Solar,
     Celiac Plexus, every one reading "... that I am completely overwhelmed
     and cannot turn it off.": "the text is being repeated. This is not using
     my rules." Read off the page as the eye sees it, the .rel-tail of each
     row, at the address in his screenshot, at a dose of five. Every block
     must show five different lines, the printed Anger card's own five a side,
     and the five truths on the reframe. Known bad: against 281fe849's own
     source.html every block shows one line five times and this fails.
     ============================================================ */
  try{
  await page.waitForTimeout(900);
  const p0=await ev(page,()=>{relPick([33]); RUN.dose=5; RUN.plan=['33:Llimit:0','33:Rlimit:0','33:Ltruth:0','33:Rtruth:0'];
   relTicker(false); RUN.phase='run'; RUN.idx=0; RUN.pass=0; RUN.paused=true; RUN.look=false; RUN.heavy={}; relRender();
   var by={};
   [].slice.call(document.querySelectorAll('#relcarl .rel-cr-i[data-relh]')).forEach(function(r){
    var k=r.getAttribute('data-relh'); if(k==='end')return; var i=k.split(':')[0];
    if(+i>3)return; (by[i]=by[i]||[]).push((r.querySelector('.rel-tail')||r.querySelector('.rel-cr-t')).textContent);});
   return {nm:(relAt(0)||{n:{}}).n.k,by:by};});
  const blocks=Object.keys(p0.by||{});
  ok(p0.nm==='Pride'&&blocks.length===4,'the P0 run is at Pride, four blocks drawn: '+JSON.stringify([p0.nm,blocks.length]));
  blocks.forEach(b=>{const rows=p0.by[b], u=new Set(rows).size;
   ok(rows.length===5&&u===5,'block '+b+' at Pride shows five different lines, not one repeated: '+u+' distinct of '+rows.length+': '+JSON.stringify(rows.slice(0,2)));});
  }catch(e){ok(false,'P0 distinct lines could not run: '+e.message.split('\n')[0]);}
  /* ============================================================
     THE GENERATOR, 1 December. His words, after the P0 fix still came round
     to the first line at a dose of a hundred: "Source AI should be
     auto-generating these based off of the rules that I've given it."
     Read off the page at a dose of a hundred, at Pride (the printed Anger
     card, five lines a side) and at Fear (an axes card, one statement): every
     block shows fifty different lines and then comes round, his lines carry
     no mark, and every line past them wears srcMark and the src-ai
     treatment with the generator's own tip. Known bad: against fc7b4985's
     source.html, the P0 fix alone, the Pride block shows five and Fear one.
     ============================================================ */
  try{
  const gn=await ev(page,()=>{var out={};
   [[33,'Pride'],[1,'Fear']].forEach(function(a){
    relPick([a[0]]); RUN.dose=100; RUN.plan=[a[0]+':Llimit:0',a[0]+':Rlimit:0',a[0]+':Ltruth:0',a[0]+':Rtruth:0'];
    relTicker(false); RUN.phase='run'; RUN.idx=0; RUN.pass=0; RUN.paused=true; RUN.look=false; RUN.heavy={}; relRender();
    var by={};
    [].slice.call(document.querySelectorAll('#relcarl .rel-cr-i[data-relh]')).forEach(function(r){
     var k=r.getAttribute('data-relh'); if(k==='end')return; var ip=k.split(':'); if(+ip[0]>3)return;
     var t=r.querySelector('.rel-cr-t'), mk=t&&t.querySelector('.src-mk');
     (by[ip[0]]=by[ip[0]]||[]).push({p:+ip[1],tail:(r.querySelector('.rel-tail')||t).textContent,
      ai:!!(t&&t.classList.contains('src-ai')),tip:mk?mk.getAttribute('data-tip'):null,
      col:t?getComputedStyle(t).fontStyle:null});});
    var at=(relAt(0)||{n:{}}).n, dp=cardDepth(at.cf,'f');
    /* where his lines sit, read off the page's own c3Top: the peak on the
       arc (Fear and Anger since 13 December), the top of the side elsewhere */
    out[a[1]]={nm:at.k,by:by,depth:dp,top:typeof c3Top==='function'?c3Top(dp||1,at.cf):50-(dp||1)};});
   /* read so a build without the generator still draws, and fails by name */
   out.tip=typeof C3_GEN_TIP==='string'?C3_GEN_TIP:null; return out;});
  [['Pride',5],['Fear',1]].forEach(([nm,d])=>{
   const g=gn[nm]||{}, bs=Object.keys(g.by||{});
   ok(g.nm===nm&&bs.length===4,'the generator run at '+nm+' draws four blocks: '+JSON.stringify([g.nm,bs.length]));
   bs.forEach(b=>{const rows=g.by[b], first=rows.slice(0,50).map(r=>r.tail), u=new Set(first).size;
    ok(rows.length===100&&u===50,nm+' block '+b+' shows fifty different lines at a dose of a hundred: '+u+' distinct of the first 50');
    /* row 0 is the head, said whole, and row 50 is a pass on the same line,
       said short, so the cycle is read from row 1 */
    ok(rows.slice(51).every((r,i)=>r.tail===rows[i+1].tail),nm+' block '+b+' then comes round, pass 51 on is pass 1 on again, the same key the same sentence');
    /* his lines sit at the top of the side since 13 December, and at the
       peak of the arc on Fear and Anger since the arc (c3Top) */
    const top=g.top, mine=r=>r.p%50>=top&&r.p%50<top+d;
    const his=rows.filter(mine), src=rows.filter(r=>!mine(r));
    ok(his.every(r=>!r.ai&&!r.tip),nm+' block '+b+': his '+d+' printed line'+(d>1?'s carry':' carries')+' no mark');
    ok(src.length&&src.every(r=>r.ai&&r.tip===gn.tip),nm+' block '+b+': every generated line wears the mark and the src-ai treatment, with the generator\'s tip, '
     +src.filter(r=>r.ai&&r.tip===gn.tip).length+' of '+src.length);});});
  }catch(e){ok(false,'the generator on screen could not run: '+e.message.split('\n')[0]);}
  /* P0: a refused release save must not manufacture server evidence,
     ritual completion, or a misleading early-stop notice. */
  const saveFault=await ev(page,()=>{
   var ids=(RUN.pick||[]).slice(0,1).map(function(n){return n.i;});
   if(!ids.length)return {error:'no selected address'};
   relPick(ids);
   RUN.dose=4; RUN.plan=relPlan(); RUN.phase='run'; RUN.idx=Math.min(1,RUN.plan.length-1);
   RUN.pass=0; RUN.paused=true; RUN.halted=true; RUN.reach=null; RUN.done=false;
   RUN.rerun=false; RUN.open=true; RUN.first=true;
   var ps=pSaveSnap, cp=authFunnelCheckpoint, rit=ritRelDone, calls={checkpoint:0,ritual:0};
   var beforeRecord=JSON.stringify(CURP);
   var thrown=null, out=null;
   pSaveSnap=function(){return false;};
   authFunnelCheckpoint=function(){calls.checkpoint++;return Promise.resolve({ok:true});};
   ritRelDone=function(){calls.ritual++;return 1;};
   try{
    var logStart=typeof MSG_LOG!=='undefined'?MSG_LOG.length:0;
    relCoolDown();
    out={saved:RUN.saved, ask:RUN.ask, ritualDone:RUN.ritDone, calls:calls,
     recordRestored:JSON.stringify(CURP)===beforeRecord,
     status:typeof MSG_LOG!=='undefined'?MSG_LOG.slice(logStart).map(function(m){return m.msg||'';}).join('|'):(document.getElementById('status')||{}).textContent||'', halted:RUN.halted};
   }catch(e){thrown=String(e&&e.message||e);}
   finally{pSaveSnap=ps;authFunnelCheckpoint=cp;ritRelDone=rit;relTicker(false);}
   return thrown?{error:thrown}:out;
  });
  ok(!saveFault.error&&saveFault.saved===false,'a refused save stays marked unsaved: '+JSON.stringify(saveFault));
  ok(!saveFault.error&&saveFault.calls.checkpoint===0&&saveFault.calls.ritual===0&&saveFault.ritualDone===0&&saveFault.ask===false,
   'failed release cannot checkpoint, finish a ritual, or ask for an answer: '+JSON.stringify(saveFault));
  ok(!saveFault.error&&saveFault.recordRestored===true,
   'failed release restores the in-memory profile so a later unrelated save cannot commit its changes: '+JSON.stringify(saveFault.recordRestored));
  ok(!saveFault.error&&/would not save/i.test(saveFault.status),'stopping an unsaved run does not overwrite the save failure notice: '+JSON.stringify(saveFault.status));

  /* and the app comes back when it closes */
  await ev(page,()=>{relClose();}); await page.waitForTimeout(400); /* CHANGED 21 December: the close plays 200 ms first */
  const back=await ev(page,()=>{return {app:getComputedStyle(document.querySelector('.app')).visibility,
   cls:document.body.classList.contains('rel-on')};});
  ok(back.app==='visible'&&!back.cls,'closing puts the app back: '+JSON.stringify(back));

  ok(errs.length===0,'no page error at '+W+': '+errs.join(' | '));
  await page.close();}
 /* ONE OPENING SCREEN AND THE MUSIC SWITCH, 2 January: the three guided lines
    stand together with the one being said marked, one Skip passes all three,
    and the Music switch is off until pressed, plays only while the run is
    playing and sits at least 12 dB under the voice on rendered sound */
 {const page=await browser.newPage({viewport:{width:1440,height:900}}); const errs=[];
  page.on('pageerror',e=>errs.push(e.message));
  await page.goto(FILE); await booted(page);
  await page.evaluate(()=>{relPick(qpgIds('I judge myself'),{});RUN.phase='opening';RUN.line=0;relRender();});
  await page.waitForTimeout(500);
  const three=()=>page.evaluate(()=>({on:[...document.querySelectorAll('#rel .rel-three>div')].map(e=>e.classList.contains('rel-speak')?1:0).join(''),
   y:[...document.querySelectorAll('#rel .rel-three>div')].map(e=>Math.round(e.getBoundingClientRect().y)).join(),
   text:[...document.querySelectorAll('#rel .rel-three>div')].map(e=>e.textContent).join('|'),want:relGuided().join('|'),
   line:RUN.line,music:!!REL_MUSIC.g,sw:(document.getElementById('relmusic')||{ariaChecked:null}).ariaChecked,on0:relMusicOn()}));
  const a=await three();
  ok(a.text===a.want&&a.on==='100','one screen holds the three guided lines, the first one marked: '+JSON.stringify(a));
  ok(!a.on0&&!a.music,'music is off until the person turns it on: '+JSON.stringify(a));
  await page.evaluate(()=>relAdvance()); await page.waitForTimeout(400);
  const b=await three();
  ok(b.on==='010'&&b.y===a.y,'the next step marks the next line and nothing moves: '+JSON.stringify([a.y,b.y,b.on]));
  await page.evaluate(()=>{relAudioSet('music',true);relRender();}); await page.waitForTimeout(600);
  ok((await three()).music,'Music on plays under a running release');
  await page.click('#relpause'); await page.waitForTimeout(600);
  ok(!(await three()).music,'Pause stops the music');
  await page.click('#relpause'); await page.waitForTimeout(600);
  await page.click('#relopskip'); await page.waitForTimeout(600);
  const c=await three();
  ok(c.line===3&&c.on===''&&c.music,'one Skip passes all three and the run goes on with its music: '+JSON.stringify(c));
  await page.click('#relstop'); await page.waitForTimeout(900);
  ok(!(await three()).music,'End stops the music');
  const db=await page.evaluate(async()=>{const ac=new OfflineAudioContext(2,44100*40,44100);
   const g=medGraph(ac,ac.destination,medPlan({id:'love'},20,medOrder(null)),{from:0,at:0,spk:true,surround:false,only:'music',id:'love',rise:4});g.pump(40);
   const d=(await ac.startRendering()).getChannelData(0);let z=0,n=0;for(let i=44100*8;i<d.length;i++){z+=d[i]*d[i];n++;}
   return {music:20*Math.log10(Math.sqrt(z/n)*REL_MUSIC_RMS/REL_MUSIC_RAW),voice:20*Math.log10(MED_LINE_RMS)};});
  ok(db.voice-db.music>=12&&db.voice-db.music<=26,'the music sits well under the voice and can still be heard: '+JSON.stringify(db));
  ok(errs.length===0,'no page error with the music on: '+errs.join(' | '));
  await page.close();}
 await browser.close();
 console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
 process.exit(FAIL?1:0);
})();
