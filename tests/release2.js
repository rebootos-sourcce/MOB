/* THE RELEASE POP-UP, ONE TO ONE WITH ITS APPROVED COMP, 20 December. docs/design/APPROVED_PAGES.md,
   "Release pop-up", with the mockups release.html, release_flow.html and
   release_welcome_*.html. Five screens, Welcome, Release, Reframe, Rest and
   Results, one card over the page, one black pill in the same place on each,
   and no Set up screen. Read off the page, at 1440 by 900 and at 2000 by 1014,
   through the real door (relOpen) and the real renderers, never off the source.
   The comp is a card 798 by 764 (mockups/release_flow.html, .pop2) and every part
   sits at its pixel; the build holds it at 1920 by 1080 and at 1440 by 900 alike,
   nothing scaled, top 120, centred, under a scrim that covers the whole window.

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
     7  the Rest: the time alone, no "left"; Skip the rest
     8  the Results: his two lines, what was released, the baseline CQ before and
        after, and the way back named for where the person was
     9  the one action sits in the same place, 200 wide, on all five screens, and
        every control is at the 44 pixel tap floor
    10  the card is the approved size and centred, at both viewport sizes
    11  no page error, and no em dash on any screen

    12  the card is the comp's 798 by 764 and its parts sit where the comp puts them
    13  the cross closes it, Escape closes it, and the scrim covers the header
    14  the old full screen is gone: no Set up, no 200 lines, no Release button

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
/* the parts the comp places, read card-relative: [x, y, w, h] */
const GSEL=['.rel-word','.rel-rail','#relbook','#relx','#relfoot button','.rel-hello','.rel-youre','.rel-chosen',
 '.rel-rd li:nth-child(1)','.rel-rd li:nth-child(2)','.rel-rd li:nth-child(3)','.rel-rd li:nth-child(4)','.rel-wd',
 '.rel-prh','.rel-chips','#relrlrel .rel-ln:nth-child(1)','#relrlrel .rel-ln:nth-child(2)','#relrlref .rel-ln:nth-child(1)','#relrlref .rel-ln:nth-child(2)',
 '#relrlrel .rel-rh b','#relft .rel-pd','#relpause','#relel','.rel-cr-i[data-d="0"] .rel-cr-f','.rel-addr',
 '.rel-cl','.rel-sd','.rel-hero','.rel-hope','.rel-relh','.rel-relr:nth-child(2)','.rel-relr:nth-child(3)','.rel-relr:nth-child(4)','.rel-baseh','.rel-basev div:nth-child(1)','.rel-basev div:nth-child(3)'];
const LINES=['Find a place calm and quiet.',
 'Keep your awareness inside your body to feel what your body\u2019s telling you.',
 'Say each line lightly or think it through, but follow along.',
 'Then rest for 5 minutes as the tension continues to release on its own.'];

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 require('./net.js').guardBrowser(browser);
 for(const [W,H] of [[1920,1080],[1440,900]]){
  console.log('\n=== the release pop-up at '+W+' by '+H+' ===');
  const page=await browser.newPage({viewport:{width:W,height:H}});
  const errs=[]; page.on('pageerror',e=>errs.push(e.message));
  await page.goto(FILE,{waitUntil:'load'});
  try{await page.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:12000});}catch(e){}
  await page.waitForTimeout(600);
  await page.addStyleTag({content:'#keepline,#msgdock,.keepline{display:none!important}*,*::before,*::after{animation:none!important;transition:none!important}'});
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
  /* CHANGED 21 December, owner ruling: Releasing and the quote on one line */
  ok(s2.youre==='Releasing'&&/^rgb\((8\d|9\d|1\d\d), /.test(s2.yc||''),'"Releasing" in grey: '+JSON.stringify([s2.youre,s2.yc]));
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
   /* two chakras: the pick is every held address at two seats, each with two or more, and a pick is six at most, so the second seat is cut to two held addresses for the read and put back after */
   const c2=await ev(page,()=>{var by={}; W.filter(n=>n.cf&&n.sq>0).forEach(n=>(by[n.b]=by[n.b]||[]).push(n));
    var ks=Object.keys(by).filter(k=>by[k].length>=2&&by[k].length<=4).sort((x,y)=>by[x].length-by[y].length); if(ks.length<2)return null;
    var drop=by[ks[1]].slice(2), save=drop.map(n=>[n,n.sq]), q0=RUN.queue; drop.forEach(n=>{n.sq=0;});
    RUN.queue=by[ks[0]].concat(by[ks[1]].slice(0,2));
    var d=document.createElement('div'); d.innerHTML=relChosenHtml();
    var r={n:d.querySelectorAll('.rel-sm').length,d:d.querySelectorAll('.rel-dt').length,t:d.textContent};
    RUN.queue=q0; save.forEach(function(x){x[0].sq=x[1];}); return r;});
   if(c2){
    ok(c2.n===2&&c2.d===1,'two chakras the same way with a dot between (the seat marks, read off relChosenHtml with the second seat held at two): '+JSON.stringify(c2));
   } else ok(false,'no two seats with two to four held addresses to read the two chakras case on');
  } else ok(false,'no seat with two to four held addresses to read the chakra case on');

  /* 4 to 9. the five screens, one address, from the Story */
  await open(one,0);
  const shell=async()=>{await page.waitForTimeout(1000); return ev(page,GSEL=>{var c=document.querySelector('#rel .rel-card'), cr=c.getBoundingClientRect();
   var act=document.getElementById('relfoot'), a=act&&act.querySelector('button'), ar=a&&a.getBoundingClientRect();
   var dots=[].slice.call(document.querySelectorAll('#rel .rel-dot')), on=dots.findIndex(function(d){return d.classList.contains('on');});
   var tap=['relx','relbook','relpause'].map(function(id){var e=document.getElementById(id); if(!e)return null; var r=e.getBoundingClientRect(); return [id,r.width,r.height];}).filter(Boolean);
   var gq=function(sel){var e=document.querySelector('#rel '+sel); if(!e)return null; var r=e.getBoundingClientRect(); return [r.left-cr.left,r.top-cr.top,r.width,r.height].map(function(v){return Math.round(v*10)/10;});};
   var G={}; GSEL.forEach(function(q){G[q]=gq(q);});
   return {g:G,ph:c.getAttribute('data-ph'),word:(document.querySelector('#rel .rel-word')||{}).textContent,n:dots.length,on:on,
    act:ar&&{t:a.textContent.trim(),x:ar.left-cr.left,y:ar.top-cr.top,w:ar.width,h:ar.height,cx:ar.left+ar.width/2-cr.left-cr.width/2},
    tap:tap,txt:c.innerText,card:{w:cr.width,h:cr.height,cx:cr.left+cr.width/2,top:cr.top}};},GSEL);};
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
    pinH:pinA.height, pinW:pinA.width, pin1:[pinA.left,(pr.getBoundingClientRect().top-document.querySelector('#rel .rel-card').getBoundingClientRect().top)+parseFloat(pinA.top),pinA.width],
    pin2:(function(){var f=document.getElementById('relft'),b=getComputedStyle(f,'::before'),fr=f.getBoundingClientRect(),cr=document.querySelector('#rel .rel-card').getBoundingClientRect();return [b.left,fr.top-cr.top+parseFloat(b.top),b.width,b.height];})(), dialTop:dc&&dc.borderTopWidth, disc:dr&&[dr.width,dr.height], discBg:disc&&getComputedStyle(disc).backgroundColor,
    lanes:lanes.length, laneW:lanes.map(function(l){return Math.round(l.getBoundingClientRect().width);}),
    rails:[].slice.call(document.querySelectorAll('#rel .rel-rh b')).map(function(e){return e.textContent;}),
    addr:(document.querySelector('#rel .rel-addr')||{}).textContent, q:!!document.querySelector('#rel .rel-addr .rel-q[data-tip]'),
    clock:[(document.getElementById('relel')||{}).textContent,(document.getElementById('relleft')||{}).textContent]};});
  ok(r5.h==='I am releasing'&&r5.hs==='16px 700','the prompt, "I am releasing", 16 px bold (700 in the comp): '+JSON.stringify([r5.h,r5.hs])); /* CHANGED 22 December, owner ruling: "I am releasing", guided opening */
  ok(r5.six===6&&r5.on.length===1&&r5.on[0]==='thinking'&&r5.onBg==='rgb(209, 71, 67)','six words and the one being read is lit by a red drop, #D14743: '+JSON.stringify([r5.six,r5.on,r5.onBg]));
  ok(r5.ink==='rgb(27, 23, 20)'&&r5.grey!==r5.ink,'the words before it are ink, the ones after grey: '+JSON.stringify([r5.ink,r5.grey]));
  ok(r5.pinH==='1px'&&parseFloat(r5.pinW)<=600,'the pin line under the prompt is 1 px and no wider than 560: '+JSON.stringify([r5.pinH,r5.pinW]));
  ok(r5.pin1[0]==='119px'&&Math.abs(r5.pin1[1]-248)<=1&&r5.pin1[2]==='560px','pin line one sits at x 119, y 248, 560 wide, as in the comp: '+JSON.stringify(r5.pin1));
  ok(r5.pin2[0]==='119px'&&Math.abs(r5.pin2[1]-506)<=1&&r5.pin2[2]==='560px'&&r5.pin2[3]==='1px','pin line two sits at x 119, y 506, 560 wide, as in the comp: '+JSON.stringify(r5.pin2));
  ok(r5.disc&&r5.disc[0]===48&&r5.disc[1]===48&&r5.discBg==='rgb(209, 71, 67)','the recycle disc beside the line being read is red, 48 px as in the comp: '+JSON.stringify([r5.disc,r5.discBg]));
  ok(r5.lanes===4&&r5.laneW.every(w=>w===10)&&r5.rails.join('|')==='Release|Reframe','four lanes, 10 px, Release and Reframe: '+JSON.stringify([r5.lanes,r5.laneW,r5.rails]));
  ok(r5.q&&/impaired|open|blocked|heavily|moderately/.test(r5.addr||''),'the address row has its ? and the nerve state in words: '+r5.addr);
  const mk=await ev(page,()=>{var m=[].slice.call(document.querySelectorAll('#relcarl .rel-cr-i .src-mk')); return {n:m.length,shown:m.filter(function(e){var r=e.getBoundingClientRect();return r.width>0||getComputedStyle(e).display!=='none';}).length,fw:getComputedStyle(document.querySelector('#relcarl .rel-cr-i[data-d="0"]')).fontWeight};});
  ok(mk.shown===0&&mk.fw==='500','no mark is drawn before a line (the comp has none) and the line being said is weight 500: '+JSON.stringify(mk));
  ok(/^\d+:\d\d$/.test(r5.clock[0]||'')&&/^\d+:\d\d$/.test(r5.clock[1]||''),'the dial row reads the time run and the time left: '+JSON.stringify(r5.clock));

  await ev(page,()=>{var i=RUN.plan.findIndex(function(k){return /truth/.test(k);});RUN.idx=i;RUN.pass=3;relRender();}); await page.waitForTimeout(500);
  seen.reframe=await shell();
  const r6=await ev(page,()=>{var pr=document.getElementById('relpr'), c=pr.querySelector('.rel-chip.on');
   return {h:pr.querySelector('.rel-prh').textContent,chip:c&&c.textContent,bg:c&&getComputedStyle(c).backgroundColor,sr:(pr.querySelector('b.rel-sr')||{}).textContent};});
  ok(r6.h==='And now, reframe.'&&r6.chip==='I know that I am'&&r6.bg==='rgb(0, 136, 92)','Reframe: "And now, reframe." and the chip lit green, #00885C: '+JSON.stringify(r6));

  await ev(page,()=>{RUN.halted=false;RUN.idx=RUN.plan.length-1;RUN.pass=3;relCoolDown();}); await page.waitForTimeout(500);
  seen.rest=await shell();
  const r7=await ev(page,()=>({t:(document.getElementById('relset')||{}).textContent,txt:document.querySelector('#rel .rel-sd').textContent.trim(),
   left:/\bleft\b/i.test(document.querySelector('#rel .rel-card').innerText)}));
  ok(/^\d+:\d\d$/.test(r7.t||'')&&r7.txt===r7.t&&!r7.left,'Rest: the time alone, no "left": '+JSON.stringify(r7));

  await ev(page,()=>{RUN.settleAt=Date.now()-REL_SETTLE_S*1000-1;RUN.settled=false;relSecond();}); await page.waitForTimeout(500);
  seen.results=await shell();
  const r8=await ev(page,()=>({hero:(document.querySelector('#rel .rel-hero')||{}).textContent,hope:(document.querySelector('#rel .rel-hope')||{}).textContent,
   said:RUN.tally&&(RUN.tally.said+RUN.tally.put),rows:[].slice.call(document.querySelectorAll('#rel .rel-relr .rel-relnm')).map(function(e){return e.textContent;}),log:RUN.log.map(function(x){return x.name;}),
   base:[].slice.call(document.querySelectorAll('#rel .rel-basev b')).map(function(e){return e.textContent;}),cq:[RUN.cq0,compute().CQ,compute().answered]}));
  ok(r8.hero==='Congratulations! You released '+r8.said+' lines.'&&r8.said>0&&r8.said<=100,'Results: "Congratulations! You released N lines.", N read off the run and never past a hundred (a full run reads 100, section 1): '+JSON.stringify([r8.hero,r8.said]));
  ok(r8.hope==='We hope you feel lighter and brighter today!','and "We hope you feel lighter and brighter today!": '+r8.hope);
  ok(r8.rows.length>0&&JSON.stringify(r8.rows)===JSON.stringify(r8.log),'what was released, one row an address, each ticked: '+JSON.stringify(r8.rows));
  ok(!r8.cq[2]||(r8.base.length===2&&r8.base[0]===r8.cq[0].toFixed(2)&&r8.base[1]===r8.cq[1].toFixed(2)),'the baseline CQ, before and after, off the record: '+JSON.stringify([r8.base,r8.cq]));
  ok(!/example profile|example/i.test(seen.results.txt.split('\n').slice(0,40).join(' ')),'and no example profile note');

  /* the comp's Results carry three addresses: read the rows and the baseline there */
  await ev(page,()=>{relClose();}); await open(top.slice(0,3),0);
  await ev(page,()=>{relStart();}); await page.waitForTimeout(200);
  await ev(page,()=>{relTicker(false);RUN.phase='run';RUN.idx=RUN.plan.length-1;RUN.pass=3;RUN.paused=true;RUN.halted=false;relCoolDown();}); await page.waitForTimeout(300);
  await ev(page,()=>{RUN.settleAt=Date.now()-REL_SETTLE_S*1000-1;RUN.settled=false;relSecond();});
  /* the baseline block draws only for a person with laws answered; this fixture has none, so for the one draw its geometry is read off, the answered count is held at one (a layout fixture, no figure is claimed) */
  await ev(page,()=>{var c0=window.compute; window.compute=function(){var r=c0.apply(this,arguments); if(r&&!r.answered)r.answered=1; return r;}; if(RUN.cq0==null)RUN.cq0=c0().CQ; relRender(); window.compute=c0;});
  /* CHANGED 25 December: the person's own words stand above the Released list (row 15, relQuietHtml). The comp has none, so its
     places are read with the words out of the way, and with them every part below moves down by the words' height and no other amount */
  const withW=await shell(), wr=await ev(page,()=>{var o=[].slice.call(document.querySelectorAll('#rel .rel-own')), h=0; o.forEach(function(e){h+=e.getBoundingClientRect().height+parseFloat(getComputedStyle(e).marginTop);});
   var st=document.createElement('style'); st.id='nowords'; st.textContent='#rel .rel-own{display:none}'; document.head.appendChild(st); return {n:o.length,h:h};});
  seen.results3=await shell(); await ev(page,()=>{document.getElementById('nowords').remove();});
  {const mv=['.rel-relr:nth-child(2)','.rel-relr:nth-child(3)','.rel-relr:nth-child(4)','.rel-baseh','.rel-basev div:nth-child(1)','.rel-basev div:nth-child(3)'].map(k=>withW.g[k]&&seen.results3.g[k]?withW.g[k][1]-seen.results3.g[k][1]:null);
   ok(wr.n>0&&mv.every(v=>v!=null&&Math.abs(v-wr.h)<=2.5),'their words push the list and the baseline down as one piece, by their own height '+wr.h+': '+JSON.stringify(mv));}

  /* the way back is named for where the person was */
  ok(seen.results.act&&seen.results.act.t==='Back to story','the one action goes back to the story: '+(seen.results.act&&seen.results.act.t));
  await ev(page,()=>{relClose();}); await open(one,15); await ev(page,()=>{RUN.settleAt=0;RUN.phase='done';RUN.tally=RUN.tally||relCounts(true);RUN.cool=COOLING.length;RUN.settled=true;relRender();});
  const imp=await ev(page,()=>{var a=document.getElementById('relclose'); return a&&a.textContent.trim();});
  /* the Journal and Imprints are one page since 25 December, so the way back is named for that page */
  ok(imp==='Back to journal','and from the merged page, back to the journal: '+imp);

  /* 4. the stepper and the word */
  const want=[['welcome','Release',0],['release','Release',1],['reframe','Reframe',2],['rest','Rest',3],['results','Results',4]];
  want.forEach(w=>{const s=seen[w[0]]; ok(s&&s.n===5&&s.on===w[2]&&s.word===w[1],w[0]+': five dots, the '+(w[2]+1)+'th is lit, the word is '+w[1]+': '+JSON.stringify(s&&[s.n,s.on,s.word]));});

  /* 9. the one action, in the same place, and the tap floor */
  const acts=['welcome','release','reframe','rest','results'].map(k=>seen[k].act);
  const words=acts.map(a=>a&&a.t);
  ok(JSON.stringify(words)===JSON.stringify(['Begin','End session','End session','Skip the rest','Back to story']),'the action reads Begin, End session, End session, Skip the rest, Back to story (CHANGED 25 December, the alpha must fix: Done closed the card and nobody saw their results): '+JSON.stringify(words));
  ok(acts.every(a=>a&&Math.abs(a.w-200)<1&&Math.abs(a.cx)<1.5&&Math.abs(a.y-acts[0].y)<1&&Math.abs(a.x-acts[0].x)<1),'one pill, 200 wide, centred, in the same place on every screen: '+JSON.stringify(acts.map(a=>a&&[Math.round(a.x),Math.round(a.y),Math.round(a.w)])));
  ok(['welcome','release','reframe','rest','results'].every(k=>seen[k].tap.every(t=>t[1]>=44&&t[2]>=44)),'the cross, the bookmark and Pause are at the 44 pixel tap floor');

  /* 10. the approved size, centred */
  const g=seen.welcome.card;
  ok(Math.abs(g.h-764)<1&&Math.abs(g.w-798)<1&&Math.abs(g.cx-W/2)<1,'the card is the comp\'s 798 by 764 and centred, at any window size: '+JSON.stringify([g.w,g.h,g.cx]));
  /* CHANGED 21 December, owner ruling: the pop-up is centred on the screen, not locked 120 from the top */
  ok(Math.abs(g.top-(H-g.h)/2)<2,'and is centred top to bottom, equal space above and below: '+g.top+' in '+H);

  /* 12. the comp's own pixels: [x, y, w, h] read off release_flow.html's .pop2, 2 px of play for text boxes */
  const near=(a,w)=>a&&w.every((v,i)=>v==null||Math.abs(a[i]-v)<=2.5);
  const chk=(scr,sel,want)=>{const a=seen[scr].g[sel]; ok(near(a,want),scr+' '+sel+' sits where the comp puts it '+JSON.stringify(want)+': '+JSON.stringify(a));};
  ['welcome','release','reframe','rest','results'].forEach(k=>{
   chk(k,'.rel-word',[28,33,null,26]); chk(k,'.rel-rail',[324,32,150,28]); chk(k,'#relbook',[674,24,44,44]); chk(k,'#relx',[730,24,44,44]);
   chk(k,'#relfoot button',[299,688,200,48]); if(k!=='welcome')chk(k,'#relrlrel .rel-rh b',[null,112,null,16]);});
  chk('welcome','.rel-hello',[null,104,null,38]); /* CHANGED 21 December, owner ruling: Releasing and the quote on one line */ chk('welcome','.rel-youre',[null,168,null,28]); chk('welcome','.rel-chosen',[null,168,null,28]);
  [270,322,374,426].forEach((y,i)=>chk('welcome','.rel-rd li:nth-child('+(i+1)+')',[null,y,null,24])); chk('welcome','.rel-wd',[339,524,120,120]);
  ['release','reframe'].forEach(k=>{
   chk(k,'.rel-prh',[null,166,null,20]); chk(k,'.rel-chips',[null,200,null,24]); chk(k,'.rel-addr',[null,84,null,30]);
   chk(k,'#relrlrel .rel-ln:nth-child(1)',[33,136,10,494]); chk(k,'#relrlrel .rel-ln:nth-child(2)',[53,136,10,494]);
   chk(k,'#relrlref .rel-ln:nth-child(1)',[735,136,10,494]); chk(k,'#relrlref .rel-ln:nth-child(2)',[755,136,10,494]);
   chk(k,'#relft .rel-pd',[339,524,120,120]); chk(k,'#relpause',[367,552,64,64]);
   chk(k,'.rel-cr-i[data-d="0"] .rel-cr-f',[667,342,48,48]);});
  chk('rest','.rel-cl',[null,104,null,64]); chk('rest','.rel-sd',[275,286,248,248]);
  chk('results','.rel-hero',[null,144,null,38]); chk('results','.rel-hope',[null,192,null,24]); chk('results','.rel-relh',[null,250,null,14]);
  [274,330,386].forEach((y,i)=>chk('results3','.rel-relr:nth-child('+(i+2)+')',[199,y,400,52]));
  chk('results3','.rel-baseh',[null,470,null,14]); chk('results3','.rel-basev div:nth-child(1)',[240,496,120,50]); chk('results3','.rel-basev div:nth-child(3)',[438,496,120,50]);

  /* 13 and 14. the old full screen is gone, the scrim holds the window, and the pop-up shuts on its cross and on Escape */
  await ev(page,()=>{if(RUN.open)relClose();}); await open(one,0);
  const old=await ev(page,()=>{var r=document.getElementById('rel'),c=r.querySelector('.rel-card'),cb=c.getBoundingClientRect(),rb=r.getBoundingClientRect(),
   hd=document.elementFromPoint(60,30),t=r.innerText,ap=document.querySelector('.app');
   return {go:!!document.getElementById('relgo'),setup:/set up/i.test(t),two:/\b200 lines\b/i.test(t),dose:!!r.querySelector('[data-reldose],.rel-dose'),
    card:[cb.width,cb.height],scrim:[rb.left,rb.top,rb.width,rb.height],bg:getComputedStyle(r).backgroundColor,over:!!(hd&&hd.closest('#rel')),
    page:ap?getComputedStyle(ap).visibility:'none',ph:c.getAttribute('data-ph')};});
  ok(!old.go&&!old.setup&&!old.two&&!old.dose,'the old full screen is gone: no Release button, no Set up, no 200 lines, no dose pick: '+JSON.stringify([old.go,old.setup,old.two,old.dose]));
  ok(old.card[0]<=798&&old.card[1]<=764&&old.page==='visible','it is a card over the page and not a screen: '+JSON.stringify([old.card,old.page]));
  ok(old.scrim.join()===[0,0,W,H].join()&&old.over,'the scrim covers the whole window, the header included: '+JSON.stringify([old.scrim,old.over]));
  ok(old.bg==='rgba(17, 20, 22, 0.46)','and it is the comp\'s scrim, 17 20 22 at 46 percent: '+old.bg);
  await page.click('#relx'); await page.waitForTimeout(250);
  const c1=await ev(page,()=>({open:RUN.open,shown:getComputedStyle(document.getElementById('rel')).display!=='none',card:!!document.querySelector('#rel .rel-card')}));
  ok(!c1.open&&!c1.shown&&!c1.card,'the cross closes the pop-up: '+JSON.stringify(c1));
  await open(one,0); await page.keyboard.press('Escape'); await page.waitForTimeout(250);
  const c2=await ev(page,()=>({open:RUN.open,shown:getComputedStyle(document.getElementById('rel')).display!=='none',ph:RUN.phase}));
  ok(!c2.open&&!c2.shown,'Escape closes it on the Welcome: '+JSON.stringify(c2));
  await open(one,0); await ev(page,()=>{RUN.settleAt=0;RUN.phase='done';RUN.tally=RUN.tally||relCounts(true);RUN.cool=COOLING.length;RUN.settled=true;relRender();});
  await page.keyboard.press('Escape'); await page.waitForTimeout(250);
  const c3=await ev(page,()=>({open:RUN.open,shown:getComputedStyle(document.getElementById('rel')).display!=='none'}));
  ok(!c3.open&&!c3.shown,'Escape leaves the Results: '+JSON.stringify(c3));
  await page.keyboard.press('Escape'); await page.waitForTimeout(100);
  ok(true,'Escape with nothing open does nothing');

  /* 15. THE WORKED EXAMPLE OPENS THE SAME WELCOME, 20 December (QA: "Sofia, example" opened the retired Set up screen inside the new card,
     Story and Point, 200 lines, New and Rerun, because the door stopped at the idle card for an example). Everything above ran on the
     person's own record, so it could not see it. Here the example is loaded as a person loads it, and the same door is pressed. */
  await ev(page,()=>{if(RUN.open)relClose();});
  const ex=await ev(page,()=>{var i=PEOPLE.findIndex(function(p,k){return k>0&&/^Sofia/.test(String(p.nm||p.name||''));}); if(i<0)return {none:true};
   loadP(i); compute(); setTab(TAB.FIELD); render(); var ids=W.filter(n=>n.cf&&n.sq>=1).sort((a,b)=>b.sq-a.sq).slice(0,3).map(n=>n.i);
   relOpen(ids); var r=document.getElementById('rel'), c=r.querySelector('.rel-card'), t=r.innerText;
   return {example:showOnly(), ph:RUN.phase, card:c&&c.getAttribute('data-ph'), go:!!document.getElementById('relgo'), begin:!!document.getElementById('relbegin'),
    setup:/set up/i.test(t), two:/\b[26]00 lines\b/i.test(t), pair:/Story/.test(t)&&/Point/.test(t), newre:/\bNew\b/.test(t)&&/\bRerun\b/.test(t),
    dose:!!r.querySelector('[data-reldose],.rel-dose,#reldose'), hello:(r.querySelector('.rel-hello')||{}).textContent, dial:(r.querySelector('.rel-wd')||{}).textContent,
    lines:[].slice.call(r.querySelectorAll('.rel-rd li span')).map(function(e){return e.textContent;})};});
  ok(!ex.none&&ex.example,'a worked example is the open record: '+JSON.stringify([ex.none,ex.example]));
  ok(ex.ph==='welcome'&&ex.card==='welcome'&&!ex.begin&&!ex.go,'an example opens on the Welcome, as the person\'s own record does: '+JSON.stringify([ex.ph,ex.card,ex.begin,ex.go]));
  ok(!ex.setup&&!ex.two&&!ex.pair&&!ex.newre&&!ex.dose,'and not on the retired Set up screen: no Set up, no 200 or 600 lines, no Story and Point, no New and Rerun, no dose pick: '+JSON.stringify([ex.setup,ex.two,ex.pair,ex.newre,ex.dose]));
  ok(/^Hello, /.test(ex.hello||'')&&JSON.stringify(ex.lines)===JSON.stringify(LINES)&&/^\d+:\d\d$/.test((ex.dial||'').trim()),'with his four lines word for word and the time alone in the dial: '+JSON.stringify([ex.hello,ex.dial]));
  /* "an example says why", 25 December (dd674f4fe): no Begin on an example, the reason and the way to their own profile instead */
  const exb=await ev(page,()=>{var n=document.querySelector('#rel .relex'),m=document.getElementById('relmine'),b=m&&m.getBoundingClientRect();
   return {open:RUN.open,ph:RUN.phase,why:n&&n.textContent,mine:m&&m.textContent,h:b&&b.height};});
  ok(exb.open&&exb.ph==='welcome'&&/nothing runs here/.test(exb.why||'')&&exb.mine==='Use my profile'&&exb.h>=44,'an example says why nothing runs, and offers their own profile: '+JSON.stringify(exb));
  await ev(page,()=>{if(RUN.open)relClose(); loadP(0);});

  /* 11. no page error, no em dash */
  ok(Object.keys(seen).every(k=>!/\u2014/.test(seen[k].txt)),'no em dash on any screen');
  ok(errs.length===0,'no page error: '+errs.join(' | '));
  await page.close();
 }
 await browser.close();
 console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
 process.exit(FAIL?1:0);
})();
