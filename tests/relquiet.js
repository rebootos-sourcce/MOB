/* THEIR OWN WORDS ON THE RELEASE RESULTS, 25 December (relLighterHtml, relQuietHtml, relGoodSaid in ui/release.js).
   node tests/relquiet.js    Real Chromium. ATUNED_FILE overrides source.html.
     GUARD    a good sentence is handed back only when I or we is the one who felt it and nothing in it turns
     QUIET    the entry's own sentences come back above the Released list, each word keeping the colour its address kept
     ONCE     the colour drains once, 0.9 s; a redraw does not run it again; reduced motion shows the end
     NOTHING  a run with no story, a held entry and a refused save draw none of it
     LIGHTER  a rerun says which marked line was left unmarked, in its own words, and never says it went */
const {chromium}=require('playwright');const path=require('path');
const FILE=process.env.ATUNED_FILE||path.resolve('source.html'),SHOT=process.env.SHOT;
let PASS=0,FAIL=0;const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};const J=JSON.stringify;
const NO=['My boss was so proud of himself while I sat there.','Everyone else was happy.','I love that he never listens.','I was happy until she left.','I was proud but it went wrong.','I wish I was happy.',
 "I'm not happy.",'I used to be happy.','I was supposed to be calm.','She said I was happy.','I love being ignored.','I felt safe when he was out.','I tried to be happy.','Are we happy?','I was happy to see him fail.',
 'My brother was proud.','I would be happy.','I felt calm because I was numb.','He was happy and I was scared.','I was "proud" of it.','I am so happy my boss got fired.','I was happy he left.','I laughed at her.','We were happy once.',"I'm happy hurting myself."];
const YES=['I was proud of my daughter.','I felt calm.',"I'm really proud of myself for speaking up.",'Today I felt safe at home.','We laughed all night.','I passed my driving test.','I\u2019m so happy with my work.'];
const STORY='My boss took the credit for my work again. I felt ashamed and I was furious. I laughed with my sister all night. She was happy. It rained on the way home.';
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 require('./net.js').guardBrowser(b);
 const open=async(w,h,rm)=>{
  const ctx=await b.newContext({viewport:{width:w,height:h},reducedMotion:rm?'reduce':'no-preference'});
  await ctx.addInitScript(require('./seed.js').FULL_SIGHT);
  const p=await ctx.newPage();p.setDefaultTimeout(120000);p.errs=[];p.on('pageerror',e=>p.errs.push(String(e.message)));
  await p.goto('file://'+FILE+'?dev=1');await p.waitForFunction(()=>document.body.classList.contains('booted'));
  await p.evaluate(()=>{loadP(0);
   /* an entry committed the way the page commits it */
   window.setup=text=>{ST_TEXT=text;ST_PARSED=parseStory(text);stCommit();const E=CURP.story.entries;let e=E.filter(x=>x.text===text).slice(-1)[0];
    if(!e){e={t:new Date().toISOString(),text:text};E.push(e);}window.T=e.t;compute();return [46,33];};
   /* a run said to its end */
   window.run=(ids,from,rr)=>{relPick(ids,from);if(rr)relMode(true);RUN.id=relRunId();relTicker(false);clearTimeout(RUN.timer);RUN.phase='run';RUN.halted=false;RUN.idx=RUN.plan.length;
    if(window.before)window.before();relCoolDown();RUN.ask=false;RUN.settled=true;relTicker(false);relRender();};
   window.own=()=>{const q=s=>document.querySelector('#rel '+s),R=q('.rel-rel'),Q=q('#relquiet'),G=q('#relgood'),L=q('#rellighter'),H=q('.rel-hope');
    return {q:Q&&[].map.call(Q.querySelectorAll('.rel-ownp'),e=>e.textContent),g:G&&G.querySelector('.rel-ownp').textContent,l:L&&L.textContent,
     order:[H,L,Q,G,R].filter(Boolean).map(e=>e.getBoundingClientRect().top),
     m:Q?[].map.call(Q.querySelectorAll('.rel-qm'),e=>({w:e.textContent,k:+e.style.getPropertyValue('--k'),mv:e.classList.contains('mv'),o:+getComputedStyle(e,'::before').opacity,a:getComputedStyle(e,'::before').animationName,d:getComputedStyle(e,'::before').animationDuration,tip:e.title||e.getAttribute('data-tip')||''})):[],
     log:RUN.log.map(x=>[x.band,x.fetter,x.sq0,x.sq1]),saved:RUN.saved,wide:[].some.call(document.querySelectorAll('#rel .rel-own,#rel .rel-own *'),e=>{const r=e.getBoundingClientRect();return r.left<0||r.right>innerWidth;})};};});
  return p;};
 const p=await open(1600,1000);
 const g=await p.evaluate(([n,y])=>typeof relGoodSaid==='function'?{n:n.map(t=>relGoodSaid(t)),y:y.map(t=>relGoodSaid(t))}:null,[NO,YES]);
 NO.forEach((t,i)=>ok(g&&g.n[i]===null,'GUARD: nothing is shown for "'+t+'"'));
 YES.forEach((t,i)=>ok(g&&g.y[i]===t,'GUARD: "'+t+'" comes back whole, '+J(g&&g.y[i])));
 const A=await p.evaluate(s=>{const ids=setup(s);run(ids,{story_t:T});return Object.assign(own(),{ids});},STORY);
 ok(A.saved&&A.ids.length===2,'the run saved, '+J([A.ids,A.log]));
 ok(A.q&&A.q[0]==='My boss took the credit for my work again.'&&A.q[1]==='I felt ashamed and I was furious.'&&A.q.length===2,'QUIET: the sentences that carried it come back in order, '+J(A.q));
 const keep=f=>{const L=A.log.filter(x=>x[0]==='Solar'&&x[1]===f);return L.reduce((s,x)=>s+x[3],0)/L.reduce((s,x)=>s+x[2],0);};
 const want={ashamed:keep('Shame'),furious:keep('Anger')};
 ok(A.m.some(m=>m.w==='ashamed')&&A.m.filter(m=>want[m.w]!=null).every(m=>Math.abs(m.k-Math.max(want[m.w]>0?.08:0,want[m.w]))<.002),'QUIET: a word keeps the colour its address kept, '+J([want,A.m]));
 ok(A.m.length&&A.m.every(m=>!m.tip),'QUIET: no word names a place');
 ok(A.g==='I laughed with my sister all night.','GOOD: their own good sentence closes it, '+A.g);
 ok(A.order.length===4&&A.order.every((y,i)=>!i||y>A.order[i-1]),'ORDER: under the congratulations and above the Released list, '+J(A.order));
 ok(A.m.length&&A.m.every(m=>m.mv&&m.a==='relQuiet'&&m.d==='0.9s'&&m.o>.95),'ONCE: it opens in full colour and drains over 0.9 s, '+J(A.m));
 if(SHOT)await p.screenshot({path:SHOT+'-1600-start.png'});
 await p.waitForTimeout(2100);
 const A2=await p.evaluate(()=>{const e=own();relRender();return {e,r:own()};});
 ok(A2.e.m.length&&A2.e.m.every(m=>Math.abs(m.o-m.k)<.01),'ONCE: it lands on what is left, '+J(A2.e.m));
 ok(A2.r.m.length&&A2.r.m.every(m=>!m.mv&&Math.abs(m.o-m.k)<.01),'ONCE: a redraw does not run it again');
 if(SHOT)await p.screenshot({path:SHOT+'-1600.png'});
 /* no story, a held entry, a refused save */
 const N=await p.evaluate(()=>{const o={};let ids=[W.filter(n=>n.cf&&n.sq>=1&&n.b!=='Solar')[0].i];CURP.story.entries=[];run(ids,null);o.none=own();
  ids=setup('I felt ashamed and I want to kill myself. I laughed with my sister all night.');run(ids,{story_t:T});o.held=own();
  ids=setup('I felt ashamed. I laughed with my sister all night.');const was=pSaveSnap;pSaveSnap=()=>false;run(ids,{story_t:T});pSaveSnap=was;o.bad=own();return o;});
 ['none','held','bad'].forEach(k=>ok(!N[k].q&&!N[k].g&&!N[k].l,'NOTHING: '+k+', '+J([N[k].q,N[k].g])));
 /* a rerun of a marked line */
 const L=await p.evaluate(()=>{const o={},ids=setup('It rained.').slice(0,1);let mark=true;window.before=()=>{RUN.heavy=mark?{'0:1':1}:{};};
  run(ids,null);o.first=own();o.kept=RUN.kept;const k=(CURP.meter.heavy||[])[0];o.x=k&&meterHeavyText(CURP,k).x;
  run(ids,null,true);o.still=own();
  mark=false;run(ids,null,true);o.off=own();o.wd=RUN.withdrawn;o.rr=RUN.rerun;window.before=null;return o;});
 ok(!L.first.l&&!L.still.l,'LIGHTER: a first run, and a line marked again, say nothing');
 const tail=String(L.x||'').split('that ').slice(1).join('that ')||'none';
 ok(L.off.l&&/^No longer heavy/.test(L.off.l)&&L.off.l.indexOf(tail)>0&&!/releasing believing/.test(L.off.l),'LIGHTER: the line is said by its own words, '+J([L.off.l,L.x,L.wd,L.rr,L.kept]));
 ok(L.off.l&&/Marked \d+ \w+/.test(L.off.l)&&!/cleared|healed|gone/i.test(L.off.l),'LIGHTER: with the day it was marked, and no claim that it went');
 if(SHOT)await p.screenshot({path:SHOT+'-1600-lighter.png'});
 ok(!p.errs.length,'no page error '+J(p.errs.slice(0,3)));
 const q=await open(390,844,true);
 const M=await q.evaluate(s=>{const ids=setup(s);run(ids,{story_t:T});return own();},STORY);
 ok(M.m.length&&M.m.every(m=>!m.mv&&m.a==='none'&&Math.abs(m.o-m.k)<.01),'REDUCED: the end and nothing else, '+J(M.m));
 ok(M.q&&!M.wide,'390: nothing runs off the side');
 const C=await q.evaluate(()=>{const ids=setup('I felt ashamed. I was furious. I felt ashamed again. I was angry. I am ashamed.');run(ids,{story_t:T});return own();});
 ok(C.q&&C.q.length===3,'CAP: three sentences at most, '+(C.q||[]).length);
 if(SHOT){await q.evaluate(s=>{const ids=setup(s);run(ids,{story_t:T});},STORY);await q.screenshot({path:SHOT+'-390.png'});}
 ok(!q.errs.length,'no page error, 390 '+J(q.errs.slice(0,3)));
 await b.close();console.log('relquiet: '+PASS+' passed, '+FAIL+' failed');process.exit(FAIL?1:0);
})().catch(e=>{console.error(e);process.exit(1);});
