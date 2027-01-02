/* ============================================================
   THE STORY PAGE IN ONE COLOR, 2 January 2027. The owner, of the crisp
   edge: "That looks better. Let's run with it." Approved pictures and the
   light the edge is drawn with: atuned/docs/story_color (simple.py).

   White until the person asks. Story page only, never over dark mode or the
   safety door. IT IS A SECRET, his words: "These colors will be secret if I ask
   CQ to change a story cover." Only asking SeaQ changes it (one hook in
   ui/hub.js): nothing on screen offers it, SeaQ never brings it up, and no
   control picks it. The color says nothing about the person.
   ============================================================ */
/* THE ONE TABLE OF COLORS, in seat order. bg the page, ink its words, btn the
   round buttons and the deeper shade, on the chosen pill, pin the pale tint of
   the lines and the highlight, warm the way the hue turns to get warmer. */
var SC_TABLE=[
 {k:'root',  nm:'red',   bg:'#B8514E',ink:'#FFF5EE',btn:'#A5403E',on:'#932F3A',pin:'#F0B49C',warm:1},
 {k:'sacral',nm:'orange',bg:'#D88443',ink:'#251204',btn:'#C57331',on:'#C06C24',pin:'#F6C08A',warm:-1},
 {k:'solar', nm:'yellow',bg:'#E4B756',ink:'#211802',btn:'#D2A543',on:'#CC9A35',pin:'#FAE6B0',warm:-1},
 {k:'heart', nm:'green', bg:'#30805C',ink:'#F3FCF7',btn:'#1C704D',on:'#1C5C4B',pin:'#9DD3B3',warm:-1},
 {k:'throat',nm:'blue',  bg:'#37799B',ink:'#F6FAFF',btn:'#26698A',on:'#215580',pin:'#9ACAE8',warm:1},
 {k:'eye',   nm:'indigo',bg:'#5E69A8',ink:'#F7F5FF',btn:'#4F5997',on:'#46448A',pin:'#B8BDED',warm:1},
 {k:'crown', nm:'violet',bg:'#7F5D9E',ink:'#FDF5FA',btn:'#6F4D8D',on:'#563A82',pin:'#D5B3E4',warm:1}];
var SC_KEY='storyColor', SC_UNDO=[], SC_STEPS=2;

/* ---- what is kept, on this device ---- */
function scRead(){var s=typeof devGet==='function'?devGet(SC_KEY):null;
 return s&&typeof s==='object'?{c:s.c|0,l:s.l|0,w:s.w|0,on:!!s.on}:null;}
function scKeep(s){if(typeof devSet==='function')devSet(SC_KEY,s); scSync();}
function scNow(){return scRead()||{c:0,l:0,w:0,on:false};}

/* ---- color arithmetic: a step is taken in OKLab, and the words are whichever
   ink still reads at 4.5 to 1 ---- */
function scLin(h){return [1,3,5].map(function(i){var c=parseInt(h.slice(i,i+2),16)/255; return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4);});}
function scSrgb(v){v=Math.max(0,Math.min(1,v)); return 255*(v<=.0031308?12.92*v:1.055*Math.pow(v,1/2.4)-.055);}
function scHex(rgb){return '#'+rgb.map(function(v){return ('0'+Math.round(scSrgb(v)).toString(16)).slice(-2);}).join('').toUpperCase();}
function scShift(hex,dL,dh){
 if(!dL&&!dh)return hex;
 var c=scLin(hex), cb=Math.cbrt;
 var l=cb(.4122214708*c[0]+.5363325363*c[1]+.0514459929*c[2]), m=cb(.2119034982*c[0]+.6806995451*c[1]+.1073969566*c[2]), s=cb(.0883024619*c[0]+.2817188376*c[1]+.6299787005*c[2]);
 var L=.2104542553*l+.793617785*m-.0040720468*s+dL, a=1.9779984951*l-2.428592205*m+.4505937099*s, b=.0259040371*l+.7827717662*m-.808675766*s;
 var C=Math.hypot(a,b), H=Math.atan2(b,a)+dh; a=C*Math.cos(H); b=C*Math.sin(H);
 l=Math.pow(L+.3963377774*a+.2158037573*b,3); m=Math.pow(L-.1055613458*a-.0638541728*b,3); s=Math.pow(L-.0894841775*a-1.291485548*b,3);
 return scHex([4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s]);}
function scContrast(a,b){var y=[a,b].map(function(h){var c=scLin(h); return .2126*c[0]+.7152*c[1]+.0722*c[2];}).sort(function(p,q){return q-p;});
 return (y[0]+.05)/(y[1]+.05);}
/* the whole set of colors for one choice */
function scTones(s){
 var t=SC_TABLE[s.c], f=function(h){return scShift(h,s.l*.045,s.w*t.warm*.14);};
 var o={nm:t.nm,k:t.k,bg:f(t.bg),btn:f(t.btn),on:f(t.on),pin:f(t.pin)};
 var inks=[t.ink,'#FFFFFF','#1A0E04','#000000'], i=0;
 while(i<inks.length-1&&scContrast(inks[i],o.bg)<4.5)i++;
 o.ink=inks[i];
 if(scContrast(o.ink,o.btn)<4.5)o.btn=o.bg;
 if(scContrast(o.ink,o.on)<4.5)o.on=o.btn;
 return o;}

/* ---- THE EDGE. One quarter round, 3.9 px wide on SeaQ's circle and 1.7 on the
   small buttons, falling straight down from a flat page. One light from the
   upper left, worked out ray by ray once (simple.py's own numbers) into a small
   table by angle and place on the round, then painted at device pixels. ---- */
var SC_T=null, SC_M=96, SC_N=24;
function scTable(){
 if(SC_T)return SC_T;
 var D=2400, M=SC_M, N=SC_N, i, j, k;
 var wr=new Float64Array(D), wt=new Float64Array(D), wz=new Float64Array(D);
 for(i=0;i<D;i++){var z=(i+.5)/D, ph=(i+.5)*Math.PI*(3-Math.sqrt(5)), sr=Math.sqrt(1-z*z); wr[i]=sr*Math.cos(ph); wt[i]=sr*Math.sin(ph); wz[i]=z;}
 var norm=function(v){var n=Math.hypot(v[0],v[1],v[2]); return v.map(function(x){return x/n;});};
 var c=norm([-.52,-.78,.92]), u=norm([c[1],-c[0],0]), v=[u[1]*c[2]-u[2]*c[1],u[2]*c[0]-u[0]*c[2],u[0]*c[1]-u[1]*c[0]];
 var ss=function(x){x=Math.max(0,Math.min(1,x)); return x*x*(3-2*x);};
 var LG=new Float32Array(D*M);
 for(j=0;j<M;j++){var p=j*2*Math.PI/M, cp=Math.cos(p), sp=Math.sin(p);
  for(i=0;i<D;i++){var x=wr[i]*cp-wt[i]*sp, y=wr[i]*sp+wt[i]*cp, zz=wz[i], d=x*c[0]+y*c[1]+zz*c[2], L=.30+.25*zz;
   if(d>0){var m=Math.max(d,1e-3), a=(x*u[0]+y*u[1]+zz*u[2])/m, b=(x*v[0]+y*v[1]+zz*v[2])/m; L+=7.5*ss((.42-Math.abs(a))/.16+.5)*ss((.30-Math.abs(b))/.16+.5);}
   LG[j*D+i]=L;}}
 var EF=0; for(j=0;j<M;j++)for(i=0;i<D;i++)EF+=LG[j*D+i]*wz[i]; EF=EF/M*2*Math.PI/D;
 var E=new Float32Array((N+1)*M), S=new Float32Array((N+1)*M), co=new Float64Array(D), lb=new Float64Array(D);
 /* row n is a place on the round, from its lip at the disc (0) to the flat page (N), closer near the disc */
 for(k=0;k<=N;k++){var t=k/N, q=t*t, xx=Math.max(0,1-q), sl=Math.min(18,xx/Math.sqrt(Math.max(1e-9,1-xx*xx))), nz=1/Math.sqrt(1+sl*sl), nr=-sl*nz, rz=2*nz*nz-1, rr=2*nz*nr;
  for(i=0;i<D;i++){co[i]=Math.max(0,nr*wr[i]+nz*wz[i]); lb[i]=Math.exp((rr*wr[i]+rz*wz[i]-1)/.032)/(2*Math.PI*.032);}
  for(j=0;j<M;j++){var e=0, h=0; for(i=0;i<D;i++){var l=LG[j*D+i]; e+=co[i]*l; h+=lb[i]*l;}
   E[k*M+j]=e*2*Math.PI/D/EF; S[k*M+j]=.21*h*2*Math.PI/D*Math.PI/EF;}}
 var flat=0; for(j=0;j<M;j++)flat+=S[N*M+j]; flat/=M;
 for(k=0;k<S.length;k++)S[k]=Math.max(0,S[k]-flat);
 return SC_T={E:E,S:S};}
/* a canvas holding the edge round a circle of radius R, its centre at (cx,cy)
   device pixels. Nothing is painted inside the circle or past the round. */
function scLip(cv,W,H,cx,cy,R,dpr,big,bg,pin){
 var T=scTable(), M=SC_M, N=SC_N, w=big?3.9:1.7, k=big?1.5:.9, deep=big?.02:.55, K=4;
 var b=scLin(bg), p=scLin(pin);
 cv.width=W; cv.height=H;
 var g=cv.getContext('2d'), im=g.createImageData(W,H), d=im.data, inner=R-(big?.9:.1), outer=R+w+.25;
 var lo=Math.pow(Math.max(0,inner*dpr-1),2), hi=Math.pow(outer*dpr+1,2);
 for(var y=0;y<H;y++)for(var x=0;x<W;x++){
  var dx=x+.5-cx, dy=y+.5-cy, d2=dx*dx+dy*dy; if(d2<lo||d2>hi)continue;
  var n=0, r=0, gg=0, bb=0;
  for(var sy=0;sy<K;sy++)for(var sx=0;sx<K;sx++){
   var X=(x+(sx+.5)/K-cx)/dpr, Y=(y+(sy+.5)/K-cy)/dpr, q=Math.sqrt(X*X+Y*Y);
   if(q>inner&&q<outer)n++;
   var t=Math.sqrt(Math.max(0,Math.min(1,(q-R)/w)))*N, i0=Math.min(N-1,t|0), ft=t-i0;
   var a=Math.atan2(Y,X); if(a<0)a+=2*Math.PI; a=a/(2*Math.PI)*M; var j0=a|0, fa=a-j0, j1=(j0+1)%M; j0%=M;
   var e=q>=R+w?1:(T.E[i0*M+j0]*(1-fa)+T.E[i0*M+j1]*fa)*(1-ft)+(T.E[i0*M+M+j0]*(1-fa)+T.E[i0*M+M+j1]*fa)*ft;
   var s=q>=R+w?0:(T.S[i0*M+j0]*(1-fa)+T.S[i0*M+j1]*fa)*(1-ft)+(T.S[i0*M+M+j0]*(1-fa)+T.S[i0*M+M+j1]*fa)*ft;
   var m=.70*(1-Math.exp(-s*k)), v0=q<R+.02?b[0]*deep:b[0]*e, v1=q<R+.02?b[1]*deep:b[1]*e, v2=q<R+.02?b[2]*deep:b[2]*e;
   r+=v0*(1-m)+Math.max(p[0],v0)*m; gg+=v1*(1-m)+Math.max(p[1],v1)*m; bb+=v2*(1-m)+Math.max(p[2],v2)*m;}
  if(!n)continue;
  var o=(y*W+x)*4; d[o]=scSrgb(r/(K*K)); d[o+1]=scSrgb(gg/(K*K)); d[o+2]=scSrgb(bb/(K*K)); d[o+3]=255*n/(K*K);}
 g.putImageData(im,0,0);
 return cv;}

/* ---- the words ---- */
var SC_WORD={red:0,orange:1,yellow:2,green:3,blue:4,indigo:5,violet:6,purple:6,white:-1};
var SC_ASK=/^(?:(?:hey|ok|okay) )?(?:(?:seaq|sea q|cq) )?(?:(?:can|could|will) you )?(?:please )?/;
var SC_WHAT='(?:(?:the|this|my) )?(?:screen|page|background|story page|story cover|story screen|story|cover|it)';
var SC_SET=new RegExp('^(?:make|turn|set|change|paint|colou?r) (?:'+SC_WHAT+'(?: colou?r)?|(?:the )?colou?r)(?: back)?(?: to| into)? (?:a )?(?:(lighter|deeper|darker|warmer|cooler) )?(red|orange|yellow|green|blue|indigo|violet|purple|white)(?: please)?$');
/* the way home, heard only on a colored page */
var SC_BACK=new RegExp('^(?:white|(?:(?:go|change|turn|set|put)(?: '+SC_WHAT+')? )?back to (?:normal|white)|make '+SC_WHAT+' (?:normal|white)(?: again)?)(?: please)?$');
var SC_SHADE=new RegExp('^(?:(make '+SC_WHAT.replace('story|','story|that|')+' |go )?(?:(?:a )?(?:little |bit |touch )(?:bit )?|slightly )?)(lighter|deeper|darker|warmer|cooler)(?: please)?$');
var SC_CARRY=/^show me where (?:i'm|i am|im) (?:carrying|holding) (?:the )?most$/;
/* what a whole utterance asks for, or null. A sentence in a story is never one */
function scParse(v){
 var t=String(v==null?'':v).toLowerCase().replace(/\u2019/g,"'").replace(/[,.!?]+/g,' ').replace(/\s+/g,' ').trim().replace(SC_ASK,''), m;
 if((m=SC_SET.exec(t)))return {k:'set',c:SC_WORD[m[2]],shade:m[1]||''};
 if(SC_CARRY.test(t))return {k:'carry'};
 var s=scRead();
 if(!s||!s.on)return null;
 if(SC_BACK.test(t))return {k:'set',c:-1,shade:''};
 if((m=SC_SHADE.exec(t)))return {k:'shade',shade:m[2]};
 if(/^undo(?: that| it)?$/.test(t)&&SC_UNDO.length)return {k:'undo'};
 return null;}
function scHere(){return typeof S!=='undefined'&&S.tab===TAB.STORY&&!STV.dash&&!(typeof stSafe==='function'&&stSafe());}
function scDarkOn(){return S.theme==='snowdark'||document.body.classList.contains('snowdark');}
function scWants(v){return scHere()&&!scDarkOn()&&!!scParse(v);}
/* one change, by voice or by hand. Returns the line SeaQ says */
function scDo(a){
 var was=scNow(), s={c:was.c,l:was.l,w:was.w,on:was.on}, line='';
 if(a.k==='undo'){var back=SC_UNDO.pop(); if(!back)return ''; scKeep(back); return back.on?scCap(SC_TABLE[back.c].nm)+'.':'White.';}
 if(a.k==='carry'){
  var r=null; try{r=typeof showOnly==='function'&&showOnly()?null:computeSeen();}catch(e){}
  var c=r&&!r.unread&&r.darkV>0?BANDS.indexOf(r.darkB):-1;
  if(c<0)return 'Nothing to show yet.';
  s={c:c,l:0,w:0,on:true}; line='Here. '+scCap(SC_TABLE[c].nm)+' is heaviest in what you\'ve told me.';}
 else{
  if(a.k==='set'){
   if(a.c<0){s={c:s.c,l:0,w:0,on:false}; line='White.';}
   else{s={c:a.c,l:0,w:0,on:true}; line=scCap(SC_TABLE[a.c].nm)+'.';}}
  var sh=a.shade;
  if(sh&&s.on){
   var ax=sh==='warmer'||sh==='cooler'?'w':'l', n=s[ax]+(sh==='lighter'||sh==='warmer'?1:-1);
   if(Math.abs(n)>SC_STEPS)return 'That\'s as far as '+SC_TABLE[s.c].nm+' goes.';
   s[ax]=n; if(a.k==='shade')line=scCap(sh==='darker'?'deeper':sh)+'.';}}
 SC_UNDO.push(was); if(SC_UNDO.length>20)SC_UNDO.shift();
 scKeep(s); return line;}
function scCap(w){return w.charAt(0).toUpperCase()+w.slice(1);}
/* THE DOOR SEAQ COMES IN BY (ui/hub.js): true when the words were about the color */
function scSay(v){
 if(!scHere())return false;
 var a=scParse(v); if(!a)return false;
 if(scDarkOn()){hubSay('Dark mode is on, so the screen stays dark.'); return true;}
 var line=scDo(a); if(!line)return false;
 hubSay(line); return true;}

/* ---- the page ---- */
var SC_ON=false, SC_RAF=0, SC_SIG='', SC_RO=null, SC_SEEN=null;
function scSync(){if(!SC_RAF&&typeof requestAnimationFrame==='function')SC_RAF=requestAnimationFrame(scPaint);}
function scClass(k,on){var c=document.body.classList; if(c.contains(k)!==!!on)c.toggle(k,!!on);}
function scPaint(){
 SC_RAF=0;
 var s=scRead(), shown=!!s&&scHere()&&!scDarkOn(), on=shown&&s.on;
 SC_ON=!!on; scClass('sc-on',on);
 var tk=document.getElementById('strtalk');
 scClass('sc-listen',on&&((tk&&tk.getAttribute('aria-pressed')==='true')||(typeof ST_LISTEN!=='undefined'&&!!ST_LISTEN)));
 var face=document.getElementById('srcface'), lip=document.getElementById('sc-lip');
 if(!on){ if(lip)lip.remove(); SC_SIG=''; return; }
 var t=scTones(s), st=document.body.style, dpr=window.devicePixelRatio||1, sig=t.bg+t.pin+dpr;
 if(sig!==SC_SIG){SC_SIG=sig;
  ['bg','btn','on','ink','pin'].forEach(function(k){st.setProperty('--sc-'+k,t[k]);});
  st.setProperty('--sc-deep',scContrast(t.ink,scShift(t.btn,-.04,0))>=4.5?scShift(t.btn,-.04,0):t.btn);
  st.setProperty('--sc-chev','url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="10" height="6" viewBox="0 0 10 6"><path d="M1 1l4 4 4-4" fill="none" stroke="'+t.ink+'" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>')+'")');
 st.setProperty('--sc-mark',scContrast(t.ink,'#000000')>scContrast(t.ink,'#FFFFFF')?'brightness(0) invert(1)':'brightness(0)');
  [26,22].forEach(function(R){var H=Math.ceil(R+3), W=Math.round(2*H*dpr);
   st.setProperty('--sc-lip'+R,'url('+scLip(document.createElement('canvas'),W,W,W/2,W/2,R,dpr,false,t.bg,t.pin).toDataURL()+')');});}
 if(!face||!face.clientWidth||!window.SrcFace){if(lip)lip.remove(); return;}
 if(SC_SEEN!==face&&typeof ResizeObserver==='function'){SC_SEEN=face; if(SC_RO)SC_RO.disconnect(); SC_RO=new ResizeObserver(scSync); SC_RO.observe(face); if(face.parentNode)SC_RO.observe(face.parentNode);}
 /* the edge begins where the disc ends */
 var rim=SrcFace.rim(), R=Math.round((rim.rf-.9)*10)/10;
 if(!lip){lip=document.createElement('canvas'); lip.id='sc-lip'; lip.setAttribute('aria-hidden','true');}
 if(lip.previousSibling!==face)face.parentNode.insertBefore(lip,face.nextSibling);
 var ty=0, tf=getComputedStyle(face).transform; if(tf&&tf!=='none')ty=new DOMMatrix(tf).m42;
 var fr=face.getBoundingClientRect(), cx=fr.left+fr.width/2, cy=fr.top+fr.height/2-ty;
 /* a whole number of CSS pixels each way, or the browser stretches the canvas half a pixel and the edge goes soft */
 var H=Math.ceil(R+6), css=2*H+2, L=Math.floor(cx-H)*dpr, Tp=Math.floor(cy-H)*dpr, W=Math.round(css*dpr);
 var op=lip.offsetParent||document.body, o=op.getBoundingClientRect();
 var x=L/dpr-o.left-op.clientLeft+op.scrollLeft, y=Tp/dpr-o.top-op.clientTop+op.scrollTop;
 lip.style.left=x+'px'; lip.style.top=y+'px'; lip.style.width=lip.style.height=css+'px';
 var key=sig+'|'+R+'|'+(cx*dpr-L).toFixed(2)+'|'+(cy*dpr-Tp).toFixed(2);
 if(lip.getAttribute('data-k')!==key){lip.setAttribute('data-k',key); scLip(lip,W,W,cx*dpr-L,cy*dpr-Tp,R,dpr,true,t.bg,t.pin);}}
if(typeof document!=='undefined'){
 var scCss=document.createElement('style'); scCss.id='storycolor-css';
 var ON='html body.sc-on', IN=ON+' :is(.app>.top,#stage)';
 scCss.textContent=[
  'html:has(body.sc-on),'+ON+'{background:var(--sc-bg)!important}',
  IN+'{--ink:var(--sc-ink);--mid:var(--sc-ink);--dim:var(--sc-ink);--bg:var(--sc-bg);--panel:var(--sc-btn);--panel-2:var(--sc-btn);--sunk:var(--sc-deep);--accent:var(--sc-ink);--on-accent:var(--sc-bg);--au:var(--sc-ink);--edge:color-mix(in srgb,var(--sc-pin) 45%,transparent);--edge-2:color-mix(in srgb,var(--sc-pin) 45%,transparent);--f-hair:color-mix(in srgb,var(--sc-pin) 45%,transparent);--nav-track:transparent;--nav-pill:transparent;--nav-on:var(--sc-ink)}',
  IN+' *:not(canvas){color:var(--sc-ink)!important;text-shadow:none!important}',
  ON+' .sitefoot{visibility:hidden}',
  /* SeaQ's ring (ui/seaqring.js) belongs to the white and dark page; on a color page the one edge is the whole frame */
  ON+'.tab-story #story>canvas.sq-ring{display:none!important}',  /* one class over their own display rule */
  ON+' .app>.top{background:transparent!important;box-shadow:none!important;backdrop-filter:none!important;border-color:color-mix(in srgb,var(--sc-pin) 45%,transparent)!important}',
  ON+' .app>.top.navgoo{border:0!important;border-bottom:1px solid color-mix(in srgb,var(--sc-pin) 45%,transparent)!important}',
  /* on a phone the four doors are a bar along the foot: the same one color, under the same line */
  ON+' .app>.top:not(.navgoo) .secbar{background:var(--sc-bg)!important;border-top:1px solid color-mix(in srgb,var(--sc-pin) 45%,transparent)!important}',
  ON+' #stage{background:transparent!important;box-shadow:none!important;backdrop-filter:none!important;border:1px solid color-mix(in srgb,var(--sc-pin) 45%,transparent)!important}',
  ON+' #stage::before,'+ON+' .st-glow::before,'+ON+' .st-glow::after,'+ON+' #stuni .canvas-wrap::before,'+ON+' #stuni .canvas-wrap::after{display:none!important}',
  ON+' #stage :is(div,section,form,p,ul,li){background-color:transparent!important;background-image:none!important;box-shadow:none!important;backdrop-filter:none!important}',
  ON+' #stage :is(button,.st-hcard){background:var(--sc-btn)!important;border-color:transparent!important;box-shadow:none!important}',
  ON+' #stage :is(input,textarea,select){background:var(--sc-deep)!important;border-color:color-mix(in srgb,var(--sc-pin) 45%,transparent)!important;caret-color:var(--sc-ink)}',
  ON+' #stage ::placeholder{color:var(--sc-ink)!important;opacity:1}',
  ON+' #stage mark{background:transparent!important}',
  ON+' .app>.top :is(button,select){background:transparent!important;border-color:transparent!important;box-shadow:none!important}',
  ON+' .app>.top select{background:var(--sc-btn) var(--sc-chev) right 14px center/10px 6px no-repeat!important;border-radius:999px!important}',
  ON+' .app>.top select option{background:var(--sc-btn)}',
  ON+' .app>.top button:is(.navon,.on,[aria-selected="true"],[aria-current="page"]){background:var(--sc-on)!important;background-clip:padding-box!important;border-radius:999px!important;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--sc-ink) 12%,transparent)!important}',
  ON+' .app>.top svg:not(.navgoo-svg),'+ON+' #stage button:not(#strtalk[aria-pressed="true"]) svg:not(.fb-ring){filter:var(--sc-mark)}',
  ON+' .app>.top .wm-d,'+ON+' .app>.top .wm-d circle{fill:var(--sc-ink)!important}',
  /* the dashed "not set up yet" rings stay off; a set up button keeps its solid ring */
  ON+' .st-qrl-btn[data-set="0"]:not([data-open="1"])>.fb-ring{display:none}',
  ON+' .st-qrl-btn>.fb-ring{top:3px;left:3px;width:calc(100% - 6px);height:calc(100% - 6px)}',
  /* SeaQ is listening: the pressed black button and its red mark are the signal, and they stay */
  ON+' #stage #strtalk[aria-pressed="true"]{background:#000!important}',
  ON+' #stage #strtalk[aria-pressed="true"],'+ON+' #stage #strtalk[aria-pressed="true"] *{color:var(--alarm,#FF6A5C)!important}',
  ON+' #stage :is(.st-rtalk,.st-rkey,.st-qrl-btn){border:0!important;overflow:visible;transition:transform .12s ease-out}',
  ON+' #stage :is(.st-rtalk,.st-rkey,.st-qrl-btn)::after{content:"";position:absolute;left:50%;top:50%;pointer-events:none;border:0;border-radius:0;background:center/100% 100% no-repeat}',
  /* her voice is off: the orange mark of ui/hub.js becomes a small ring in the page's own ink. It used to be drawn round the whole button */
  ON+' #stage .st-rtalk.mute::before{content:"";position:absolute;top:8px;right:8px;width:7px;height:7px;border-radius:50%;border:1.5px solid var(--sc-ink);box-sizing:border-box}',
  ON+' #stage :is(.st-rtalk,.st-rkey)::after{width:58px;height:58px;margin:-29px 0 0 -29px;background-image:var(--sc-lip26)}',
  ON+' #stage .st-qrl-btn::after{width:50px;height:50px;margin:-25px 0 0 -25px;background-image:var(--sc-lip22)}',
  ON+' #stage :is(.st-rtalk,.st-rkey,.st-qrl-btn):hover{transform:none}',
  ON+' #stage :is(.st-rtalk,.st-rkey,.st-qrl-btn):hover::after{filter:brightness(1.12)}',
  ON+' #stage :is(.st-rtalk,.st-rkey,.st-qrl-btn):active{transform:translateY(3px)}',
  ON+' #stage :focus-visible{outline:2px solid var(--sc-ink)!important;outline-offset:3px}',
  '#sc-lip{position:absolute;pointer-events:none;transition:transform .12s ease-out}',
  ON+' #srcface{transition:transform .12s ease-out}',
  ON+' .st-glow:hover #sc-lip{filter:brightness(1.12)}',
  ON+' .st-glow:active :is(#srcface,#sc-lip),'+ON+'.sc-listen :is(#srcface,#sc-lip){transform:translateY(3px)}',
  ON+'.sc-listen #sc-lip{animation:sc-breathe 4s ease-in-out infinite}',
  '@keyframes sc-breathe{0%,100%{filter:brightness(1)}50%{filter:brightness(1.18)}}',
  '@media (prefers-reduced-motion:reduce){#sc-lip,'+ON+' #srcface,'+ON+' #stage button{transition:none!important}'+ON+'.sc-listen #sc-lip{animation:none}}'
 ].join('\n');
 document.head.appendChild(scCss);
 /* the page changes under it: tabs and looks by the body's class, and the Story page redraws its own column.
    With nothing ever asked for, a change is one store read and nothing is touched */
 var scWatch=function(){
  if(typeof MutationObserver!=='function'||!document.body)return;
  var seen=function(){ if(SC_ON||scRead())scSync(); };
  new MutationObserver(seen).observe(document.body,{attributes:true,attributeFilter:['class']});
  new MutationObserver(function(list){ if(SC_ON||list.some(function(m){return m.target.id==='story';}))seen(); })
   .observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});
  window.addEventListener('resize',seen); seen();};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',scWatch); else scWatch();}
