const {chromium}=require('playwright');const path=require('path'),fs=require('fs'),http=require('http');
/* ============================================================
   THE AVATAR PAGE KEEPS WHAT IT IS GIVEN, 24 December, off the team's review
   of the Insight panel. Every one of these was red on 68831bf4e.

     refine   the Refine CQ screen draws in order: the two situations are as
              tall as what they hold, and end above the CQ ring
     today    the day reading's last paragraph, the one thing to do, is inside
              its plate at every desk height, with a cue while there is more,
              and the reading still scrolls to its own end
     keep     an answer changed after the quiz is the answer after a reload:
              from the Intake page, on a reversed law, from a situation, and
              with only one of a law's three questions answered
     refuse   an answer that is not a whole number from 0 to 10 is not written,
              and a save the browser refuses is said out loud

   Served over localhost, because a page opened off disk can crash this
   Chromium on a sound. Run from the repo root:
     NODE_PATH=/opt/node22/lib/node_modules node tests/avkeep.js
   ============================================================ */
let P=0,F=0;const ok=(c,m)=>{if(c)P++;else F++;console.log((c?'  ok    ':'  FAIL  ')+m);};
const wait=t=>new Promise(r=>setTimeout(r,t));
const html=fs.readFileSync(path.resolve(process.env.ATUNED_FILE||'source.html'));
const srv=http.createServer((q,s)=>{const y=q.url.split('?')[0]==='/source.html';s.writeHead(y?200:404,{'content-type':'text/html; charset=utf-8'});s.end(y?html:'');});
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 const URL='http://localhost:'+srv.address().port+'/source.html?dev=1';
 const b=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 const errs=[];
 const booted=p=>p.waitForFunction(()=>typeof isBooted==='function'&&isBooted(),null,{timeout:180000});
 const open=async(w,h)=>{const c=await b.newContext({viewport:{width:w,height:h}});await c.addInitScript(require('./seed.js').FULL_SIGHT);
  const p=await c.newPage();p.setDefaultTimeout(180000);p.on('pageerror',e=>errs.push(String(e.message)));
  await p.goto(URL,{waitUntil:'load',timeout:180000});await booted(p);return p;};

 const p=await open(1600,1000);
 console.log('\n=== today, in sight ===');
 await p.evaluate(()=>{const i=PEOPLE.findIndex(x=>x.nm==='Lance 15');loadP(i);setTab(TAB.INTAKE);S.pin=null;rdClose();render();});await wait(1200);
 for(const [w,h] of [[1600,1000],[1440,900],[1920,1080]]){
  await p.setViewportSize({width:w,height:h});await wait(500);
  const T=await p.evaluate(async()=>{avsMore();const e=document.getElementById('insrd'),a=e.querySelector('[data-day="action"]'),b=x=>x.getBoundingClientRect();e.scrollTop=0;avsMore();
   const R=b(e),A=b(a),more=e.scrollHeight>e.clientHeight+1,cue=getComputedStyle(a,'::after').content!=='none',mask=getComputedStyle(e).maskImage;
   const top=document.elementFromPoint(A.left+20,A.bottom-14);
   e.scrollTop=1e5;await new Promise(r=>setTimeout(r,120));const prev=a.previousElementSibling?b(a.previousElementSibling):null;
   return {rd:[R.top,R.bottom].map(Math.round),act:[A.top,A.bottom].map(Math.round),more,cue,mask,seen:!!top&&a.contains(top),end:prev?prev.bottom<=b(a).top+1:true,cueEnd:getComputedStyle(a,'::after').content!=='none'};});
  ok(T.act[1]<=T.rd[1]+1&&T.act[0]>=T.rd[0]&&T.seen,w+' by '+h+': what to do today is whole inside the plate, '+JSON.stringify([T.act,T.rd]));
  ok(T.cue===T.more&&T.mask==='none','  a cue stands over it exactly while there is more to read, '+JSON.stringify([T.more,T.cue,T.mask.slice(0,20)]));
  ok(T.end&&!T.cueEnd,'  the reading scrolls to its own end, clear of it, and the cue goes');}

 console.log('\n=== Refine CQ, in order ===');
 await p.setViewportSize({width:1600,height:1000});
 await p.evaluate(()=>document.querySelector('[data-avtile="questions"]').click());await wait(900);
 const Q=await p.evaluate(()=>{const b=x=>x.getBoundingClientRect(),h=document.getElementById('avcq'),s=h.firstElementChild,ones=[...h.querySelectorAll('.avd-one')].map(b),slot=b(document.getElementById('avqslot')),ring=h.querySelector('.iqa-hr'),r=b(ring);
  const at=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
  /* which of two elements paints over the other: the nearest shared parent, then z-index */
  const up=e=>{const o=[];for(;e;e=e.parentElement)o.push(e);return o;},H=up(h);
  const over=[...document.querySelectorAll('#stage canvas')].filter(c=>c.getClientRects().length&&getComputedStyle(c).mixBlendMode!=='normal').filter(c=>{const C=up(c),m=C.find(x=>H.includes(x)),z=l=>{for(let i=l.indexOf(m)-1;i>=0;i--){const v=getComputedStyle(l[i]).zIndex;if(v!=='auto')return +v;}return 0;};return z(C)>=z(H);}).map(c=>c.className||c.id||'canvas');
  return {over,n:ones.length,box:[s.clientHeight,s.scrollHeight],end:Math.round(Math.max(...ones.map(x=>x.bottom))),slot:Math.round(slot.top),gap:ones.length>1?Math.round(ones[1].top-ones[0].bottom):0,ring:!!at&&(ring.contains(at)||at.contains(ring)&&!at.classList.contains('avd-one'))};});
 ok(Q.n===2&&Q.box[1]<=Q.box[0]+1,'the situations are as tall as what they hold, '+JSON.stringify(Q.box));
 ok(Q.end<=Q.slot&&Q.gap>=8,'they end above the questions, one under the other, '+JSON.stringify([Q.end,Q.slot,Q.gap]));
 ok(Q.ring,'the CQ ring is not covered');
 ok(Q.over.length===0,'no light canvas of the figure is drawn over the panel, '+JSON.stringify(Q.over));
 await p.context().close();

 console.log('\n=== a changed answer stays changed ===');
 const q=await open(1440,900);
 /* a person whose quiz read every law once, at 2 */
 const own=await q.evaluate(()=>{const pr=blankProfile('Quiz person'),at=new Date().toISOString(),k={L:0,A:0,E:0};
  pr.intake.reads=QZ_ITEMS.map(it=>({item:it.id,ver:qzVer(it),lens:qzLens(it.kind,k[it.kind]++,1),round:1,v:2,at,via:'tap',sup:false}));pr.intake.rounds=[at,null,null];
  pImport(JSON.stringify(saveProfile(pr)));return {nm:CURP.name,show:showOnly(),n:CURP.intake.reads.length};});
 ok(own.nm==='Quiz person'&&!own.show&&own.n===42,'a person with 42 quiz readings is loaded, '+JSON.stringify(own));
 const at=()=>q.evaluate(()=>{const o={};['Truth','Humility','Generosity','Patience'].forEach(n=>{const i=SI.findIndex(x=>x.nm===n);o[n]=[Math.round(CURP.laws[n]*10)/10,Math.round(S.law[n]*10)/10,[0,1,2].map(t=>CURP.intake.answers[i*3+t]).map(v=>v==null?'-':v).join('')];});return o;});
 const A=await at();
 ok(A.Truth[0]===2&&A.Humility[0]===8&&/8/.test(A.Humility[2]),'a reversed scene reads the same on the law and on the page\'s own answer, '+JSON.stringify(A));
 await q.evaluate(()=>{const L=n=>SI.findIndex(x=>x.nm===n)*3;[0,1,2].forEach(t=>{iqPress(L('Truth')+t,9);iqPress(L('Humility')+t,3);});
  /* one question of the law, the one the quiz asked */
  const i=SI.findIndex(x=>x.nm==='Patience'),t=[0,1,2].find(t=>CURP.intake.answers[i*3+t]!=null);iqPress(i*3+t,7);
  avDilemma(0,10);});
 const B=await at(),saved=await q.evaluate(()=>statusSaved());
 ok(saved&&B.Truth[0]===9&&B.Humility[0]===3&&B.Patience[0]===7,'the answers land and save, '+JSON.stringify(B));
 await q.reload({waitUntil:'load',timeout:180000});await booted(q);
 const C=await at();
 ok(C.Truth.join()===B.Truth.join(),'KEEP: Truth answered again reads the same after a reload, '+C.Truth);
 ok(C.Humility.join()===B.Humility.join(),'KEEP: so does a reversed law, '+C.Humility);
 ok(C.Patience.join()===B.Patience.join(),'KEEP: so does a law with one answer, '+C.Patience);
 ok(C.Generosity.join()===B.Generosity.join()&&/10/.test(C.Generosity[2]),'KEEP: so does a situation on the Avatar page, '+C.Generosity);
 const V=await q.evaluate(()=>{const n=CURP.intake.reads.length;[0,1,2,3].forEach(()=>iqPress(0,5));const live=CURP.intake.reads.filter(r=>r.item==='L01'&&r.lens==='left'&&r.round===null&&!r.sup).length;return {live,quiz:CURP.intake.reads.filter(r=>r.round===1&&!r.sup).length,ok:validateProfile(JSON.parse(JSON.stringify(CURP))).ok};});
 ok(V.live===1&&V.quiz===42&&V.ok,'one live answer a question however often it is pressed, the quiz\'s own 42 stand, and the record still loads, '+JSON.stringify(V));

 console.log('\n=== refused, and said ===');
 const N=await q.evaluate(()=>{const was=JSON.stringify(CURP.intake);const r=[9999,-1,6.5,null,'','x',NaN,true].map(v=>iqAnswer(CURP,0,v));return {r,same:JSON.stringify(CURP.intake)===was};});
 ok(N.r.every(x=>x===false)&&N.same,'9999, -1, 6.5, nothing and a word are refused and nothing moves, '+JSON.stringify(N));
 const R=await q.evaluate(()=>{const real=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw new Error('QuotaExceededError');};
  let a,b,was=JSON.stringify(CURP.intake);const t=()=>((document.getElementById('status')||{}).textContent||'').trim();
  try{avDilemma(1,3);a={saved:statusSaved(),back:JSON.stringify(CURP.intake)===was,say:t()};iqPress(1,4);b={saved:statusSaved(),say:t()};}finally{Storage.prototype.setItem=real;}return {a,b};});
 ok(R.a.saved===false&&R.a.back&&/not saved|storage/i.test(R.a.say),'a situation the browser will not save is put back and said, '+JSON.stringify(R.a));
 ok(R.b.saved===false&&/not saved|storage/i.test(R.b.say),'an Intake answer the browser will not save is said, '+JSON.stringify(R.b));
 ok(errs.length===0,'no page error, '+errs.slice(0,3).join(' | '));
 await b.close();srv.close();
 console.log('\n===== '+P+' passed, '+F+' failed =====');process.exit(F?1:0);
})().catch(e=>{console.log('FAIL  the run threw, '+e.stack);process.exit(1);});
