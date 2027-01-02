/* THE AVATAR: ONE PERSON, THE SAME FIGURE AND THE SAME SEVEN POINTS AS THE REST OF THE APP, 26 December, his words: "They don't
   look like the same animation styles in the field and the body... we need 7 icons to the right of the characters." And:
   "whatever those elements are in the body need to migrate over to the avatar."
   CHANGED 1 January 2027: the page was redrawn to the design he picked on 31 December (ui/avcenter.js, ui/avmenu.js). The
   wire field, the nerve points and the column of badges are gone ("I see the cute little designs, but I don't know what my
   progress is or what these say"), so each thing this file asked is asked of what stands there now.
   node tests/avwire.js    Real Chromium, 1920 by 1000, full sight. ATUNED_FILE overrides source.html.
     NODES    the figure is the Body's own outline, and its seven points stand on the Body's seven heights, in its colors,
              each filled to the person's own number: coherence in Becoming, charge in Releasing
     PRESS    a seat's point chooses the seat, and only the one chosen wears a ring
     ONE      one plain canvas for the field and one over it for the points, under what is pressed; no blend and no filter
     EVEN     the energy loops light the left as they light the right
     DASH     the lights run their lines at the Field's speed for the engine's own V
     STILL    reduced motion and Quiet: not a pixel moves
     COVER    the aura never lies on the figure; the energy loops are seen only faintly where they cross him (the design,
              docs/avatar_2027/LOOK.md); each does show round him; neither touches a point's pixels
     SHARP    the points' canvas holds css size times the screen's density; the field's does too, up to its budget of
              1.04 million pixels, and nothing is scaled into either
     ROWS     seven, crown to root, each with its own number and no drawing; nothing overlaps at 1920, 1280 or 390; 44 px;
              a press picks the seat; an empty record shows no number */
const {chromium}=require('playwright');const path=require('path');
const FILE=process.env.ATUNED_FILE||path.resolve('source.html');
let PASS=0,FAIL=0;const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};
const J=JSON.stringify,UP=['Crown','3rd Eye','Throat','Heart','Solar','Sacral','Root'];
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 require('./net.js').guardBrowser(b);
 const errs=[];
 const open=async(rm,w,h,dpr)=>{
  const ctx=await b.newContext({viewport:{width:w||1920,height:h||1000},deviceScaleFactor:dpr||1,reducedMotion:rm?'reduce':'no-preference'});
  await ctx.addInitScript(require('./seed.js').FULL_SIGHT);
  const p=await ctx.newPage();p.setDefaultTimeout(120000);p.on('pageerror',e=>errs.push(String(e.message)));
  await p.goto('file://'+FILE+'?dev=1');await p.waitForFunction(()=>document.body.classList.contains('booted'));
  await p.evaluate(()=>{window.W8=t=>new Promise(r=>setTimeout(r,t));
   window.goAv=async(who,lay,way)=>{avFigSave(Object.assign({torus:true,aura:true,kund:true},lay));loadP(PEOPLE.findIndex(x=>x.nm===who));
    AV.sub='becoming';AV.whole=true;AV.seat=null;AV.subav=null;AV.face='story';AV.way=way||'be';setTab(TAB.INTAKE);renderAvatar();await W8(400);};
   /* the finished picture at once, both canvases */
   window.still=()=>{AVX.stop();AVSF.paint();AVC.still();const f=AVSF.canvas,t=[...document.querySelectorAll('#avfig canvas')].filter(c=>c!==f)[0],g=c=>c.getContext('2d').getImageData(0,0,c.width,c.height);return {f:g(f),t:t?g(t):null};};
   window.hashOf=()=>{let h=0;document.querySelectorAll('#avfig canvas').forEach(c=>{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;for(let i=0;i<d.length;i++)h=(h*31+d[i])|0;});return h;};});
  return p;};

 const p=await open(true);
 console.log('=== NODES ===');
 for(const who of ['Ana','Marcus'])for(const way of ['be','rel']){
  const A=await p.evaluate(async([who,way])=>{await goAv(who,null,way);const r=computeSeen(),P=still(),c=AVC.cover,d=P.t.data,W=P.t.width,hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
   /* a point's disc, read down its own middle: how far up from the bottom its seat's color stands */
   const pts=BANDS.map((b,k)=>{const C=hex(PAL_FIELD[b]),q=AVC.SY[k],R=13,col=[];
    for(let y=-R+2;y<=R-2;y+=.5){let hit=0,white=0;for(const dx of [-5.5,5.5]){const i=(Math.round((q+y)*c.DPRT)*W+Math.round((AVC.CX+dx-c.TX)*c.DPRT))*4;if(Math.max(Math.abs(d[i]-C[0]),Math.abs(d[i+1]-C[1]),Math.abs(d[i+2]-C[2]))<40)hit++;else if(d[i]>=C[0]-10&&d[i+1]>=C[1]-10&&d[i+2]>=C[2]-10&&d[i]+d[i+1]+d[i+2]>C[0]+C[1]+C[2]+60)white++;}col.push(hit===2?true:white?null:false);}
    const lv=way==='be'?r.seats[k].ig:r.seats[k].weight,top=col.indexOf(true),fill=top<0?0:1-(top*.5+2)/(2*R);return {b,lv,fill,solid:top<0||col.slice(top).every(v=>v!==false)};});
   return {pts,ys:AVC.SY.slice(),eng:CHAR_SEAT_Y.slice(),out:bmOutline1().length,body:[...new Set(BANDS.map((b,k)=>{/* the press is held to where the point is drawn: the canvas's own place and scale, not the page's sum for it */
     const t=document.getElementById('avspine'),T=t.getBoundingClientRect(),u=c.DPRT*T.width/t.width,x=T.x+(AVC.CX-c.TX)*u,y=T.y+AVC.SY[k]*u,e=document.querySelector('#avfig [data-avseat="'+b+'"]').getBoundingClientRect();
     return Math.abs(e.x+e.width/2-x)<2&&y>=e.y&&y<=e.bottom;}))]};},[who,way]);
  const t=who+' '+way+' NODES: ';
  ok(A.out>500&&A.ys.length===7&&A.ys.every((y,i)=>!i||y<A.ys[i-1])&&A.eng.length===7,t+'the Body\'s outline and seven heights, root to crown, '+J(A.ys));
  ok(J(A.body)==='[true]',t+'every press stands on the point it is for');
  const off=A.pts.filter(q=>Math.abs(q.fill-Math.min(1,Math.max(0,q.lv)))>.09||!q.solid);
  ok(!off.length,t+'each point is filled to the person\'s own number, '+J(off.map(q=>[q.b,+q.lv.toFixed(2),+q.fill.toFixed(2)])));}

 console.log('=== PRESS ===');
 const ring=()=>p.evaluate(()=>{const P=still(),c=AVC.cover,d=P.t.data,W=P.t.width;return BANDS.filter((b,k)=>{/* white, in a ring outside the disc and its charge rings */
   for(let r=16;r<=40;r+=.5){let n=0;for(let a=0;a<24;a++){const i=(Math.round((AVC.SY[k]+r*Math.sin(a*Math.PI/12))*c.DPRT)*W+Math.round((AVC.CX+r*Math.cos(a*Math.PI/12)-c.TX)*c.DPRT))*4;if(d[i]>215&&d[i+1]>215&&d[i+2]>215&&d[i+3]>150)n++;}if(n>=20)return true;}return false;});});
 await p.evaluate(()=>goAv('Ana',{kund:false}));
 const rest=await ring(),n=await p.$$eval('#avfig [data-avseat]',L=>L.map(e=>[e.dataset.avseat,e.getBoundingClientRect().height>=43.5&&e.getBoundingClientRect().width>=44]));
 ok(n.length===7&&n.every(x=>x[1])&&!rest.length,'PRESS: seven points, each 44, and no ring on any at rest, '+J([n.length,rest]));
 const at=await p.evaluate(()=>{const e=document.querySelector('#avfig [data-avseat=Heart]').getBoundingClientRect();return [e.x+e.width/2,e.y+e.height/2];});
 await p.mouse.click(at[0],at[1]);await p.waitForTimeout(300);
 ok(await p.evaluate(()=>AV.seat)==='Heart'&&J(await ring())==='["Heart"]','PRESS: pressing the Heart\'s point chooses the Heart, and only it wears the ring, '+J(await ring()));

 console.log('=== ONE, EVEN, COVER ===');
 const C=await p.evaluate(async()=>{await goAv('Ana',{torus:false,aura:false,kund:false});const off=still(),A=off.f,c=AVC.cover,o={};
  /* nothing is blurred, shadowed, blended or scaled in while either canvas is drawn */
  const P=CanvasRenderingContext2D.prototype,was={},bad=new Set();['fill','stroke','drawImage','putImageData'].forEach(m=>{was[m]=P[m];P[m]=function(){
    if(this.canvas.id==='avsf'||this.canvas.id==='avspine'){if(m==='drawImage')bad.add('a picture scaled in');if(this.filter&&this.filter!=='none')bad.add('filter');if(this.shadowBlur>0)bad.add('shadow');if(this.globalCompositeOperation!=='source-over')bad.add(this.globalCompositeOperation);}
    return was[m].apply(this,arguments);};});
  avFigSave({torus:true,aura:true,kund:true});still();Object.keys(was).forEach(m=>P[m]=was[m]);o.drawn=[...bad];
  const cs=[...document.querySelectorAll('#avfig canvas')];o.n=cs.length;o.plain=cs.every(x=>{const s=getComputedStyle(x);return s.mixBlendMode==='normal'&&s.filter==='none';});
  const e=document.querySelector('#avfig [data-avseat=Heart]').getBoundingClientRect(),t=document.elementFromPoint(e.x+e.width/2,e.y+e.height/2);o.top=!!t&&!!t.closest('[data-avseat]');
  for(const L of ['torus','aura']){avFigSave({torus:L==='torus',aura:L==='aura',kund:false});const S=still(),B=S.f;let on=0,bad=0,l=0,r=0,pts=0;const si=[],so=[];for(let i=0;i<off.t.data.length;i++)if(off.t.data[i]!==S.t.data[i])pts++;const mid=c.OX+AVC.CX*c.Z;
   for(let i=0;i<A.data.length;i+=4){const q=Math.max(Math.abs(A.data[i]-B.data[i]),Math.abs(A.data[i+1]-B.data[i+1]),Math.abs(A.data[i+2]-B.data[i+2]));if(q<=1)continue;const s=i>>2;(c.COV[s]===255?si:so).push(q);if(c.COV[s]===255)bad++;else if(q>6){on++;if(s%c.FW<mid)l+=q;else r+=q;}}
   const hi=a=>{a.sort((x,y)=>x-y);return a.length?a[Math.floor(a.length*.99)]:0;},top=a=>a.length?a[a.length-1]:0;o[L]={on,bad,pts,in99:hi(si),out99:hi(so),inTop:top(si),outTop:top(so),even:Math.abs(l-r)/Math.max(1,l+r)};}
  return o;});
 ok(C.n===2&&C.plain&&C.top,'ONE: two plain canvases, no blend, no filter, and the points\' presses over them, '+J([C.n,C.plain,C.top]));
 ok(C.torus.on>2000&&C.aura.on>2000,'COVER: each does show when it is on, '+J([C.torus.on,C.aura.on]));
 ok(C.aura.bad===0,'COVER: nothing of the aura lies on the figure, '+C.aura.bad);
 ok(C.torus.in99<=C.torus.out99*.3&&C.torus.inTop<=C.torus.outTop*.3,'COVER: where the energy loops cross him they are faint, under a third of what they are beside him, '+J([C.torus.in99,C.torus.out99,C.torus.inTop,C.torus.outTop]));
 ok(C.torus.pts===0&&C.aura.pts===0,'COVER: either on or off, the points\' pixels are identical, '+J([C.torus.pts,C.aura.pts]));
 ok(!C.drawn.length,'ONE: no blur, shadow, blend or scaled picture drawn into either, '+J(C.drawn));
 ok(C.torus.even<.05&&C.aura.even<.05,'EVEN: the left is lit as the right is, '+J([+C.torus.even.toFixed(3),+C.aura.even.toFixed(3)]));

 console.log('=== DASH and STILL ===');
 const S=await p.evaluate(async()=>{await goAv('Ana');const a=hashOf();for(let i=0;i<5;i++)AVX.step(.3);await W8(600);return {same:a===hashOf(),run:AVX.running,still:AVX.still,n:AVX.flow.n};});
 ok(S.same&&!S.run&&S.still&&S.n===0,'STILL: under reduced motion a still picture, '+J(S));
 const q=await open(false);
 const M=await q.evaluate(async()=>{await goAv('Ana');const r=computeSeen(),V=torusField(r.seats.map(x=>x.weight),r.seats.map(x=>x.ig)).V,f=AVX.flow,a=f.f.slice(),h=hashOf();
  AVX.step(.05);const c=AVX.flow.f.slice(),d=c.map((v,i)=>((v-a[i])%1+1)%1);await W8(500);const o={V,gv:AVC.goal[AVC.L1.V],n:f.n,on:d.filter(x=>x>0&&x<.2).length,moved:h!==hashOf(),run:AVX.running};
  /* how far each light really goes in one step, with the field's V set to two values: the distances stand as the Field's own speeds */
  const go=v=>{AVC.goal[AVC.L1.V]=v;AVC.cut();AVC.frame(0);const x=AVC.comets.slice();AVC.frame(.05);return AVC.comets.map((p,i)=>((p-x[i])%1+1)%1);};
  const lo=go(.05),hi=go(.95),want=pulseSpeed(.95)/pulseSpeed(.05);o.want=want;const q=hi.map((v,i)=>v/lo[i]).sort((x,y)=>x-y);o.ratio=q[q.length>>1];AVC.goal[AVC.L1.V]=o.gv;AVC.cut();return o;});
 ok(M.n>0&&M.on===M.n&&M.moved&&M.run,'DASH: every light runs forward on its line, '+J([M.n,M.on,M.moved]));
 ok(Math.abs(M.gv-M.V)<1e-6&&M.want>1.2&&Math.abs(M.ratio/M.want-1)<.03,'DASH: at the Field\'s speed for the engine\'s own V, '+J([M.V,M.gv,M.want,M.ratio]));
 const Q=await q.evaluate(async()=>{document.body.classList.add('quiet');await goAv('Ana');const a=hashOf();await W8(700);const o={same:a===hashOf(),run:AVX.running,n:AVX.flow.n};document.body.classList.remove('quiet');return o;});
 ok(Q.same&&!Q.run&&Q.n===0,'STILL: and under Quiet, '+J(Q));
 await q.context().close();await p.context().close();

 console.log('=== SHARP and ROWS ===');
 const hit=(a,c)=>a[0]<c[2]-.5&&c[0]<a[2]-.5&&a[1]<c[3]-.5&&c[1]<a[3]-.5;
 for(const [w,h,dpr] of [[1920,1000,1],[1280,800,2],[390,844,2]]){
  const g=await open(true,w,h,dpr),sz=w+'x'+h;
  for(const who of ['Ana','You']){
   const o=await g.evaluate(async who=>{await goAv(who);const c=AVSF.canvas,cr=c.getBoundingClientRect(),t=document.getElementById('avspine'),tr=t.getBoundingClientRect(),st=document.getElementById('avfig'),r=computeSeen(),R=e=>{const q=e.getBoundingClientRect();return [q.left,q.top,q.right,q.bottom];};
    const L=[...document.querySelectorAll('#avrail .avr-seats [data-avrow]')].filter(e=>e.dataset.avrow!=='whole'),rail=R(document.querySelector('#avrail'));
    return {px:[c.width,c.height],css:[cr.width,cr.height],tpx:[t.width,t.height],tcss:[tr.width,tr.height],stage:[st.clientWidth,st.clientHeight],seats:L.map(e=>e.dataset.avrow),rows:L.map(e=>{const k=BANDS.indexOf(e.dataset.avrow);return {r:R(e),no:(e.querySelector('.avr-e').textContent||'').trim(),want:r.unread?'':avmPct(r.seats[k].ig),nm:e.querySelector('.avr-n').textContent===AV_OF[e.dataset.avrow].nm,art:!!e.querySelector('canvas')};}),
     in:L.every(e=>{const q=R(e);return q[0]>=rail[0]-.5&&q[2]<=rail[2]+.5;}),lines:L.every(e=>e.scrollWidth<=e.clientWidth+1)};},who);
   const t=who+' '+sz+': ';
     const d=Math.min(dpr,Math.sqrt(1.04e6/(o.stage[0]*o.stage[1])));
   ok(Math.abs(o.px[0]/o.css[0]-d)<.02&&Math.abs(o.px[1]/o.css[1]-d)<.02,'SHARP: '+t+'field canvas '+J(o.px)+' for css '+J(o.css)+' at density '+d.toFixed(2));
   ok(Math.abs(o.tpx[0]/o.tcss[0]-dpr)<.02&&Math.abs(o.tpx[1]/o.tcss[1]-dpr)<.02,'SHARP: '+t+'points canvas '+J(o.tpx)+' for css '+J(o.tcss)+' at density '+dpr);
   ok(J(o.seats)===J(UP)&&o.rows.every(x=>x.nm),'ROWS: '+t+'seven, one a seat, crown to root, by name, '+J(o.seats));
   ok(o.rows.every(x=>x.no===x.want&&!x.art)&&(who==='Ana')===o.rows.some(x=>x.no!==''),'ROWS: '+t+'each says its own number and nothing else, an empty record none, '+J(o.rows.map(x=>x.no)));
   ok(o.in&&o.lines&&o.rows.every((x,i)=>x.r[3]-x.r[1]>=43.5&&o.rows.every((y,j)=>j<=i||!hit(x.r,y.r))),'ROWS: '+t+'44 to press, inside the menu, none over another, no name cut');}
  await g.click('#avrail [data-avrow="Throat"]');await g.waitForTimeout(300);
  ok(await g.evaluate(()=>AV.seat==='Throat'&&!AV.whole&&document.querySelector('#avrail [data-avrow="Throat"]').getAttribute('aria-expanded')==='true'),'ROWS: '+sz+': pressing the Throat\'s row picks the Throat and opens it');
  await g.context().close();}
 ok(!errs.length,'no page error '+J(errs.slice(0,3)));
 await b.close();console.log('avwire: '+PASS+' passed, '+FAIL+' failed');process.exit(FAIL?1:0);
})().catch(e=>{console.error(e);process.exit(1);});
