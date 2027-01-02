const {chromium}=require('playwright');const path=require('path'),fs=require('fs'),http=require('http');
/* ============================================================
   THE AVATAR PAGE KEEPS WHAT IT IS GIVEN, 24 December, off the team's review
   of the Insight panel. Every one of these was red on 68831bf4e.

     refine   (26 December: the talk, one question) was: the two situations are as
              tall as what they hold, and end above the CQ ring
     today    the one thing to do is whole inside its plate at every desk
              height, and answers a press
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
 /* CHANGED 1 January 2027: the day reading is one line and one press (ui/avinsight.js), so there is no cue and no scroll to ask about.
    What is asked is the same: the one thing to do is whole, in its plate and pressable at every desk height, under the longest line */
 await p.evaluate(()=>{loadP(PEOPLE.findIndex(x=>x.nm==='Marcus'));setTab(TAB.INTAKE);render();});
 for(const [w,h] of [[1600,1000],[1440,900],[1280,800],[1920,1080]]){
  await p.setViewportSize({width:w,height:h});await wait(500);
  const T=await p.evaluate(()=>{const b=x=>x.getBoundingClientRect(),out=[];document.querySelector('[data-ava=whole]').click();for(const s of ['be','rel'])for(const k of [null].concat(BANDS)){document.querySelector('[data-avway='+s+']').click();document.querySelector(k?'[data-avrow="'+k+'"]':'[data-ava=whole]').click();
   const P=b(document.getElementById('rpanel')),e=document.querySelector('.avi-bt');if(!e){out.push([s,k,'no press']);continue;}const A=b(e),t=document.elementFromPoint(A.left+A.width/2,A.top+A.height/2);
   const H=document.querySelector('.avi-hero');if([...H.querySelectorAll('.avi-ns>div')].some(x=>b(x).right>b(H).right-4))out.push([s,k,'its numbers are cut']);
   if(!(A.top>=P.top&&A.bottom<=P.bottom+.5&&t&&e.contains(t)))out.push([s,k,Math.round(A.top),Math.round(A.bottom),Math.round(P.bottom)]);if(k)document.querySelector('[data-avrow="'+k+'"]').click();}return out;});
  ok(!T.length,w+' by '+h+': what to do is whole inside the plate and answers a press, for Whole and every point on both sides, '+JSON.stringify(T));}

 console.log('\n=== Refine CQ, in order ===');
 await p.setViewportSize({width:1600,height:1000});
 /* an example is never asked, so the questions are their own record's */
 await p.evaluate(()=>{loadP(PEOPLE.findIndex(x=>x.nm==='You'));setTab(TAB.INTAKE);render();document.querySelector('[data-avtile="questions"]').click();document.querySelector('#avrail [data-avtalk]').click();});await wait(900);
 /* CHANGED 26 December, owner: Refine CQ is a talk. The two situations and the rows are gone, so what is held in order
    is the one question: whole, above its answer, the face clear, nothing lit drawn over it */
 const Q=await p.evaluate(()=>{const b=x=>x.getBoundingClientRect(),h=document.getElementById('avcq'),line=h.querySelector('.rq-line'),face=h.querySelector('.rq-face'),r=b(face);
  const at=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
  /* which of two elements paints over the other: the nearest shared parent, then z-index */
  const up=e=>{const o=[];for(;e;e=e.parentElement)o.push(e);return o;},H=up(h);
  const over=[...document.querySelectorAll('#stage canvas')].filter(c=>!h.contains(c)&&c.getClientRects().length&&getComputedStyle(c).mixBlendMode!=='normal').filter(c=>{const C=up(c),m=C.find(x=>H.includes(x)),z=l=>{for(let i=l.indexOf(m)-1;i>=0;i--){const v=getComputedStyle(l[i]).zIndex;if(v!=='auto')return +v;}return 0;};return z(C)>=z(H);}).map(c=>c.className||c.id||'canvas');
  return {over,n:h.querySelectorAll('.rq-line').length,q:line.textContent,box:[h.clientHeight,h.scrollHeight],end:Math.round(b(line).bottom),next:Math.round(b(h.querySelector('.rq-tools')).top),
   rows:[...document.querySelectorAll('.avd-one,.iq-n,#avqslot')].filter(e=>e.getClientRects().length).length,face:!!at&&face.contains(at)};});
 ok(Q.n===1&&Q.q.length>10&&Q.box[1]<=Q.box[0]+1&&Q.rows===0,'one question, whole, and no situations or rows, '+JSON.stringify([Q.n,Q.box,Q.rows]));
 ok(Q.end<Q.next,'it stands above what is pressed, '+JSON.stringify([Q.end,Q.next]));
 ok(Q.face,'SeaQ\u2019s face is not covered');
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
  rqAnswer(10,SI.findIndex(x=>x.nm==='Generosity')*3);});
 const B=await at(),saved=await q.evaluate(()=>statusSaved());
 ok(saved&&B.Truth[0]===9&&B.Humility[0]===3&&B.Patience[0]===7,'the answers land and save, '+JSON.stringify(B));
 await q.reload({waitUntil:'load',timeout:180000});await booted(q);
 const C=await at();
 ok(C.Truth.join()===B.Truth.join(),'KEEP: Truth answered again reads the same after a reload, '+C.Truth);
 ok(C.Humility.join()===B.Humility.join(),'KEEP: so does a reversed law, '+C.Humility);
 ok(C.Patience.join()===B.Patience.join(),'KEEP: so does a law with one answer, '+C.Patience);
 ok(C.Generosity.join()===B.Generosity.join()&&/10/.test(C.Generosity[2]),'KEEP: so does an answer given in the talk, '+C.Generosity);
 const V=await q.evaluate(()=>{const n=CURP.intake.reads.length;[0,1,2,3].forEach(()=>iqPress(0,5));const live=CURP.intake.reads.filter(r=>r.item==='L01'&&r.lens==='left'&&r.round===null&&!r.sup).length;return {live,quiz:CURP.intake.reads.filter(r=>r.round===1&&!r.sup).length,ok:validateProfile(JSON.parse(JSON.stringify(CURP))).ok};});
 ok(V.live===1&&V.quiz===42&&V.ok,'one live answer a question however often it is pressed, the quiz\'s own 42 stand, and the record still loads, '+JSON.stringify(V));

 console.log('\n=== refused, and said ===');
 const N=await q.evaluate(()=>{const was=JSON.stringify(CURP.intake);const r=[9999,-1,6.5,null,'','x',NaN,true].map(v=>iqAnswer(CURP,0,v));return {r,same:JSON.stringify(CURP.intake)===was};});
 ok(N.r.every(x=>x===false)&&N.same,'9999, -1, 6.5, nothing and a word are refused and nothing moves, '+JSON.stringify(N));
 const R=await q.evaluate(()=>{const real=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw new Error('QuotaExceededError');};
  let a,b,was=JSON.stringify(CURP.intake);const t=()=>((document.getElementById('status')||{}).textContent||'').trim();
  try{rqAnswer(3,SI.findIndex(x=>x.nm==='Non-Harm')*3);a={saved:statusSaved(),back:JSON.stringify(CURP.intake)===was,say:t()};iqPress(1,4);b={saved:statusSaved(),say:t()};}finally{Storage.prototype.setItem=real;}return {a,b};});
 ok(R.a.saved===false&&R.a.back&&/not saved|storage/i.test(R.a.say),'an answer in the talk the browser will not save is put back and said, '+JSON.stringify(R.a));
 ok(R.b.saved===false&&/not saved|storage/i.test(R.b.say),'an Intake answer the browser will not save is said, '+JSON.stringify(R.b));
 ok(errs.length===0,'no page error, '+errs.slice(0,3).join(' | '));
 await b.close();srv.close();
 console.log('\n===== '+P+' passed, '+F+' failed =====');process.exit(F?1:0);
})().catch(e=>{console.log('FAIL  the run threw, '+e.stack);process.exit(1);});
