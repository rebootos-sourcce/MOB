/* THE AVATAR: THE BODY'S FIGURE AND A WIRE FIELD, 26 December, his words: "whatever those elements are in the body need
   to migrate over to the avatar. The avatar kind of torus field is still too aggressive. It just needs to look more
   two-dimensional, clean wire animated and less visual effecty." And the same day: "They look low res and like shit.
   They don't look like the same animation styles in the field and the body... we need 7 icons to the right of the
   characters. So the body goes left. And then we have 7 icons of becoming on the right."
   node tests/avwire.js    Real Chromium, 1920 by 1000, full sight. ATUNED_FILE overrides source.html.
     NODES    the Avatar's points are the Body's for the same person: the same places, the same layout, the same sizes,
              and no nerve, rib, limb or seat-oval line under them
     PRESS    a seat's point still chooses the seat, and shows no ring at rest
     FLAT     no blur, glow, additive or screen blending; one canvas behind the figure; 1 px lines
     MIRROR   the energy torus is the same left and right
     SHARP    the field's canvas holds css size times the screen's density, and nothing is scaled into it
     DASH     the Field's dash on each line, at the Field's speed for the engine's own V, round caps
     STILL    reduced motion and Quiet: not a pixel moves
     COVER    nothing of the field lies on the figure, and the field on or off leaves the points' pixels identical
     BADGES   seven, crown to root, the Achievements page's own states; nothing overlaps at 1920, 1280 or 390;
              a press picks the seat */
const {chromium}=require('playwright');const path=require('path');
const FILE=process.env.ATUNED_FILE||path.resolve('source.html');
let PASS=0,FAIL=0;const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};
const J=JSON.stringify;
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 require('./net.js').guardBrowser(b);
 const errs=[];
 const open=async rm=>{
  const ctx=await b.newContext({viewport:{width:1920,height:1000},reducedMotion:rm?'reduce':'no-preference'});
  await ctx.addInitScript(require('./seed.js').FULL_SIGHT);
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(String(e.message)));
  await p.goto('file://'+FILE+'?dev=1');await p.waitForFunction(()=>document.body.classList.contains('booted'));
  await p.evaluate(()=>{window.W8=t=>new Promise(r=>setTimeout(r,t));
   window.goAv=async(who,lay)=>{try{localStorage.removeItem('atuned-avatar-layers-2');}catch(e){}
    AVF.ov=null;if(lay)avFigSave(Object.assign({torus:true,aura:true,ebody:false,masks:false},lay));
    loadP(PEOPLE.findIndex(x=>x.nm===who));AV.sub='becoming';AV.whole=true;AV.seat=null;AV.face='story';AV.railOpen={};AV.sig='';
    setTab(TAB.INTAKE);renderAvatar();await W8(2600);};
   /* the places as this figure has them laid out, in figure units, and their drawn radius in px */
   window.places=()=>({z:BM.pan[0].z0,pts:BMG.places.filter(p=>bmSolidOn(p,0)).map(p=>({ids:p.ids.join('.'),at:bmAt(p,0),r:bmNodeR(p),s:bmW2S(bmAt(p,0)[0],bmAt(p,0)[1],0)}))});
   /* every nerve, rib, limb and seat line that a repaint of the figure strokes with any ink at all */
   window.nerves=async()=>{const set=new Set();BMG.nerv[0].forEach(n=>set.add(n.p));const P=CanvasRenderingContext2D.prototype,st=P.stroke;let n=0;
    P.stroke=function(a){if(a&&set.has(a)){const m=/rgba\([^)]*,\s*([\d.]+)\)/.exec(this.strokeStyle);if(!m||+m[1]>0.001)n++;}return st.apply(this,arguments);};
    BM.stillKey='';BM.dirty=true;await W8(300);P.stroke=st;return n;};
  });
  return p;};

 const p=await open(false);
 for(const who of ['Ana','Marcus']){
  const A=await p.evaluate(async who=>{await goAv(who);const av=places();
   const o={av,body:!!BM.body,on:Object.assign({},BM.ov.on),lines:await nerves(),held:0,lit:0,pills:!!document.querySelector('#avfig #bmseatp')};
   /* the points are on the canvas where the layout says */
   const g=BM.cv.getContext('2d');av.pts.forEach(q=>{const d=g.getImageData(Math.round((q.s[0]-q.r)*BM.dpr)-1,Math.round((q.s[1]-q.r)*BM.dpr)-1,Math.ceil(q.r*2*BM.dpr)+3,Math.ceil(q.r*2*BM.dpr)+3).data;
    let ink=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>100&&Math.max(d[i],d[i+1],d[i+2])>90)ink++;o.held++;if(ink>=3)o.lit++;});
   setTab(TAB.ENERGY);await W8(2200);o.bd=places();
   /* the Body's own layout run at the Avatar's scale is the Avatar's layout, place for place */
   const z=BM.pan[0].z0,ph=BM.phone;BM.pan[0].z0=av.z;BMLAY.key='';bmNodeLayout();o.same=places().pts.map(q=>q.at);BM.pan[0].z0=z;BMLAY.key='';bmNodeLayout();return o;},who);
  const byId=l=>l.map(q=>q.ids).join('|');
  ok(A.body&&A.on.addr===1&&A.on.flow===1,who+' NODES: the Avatar draws the Body\'s figure with its points and flow on, '+J([A.body,A.on]));
  ok(A.av.pts.length>40&&byId(A.av.pts)===byId(A.bd.pts),who+' NODES: the same places as the Body front, '+A.av.pts.length+' against '+A.bd.pts.length);
  ok(A.av.pts.length===A.same.length&&A.av.pts.every((q,i)=>Math.abs(q.at[0]-A.same[i][0])<1e-9&&Math.abs(q.at[1]-A.same[i][1])<1e-9),who+' NODES: at one scale the positions are equal, figure units');
  const off=Math.max(...A.av.pts.map((q,i)=>A.bd.pts[i]?Math.hypot(q.at[0]-A.bd.pts[i].at[0],q.at[1]-A.bd.pts[i].at[1]):99));
  ok(off<0.8,who+' NODES: at each page\'s own scale they stand within a unit of each other, '+off.toFixed(2));
  const dr=Math.max(...A.av.pts.map((q,i)=>A.bd.pts[i]?Math.abs(q.r-A.bd.pts[i].r):99));
  ok(dr<0.5,who+' NODES: and are drawn at the Body\'s sizes, '+dr.toFixed(2)+' px apart');
  ok(A.held>0&&A.lit>=A.held*.95,who+' NODES: every point is painted on the Avatar\'s canvas, '+A.lit+' of '+A.held);
  ok(A.lines===0,who+' NODES: no nerve, rib, limb or seat-oval line under them, '+A.lines);
  ok(!A.pills,who+' NODES: no column of seat pills on the Avatar');}

 console.log('=== PRESS ===');
 const Pr=await p.evaluate(async()=>{await goAv('Ana');const pts=[...document.querySelectorAll('#avfig ~ .avf-pts .avf-pt')];
  const rest=pts.filter(e=>!e.classList.contains('on')).map(e=>{const s=getComputedStyle(e);return [s.borderTopColor,s.borderTopStyle,s.boxShadow];});
  const e=pts.find(x=>x.dataset.avseat==='Heart'),r=e.getBoundingClientRect();return {n:pts.length,rest,x:r.x+r.width/2,y:r.y+r.height/2};});
 await p.mouse.click(Pr.x,Pr.y);await p.waitForTimeout(500);
 ok(Pr.n===7&&Pr.rest.length>=6&&Pr.rest.every(r=>/, 0\)$|\/ 0\)$|transparent/.test(r[0])&&r[1]==='solid'&&r[2]==='none'),'PRESS: seven points and no ring on any not chosen, '+J(Pr.rest[0]));
 ok(await p.evaluate(()=>AV.seat)==='Heart','PRESS: pressing the Heart\'s point chooses the Heart, '+await p.evaluate(()=>AV.seat));

 console.log('=== FLAT, MIRROR, DASH ===');
 const F=await p.evaluate(async()=>{await goAv('Ana');
  const P=CanvasRenderingContext2D.prototype,st=P.stroke,fi=P.fill,di=P.drawImage;const bad=[],widths=new Set(),caps=new Set(),dashes=new Set();
  const look=function(c,kind){const op=c.globalCompositeOperation;if(c.filter&&c.filter!=='none')bad.push('filter');if(c.shadowBlur>0)bad.push('shadow');
   if(op!=='source-over'&&op!=='destination-out')bad.push(op);if(kind==='i')bad.push('a picture scaled into the field');
   if(kind==='s'&&c.canvas.id==='avsf'&&op==='source-over'){widths.add(c.lineWidth);caps.add(c.lineCap);const d=c.getLineDash();if(d.length)dashes.add(d[0]);}};
  /* the whole scene is rebuilt and drawn under the watch, the contour layer included */
  P.stroke=function(){look(this,'s');return st.apply(this,arguments);};P.fill=function(){look(this,'f');return fi.apply(this,arguments);};
  P.drawImage=function(){if(this.canvas.id==='avsf')look(this,'i');return di.apply(this,arguments);};
  AVSF.off();AVSF.paint();await W8(500);if(typeof AVX!=='undefined')AVX.step(.05);P.stroke=st;P.fill=fi;P.drawImage=di;
  const o={bad:[...new Set(bad)],widths:[...widths],caps:[...caps],dashes:[...dashes],pulse:PULSE_LEN,blend:getComputedStyle(document.getElementById('avsf')).mixBlendMode,front:!!document.getElementById('avnf'),
   z:[+getComputedStyle(document.getElementById('avsf')).zIndex,+getComputedStyle(document.getElementById('iq')).zIndex],stat:AVX.stat};
  return o;});
 ok(!F.bad.length,'FLAT: no blur, glow, additive or screen drawing in the field, '+J(F.bad));
 ok(F.blend==='normal'&&!F.front&&F.z[0]<F.z[1],'FLAT: one plain canvas, behind the figure, and none in front, '+J([F.blend,F.front,F.z]));
 ok(F.widths.length>0&&F.widths.includes(1),'FLAT: the wires are 1 px, stroke widths on the canvas '+J(F.widths));
 ok(F.stat.loops>=8&&F.stat.loops<=18&&F.stat.loops%2===0&&F.stat.bands>=1&&F.stat.bands<=7,'FLAT: at most nine loops a side and one contour a seat band, '+J([F.stat.loops,F.stat.bands]));
 ok(J(F.caps)==='["round"]'&&J(F.dashes)===J([F.pulse]),'DASH: round caps and the Field\'s own dash, '+J([F.caps,F.dashes,F.pulse]));
 const M=await p.evaluate(async()=>{await goAv('Ana',{aura:false});const fl=AVX.flow;if(!fl||!fl.loops)return {none:true};
  AVX.step(.01);const c=document.getElementById('avsf'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data,W=c.width,H=c.height;
  const cx=Math.floor(fl.cx*AVX.geo.dpr);let lit=0,off=0,wide=0,run=0;
  for(let y=0;y<H;y++)for(let k=1;cx-k>=0&&cx+k<W;k++){const a=d[(y*W+cx-k)*4+3],c2=d[(y*W+cx+k)*4+3];if(a>20||c2>20){lit++;if(Math.abs(a-c2)>40)off++;}}
  /* thin: across the row at the figure's middle no run of lit pixels is wider than a line and its two soft edges */
  for(let y=Math.round(H*.5);y<Math.round(H*.5)+1;y++){for(let x=0;x<W;x++){if(d[(y*W+x)*4+3]>20){run++;wide=Math.max(wide,run);}else run=0;}}
  const V=torusField(computeSeen().seats.map(x=>x.weight),computeSeen().seats.map(x=>x.ig)).V;
  const h0=fl.heads.slice(),L=fl.loops.map(q=>q.L);const hash=()=>{const e=c.getContext('2d').getImageData(0,0,W,H).data;let h=0;for(let i=3;i<e.length;i+=4)if(e[i])h=(h*31+e[i]+i)|0;return h;};
  const s0=hash();AVX.step(.4);const s1=hash(),h1=AVX.flow.heads.slice();
  const want=.4*(16+68*Math.sqrt(Math.max(0,Math.min(1,V))));
  return {lit,off,wide,s0,s1,moved:h1.map((v,i)=>v-h0[i]),want,L,speed:AVX.flow.speed,V,n:AVX.flow.n,crown:[fl.yTop,AVX.geo.box.top],feet:[fl.yBot,AVX.geo.box.bottom],pair:fl.loops.length};});
 ok(!M.none&&M.lit>2000&&M.off/M.lit<.02,'MIRROR: left and right mirror each other, '+M.off+' of '+M.lit+' lit pairs differ');
 ok(!M.none&&M.wide<=4,'FLAT: no line is wider than its stroke and its soft edges, widest run '+M.wide+' px');
 ok(!M.none&&M.crown[0]<M.crown[1]&&M.feet[0]>M.feet[1],'FLAT: the loops leave above the crown and return below the feet, '+J([M.crown,M.feet]));
 ok(!M.none&&M.n===M.pair*2&&M.s0!==M.s1,'DASH: one dash a line, and it moves, '+J([M.n,M.s0,M.s1]));
 ok(!M.none&&M.moved.length>0&&M.moved.every((v,i)=>{const lap=M.L[i]+7,m=((v-M.want)%lap+lap)%lap;return Math.min(m,lap-m)<.01;}),
  'DASH: at the Field\'s speed for the engine\'s own V, '+J([M.speed,M.V]));

 console.log('=== STILL and COVER ===');
 const q=await open(true);
 const still=()=>q.evaluate(async()=>{const hash=()=>{const c=document.getElementById('avsf'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let h=0;for(let i=3;i<d.length;i+=4)if(d[i])h=(h*31+d[i]+i)|0;return h;};
  const a=hash();if(typeof AVX!=='undefined')for(let i=0;i<10;i++)AVX.step(.3);await W8(600);return {a,b:hash(),run:AVX.running,still:AVX.still,n:AVX.flow&&AVX.flow.n,lit:a};});
 await q.evaluate(()=>goAv('Ana'));
 const S=await still();
 ok(S.still===true&&!S.run&&S.n===0&&S.a===S.b&&S.a!==0,'STILL: under reduced motion a still picture, '+J(S));
 const Q=await p.evaluate(async()=>{document.body.classList.add('quiet');await goAv('Ana');const c=document.getElementById('avsf'),get=()=>c.toDataURL();const a=get();await W8(700);
  const o={same:a===get(),run:AVX.running,n:AVX.flow&&AVX.flow.n};document.body.classList.remove('quiet');return o;});
 ok(Q.same&&!Q.run&&Q.n===0,'STILL: and under Quiet, '+J(Q));
 /* the stage photographed with the field drawn and with it switched off */
 const shot=async lay=>{await q.evaluate(lay=>goAv('Ana',lay),lay);await q.mouse.move(1,1);await q.waitForTimeout(1200);
  const r=await q.evaluate(()=>{const s=document.getElementById('stage').getBoundingClientRect();return {x:s.x,y:s.y,width:s.width,height:s.height};});
  return {r,png:(await q.screenshot({clip:r})).toString('base64')};};
 const off=await shot({torus:false,aura:false}), on=await shot({torus:true,aura:true});
 const C=await q.evaluate(async([a,c,r])=>{const load=async s=>{const im=new Image();im.src='data:image/png;base64,'+s;await im.decode();const k=document.createElement('canvas');k.width=im.width;k.height=im.height;const g=k.getContext('2d');g.drawImage(im,0,0);return g.getImageData(0,0,k.width,k.height);};
  const A=await load(a),B=await load(c),W=A.width;const bm=BM.cv.getBoundingClientRect();
  const diff=(x,y)=>{const i=(y*W+x)*4;return Math.max(Math.abs(A.data[i]-B.data[i]),Math.abs(A.data[i+1]-B.data[i+1]),Math.abs(A.data[i+2]-B.data[i+2]));};
  let node=0,nodeBad=0,any=0;
  places().pts.forEach(q=>{const cx=bm.x-r.x+q.s[0],cy=bm.y-r.y+q.s[1],R=Math.ceil(q.r);for(let dy=-R;dy<=R;dy++)for(let dx=-R;dx<=R;dx++)if(dx*dx+dy*dy<=q.r*q.r){node++;if(diff(Math.round(cx+dx),Math.round(cy+dy))>1)nodeBad++;}});
  for(let y=0;y<A.height;y+=2)for(let x=0;x<W;x+=2)if(diff(x,y)>6)any++;
  const cv=document.getElementById('avsf'),g=cv.getContext('2d'),d=g.getImageData(0,0,cv.width,cv.height).data,G=AVX.geo;let inside=0;
  const t=document.createElement('canvas').getContext('2d');
  for(let y=0;y<cv.height;y+=3)for(let x=0;x<cv.width;x+=3)if(d[(y*cv.width+x)*4+3]>8&&t.isPointInPath(G.body,(x+.5)/G.dpr,(y+.5)/G.dpr))inside++;
  return {node,nodeBad,any,inside};},[off.png,on.png,on.r]);
 ok(C.any>2000,'COVER: the field does show when it is on, '+C.any+' pixels differ');
 ok(C.inside===0,'COVER: nothing of the field lies on the figure, '+C.inside);
 ok(C.node>500&&C.nodeBad===0,'COVER: field on or off, the points\' pixels are identical, '+C.nodeBad+' of '+C.node+' differ');
 console.log('=== SHARP and BADGES ===');
 const size=async(w,h,dpr,who)=>{const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:dpr});await ctx.addInitScript(require('./seed.js').FULL_SIGHT);
  const g=await ctx.newPage();g.on('pageerror',e=>errs.push(String(e.message)));await g.goto('file://'+FILE+'?dev=1');await g.waitForFunction(()=>document.body.classList.contains('booted'));
  const o={};
  for(const n of who){o[n]=await g.evaluate(async n=>{const W8=t=>new Promise(r=>setTimeout(r,t));loadP(PEOPLE.findIndex(x=>x.nm===n));AV.sub='becoming';AV.whole=true;AV.seat=null;AV.sig='';setTab(TAB.INTAKE);renderAvatar();await W8(2600);
    const c=document.getElementById('avsf'),cr=c.getBoundingClientRect(),d=atuDpr(2);
    const R=e=>{const q=e.getBoundingClientRect();return [q.left,q.top,q.right,q.bottom];};
    const list=[...document.querySelectorAll('#avbody .avbg-b')],rows=achRows();
    const seats=list.map(e=>e.dataset.avbadge);
    const badges=list.map(e=>{const t=rows.find(x=>x.id===e.dataset.id),seat=e.dataset.avbadge;
     return {r:R(e),state:e.dataset.state,real:t&&t.state,seat,at:t&&achBandOf(t),art:!!t&&BADGEART.has(t.id),
      won:rows.some(x=>x.id!=='seal:all'&&x.state==='earned'&&BADGEART.has(x.id)&&achBandOf(x)===seat),
      name:e.getAttribute('aria-label'),nm:t&&BADGEART.name(t.id),text:e.textContent.trim()};});
    const others=[...document.querySelectorAll('#stage button,#stage .avf-pt')].filter(e=>!e.classList.contains('avbg-b')&&e.getBoundingClientRect().width).map(R);
    return {px:[c.width,c.height],want:[Math.round(cr.width*d),Math.round(cr.height*d)],d,css:[cr.width,cr.height],
     seats,badges,others,fig:R(document.querySelector('#avbody .avb-fig')),stage:R(document.getElementById('stage'))};},n);}
  return {g,ctx,o};};
 const hit=(a,c)=>a[0]<c[2]-.5&&c[0]<a[2]-.5&&a[1]<c[3]-.5&&c[1]<a[3]-.5;
 for(const [w,h,dpr] of [[1920,1000,1],[1280,800,2],[390,844,2]]){
  const Z=await size(w,h,dpr,['Ana','You']),at=w+'x'+h;
  for(const n of ['Ana','You']){const o=Z.o[n],B=o.badges,t=n+' '+at+': ';
   ok(o.d===dpr&&Math.abs(o.px[0]-o.want[0])<=1&&Math.abs(o.px[1]-o.want[1])<=1,'SHARP: '+t+'canvas '+J(o.px)+' for css '+J(o.css)+' at density '+o.d);
   ok(J(o.seats)===J(['Crown','3rd Eye','Throat','Heart','Solar','Sacral','Root']),'BADGES: '+t+'seven, one a seat, crown to root, '+J(o.seats));
   ok(B.length===7&&B.every(q=>q.art&&q.at===q.seat&&q.state===q.real&&(q.state==='earned')===q.won),'BADGES: '+t+'lit exactly when Achievements says earned, '+J(B.map(q=>q.state)));
   ok(B.every(q=>q.name&&q.name===q.nm&&!q.text),'BADGES: '+t+'the name is the label and no word or number is printed');
   const bad=[];B.forEach((q,i)=>{B.forEach((r,j)=>{if(j>i&&hit(q.r,r.r))bad.push(q.seat+'/'+r.seat);});o.others.forEach(r=>{if(hit(q.r,r))bad.push(q.seat+' '+J(r.map(Math.round)));});
    if(q.r[0]<o.stage[0]-.5||q.r[2]>o.stage[2]+.5)bad.push(q.seat+' off the stage');});
   ok(!bad.length,'BADGES: '+t+'they overlap nothing, '+J(bad.slice(0,4)));
   /* CHANGED 31 December, owner ruling: the centre is the figure and its badges, centred together. The left edge of what
      is seen is the field, AVBG_FIELD of the figure's height out from its middle */
   if(w>720){const mid=(o.fig[0]+o.fig[2])/2,left=mid-.245*(o.fig[3]-o.fig[1]),right=Math.max(...B.map(q=>q.r[2])),off=(left+right)/2-(o.stage[0]+o.stage[2])/2;
    ok(Math.abs(off)<2&&B.every(q=>q.r[0]>mid)&&B.every((q,i)=>!i||q.r[1]>=B[i-1].r[3]),'BADGES: '+t+'the figure and its column centred on the stage, off by '+off.toFixed(1));}
   else ok(B.every((q,i)=>(!i||q.r[0]>=B[i-1].r[2])&&Math.abs(q.r[1]-B[0].r[1])<1&&q.r[1]>=o.fig[3]-1&&q.r[2]-q.r[0]>=44&&q.r[3]-q.r[1]>=44),'BADGES: '+t+'one row under the figure, 44 px to press');}
  const won=n=>Z.o[n].badges.filter(q=>q.state==='earned').length;
  ok(won('Ana')>0&&won('You')===0,'BADGES: '+at+': a person with some lit, an empty record with none, '+J([won('Ana'),won('You')]));
  if(await Z.g.$('#avbody .avbg-b[data-avbadge="Throat"]')){await Z.g.click('#avbody .avbg-b[data-avbadge="Throat"]');await Z.g.waitForTimeout(500);}
  ok(await Z.g.evaluate(()=>AV.seat==='Throat'&&!AV.whole),'BADGES: '+at+': pressing the Throat\'s badge picks the Throat');
  await Z.ctx.close();}
 ok(!errs.length,'no page error '+J(errs.slice(0,3)));
 await b.close();console.log('avwire: '+PASS+' passed, '+FAIL+' failed');process.exit(FAIL?1:0);
})().catch(e=>{console.error(e);process.exit(1);});
