/* HER RING ANSWERS BACK, 25 December (answer, in ui/srcface.js). The owner: the 21 bars round the ring
   should animate "to show that it's listening to her".
   node tests/cqring.js    Real Chromium. ATUNED_FILE overrides source.html. SHOTS=dir keeps pictures.
     OFF      nothing asked for, nothing drawn: a set and a clear leave the face pixel for pixel
     LAWS     each law by name, clockwise Root to Crown, in its seat colour, as long as the number; a low one is short, same light
     MOVE     the approved clip's timing: nothing until the light arrives, slow for three, then quick, no overshoot
     INNER    12 archetypes, 9 feelings and a saboteur, inside the ring
     STILL    the circle keeps its size and place
     QUIET    reduced motion: the end state at once
     HEAR     she shows she is hearing, with no microphone wired
     PERSON   another person starts bare
     COST     a frame with everything lit */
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
  await p.waitForTimeout(4500);
  await p.evaluate(()=>{ /* the test's hand on the clock */
   window.real=performance.now.bind(performance);let c=real();performance.now=()=>c;window.requestAnimationFrame=()=>1;
   window.go=ms=>{for(let i=0;i<ms;i+=20){c+=20;SrcFace.air(true);}if(!ms)SrcFace.air(true);};
   /* the colour at a mark's middle, read off the canvas */
   window.mark=(i,len)=>{const f=SrcFace.rim(),cv=document.getElementById('srcface'),a=i/21*2*Math.PI-Math.PI/2,r=f.rf*.8*(1.045-len/2),
     d=cv.getContext('2d').getImageData(Math.round((f.w/2+Math.cos(a)*r)*f.dpr)-2,Math.round((f.h/2+Math.sin(a)*r)*f.dpr)-2,5,5).data;
    let best=[0,0,0],s=-1;for(let k=0;k<d.length;k+=4){const t=d[k]+d[k+1]+d[k+2];if(t>s){s=t;best=[d[k],d[k+1],d[k+2]];}}return best;};
   window.box=()=>{const r=document.getElementById('srcface').getBoundingClientRect(),f=SrcFace.rim();return[r.x,r.y,r.width,r.height,f.rf];};});
  return p;};
 const shot=async(q,n)=>{if(SHOTS){const h=await q.evaluateHandle(()=>document.getElementById('srcface'));await h.asElement().screenshot({path:SHOTS+'/cqring-'+n+'.png'});}};
 const near=(c,hex)=>{const t=[1,3,5].map(k=>parseInt(hex.slice(k,k+2),16)),u=v=>{const m=Math.hypot(...v)||1;return v.map(x=>x/m);},x=u(c),y=u(t);return x[0]*y[0]+x[1]*y[1]+x[2]*y[2];};

 /* reduced motion holds the face still, so it can be compared pixel for pixel */
 const q=await open('rm');
 const R=await q.evaluate(async()=>{const cv=document.getElementById('srcface'),o={};
  go(2000);go(2000);o.a=cv.toDataURL();go(200);o.b=cv.toDataURL();
  o.box0=box();o.before=mark(0,.13);const O=SrcFace.answer.order();SrcFace.answer.law(O[0],10);go(0);o.after=mark(0,.13);o.now=SrcFace.answer.state();
  SrcFace.answer.law(O[1],0);go(0);o.low=SrcFace.answer.state().laws[1];
  SrcFace.answer.clear();go(0);o.c=cv.toDataURL();o.box1=box();return o;});
 ok(R.a===R.b,'OFF: the still face holds still, so it can be compared');
 ok(R.c===R.a,'OFF: a set and a clear leave the face pixel for pixel');
 ok(Math.abs(R.now.laws[0].len-.13)<1e-6&&!R.now.busy,'QUIET: the mark is at its end state at once, '+R.now.laws[0].len);
 ok(R.after[0]+R.after[1]+R.after[2]>R.before[0]+R.before[1]+R.before[2]+150,'QUIET: and it is on the face '+J([R.before,R.after]));
 ok(R.low.len>0&&R.low.len<.02,'LAWS: a zero is a short mark, still a mark, '+R.low.len);
 ok(J(R.box0)===J(R.box1),'STILL: the circle keeps its size and place');
 ok(!q.errs.length,'no page error '+J(q.errs.slice(0,3)));await q.close();

 const p=await open('');
 const L=await p.evaluate(()=>{const o={box0:box(),names:SINAMES,seats:SI.map(l=>l.b),cols:[],bad:[SrcFace.answer.law('Luck',5),SrcFace.answer.law(SINAMES[0],'x'),SrcFace.answer.arch('Pilot',5),SrcFace.answer.saboteur('Nobody')]};
  SrcFace.answer.law(SINAMES[0],8);go(800);o.early=SrcFace.answer.state();const lens=[];for(let i=0;i<40;i++){go(20);lens.push(SrcFace.answer.state().laws[0].len);}go(400);o.lens=lens;o.end=SrcFace.answer.state();
  o.timing=[1,2,3,4].map(k=>{SrcFace.answer.law(SINAMES[k],5);const x=SrcFace.answer.state().laws.filter(l=>l.nm===SINAMES[k])[0];return[x.go,x.grow];});
  SrcFace.answer.clear();SrcFace.answer.law(SINAMES[0],8);go(1600);
  SrcFace.answer.law(SINAMES[0],null);go(400);o.gone=SrcFace.answer.state().laws.length;
  SINAMES.forEach(n=>SrcFace.answer.law(n,10,{quiet:true}));go(40);o.all=SrcFace.answer.state();o.order=SrcFace.answer.order();o.px=o.order.map((n,i)=>mark(i,.13));o.box1=box();return o;});
 await shot(p,'laws');
 ok(J(L.bad)==='[false,false,false,false]','a name or a number it does not know is refused '+J(L.bad));
 ok(L.all.laws.length===21&&L.all.laws.every(x=>x.nm===L.order[x.tick]&&x.seat===L.seats[L.names.indexOf(x.nm)]),'LAWS: every law by name has its own mark and its own seat');
 const col=await p.evaluate(()=>{const o={};SrcFace.answer.state().laws.forEach(x=>o[x.seat]=x.colour);return o;});
 ok(J([...new Set(L.order.map(n=>L.seats[L.names.indexOf(n)]))])===J(['Root','Sacral','Solar','Heart','Throat','3rd Eye','Crown']),'LAWS: clockwise from the top, Root to Crown');
 ok(new Set(Object.values(col)).size===7,'LAWS: seven seats, seven colours');
 const off=L.all.laws.filter((x,i)=>near(L.px[x.tick],x.colour)<.93);
 ok(!off.length,'LAWS: each mark on the face is its seat colour '+J(off.map(x=>[x.nm,L.px[x.tick]])));
 const want=.01+.012*8;
 ok(L.early.laws[0].len===0&&L.early.busy,'MOVE: nothing is drawn while the light is still on its way');
 ok(Math.max(...L.lens)<=want+1e-9&&L.lens.every((v,i)=>!i||v>=L.lens[i-1])&&Math.abs(L.end.laws[0].len-want)<1e-6&&!L.end.busy,'MOVE: grows onto its length with no overshoot '+J([Math.max(...L.lens),L.end.laws[0].len]));
 ok(J(L.timing)===J([[.9,.6],[.9,.6],[.26,.2],[.26,.2]]),'MOVE: three slow, then quick '+J(L.timing));
 ok(L.gone===0,'a null takes it back');
 ok(J(L.box0)===J(L.box1),'STILL: the circle keeps its size and place in motion');
 const I=await p.evaluate(()=>{SrcFace.answer.clear();go(40);const cv=document.getElementById('srcface'),o={};
  o.arch=ARCH.map(a=>SrcFace.answer.arch(a.nm,7));o.feel=CHILD.map(c=>SrcFace.answer.feeling(c.nm,4));go(1500);o.st=SrcFace.answer.state();
  o.seatA=ARCH.map(a=>a.b);SrcFace.answer.clear();SrcFace.answer.arch('Warrior',9);SrcFace.answer.arch('Everyman',2);go(1500);o.two=SrcFace.answer.state().arch;return o;});
 await shot(p,'arch');
 ok(I.arch.length===12&&I.arch.every(Boolean)&&I.st.arch.every((x,i)=>x.seat===I.seatA[i]&&x.span>0),'INNER: 12 archetypes, each at its seat');
 ok(I.feel.length===9&&I.feel.every(Boolean)&&I.st.feel.length===9,'INNER: 9 child feelings');
 ok(I.two[0].span>I.two[1].span&&I.two[0].seat===I.two[1].seat,'INNER: two on one seat, the higher number the wider');
 const S=await p.evaluate(()=>{SrcFace.answer.clear();go(40);const nm=SAB_LIB[0].nm,got=SrcFace.answer.saboteur(nm);go(3000);const st=SrcFace.answer.state().sabs;return{got,st,nm};});
 await shot(p,'saboteur');
 ok(S.got&&S.st.length===1&&S.st[0].ids.length>0,'INNER: a saboteur they said yes to has its trace '+J(S));
 const H=await p.evaluate(()=>{SrcFace.answer.clear();go(1000);const o={rest:SrcFace.state().voice};SrcFace.answer.hear(true);go(400);o.listen=SrcFace.state().voice;SrcFace.answer.word();go(100);o.hear=SrcFace.state().voice;SrcFace.answer.hear(false);go(2000);o.done=SrcFace.state().voice;o.act=SrcFace.state().act;return o;});
 ok(H.rest==='rest'&&H.listen==='listen'&&H.hear==='hear'&&H.done==='rest'&&H.act<.01,'HEAR: '+J(H));
 const C=await p.evaluate(()=>{const med=()=>{const a=[];for(let i=0;i<120;i++){go(0);const t=real();go(20);a.push(real()-t);}a.sort((x,y)=>x-y);return a[60];};
  SrcFace.answer.clear();go(200);const bare=med();SINAMES.forEach(n=>SrcFace.answer.law(n,10));ARCH.forEach(a=>SrcFace.answer.arch(a.nm,9));SrcFace.answer.saboteur(SAB_LIB[0].nm);go(3000);return{bare,full:med()};});
 console.log('  frame pair, ms: bare '+C.bare.toFixed(2)+', everything lit '+C.full.toFixed(2));
 ok(C.full<C.bare*1.6+4,'COST: '+J(C));
 const P=await p.evaluate(()=>{SrcFace.answer.law(SINAMES[3],6,{quiet:true});const n=SrcFace.answer.state().laws.length;loadP((S.who+1)%PEOPLE.length);render();go(100);return[n,SrcFace.answer.state().laws.length];});
 ok(P[0]>0&&P[1]===0,'PERSON: another person starts bare '+J(P));
 ok(!p.errs.length,'no page error '+J(p.errs.slice(0,3)));
 await b.close();console.log('cqring: '+PASS+' passed, '+FAIL+' failed');process.exit(FAIL?1:0);
})().catch(e=>{console.error(e);process.exit(1);});
