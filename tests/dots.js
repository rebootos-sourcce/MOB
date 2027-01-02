/* PANEL FACES SAY A WORD AND THE NERVE MARK, not a percent. 31 December, his
   words: "get rid of the 5 dots and use the 5 states of the nerve icon". The
   file keeps its name from the 28 December dots. The Field's rows, the Body's
   seat pills and the Insight chain: no figure on the face, the exact percent on
   hover, tap and focus. Run: NODE_PATH=$(npm root -g) node tests/dots.js */
const {chromium}=require('playwright'), path=require('path');
const E=require('../engine.js');
const FILE=process.env.ATUNED_FILE||path.join(__dirname,'..','source.html');
let pass=0, fail=0;
const ok=(c,m)=>{if(c){pass++;console.log('  ok   '+m);}else{fail++;console.log('  FAIL '+m);}};
(async()=>{
 console.log('\n=== one table ===');
 const five=['open','impaired','moderately impaired','heavily impaired','blocked'];
 ok([0,19,20,39,40,59,60,79,80,100].map(p=>E.nerve5Of(p/10).nm).join('|')===five.map(w=>w+'|'+w).join('|'),'a load reads the five, open to blocked');
 ok(E.nerve5Of((100-100)/10).k==='open'&&E.nerve5Of((100-81)/10).k==='open'&&E.nerve5Of((100-80)/10).k==='impaired'&&E.nerve5Of((100-0)/10).k==='blocked','a good thing full reads open and empty reads blocked');
 const mix=m=>{Object.keys(E.VERPMIX).forEach(k=>{E.VERPMIX[k]=m[k]||0;});};
 mix({intent:1,averse:3});
 ok(E.verpPair('averse').pct===75&&E.verpPair('intent').pct===25&&E.verpPair('averse').vs==='intent','an action is read against the one across from it');
 ok(E.verpPair('aware').pct===null,'a pair never seen is not read');
 mix({aware:2,detach:2,intent:1});
 ok(['aware','detach','intent'].every(k=>E.verpPair(k).pct===100),'only right actions reads all three at the top, never a third each');
 mix({});
 const b=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 for(const [W,H] of [[1440,900],[390,844]]){
  const tag=W+': ', p=await b.newPage({viewport:{width:W,height:H}}), errs=[];
  p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+FILE+'?dev=1');
  await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:12000}).catch(()=>{});
  const go=async t=>{await p.evaluate(t=>{setTab(t);render();},t);await p.waitForTimeout(900);};
  await p.evaluate(()=>{window.PERSON=n=>PEOPLE.findIndex(x=>(x.nm||x.name||x.n)===n);loadP(3);});
  if(W>900){
   console.log('\n=== Field rows '+W+' ===');
   await go(2);
   await p.evaluate(()=>{Object.assign(VERPMIX,{aware:3,ignore:2,detach:0,attach:0,intent:0,averse:4});render();});await p.waitForTimeout(700);
   const READ=()=>p.evaluate(()=>[...document.querySelectorAll('#frows .fr-r')].map(e=>{const n=e.querySelector('.nv5'),v=e.querySelector('.fr-v');return {nm:e.querySelector('.fr-n').textContent,face:e.textContent,
     w:(e.querySelector('.stw-w')||{}).textContent||'',nv:n?n.getAttribute('data-nv'):'',marks:e.querySelectorAll('.nv5').length,dots:e.querySelectorAll('.std').length,
     d:n?n.querySelector('path').getAttribute('d'):'',ink:n?getComputedStyle(n).color:'',gate:/action/.test(e.getAttribute('data-tip')||''),
     tip:e.getAttribute('data-tip')||'',aria:e.getAttribute('aria-label')||'',pct:e.getAttribute('data-pct'),cut:[...e.querySelectorAll('.fr-n,.stw-w')].some(x=>x.scrollWidth>x.clientWidth+1),
     in:(()=>{const r=e.getBoundingClientRect();return !v||v.getBoundingClientRect().right<=r.right+.5&&v.getBoundingClientRect().left>=e.querySelector('.fr-n').getBoundingClientRect().right+4;})()};}));
   const rows=await READ();
   ok(rows.length>=14&&rows.every(r=>!/\d|%/.test(r.face)&&!r.dots),tag+'no number and no dot on any row face, '+JSON.stringify(rows.filter(r=>/\d|%/.test(r.face)||r.dots).map(r=>r.face)));
   const read=rows.filter(r=>r.pct!==null&&!/^(Leaning|Even)/.test(r.nm));
   const bad=read.filter(r=>!(r.marks===1&&five.indexOf(r.w)>=0&&r.tip.indexOf('Reads ')>=0|| /None of your actions/.test(r.tip)));
   ok(read.length>=10&&!bad.length,tag+'each read row has a word, one nerve mark and its percent on hover, '+JSON.stringify(bad.map(r=>[r.nm,r.w,r.marks])));
   ok(read.every(r=>/Open means .*blocked means /.test(r.tip)&&r.aria.indexOf(r.nm+', '+r.w)===0),tag+'the hover says what open and blocked mean, and the name a reader hears carries the word');
   const glyph=await p.evaluate(()=>NERVE5GLYPH);
   ok(read.every(r=>glyph[r.nv]===r.d),tag+'every mark is the one drawing, NERVE5GLYPH');
   /* CHANGED 2 January, owner: the mark is solid and bold, and blocked is the disc broken and shut, in place of the wave */
   ok(Object.keys(glyph).every(k=>/Z$/.test(glyph[k]))&&new Set(Object.values(glyph)).size===5&&glyph.blocked.split('Z').length===3,tag+'five solid marks, and blocked is the broken disc');
   const bal=rows.filter(r=>/^(Leaning (masculine|feminine|positive|negative)|Even)$/.test(r.nm));
   ok(bal.length===2&&bal.every(r=>!r.marks&&/\d+%/.test(r.tip)&&!/impaired|blocked|open/.test(r.face)),tag+'the two pairs are words only, '+JSON.stringify(bal.map(r=>r.nm)));
   const cq=rows.find(r=>r.nm==='CQ'), sh=rows.find(r=>r.nm==='Shadow'), want=await p.evaluate(()=>nerve5Of((100-Math.round(compute().CQ))/10).nm);
   ok(cq.w===want&&sh.w===want,tag+'CQ and Shadow read the one line from its two ends, '+JSON.stringify([cq.w,sh.w,want]));
   const act=n=>rows.filter(r=>r.gate&&r.nm===n)[0];
   ok(act('Aversion').w==='blocked'&&act('Intention').w==='blocked'&&act('Intention').pct==='0',tag+'all aversion and no intention reads both blocked, '+JSON.stringify([act('Aversion').w,act('Intention').w,act('Intention').pct]));
   ok(act('Awareness').w==='moderately impaired'&&act('Ignorance').w==='moderately impaired'&&act('Detachment').w===''&&act('Attachment').w==='',tag+'3 to 2 reads moderate from both ends, and a pair never seen is not read');
   await p.evaluate(()=>{loadP(PERSON('Tomas'));render();});await p.waitForTimeout(700);
   const low=await READ(), flow=low.find(r=>r.nm==='Flow');
   ok(flow.w==='blocked'&&flow.nv==='blocked'&&flow.pct==='0',tag+'a flow of nothing reads blocked, not unread, '+JSON.stringify([flow.w,flow.pct]));
   await p.evaluate(()=>{loadP(PERSON('Wren'));render();});await p.waitForTimeout(700);
   const high=await READ(), hf=high.find(r=>r.nm==='Flow'), hc=high.find(r=>r.nm==='CQ');
   ok(hf.w==='open'&&hc.w==='open'&&hf.ink!==flow.ink,tag+'near the top reads open, in another ink than blocked, '+JSON.stringify([hf.w,hc.w,hf.ink,flow.ink]));
   await p.evaluate(()=>{loadP(PERSON('Marcus'));render();});await p.waitForTimeout(700);
  }
  console.log('\n=== Body pills '+W+' ===');
  await go(3);
  /* CHANGED 2 January: with Flow on the faces say each point's own flow (tests/bodyfix.js BF3); the load faces read here are the Flow off faces */
  await p.evaluate(()=>{if(BM.ov.on.flow)bmOvToggle('flow');});await p.waitForTimeout(500);
  const pills=await p.evaluate(()=>[...document.querySelectorAll('#bmseatp .bm-spb')].map(e=>{const vis=x=>x&&x.getClientRects().length;
    const r=e.getBoundingClientRect(),n=e.querySelector('.bm-spn'),w=e.querySelector('.stw-w'),d=e.querySelector('.bm-spd');
    const inside=x=>{const q=x.getBoundingClientRect();return q.left>=r.left-.5&&q.right<=r.right+.5&&q.top>=r.top-.5&&q.bottom<=r.bottom+.5;};
    const hit=(a,c)=>{a=a.getBoundingClientRect();c=c.getBoundingClientRect();return a.left<c.right-.5&&c.left<a.right-.5&&a.top<c.bottom-.5&&c.top<a.bottom-.5;};
    return {face:[...e.children].filter(vis).map(x=>x.textContent).join(' '),word:w?w.textContent:'',nv:d?d.querySelector('.nv5').getAttribute('data-nv'):'',
     tip:e.getAttribute('data-tip'),head:e.getAttribute('data-tip-t'),aria:e.getAttribute('aria-label'),
     fit:!vis(w)||(inside(w)&&inside(d)&&inside(n)&&!hit(w,d)&&!hit(n,d)&&!hit(n,w))};}));
  ok(pills.length===7&&pills.every(x=>!/\d|%/.test(x.face)),tag+'seven pills and no number on a face, '+JSON.stringify(pills.map(x=>x.face)));
  ok(pills.every(x=>/(open|impaired|blocked)$/.test(x.head||'')&&/\d+% full/.test(x.tip)&&/\d+ percent full/.test(x.aria)),tag+'the word heads the tip and the percent is in it, '+JSON.stringify([pills[0]&&pills[0].head,pills[0]&&pills[0].tip]));
  if(W>900){
   const wantP=await p.evaluate(()=>PMBANDS.slice().reverse().map(b=>nerve5Of(bmSeatLoad(b.b)/10)).map(x=>[x.nm,x.k]));
   ok(JSON.stringify(pills.map(x=>[x.word,x.nv]))===JSON.stringify(wantP),tag+'each pill says its load off the table, word and mark, '+JSON.stringify(pills.map(x=>[x.word,x.nv])));
   const drawn=await p.evaluate(()=>{const got=[],was=bmStateMark;bmStateMark=function(g,x,y,k){got.push(k);return was.apply(this,arguments);};BM.dirty=true;bmDraw(.016);bmStateMark=was;return got;});
   ok(!drawn.length,tag+'the disc draws no second mark beside the pill\'s own, '+drawn.join(','));
   ok(pills.every(x=>x.fit),tag+'name, word and mark inside each pill and clear of each other');
   const long=await p.evaluate(()=>{BM.r.seats.forEach(s=>{s.weight=.55;});BM.seatHtml=null;bmSeatPills(BM.r);bmSeatPos();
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
   const hit=await p.evaluate(()=>[...document.querySelectorAll('#rpanel .ich-pc')].filter(e=>e.querySelector('.nv5')).map(e=>{e.scrollIntoView({block:'center'});const q=e.getBoundingClientRect(),t=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return !!t&&e.contains(t);}));
   ok(hit.length&&hit.every(Boolean),tag+'a pointer on a chain mark lands on the mark, '+hit.join(','));
   const ch=await p.evaluate(()=>[...document.querySelectorAll('#inspath .ich-r, .ich-w .ich-r')].filter(e=>e.querySelector('.ich-pc')).map(e=>({face:[...e.querySelectorAll('.ich-pc,.ich-nv')].map(x=>x.textContent).join(''),
     d:e.querySelectorAll('.nv5').length,w:(e.querySelector('.stw-w')||{}).textContent||'',tip:(e.querySelector('.ich-pc')||e).getAttribute('data-tip')||''})));
   ok(ch.length&&ch.every(x=>!/\d|%/.test(x.face)&&x.d===1&&x.w&&/\d+%|Nothing held/.test(x.tip)),tag+'the chain says a word and the nerve mark, percent on hover, '+JSON.stringify(ch));
  }
  if(W>900){
   const g=await p.evaluate(()=>{const rd=m=>{Object.keys(VERPMIX).forEach(k=>{VERPMIX[k]=m[k]||0;});render();
      const e=[...document.querySelectorAll('#frows .fr-r')].filter(x=>/^Aversion/.test(x.getAttribute('aria-label')))[0],i=[...document.querySelectorAll('#frows .fr-r')].filter(x=>/^Intention/.test(x.getAttribute('aria-label')))[0];
      const f=x=>({w:(x.querySelector('.stw-w')||{}).textContent||'',a:(x.querySelector('.stw-a')||{}).textContent||'',t:x.getAttribute('data-tip')});return {av:f(e),it:f(i)};};
     setTab(TAB.FIELD);return {one:rd({averse:1}),two:rd({averse:2}),a:rd({averse:2,intent:2}),b:rd({averse:2,intent:6}),zero:rd({})};});
   ok(!g.one.av.w&&!g.one.it.w&&/Read once/.test(g.one.av.t)&&!g.two.av.w&&/Read twice/.test(g.two.av.t),tag+'one or two sightings are not a reading, '+JSON.stringify(g.one.av));
   ok(g.a.av.w==='moderately impaired'&&g.a.it.w==='moderately impaired',tag+'and enough of them are, '+g.a.av.w);
   ok(g.b.it.w==='impaired'&&g.b.av.w==='impaired'&&g.b.it.a==='\u2193'&&g.b.av.a==='\u2193'&&/More open than before/.test(g.b.it.t),tag+'a change toward open points down on both rows of a pair, '+JSON.stringify([g.b.it,g.b.av]));
  }
  if(W<=900){
   await p.evaluate(()=>{if(!BM.ov.on.flow)bmOvToggle('flow');});await p.waitForTimeout(500);
   const q=await p.evaluate(()=>{const got=[],was=bmStateMark;bmStateMark=function(g,x,y,k){got.push(k);return was.apply(this,arguments);};BM.dirty=true;bmDraw(.016);bmStateMark=was;
     return {got:got.sort(),want:PMBANDS.map(b=>nerve5Of(bmSeatLoad(b.b)/10).k).sort()};});
   ok(q.got.length===7&&JSON.stringify(q.got)===JSON.stringify(q.want),tag+'on a phone the disc\'s mark says the same state as the seat\'s word, '+JSON.stringify(q));
  }
  ok(!errs.length,tag+'no page errors '+errs.join(' | '));
  await p.close();
 }
 await b.close();
 console.log('\n'+pass+' passed, '+fail+' failed');
 process.exit(fail?1:0);
})();
