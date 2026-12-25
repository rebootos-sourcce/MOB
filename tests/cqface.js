/* CQ'S STATES TOLD APART BY DIRECTION, 25 December (VX and voxStep in ui/srcface.js, voicePaint in ui/component.js).
   node tests/cqface.js    Real Chromium. ATUNED_FILE overrides source.html. SHOTS=dir keeps a picture of each state.
     HEAR    a new word lights the outside ring first and the light travels in
     HOLD    he stops: every ring fills and stays, the rim lights, nothing counts down; a new word goes straight back to hear
     TAKEN   the light runs in and goes down
     THINK   the rings are low and the flower at the centre turns, about 12 s a turn
     SPEAK   a word lights the centre first and the light travels out
     NO EGG  the circle wears no outline in any state; the Talk button keeps its own
     QUIET   reduced motion and Quiet: one still each, no two alike, nothing moving inside one */
const {chromium}=require('playwright');const path=require('path');
const FILE=process.env.ATUNED_FILE||path.resolve('source.html'),SHOTS=process.env.SHOTS;
let PASS=0,FAIL=0;const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}},J=JSON.stringify;
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 require('./net.js').guardBrowser(b);
 const open=async(how)=>{
  const ctx=await b.newContext({viewport:{width:1280,height:900},reducedMotion:how==='rm'?'reduce':'no-preference'});
  await ctx.addInitScript(require('./seed.js').FULL_SIGHT);
  const p=await ctx.newPage();p.setDefaultTimeout(120000);p.errs=[];p.on('pageerror',e=>p.errs.push(String(e.message)));
  await p.goto('file://'+FILE+'?dev=1');await p.waitForFunction(()=>document.body.classList.contains('booted'));
  await p.evaluate(()=>{setTab(TAB.STORY);render();});
  await p.waitForFunction(()=>window.SrcFace&&SrcFace.state().running&&document.querySelector('.st-glow'));
  await p.waitForTimeout(3500);
  if(how==='quiet')await p.evaluate(()=>document.body.classList.add('quiet'));
  await p.evaluate(()=>{ /* the test's hand on the clock */
   const t0=performance.now();let c=t0;performance.now=()=>c;const raf=window.requestAnimationFrame;window.requestAnimationFrame=()=>1;
   window.go=(ms,each)=>{const out=[];for(let i=0;i<ms;i+=10){c+=10;if(each)each(i);SrcFace.air(true);const s=SrcFace.state();out.push({r:s.rings7,m:s.voice,c:s.breath,k:s.ticks,rot:SrcFace.rim().core.rot});}return out;};
   SrcFace.listen(()=>true);});
  return p;};
 const p=await open('');
 const shot=async(q,n)=>{if(SHOTS){const h=await q.evaluateHandle(()=>document.getElementById('srcface'));await h.asElement().screenshot({path:SHOTS+'/cqface-'+n+'.png'}).catch(()=>{});}};
 /* when a ring's light comes on: its steepest rise, so the tail of the word before is not read as this one */
 const peak=(a,i)=>{let m=-1,at=0;a.forEach((x,k)=>{if(!k)return;const d=x.r[i]-a[k-1].r[i];if(d>m+1e-6){m=d;at=k*10;}});return at;};
 const L=await p.evaluate(()=>go(3000));
 ok(L.every(x=>x.m==='listen'),'LISTEN: the microphone open and nothing said is the slow breath');
 ok(Math.max(...L.map(x=>x.r[3]))-Math.min(...L.slice(100).map(x=>x.r[3]))>.5,'LISTEN: and it breathes');
 /* five words at uneven gaps, so one word's light is never read as the next one's; ring i repeats the outside ring this much later */
 const H=await p.evaluate(()=>{const o=[];ST_LIVE='a';go(200);[90,140,200,110,230].forEach((g,i)=>{ST_LIVE+=' w'+i;o.push(...go(g));});return o;});
 const late=i=>{let b=0,m=-9;for(let L=0;L<=40;L++){let x=0,y=0,xx=0,yy=0,xy=0,n=0;for(let k=L;k<H.length;k++){const u=H[k-L].r[6],v=H[k].r[i];x+=u;y+=v;xx+=u*u;yy+=v*v;xy+=u*v;n++;}
   const c=(n*xy-x*y)/Math.sqrt(Math.max(1e-12,(n*xx-x*x)*(n*yy-y*y)));if(c>m){m=c;b=L*10;}}return b;};
 await shot(p,'hear');
 ok(H.every(x=>x.m==='hear'),'HEAR: '+J([...new Set(H.map(x=>x.m))]));
 ok(late(3)>=80&&late(3)<=160&&late(0)>=190&&late(0)<=290,'HEAR: the light travels in, the middle ring '+late(3)+' ms and the inner ring '+late(0)+' ms behind the outside');
 const W=await p.evaluate(()=>go(6000));await shot(p,'hold');
 const h=W[W.length-1],h1=W[120];
 ok(h.m==='hold'&&W.findIndex(x=>x.m==='hold')*10<=60,'HOLD: starts a quarter second after the last word');
 ok(h1.r.every(v=>v>=.84)&&W.slice(120).every(x=>x.r.every(v=>v>=.84&&v<=.93)),'HOLD: every ring is full and stays full, '+J(h.r.map(v=>+v.toFixed(2))));
 ok(h.k>.95,'HOLD: the rim is lit');
 const B=await p.evaluate(()=>{ST_LIVE='one two three four';return go(120);});
 ok(B[0].m==='hear'&&B.every((x,i)=>!i||x.r.every((v,k)=>Math.abs(v-B[i-1].r[k])<.3)),'HOLD: a new word goes back to hearing with no flash');
 const T=await p.evaluate(()=>{go(1300);ST_LIVE='';SrcFace.think(true);return go(420);});
 ok(T[0].m==='taken'&&T.findIndex(x=>x.r[6]<.5)<T.findIndex(x=>x.r[0]<.5),'TAKEN: the outside ring goes down first');
 const K=await p.evaluate(()=>go(2000));await shot(p,'think');
 const k0=K[100],k1=K[199],rate=(k1.rot-k0.rot)/.99;
 ok(k1.m==='think'&&k1.r.every(v=>Math.abs(v-.25)<.02)&&k1.k<.1,'THINK: the rings are low, '+J(k1.r.map(v=>+v.toFixed(2))));
 ok(Math.abs(rate-2*Math.PI/12)<.03,'THINK: the flower turns once in 12 s, '+rate.toFixed(3)+' a second');
 const S=await p.evaluate(()=>{SrcFace.think(false);const a=new EventTarget();a.duration=8;a.currentTime=0;a.paused=false;a.ended=false;window.__a=a;
  SrcFace.voice(a,'one two three four five six seven eight');a.dispatchEvent(new Event('playing'));go(300);let w=SrcFace.state().voiceWord;const out=[];
  /* the first word that lands after this is the push that is read */
  for(let i=0;i<400;i++){a.currentTime+=.01;const f=go(10)[0];if(out.length||SrcFace.state().voiceWord!==w){out.push(f);if(out.length>=30)break;}}return out;});
 await shot(p,'speak');
 ok(S.length===30&&S.every(x=>x.m==='speak'),'SPEAK: '+J([S.length,S[0]&&S[0].m]));
 ok(S.length&&peak(S,0)<peak(S,3)&&peak(S,3)<peak(S,6),'SPEAK: the light travels out, comes on at '+J([0,3,6].map(i=>peak(S,i))));
 const E=await p.evaluate(async()=>{SrcFace.voiceEnd(window.__a);const o={},g=document.querySelector('.st-glow'),tk=document.querySelector('#strtalk,#j3talk'),wait=()=>new Promise(r=>setTimeout(r,400));
  ST_LISTEN=true;await wait();o.l=[g.getAttribute('data-voice'),getComputedStyle(g).outlineStyle,tk&&tk.getAttribute('data-voice')];
  SRC_CHAT.push({w:'src',mp:true,q:''});await wait();o.t=[g.getAttribute('data-voice'),getComputedStyle(g).outlineStyle,tk&&tk.getAttribute('data-voice')];SRC_CHAT.pop();ST_LISTEN=false;return o;});
 ok(E.l[0]===null&&E.t[0]===null&&E.l[1]==='none'&&E.t[1]==='none','NO EGG: '+J(E));
 ok(E.l[2]==='listening'&&E.t[2]==='thinking','the Talk button keeps its states '+J(E));
 ok(!p.errs.length,'no page error '+J(p.errs.slice(0,3)));await p.close();
 for(const how of ['rm','quiet']){const q=await open(how);
  const R=await q.evaluate(()=>{const o={};go(300);ST_LIVE='one';o.hear=go(300);go(500);o.hold=go(1000);ST_LIVE='';SrcFace.think(true);go(100);o.think=go(1000);SrcFace.think(false);
   const a=new EventTarget();a.duration=8;a.currentTime=0;SrcFace.voice(a,'one two three');a.dispatchEvent(new Event('playing'));go(100);o.speak=go(600);return o;});
  const keys=Object.keys(R),sig=k=>J([R[k][0].r.map(v=>+v.toFixed(2)),+R[k][0].c.toFixed(2),R[k][0].k]);
  ok(keys.every(k=>R[k].every(x=>x.m===k&&J(x.r)===J(R[k][0].r)&&x.rot===R[k][0].rot)),how.toUpperCase()+': one still each, nothing moves inside a state '+J(keys.map(k=>R[k][0].m)));
  ok(new Set(keys.map(sig)).size===4,how.toUpperCase()+': no two alike '+J(keys.map(sig)));
  ok(!q.errs.length,'no page error '+how+J(q.errs.slice(0,3)));await q.close();}
 await b.close();console.log('cqface: '+PASS+' passed, '+FAIL+' failed');process.exit(FAIL?1:0);
})().catch(e=>{console.error(e);process.exit(1);});
