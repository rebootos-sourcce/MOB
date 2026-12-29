/* PANEL FACES SAY A WORD AND FIVE DOTS, NOT A PERCENT. Approved 28 December
   (DECISIONS.md, "Panels say a word and five dots"). The Field's rows, the
   Body's seat pills and the Insight chain: no figure on the face, the exact
   percent on hover, tap and focus. Run: NODE_PATH=$(npm root -g) node tests/dots.js */
const {chromium}=require('playwright'), path=require('path');
const E=require('../engine.js');
const FILE=process.env.ATUNED_FILE||path.join(__dirname,'..','source.html');
let pass=0, fail=0;
const ok=(c,m)=>{if(c){pass++;console.log('  ok   '+m);}else{fail++;console.log('  FAIL '+m);}};
(async()=>{
 console.log('\n=== one table ===');
 const at=w=>E.nodeStateOf(w);
 ok([0,0.5,3.9,4,6.4,6.5,8.9,9,10].map(w=>at(w).nm+' '+at(w).dots).join('|')===
  ['flowing 0','impaired 2','impaired 2','moderately impaired 3','moderately impaired 3','heavily impaired 4','heavily impaired 4','blocked 5','blocked 5'].join('|'),
  'load words and dots, off nodeStateOf');
 ok([0,1,20,21,40,41,60,61,80,81,100].map(p=>{const s=E.amountOf(p);return s.nm+' '+s.dots;}).join('|')===
  ['none 0','low 1','low 1','some 2','some 2','medium 3','medium 3','high 4','high 4','full 5','full 5'].join('|'),
  'a good thing has its own words, never impairment words');
 const b=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 for(const [W,H] of [[1440,900],[390,844]]){
  const tag=W+': ', p=await b.newPage({viewport:{width:W,height:H}}), errs=[];
  p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+FILE+'?dev=1');
  await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:12000}).catch(()=>{});
  const go=async t=>{await p.evaluate(t=>{setTab(t);render();},t);await p.waitForTimeout(900);};
  await p.evaluate(()=>{loadP(3);});
  if(W>900){
   console.log('\n=== Field rows '+W+' ===');
   await go(2);
   const rows=await p.evaluate(()=>[...document.querySelectorAll('#frows .fr-r')].map(e=>({nm:e.querySelector('.fr-n').textContent,face:e.textContent,
     w:(e.querySelector('.stw-w')||{}).textContent||'',d:e.querySelectorAll('.std i').length,on:e.querySelectorAll('.std i.on').length,
     tip:e.getAttribute('data-tip')||'',pct:e.getAttribute('data-pct'),cut:[...e.querySelectorAll('.fr-n,.stw-w')].some(x=>x.scrollWidth>x.clientWidth+1),
     in:(()=>{const r=e.getBoundingClientRect(),v=e.querySelector('.fr-v');return !v||v.getBoundingClientRect().right<=r.right+.5&&v.getBoundingClientRect().left>=e.querySelector('.fr-n').getBoundingClientRect().right+4;})()})));
   ok(rows.length>=14&&rows.every(r=>!/\d|%/.test(r.face)),tag+'no number on any row face, '+JSON.stringify(rows.filter(r=>/\d|%/.test(r.face)).map(r=>r.face)));
   const read=rows.filter(r=>r.pct!==null&&!/^(Leaning|Even)/.test(r.nm));
   ok(read.length>=6&&read.every(r=>r.d===5&&r.w&&r.tip.indexOf(r.pct+'%')>=0),tag+'each read row has a word, five dots and its percent on hover, '+JSON.stringify(read.filter(r=>!(r.d===5&&r.w&&r.tip.indexOf(r.pct+'%')>=0)).map(r=>r.nm)));
   ok(rows.every(r=>!r.cut&&r.in),tag+'no word cut, nothing overlapping, '+JSON.stringify(rows.filter(r=>r.cut||!r.in).map(r=>r.nm)));
   const bal=rows.filter(r=>/^(Leaning (masculine|feminine|positive|negative)|Even)$/.test(r.nm));
   ok(bal.length===2&&bal.every(r=>r.d===0&&/\d+%/.test(r.tip)&&!/impaired|blocked|flowing/.test(r.face)),tag+'the two pairs are words only, '+JSON.stringify(bal.map(r=>r.nm)));
   const good=read.filter(r=>/^(CQ|Vitality|Awareness|Will|Radiance)$/.test(r.nm));
   ok(good.length&&good.every(r=>/^(low|some|medium|high|full)$/.test(r.w)),tag+'good things use amount words, '+JSON.stringify(good.map(r=>[r.nm,r.w])));
   const sh=rows.find(r=>r.nm==='Shadow'), want=await p.evaluate(()=>{const s=Math.round(100-compute().CQ);return [nodeStateOf(s/10).nm,nodeStateOf(s/10).dots];});
   ok(!!sh&&sh.w===want[0]&&sh.on===want[1],tag+'Shadow reads the load table, '+JSON.stringify([sh&&sh.w,sh&&sh.on,want]));
  }
  console.log('\n=== Body pills '+W+' ===');
  await go(3);
  const pills=await p.evaluate(()=>[...document.querySelectorAll('#bmseatp .bm-spb')].map(e=>{const vis=x=>x&&x.getClientRects().length;
    const r=e.getBoundingClientRect(),n=e.querySelector('.bm-spn'),w=e.querySelector('.stw-w'),d=e.querySelector('.std');
    const inside=x=>{const q=x.getBoundingClientRect();return q.left>=r.left-.5&&q.right<=r.right+.5&&q.top>=r.top-.5&&q.bottom<=r.bottom+.5;};
    const hit=(a,c)=>{a=a.getBoundingClientRect();c=c.getBoundingClientRect();return a.left<c.right-.5&&c.left<a.right-.5&&a.top<c.bottom-.5&&c.top<a.bottom-.5;};
    return {face:[...e.children].filter(vis).map(x=>x.textContent).join(' '),word:w?w.textContent:'',on:e.querySelectorAll('.std i.on').length,
     tip:e.getAttribute('data-tip'),head:e.getAttribute('data-tip-t'),aria:e.getAttribute('aria-label'),
     fit:!vis(w)||(inside(w)&&inside(d)&&inside(n)&&!hit(w,d)&&!hit(n,d)&&!hit(n,w))};}));
  ok(pills.length===7&&pills.every(x=>!/\d|%/.test(x.face)),tag+'seven pills and no number on a face, '+JSON.stringify(pills.map(x=>x.face)));
  ok(pills.every(x=>/(flowing|impaired|blocked)$/.test(x.head||'')&&/\d+% full/.test(x.tip)&&/\d+ percent full/.test(x.aria)),tag+'the word heads the tip and the percent is in it, '+JSON.stringify([pills[0]&&pills[0].head,pills[0]&&pills[0].tip]));
  if(W>900){
   ok(pills.every(x=>x.word&&x.on===2),tag+'Marcus reads impaired, two dots, at every point, '+JSON.stringify(pills.map(x=>[x.word,x.on])));
   ok(pills.every(x=>x.fit),tag+'name, word and dots inside each pill and clear of each other');
   const long=await p.evaluate(()=>{BM.r.seats.forEach(s=>{s.weight=.5;});BM.seatHtml=null;bmSeatPills(BM.r);bmSeatPos();
     return [...document.querySelectorAll('#bmseatp .bm-spb')].map(e=>{const r=e.getBoundingClientRect(),w=e.querySelector('.stw-w'),q=w.getBoundingClientRect(),a=e.querySelector('.stw-a');
      return {w:w.textContent,a:a?a.textContent:'',ok:q.right<=r.right-3&&w.scrollWidth<=w.clientWidth+1};});});
   ok(long.every(x=>x.w==='moderately impaired'&&x.ok),tag+'the longest word fits, '+JSON.stringify(long[0]));
   ok(long.every(x=>x.a==='↑'),tag+'a load that grew shows an up arrow, '+JSON.stringify(long[0]));
   const down=await p.evaluate(()=>{BM.r.seats.forEach(s=>{s.weight=.05;});BM.seatHtml=null;bmSeatPills(BM.r);
     return [...document.querySelectorAll('#bmseatp .stw-a')].map(e=>e.textContent);});
   ok(down.length===7&&down.every(x=>x==='↓'),tag+'and one that lightened a down arrow, '+down.join(''));
   await p.evaluate(()=>{loadP(3);render();});await p.waitForTimeout(500);
   console.log('\n=== Insight chain '+W+' ===');
   await p.evaluate(()=>{document.querySelector('#bmseatp [data-bmseatp="heart"] .bm-spb').click();});await p.waitForTimeout(1200);
   const ch=await p.evaluate(()=>[...document.querySelectorAll('#inspath .ich-r, .ich-w .ich-r')].filter(e=>e.querySelector('.ich-pc')).map(e=>({face:[...e.querySelectorAll('.ich-pc,.ich-nv')].map(x=>x.textContent).join(''),
     d:e.querySelectorAll('.std i').length,w:(e.querySelector('.stw-w')||{}).textContent||'',tip:(e.querySelector('.ich-pc')||e).getAttribute('data-tip')||''})));
   ok(ch.length&&ch.every(x=>!/\d|%/.test(x.face)&&x.d===5&&x.w&&/\d+%|Nothing held/.test(x.tip)),tag+'the chain says a word and dots, percent on hover, '+JSON.stringify(ch));
  }
  ok(!errs.length,tag+'no page errors '+errs.join(' | '));
  await p.close();
 }
 await b.close();
 console.log('\n'+pass+' passed, '+fail+' failed');
 process.exit(fail?1:0);
})();
