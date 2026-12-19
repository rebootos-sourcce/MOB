/* THE RELEASE POP-UP, AS APPROVED, 19 December. docs/design/APPROVED_PAGES.md,
   "Release pop-up", with the mockups release.html, release_flow.html and
   release_welcome_*.html. Five screens, Welcome, Release, Reframe, Rest and
   Results, one card over the page, one black pill in the same place on each,
   and no Set up screen. Read off the page, at 1440 by 900 and at 2000 by 1014,
   through the real door (relOpen) and the real renderers, never off the source.

     1  a pick opens on the Welcome and nothing sets up first; a run is a
        hundred patterns, a hundred a block of lanes of 25, never six hundred
     2  the Welcome: Hello, the name, "You're releasing", his four lines word
        for word, the time alone in the dial, one Begin pill 200 wide
     3  what was chosen: one pattern, three with grey dots between, one chakra
        and two chakras as the seat mark, 22 px, then the seat's name
     4  the stepper, five dots, and the page's word at the top left
     5  the Release screen: the prompt 16 px bold, six words with the one being
        read lit by a red drop, the pin lines, the red recycle disc, four lanes
     6  the Reframe screen: "And now, reframe." and the green chip
     7  the Rest: the time alone, no "left"; Done
     8  the Results: his two lines, what was released, the baseline CQ before and
        after, and the way back named for where the person was
     9  the one action sits in the same place, 200 wide, on all five screens, and
        every control is at the 44 pixel tap floor
    10  the card is the approved size and centred, at both viewport sizes
    11  no page error, and no em dash on any screen

   Known bad: run against the build before this change (ATUNED_FILE pointing at
   d3cdbf3's source.html) it fails on 1 to 10, because that build opens a Set up
   screen over the whole page. */
const {chromium}=require('playwright');
const path=require('path');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
let PASS=0,FAIL=0;
const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};
const ev=async(page,fn,arg)=>{try{return await page.evaluate(fn,arg);}catch(e){return {err:String(e.message).split('\n')[0]};}};
const STORY='I am afraid I will be left. When she goes quiet I panic and try to control everything, and my chest goes tight.';
const LINES=['Find a place calm and quiet.',
 'Keep your awareness inside your body to feel what your body\u2019s telling you.',
 'Say each line lightly or think it through, but follow along.',
 'Then rest for 5 minutes as the tension continues to release on its own.'];

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 require('./net.js').guardBrowser(browser);
 for(const [W,H] of [[1440,900],[2000,1014]]){
  console.log('\n=== the release pop-up at '+W+' by '+H+' ===');
  const page=await browser.newPage({viewport:{width:W,height:H}});
  const errs=[]; page.on('pageerror',e=>errs.push(e.message));
  await page.goto(FILE,{waitUntil:'load'});
  try{await page.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:12000});}catch(e){}
  await page.waitForTimeout(600);
  await page.addStyleTag({content:'#keepline,#msgdock,.keepline{display:none!important}'});
  await ev(page,()=>{if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();});
  await ev(page,t=>{loadP(0); CURP.name='Sofia'; ST_TEXT=t; ST_PARSED=parseStory(t); stCommit(); compute(); setTab(TAB.STORY); render();},STORY);
  const open=async(ids,tab)=>{await ev(page,a=>{if(RUN.open)relClose(); setTab(a[1]); relOpen(a[0]);},[ids,tab==null?0:tab]); await page.waitForTimeout(250);};
  const top=await ev(page,()=>W.filter(n=>n.cf&&n.sq>=1).sort((a,b)=>b.sq-a.sq).map(n=>n.i));
  const bands=await ev(page,()=>{var by={};W.filter(n=>n.cf&&n.sq>0).forEach(n=>(by[n.b]=by[n.b]||[]).push(n.i));
   return Object.keys(by).map(k=>({b:k,ids:by[k]})).filter(x=>x.ids.length>=2&&x.ids.length<=4).sort((a,b)=>a.ids.length-b.ids.length);});
  const one=[top[0]];

  /* 1. no setup, and a hundred patterns */
  await open(one);
  const s1=await ev(page,()=>({ph:RUN.phase,go:!!document.getElementById('relgo'),card:(document.querySelector('#rel .rel-card')||{getAttribute:function(){return '';}}).getAttribute('data-ph'),
   total:RUN.dose*RUN.plan.length,keys:RUN.plan.length,dose:RUN.dose,txt:document.getElementById('rel').innerText,
   of:[relCounts().side.L.relOf,relCounts().side.R.relOf,relCounts().side.L.refOf,relCounts().side.R.refOf]}));
  ok(s1.ph==='welcome'&&s1.card==='welcome'&&!s1.go,'a pick opens on the Welcome and nothing sets up first: '+JSON.stringify([s1.ph,s1.card,s1.go]));
  ok(s1.keys===4&&s1.total===100&&s1.of.every(v=>v===25),'one address is a hundred patterns, four lanes of 25: '+JSON.stringify([s1.keys,s1.dose,s1.total,s1.of]));
  ok(!/\b600\b/.test(s1.txt),'and the screen never says 600');

  /* 2. the Welcome */
  const s2=await ev(page,()=>{var c=document.querySelector('#rel .rel-card'), q=function(s){return document.querySelector(s);};
   var h=q('.rel-hello'), y=q('.rel-youre'), ch=q('.rel-chosen'), cs=function(e,p){return e?getComputedStyle(e)[p]:null;};
   var b=document.getElementById('relbegin'), br=b?b.getBoundingClientRect():null, cr=c.getBoundingClientRect();
   var wd=q('.rel-wd');
   return {hello:h&&h.textContent, hs:cs(h,'fontSize'), youre:y&&y.textContent, yc:cs(y,'color'),
    chosen:ch&&ch.textContent, cw:cs(q('.rel-chosen b'),'fontSize')+' '+cs(q('.rel-chosen b'),'fontWeight'),
    lines:[].slice.call(document.querySelectorAll('#rel .rel-rd li span')).map(function(e){return e.textContent;}),
    icons:document.querySelectorAll('#rel .rel-rd li svg').length,
    wdTxt:wd&&wd.textContent.trim(), wdWords:wd&&/[a-z]/i.test(wd.textContent),
    begin:br&&{w:br.width,h:br.height,cx:br.left+br.width/2,cardcx:cr.left+cr.width/2,bg:getComputedStyle(b).backgroundColor,t:b.textContent.trim()},
    rd:(function(){var l=q('.rel-rd'), r=l.getBoundingClientRect(); return {cx:r.left+r.width/2,cardcx:cr.left+cr.width/2};})()};});
  ok(s2.hello==='Hello, Sofia.'&&s2.hs==='30px','Hello, the name, 30 px: '+JSON.stringify([s2.hello,s2.hs]));
  ok(s2.youre==='You\u2019re releasing'&&/^rgb\((8\d|9\d|1\d\d), /.test(s2.yc||''),'"You\u2019re releasing" in grey: '+JSON.stringify([s2.youre,s2.yc]));
  ok(s2.cw==='20px 600','what was chosen is 20 px, weight 600: '+s2.cw);
  ok(JSON.stringify(s2.lines)===JSON.stringify(LINES)&&s2.icons===4,'his four lines, word for word, each with its mark: '+JSON.stringify(s2.lines));
  ok(Math.abs(s2.rd.cx-s2.rd.cardcx)<2,'the block of lines is centred, not the box: '+JSON.stringify(s2.rd));
  ok(/^\d+:\d\d$/.test(s2.wdTxt||'')&&!s2.wdWords,'the dial holds the time alone, no words: '+JSON.stringify(s2.wdTxt));
  ok(s2.begin&&s2.begin.t==='Begin'&&Math.abs(s2.begin.w-200)<1&&s2.begin.h>=44&&Math.abs(s2.begin.cx-s2.begin.cardcx)<1.5&&/rgb\(27, 23, 20\)/.test(s2.begin.bg),
   'one black pill, Begin, 200 wide, centred: '+JSON.stringify(s2.begin));

  /* 3. what was chosen */
  const dots=async()=>ev(page,()=>[].slice.call(document.querySelectorAll('#rel .rel-chosen .rel-dt')).map(function(e){var r=e.getBoundingClientRect(),s=getComputedStyle(e);return [Math.round(r.width),s.backgroundColor];}));
  const names=async()=>ev(page,()=>document.querySelector('#rel .rel-chosen').textContent);
  await open(one);
  ok((await dots()).length===0,'one pattern is its name alone: '+await names());
  await open(top.slice(0,3));
  const d3=await dots(), n3=await names();
  ok(d3.length===2&&d3.every(d=>d[0]===6&&d[1]==='rgb(185, 179, 173)'),'three patterns, grey dots 6 px between: '+JSON.stringify([n3,d3]));
  if(bands.length){
   await open(bands[0].ids);
   const c1=await ev(page,()=>{var m=document.querySelector('#rel .rel-chosen .rel-sm'); var r=m&&m.getBoundingClientRect();
    return {t:document.querySelector('#rel .rel-chosen').textContent,w:r&&r.width,stroke:m&&m.getAttribute('stroke'),by:RUN.queue.length};});
   ok(c1.t===bands[0].b&&c1.w===22&&c1.stroke,'one chakra is its mark, 22 px, in the seat\'s colour, then its name: '+JSON.stringify(c1));
   if(bands.length>1){
    await open(bands[0].ids.concat(bands[1].ids));
    const c2=await ev(page,()=>({n:document.querySelectorAll('#rel .rel-chosen .rel-sm').length,d:document.querySelectorAll('#rel .rel-chosen .rel-dt').length,t:document.querySelector('#rel .rel-chosen').textContent}));
    ok(c2.n===2&&c2.d===1,'two chakras the same way with a dot between: '+JSON.stringify(c2));}
  } else ok(false,'no seat with two to four held addresses to read the chakra case on');

  /* 4 to 9. the five screens, one address, from the Story */
  await open(one,0);
  const shell=async()=>ev(page,()=>{var c=document.querySelector('#rel .rel-card'), cr=c.getBoundingClientRect();
   var act=document.getElementById('relfoot'), a=act&&act.querySelector('button'), ar=a&&a.getBoundingClientRect();
   var dots=[].slice.call(document.querySelectorAll('#rel .rel-dot')), on=dots.findIndex(function(d){return d.classList.contains('on');});
   var tap=['relx','relbook','relpause'].map(function(id){var e=document.getElementById(id); if(!e)return null; var r=e.getBoundingClientRect(); return [id,r.width,r.height];}).filter(Boolean);
   return {ph:c.getAttribute('data-ph'),word:(document.querySelector('#rel .rel-word')||{}).textContent,n:dots.length,on:on,
    act:ar&&{t:a.textContent.trim(),x:ar.left-cr.left,y:ar.top-cr.top,w:ar.width,h:ar.height,cx:ar.left+ar.width/2-cr.left-cr.width/2},
    tap:tap,txt:c.innerText,card:{w:cr.width,h:cr.height,cx:cr.left+cr.width/2,top:cr.top}};});
  const seen={};
  seen.welcome=await shell();
  await ev(page,()=>relStart()); await page.waitForTimeout(200);
  await ev(page,()=>{relTicker(false);RUN.phase='run';RUN.idx=0;RUN.pass=3;RUN.paused=true;RUN.look=false;relRender();}); await page.waitForTimeout(500);
  seen.release=await shell();
  const r5=await ev(page,()=>{var pr=document.getElementById('relpr'), h=pr.querySelector('.rel-prh'), hs=getComputedStyle(h);
   var chips=[].slice.call(pr.querySelectorAll('.rel-chip')), on=chips.filter(function(c){return c.classList.contains('on');});
   var line=pr.getBoundingClientRect(), pinA=getComputedStyle(pr,'::after'), dial=document.querySelector('#rel .rel-dr'), dc=dial&&getComputedStyle(dial);
   var disc=document.querySelector('#relcarl .rel-cr-i[data-d="0"] .rel-cr-f'), dr=disc&&disc.getBoundingClientRect();
   var lanes=[].slice.call(document.querySelectorAll('#rel .rel-ln'));
   return {h:h.textContent, hs:hs.fontSize+' '+hs.fontWeight, six:chips.length, on:on.map(function(c){return c.textContent;}), onBg:on[0]&&getComputedStyle(on[0]).backgroundColor,
    ink:getComputedStyle(chips[0]).color, grey:getComputedStyle(chips[chips.length-1]).color,
    pinH:pinA.height, pinW:pinA.width, dialTop:dc&&dc.borderTopWidth, disc:dr&&[dr.width,dr.height], discBg:disc&&getComputedStyle(disc).backgroundColor,
    lanes:lanes.length, laneW:lanes.map(function(l){return Math.round(l.getBoundingClientRect().width);}),
    rails:[].slice.call(document.querySelectorAll('#rel .rel-rh b')).map(function(e){return e.textContent;}),
    addr:(document.querySelector('#rel .rel-addr')||{}).textContent, q:!!document.querySelector('#rel .rel-addr .rel-q[data-tip]'),
    clock:[(document.getElementById('relel')||{}).textContent,(document.getElementById('relleft')||{}).textContent]};});
  ok(r5.h==='I am letting go of'&&r5.hs==='16px 600','the prompt, "I am letting go of", 16 px bold: '+JSON.stringify([r5.h,r5.hs]));
  ok(r5.six===6&&r5.on.length===1&&r5.on[0]==='thinking'&&r5.onBg==='rgb(209, 71, 67)','six words and the one being read is lit by a red drop, #D14743: '+JSON.stringify([r5.six,r5.on,r5.onBg]));
  ok(r5.ink==='rgb(27, 23, 20)'&&r5.grey!==r5.ink,'the words before it are ink, the ones after grey: '+JSON.stringify([r5.ink,r5.grey]));
  ok(r5.pinH==='1px'&&parseFloat(r5.pinW)<=600&&r5.dialTop==='1px','the pin lines are 1 px, one under the prompt and one above the dial: '+JSON.stringify([r5.pinH,r5.pinW,r5.dialTop]));
  ok(r5.disc&&r5.disc[0]===44&&r5.disc[1]===44&&r5.discBg==='rgb(209, 71, 67)','the recycle disc beside the line being read is red, 44 px: '+JSON.stringify([r5.disc,r5.discBg]));
  ok(r5.lanes===4&&r5.laneW.every(w=>w===10)&&r5.rails.join('|')==='Release|Reframe','four lanes, 10 px, Release and Reframe: '+JSON.stringify([r5.lanes,r5.laneW,r5.rails]));
  ok(r5.q&&/impaired|open|blocked|heavily|moderately/.test(r5.addr||''),'the address row has its ? and the nerve state in words: '+r5.addr);
  ok(/^\d+:\d\d$/.test(r5.clock[0]||'')&&/^\d+:\d\d$/.test(r5.clock[1]||''),'the dial row reads the time run and the time left: '+JSON.stringify(r5.clock));

  await ev(page,()=>{var i=RUN.plan.findIndex(function(k){return /truth/.test(k);});RUN.idx=i;RUN.pass=3;relRender();}); await page.waitForTimeout(500);
  seen.reframe=await shell();
  const r6=await ev(page,()=>{var pr=document.getElementById('relpr'), c=pr.querySelector('.rel-chip.on');
   return {h:pr.querySelector('.rel-prh').textContent,chip:c&&c.textContent,bg:c&&getComputedStyle(c).backgroundColor,sr:(pr.querySelector('b.rel-sr')||{}).textContent};});
  ok(r6.h==='And now, reframe.'&&r6.chip==='I know that I am'&&r6.bg==='rgb(0, 136, 92)','Reframe: "And now, reframe." and the chip lit green, #00885C: '+JSON.stringify(r6));

  await ev(page,()=>{RUN.halted=false;relCoolDown();}); await page.waitForTimeout(500);
  seen.rest=await shell();
  const r7=await ev(page,()=>({t:(document.getElementById('relset')||{}).textContent,txt:document.querySelector('#rel .rel-sd').textContent.trim(),
   left:/\bleft\b/i.test(document.querySelector('#rel .rel-card').innerText)}));
  ok(/^\d+:\d\d$/.test(r7.t||'')&&r7.txt===r7.t&&!r7.left,'Rest: the time alone, no "left": '+JSON.stringify(r7));

  await ev(page,()=>{RUN.settleAt=Date.now()-REL_SETTLE_S*1000-1;RUN.settled=false;relSecond();}); await page.waitForTimeout(500);
  seen.results=await shell();
  const r8=await ev(page,()=>({hero:(document.querySelector('#rel .rel-hero')||{}).textContent,hope:(document.querySelector('#rel .rel-hope')||{}).textContent,
   said:RUN.tally&&(RUN.tally.said+RUN.tally.put),rows:[].slice.call(document.querySelectorAll('#rel .rel-relr .rel-relnm')).map(function(e){return e.textContent;}),log:RUN.log.map(function(x){return x.name;}),
   base:[].slice.call(document.querySelectorAll('#rel .rel-basev b')).map(function(e){return e.textContent;}),cq:[RUN.cq0,compute().CQ,compute().answered]}));
  ok(r8.hero==='Congratulations! You released '+r8.said+' patterns.'&&r8.said===100,'Results: "Congratulations! You released 100 patterns.", the count read off the run: '+JSON.stringify([r8.hero,r8.said]));
  ok(r8.hope==='We hope you feel lighter and brighter today!','and "We hope you feel lighter and brighter today!": '+r8.hope);
  ok(r8.rows.length>0&&JSON.stringify(r8.rows)===JSON.stringify(r8.log),'what was released, one row an address, each ticked: '+JSON.stringify(r8.rows));
  ok(!r8.cq[2]||(r8.base.length===2&&r8.base[0]===r8.cq[0].toFixed(2)&&r8.base[1]===r8.cq[1].toFixed(2)),'the baseline CQ, before and after, off the record: '+JSON.stringify([r8.base,r8.cq]));
  ok(!/example profile|example/i.test(seen.results.txt.split('\n').slice(0,40).join(' ')),'and no example profile note');

  /* the way back is named for where the person was */
  ok(seen.results.act&&seen.results.act.t==='Back to story','the one action goes back to the story: '+(seen.results.act&&seen.results.act.t));
  await ev(page,()=>{relClose();}); await open(one,15); await ev(page,()=>{RUN.settleAt=0;RUN.phase='done';RUN.tally=RUN.tally||relCounts(true);RUN.cool=COOLING.length;RUN.settled=true;relRender();});
  const imp=await ev(page,()=>{var a=document.getElementById('relclose'); return a&&a.textContent.trim();});
  ok(imp==='Back to imprints','and from Imprints, back to imprints: '+imp);

  /* 4. the stepper and the word */
  const want=[['welcome','Release',0],['release','Release',1],['reframe','Reframe',2],['rest','Rest',3],['results','Results',4]];
  want.forEach(w=>{const s=seen[w[0]]; ok(s&&s.n===5&&s.on===w[2]&&s.word===w[1],w[0]+': five dots, the '+(w[2]+1)+'th is lit, the word is '+w[1]+': '+JSON.stringify(s&&[s.n,s.on,s.word]));});

  /* 9. the one action, in the same place, and the tap floor */
  const acts=['welcome','release','reframe','rest','results'].map(k=>seen[k].act);
  const words=acts.map(a=>a&&a.t);
  ok(JSON.stringify(words)===JSON.stringify(['Begin','End session','End session','Done','Back to story']),'the action reads Begin, End session, End session, Done, Back to story: '+JSON.stringify(words));
  ok(acts.every(a=>a&&Math.abs(a.w-200)<1&&Math.abs(a.cx)<1.5&&Math.abs(a.y-acts[0].y)<1&&Math.abs(a.x-acts[0].x)<1),'one pill, 200 wide, centred, in the same place on every screen: '+JSON.stringify(acts.map(a=>a&&[Math.round(a.x),Math.round(a.y),Math.round(a.w)])));
  ok(['welcome','release','reframe','rest','results'].every(k=>seen[k].tap.every(t=>t[1]>=44&&t[2]>=44)),'the cross, the bookmark and Pause are at the 44 pixel tap floor');

  /* 10. the approved size, centred */
  const g=seen.welcome.card, wantW=Math.min(W*0.559,H*0.857*1.043);
  ok(Math.abs(g.h-H*0.857)<2&&Math.abs(g.w-wantW)<2&&Math.abs(g.cx-W/2)<2,'the card is the approved size and centred: '+JSON.stringify([g.w,g.h,g.cx,wantW]));
  ok(Math.abs(g.top-H*0.129)<2,'and starts at 12.9 percent of the height: '+g.top);

  /* 11. no page error, no em dash */
  ok(Object.keys(seen).every(k=>!/\u2014/.test(seen[k].txt)),'no em dash on any screen');
  ok(errs.length===0,'no page error: '+errs.join(' | '));
  await page.close();
 }
 await browser.close();
 console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
 process.exit(FAIL?1:0);
})();
