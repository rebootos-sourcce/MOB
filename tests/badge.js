/* THE BADGE PICTURES, 25 December. Fourteen banners on the Achievements
   page, three across and one on a phone: nothing is drawn as earned that is
   not, a rest is a still drawn once and only when near the screen, a level
   earned by a press lands once, one thing moves at a time, a still page is
   still. */
const {chromium}=require('playwright'), path=require('path');
const URL_='file://'+path.resolve(process.env.BUILD||path.join(__dirname,'..','source.html'))+'?dev=1';
let n=0; const fails=[];
const ok=(c,m)=>{n++; if(!c){fails.push(m); console.log('  FAIL  '+m);}};
(async()=>{
 const b=await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
 for(const [W,H] of [[1600,1000],[390,844]]){
  const cx=await b.newContext({viewport:{width:W,height:H}}), p=await cx.newPage(), errs=[], tag='@'+W+' ';
  p.on('pageerror',e=>errs.push(e.message));
  await p.goto(URL_); await p.waitForFunction(()=>isBooted(),null,{timeout:60000});
  ok(await p.evaluate(()=>!BADGEART.built().length&&!BADGEART.loop()),tag+'no picture is built at start, and the rest loop is off');
  /* days: kept days on Liberation; dated: its newest level was earned by a press */
  const show=async(days,dated)=>{await p.evaluate(([days,dated])=>{loadP(0); const id='ch:st:OR', today=ritToday0();
    CURP.practice=CURP.practice||practiceBlank(); CURP.practice.chal=days?[{id:id,did:Array.from({length:days},(_,i)=>today-days+1+i)}]:[];
    CURP.achieve=achBlank();
    for(let L=1;L<=chalLevelOfDays(days);L++)CURP.achieve.marks.push({k:'lv:'+L+':'+id,at:dated&&L===chalLevelOfDays(days)?new Date().toISOString():null,v:CHAL_RULE,ev:['day:'+today+':'+id]});
    STORE.set('source.badge:'+CURP.id+':'+id,''); try{rdClose();}catch(e){} STORE.set(ACH_LAST_KEY+CURP.id,''); ACH.sel=null;
    setTab(TAB.RITUAL); render(); setTab(TAB.ACHIEVE); render(); window.scrollTo(0,0);},[days,dated]);
   await p.waitForTimeout(250);
   return p.evaluate(()=>({one:BADGEART.one('ch:st:OR'),st:BADGEART.state()}));};
  /* one number per window of Liberation's banner: how bright its middle is */
  const lit=()=>p.evaluate(()=>{const c=document.querySelector('#ach .bdg-c[data-badge="ch:st:OR"]'), x=c.getContext('2d'), u=(c.width-48)/34;
    return [3,10,17,24,31].map(cx=>{const d=x.getImageData(Math.round(24+(cx-2.5)*u),Math.round(c.height/2-2.5*u),Math.round(5*u),Math.round(5*u)).data; let s=0;
     for(let i=0;i<d.length;i+=4)if(d[i]+d[i+1]+d[i+2]>260)s++; return Math.round(s*(1600*1600)/(c.width*c.width));});});
  const none=await show(0,false), a=await lit();
  const lay=await p.evaluate(()=>{const B=[...document.querySelectorAll('#ach .ach-ban')], R=B.map(b=>b.getBoundingClientRect()), wrap=document.querySelector('#ach .ach-bans').getBoundingClientRect(), band=document.querySelector('#ach .ach-band').getBoundingClientRect();
    const top=R[0].top, across=R.filter(r=>Math.abs(r.top-top)<2).length, last=R.filter(r=>Math.abs(r.top-R[R.length-1].top)<2);
    return {n:B.length,across:across,last:last.length,off:Math.round((last[0].left-wrap.left)-(wrap.right-last[last.length-1].right)),
     w:Math.round(wrap.width-band.width),gap:R[1].top===top?Math.round(R[1].left-R[0].right):20,
     ratio:(()=>{const s=B[0].querySelector('.ach-stw').getBoundingClientRect(); return +(s.width/s.height).toFixed(1);})(),
     circles:document.querySelectorAll('#ach .ach-ic[data-kind="station"]').length,
     built:BADGEART.built().length,drawn:B.filter(b=>BADGEART.one(b.getAttribute('data-id')).drawn).length};});
  ok(lay.n===14&&lay.circles===0,tag+'fourteen banners and no second circle for a challenge '+JSON.stringify(lay));
  ok(lay.across===(W>600?3:1)&&lay.gap===20&&Math.abs(lay.off)<=1&&Math.abs(lay.w)<=1&&Math.abs(lay.ratio-2.9)<=.1,tag+'three across (one on a phone), 20 apart, the last row centred, as wide as the seat rows '+JSON.stringify(lay));
  /* a tall desktop screen holds nearly all fourteen; a phone holds a few */
  ok(lay.drawn>0&&(W>600||lay.drawn<14),tag+'only the banners near the screen are drawn: '+lay.drawn+' of 14');
  ok(none.one.lv===0&&none.st.mode==='',tag+'nothing earned, still '+JSON.stringify(none));
  const two=await show(25,false), c=await lit();
  ok(two.one.lv===2&&two.st.mode==='',tag+'old levels never play: two earned at rest '+JSON.stringify(two));
  ok(c[0]>a[0]+200&&c[1]>a[1]+200&&c[4]<c[0]/3,tag+'two windows are lit and the last is not: none '+a+' two '+c);
  ok(/Level 2\./.test(await p.evaluate(()=>document.querySelector('#ach .ach-ban[data-id="ch:st:OR"]').getAttribute('data-tip'))),tag+'the banner tells the level on hover');
  const fresh=await show(13,true);
  ok(fresh.st.mode==='land'&&fresh.st.on==='ch:st:OR'&&fresh.one.from===0&&fresh.one.lv===1,tag+'a level earned by a press lands once '+JSON.stringify(fresh));
  await p.waitForTimeout(2200);
  ok(await p.evaluate(()=>BADGEART.mode())==='',tag+'and then holds still');
  const again=await p.evaluate(()=>{setTab(TAB.RITUAL);render();setTab(TAB.ACHIEVE);render();return BADGEART.mode();});
  ok(again==='',tag+'and does not land again on the next visit');
  await show(13,true);
  await p.locator('#ach .ach-ban[data-id="ch:st:OR"]').click();
  ok(await p.evaluate(()=>{const r=document.getElementById('rdrill'); return !!(r&&r.style.display!=='none'&&r.offsetHeight>0);}),tag+'a press while a piece is landing opens the card');
  await p.evaluate(()=>{try{rdClose();}catch(e){}});
  await show(63,false);
  const ban='#ach .ach-ban[data-id="ch:st:OR"]';
  await p.locator(ban).click();
  const pl=await p.evaluate(()=>({m:BADGEART.playing(),card:/Liberation|Order|Level/.test((document.getElementById('rdrill')||{}).textContent||''),sel:!!document.querySelector('#ach .ach-ban.sel')}));
  const stays=await p.evaluate(()=>{const r=document.getElementById('rdrill'); return !!(r&&r.style.display!=='none'&&r.offsetHeight>0);});
  ok(stays,tag+'and the card stays open after the press');
  ok(pl.m==='ch:st:OR'&&pl.card&&pl.sel,tag+'a press opens the card and a finished one plays in place '+JSON.stringify(pl));
  /* a second finished one takes over: one at a time */
  const one=await p.evaluate(()=>{BADGEART.play('ch:st:OR'); const t=document.createElement('div'); BADGEART.banner(t,'x:ch:st:TU','ch:st:TU',5,5); document.querySelector('#ach .ach-ban[data-id="ch:st:TU"] .ach-stw').replaceChildren(t.firstChild);
    const x=BADGEART.play('ch:st:TU'); return {x:x,m:BADGEART.playing()};});
  ok(one.x&&one.m==='ch:st:TU',tag+'one story at a time '+JSON.stringify(one));
  await p.evaluate(()=>{BADGEART.end(); BADGEART.play('ch:st:OR');});
  ok(await p.evaluate(()=>BADGEART.playing())==='ch:st:OR',tag+'a story can be asked for again');
  await p.evaluate(()=>{BADGEART.end(); try{rdClose();}catch(e){}});
  ok(await p.evaluate(()=>BADGEART.mode())==='',tag+'and ended');
  const f=await lit();
  ok(f[4]>a[4]+200,tag+'the finished picture stands: '+f);
  const cost=await p.evaluate(()=>{const x=document.createElement('canvas'); x.width=innerWidth<=600?960:1600; x.height=innerWidth<=600?336:560; const g=x.getContext('2d'), P=[];
    for(let t=0;t<10;t+=.25){const s=performance.now(); BADGEART.frameFor('ch:st:OR',g,t); g.getImageData(0,0,1,1); P.push(performance.now()-s);} P.sort((a,b)=>a-b); return {p50:P[P.length>>1],p95:P[Math.floor(P.length*.95)]};});
  console.log('  '+tag+'frame time ms '+JSON.stringify(cost));
  /* every picture draws at five and names a real challenge */
  const all=await p.evaluate(()=>BADGEART.ids().filter(id=>/^ch:st:/.test(id)).map(id=>{const x=document.createElement('canvas'); x.width=1600; x.height=560; const g=x.getContext('2d');
    BADGEART.frameFor(id,g,12); const d=g.getImageData(0,0,1600,560).data; let s=0; for(let i=0;i<d.length;i+=64)if(d[i]+d[i+1]+d[i+2]>260)s++;
    return {id:id,nm:BADGEART.name(id),lit:s,row:!!achOne(id)};}));
  ok(all.length===14&&all.every(r=>r.row&&r.nm&&r.lit>50),tag+'every picture names a real challenge and draws: '+JSON.stringify(all));
  /* THE SINGLES: saboteurs, fetters, seals and marks. A still 48 px picture
     each, one line saying what it is, and its turn in the card */
  await p.evaluate(()=>{loadP(0); CURP.achieve=achBlank(); CURP.achieve.marks.push({k:'mark:first',at:null,v:1,ev:['legacy']}); try{rdClose();}catch(e){} ACH.sel=null; setTab(TAB.RITUAL); render(); setTab(TAB.ACHIEVE); render();});
  await p.waitForTimeout(600);
  const sing=await p.evaluate(()=>{const T=[...document.querySelectorAll('#ach .ach-ic')], bare=T.filter(e=>!e.querySelector('.ach-pic')&&!/^(found|whole)$/.test(e.dataset.kind)).map(e=>e.dataset.id);
    const ink=id=>{const c=document.querySelector('#ach .ach-ic[data-id="'+id+'"] .ach-pic'); if(!c)return 0; c.scrollIntoView(); BADGEART.tile(c,id,0,c.getAttribute('data-st')); const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data; let s=0; for(let i=0;i<d.length;i+=4)if(d[i]+d[i+1]+d[i+2]>120)s++; return s;};
    return {bare:bare,later:ink('ch:sab:judge'),mode:BADGEART.mode()};});
  ok(!sing.bare.length&&sing.later>40&&sing.mode==='',tag+'every saboteur, fetter, seal and mark wears its picture, a not yet one still shows, and nothing moves '+JSON.stringify(sing));
  const every=await p.evaluate(()=>BADGEART.ids().filter(id=>!/^ch:st:/.test(id)).map(id=>{const x=document.createElement('canvas'); x.width=x.height=640; const g=x.getContext('2d');
    BADGEART.frameFor(id,g,3); const d=g.getImageData(0,0,640,640).data; let s=0; for(let i=0;i<d.length;i+=64)if(d[i]+d[i+1]+d[i+2]>200)s++; return {id:id,lit:s,row:!!achOne(id)};}).filter(r=>!r.row||r.lit<30));
  ok(!every.length,tag+'every single names a real target and draws full size: '+JSON.stringify(every));
  const open=async id=>{await p.locator('#ach .ach-ic[data-id="'+id+'"]').click(); await p.waitForTimeout(120);
    return p.evaluate(()=>{const c=document.querySelector('#rdrill .ach-card'); return {m:BADGEART.playing(),mode:BADGEART.mode(),pic:!!(c&&c.querySelector('.bdg-card')),line:((c&&c.querySelector('.ach-how'))||{}).textContent||'',parts:c?[...c.querySelectorAll('.ach-parts li')].map(l=>l.textContent):[]};});};
  const sab=await open('ch:sab:judge');
  ok(sab.pic&&sab.mode===''&&/Judge, a saboteur\. Earned when/.test(sab.line),tag+'a not yet saboteur opens still, with its line '+JSON.stringify(sab));
  const mk=await open('mark:first');
  ok(mk.pic&&(W<600||mk.m==='card')&&mk.line==='First run. Mark one ritual done.',tag+'an earned mark takes its turn in the card '+JSON.stringify(mk));
  if(W<600){ok(await p.evaluate(()=>BADGEART.mode())==='',tag+'the card is below the page: the turn waits'); await p.locator('#rdrill .bdg-card').scrollIntoViewIfNeeded(); await p.waitForTimeout(400); ok(await p.evaluate(()=>BADGEART.playing())==='card',tag+'and takes it when seen');}
  await p.waitForTimeout(2600);
  await p.locator('#rdrill .bdg-card').scrollIntoViewIfNeeded(); await p.waitForTimeout(300);
  /* the whole picture, centred: it was painted at a banner's width once and
     only a corner of it showed */
  const fit=await p.evaluate(()=>{const c=document.querySelector('#rdrill .bdg-card'), d=c.getContext('2d').getImageData(0,0,640,640).data; let n=0,x=0,y=0;
    for(let i=0;i<d.length;i+=4)if(d[i]+d[i+1]+d[i+2]>250){n++; x+=(i/4)%640; y+=(i/4)/640|0;} return {n:n,x:Math.round(x/n),y:Math.round(y/n)};});
  ok(fit.n>300&&Math.abs(fit.x-320)<60&&Math.abs(fit.y-320)<90,tag+'the card shows the whole picture '+JSON.stringify(fit));
  ok(await p.evaluate(()=>BADGEART.mode())==='',tag+'one turn, then still');
  const root=await open('seal:Root');
  ok(root.line==='Root seal. Finish these four challenges on the Compass: Grounded Fire, Free Flow, Duty and Non Resistance.'&&root.parts.length===4&&/Release not done, Ritual not done, (Hold it|Affirm) not done/.test(root.parts.join()),tag+'the Root seal says what it takes and what is done '+JSON.stringify(root));
  const sac=await open('seal:Sacral');
  ok(sac.line==='Sacral seal. Finish this challenge on the Compass: Temperance.',tag+'one challenge reads as one '+sac.line);
  const sv=await open('seal:all');
  ok(sv.line==='Seven seals. Earn all seven seals.'&&sv.parts.length===7&&sv.pic,tag+'the seven together '+JSON.stringify(sv));
  /* finished ones are ticked, and only an unfinished one lists its parts */
  await p.evaluate(()=>{try{rdClose();}catch(e){} ['FL','AL'].forEach(k=>['rel','rit','aff'].forEach(x=>CURP.achieve.marks.push({k:'seal:'+k+':'+x,at:null,v:1,ev:['press:'+x]}))); ACH.sel=null; setTab(TAB.RITUAL); render(); setTab(TAB.ACHIEVE); render();});
  await open('seal:Root');
  const half=await p.evaluate(()=>[...document.querySelectorAll('#rdrill .ach-parts li')].map(l=>[!!l.querySelector('.ach-tick'),/done/.test(l.textContent)]));
  ok(JSON.stringify(half)==='[[false,true],[true,false],[true,false],[false,true]]',tag+'a finished challenge is a tick, a missing one lists its parts '+JSON.stringify(half));
  const fill=await p.evaluate(()=>{const c=document.querySelector('#ach .ach-ic[data-id="mark:first"] .ach-pic'), o=c.parentElement; c.scrollIntoView(); return [c.getBoundingClientRect().width,o.getBoundingClientRect().width,o.querySelectorAll('.ach-rg').length];});
  ok(fill[0]>=60&&fill[1]===64&&fill[2]===0,tag+'the small picture fills its circle, no grey ring round it '+fill);
  await p.evaluate(()=>{try{rdClose();}catch(e){}});
  /* the rest loop, switched on by hand: one timer, only while seen */
  const loop=await p.evaluate(async()=>{const wait=ms=>new Promise(r=>setTimeout(r,ms)); render(); const c=document.querySelector('#ach .bdg-c[data-badge="ch:st:OR"]');
    BADGEART.play('ch:st:OR'); BADGEART.end(); c.scrollIntoView(); BADGEART.loop(true); await wait(400); const on=BADGEART.state();
    const h=document.querySelector('#ach .ach-bans'); h.style.marginTop='4000px'; window.scrollTo(0,0); document.querySelectorAll('#ach, #ach *').forEach(e=>{e.scrollTop=0;}); await wait(600); const off=BADGEART.state();
    h.style.marginTop=''; c.scrollIntoView(); await wait(600); const back=BADGEART.state();
    BADGEART.loop(false); return {on:on,off:off,back:back,done:BADGEART.state()};});
  ok(loop.on.mode==='loop'&&loop.on.timer&&!loop.off.timer&&loop.back.timer&&!loop.done.timer&&loop.done.mode==='',tag+'the loop runs only on screen and stops with the switch '+JSON.stringify(loop));
  await p.emulateMedia({reducedMotion:'reduce'}); await p.reload(); await p.waitForFunction(()=>isBooted(),null,{timeout:60000});
  const s=await show(63,true);
  ok(s.st.mode==='',tag+'reduced motion: the finished picture, still '+JSON.stringify(s.st));
  await p.locator(ban).click();
  ok(await p.evaluate(()=>BADGEART.mode())==='',tag+'and a press plays nothing');
  ok(await p.evaluate(()=>{BADGEART.loop(true); const m=BADGEART.mode(); BADGEART.loop(false); return m;})==='',tag+'and no loop under it');
  ok(!errs.length,tag+'no page error '+errs.join(' | '));
  await cx.close();
 }
 await b.close();
 console.log('\n===== '+(n-fails.length)+' passed, '+fails.length+' failed =====');
 if(fails.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});
