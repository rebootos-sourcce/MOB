/* THREE THINGS THAT BROKE ON A PHONE, 24 December: Quick had no way out but the
   logo, SeaQ's question card had no styling, and the run ran off both edges.
   Measured on the page at 390 and never read from the source.
   Run: node tests/phoneout.js [--shots DIR] (ATUNED_FILE names the build). */
const path=require('path'); const {chromium}=require('playwright');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
const SH=process.argv.indexOf('--shots')>0?process.argv[process.argv.indexOf('--shots')+1]:null;
let P=0,F=0; const ok=(c,m)=>{if(c){P++;console.log('  ok    '+m);}else{F++;console.log('  FAIL  '+m);}};
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 const p=await (await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true})).newPage();
 const shot=n=>SH?p.screenshot({path:path.join(SH,'phone-'+n+'.png')}):null;
 await p.goto(FILE,{waitUntil:'load'}); await p.waitForFunction(()=>typeof isBooted==='function'&&isBooted(),null,{timeout:60000});
 await p.waitForTimeout(800);
 const tab=()=>p.evaluate(()=>S.tab), T=await p.evaluate(()=>TAB);
 /* Quick */
 await p.evaluate(()=>{setTab(TAB.JOURNAL!=null?TAB.JOURNAL:TAB.FIELD);}); const from=await tab();
 await p.evaluate(()=>setTab(TAB.QUICK)); await p.waitForTimeout(400);
 const x=await p.evaluate(()=>{var e=document.getElementById('qpg-x'); if(!e)return null; var r=e.getBoundingClientRect(); return {w:r.width,h:r.height,in:r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight,l:e.getAttribute('aria-label')};});
 ok(!!x&&x.w>=44&&x.h>=44&&x.in&&x.l==='Close','Quick has a Close of a finger\'s size on the screen, '+JSON.stringify(x)); await shot('quick');
 if(x){await p.tap('#qpg-x'); ok(await tab()===from,'a touch goes back to the page before it, '+await tab());
  await p.evaluate(()=>setTab(TAB.QUICK)); await p.focus('#qpg-x'); await p.keyboard.press('Enter'); ok(await tab()===from,'and so does Enter');}
 else {ok(false,'a touch goes back to the page before it'); ok(false,'and so does Enter');}
 const menu=async k=>{await p.evaluate(k=>setTab(k),k); await p.tap('#navtog'); await p.waitForTimeout(500);
  const n=await p.evaluate(()=>[].filter.call(document.querySelectorAll('.top .tabtop'),function(e){return e.getBoundingClientRect().height>=44;}).length);
  if(k===T.QUICK)await shot('menu'); await p.tap('#navtog'); await p.waitForTimeout(300); return n;};
 const m={all:await menu(T.STORY),n:await menu(T.QUICK)};
 ok(m.n>1&&m.n===m.all,'the menu on Quick opens in full, '+m.n+' of the '+m.all+' it opens anywhere else');
 /* the question card */
 await p.evaluate(()=>{setTab(TAB.FIELD); avqOpen();}); await p.waitForTimeout(600);
 const q=await p.evaluate(()=>{var c=document.querySelector('.avq-card'); if(!c)return null; var r=c.getBoundingClientRect();
  return {bg:getComputedStyle(c).backgroundColor,in:r.left>=8&&r.right<=innerWidth-8&&r.top>=0&&r.bottom<=innerHeight,
   ic:Math.max.apply(null,[].map.call(c.querySelectorAll('svg'),function(s){return s.getBoundingClientRect().width;})),
   small:[].filter.call(c.querySelectorAll('button'),function(e){return e.getBoundingClientRect().height<44;}).length};});
 ok(!!q&&q.bg==='rgb(255, 255, 255)'&&q.in,'the question card is a card, whole on the screen, '+JSON.stringify(q));
 ok(!!q&&q.ic<=24,'its icons are icons, widest '+(q&&q.ic)); ok(!!q&&q.small===0,'every button on it is a finger\'s size'); await shot('question');
 await p.evaluate(()=>avqClose());
 /* the run */
 await p.evaluate(()=>setTab(TAB.QUICK)); await p.fill('#qpg-text','I am afraid of failing at work'); await p.tap('#qpg-go');
 await p.waitForSelector('#relqrgo',{timeout:30000}); await p.tap('#relqrgo');
 await p.waitForFunction(()=>document.querySelectorAll('.rel-card[data-ph="run"] .rel-chip').length>1&&document.querySelector('.rel-card .rel-cr-i[data-d="0"]'),null,{timeout:60000});
 await p.waitForTimeout(1500);
 const r=await p.evaluate(()=>{
  var R=function(e){var q=e.getBoundingClientRect(); return {l:q.left,r:q.right,t:q.top,b:q.bottom,w:q.width};};
  var A=function(s){return [].map.call(document.querySelectorAll('.rel-card '+s),R);};
  var c=R(document.querySelector('.rel-card')), hit=function(a,b){return a.l<b.r-1&&b.l<a.r-1&&a.t<b.b-1&&b.t<a.b-1;};
  var any=function(a,b){return a.some(function(x){return b.some(function(y){return hit(x,y);});});};
  var inside=function(l){return l.length>0&&l.every(function(x){return x.w>0&&x.l>=c.l-1&&x.r<=c.r+1;});};
  return {word:inside(A('.rel-word')),dots:inside(A('.rel-dot')),dotsx:any(A('.rel-dot'),A('.rel-topr button')),chips:inside(A('.rel-chip')),n:A('.rel-chip').length,
   bars:any(A('.rel-ln'),A('.rel-dq')),heads:any(A('.rel-rh'),A('.rel-addr>*')),list:any(A('.rel-ln'),A('.rel-chip')),live:any(A('.rel-ln'),A('.rel-cr-i[data-d="0"] .rel-tail')),pr:any(A('.rel-chip'),A('.rel-cr-i:is([data-d="0"],[data-d="1"]) .rel-tail'))};});
 ok(r.word&&r.dots&&!r.dotsx,'the run shows its title and all its step dots, clear of the buttons');
 ok(r.chips&&r.n===6,'all six words are whole on the card');
 ok(!r.bars,'the bars stop above the clocks'); ok(!r.heads,'the rails\' heads are clear of the address');
 ok(!r.list&&!r.live&&!r.pr,'the list, the six words and the bars cross nowhere'); await shot('run');
 await b.close(); console.log('\n===== '+P+' passed, '+F+' failed =====\n'); process.exit(F?1:0);
})();
