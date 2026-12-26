/* THE BADGE PICTURES, 25 December. Liberation is five windows on the
   Achievements page: nothing is drawn as earned that is not, a level earned
   by a press lands once, the fifth is followed by the story, an old level
   never plays, and a still page is still. */
const {chromium}=require('playwright'), path=require('path');
const URL_='file://'+path.resolve(process.env.BUILD||path.join(__dirname,'..','source.html'))+'?dev=1';
let n=0; const fails=[];
const ok=(c,m)=>{n++; if(!c){fails.push(m); console.log('  FAIL  '+m);}};
(async()=>{
 const b=await chromium.launch();
 for(const [W,H] of [[1600,1000],[390,844]]){
  const cx=await b.newContext({viewport:{width:W,height:H}}), p=await cx.newPage(), errs=[], tag='@'+W+' ';
  p.on('pageerror',e=>errs.push(e.message));
  await p.goto(URL_); await p.waitForFunction(()=>isBooted(),null,{timeout:60000});
  ok(await p.evaluate(()=>!BADGEART.built().length&&!BADGEART.loop()),tag+'no picture is built at start, and the rest loop is off');
  const show=(days,dated)=>p.evaluate(([days,dated])=>{loadP(0); const id='ch:st:OR', today=ritToday0();
    CURP.practice=CURP.practice||practiceBlank(); CURP.practice.chal=days?[{id:id,did:Array.from({length:days},(_,i)=>today-days+1+i)}]:[];
    CURP.achieve=achBlank();
    for(let L=1;L<=chalLevelOfDays(days);L++)CURP.achieve.marks.push({k:'lv:'+L+':'+id,at:dated&&L===chalLevelOfDays(days)?new Date().toISOString():null,v:CHAL_RULE,ev:['day:'+today+':'+id]});
    STORE.set('source.badge:'+CURP.id+':'+id,''); setTab(TAB.RITUAL); render(); setTab(TAB.ACHIEVE); render();
    const t=achOne(id), c=document.querySelector('#ach .bdg-c');
    return {lv:t&&t.level||0, on:!!c, st:BADGEART.state(), tiles:document.querySelectorAll('#ach .ach-pic[data-badge="ch:st:OR"]').length,
     glyphs:document.querySelectorAll('#ach .ach-ic[data-id="ch:st:OR"] .ach-gl').length,
     name:(document.querySelector('#ach .ach-stn')||{}).textContent, tip:(document.querySelector('#ach .ach-stn')||{getAttribute:()=>''}).getAttribute('data-tip')};},[days,dated]);
  /* what the stage shows, one number per window: how bright its middle band is */
  const lit=()=>p.evaluate(()=>{const c=document.querySelector('#ach .bdg-c'), x=c.getContext('2d'), u=(c.width-48)/34;
    return [3,10,17,24,31].map(cx=>{const d=x.getImageData(Math.round(24+(cx-2.5)*u),Math.round(c.height/2-2.5*u),Math.round(5*u),Math.round(5*u)).data; let s=0;
     for(let i=0;i<d.length;i+=4)if(d[i]+d[i+1]+d[i+2]>260)s++; return Math.round(s*(1600*1600)/(c.width*c.width));});});
  const none=await show(0,false), a=await lit();
  ok(none.on&&none.st.lv===0&&none.st.mode===''&&none.name==='Liberation',tag+'the stage stands with nothing earned, still, named '+JSON.stringify(none));
  ok(none.tiles===1&&none.glyphs===0,tag+'its tile shows the picture and no glyph');
  const two=await show(25,false), c=await lit();
  ok(two.lv===2&&two.st.lv===2&&two.st.mode==='',tag+'old levels never play: two earned at rest '+JSON.stringify(two.st));
  ok(c[0]>a[0]+200&&c[1]>a[1]+200&&c[4]<c[0]/3,tag+'two windows are lit and the last is not: none '+a+' two '+c);
  ok(/Level 2\./.test(two.tip)&&/Level 3 at 38 kept days/.test(two.tip),tag+'the name tells the level and the days on hover: '+two.tip);
  const fresh=await show(13,true);
  ok(fresh.st.mode==='land'&&fresh.st.from===0&&fresh.st.lv===1,tag+'a level earned by a press lands once '+JSON.stringify(fresh.st));
  await p.waitForTimeout(2200);
  ok(await p.evaluate(()=>BADGEART.mode())==='',tag+'and then holds still');
  const again=await p.evaluate(()=>{setTab(TAB.RITUAL);render();setTab(TAB.ACHIEVE);render();return BADGEART.mode();});
  ok(again==='',tag+'and does not land again on the next visit');
  const five=await show(63,true);
  ok(five.lv===5&&five.st.mode==='land',tag+'the fifth lands '+JSON.stringify(five.st));
  await p.waitForTimeout(2500);
  ok(await p.evaluate(()=>BADGEART.mode())==='land',tag+'and the story runs on after it');
  await p.locator('#ach .bdg-c').click();
  ok(await p.evaluate(()=>BADGEART.mode())==='',tag+'a press ends it');
  const f=await lit();
  ok(f[4]>a[4]+200,tag+'the finished picture stands: '+f);
  await p.locator('#ach .bdg-c').click();
  ok(await p.evaluate(()=>BADGEART.mode())!=='',tag+'a press on the finished picture plays it again');
  const cost=await p.evaluate(()=>{BADGEART.end(); const c=document.querySelector('#ach .bdg-c'), x=c.getContext('2d'), P=[]; 
    for(let t=0;t<10;t+=.25){const s=performance.now(); BADGEART.frameFor('ch:st:OR',x,t); x.getImageData(0,0,1,1); P.push(performance.now()-s);} P.sort((a,b)=>a-b); return {p50:P[P.length>>1],p95:P[Math.floor(P.length*.95)]};});
  console.log('  '+tag+'frame time ms '+JSON.stringify(cost));
  /* every picture: it draws at five, its tile draws, and one page shows each */
  const all=await p.evaluate(()=>BADGEART.ids().map(id=>{const h=document.createElement('div'); document.body.appendChild(h);
    const count=c=>{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data; let s=0; for(let i=0;i<d.length;i+=16)if(d[i]+d[i+1]+d[i+2]>260)s++; return s;};
    BADGEART.stage(h,'t',id,5,5); BADGEART.end(); const big=count(h.querySelector('canvas'));
    const t=document.createElement('canvas'); t.setAttribute('data-d','52'); BADGEART.tile(t,id,5); const r={id:id,nm:BADGEART.name(id),big:big,tile:count(t),row:!!achOne(id)}; h.remove(); return r;}));
  const on=await p.evaluate(()=>{const t=ritToday0(); CURP.practice.chal=[{id:'ch:st:OR',did:[t-9]},{id:'ch:st:TU',did:[t-1]}]; ACH.sel=null; achLastSet(''); render();
    const a=document.querySelector('#ach .ach-stn').textContent, n=document.querySelectorAll('#ach .bdg-c').length;
    document.querySelector('#ach .ach-ic[data-id="ch:st:TR"]').click(); return {a:a,n:n,b:document.querySelector('#ach .ach-stn').textContent,m:document.querySelectorAll('#ach .bdg-c').length};});
  ok(on.a==='Truth'&&on.n===1&&on.b==='Compassion'&&on.m===1,tag+'one panel: the challenge the person is on, then the one pressed '+JSON.stringify(on));
  await p.evaluate(()=>{const id='ch:st:OR'; achPress(id);});
  ok(all.length===14&&all.every(r=>r.row&&r.nm&&r.big>300&&r.tile>5),tag+'every picture names a real challenge and draws: '+JSON.stringify(all));
  /* the rest loop, switched on by hand: one timer, only while seen */
  const loop=await p.evaluate(async()=>{const wait=ms=>new Promise(r=>setTimeout(r,ms)); render(); const c=document.querySelector('#ach .bdg-c'); c.scrollIntoView();
    BADGEART.loop(true); await wait(300); const on=BADGEART.state();
    const h=document.querySelector('#ach .ach-st'); h.style.marginTop='4000px'; window.scrollTo(0,0); document.querySelectorAll('#ach, #ach *').forEach(e=>{e.scrollTop=0;}); await wait(500); const off=BADGEART.state();
    h.style.marginTop=''; c.scrollIntoView(); await wait(500); const back=BADGEART.state();
    BADGEART.loop(false); return {on:on,off:off,back:back,done:BADGEART.state()};});
  ok(loop.on.mode==='loop'&&loop.on.timer&&!loop.off.timer&&loop.back.timer&&!loop.done.timer&&loop.done.mode==='',tag+'the loop runs only on screen and stops with the switch '+JSON.stringify(loop));
  await p.locator('#ach .ach-stn').click();
  ok(await p.evaluate(()=>/Liberation|Order|Level/.test((document.getElementById('rdrill')||{}).textContent||'')),tag+'the name opens its card');
  await p.emulateMedia({reducedMotion:'reduce'}); await p.reload(); await p.waitForFunction(()=>isBooted(),null,{timeout:60000});
  const s=await show(63,true);
  ok(s.st.mode==='',tag+'reduced motion: the finished picture, still '+JSON.stringify(s.st));
  ok(await p.evaluate(()=>{BADGEART.loop(true); const m=BADGEART.mode(); BADGEART.loop(false); return m;})==='',tag+'and no loop under it');
  ok(!errs.length,tag+'no page error '+errs.join(' | '));
  await cx.close();
 }
 await b.close();
 console.log('\n===== '+(n-fails.length)+' passed, '+fails.length+' failed =====');
 if(fails.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});
