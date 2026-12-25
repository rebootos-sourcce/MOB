/* ============================================================
   THE TWO LOOKS ARE TWINS. node tests/darktwin.js [--shots DIR]

   Snow and its dark twin, 25 December. A twin is the same design in dark
   values, so this walks every surface TABDEF and TABEXTRA name, at 1600 by
   1000 and at 390 by 844, in both looks, on one page that is switched live the
   way a person switches it, and fails on four things:

     1  CONTRAST. Any text under 4.5 to 1, or 3 to 1 when it is large, and any
        mark (an svg up to 64 pixels) whose strongest line is under 3 to 1,
        in either look. The ground is not guessed from the CSS: the same frame
        is shot again with the ink taken out, and the ground is what the pixels
        behind that word really are, canvases and gradients included. A word
        nothing painted (covered, clipped, off the screen) is not judged.
     2  A LITERAL. Any text or mark whose ground moved between the looks and
        whose own colour did not: a colour written for one look only.
     3  GEOMETRY. Any box whose size or place differs between the looks. Snow
        is measured twice, before and after, and a box that will not hold still
        in Snow is not evidence about the twin.
     4  THE CANVASES. Every canvas on screen carries at least three fifths of the
        drawn edges in the twin that it carries in Snow.

   And the door: the two choices under Settings, Display, by a real press, kept
   by the browser across a reload, never written into the record.

   The ruler is checked before it is believed, on a page with one known bad
   word, one known literal and one known shifted box.
   No count is typed here. Read the counts off the run.
   ============================================================ */
const {chromium}=require('playwright');
const fs=require('fs'), path=require('path');
const URL='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
const si=process.argv.indexOf('--shots'), SHOTS=si>0?process.argv[si+1]:null;
const ONLY=(process.env.ONLY||'').split(',').filter(Boolean).map(Number);
const WIDTHS=[[1600,1000,'desktop'],[390,844,'phone']].filter(w=>!process.env.W||w[0]===+process.env.W);
const LOOKS=['snow','snowdark'];
let PASS=0,FAIL=0;
const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL  '+m);}};
const booted=p=>p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:90000}).then(()=>true,()=>false);

/* ---------- in the page ---------- */
const LIB=()=>{window.__dt={
  key(e){const a=[];while(e&&e!==document.body){if(e.id&&!/\d{3,}|^avd\d/.test(e.id)){a.unshift('#'+e.id);break;}
    const p=e.parentElement;a.unshift(e.tagName.toLowerCase()+(p?[].indexOf.call(p.children,e):0));e=p;}return a.join('>');},
  name(e){const c=typeof e.className==='string'?e.className:(e.className&&e.className.baseVal)||'';
    const h=e.closest('[id]');return (h&&h!==e?'#'+h.id+' ':'')+e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(c?'.'+c.trim().split(/\s+/).slice(0,3).join('.'):'');},
  shown(e){for(let x=e;x&&x.nodeType===1;x=x.parentElement){const s=getComputedStyle(x);if(s.display==='none'||s.visibility==='hidden'||+s.opacity===0)return false;}return true;},
  alpha(e){let o=1;for(let x=e;x&&x.nodeType===1;x=x.parentElement)o*=+getComputedStyle(x).opacity;return o;},
  off(e){return !!e.closest('[disabled],[aria-disabled="true"],[aria-hidden="true"][data-ghost],option,.sr,.vh');},
  /* A MARK THAT IS NOT LIT is meant to be quiet and is never the only sign: an
     achievement not earned, a feeling not marked, a layer not built, a pattern
     with nothing in it, and the empty track of a gauge whose figure is beside
     it. Marks only: every WORD is held to the floor, lit or not. An unlit mark
     must still change with the look (2). */
  unlit(v){return !!v.closest('.ach-ic[data-state="available"],.ach-ic[data-state="active"],.j3t.dim,.ir-row.mute,[data-bmsoon],.bm-ovrow:not(.on),.avr-rg,.cp-ring,.pr-miniring');},
  /* scrolled under the bar: the bar is over it, so nobody is reading it */
  under(b,e){const h=document.elementFromPoint((b.l+b.r)/2,(b.t+b.b)/2);return !!(h&&h.closest('.top')&&!e.closest('.top'));},
  clip(r,e){let b={l:Math.max(0,r.left),t:Math.max(0,r.top),r:Math.min(innerWidth,r.right),b:Math.min(innerHeight,r.bottom)};
    for(let x=e;x&&x!==document.body;x=x.parentElement){const s=getComputedStyle(x);if(x!==e&&/hidden|auto|scroll|clip/.test(s.overflowX+s.overflowY)){const q=x.getBoundingClientRect();
      b={l:Math.max(b.l,q.left),t:Math.max(b.t,q.top),r:Math.min(b.r,q.right),b:Math.min(b.b,q.bottom)};}}
    return b;},
  ink(){const out=[],w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;const seen=new Set();
    while(n=w.nextNode()){if(!n.nodeValue.trim())continue;const e=n.parentElement;
      if(!e||seen.has(e)||/^(SCRIPT|STYLE|NOSCRIPT|OPTION|TITLE|TEXTAREA|DEFS)$/i.test(e.tagName)||e.closest('mask,defs,symbol'))continue;
      const g=document.createRange();g.selectNodeContents(n);const q=[...g.getClientRects()].filter(r=>r.width>2&&r.height>4)[0];if(!q||!this.shown(e)||this.off(e))continue;
      const b=this.clip(q,e);if(b.r-b.l<Math.min(6,q.width*.6)||b.b-b.t<q.height*.7||this.under(b,e))continue;
      seen.add(e);const s=getComputedStyle(e),px=parseFloat(s.fontSize);
      const svg=e.namespaceURI.indexOf('svg')>0;
      out.push({t:'text',k:this.key(e),n:this.name(e),s:n.nodeValue.trim().slice(0,28),c:svg?s.fill:(s.webkitTextFillColor||s.color),o:this.alpha(e)*(svg?+s.fillOpacity:1),big:px>=24||(px>=18.66&&+s.fontWeight>=700),b:[b.l,b.t,b.r,b.b]});}
    document.querySelectorAll('svg').forEach(v=>{if(v.parentElement&&v.parentElement.closest('svg'))return;const q=v.getBoundingClientRect();
      if(q.width<8||q.height<8||q.width>64||q.height>64||!this.shown(v)||this.off(v))return;const b=this.clip(q,v);if(b.r-b.l<q.width*.7||b.b-b.t<q.height*.7||this.under(b,v))return;
      const cs=[];v.querySelectorAll('path,circle,line,rect,ellipse,polyline,polygon,use').forEach(x=>{if(x.closest('mask,defs,symbol,clipPath'))return;const s=getComputedStyle(x);if(s.display==='none')return;const a=this.alpha(x);
        if(/^rgb/.test(s.stroke)&&parseFloat(s.strokeWidth)>0)cs.push([s.stroke,a*+s.strokeOpacity]);if(/^rgb/.test(s.fill))cs.push([s.fill,a*+s.fillOpacity]);});
      if(cs.some(c=>c[1]>.02))v.setAttribute('data-dtm',''),out.push({t:'mark',q:this.unlit(v),k:this.key(v),n:this.name(v),s:'mark',cs,b:[b.l,b.t,b.r,b.b]});});
    return out;},
  boxes(){const o={};document.querySelectorAll('body *').forEach(e=>{if(e.namespaceURI.indexOf('svg')>0&&e.tagName!=='svg')return;if(/^(SCRIPT|STYLE|OPTION|BR)$/.test(e.tagName))return;
      if(e.closest('[role=status],#toast,.status,.tip'))return;const r=e.getBoundingClientRect();if(!r.width&&!r.height)return;o[this.key(e)]=[r.left,r.top,r.width,r.height].map(v=>Math.round(v*4)/4).concat(this.name(e));});return o;},
  canvases(){return [...document.querySelectorAll('canvas')].filter(c=>this.shown(c)).map(c=>{const r=this.clip(c.getBoundingClientRect(),c);return {k:this.key(c),n:this.name(c),b:[r.l,r.t,r.r,r.b]};}).filter(c=>c.b[2]-c.b[0]>40&&c.b[3]-c.b[1]>40);},
  scroll(i){let moved=false;document.querySelectorAll('body *').forEach(e=>{if(e.scrollHeight-e.clientHeight>24&&e.clientHeight>120&&/auto|scroll/.test(getComputedStyle(e).overflowY)){const was=e.scrollTop;e.scrollTop=i*e.clientHeight*.85;if(i&&e.scrollTop-was>20)moved=true;}});return moved;}
};};
/* the ink taken out and nothing else: colour only, so no box moves. An svg
   bigger than a mark stays, because the lit pill under a menu word is one */
const NOINK='*,*::before,*::after{transition:none!important;animation-play-state:paused!important;caret-color:transparent!important}';
const HIDE='body *{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important}svg[data-dtm]{visibility:hidden!important}';

/* ---------- the ruler, in a page of its own ---------- */
const RULE=async([full,bare,items,cvs])=>{
  const load=async d=>{const i=new Image();i.src='data:image/png;base64,'+d;await i.decode();const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);return {w:i.width,h:i.height,d:g.getImageData(0,0,i.width,i.height).data};};
  const F=await load(full),B=await load(bare);
  const lin=v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4);},lum=c=>.2126*lin(c[0])+.7152*lin(c[1])+.0722*lin(c[2]);
  const con=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
  const px=(P,x,y)=>{const i=(y*P.w+x)*4;return [P.d[i],P.d[i+1],P.d[i+2]];};
  /* computed colours come back as rgb(), or as color(srgb ...) out of a color-mix */
  const cc=document.createElement('canvas');cc.width=cc.height=1;const cg=cc.getContext('2d',{willReadFrequently:true});
  const col=s=>{cg.clearRect(0,0,1,1);cg.fillStyle='#000';cg.fillStyle=s;cg.fillRect(0,0,1,1);const d=cg.getImageData(0,0,1,1).data;return [d[0],d[1],d[2],d[3]/255];};
  const over=(c,a,g)=>[0,1,2].map(i=>c[i]*a+g[i]*(1-a));
  const out=[];
  for(const it of items){const [l,t,r,b]=it.b.map(Math.round);const G=[];let diff=0;
    const sx=Math.max(1,Math.floor((r-l)/40)),sy=Math.max(1,Math.floor((b-t)/14));
    for(let y=Math.max(0,t);y<Math.min(B.h,b);y+=sy)for(let x=Math.max(0,l);x<Math.min(B.w,r);x+=sx){const g=px(B,x,y),f=px(F,x,y);G.push(g);if(Math.abs(g[0]-f[0])+Math.abs(g[1]-f[1])+Math.abs(g[2]-f[2])>18)diff++;}
    if(!G.length||!diff){out.push(null);continue;}
    G.sort((a,b)=>lum(a)-lum(b));const g=G[G.length>>1];
    let c;if(it.t==='text'){const k=col(it.c);c=con(over(k,k[3]*it.o,g),g);}
    else c=Math.max(...it.cs.map(([s,o])=>{const k=col(s);return con(over(k,k[3]*o,g),g);}));
    out.push({c:Math.round(c*100)/100,g});}
  /* a drawing reads where one point of it stands off the next: the share of
     points at 1.25 to 1 or more against the one three pixels right or down */
  const lit=cvs.map(c=>{const [l,t,r,b]=c.b.map(Math.round);let n=0,on=0;for(let y=Math.max(0,t);y<Math.min(F.h,b)-3;y+=2)for(let x=Math.max(0,l);x<Math.min(F.w,r)-3;x+=2){
    const p=px(F,x,y);n++;if(con(p,px(F,x+3,y))>=1.25||con(p,px(F,x,y+3))>=1.25)on++;}return on/(n||1);});
  return {out,lit};};

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
  const cx0=await browser.newContext(), ruler=await cx0.newPage(); await ruler.setContent('<body></body>');
  const measure=async(p,items,cvs)=>{
    const full=(await p.screenshot({animations:'allow'})).toString('base64');
    const h=await p.addStyleTag({content:HIDE}); const bare=(await p.screenshot({animations:'allow'})).toString('base64');
    await h.evaluate(n=>n.remove());
    return ruler.evaluate(RULE,[full,bare,items,cvs]);};

  /* THE RULER FIRST, on a page whose faults are known */
  {const p=await cx0.newPage(); await p.setContent('<style>body{margin:0;background:#fff}body.d{background:#101416}#a{color:#bbb}#b{color:#777}#c{color:#111}.d #c{color:#eee;margin-left:3px}</style><p id=a>known bad</p><p id=b>known literal</p><p id=c>known good, shifted</p>');
   await p.evaluate(LIB); const A=await p.evaluate(()=>__dt.ink()),ra=await measure(p,A,[]),ba=await p.evaluate(()=>__dt.boxes());
   await p.evaluate(()=>document.body.classList.add('d')); const B=await p.evaluate(()=>__dt.ink()),rb=await measure(p,B,[]),bb=await p.evaluate(()=>__dt.boxes());
   ok(ra.out[0].c<2.2&&ra.out[2].c>15&&rb.out[2].c>14,'the ruler reads a known bad word as bad and a known good one as good: '+JSON.stringify([ra.out.map(x=>x&&x.c),rb.out.map(x=>x&&x.c)]));
   ok(A[1].c===B[1].c&&A[2].c!==B[2].c&&String(ba['#c'])!==String(bb['#c'])&&String(ba['#a'])===String(bb['#a']),'and it sees the known literal and the known shifted box'); await p.close();}

  const low={snow:{c:99},snowdark:{c:99}}, lowm={snow:{c:99},snowdark:{c:99}}; const said=new Map(); const errs=[];
  let judged=0;
  const say=(id,m)=>{if(!said.has(id)){said.set(id,[m,0]);console.log('    fault: '+m);}said.get(id)[1]++;};
  for(const [W,H,wn] of WIDTHS){
    const cx=await browser.newContext({viewport:{width:W,height:H},reducedMotion:'reduce',isMobile:wn==='phone',hasTouch:wn==='phone'});
    const p=await cx.newPage(); p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
    await p.addInitScript(require('./seed.js').FULL_SIGHT);
    await p.goto(URL,{waitUntil:'load',timeout:120000}); ok(await booted(p),wn+' booted'); await p.waitForTimeout(1200);
    await p.evaluate(LIB); await p.addStyleTag({content:NOINK});
    const L=await p.evaluate(()=>{const i=PEOPLE.findIndex(x=>x.nm==='Lance 85');if(i>=0)loadP(i);return i;}); ok(L>=0,'the loaded profile is in the roster');
    const tabs=await p.evaluate(()=>TABDEF.concat(Object.keys(TABEXTRA).map(k=>TABEXTRA[k])).map(t=>[t.nm,t.k]).filter((t,i,a)=>a.findIndex(x=>x[1]===t[1])===i));
    for(const [nm,k] of tabs){ if(ONLY.length&&!ONLY.includes(k))continue;
      const go=async look=>{await p.evaluate(([k,look])=>{setLighting(look,true);if(k===TAB.STORY&&typeof STV!=='undefined')STV.dash=false;setTab(k);if(typeof hideTip==='function')hideTip();__dt.scroll(0);},[k,look]);await p.mouse.move(1,1);await p.waitForTimeout(650);};
      const at=wn+' '+nm, R={}, G={}, C={};
      for(const look of LOOKS){ await go(look); G[look]=await p.evaluate(()=>__dt.boxes()); R[look]={}; C[look]={};
        if(SHOTS){fs.mkdirSync(SHOTS,{recursive:true});await p.screenshot({path:path.join(SHOTS,W+'-'+nm.toLowerCase().replace(/\W+/g,'-')+'-'+k+'.'+look+'.png')});}
        for(let s=0;s<7;s++){ if(s){const mv=await p.evaluate(i=>__dt.scroll(i),s);if(!mv)break;await p.waitForTimeout(160);}
          const items=await p.evaluate(()=>__dt.ink()),cvs=s?[]:await p.evaluate(()=>__dt.canvases()); const m=await measure(p,items,cvs);
          items.forEach((it,i)=>{const o=m.out[i];if(!o||R[look][it.k])return;R[look][it.k]={it,o};judged++;
            if(it.q)return;const fl=it.t==='mark'?3:it.big?3:4.5, lo=it.t==='mark'?lowm:low; if(o.c<lo[look].c)lo[look]={c:o.c,at:at+' '+it.n+' "'+it.s+'"'};
            if(o.c<fl)say('c|'+look+'|'+it.n,look+' '+at+' '+it.n+' "'+it.s+'" reads '+o.c+' against '+fl+', ink '+(it.c||JSON.stringify(it.cs.slice(0,3)))+' on rgb('+o.g+')');});
          cvs.forEach((c,i)=>C[look][c.k]={n:c.n,lit:m.lit[i]});}}
      await go('snow'); const again=await p.evaluate(()=>__dt.boxes());
      /* 2 a colour written for one look */
      const lum=g=>{const l=v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4);};return .2126*l(g[0])+.7152*l(g[1])+.0722*l(g[2]);};
      for(const key in R.snow){const a=R.snow[key],b=R.snowdark[key];if(!b||a.it.s!==b.it.s)continue;const x=lum(a.o.g),y=lum(b.o.g);
        if((Math.max(x,y)+.05)/(Math.min(x,y)+.05)<1.6)continue;
        const ca=a.it.c||JSON.stringify(a.it.cs),cb=b.it.c||JSON.stringify(b.it.cs);
        if(ca===cb)say('l|'+a.it.n,at+' '+a.it.n+' "'+a.it.s+'" is '+ca+' in both looks while its ground moved from rgb('+a.o.g+') to rgb('+b.o.g+')');}
      /* 3 the same boxes */
      let moved=0;const S=G.snow,D=G.snowdark;
      for(const key in S){if(!again[key]||String(again[key])!==String(S[key]))continue;const d=D[key];
        if(!d||[0,1,2,3].some(i=>Math.abs(S[key][i]-d[i])>.5)){moved++;if(moved<=4)say('g|'+S[key][4],at+' '+S[key][4]+' is '+S[key].slice(0,4)+' in Snow and '+(d?d.slice(0,4):'not there')+' in the twin');}}
      ok(Object.keys(S).length>20,at+' has boxes to compare');
      /* 4 the canvases */
      for(const key in C.snow){const a=C.snow[key],b=C.snowdark[key];ok(b&&(a.lit<.002||b.lit>=a.lit*.6),at+' canvas '+a.n+' reads in the twin: '+(b?b.lit.toFixed(4):'gone')+' of its points stand off the next, Snow '+a.lit.toFixed(4));}
      const bad=[...said.values()].length; ok(true,at); console.log('  '+at+': '+Object.keys(R.snow).length+' and '+Object.keys(R.snowdark).length+' words and marks, '+moved+' boxes moved, '+bad+' faults so far');}
    await cx.close();}
  for(const [id,[m,n]] of said)ok(false,m+(n>1?' ('+n+' places)':''));

  ok(judged>200||ONLY.length,'words and marks were judged, '+judged);

  /* THE DOOR */
  {const cx=await browser.newContext({viewport:{width:1600,height:1000}}),p=await cx.newPage(); p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
   await p.goto(URL,{waitUntil:'load',timeout:120000}); await booted(p); await p.waitForTimeout(800);
   ok(await p.evaluate(()=>S.theme==='snow'&&!document.body.classList.contains('snowdark')),'a device that never chose opens in Snow');
   await p.evaluate(()=>{setTab(TAB.SETTINGS);}); await p.waitForTimeout(500);
   await p.click('[data-acs="display"]'); await p.waitForTimeout(300);
   ok(JSON.stringify(await p.$$eval('#acthemes button',b=>b.map(x=>x.textContent.trim()+(x.getAttribute('aria-pressed')==='true'?'*':''))))==='["Snow*","Dark"]','Settings, Display offers Snow and Dark, with Snow on');
   await p.click('#acthemes [data-act="snowdark"]'); await p.waitForTimeout(400);
   ok(await p.evaluate(()=>S.theme==='snowdark'&&document.body.classList.contains('snow')&&document.body.classList.contains('snowdark')&&localStorage.getItem('source.lighting')==='snowdark'&&document.querySelector('#acthemes [data-act="snowdark"]').getAttribute('aria-pressed')==='true'),'one press puts the twin on, and the browser store names it');
   ok(await p.evaluate(()=>!/snowdark/.test(localStorage.getItem('source.profiles')||'')),'and the record does not');
   await p.reload({waitUntil:'load'}); await booted(p); await p.waitForTimeout(600);
   ok(await p.evaluate(()=>S.theme==='snowdark'&&getComputedStyle(document.body).backgroundColor==='rgb(16, 20, 22)'),'it is still on after a reload');
   await p.evaluate(()=>{setTab(TAB.SETTINGS);}); await p.waitForTimeout(400); await p.click('[data-acs="display"]'); await p.click('#acthemes [data-act="snow"]'); await p.waitForTimeout(900);
   ok(await p.evaluate(()=>S.theme==='snow'&&!document.body.classList.contains('snowdark')&&getComputedStyle(document.body).backgroundColor==='rgb(255, 255, 255)'&&localStorage.getItem('source.lighting')==='snow'),'and the other press puts Snow back');
   await cx.close();}
  ok(errs.length===0,'no script error in either look: '+[...new Set(errs)].slice(0,4).join(' | '));
  for(const l of LOOKS)console.log('  '+l+': lowest text '+low[l].c+' ('+low[l].at+'), lowest mark '+lowm[l].c+' ('+lowm[l].at+')');
  await browser.close();
  console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
  process.exit(FAIL?1:0);
})();
