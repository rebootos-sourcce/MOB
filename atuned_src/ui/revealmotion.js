/* THE CARD THAT DRAWS ITSELF. The owner, 25 December: "I mean like fucking
   invisible", "a panel reveals itself that was previously invisible", "these
   lines started materializing and a symbol and some text started popping up,
   and then I had something to do". Kai Moana's motion study, M1, and this file
   is the only place it is written.

   Nothing here is ever a pale version of itself. The outline leaves the top
   left where the symbol will be, both ways round, and meets beside the press
   that starts it. Every letter is a shape before it is a word. Then the ink.
   A fade of a finished card was the first build and it is what he turned down.

   revealMaterialise(el) draws a card that is already in its place in .rvp.
   revealDematerialise(el) undoes it, and resolves when el may be taken out.
   Transform, opacity and stroke-dashoffset only, one batch of reads, one batch
   of writes, and nothing left behind. Under rbStill() both return at once. */
var RVM_OUT='cubic-bezier(.22,1,.36,1)',RVM_IN='cubic-bezier(.4,0,1,1)',RVM_MOVE='cubic-bezier(.4,0,.2,1)',RVM_PEN='cubic-bezier(.37,0,.63,1)';
/* [start, duration] in ms, M1 of the study. text, mark and btn also carry a stagger */
var RVM_T={room:[0,260],div:[120,220],line:[160,300],fill:[430,180],tile:[330,180],glyph:[380,220],tint:[500,140],text:[430,170,30],ink:110,mark:[590,150,45],btn:[690,140,20],settle:90,out:[110,200,220]};
function rvmStill(){return (typeof rbStill==='function'&&rbStill())||document.hidden||!Element.prototype.animate;}
function rvmA(L,e,f,d,t,z){var a=e.animate(f,{duration:t,delay:d,easing:z,fill:'both'});a.id='rvm';L.push(a);return a;}
/* a rounded box as two strokes. both leave the top left, where the symbol is, and meet at the bottom right, where Begin is */
function rvmPens(b){var x=b.x+.5,y=b.y+.5,X=b.x+b.w-.5,Y=b.y+b.h-.5,r=Math.max(0,b.r-.5),a='A'+r+' '+r+' 0 0 ';
 return ['M'+(x+r)+' '+y+'H'+(X-r)+a+'1 '+X+' '+(y+r)+'V'+(Y-r),'M'+(x+r)+' '+y+a+'0 '+x+' '+(y+r)+'V'+(Y-r)+a+'0 '+(x+r)+' '+Y+'H'+(X-r)+a+'0 '+X+' '+(Y-r)];}
/* every line of text in e, as it is already wrapped, with its baseline */
function rvmLines(e,o,cx){var w=document.createTreeWalker(e,4),n,out=[],R=document.createRange();
 while(n=w.nextNode()){var s=getComputedStyle(n.parentNode),t=n.data,re=/\S+\s*/g,m,cur=null;cx.font=s.fontWeight+' '+s.fontSize+' '+s.fontFamily;var up=cx.measureText('x').fontBoundingBoxAscent;
  while(m=re.exec(t)){R.setStart(n,m.index);R.setEnd(n,m.index+m[0].trimEnd().length);var r=R.getClientRects()[0];if(!r)continue;
   if(cur&&Math.abs(cur.t-r.top)<4)cur.s+=m[0];else out.push(cur={t:r.top,x:r.left-o.left,y:r.top-o.top+up,s:m[0],f:s});}}
 return out;}
function rvmRig(el,gr){var pan=el.closest('.rvp'),o=pan.getBoundingClientRect(),st=pan.scrollTop,cx=document.createElement('canvas').getContext('2d'),q=function(s){return [].slice.call(el.querySelectorAll(s));};
 var box=function(e){var r=e.getBoundingClientRect(),s=getComputedStyle(e);return {e:e,x:r.left-o.left,y:r.top-o.top+st,w:r.width,h:r.height,r:parseFloat(s.borderTopLeftRadius),bg:s.backgroundColor,bd:s.borderTopWidth+' solid '+s.borderTopColor};};
 var fr=gr&&pan.querySelectorAll('.r11-sch').length===1&&pan.classList.contains('framed')&&pan.querySelector('.rvc-frame'),g={pan:pan,line:getComputedStyle(pan).getPropertyValue('--rvm-line').trim()||'#2F6E92',frame:fr?box(fr):null,card:box(el),tile:q('.rvc-ti').map(box),mark:q('.rvc-to button').map(box),btn:q('.rvc-b button').map(box),
  text:q('.rvc-nm,.rvc-l,.rvc-q').map(function(e){return {e:e,l:rvmLines(e,{left:o.left,top:o.top-st},cx)};}),glyph:q('.rvc-ti svg *,.r11-chev svg *'),ink:getComputedStyle(el.querySelector('.rvc-ti')).color,mg:q('.rvc-to svg *'),ml:q('.rvc-to span')};
 /* all reads are done. writes from here */
 var lay=document.createElement('div'),h='',f='',put=function(k,b){b.i=k;var p=rvmPens(b);h+='<path pathLength="1" d="'+p[0]+'"/><path pathLength="1" d="'+p[1]+'"/>';f+='<b style="left:'+b.x+'px;top:'+b.y+'px;width:'+b.w+'px;height:'+b.h+'px;border-radius:'+b.r+'px;'+(b.wipe?'"><i style="background:'+b.bg+'"></i></b>':'background:'+b.bg+';border:'+b.bd+'"></b>');};
 g.btn.forEach(function(b,i){b.wipe=i===g.btn.length-1;});g.all=[g.card].concat(g.tile,g.mark,g.btn,g.frame?[g.frame]:[]);if(g.frame){g.frame.bg='transparent';g.frame.bd='0 solid transparent';}g.all.forEach(function(b,i){put(i,b);});
 lay.className='rvm';lay.setAttribute('aria-hidden','true');lay.innerHTML=f+'<svg>'+h+'</svg>';
 var svg=lay.lastChild;g.text.forEach(function(t){t.v=t.l.map(function(l){var x=document.createElementNS('http://www.w3.org/2000/svg','text');x.setAttribute('x',l.x);x.setAttribute('y',l.y);x.textContent=l.s.trimEnd();
  x.style.cssText='font:'+l.f.fontWeight+' '+l.f.fontSize+' '+l.f.fontFamily+';letter-spacing:'+l.f.letterSpacing+';font-feature-settings:'+l.f.fontFeatureSettings+';stroke-width:.6px;stroke-dasharray:84 84';svg.appendChild(x);return x;});});
 g.all.forEach(function(b){b.f=lay.children[b.i];b.p=[svg.children[b.i*2],svg.children[b.i*2+1]];b.p.forEach(function(p){p.style.strokeDasharray='1 1.1';});});
 g.glyph.concat(g.mg).forEach(function(p){p.setAttribute('pathLength','1');p.style.strokeDasharray='1 1.1';});
 el.classList.add('rvm-on');pan.insertBefore(lay,el);g.lay=lay;
 g.end=function(){lay.remove();el.classList.remove('rvm-on');g.glyph.concat(g.mg).forEach(function(p){p.removeAttribute('pathLength');p.style.strokeDasharray='';});};return g;}
/* the plate and its line stand beside .rvp and not in it, because .rvp scrolls
   when three cards are taller than their share of a short panel */
function rvmFoot(pan,s){return pan.parentNode.querySelector(s);}
/* what steps aside for a card of height d. in the panel the foot is fixed, so what is above moves. in a framed place the top is fixed, so what is below moves */
function rvmRoom(L,el,pan,from,to,at,ms,ez){var solo=pan.querySelectorAll('.r11-sch').length===1,framed=pan.classList.contains('framed'),d=el.offsetHeight+8,mv=function(e,a,b){rvmA(L,e,[{transform:'translateY('+a+'px)'},{transform:'translateY('+b+'px)'}],at,ms,ez);},k=el;
 if(!framed){var v=rvmFoot(pan,'.rvc-veil'),D=solo?pan.offsetHeight+72:d;mv(v,D*from,D*to);mv(v.firstChild,-D*from,-D*to);if(solo)return;mv(rvmFoot(pan,'.rvc-div'),d*from,d*to);while(k=k.previousElementSibling)if(k.classList.contains('r11-sch'))mv(k,d*from,d*to);return;}
 var H=pan.offsetHeight,g=solo?H+(parseFloat(getComputedStyle(pan.parentNode).rowGap)||0):d,y=pan.getBoundingClientRect().top;
 [].filter.call(pan.parentNode.children,function(e){return e!==pan&&e.offsetHeight&&e.getBoundingClientRect().top>y;}).forEach(function(e){mv(e,-g*from,-g*to);});
 if(!solo){rvmA(L,pan.querySelector('.rvc-frame'),[{transform:'scaleY('+(1-d*from/H)+')'},{transform:'scaleY('+(1-d*to/H)+')'}],at,ms,ez);while(k=k.nextElementSibling)if(k.classList.contains('r11-sch'))mv(k,-d*from,-d*to);}}
/* a press answered by script, a changed page: the same way out */
var RVM_FIN=null;
function rvmRun(L,pan,end){return new Promise(function(done){var over=false,W=innerWidth,rz=function(){if(innerWidth!==W)fin();},fin=function(){if(over)return;over=true;RVM_FIN=null;pan.removeEventListener('pointerdown',fin,true);pan.removeEventListener('focusin',fin,true);removeEventListener('resize',rz);end();L.forEach(function(a){a.cancel();});done();};
 RVM_FIN=fin;
 /* the way out: a press, a Tab into the card or a turned phone finishes it at once */
 pan.addEventListener('pointerdown',fin,true);pan.addEventListener('focusin',fin,true);addEventListener('resize',rz);Promise.all(L.map(function(a){return a.finished;})).then(fin,fin);});}
/* o.ground false: the panel is already there and only what is in it is new.
   o.room false: nothing has to step aside, which is so when it is right of the
   circle on Story and when it was drawn off the foot of a phone's screen. */
function revealMaterialise(el,o){if(rvmStill())return Promise.resolve();
 var T=RVM_T,L=[],pan=el.closest('.rvp'),solo=pan.querySelectorAll('.r11-sch').length===1,fr=pan.classList.contains('framed')&&pan.querySelector('.rvc-frame');o=o||{};
 if(o.room!==false&&!(solo&&o.ground===false))rvmRoom(L,el,pan,1,0,T.room[0],T.room[1],RVM_MOVE);var g=rvmRig(el,o.ground!==false);
 var draw=function(p,d,t,z){rvmA(L,p,[{strokeDashoffset:1.02},{strokeDashoffset:0}],d,t,z||RVM_PEN);},op=function(e,d,t,z){rvmA(L,e,[{opacity:0},{opacity:1}],d,t,z||RVM_OUT);},
  gone=function(e,d,t){rvmA(L,e,[{opacity:1},{opacity:0}],d,t,RVM_IN);},pens=function(b,d,t,f){b.p.forEach(function(p){draw(p,d,t);gone(p,f,T.settle);});};
 if(g.frame){pens(g.frame,T.div[0],T.line[1],T.fill[0]);op(fr,T.div[0]+T.line[1]*.8,T.fill[1]);}else if(solo&&!fr&&o.ground!==false)rvmA(L,rvmFoot(pan,'.rvc-div'),[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],T.div[0],T.div[1],RVM_PEN);
 pens(g.card,T.line[0],T.line[1],T.fill[0]+T.fill[1]*.5);op(g.card.f,T.fill[0],T.fill[1]);
 g.tile.forEach(function(b){pens(b,T.tile[0],T.tile[1],T.tint[0]);rvmA(L,b.f,[{opacity:0,transform:'scale(.5)'},{opacity:1,transform:'none'}],T.tint[0],T.tint[1],RVM_OUT);});
 g.glyph.forEach(function(p,i){draw(p,T.glyph[0],T.glyph[1]);if(p.closest('.rvc-ti'))rvmA(L,p,[{stroke:g.line},{stroke:g.ink}],T.tint[0],T.tint[1],'linear');});
 var n=0;g.text.forEach(function(t){var D=T.text[0]+(n+t.v.length-1)*T.text[2]+T.text[1]*.8;t.v.forEach(function(x){var d=T.text[0]+n++*T.text[2];rvmA(L,x,[{strokeDashoffset:85},{strokeDashoffset:0}],d,T.text[1],RVM_PEN);gone(x,D,T.ink);});op(t.e,D,T.ink,'linear');});
 g.mark.forEach(function(b,i){var d=T.mark[0]+i*T.mark[2];pens(b,d,T.mark[1],d+T.mark[1]*.8);op(b.f,d+T.mark[1]*.6,T.mark[1]*.4);op(g.ml[i],d+T.mark[1]*.6,T.mark[1]*.7);});
 g.mg.forEach(function(p){var i=g.mark.findIndex(function(b){return b.e.contains(p);});draw(p,T.mark[0]+i*T.mark[2]+T.mark[1]*.3,T.mark[1]);});
 g.btn.forEach(function(b,i){var d=T.btn[0]+i*T.btn[2];pens(b,d,T.btn[1]*.8,d+T.btn[1]*.7);if(b.wipe){rvmA(L,b.f.firstChild,[{transform:'translateX(-101%)'},{transform:'none'}],d+T.btn[1]*.3,T.btn[1]*.7,RVM_MOVE);}else op(b.f,d+T.btn[1]*.5,T.btn[1]*.5);op(b.e,d+T.btn[1]*.55,T.btn[1]*.45);});
 return rvmRun(L,pan,g.end);}
/* the reverse: ink out, lines back to the corner they came from, then the room closes. The caller removes el when it resolves */
function revealDematerialise(el){if(rvmStill())return Promise.resolve();
 var T=RVM_T.out,L=[],pan=el.closest('.rvp'),fr=pan.classList.contains('framed')&&pan.querySelector('.rvc-frame'),solo=pan.querySelectorAll('.r11-sch').length===1,R=T[0]*.5+T[1];
 if(!pan.classList.contains('rvc-solo'))rvmRoom(L,el,pan,0,1,R*.92,T[2],RVM_MOVE);var g=rvmRig(el);
 var off=function(e,d,t){rvmA(L,e,[{opacity:1},{opacity:0}],d,t,RVM_IN);},up=function(e){rvmA(L,e,[{opacity:0},{opacity:1}],0,T[0],RVM_OUT);};
 g.text.forEach(function(t){off(t.e,0,T[0]);t.v.forEach(function(x){up(x);rvmA(L,x,[{strokeDashoffset:0},{strokeDashoffset:85}],T[0]*.5,T[1]*.8,RVM_IN);});});
 g.ml.concat(g.btn.map(function(b){return b.e;})).forEach(function(e){off(e,0,T[0]);});
 g.all.forEach(function(b){off(b.f,0,T[0]);b.p.forEach(function(p){up(p);rvmA(L,p,[{strokeDashoffset:0},{strokeDashoffset:1.02}],T[0]*.5,T[1],RVM_IN);});});
 g.glyph.concat(g.mg).forEach(function(p){rvmA(L,p,[{strokeDashoffset:0},{strokeDashoffset:1.02}],T[0]*.4,T[1]*.8,RVM_IN);});
 if(solo)off(fr||rvmFoot(pan,'.rvc-div'),T[0]*.5,T[1]);
 /* hold the end state until the caller has taken el out, so nothing flashes back */
 return rvmRun(L,pan,function(){el.style.display='none';g.end();});}
