/* THE BODY'S OVERLAYS, 2 January 2027, owner: "what do you see there when you turn off all the overlays" and
   "hypercomplexes turns off channels and it turns off the glow of nodes. But the nodes are still there".
     BO1  every switch off is a clean body: two outlines on the dark ground, no cards, and the panel still says something
     BO2  each switch alone adds its own thing, and off again returns the clean body
     BO3  pattern switches are one at a time
     BO4  under each pattern, with the five body layers on, every body layer is still drawn
     BO5  Nerves is the one switch for nerves
   Run: node tests/bodyoverlays.js */
const path=require('path');
const {chromium}=require('playwright');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
const SEED=require('./seed.js').FULL_SIGHT;
let P=0,F=0;
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL '+m);}};
const BODY=['addr','npath','flow','nadi','mer'], PAT=['sab','cx','hy','sup','masks'];
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 const errs=[];
 const p=await b.newPage({viewport:{width:1440,height:900}}); p.on('pageerror',e=>errs.push(String(e.message).slice(0,200)));
 /* a still body, so two paints of one state are the same pixels */
 await p.emulateMedia({reducedMotion:'reduce'});
 await p.addInitScript(SEED);
 await p.goto(FILE,{timeout:90000});
 await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:40000}).catch(()=>{});
 await p.evaluate(()=>{try{obClose();}catch(e){} loadP(PEOPLE.findIndex(x=>x.nm==='Derek')); setTab(TAB.ENERGY); render();});
 await p.waitForTimeout(2200);
 const set=async on=>{await p.evaluate(on=>{ rdClose(); BM.ov.on.addr=BM.ov.on.addr?1:0;
   ['sab','cx','hy','sup','masks','addr','npath','flow','nadi','mer'].forEach(k=>{if(!!BM.ov.on[k]&&!on.includes(k))bmOvToggle(k);});
   on.forEach(k=>{if(!BM.ov.on[k])bmOvToggle(k);});},on); await p.waitForTimeout(450);};
 /* the canvas as it stands, and how many of its pixels differ from another picture of it */
 const grab=k=>p.evaluate(k=>{BM.dirty=true; bmDraw(0); window['__'+k]=BM.ctx.getImageData(0,0,BM.cv.width,BM.cv.height).data;},k);
 const diff=(x,y)=>p.evaluate(([x,y])=>{const a=window['__'+x],c=window['__'+y];let n=0;for(let i=0;i<a.length;i+=4)
   if(Math.abs(a[i]-c[i])+Math.abs(a[i+1]-c[i+1])+Math.abs(a[i+2]-c[i+2])>24)n++;return n;},[x,y]);
 const vivid=k=>p.evaluate(k=>{const a=window['__'+k];let n=0;for(let i=0;i<a.length;i+=4){if(a[i+3]<200)continue;
   if(Math.max(a[i],a[i+1],a[i+2])-Math.min(a[i],a[i+1],a[i+2])>45)n++;}return n;},k);
 await set([]); await grab('clean');
 const c=await p.evaluate(()=>({cards:document.querySelectorAll('#bmseatp .bm-sp').length,say:document.getElementById('insight').innerText.trim().length,
   doors:document.querySelectorAll('#insight [data-start]').length,next:document.querySelectorAll('#insight [data-restpart]').length}));
 const v=await vivid('clean');
 /* the Front title underline is the one coloured thing on a clean canvas, about 120 pixels */
 ok(v<200&&c.cards===0&&c.say>40&&c.doors===0&&c.next>=1,'BO1 every switch off: '+v+' coloured pixels, '+JSON.stringify(c));
 for(const k of BODY.concat(PAT)){
  await set([k]); await grab('one'); const d=await diff('one','clean');
  await set([]); await grab('back'); const r=await diff('back','clean');
  const none=await p.evaluate(k=>{const m={cx:'cxs',hy:'hys',sup:'sups'}[k];return !!m&&!(BM.r[m]||[]).length;},k);
  /* CHANGED 2 January, owner: the seven stand under a level even for a person with none, so the divider stops short
     of their names: a few hundred pixels */
  ok((none?d<600:d>150)&&r<40,'BO2 '+k+' alone adds '+d+' pixels and leaves '+r+' behind'+(none?' (this person has none)':''));}
 for(const k of PAT){
  await set(PAT.slice(0,0)); await p.evaluate(ks=>{ks.forEach(x=>{if(!BM.ov.on[x])bmOvToggle(x);});},[k==='sab'?'cx':'sab',k]);
  const on=await p.evaluate(()=>['sab','cx','hy','sup','masks'].filter(x=>BM.ov.on[x]));
  const sw=await p.evaluate(()=>[...document.querySelectorAll('#bmov [data-bmov][aria-pressed="true"]')].map(e=>e.getAttribute('data-bmov')));
  ok(on.join()===k&&sw.filter(x=>['sab','cx','hy','sup','masks'].includes(x)).join()===k,'BO3 one pattern at a time, '+k+' '+on+' switches '+sw);}
 for(const k of [null].concat(PAT)){
  const all=BODY.concat(k?[k]:[]);
  await set(all); await grab('all');
  const lost=[];
  for(const x of BODY){await set(all.filter(y=>y!==x)); await grab('less'); const d=await diff('all','less'); if(d<150)lost.push(x+':'+d);}
  ok(!lost.length,'BO4 under '+(k||'no pattern')+' every body layer is drawn, missing '+lost.join(' '));}
 await set([]); await grab('a'); await set(['npath']); await grab('n'); const n=await diff('a','n');
 ok(n>1500,'BO5 Nerves on draws the nerves, '+n+' pixels');
 await set(['flow']); await grab('f'); await set(['flow','npath']); await grab('fn'); const fn=await diff('f','fn');
 ok(fn>1500,'BO5 and with Flow on it still does, '+fn+' pixels');
 /* CHANNELS SAY SOMETHING, 2 January: "Channels are showing me that they're impaired, but it doesn't tell me anything" */
 await set(['nadi']); await p.evaluate(()=>{PMPICK=null;INS_SEL=null;BM.chanSel=null;insRefresh();}); await p.waitForTimeout(300);
 const said=await p.evaluate(()=>document.getElementById('insight').innerText.replace(/\s+/g,' '));
 ok(/Left cord \(Ida\)/.test(said)&&/Right cord \(Pingala\)/.test(said)&&/Middle cord \(Sushumna\)/.test(said)&&/percent open|run open/.test(said),'BO6 Insight names the three cords: '+said.slice(0,120));
 const at=await p.evaluate(()=>{const P=BM.chanHit[0].cords[0].P,q=P[Math.floor(P.length*.42)],s=bmW2S(q[0],q[1],0),r=BM.cv.getBoundingClientRect();return {x:r.left+s[0],y:r.top+s[1]};});
 await p.mouse.move(at.x,at.y); await p.waitForTimeout(300); await p.mouse.click(at.x,at.y); await p.waitForTimeout(500);
 const hit=await p.evaluate(()=>({k:BM.chanSel&&BM.chanSel.k,t:document.getElementById('insight').innerText.replace(/\s+/g,' ')}));
 ok(hit.k==='ida'&&/The left cord (is squeezed|runs open) at the /.test(hit.t),'BO6 a press on the left cord answers for that stretch: '+hit.k+' '+hit.t.slice(0,120));
 await p.evaluate(()=>bmOvToggle('nadi'));
 ok(await p.evaluate(()=>!BM.chanSel),'BO6 switching Channels off puts the stretch down');
 /* A PATTERN LAYER ANSWERS, 2 January: what it is and what feeds it, and plainly when there is none */
 for(const [k,word] of [['cx','complex'],['hy','hyper complex'],['sup','super complex'],['masks','mask']]){
  await set([k]); await p.evaluate(()=>{PMPICK=null;INS_SEL=null;BM.chanSel=null;insRefresh();}); await p.waitForTimeout(250);
  const q=await p.evaluate(k=>({t:document.getElementById('insight').innerText.replace(/\s+/g,' '),n:k==='masks'?(BM.r.maskRing||[]).filter(m=>m.w>0).length:(BM.r[k+'s']||[]).length}),k);
  ok(q.n?new RegExp('heaviest '+word,'i').test(q.t)&&(k==='masks'?/It covers your /.test(q.t):(k==='sup'?/You /.test(q.t):k==='hy'?/It is fed by /.test(q.t):/\u201c/.test(q.t))):new RegExp("You don't have a "+word+" running|No mask is carrying").test(q.t),
   'BO7 '+k+' on, '+q.n+' held, Insight says: '+q.t.slice(0,110));}
 await set([]);
 /* THE MERIDIANS SAY WHERE, 2 January */
 await set(['mer']); await p.evaluate(()=>{PMPICK=null;INS_SEL=null;BM.merSel=null;insRefresh();}); await p.waitForTimeout(250);
 const mer=await p.evaluate(()=>{const L=bmMerLoad(),w=L.worst;const t=document.getElementById('insight').innerText.replace(/\s+/g,' ');
  const h=w&&bmW2S(w.q[0],w.q[1],w.v),pick=w&&bmMerPick(h[0],h[1]);
  return {t,lines:Object.keys(L.code).length,name:w&&bmMerName(w.code),pick:!!pick,made:L.by[0].length+L.by[1].length,
   bare:L.by[0].concat(L.by[1]).reduce((n,l)=>n+l.pts.filter(q=>q[2]>=2&&!q[3]).length,0)};});
 ok(mer.made>0&&(mer.lines?mer.t.toLowerCase().includes(mer.name.toLowerCase())&&/What sits there /.test(mer.t):/Nothing is held on these lines/.test(mer.t)),
  'BO8 meridians on, Insight names the line and where: '+mer.t.slice(0,120));
 ok(mer.pick===!!mer.lines&&mer.bare===0,'BO8 the worst place presses, and no load is drawn without a place: '+JSON.stringify([mer.pick,mer.bare]));
 await set([]);
 /* THE SEVEN NEVER LEAVE AND NEVER MOVE, 2 January, owner: "We have to have another way to show the super complexes
    and hyper complexes. Other than to make the center column disappear." */
 const cards=()=>p.evaluate(()=>[...document.querySelectorAll('#bmseatp [data-bmseatp]')].map(e=>{const r=e.getBoundingClientRect(),n=e.querySelector('.bm-spn');
   return [e.getAttribute('data-bmseatp'),Math.round(r.left),Math.round(r.top),!!n&&n.getBoundingClientRect().width>0&&getComputedStyle(e).visibility!=='hidden'].join();}).join(';'));
 await set(['flow']);await p.waitForTimeout(400);const home=await cards();
 ok(home.split(';').length===7&&home.split(';').every(c=>c.endsWith('true')),'BO9 the seven stand with Flow on: '+home.slice(0,60));
 for(const flow of [['flow'],[]]) for(const k of ['cx','hy','sup']){
  await set(flow.concat(k));await p.waitForTimeout(400);const now=await cards();
  ok(now===home,'BO9 '+k+' on, Flow '+(flow.length?'on':'off')+': all seven, none moved'+(now===home?'':' '+now));}
 await set([]);
 /* INSIGHT FOLLOWS THE LAST SWITCH TURNED ON, and goes back, 2 January: with Flow on, Meridians or Saboteurs left it
    on Flow */
 const panel=()=>p.evaluate(()=>{const e=document.querySelector('#insight .bm-rest');return e?e.getAttribute('data-rest'):'';});
 const press=async k=>{await p.evaluate(k=>bmOvToggle(k),k);await p.waitForTimeout(150);return panel();};
 await set(['flow']);const seq=[];
 for(const k of ['mer','sab','nadi','cx'])seq.push(await press(k));
 /* Complexes put Saboteurs down (one pattern at a time), so there are three to turn off */
 for(const k of ['cx','nadi','mer'])seq.push(await press(k));
 ok(seq.join()==='mer,sab,cord,cx,cord,mer,flow','BO10 Insight follows the switches: '+seq.join());
 await set(['flow','mer']);await p.waitForTimeout(400);
 const mk=await p.evaluate(()=>{const w=BM.merLoad&&BM.merLoad.worst;if(!w)return null;const s=bmW2S(w.q[0],w.q[1]),m=bmMerMark(s[0]+12,s[1]+12);
   return {want:w.code,got:m&&m.code,say:document.getElementById('insight').innerText.indexOf(bmMerName(w.code))>=0};});
 ok(!mk||(mk.got===mk.want&&mk.say),'BO11 the stop mark answers a press and Insight names its line: '+JSON.stringify(mk));
 await set([]);
 /* THE HEAT UNDER THE LINES, 2 January: with Flow on the body's heat is off, and Meridians brings it up along the lines */
 await set(['flow','mer']);await p.waitForTimeout(500);
 const heat=await p.evaluate(()=>[0,1].map(v=>{const c=BM.merLoad&&BM.merLoad.heat&&BM.merLoad.heat[v];if(!c)return 0;
   const count=(k,w,h)=>{const d=k.getImageData(0,0,w,h).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>20)n++;return n/(w*h);};
   const a=BMG.cheat[v];return [count(c.getContext('2d'),c.width,c.height),count(a.getContext('2d'),a.width,a.height)];}));
 ok(heat[0][0]>0&&heat[0][0]<heat[0][1]*.75,'BO12 meridians bring the heat up, and only along the lines: '+heat.join(' | '));
 await set([]);
 ok(errs.length===0,'no page errors: '+errs.join(' | '));
 await b.close();
 console.log('===== bodyoverlays: '+P+' passed, '+F+' failed =====');
 process.exit(F?1:0);
})();
