/* THE RELEASE SCREEN'S HEADLINE READING CARRIES A PERCENT SIGN, round PQ.
   His words: "No, it doesn't need to be a percent. Just a number." The
   ruling reached the Field's rings, the glass bar, the Summary tile and the
   Compass centre, named by name in CLAUDE.md, but round PO's own words are
   that the release protocol was never touched this round: "the release
   protocol has not been updated at all." Two readings in ui/release.js
   carried the sign anyway: the DQ and Down figures on the row a person
   watches live while a run is open and on the finished card (relShade), and
   the address ring on the running plate, which overrode crNode's own
   default (a bare decimal, n.sq.toFixed(1), the format every other address
   ring in the product reads) to print a percent instead.

   This gate drives a real run on the person's own record, seeded from a
   loaded worked example's charge so the numbers are not zero, reaches the
   run phase and the finished card, and reads the actual text nodes rather
   than the source. Run against the build before this fix it fails, named
   failure for named failure; against the fix it passes. */
const {chromium}=require('playwright');
const path=require('path');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
let PASS=0,FAIL=0;
const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};
const booted=async p=>{
 try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:12000});}catch(e){}
 try{ await p.waitForTimeout(600);
   await p.evaluate(()=>{ if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose(); });
   await p.waitForTimeout(120); }catch(e){}
 try{ await p.waitForFunction(()=>typeof enterOver!=='function'||enterOver(),null,{timeout:4000}); }catch(e){}};

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
require('./net.js').guardBrowser(browser);
 const page=await browser.newPage({viewport:{width:1600,height:1000}});
 const errs=[];
 page.on('pageerror',e=>errs.push('PAGEERROR: '+e.message));
 await page.goto(FILE,{waitUntil:'load'}); await booted(page); await page.waitForTimeout(500);

 const out=await page.evaluate(()=>{
  var i=PEOPLE.findIndex(function(p){return p.nm==='James';});
  loadP(i);
  var seed=Object.assign({},S.charge);
  var ids=Object.keys(BY).map(Number).filter(function(k){return BY[k]&&BY[k].sq>3;})
   .sort(function(a,b){return BY[b].sq-BY[a].sq;}).slice(0,3);
  loadP(0);
  Object.assign(S.charge,seed);
  compute(); setTab(TAB.FIELD); render();
  relOpen(ids);
  var o={};
  // the setup panel's own run offered before anything is spent
  o.setupHtml=document.getElementById('rel').innerHTML;
  /* the setup panel by what it is: the card's own phase, and its one start
     control by id, which reads "Release" (renamed from "Run release" on 29
     October, see the ruling beside it in ui/release.js) */
  o.setupPhase=((document.querySelector('#rel .rel-card')||document.createElement('i')).getAttribute('data-ph'))||'';
  RUN.phase='run';RUN.idx=0;RUN.pass=3;relRender();
  /* the address row by what it is: the seat disc, and the weight beside the
     nerve state, which the approved pop-up prints as a percent */
  o.plateRing=!!document.querySelector('.rel-addr .rel-seatd');
  o.plateVal=(document.querySelector('.rel-addr .rel-nvp')||{}).textContent||'';
  RUN.halted=true; relCoolDown();
  /* round QH: the two minutes are their own screen before the finished card,
     so the card is reached the way a person reaches it early, by Skip */
  o.rest=!!RUN.settleAt; if(RUN.settleAt){RUN.settleAt-=REL_SETTLE_S*1000;relSecond();}
  o.dqFig=Array.from(document.querySelectorAll('.rel-fig')).map(function(e){return e.textContent;});
  /* CHANGED 25 December: what moved at each address stands on its row, before and after (relMoved, ui/release.js).
     That is a weight, a percent everywhere like the row above it, and not the headline reading ruled on here. */
  const card=document.getElementById('rel').cloneNode(true);
  o.moved=[...card.querySelectorAll('.rel-relmv')].map(e=>{const t=e.textContent; e.remove(); return t;});
  o.cardHtml=card.innerHTML;
  return o;});

 console.log('=== release screen, the headline reading carries no percent sign ===');
 /* THE TWO CHECKS THAT ENDED IN ||true, repaired. They could not fail. The
    first also tested a regex that was stale: /Pattern|Run release/ matched the
    word "Patterns" on a field label, never the control, because "Run release"
    became "Release" on 29 October. Both now assert the real thing, and a
    build without it fails them, which is shown in the commit that repaired
    them. */
 /* 19 December: there is no Set up screen, a pick opens on the welcome, and
    the approved pop-up's address row prints the weight left as a percent, which
    replaces round PQ's bare number on the old plate. The headline readings on
    the results are still held to no percent below. */
 ok(out.setupPhase==='welcome','a pick opens straight on the welcome, with no setup panel: '+out.setupPhase);
 ok(out.plateRing&&/^\d+%$/.test(out.plateVal),'the address row is drawn, its weight a whole percent: '+JSON.stringify([out.plateRing,out.plateVal]));
 const dqLine=out.dqFig.find(t=>/^DQ/.test(t))||'';
 const downLine=out.dqFig.find(t=>/^Down/.test(t))||'';
 ok(dqLine.length>0,'the finished card shows a DQ figure: '+JSON.stringify(out.dqFig));
 ok(!/%/.test(dqLine),'DQ on the finished card carries no percent sign: '+JSON.stringify(dqLine));
 ok(!/%/.test(downLine),'Down on the finished card carries no percent sign: '+JSON.stringify(downLine));
 ok(!/\d\d?%/.test(out.cardHtml.replace(/<[^>]*>/g,' ')),
  'no reading on the whole finished card is printed as a percent: '
  +(out.cardHtml.match(/\d\d?%/g)||[]).join(', '));
 ok(out.moved.every(t=>/^\d+% \u2192 (\d+%|\u2013|\u2014)$/.test(t)),'and the only percents taken out were weights, before and after: '+JSON.stringify(out.moved));
 ok(errs.length===0,'no page error: '+errs.join(' | '));

 await browser.close();
 console.log('\n'+PASS+' passed, '+FAIL+' failed');
 process.exit(FAIL?1:0);
})();
