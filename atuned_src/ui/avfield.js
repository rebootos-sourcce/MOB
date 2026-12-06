/* ============================================================
   THE FIELD ON THE AVATAR'S LEFT RAIL, MOCKUP 6 December, not for main.
   AVF-19. His source note of 3 December named "vitality, awareness, flow,
   radiance and six-axis icons"; the team plan of the same day corrected the
   fourth orb to Will and put Flow beside the six.

   THE FIRST MOCKUP WAS REJECTED, his words: "it looks nothing like on the
   rest of the site." It showed the Field's own #fdock on this page
   unchanged. That dock is grey tiles in three different grids and a strip
   of seven solid blocks, the one fill on a ring-not-fill rail, and none of
   it is drawn the way this page draws anything. So nothing here is the
   Field's markup. The readings are the Field's, called the same way
   (pct, fmtPct, verpRead, r.seats), so the two pages can never print
   different figures for one person; the drawing is this page's own.

   ONE GRAMMAR, THE AVATAR'S. The hero draws a seat as a ring with its
   glyph inside in the seat's own colour, and the Energy dials (avdials.js,
   approved twice) draw a reading as an arc on an 8 percent track. Every
   mark below is one of those two:

     Energy   the four, as the dials themselves. They were already this
              page's drawing of Vitality, Awareness, Will and Radiance; they
              move from the hero's corner, which an open rail pushes under
              the fold, to the rail, and leave the hero while they are here.
     Action   the six moves as the Field wheel's own six prongs off the
              centre, his words: "the six prongs coming off the center of
              the CQ". Three above, three below, also his words, so each
              lower move sits mirrored under its higher one. CQ stands at
              the centre because the prongs come off it.
     Flow     the seven seats as the hero's own seat glyphs in small rings,
              root to crown, each filled from its foot to what it passes on,
              and the current between them dimming by what has been lost so
              far. Glyphs and not names: symbol first, the name on hover.
              Not dashed: on this page a dashed seat ring already means
              addresses held, and Flow's held rule is a different one.
   ============================================================ */

/* the six, in the Field rail's own order: higher on top, lower under it */
var AVF_HEX=[['aware',-150],['detach',-90],['intent',-30],['ignore',150],['attach',90],['averse',30]];
/* the seven, root to crown, as this page names them */
var AVF_SEATK=['ground','pleasure','drive','love','voice','clarity','meaning'];

function avfN(n){return (+n).toFixed(2);}
function avfGlyph(d,x,y,s){return '<g transform="translate('+avfN(x-s/2)+' '+avfN(y-s/2)+') scale('+avfN(s/24)+')">'+d+'</g>';}

/* ---------------- Action ---------------- */
function avfAction(r){
 var V=verpRead(), by={}; V.forEach(function(v){by[v.k]=v;});
 var evid=V.some(function(v){return v.pct>0;});
 var mx=Math.max.apply(null,V.map(function(v){return v.pct;}).concat([1]));
 /* a hexagon stood upright, taller than wide, so every name clears every
    node by the same margin: the upper three read above, the lower under */
 var W=240, H=248, cx=120, cy=124, R=70, RY=82, RN=17, RC=25;
 var svg='', hit='', hex=[];
 /* the middle move of each row on the vertical axis at RY, the two beside it
    at R across and half of RY up or down */
 AVF_HEX.forEach(function(h){var a=h[1], mid=(a===-90||a===90), dn=a>0?1:-1;
  hex.push(mid?[cx,cy+dn*RY]:[cx+(Math.abs(a)>90?-R:R),cy+dn*RY/2]);});
 /* the hexagon through the six, and the line that parts higher from lower */
 var ring=[0,1,2,5,4,3].map(function(i){return avfN(hex[i][0])+' '+avfN(hex[i][1]);});
 svg+='<path class="avf-hex" d="M'+ring.join(' L')+' Z"/>';
 svg+='<path class="avf-mid" d="M'+avfN(cx-R-6)+' '+cy+' H'+avfN(cx-RC-6)+' M'+avfN(cx+RC+6)+' '+cy+' H'+avfN(cx+R+6)+'"/>';
 AVF_HEX.forEach(function(h,i){
  var v=by[h[0]], up=v.side==='higher', col=seatCol(up?'Heart':'Root');
  var p=hex[i], dl=Math.hypot(p[0]-cx,p[1]-cy), ux=(p[0]-cx)/dl, uy=(p[1]-cy)/dl;
  var x0=cx+ux*(RC+3), y0=cy+uy*(RC+3), x1=p[0]-ux*(RN+3), y1=p[1]-uy*(RN+3);
  /* the arm is the move's share against the strongest of the six, so the
     strongest reaches its node; the printed figure is the share itself */
  var f=evid?v.pct/mx:0, xf=x0+(x1-x0)*f, yf=y0+(y1-y0)*f;
  var on=evid&&v.pct>0;
  svg+='<g class="avf-pr'+(on?' on':'')+'" style="--c:'+col+'">'
   +'<path class="avf-arm0" d="M'+avfN(x0)+' '+avfN(y0)+' L'+avfN(x1)+' '+avfN(y1)+'"/>'
   +(on?'<path class="avf-arm" d="M'+avfN(x0)+' '+avfN(y0)+' L'+avfN(xf)+' '+avfN(yf)+'"/>':'')
   +'<circle class="avf-nd" cx="'+avfN(p[0])+'" cy="'+avfN(p[1])+'" r="'+RN+'"/>'
   +avfGlyph('<path class="avf-gl" d="'+GATEGLYPH[h[0]]+'"/>',p[0],p[1],16)+'</g>';
  /* the name and the figure, outside the hexagon: above the upper three,
     under the lower three, so the inside holds only the geometry */
  var ly=up?p[1]-RN-10:p[1]+RN+18, txt=on?fmtPct('gate',v.pct):PCT_DASH;
  svg+='<text class="avf-lb" x="'+avfN(p[0])+'" y="'+avfN(ly)+'" text-anchor="middle">'
   +'<tspan class="avf-nm">'+esc(v.nm)+'</tspan><tspan class="avf-v'+(on?'':' off')+'" dx="5" style="--c:'+col+'">'+esc(txt)+'</tspan></text>';
  /* each move keeps its own door: the same verp: drill the Field tile opens,
     and its sentence from the gate table on hover, tap and focus */
  var bx=Math.min(p[0],W-p[0])<46?(p[0]<cx?0:W-92):p[0]-46, say=unpackOf(v.nm,'gate');
  hit+='<button type="button" class="kb avf-hit" data-q="verp:'+v.k+'" data-fk="verp" data-tip-k="'+esc(v.nm)+'" data-tip="'+esc(say)+'"'
   +' style="left:'+avfN(bx/W*100)+'%;top:'+avfN((up?p[1]-RN-26:p[1]-RN-4)/H*100)+'%;width:'+avfN(92/W*100)+'%;height:'+avfN(64/H*100)+'%"'
   +' aria-label="'+esc(rbAria(v.nm,txt,on,say,'Opens the reading.'))+'"></button>';});
 /* the centre the prongs come off: CQ */
 var cq=r.unread?PCT_DASH:fmtPct('cq',r.CQ);
 svg+='<circle class="avf-core" cx="'+cx+'" cy="'+cy+'" r="'+RC+'"/>'
  +'<circle class="avf-core-a" cx="'+cx+'" cy="'+cy+'" r="'+RC+'" pathLength="100" stroke-dasharray="'+avfN(r.unread?0:Math.max(0,Math.min(100,+r.CQ||0)))+' 100" transform="rotate(-90 '+cx+' '+cy+')"/>'
  +'<text class="avf-cq" x="'+cx+'" y="'+(cy+5)+'" text-anchor="middle">'+esc(cq)+'</text>';
 hit+='<button type="button" class="kb avf-hit avf-hit-c" data-q="cq" data-tip-k="CQ" data-tip="'+esc(rbSay('CQ'))+'"'
  +' style="left:'+avfN((cx-RC)/W*100)+'%;top:'+avfN((cy-RC)/H*100)+'%;width:'+avfN(2*RC/W*100)+'%;height:'+avfN(2*RC/H*100)+'%"'
  +' aria-label="'+esc(rbAria('CQ',cq,!r.unread,rbSay('CQ'),'Opens the reading.'))+'"></button>';
 return '<div class="avf-blk avf-act'+(evid?'':' unread')+'">'
  +'<div class="avf-hd" tabindex="0" data-tip-t="Action" data-tip="'+esc(unpackOf('Action','rail')||unpackOf('Action','gate')||'')+'">'
  +'<svg class="rb-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/></svg><b>Action</b></div>'
  +'<div class="avf-fig" style="aspect-ratio:'+W+'/'+H+'"><svg viewBox="0 0 '+W+' '+H+'" aria-hidden="true">'+svg+'</svg>'+hit+'</div></div>';}

/* ---------------- Flow ---------------- */
function avfFlow(r){
 var read=!r.unread, pass=read?rbSeatPass(r.seats):[0,0,0,0,0,0,0], held=read?rbSeatHeld(r.seats):[];
 var bl=read?rbBlock(pass,held):-1, f=read?r.flow:0;
 var W=240, H=48, y=22, pitch=33, rr=10.5, svg='', run=1;
 BANDS.forEach(function(b,i){
  var x=W/2+(i-3)*pitch, col=seatCol(b), p=Math.max(0,Math.min(1,pass[i]||0));
  /* the current into the next seat carries what is left after this one */
  run*=p;
  if(i<6)svg+='<path class="avf-cur" d="M'+avfN(x+rr+2)+' '+y+' H'+avfN(x+pitch-rr-2)+'" style="opacity:'+avfN(read?Math.max(.1,run):.1)+'"/>';
  var pp=p*100;
  svg+='<g class="avf-st'+(i===bl?' bk':'')+'" style="--c:'+col+'">'
   +(i===bl?'<circle class="avf-bk" cx="'+avfN(x)+'" cy="'+y+'" r="'+(rr+3.5)+'"/>':'')
   +'<circle class="avf-tk" cx="'+avfN(x)+'" cy="'+y+'" r="'+rr+'"/>'
   /* the level, from the foot of the ring up both sides at once */
   +(read&&pp>0?'<circle class="avf-lv" cx="'+avfN(x)+'" cy="'+y+'" r="'+rr+'" pathLength="100" stroke-dasharray="'+avfN(pp)+' '+avfN(100-pp)+'" stroke-dashoffset="'+avfN(pp/2)+'" transform="rotate(90 '+avfN(x)+' '+y+')"/>':'')
   +avfGlyph('<g class="avf-sg">'+AV_IC[AVF_SEATK[i]]+'</g>',x,y,11)+'</g>';});
 var A=bl>=0?AV_OF[BANDS[bl]]:null;
 var sub=read&&bl>=0?'<em class="avf-sub" style="--c:'+seatCol(BANDS[bl])+'">held at '+esc(A?A.nm:BANDS[bl])+'</em>':'';
 var say=rbSay('Flow')+(bl>=0?' '+(A?A.nm:rbSeatNames()[bl])+' lets the least through right now, '+fmtPct('flow',pass[bl],{})+'.':'');
 var fv=fmtPct('flow',f,{unread:!read});
 return '<button type="button" class="kb avf-blk avf-flow'+(read?'':' unread')+'" data-q="flow" data-fk="seats"'
  +' data-tip-k="Flow" data-tip="'+esc(say)+'" aria-label="'+esc(rbAria('Flow',fv,read,say,'Opens the reading.'))+'">'
  +'<span class="avf-hd">'+rbIcon('flow')+'<b>Flow</b>'+sub+'<span class="avf-fv">'+esc(fv)+'</span></span>'
  +'<span class="avf-fig" style="aspect-ratio:'+W+'/'+H+'"><svg viewBox="0 0 '+W+' '+H+'" aria-hidden="true">'+svg+'</svg></span></button>';}

/* ---------------- the section ---------------- */
function avFieldOn(){return typeof TAB!=='undefined'&&S.tab===TAB.INTAKE&&!document.body.classList.contains('lshut');}
function avFieldPaint(st){
 var el=document.getElementById('avfield'); if(!el)return;
 var r=st.r;
 if(!avFieldOn()){el.innerHTML='';return;}
 if(!r||r.unread){el.innerHTML='<p class="avf-none">Nothing read yet. Write a story and the Field fills this rail.</p>';return;}
 el.innerHTML='<div class="avf-blk avf-en">'+(typeof avDialsHTML==='function'?avDialsHTML(r):'')+'</div>'
  +avfAction(r)+avfFlow(r);
 if(typeof avDialsBind==='function')avDialsBind(el,r);}
