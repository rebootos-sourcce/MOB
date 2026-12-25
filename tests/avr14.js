const {chromium}=require('playwright');const path=require('path');
/* ============================================================
   AVATAR R14, ITEM 1 (AU1): THE AURA BANDS ARE SHARES OF OPENNESS.
   node tests/avr14.js
   Real Chromium, from the repo root. ATUNED_FILE overrides source.html.
   One block for each item; this is block 1 (AU1). Block 2 (DR1, the daily
   reading, rules 317, 318 and 326) is held below the aura: Whole's Running
   page is a date for its title and four paragraphs, top down, the sky and the
   psycho-spiritual layer, how the seats and laws stack, the body and the
   fetters, one grounded action; 45 to 65 words each, every one carrying a name
   the engine reads (found here through the page's own lookups, not through the
   composer), no figure and no percent anywhere in the panel, fitting the plate
   at 1920 with no scroll, a different profile reading differently.
   Block 1 follows. Rules 326 and 327: a band is its
   seat's share of openness, o = 1 - resistance, p = o / sum(o), thickness
   T x p with T = 12 x the aura's level, the weakest seat innermost, no minimum
   width, a seat with no data no band, an unread profile no aura. Sofia comes
   out near equal (13.8 to 14.6 percent) and that is held as the true answer.

   Held headless (the engine functions, through the page) and on Sofia's stage
   at 1920 by 1080 and 1440 by 900:
     the maths   two seats at resistance .8 and .2 read .2 and .8, seven seats
                 sum to 1, all closed is no aura, an unknown seat has no band
                 and is never 0, a single dominant seat gets its exact share
                 with no floor, a tie runs the lower seat outside
     the engine  aura.weights and aura.level are untouched, and the stage read
                 carries bandStack of the seat resistances
     the edges   one band per seat with data, thickness = share x T x the
                 figure's unit, the weakest innermost, the bands touching
     the pixels  a row across the outer thigh read off the canvas: colours in
                 order and each wide enough run as wide as its thickness; the
                 dark Crown is drawn, dim
     the stage   one aura (the old ring is hidden), the canvas under the figure,
                 no press taken, gone off the Avatar
   ============================================================ */
const FILE=process.env.ATUNED_FILE||path.resolve('source.html');
let PASS=0,FAIL=0;const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};
const booted=async p=>{try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:20000});}catch(e){}};
const wait=t=>new Promise(r=>setTimeout(r,t));
const near=(a,b,t)=>Math.abs(a-b)<=t;
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 require('./net.js').guardBrowser(b);
 for(const [W,H] of [[1920,1080],[1440,900]]){
  console.log('\n=== '+W+' by '+H+' ===');
  const ctx=await b.newContext({viewport:{width:W,height:H}});
  await ctx.addInitScript(require('./seed.js').FULL_SIGHT);
  const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e.message)));
  await p.goto('file://'+FILE+'?dev=1'); await booted(p); await wait(300);
  const R=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t));
   loadP(1); AV.sub='becoming'; AV.whole=true; AV.seat=null; AV.face='story'; AV.railOpen={}; AV.sig='';
   setTab(TAB.INTAKE); renderAvatar(); await w(1500);
   const L=AVSF.last, cv=document.getElementById('avsf'), st=document.getElementById('stage');
   const r=computeSeen(), au=auricField(r).aura, sr=stageRead(r);
   const out={L:L&&{edges:L.edges,scale:L.scale,dpr:L.dpr,unit:L.unit,T:L.T,level:L.level,shares:L.shares,lit:L.lit},
    au:{w:au.weights,level:au.level}, bs:sr.bands, res:r.seats.map(s=>s.weight), unit:AVSF.UNIT,
    old:getComputedStyle(document.querySelector('#stage .avf-aura')).display,
    cv:!!cv, cvIn:!!(cv&&st.contains(cv)), cvPE:cv&&getComputedStyle(cv).pointerEvents,
    cvBefore:!!(cv&&document.getElementById('iq')&&(cv.compareDocumentPosition(document.getElementById('iq'))&4))};
   /* the maths, headless, through the page's own engine */
   const t2=bandShares([.8,.2,null,null,null,null,null]);
   const dom=bandStack([.99,.99,.99,0,.99,.99,.99],.9), eq=bandStack([.3,.3,.3,.3,.3,.3,.3],1);
   out.m={two:t2.share.slice(0,2), twoUnk:t2.unknown, twoNull:t2.share.slice(2).every(x=>x===null), twoSum:t2.sum,
    sum7:bandShares([.1,.2,.3,.4,.5,.6,.7]).share.reduce((a,x)=>a+x,0),
    none:bandStack([1,1,1,1,1,1,1],.9).insideOut.length, noneFlag:bandShares([1,1,1,1,1,1,1]).none,
    unkStack:bandStack([.2,.3,null,.1,.4,.5,.6],.9).insideOut.map(e=>e.k),
    domMax:dom.insideOut.map(e=>e.t), domT:dom.T, eqOrder:eq.insideOut.map(e=>e.k), eqT:eq.insideOut.map(e=>e.t),
    tStack:bandStack([.2,.8,.5,.5,.5,.5,.5],.5).T, level0:bandStack([.2,.3,.4,.5,.6,.7,.8],0).insideOut.map(e=>e.t),
    names:[typeof BAND_MODEL,typeof BAND_T_PER_LEVEL,typeof bandShares,typeof bandStack]};
   /* wait for the draw: a slow frame makes the governor build the aura afresh (govern, ui/avstagefx.js), and its layers are empty
      until the next frame. Nothing is awaited between here and the reads, and an aura that never draws still fails them */
   for(let i=0;i<200&&!(AVX.aur&&AVX.aur.fr>0);i++)await w(50);
   if(cv&&L){
    /* CHANGED 22 December, owner ruling: round 3 torus and Aura E. The aura is the iridescent edge and its volumetric shells (AVX), so the row is read for an edge that hugs the outline
       and shells that fade out, and the colour check is against the real weight blend, recomputed here from auricField's own weights. */
    const path=st.querySelector('svg.bm-ps .pm-vec path'), m=path.getScreenCTM(), sb=st.getBoundingClientRect();
    const y=Math.round((m.f+70*m.d-sb.top)*L.dpr), X=cv.getContext('2d'), row=X.getImageData(0,y,cv.width,1).data;
    const sil=new Path2D(); sil.addPath(new Path2D(path.getAttribute('d')),new DOMMatrix([m.a*L.dpr,m.b*L.dpr,m.c*L.dpr,m.d*L.dpr,(m.e-sb.left)*L.dpr,(m.f-sb.top)*L.dpr]));
    let xs=-1; for(let x=0;x<cv.width/2;x++){if(X.isPointInPath(sil,x+.5,y+.5)){xs=x;break;}}
    /* read off the aura's own layers, the edge at device pixels and the shells, so the torus's lines never stand in for them */
    const G0=AVX.geo, crp=G0.crop, A0=AVX.aur, R2=AURA_R*AVX.GAIN_REACH*G0.k*L.dpr;
    const al=(Bf,Gg,xd)=>{const wx=Math.round((xd/L.dpr-crp.x)*Gg.sx), wy=Math.round((y/L.dpr-crp.y)*Gg.sy); if(wx<0||wy<0||wx>=Gg.WW||wy>=Gg.WH)return 0; return Bf.d[(wy*Gg.WW+wx)*4+3];};
    let lit=0, peakA=0, peakX=xs, xo=xs;
    for(let x=xs-1;x>=Math.max(0,xs-Math.round(R2*1.3));x--){const ae=al(A0.we,A0.ge,x), as=al(A0.ws,A0.gs,x), a=Math.max(ae,as); if(a>=10){lit++; xo=x;} if(ae>peakA){peakA=ae;peakX=x;}}
    /* the fade: alpha in the outermost fifth of the reach is under the peak */
    let far=0; for(let x=Math.max(0,Math.round(xs-R2*.95));x<Math.round(xs-R2*.8);x++)far=Math.max(far,al(A0.ws,A0.gs,x));
    out.edge={lit,peak:xs-peakX,peakA,far,extent:xs-xo,reach:R2};
    const ke=AVX.aur.ks, ry=(sb.top+y/L.dpr-AVX.geo.sr.top-AVX.geo.cy)/AVX.geo.k, SY=CHAR_SEAT_Y, w=auricField(computeSeen()).aura.weights;
    let ri=0,bd=1e9; for(let r=0;r<ke.geo.WH;r++){const d=Math.abs(ke.geo.rowY[r]-ry); if(d<bd){bd=d;ri=r;}}
    let sw=0,cr=0,cg=0,cb=0; for(let q=0;q<7;q++){const g=Math.exp(-.5*Math.pow((ke.geo.rowY[ri]-SY[q])/.27,2)), wk=w[q]*(.28+3.2*g), c=parseInt(PAL_FIELD[AVSF.ORDER[q]].slice(1),16); sw+=wk; cr+=wk*(c>>16); cg+=wk*(c>>8&255); cb+=wk*(c&255);}
    out.blend=[ke.colRow[ri*3],ke.colRow[ri*3+1],ke.colRow[ri*3+2]]; out.blend0=[cr/sw,cg/sw,cb/sw];
    const rowOf=k=>{let q=0,b=1e9; for(let r=0;r<ke.geo.WH;r++){const d=Math.abs(ke.geo.rowY[r]-SY[k]); if(d<b){b=d;q=r;}} return q;};
    out.crownW=w[6]; out.crownBoost=ke.boost[rowOf(6)]; out.throatBoost=ke.boost[rowOf(4)]; out.alphaRoot=ke.boost[rowOf(0)]; out.alphaCrown=ke.boost[rowOf(6)];
   }
   AVSF.off(); out.afterOff=!!document.getElementById('avsf'); out.oldBack=getComputedStyle(document.querySelector('#stage .avf-aura')).display;
   setTab(TAB.FIELD); await w(300); out.offTab=!!document.getElementById('avsf');
   return out;});
  const L=R.L, E=L&&L.edges||[], M=R.m;
  /* the maths */
  ok(M.names.join()==='number,number,function,function','bandShares, bandStack, BAND_MODEL and BAND_T_PER_LEVEL exist in the engine, '+M.names.join());
  ok(near(M.two[0],.2,1e-12)&&near(M.two[1],.8,1e-12),'two seats at resistance .8 and .2 read shares .2 and .8, '+M.two.join());
  ok(near(M.sum7,1,1e-12),'seven seats sum to one, '+M.sum7);
  ok(M.none===0&&M.noneFlag===true,'all closed is no aura, no bands');
  ok(M.twoUnk===5&&M.twoNull&&near(M.twoSum,1,1e-12),'a seat with no data has no share and is never read as 0, the shares run over the seats known');
  ok(M.unkStack.join()==='6,5,4,1,0,3','a stack with one seat unknown has six bands and not the unknown one, weakest first, '+M.unkStack.join());
  ok(M.domMax.length===7&&near(Math.max(...M.domMax),M.domT/1.06,1e-9)&&near(Math.min(...M.domMax),M.domT*.01/1.06,1e-9),'a single dominant seat is drawn at its exact share and the thin ones at theirs, with no floor, thinnest '+Math.min(...M.domMax).toFixed(4));
  ok(M.eqOrder.join()==='6,5,4,3,2,1,0'&&M.eqT.every(t=>near(t,12/7,1e-9)),'equal seats are equal bands, the lower seat outside and the Crown innermost, '+M.eqOrder.join());
  ok(near(M.tStack,6,1e-12)&&M.level0.length===7&&M.level0.every(t=>t===0),'T is 12 times the level, '+M.tStack+', and level 0 is thickness 0');
  /* the engine, untouched and read */
  ok(R.au.w.length===7&&near(R.au.w.reduce((a,x)=>a+x,0),1,1e-12)&&R.au.w[6]===0&&R.au.level>0.9&&R.au.level<0.93,'aura.weights and aura.level are as they were: Sofia\'s Crown 0, level '+R.au.level.toFixed(4));
  ok(R.bs.insideOut.length===7&&near(R.bs.T,12*R.au.level,1e-12),'the stage read carries bandStack over the seven seats, T = 12 x level');
  const sh=R.bs.insideOut.map(e=>e.share), mn=Math.min(...sh), mx=Math.max(...sh);
  ok(near(mn,.138,.0015)&&near(mx,.146,.0015),'Sofia comes out near equal, '+(mn*100).toFixed(1)+' to '+(mx*100).toFixed(1)+' percent, and ships as it is');
  const o=R.res.map(v=>1-v), so=o.reduce((a,x)=>a+x,0);
  ok(R.bs.insideOut.every(e=>near(e.share,o[e.k]/so,1e-12)),'each share is (1 - resistance) over the sum, read off the seven seat weights');
  ok(R.bs.insideOut.every((e,i)=>i===0||o[R.bs.insideOut[i-1].k]<=o[e.k]),'weakest innermost');
  /* the edges as painted */
  ok(!!L&&E.length===7,'seven bands are painted on Sofia, the dark Crown with the rest, '+E.length);
  ok(E.every((e,i)=>e.k===R.bs.insideOut[i].k&&near(e.t,R.bs.insideOut[i].t*R.unit,1e-9)),'each painted band is its share times T in the figure\'s unit');
  ok(E.length&&E[0].c0===0&&E.every((e,i)=>i===0||near(e.c0,E[i-1].c,1e-12)),'the bands touch, from the body out');
  ok(E.length&&near(E.reduce((a,e)=>a+e.t,0),12*R.au.level*R.unit,1e-9),'together they are T deep, '+(E.reduce((a,e)=>a+e.t,0)).toFixed(3));
  const wide=E.slice().reverse().filter(e=>e.t*L.scale*L.dpr>=2.5);
  const runs=R.runs||[];
  /* CHANGED 22 December, owner ruling: round 3 torus and Aura E: the painted aura is the iridescent edge and its shells, not five outlines. The pixel row reads light that starts at the outline, peaks within 14 px of it and fades out. */
  ok(R.edge&&R.edge.lit>=20&&R.edge.peak>=0&&R.edge.peak<=14*R.L.dpr&&R.edge.far<R.edge.peakA,'the pixel row reads an edge and its shells, '+JSON.stringify(R.edge));
  /* CHANGED 22 December, owner ruling: round 3 torus and Aura E: the colour of the shells at the row is the real weights' blend at that height (auricField's weights over the seats' own gaussians), recomputed here independently of the drawing. */
  ok(R.blend&&R.blend.every((v,i)=>near(v,R.blend0[i],1.5)),'the shell colour at the row is the real weight blend, '+JSON.stringify([R.blend,R.blend0]));
  /* CHANGED 22 December, owner ruling: round 3 torus and Aura E: the whole run is the aura reach times the art gain deep, not the bands' T (the bands' depth is still the engine's and is asserted above). */
  ok(R.edge&&R.edge.extent>=R.edge.reach*.55&&R.edge.extent<=R.edge.reach*1.15,'the whole run is the aura reach deep in pixels, '+(R.edge&&R.edge.extent)+' of '+(R.edge&&R.edge.reach.toFixed(1)));
  /* CHANGED 22 December, owner ruling: round 3 torus and Aura E: the dark Crown has no weight, so the field's light at its height (the boost the real weights give) is less than at the Throat, the dominant seat. */
  ok(R.crownW===0&&R.crownBoost<R.throatBoost,'the dark Crown has no weight and the aura is dimmer at its height than at the Throat, '+R.crownBoost.toFixed(3)+' against '+R.throatBoost.toFixed(3));
  ok(R.old==='none'&&R.oldBack!=='none','one aura: the old ring is hidden while the bands draw and back when they go');
  ok(R.cv&&R.cvIn&&R.cvPE==='none'&&R.cvBefore,'the canvas is in the stage, under the figure, and takes no press');
  ok(!R.afterOff&&!R.offTab,'and it is gone when told off and off the Avatar');
  ok(errs.length===0,'no page error, '+errs.join(' | '));
  await ctx.close();}
 /* ---- BLOCK 2, DR1: THE DAILY READING ---- */

 {const ctx=await b.newContext({viewport:{width:1920,height:1080}});
  await ctx.addInitScript(require('./seed.js').FULL_SIGHT);
  const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e.message)));
  await p.goto('file://'+FILE+'?dev=1'); await booted(p); await wait(300);
  console.log('\n=== DR1, the daily reading, 1920 by 1080 ===');
  const rd=async i=>p.evaluate(async i=>{const w=t=>new Promise(r=>setTimeout(r,t));
   loadP(i); AV.sub='becoming'; AV.whole=true; AV.seat=null; AV.face='story'; AV.railOpen={}; AV.sig=''; AVS.pg=0;
   setTab(TAB.INTAKE); renderAvatar(); await w(400);
   const q=s=>[...document.querySelectorAll(s)], tx=e=>e.textContent.replace(/\s+/g,' ').trim();
   const r=computeSeen(), N=n=>String(n||'').toLowerCase();
   const top=avsLoud(r), root=(DOMAINS[S.doms[0]]||{}).r, arch=(ARCH[r.pi]||{}).nm;
   const lf=top?leaves(top).filter(n=>n&&n.i!=null&&n.cf).sort((a,b)=>Math.max(b.sq||0,b.jq||0)-Math.max(a.sq||0,a.jq||0))[0]:null;
   const held=W.filter(n=>n.sq>=4).sort((a,b)=>b.sq-a.sq)[0];
   const sr=seatRows().filter(x=>x.ig!=null).sort((a,b)=>a.ig-b.ig);
   const seatNm=b=>AV_OF[b]?AV_OF[b].nm:b;
   const rc=r.darkB?ritFor({darkB:r.darkB,DQ:r.DQ}):null;
   const dn=new Date(), today=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][dn.getDay()]+' '+dn.getDate()+' '+['January','February','March','April','May','June','July','August','September','October','November','December'][dn.getMonth()];
   const rdEl=document.getElementById('insrd'), pg=document.getElementById('inspgw');
   const ps=q('#insight .avs-rd>.avs-p:not(.avs-close)');
   return {who:PEOPLE[i].nm,today,title:tx(q('#insight .avs-nm')[0]),
    paras:ps.map(tx),days:ps.map(e=>e.dataset.day),src:ps.map(e=>e.dataset.src),icons:q('#insight .avs-rd>.avs-p svg, #insight .avs-rd>.avs-p img').length,
    layers:avsRead(avState()).pages.map(x=>({k:x.k,t:x.paras.map(h=>{const d=document.createElement('div');d.innerHTML=h;return d.textContent;}).join(' ')})),close:q('#insight .avs-close').length,
    panel:q('#insight .avs-rd').map(tx).join(' '),
    names:{sky:[root,arch].filter(Boolean),stack:[top&&top.nm,r.weakL&&r.weakL.nm].filter(Boolean),
     body:held?[insNoun(held.cf)]:(lf?[insNoun(lf.cf)]:[]),action:[rc&&rc.called&&rc.called.nm, r.darkB&&seatNm(r.darkB)].filter(Boolean),
     weak:sr.length>1?seatNm(sr[0].seat):null,strong:sr.length>1?seatNm(sr[sr.length-1].seat):null},
    fit:{sh:rdEl.scrollHeight,ch:rdEl.clientHeight,lastBottom:ps.length?ps[ps.length-1].getBoundingClientRect().bottom:0,
     closeBottom:q('#insight .avs-close').length?q('#insight .avs-close')[0].getBoundingClientRect().bottom:0,pagerTop:pg?pg.getBoundingClientRect().top:0,pg:!!pg}};},i);
  const words=t=>t.split(/\s+/).filter(Boolean).length;
  const S1=await rd(1), S5=await rd(5), S9=await rd(9);
  [S1,S5].forEach(x=>{
   ok(x.title===x.today,x.who+': the title is today\'s date, '+x.title);
   /* CHANGED 25 December, owner ruling ("born under a Pisces sun with the Aquarius rising... I have no fucking clues what
      you're talking about... peeling back the onion layers... not through the celestial lens"): page one is the person, and
      the names, the body and the sky each stand on their own later layer. Everything the four paragraphs named is still
      asserted here, on the layer that explains it. */
   const L=k=>(x.layers.find(l=>l.k===k)||{t:''}).t;
   ok(x.days.join()==='you,ask,action',x.who+': the person, one question, one thing to do, '+x.days.join());
   ok(x.layers.map(l=>l.k).join()==='running,works,name,side,wide,sky',x.who+': six layers, the person first and the birth sky last, '+x.layers.map(l=>l.k).join());
   ok(x.paras.length===3&&words(x.paras[0])>=20&&words(x.paras[0])<=70,x.who+': the first paragraph is a short one, '+x.paras.map(words).join(','));
   ok(!/\b(Born under|rising|sun in|archetype|saboteur|complex|fetter|axis|blueprint)\b/i.test(L('running')+L('works'))&&x.names.sky.concat(x.names.stack.slice(0,1)).every(n=>(L('running')+L('works')).indexOf(n)<0),x.who+': and the first two layers hold no sign, root, archetype, pattern name or term');
   ok(x.src.every(s=>s&&s.length>5),x.who+': each names the engine reads it came from, '+x.src.join(' | '));
   const has=(t,n)=>t.toLowerCase().indexOf(String(n).toLowerCase())>=0;
   ok(x.names.sky.length===2&&x.names.sky.every(n=>has(L('sky'),n)),x.who+': the last layer carries the running root and archetype, '+x.names.sky.join(','));
   ok(x.names.stack.length>=1&&x.names.stack.every(n=>has(L('wide')+L('name'),n)),x.who+': the bigger picture carries the loudest pattern and the law furthest shut, '+x.names.stack.join(','));
   ok(x.names.weak&&has(L('wide'),x.names.weak)&&has(L('wide'),x.names.strong),x.who+': and names the weakest and strongest point, '+x.names.weak+' / '+x.names.strong);
   ok(x.names.body.length===1&&has(L('wide'),x.names.body[0])&&!/reaches the body|\b(sits|stops) at the\b/i.test(x.layers.map(l=>l.t).join(' ')),x.who+': and names the feeling the engine reads strongest, and never where it sits (CHANGED 25 December), '+x.names.body.join());
   ok(x.names.action.length===2&&has(x.paras[2],x.names.action[0]),x.who+': the first layer ends on the practice the engine calls for, '+x.names.action.join(','));
   ok(!/\d|%/.test(x.paras.join(' ')+' '+x.panel),x.who+': no figure and no percent in the reading');
   ok(x.icons===0,x.who+': no icon in the reading, '+x.icons);
   ok(!/\u2014/.test(x.panel),x.who+': no em dash');
   ok(x.fit.sh<=x.fit.ch+1&&x.close===0&&x.fit.lastBottom<=x.fit.pagerTop-2&&x.fit.pg,x.who+': it fits the plate at 1920 with no scroll and clears the pager dots, '+JSON.stringify(x.fit));});
  ok(S1.paras.join('|')!==S5.paras.join('|')&&S5.paras.join('|')!==S9.paras.join('|')&&S1.paras.join('|')!==S9.paras.join('|'),'three profiles read three different readings');
  ok(S9.days.length>=2,'a profile with less to read still stands on what the engine has: '+S9.who+' '+S9.days.join());
  console.log('  Sofia: '+S1.title+'\n    '+S1.paras.join('\n    ')); console.log('  Derek:\n    '+S5.paras.join('\n    '));
  ok(errs.length===0,'no page error, '+errs.join(' | '));
  await ctx.close();}

 /* ---- BLOCK 3, RL1: THE RAIL, THE RING AND THE HZ (rule 328) ---- */
 {const ctx=await b.newContext({viewport:{width:1920,height:1080}});
  await ctx.addInitScript(require('./seed.js').FULL_SIGHT);
  const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e.message)));
  await p.goto('file://'+FILE+'?dev=1'); await booted(p); await wait(300);
  console.log('\n=== RL1, the rail, the ring and the Hz, 1920 by 1080 ===');
  /* THE WAITING RINGS BEAT THREE TIMES, REST DRAWN, AND HOLD STILL UNDER REDUCED MOTION */
  const beat=()=>p.evaluate(()=>[document.querySelector('#avrail [data-avtile="questions"]'),document.getElementById('sumhello')].map(e=>{const c=getComputedStyle(e,'::after');return [c.animationName,c.animationIterationCount,c.opacity,c.borderTopWidth];}));
  await p.evaluate(()=>{loadP(0); window.keptAv=CURP.avatar; CURP.avatar=Object.assign(avatarBlank(),{description:'Someone calm'}); AV.sub='becoming'; AV.whole=true; AV.seat=null; AV.face='story'; AV.sig=''; setTab(TAB.INTAKE); renderAvatar();}); await wait(300);
  const B1=await beat(); await wait(7800);
  const still=await p.evaluate(()=>document.getAnimations().filter(a=>a.animationName==='avqpulse'&&a.playState==='running').length), B2=await beat();
  await p.evaluate(()=>renderAvatar()); await wait(200);
  const again=await p.evaluate(()=>document.getAnimations().filter(a=>a.animationName==='avqpulse'&&a.playState==='running').length);
  ok(B1.every(x=>x[0]==='avqpulse'&&x[1]==='3')&&still===0&&again===0&&B2.every(x=>x[2]==='1'&&x[3]==='2px'),'a waiting ring beats three times, rests drawn, and a repaint does not start it again, '+JSON.stringify([B1,still,again,B2]));
  await p.emulateMedia({reducedMotion:'reduce'}); const B3=await beat(); await p.emulateMedia({reducedMotion:null}); await p.evaluate(()=>{CURP.avatar=window.keptAv;});
  ok(B3.every(x=>x[0]==='none'&&x[3]==='2px'),'and under reduced motion both hold still, still drawn, '+JSON.stringify(B3));
  const R=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t));
   loadP(1); AV.sub='becoming'; AV.whole=true; AV.seat=null; AV.face='story'; AV.railOpen={}; AV.sig=''; AVS.pg=0;
   setTab(TAB.INTAKE); renderAvatar(); await w(500);
   const tl=()=>[...document.querySelectorAll('#avrail .avr-tile')], ring=e=>{const c=getComputedStyle(e,'::after');return [c.animationName,c.borderTopColor,c.borderTopWidth].join('|');};
   const q=()=>document.querySelector('#avrail [data-avtile="questions"]'), pill=()=>document.getElementById('sumhello');
   const o={who:PEOPLE[0].nm,names:tl().map(e=>e.textContent.trim()),sizes:tl().map(e=>{const r=e.getBoundingClientRect();return [Math.round(r.width),Math.round(r.height)];}),
    pressed:tl().map(e=>e.getAttribute('aria-pressed')),who1:CURP.name};
   /* CHANGED 25 December: the ring is read off the saved record, so it is looked at on the person's own profile, half set up and then finished */
   loadP(0); FT_ORDER.forEach(k=>ftAbandon(CURP.id,k)); const kept=CURP.avatar;
   CURP.avatar=Object.assign(avatarBlank(),{description:'Someone calm'}); AV.sig=''; renderAvatar(); await w(250);
   o.waiting=avqUnset(); o.ringT=ring(q()); o.ringP=ring(pill());
   CURP.avatar.shedDescription='The one who panics'; AV.sig=''; renderAvatar(); await w(250);
   o.goneWait=avqUnset(); o.goneT=ring(q()); o.goneP=ring(pill()); o.goneAttr=[q().dataset.avq||'',pill().dataset.avq||''];
   CURP.avatar=kept; FT_ORDER.forEach(k=>ftPut(CURP.id,k,null)); loadP(1); AV.sig=''; renderAvatar(); await w(250);
   const hz=document.getElementById('avhz'), pr=pill().getBoundingClientRect(), rp=document.getElementById('rpanel').getBoundingClientRect();
   const a=ahsNow(); o.hzTxt=hz&&hz.textContent.trim(); o.hzReal=a&&Math.round(a.hz);
   if(hz){const r=hz.getBoundingClientRect(); o.hz={right:rp.right-r.right,top:r.top-rp.top,midY:r.top+r.height/2,pillMidY:pr.top+pr.height/2,left:r.left,pillLeft:pr.left,pillRight:pr.right,vis:r.width>0&&r.height>0};}
   /* a seat, then Avatar returns to Whole */
   document.querySelector('#avrail [data-avrow=Throat]').click(); await w(250);
   o.seatOn={seat:AV.seat,whole:AV.whole,first:tl()[0].getAttribute('aria-pressed')};
   tl()[0].click(); await w(300);
   o.back={seat:AV.seat,whole:AV.whole,first:tl()[0].getAttribute('aria-pressed'),title:(document.querySelector('#insight .avs-nm')||{}).textContent};
   return o;});
  const nonePulse=x=>x.split('|')[0]!=='avqpulse';
  ok(R.names.join()==='Avatar,Boundary,Refine CQ','the rail starts Avatar, Boundary, Refine CQ, '+R.names.join());
  ok(R.sizes.every(z=>z[1]>=44&&z[0]>=44),'each tile is a 44 pixel target, '+JSON.stringify(R.sizes));
  ok(R.pressed.join()==='true,false,false','at rest on Whole the Avatar tile is the one on, '+R.pressed.join());
  ok(R.seatOn.seat==='Throat'&&R.seatOn.whole===false&&R.seatOn.first==='false','a seat pressed leaves the Avatar tile off, '+JSON.stringify(R.seatOn));
  ok(R.back.whole===true&&R.back.seat===null&&R.back.first==='true','the Avatar tile returns to Whole from a seat, '+JSON.stringify(R.back));
  ok(R.waiting===true&&R.ringT==='avqpulse|rgb(209, 71, 67)|2px','an avatar half set up: the Refine CQ tile carries the pulsing red ring, '+R.ringT);
  ok(R.ringP==='avqpulse|rgb(209, 71, 67)|2px','and the SeaQ pill carries it too, '+R.ringP);
  ok(R.goneWait===false&&nonePulse(R.goneT)&&nonePulse(R.goneP)&&R.goneAttr.join()===',','set up: neither the tile nor the pill carries it, '+JSON.stringify([R.goneWait,R.goneT,R.goneP,R.goneAttr]));
  ok(R.hzReal>0&&R.hzTxt===R.hzReal+' Hz','the upper-right text is the real chord, Math.round of ahsNow(), '+R.who+' '+R.hzTxt+' vs '+R.hzReal);
  ok(R.hz&&R.hz.vis&&R.hz.left>=R.hz.pillLeft-400&&R.hz.top<90&&Math.abs(R.hz.midY-R.hz.pillMidY)<60&&R.hz.right<80,'it sits in the upper right of the plate, '+JSON.stringify(R.hz));
  ok(errs.length===0,'no page error, '+errs.join(' | '));
  await ctx.close();}
 /* ============================================================
    BLOCK 4, ITEM EN1 (rule 320): ENERGY AND AURIC MOVE TO THE AVATAR'S RAIL, OFF THE BODY. 1920 by 1080, Sofia, full sight.
    The rail holds an Energy and an Auric switch under a pinstripe, both pressed until switched off, each driving its stage
    layer (the lens's torus scene, the aura bands of AVSF); the Energy body is the small switch under Energy and starts off.
    The Body's views row holds Nerve paths alone and BMOVL has no ebody, aura or torus.
    ============================================================ */
 {console.log('\n=== block 4, EN1, 1920 by 1080 ===');
  const ctx=await b.newContext({viewport:{width:1920,height:1080}});
  await ctx.addInitScript(require('./seed.js').FULL_SIGHT);
  const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e.message)));
  await p.goto('file://'+FILE+'?dev=1'); await booted(p); await wait(300);
  const E=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t));
   try{localStorage.removeItem('atuned-avatar-layers-2');}catch(e){}
   AVF.ov=null; loadP(1); AV.sub='becoming'; AV.whole=true; AV.seat=null; AV.face='story'; AV.railOpen={}; AV.sig='';
   setTab(TAB.INTAKE); renderAvatar(); await w(1800);
   const R=e=>{if(!e)return {x:0,y:0,w:0,h:0,b:0};const r=e.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height,b:r.bottom};};
   const rail=document.getElementById('avrail'), q=k=>rail.querySelector('[data-avlay="'+k+'"]');
   const info=k=>{const e=q(k);return e?{t:e.textContent.trim(),p:e.getAttribute('aria-pressed'),tag:e.tagName,r:R(e)}:null;};
   const o={tor:info('torus')||{t:'',p:null,tag:'',r:R(null)},aur:info('aura')||{t:'',p:null,tag:'',r:R(null)},eb:info('ebody')||{t:'',p:null,tag:'',r:R(null)},all:[...rail.querySelectorAll('[data-avlay]')].map(e=>e.getAttribute('data-avlay'))};
   const tiles=R(rail.querySelector('.avr-tiles')), lays=R(rail.querySelector('.avr-lays')), seats=R(rail.querySelector('.avr-seats'));
   o.order=[tiles.b<=lays.y+1, lays.b<=seats.y+1];
   o.pin=rail.querySelector('.avr-lays')?getComputedStyle(rail.querySelector('.avr-lays')).borderTopWidth:'none';
   /* CHANGED 22 December, owner ruling: round 3 torus and Aura E: the aura (AVX.aur) and the torus (AVX.tor) are the round 3 drawing; #avsf stays up to carry the far half of the torus */
   const state=()=>({bands:!!AVX.aur,sc:!!AVF.sc,tor:!!AVX.tor,cloud:!!(AVF.sc&&AVF.sc.ov&&AVF.sc.ov.cloud),want:avFigWant().join()});
   o.s0=state();
   if(q('aura'))q('aura').click(); await w(500); o.aurOff={s:state(),p:q('aura')?q('aura').getAttribute('aria-pressed'):null};
   if(q('aura'))q('aura').click(); await w(900); o.aurOn={s:state(),p:q('aura')?q('aura').getAttribute('aria-pressed'):null};
   if(q('torus'))q('torus').click(); await w(500); o.torOff={s:state(),p:q('torus')?q('torus').getAttribute('aria-pressed'):null};
   if(q('torus'))q('torus').click(); await w(900); o.torOn={s:state(),p:q('torus')?q('torus').getAttribute('aria-pressed'):null};
   if(q('ebody'))q('ebody').click(); await w(600); o.ebOn={s:state(),p:q('ebody')?q('ebody').getAttribute('aria-pressed'):null};
   if(q('ebody'))q('ebody').click(); await w(300);
   /* the Body page */
   setTab(TAB.ENERGY); render(); await w(1800);
   o.body={views:[...document.querySelectorAll('#bmview .fb-b')].map(e=>e.querySelector('.fb-nm').textContent.trim()),gone:['ebody','aura','torus'].map(k=>typeof BMOVL[k]),soon:document.querySelectorAll('#bmlrail [data-bmsoon]').length};
   return o;});
  ok(E.tor&&E.aur&&E.eb&&E.tor.tag==='BUTTON'&&E.aur.tag==='BUTTON'&&E.eb.tag==='BUTTON','EN1: the Avatar rail has Energy, Auric and Energy body as buttons, '+JSON.stringify(E.all));
  ok(E.tor.t==='Energy'&&E.aur.t==='Auric'&&E.eb.t==='Energy body','EN1: they read Energy, Auric and Energy body, '+JSON.stringify([E.tor.t,E.aur.t,E.eb.t]));
  ok(E.tor.p==='true'&&E.aur.p==='true','EN1: Energy and Auric are pressed by default, aria-pressed '+E.tor.p+' and '+E.aur.p);
  ok(E.eb.p==='false','EN1: the Energy body starts off, '+E.eb.p);
  ok(E.order.every(Boolean)&&E.pin==='1px','EN1: the layers stand under the rail head and over the seats, under a one pixel pinstripe, '+JSON.stringify([E.order,E.pin]));
  ok(E.tor.r.h>=44&&E.aur.r.h>=44&&E.eb.r.h>=44&&E.tor.r.w>=44,'EN1: every switch is a 44 target, '+JSON.stringify([E.tor.r.h,E.aur.r.h,E.eb.r.h]));
  /* CHANGED 21 December, owner ruling: Avatar batch A. "Energy, org, energy body in the left-hand menu. Put them all in the same row." The Energy body is no longer the small switch under Energy: the three share one row (tests/avatarbatch.js holds the segmented row in full). */
  ok(near(E.eb.r.y,E.tor.r.y,1)&&near(E.aur.r.y,E.tor.r.y,1)&&E.tor.r.x<E.aur.r.x&&E.aur.r.x<E.eb.r.x,'EN1: Energy, Auric and Energy body stand in one row, '+JSON.stringify([E.eb.r,E.tor.r]));
  ok(E.s0.bands&&E.s0.tor&&E.s0.want.indexOf('torus')>=0,'EN1: at rest the stage draws the aura bands and the torus, '+JSON.stringify(E.s0));
  ok(E.aurOff.p==='false'&&!E.aurOff.s.bands&&E.aurOff.s.tor,'EN1: Auric off takes the aura bands off the stage and leaves the torus, '+JSON.stringify(E.aurOff));
  ok(E.aurOn.p==='true'&&E.aurOn.s.bands,'EN1: Auric on brings the bands back, '+JSON.stringify(E.aurOn));
  ok(E.torOff.p==='false'&&!E.torOff.s.tor&&E.torOff.s.bands,'EN1: Energy off takes the torus off the stage and leaves the aura, '+JSON.stringify(E.torOff));
  ok(E.torOn.p==='true'&&E.torOn.s.tor,'EN1: Energy on brings the torus back, '+JSON.stringify(E.torOn));
  ok(E.ebOn.p==='true'&&E.ebOn.s.cloud,'EN1: the Energy body switch draws the point cloud, '+JSON.stringify(E.ebOn));
  ok(E.body.views.length===0&&E.body.soon===0 /* CHANGED 24 December, owner ruling: Body clean-up (Nerve paths is a row, no views row) */,'EN1: the Body has no views row, '+JSON.stringify(E.body.views));
  ok(E.body.gone.every(t=>t==='undefined'),'EN1: BMOVL has no ebody, aura or torus key, the AV_LAYERS keys are the only home, '+JSON.stringify(E.body.gone));
  ok(errs.length===0,'EN1: no page error, '+errs.join(' | '));
  await ctx.close();}

 /* ============================================================
    BLOCK 5, ITEM TR1 (R14): THE TORUS IS GENERATED FROM THE SAME SEAT STATE AS THE AURA BANDS. 1920 by 1080, Sofia, full sight.
    torusSeatMod(tor, shares) is separate from torusField: the return wall at each seat swings by (.90 + .10 x seat power)
    and the seat's tracers burn at (.14 + .48 x share of openness); a seat with no share has no tracer; no left and right.
    The painter asks it every frame (found by replacing it in the page and watching the wall move, not by its definition).
    ============================================================ */
 {console.log('\n=== block 5, TR1, 1920 by 1080 ===');
  const ctx=await b.newContext({viewport:{width:1920,height:1080}});
  await ctx.addInitScript(require('./seed.js').FULL_SIGHT);
  const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e.message)));
  await p.goto('file://'+FILE+'?dev=1'); await booted(p); await wait(300);
  const T=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t)), o={};
   o.names=[typeof torusSeatMod,typeof torusField,typeof bandShares];
   /* two profiles that differ in one seat (Heart) only */
   const base=[.05,.05,.05,.05,.05,.05,.05], weak=base.slice(); ig=[.8,.8,.8,.8,.8,.8,.8]; weak[3]=.45;
   const tf=m=>torusField(m,ig), A=tf(base), B=tf(weak);
   const mA=torusSeatMod(A,bandShares(base)), mB=torusSeatMod(B,bandShares(weak));
   o.ret=[mA.ret,mB.ret]; o.tr=[mA.tracer,mB.tracer]; o.s=[A.s,B.s];
   o.unk=torusSeatMod(A,bandShares([.1,.1,null,.1,.1,.1,.1])).tracer;
   o.same=JSON.stringify(torusField(base,ig))===JSON.stringify(A);
   loadP(1); AV.sub='becoming'; AV.whole=true; AV.seat=null; AV.face='story'; AV.railOpen={}; AV.sig='';
   setTab(TAB.INTAKE); renderAvatar(); await w(1800);
   const sc=AVF.sc; o.sc=!!sc;
   if(sc&&sc.ss){const ss=sc.ss, want=torusSeatMod(ss.tor,bandShares(ss.mean));
    o.live={ret:ss.mod.ret,want:want.ret,tr:ss.mod.tracer,wantTr:want.tracer,shares:bandShares(ss.mean).share};
    const mid=()=>{const H=sc.HT;return H.m0[68];};
    o.m0a=Array.prototype.slice.call(sc.HT.m0);
    /* replace torusSeatMod in the page with a wall at half: the painter must move it, and put back it must return */
    const real=window.torusSeatMod; window.torusSeatMod=function(t,s){const r=real(t,s);return {ret:r.ret.map(()=>.5),tracer:r.tracer};};
    await w(500); o.m0b=Array.prototype.slice.call(sc.HT.m0);
    window.torusSeatMod=real; await w(500); o.m0c=Array.prototype.slice.call(sc.HT.m0);}
   o.torusOn=!!(AVF.sc&&AVF.sc.ov&&AVF.sc.ov.torus);
   return o;});
  const near1=(a,b)=>Math.abs(a-b)<1e-9;
  ok(T.names.join()==='function,function,function','TR1: torusSeatMod exists beside torusField and bandShares, '+T.names.join());
  ok(T.same,'TR1: torusField gives what it gave, torusSeatMod is a separate function');
  ok(near1(T.ret[0][3],.90+.10*T.s[0][3])&&near1(T.ret[1][3],.90+.10*T.s[1][3]),'TR1: the return wall at a seat is .90 + .10 x its power');
  ok(T.ret[1][3]<T.ret[0][3]-1e-6&&T.tr[1][3]<T.tr[0][3]-1e-6,'TR1: the weaker seat has the lower return radius ('+T.ret[1][3].toFixed(4)+' against '+T.ret[0][3].toFixed(4)+') and the lower tracer ('+T.tr[1][3].toFixed(4)+' against '+T.tr[0][3].toFixed(4)+')');
  ok([0,1,2,4,5,6].every(k=>near1(T.ret[0][k],T.ret[1][k])),'TR1: every other seat has the same return radius, to 1e-9');
  ok([0,1,2,4,5,6].every(k=>T.tr[1][k]>=T.tr[0][k]-1e-12),'TR1: the other seats\' tracers rise a little (the shares are over one whole) and none fall');
  ok(T.tr[0].every(v=>v>=.14&&v<=.62),'TR1: a tracer is .14 + .48 x share, within .14 to .62');
  ok(T.unk[2]===null&&T.unk.filter(v=>v===null).length===1,'TR1: a seat with no data has no tracer, null and not 0');
  ok(T.sc&&T.live&&T.live.ret.every((v,i)=>near1(v,T.live.want[i]))&&T.live.tr.every((v,i)=>near1(v,T.live.wantTr[i])),'TR1: the live torus holds the seat state of the same shares as the aura bands');
  ok(T.live&&T.live.tr.every((v,i)=>near1(v,.14+.48*T.live.shares[i])),'TR1: Sofia\'s tracers are .14 + .48 x her seven shares');
  const mx=(a,c)=>a?Math.max(...a.map((v,i)=>Math.abs(v-c[i]))):0;
  ok(T.m0a&&T.m0b&&mx(T.m0a,T.m0b)>.05,'TR1: the painter asks torusSeatMod: replaced by a wall at half, the torus\'s radius table moves, '+(T.m0a?mx(T.m0a,T.m0b).toFixed(3):'none'));
  ok(T.m0c&&mx(T.m0a,T.m0c)<.05,'TR1: and put back, it returns, '+(T.m0c?mx(T.m0a,T.m0c).toFixed(3):'none'));
  ok(T.torusOn,'TR1: the torus is on the stage');
  ok(errs.length===0,'TR1: no page error, '+errs.join(' | '));
  await ctx.close();}

 /* ============================================================
    BLOCK 6, ITEM SD1 (R14): THE SEAT VIEW. 1920 by 1080, Sofia, full sight.
    A point pressed reads its four registers (what, how, behaviour, mechanic) and then its cards, the goals, challenges
    and laws the engine holds there, the first seven, two lines each; seven fit the plate with no scroll; a tap opens a
    pop-up with no backdrop-filter, Escape closes it and focus returns to the card; no icon, no em dash in the panel.
    ============================================================ */
 {console.log('\n=== block 6, SD1, 1920 by 1080 ===');
  const ctx=await b.newContext({viewport:{width:1920,height:1080}});
  await ctx.addInitScript(require('./seed.js').FULL_SIGHT);
  const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e.message)));
  await p.goto('file://'+FILE+'?dev=1'); await booted(p); await wait(300);
  const D=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t)), o={};
   loadP(1); AV.sub='becoming'; AV.whole=true; AV.seat=null; AV.face='story'; AV.railOpen={}; AV.sig=''; AVS.pg=0;
   setTab(TAB.INTAKE); renderAvatar(); await w(700);
   const q=s=>[...document.querySelectorAll(s)], R=e=>e.getBoundingClientRect();
   const read=async seat=>{document.querySelector('#avrail [data-avrow='+seat+']').click(); await w(500);
    const rd=document.getElementById('insrd'), cards=q('#insight .avs-card'), ps=q('#insight .avs-rd>.avs-p:not(.avs-close)'), pg=document.getElementById('inspgw');
    const lh=e=>parseFloat(getComputedStyle(e).lineHeight);
    return {seat, whole:AV.whole, n:cards.length, paras:ps.length, wantN:avsCards(seat).length,
     order:ps.length&&cards.length?!!(ps[ps.length-1].compareDocumentPosition(cards[0])&4):null,
     fs:ps.map(e=>getComputedStyle(e).fontSize),
     ch:cards.map(c=>({h:R(c).height,lines:[...c.children].map(x=>({h:R(x).height,lh:lh(x),sw:x.scrollWidth,cw:x.clientWidth}))})),
     scroll:rd?{sh:rd.scrollHeight,ch:rd.clientHeight}:null, lastBottom:cards.length?R(cards[cards.length-1]).bottom:0, rdBottom:rd?R(rd).bottom:0, pgTop:pg?R(pg).top:0,
     icons:q('#insight .avs-rd svg, #insight .avs-rd img').length, em:/\u2014/.test(document.getElementById('insight').textContent),
     off:q('#insight .avs-od').length, wantOff:avsCards(seat).filter(c=>c.off).length};};
   o.crown=await read('Crown'); o.heart=await read('Heart'); o.throat=await read('Throat');
   /* seven: pad the engine's own list to seven by repeating real cards, to hold the fit, then restore */
   const real=window.avsCards, base=real('Heart'); window.avsCards=function(b){const r=real(b); if(b!=='Heart'||!r.length)return r; const out=[]; while(out.length<9)out.push(r[out.length%r.length]); return out.slice(0,AVS_CARD_MAX);};
   o.max=AVS_CARD_MAX; o.seven=await read('Crown'); o.seven=await read('Heart'); window.avsCards=real;
   /* the pop-up, on the first card of the seat that has one */
   await read('Heart'); const c0=document.querySelector('#insight [data-avcard="0"]'); c0.focus(); c0.click(); await w(300);
   const pop=document.getElementById('avcardpop');
   o.pop=pop?{bf:getComputedStyle(pop).backdropFilter,bfc:getComputedStyle(pop.firstElementChild).backdropFilter,text:pop.textContent.replace(/\s+/g,' ').trim().slice(0,120),ae:document.activeElement.textContent.trim().slice(0,20)}:null;
   document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true})); await w(300);
   o.after={gone:!document.getElementById('avcardpop'),ae:document.activeElement&&document.activeElement.getAttribute('data-avcard'),insight:!!document.getElementById('insight')};
   o.whole=await (async()=>{document.querySelector('#avrail [data-avtile="avatar"], #avrail .avr-tile').click(); await w(500); return {cards:q('#insight .avs-card').length,paras:q('#insight .avs-rd>.avs-p').length};})();
   return o;});
  const lhOk=c=>c.lines.length===2&&c.lines.every(l=>l.h<=l.lh+0.5)&&c.h<=2*c.lines[0].lh+16;
  const H=D.heart;
  ok(D.crown.paras>=3&&D.crown.paras<=5&&D.crown.fs.every(f=>f==='17px'),'SD1: Crown reads its four registers at 17px, '+D.crown.paras+' paragraphs');
  ok(D.crown.n===D.crown.wantN&&D.crown.n>=1,'SD1: Crown has its cards, as many as the engine holds there, '+D.crown.n);
  ok(H.n===H.wantN&&H.n>=3&&H.order===true,'SD1: the cards follow the registers, Heart '+H.n);
  ok([D.crown,H,D.throat].every(r=>r.ch.every(lhOk)),'SD1: every card is two lines and no taller than two line heights and its padding, '+JSON.stringify(H.ch[0]));
  ok(D.max===7&&D.seven.n===7,'SD1: over seven cards the first seven are shown, '+D.seven.n+' of cap '+D.max);
  ok(D.seven.scroll.sh<=D.seven.scroll.ch+1&&D.seven.lastBottom<=D.seven.pgTop-2,'SD1: seven cards fit with no scroll in the plate and clear the pager, '+JSON.stringify([D.seven.scroll,D.seven.lastBottom,D.seven.pgTop]));
  ok(D.crown.icons===0&&H.icons===0&&!D.crown.em&&!H.em,'SD1: no icon and no em dash in the panel');
  ok([D.crown,H,D.throat].every(r=>r.off===r.wantOff),'SD1: a seat colour dot only where something is off, '+[D.crown,H,D.throat].map(r=>r.off+'/'+r.wantOff).join(' '));
  ok(D.pop&&D.pop.bf==='none'&&D.pop.bfc==='none','SD1: the pop-up has no backdrop-filter, '+(D.pop&&D.pop.bf));
  ok(D.pop&&D.pop.text.length>10,'SD1: a tap opens the pop-up on the card, '+(D.pop&&D.pop.text));
  ok(D.after.gone&&D.after.ae==='0','SD1: Escape closes it and focus is back on the card, '+JSON.stringify(D.after));
  ok(D.whole.cards===0&&D.whole.paras===3,'SD1: Whole has no cards and its three paragraphs (CHANGED 25 December, the first layer), '+JSON.stringify(D.whole));
  ok(errs.length===0,'SD1: no page error, '+errs.join(' | '));
  await ctx.close();}
 /* ============================================================
    BLOCK RL2 (R14 item 7): SUB-AVATARS, THEN BECOMING AND RELEASING, between the layers and the seats. Sofia, full sight.
    Each of the five new buttons is pressed with the mouse and must change the seat rows, not only itself. The counts are the
    engine's ('-' where none). Boundary and Refine CQ keep their rail. No rail scroll, rows keep a 40 pixel hit.
    ============================================================ */
 for(const vp of [[1920,1080],[1440,900]]){
  console.log('\n=== RL2, '+vp[0]+' by '+vp[1]+' ===');
  const ctx=await b.newContext({viewport:{width:vp[0],height:vp[1]}});
  await ctx.addInitScript(require('./seed.js').FULL_SIGHT);
  const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e.message)));
  await p.goto('file://'+FILE+'?dev=1'); await booted(p); await wait(300);
  await p.evaluate(()=>{loadP(1); AV.sub='becoming'; AV.whole=true; AV.seat=null; AV.face='story'; AV.railOpen={}; AV.sig=''; AVS.pg=0; setTab(TAB.INTAKE); renderAvatar();});
  await wait(900); const tag=vp[0]+': ';
  const G=await p.evaluate(()=>{const rail=document.getElementById('avrail'), QA=s=>[...rail.querySelectorAll(s)], Y=s=>{const e=rail.querySelector(s); return e?e.getBoundingClientRect().top:-1;};
   let b0=0; AV_AREAS.forEach(A=>{b0+=avrChals(A.b).filter(c=>c.taken).length;}); const B=avBecomingNow();
   const rows=QA('.avr-seats > .avr-g').map(e=>e.getBoundingClientRect().height), seats=rail.querySelector('.avr-seats'), lp=document.getElementById('lpanel');
   return {order:['.avr-tiles','.avr-lays','[aria-label="Sub-Avatars"]','.avr-brs','.avr-seats'].map(Y), sub:QA('[data-avsubav]').map(e=>e.textContent.trim()).join(),
    br:QA('[data-avbr] span').map(e=>e.textContent).join(), chips:QA('[data-avbr] .avr-chip').map(e=>e.textContent).join(),
    want:[b0||'-',((B.used||0)+((B.left&&B.left.nostart)||0))||'-'].join(), rows, act:QA('[data-avact]').length,
    over:[rail,lp,seats].map(e=>e?e.scrollHeight-e.clientHeight:0), bottom:seats&&seats.lastElementChild.getBoundingClientRect().bottom, panel:lp.getBoundingClientRect().bottom};});
  ok(G.order.every((y,i)=>y>=0&&(i===0||y>G.order[i-1])),tag+'RL2 the rail runs tiles, layers, Sub-Avatars, Becoming and Releasing, seats, '+JSON.stringify(G.order));
  ok(G.sub==='Warrior,Creator,Leader',tag+'RL2 Sub-Avatars read Warrior, Creator, Leader, '+G.sub);
  ok(G.br==='Becoming,Releasing'&&G.chips===G.want,tag+'RL2 the chips are the engine\'s counts ("-" where none), '+G.chips+' vs '+G.want);
  ok(G.act===0,tag+'RL2 no action tiles, their press would do nothing, '+G.act);
  ok(G.rows.length===8&&Math.max(...G.rows)-Math.min(...G.rows)<=1.5&&Math.min(...G.rows)>=40&&G.over.every(x=>x<=1)&&G.bottom<=G.panel+1,tag+'RL2 eight rows on one pitch, 40 pixels or more, no rail scroll, '+JSON.stringify([G.rows[0],G.over,G.bottom,G.panel]));
  /* what the rows look like, read off the computed style, so a class with no rule behind it does not pass */
  const look=()=>p.evaluate(()=>[...document.querySelectorAll('#avrail .avr-seats > .avr-g')].map(g=>getComputedStyle(g).opacity+'|'+getComputedStyle(g.querySelector('.avr-r')).backgroundColor).join(';'));
  const press=async s=>{const l=p.locator('#avrail '+s); if(!await l.count())return false; await l.click({timeout:20000}); await p.mouse.move(vp[0]/2,5); await wait(500); return true;};
  for(const s of ['[data-avsubav="Warrior"]','[data-avsubav="Creator"]','[data-avsubav="Leader"]','[data-avbr="becoming"]','[data-avbr="releasing"]']){
   const before=await look(), had=await press(s), on=had&&await p.getAttribute('#avrail '+s,'aria-pressed'), after=await look();
   ok(had&&on==='true'&&before!==after,tag+'RL2 a press on '+s+' presses it and changes the seat rows, '+JSON.stringify([had,on,before!==after]));
   if(!had)continue;
   if(/subav/.test(s)){const L=await p.evaluate(()=>({lit:[...document.querySelectorAll('#avrail .avr-g.avr-lit [data-avrow]')].map(e=>e.dataset.avrow).sort().join(),
      want:avSubSeats(avState(),AV_SUBAV.filter(x=>x[0]===AV.subav)[0][1]).sort().join()}));
    ok(L.lit&&L.lit===L.want,tag+'RL2 the lit seats are the engine\'s, '+JSON.stringify(L));}
   await press(s); ok(await look()===before,tag+'RL2 a second press on '+s+' puts the rows back');}
  if(await p.locator('#avrail [data-avbr="releasing"]').count()){
   await press('[data-avbr="releasing"]'); await press('[data-avrow="Heart"]');
   const H=await p.evaluate(()=>({br:AV.br,seat:AV.seat,dim:document.querySelectorAll('#avrail .avr-dim').length,on:document.querySelectorAll('#avrail [data-avbr][aria-pressed="true"]').length}));
   ok(H.br===null&&H.seat==='Heart'&&H.dim===0&&H.on===0,tag+'RL2 a seat pressed clears Releasing, '+JSON.stringify(H));
   const shown=()=>p.evaluate(()=>[...document.querySelectorAll('#avrail .avr-grp,#avrail .avr-brs')].filter(e=>e.getClientRects().length).length);
   await press('[data-avtile="purpose"]'); const bnd=await shown(); await press('[data-avtile="purpose"]'); const back=await shown();
   await press('[data-avtile="questions"]'); const iq=await shown();
   ok(bnd===0&&iq===0&&back===2,tag+'RL2 the groups are the Avatar home\'s only, Boundary '+bnd+', back '+back+', Refine CQ '+iq);}
  await press('[data-avtile="avatar"]'); await p.evaluate(()=>{AV.railOpen={}; renderAvatar();}); await wait(400); await press('[data-avrow="Heart"]'); await wait(400);
  const O=await p.evaluate(()=>[...document.querySelectorAll('#avrail .avr-seats > .avr-g')].map(g=>{const bd=g.querySelector('.avr-bd'); return bd?Math.round(bd.getBoundingClientRect().bottom-g.getBoundingClientRect().bottom):null;}).filter(x=>x!==null));
  ok(O.length===1&&O.every(x=>x<=1),tag+'RL2 an open seat keeps its body inside its own row, past the foot by '+JSON.stringify(O));
  ok(errs.length===0,tag+'RL2 no page error, '+errs.join(' | '));
  await ctx.close();}
 await b.close();
 console.log('\n'+PASS+' passed, '+FAIL+' failed'); process.exit(FAIL?1:0);
})();
