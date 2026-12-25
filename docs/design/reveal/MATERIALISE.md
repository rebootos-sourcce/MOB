# The card that materialises

Motion spec, 25 December 2026. Kai Moana. For the seat building `atuned_src/ui/revealcards.js`. Everything here was drawn and filmed on a copy of the real built page.

## His words

> "No, when I say secret panel on the, I mean like fucking invisible. Like super sci-fi, like it's secret. Like a panel reveals itself that was previously invisible. Like the text that, but I didn't even know there was text there. There are shapes there because everything was white. And then when it came for me to do something, these lines started materializing and a symbol and some text started popping up, and then I had something to do. It was really cool. Like it materialized almost. Something like that."

## One question for him

**M1 or M2?** Look at `M1-vs-M2.mp4`. M1 takes 0.9 seconds. M2 takes 1.8.

**Our pick: M1.** The order can be read at that speed, and this card comes back often. At the fortieth card, 1.8 seconds is a wait. M2 is better once, for the first card a person ever sees. If he likes both, that is the use for M2: the first one ever, then M1. That is a judgement from watching the frames. No one has been tested on it.

## What makes it materialise and not fade

1. **Nothing is ever a pale version of itself.** Each thing is drawn as a line first, complete, in its own place. Then its colour arrives.
2. **The words are shapes before they are words.** Every letter is drawn as an outline, all at once. For about a tenth of a second it is marks you cannot read. Then it is a sentence. Then it takes ink.
3. **One order.** Room, outline, symbol, name, what it is about, why now, what it connects to, the buttons. Begin is last, and it fills from left to right.
4. **Two pens.** The outline leaves the top left, where the symbol will be, both ways round, and meets at the bottom right, beside Begin.
5. **Nothing moves.** The card never slides or grows. It is drawn where it stays.

Five ways to bring in the text were drawn side by side: `text-alternatives.png`. Typing reads as a terminal and makes a person wait for the line. Word by word and a plain fade both read as fades. Rising from the baseline makes the text travel. Outlines first is the only one where shapes turn into text.

The brief said "then the inner rules". The resting card has none, so none is invented. The lines that play that part are the outlines of the tile, the three marks and the two buttons.

## The sequence

Start and length in milliseconds. PEN is `cubic-bezier(.37,0,.63,1)`, the sheet's `--ease-breath`. OUT is `cubic-bezier(.22,1,.36,1)`, `--ease-out`. IN is `cubic-bezier(.4,0,1,1)`, `--ease-in`. MOVE is `cubic-bezier(.4,0,.2,1)`, `--ease-move`. `n` is the line of text from 0, `i` is the mark or button from 0.

| Element | Property | From | To | M1 start, length | M2 start, length | Ease |
|---|---|---|---|---|---|---|
| Room, right panel | plate translateY | its own height | 0 | 0, 260 | 0, 420 | MOVE |
| Room, phone | everything below, translateY | minus the card's height | 0 | 0, 260 | 0, 420 | MOVE |
| Dividing line (first card, right panel) | scaleX, from the left | 0 | 1 | 120, 220 | 260, 380 | PEN |
| Panel frame lines (first card, phone) | stroke-dashoffset | 1.02 | 0 | 120, 300 | 260, 620 | PEN |
| Panel frame surface (first card, phone) | opacity | 0 | 1 | 360, 180 | 756, 320 | OUT |
| Card outline, two pens | stroke-dashoffset | 1.02 | 0 | 160, 300 | 380, 620 | PEN |
| Card surface and resting edge | opacity | 0 | 1 | 430, 180 | 960, 320 | OUT |
| Card outline lets go | opacity | 1 | 0 | 520, 90 | 1120, 170 | IN |
| Tile outline | stroke-dashoffset | 1.02 | 0 | 330, 180 | 800, 320 | PEN |
| Symbol and arrow forms | stroke-dashoffset | 1.02 | 0 | 380, 220 | 900, 380 | PEN |
| Tile colour | opacity and scale | 0 and .5 | 1 and 1 | 500, 140 | 1140, 240 | OUT |
| Symbol colour | stroke | line colour | its ink | 500, 140 | 1140, 240 | linear |
| Tile outline lets go | opacity | 1 | 0 | 500, 90 | 1140, 170 | IN |
| Text outlines, line n | stroke-dashoffset | 85 | 0 | 430 + 30n, 170 | 980 + 60n, 320 | PEN |
| Name and kind: ink in | opacity | 0 | 1 | 596, 110 | 1296, 200 | linear |
| About, three lines: ink in | opacity | 0 | 1 | 686, 110 | 1476, 200 | linear |
| Why now: ink in | opacity | 0 | 1 | 716, 110 | 1536, 200 | linear |
| Text outlines let go, with their ink | opacity | 1 | 0 | same as the ink | same as the ink | IN |
| Mark i outline | stroke-dashoffset | 1.02 | 0 | 590 + 45i, 150 | 1240 + 80i, 280 | PEN |
| Mark i form | stroke-dashoffset | 1.02 | 0 | 635 + 45i, 150 | 1324 + 80i, 280 | PEN |
| Mark i surface | opacity | 0 | 1 | 680 + 45i, 60 | 1408 + 80i, 112 | OUT |
| Mark i label | opacity | 0 | 1 | 680 + 45i, 105 | 1408 + 80i, 196 | OUT |
| Mark i outline lets go | opacity | 1 | 0 | 710 + 45i, 90 | 1464 + 80i, 170 | IN |
| Button i outline | stroke-dashoffset | 1.02 | 0 | 690 + 20i, 112 | 1420 + 40i, 192 | PEN |
| Not now surface | opacity | 0 | 1 | 760, 70 | 1540, 120 | OUT |
| Begin ink | translateX, inside the button | -101% | 0 | 752, 98 | 1532, 168 | MOVE |
| Button i label | opacity | 0 | 1 | 767 + 20i, 63 | 1552 + 40i, 108 | OUT |
| Button i outline lets go | opacity | 1 | 0 | 788 + 20i, 90 | 1588 + 40i, 170 | IN |
| **End** | | | | **898** | **1798** | |

A card with more lines runs a little longer: 30 ms a line in M1, 60 in M2. Marks and buttons keep their times, so past eight lines the ink lands after the buttons. Keep cards under that.

### Not now, the reverse

| Element | Property | From | To | M1 | M2 | Ease |
|---|---|---|---|---|---|---|
| All ink and all surfaces | opacity | 1 | 0 | 0, 110 | 0, 150 | IN |
| All outlines come up under the ink | opacity | 0 | 1 | 0, 110 | 0, 150 | OUT |
| Outlines run back to where they started | stroke-dashoffset | 0 | 1.02 | 55, 200 | 75, 280 | IN |
| Symbol forms | stroke-dashoffset | 0 | 1.02 | 44, 160 | 60, 224 | IN |
| Text outlines | stroke-dashoffset | 0 | 85 | 55, 160 | 75, 224 | IN |
| Room closes | translateY | 0 | its height | 235, 220 | 327, 300 | MOVE |
| **End** | | | | **455** | **627** | |

## How Insight makes room

The room opens first, as empty surface. Then the card draws into it.

Insight does not resize and its text does not move by a pixel. A plate of the panel's own colour rises over the foot of it, with a 44 px soft top edge. The text is covered from the bottom, line by line. The plate's gradient is held still while the plate moves, so its edge does not show. Insight's scroll area is given padding at the bottom, equal to the cards' height, so every line can still be scrolled to.

**This replaces `rvFrame`, and it fixes a jolt.** Moving the border from `#rpanel` to `#rcol` makes Insight 2 px narrower, 276 to 274. That is enough to rewrap it: "service and truth" becomes "service and", new line, "truth". Every line below jumps. It also drops the panel's outer glow. Leave `#rpanel` exactly as it is. Measured here: every line of Insight is at the same position before, during and after.

On a phone the card is part of the page. The content below steps down by the card's height, and the card draws into the gap.

## A second and a third card

It draws **under** the one that is open, **folded**: symbol, name, kind. The room it needs is 70 px. The open card steps up by that much, and stays open.

**This differs from the build in progress**, where the newest card goes on top, opens itself, and folds the one being read. That would move the words under a person's eyes and take the card they were about to press. If the order stays newest first, the function still works, but the folding of the old card has to be animated too, and it is not here.

After "Not now", the cards still waiting stay where they are, folded. The next one does not spring open. They just said not now.

## Rules around it

- **Nothing before.** No line, no frame, no element. Remove `#rvlip`.
- **A way out.** A press on the card, a Tab into it, or turning the phone finishes the drawing at once. The press still lands on what it hit.
- **Never takes the focus.** After "Not now", if the keyboard was in the card, focus goes to the next card.
- **On a phone, wait until it can be seen.** If the place is off the screen, hold the reveal until it scrolls in (`IntersectionObserver`, once). Never scroll the page for them. The demo scrolls only because it is a demo.
- **Do not rewrite `RV.el.innerHTML` while it draws.** `rvPaint` should wait for the promise. A rewrite would cut to the finished card.
- **When the browser tab is hidden** the card is simply there.

## Reduced motion

`rbStill()` true: both functions return at once and touch nothing. The card is present, or gone. No fade in its place. Checked with the system setting at both widths: 0 animations created.

## The code

### CSS

```css
/* ===== REVEAL: the foot of the right panel, and the card that draws itself ===== */
#rcol{position:relative}
.rvw{position:absolute;inset:1px;z-index:4;border-radius:19px;overflow:hidden;pointer-events:none}
.rvf{position:absolute;left:0;right:0;bottom:0;pointer-events:auto}
.rvp{position:relative;box-sizing:border-box;padding:18px 20px 20px;display:flex;flex-direction:column;gap:8px}
.rvf>.rvp{max-height:calc((100vh - 140px)*.66);overflow-y:auto;scrollbar-width:none}
.rvp>.r11-sch{position:relative;z-index:1}
.rv-veil{position:absolute;left:0;right:0;top:-72px;bottom:0;overflow:hidden;pointer-events:none;-webkit-mask-image:linear-gradient(transparent,#000 44px);mask-image:linear-gradient(transparent,#000 44px)}
.rv-veil>i{position:absolute;left:0;right:0;bottom:0}
.rv-div{position:absolute;left:20px;right:20px;top:0;height:1px;background:var(--rv-hair,rgba(20,23,28,.11));transform-origin:0 50%}
/* phone, and pages with no right panel: the cards bring their own frame */
.rvp.framed{padding:15px}
body:has(.rvp.framed){overflow-anchor:none} /* or the browser scrolls the new card out of sight above */
.rv-frame{position:absolute;inset:0;border-radius:16px;border:1px solid rgb(176,200,214);background:linear-gradient(180deg,#EEF1F2,#E3EAEE);transform-origin:50% 0}
/* only while it draws: the real boxes are bare, the drawing layer behind them carries the paint */
.rvm{position:absolute;inset:0;pointer-events:none;z-index:0}
.rvm svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;fill:none;stroke:var(--rvm-line,#2F6E92);stroke-width:1}
.rvm b{position:absolute;box-sizing:border-box;overflow:hidden}
.rvm b>i{position:absolute;inset:-1px}
.rvm-on,.rvm-on .rv-ti,.rvm-on .rv-to button,.rvm-on .rv-b button{background:none!important;border-color:transparent!important;box-shadow:none!important;transition:none!important}
```

### Markup it needs

```html
<!-- right panel: a child of #rcol, beside #rpanel -->
<div class="rvw"><div class="rvf">
  <div class="rv-veil"><i></i></div><div class="rv-div"></div>
  <section class="rvp"> cards, .r11-sch </section>
</div></div>

<!-- phone, and Story, which has no right panel -->
<section class="rvp framed"><div class="rv-frame"></div> cards </section>
```

```js
/* once, when the right panel's foot is made: the plate wears the panel's own surface */
i.style.cssText='height:'+rpanel.clientHeight+'px;background:'+getComputedStyle(rpanel).background;
/* after any change of cards: Insight can still be scrolled to its end */
rpanel.style.setProperty('padding-bottom',pan.offsetHeight+'px','important');   /* removeProperty when the last card goes */
```

Remake the plate's height when the window changes size. The `.framed` padding, border and gradient come off `.rvp` and go on `.rv-frame`, because the frame has to be drawn apart from its contents.

### JavaScript

Put the card in its place first. Then call `revealMaterialise(el)`. It replaces the stand-in in `revealcards.js`: take out `.rv-in`, its keyframe and `RV_IN_MS` with it. `el` is the new card, or `.rvp` itself when the whole panel is new, which is what `rvPaint` already passes. For "Not now": `revealDematerialise(el).then(remove it)`. The second argument, `'M1'` or `'M2'`, is optional.

```js
/* ===== REVEAL: revealMaterialise(el) draws a card that is already in its place in .rvp.
   revealDematerialise(el) undoes it and resolves when el may be removed.
   Both: transform, opacity and stroke-dashoffset only. One batch of reads, one batch of writes, nothing left behind. */
var RVM_OUT='cubic-bezier(.22,1,.36,1)',RVM_IN='cubic-bezier(.4,0,1,1)',RVM_MOVE='cubic-bezier(.4,0,.2,1)',RVM_PEN='cubic-bezier(.37,0,.63,1)';
/* [start, duration] in ms. text, mark and btn also carry a stagger */
var RVM_T={
 M1:{room:[0,260],div:[120,220],line:[160,300],fill:[430,180],tile:[330,180],glyph:[380,220],tint:[500,140],text:[430,170,30],ink:110,mark:[590,150,45],btn:[690,140,20],settle:90,out:[110,200,220]},
 M2:{room:[0,420],div:[260,380],line:[380,620],fill:[960,320],tile:[800,320],glyph:[900,380],tint:[1140,240],text:[980,320,60],ink:200,mark:[1240,280,80],btn:[1420,240,40],settle:170,out:[150,280,300]}};
var RVM_USE='M1';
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
function rvmRig(el,whole){var pan=el.closest('.rvp'),o=pan.getBoundingClientRect(),st=pan.scrollTop,cx=document.createElement('canvas').getContext('2d'),q=function(s){return [].slice.call(el.querySelectorAll(s));};
 var box=function(e){var r=e.getBoundingClientRect(),s=getComputedStyle(e);return {e:e,x:r.left-o.left,y:r.top-o.top+st,w:r.width,h:r.height,r:parseFloat(s.borderTopLeftRadius),bg:s.backgroundColor,bd:s.borderTopWidth+' solid '+s.borderTopColor};};
 var fr=whole&&pan.querySelector('.rv-frame'),g={pan:pan,line:getComputedStyle(pan).getPropertyValue('--rvm-line').trim()||'#2F6E92',frame:fr?box(fr):null,card:box(el),tile:q('.rv-ti').map(box),mark:q('.rv-to button').map(box),btn:q('.rv-b button').map(box),
  text:q('.rv-nm,.rv-l,.rv-q').map(function(e){return {e:e,l:rvmLines(e,{left:o.left,top:o.top-st},cx)};}),glyph:q('.rv-ti path,.r11-chev path'),ink:getComputedStyle(el.querySelector('.rv-ti')).color,mg:q('.rv-to path'),ml:q('.rv-to span')};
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
/* what steps aside for a card of height d. in the panel the foot is fixed, so what is above moves. in a framed place the top is fixed, so what is below moves */
function rvmRoom(L,el,pan,solo,from,to,at,ms,ez){var framed=pan.classList.contains('framed'),d=el.offsetHeight+8,mv=function(e,a,b){rvmA(L,e,[{transform:'translateY('+a+'px)'},{transform:'translateY('+b+'px)'}],at,ms,ez);},k=el;
 if(!framed){var ft=pan.parentNode,v=ft.querySelector('.rv-veil'),D=solo?pan.offsetHeight+72:d;mv(v,D*from,D*to);mv(v.firstChild,-D*from,-D*to);if(solo)return;mv(ft.querySelector('.rv-div'),d*from,d*to);while(k=k.previousElementSibling)if(k.classList.contains('r11-sch'))mv(k,d*from,d*to);return;}
 var H=pan.offsetHeight,g=solo?H+(parseFloat(getComputedStyle(pan.parentNode).rowGap)||0):d,y=pan.getBoundingClientRect().top;
 [].filter.call(pan.parentNode.children,function(e){return e!==pan&&e.offsetHeight&&e.getBoundingClientRect().top>y;}).forEach(function(e){mv(e,-g*from,-g*to);});
 if(!solo){rvmA(L,pan.querySelector('.rv-frame'),[{transform:'scaleY('+(1-d*from/H)+')'},{transform:'scaleY('+(1-d*to/H)+')'}],at,ms,ez);while(k=k.nextElementSibling)if(k.classList.contains('r11-sch'))mv(k,-d*from,-d*to);}}
function rvmRun(L,pan,end){return new Promise(function(done){var over=false,W=innerWidth,rz=function(){if(innerWidth!==W)fin();},fin=function(){if(over)return;over=true;pan.removeEventListener('pointerdown',fin,true);pan.removeEventListener('focusin',fin,true);removeEventListener('resize',rz);end();L.forEach(function(a){a.cancel();});done();};
 /* the way out: a press, a Tab into the card or a turned phone finishes it at once */
 pan.addEventListener('pointerdown',fin,true);pan.addEventListener('focusin',fin,true);addEventListener('resize',rz);Promise.all(L.map(function(a){return a.finished;})).then(fin,fin);});}
function revealMaterialise(el,use){if(rvmStill())return Promise.resolve();
 var T=RVM_T[use||RVM_USE],L=[],pan=el.closest('.rvp'),all=[].slice.call(pan.querySelectorAll('.r11-sch')),whole=el===pan||all.length===1,rigs;if(el===pan)el=all[0];
 rvmRoom(L,el,pan,whole,1,0,T.room[0],T.room[1],RVM_MOVE);
 rigs=(whole?all:[el]).map(function(c,i){return rvmRig(c,whole&&!i);});rigs.forEach(function(g,i){rvmDraw(L,g,T,i*110,whole&&!i);});
 return rvmRun(L,pan,function(){rigs.forEach(function(g){g.end();});});}
function rvmDraw(L,g,T,z0,first){var A=function(e,f,d,t,z){rvmA(L,e,f,d+z0,t,z);},pan=g.pan,fr=pan.querySelector('.rv-frame'),
  draw=function(p,d,t){A(p,[{strokeDashoffset:1.02},{strokeDashoffset:0}],d,t,RVM_PEN);},op=function(e,d,t,z){A(e,[{opacity:0},{opacity:1}],d,t,z||RVM_OUT);},
  gone=function(e,d,t){A(e,[{opacity:1},{opacity:0}],d,t,RVM_IN);},pens=function(b,d,t,f){b.p.forEach(function(p){draw(p,d,t);gone(p,f,T.settle);});};
 if(g.frame){pens(g.frame,T.div[0],T.line[1],T.fill[0]);op(fr,T.div[0]+T.line[1]*.8,T.fill[1]);}
 else if(first)A(pan.parentNode.querySelector('.rv-div'),[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],T.div[0],T.div[1],RVM_PEN);
 /* the card: outline, then its surface under the outline as the outline lets go */
 pens(g.card,T.line[0],T.line[1],T.fill[0]+T.fill[1]*.5);op(g.card.f,T.fill[0],T.fill[1]);
 /* the symbol: tile, form, then its colour from the middle out */
 g.tile.forEach(function(b){pens(b,T.tile[0],T.tile[1],T.tint[0]);A(b.f,[{opacity:0,transform:'scale(.5)'},{opacity:1,transform:'none'}],T.tint[0],T.tint[1],RVM_OUT);});
 g.glyph.forEach(function(p,i){draw(p,T.glyph[0],T.glyph[1]);if(p.closest('.rv-ti'))A(p,[{stroke:g.line},{stroke:g.ink}],T.tint[0],T.tint[1],'linear');});
 /* the words: every letter's outline at once, line after line, then the ink */
 var n=0;g.text.forEach(function(t){var D=T.text[0]+(n+t.v.length-1)*T.text[2]+T.text[1]*.8;
  t.v.forEach(function(x){A(x,[{strokeDashoffset:85},{strokeDashoffset:0}],T.text[0]+n++*T.text[2],T.text[1],RVM_PEN);gone(x,D,T.ink);});op(t.e,D,T.ink,'linear');});
 g.mark.forEach(function(b,i){var d=T.mark[0]+i*T.mark[2],m=T.mark[1];pens(b,d,m,d+m*.8);op(b.f,d+m*.6,m*.4);op(g.ml[i],d+m*.6,m*.7);
  g.mg.forEach(function(p){if(b.e.contains(p))draw(p,d+m*.3,m);});});
 g.btn.forEach(function(b,i){var d=T.btn[0]+i*T.btn[2],m=T.btn[1];pens(b,d,m*.8,d+m*.7);
  if(b.wipe)A(b.f.firstChild,[{transform:'translateX(-101%)'},{transform:'none'}],d+m*.3,m*.7,RVM_MOVE);else op(b.f,d+m*.5,m*.5);op(b.e,d+m*.55,m*.45);});}
/* the reverse: ink out, lines back to the corner they came from, then the room closes. The caller removes el when it resolves */
function revealDematerialise(el,use){if(rvmStill())return Promise.resolve();
 var T=RVM_T[use||RVM_USE].out,L=[],pan=el.closest('.rvp'),fr=pan.querySelector('.rv-frame'),solo=pan.querySelectorAll('.r11-sch').length===1,R=T[0]*.5+T[1];
 rvmRoom(L,el,pan,solo,0,1,R*.92,T[2],RVM_MOVE);var g=rvmRig(el,solo);
 var off=function(e,d,t){rvmA(L,e,[{opacity:1},{opacity:0}],d,t,RVM_IN);},up=function(e){rvmA(L,e,[{opacity:0},{opacity:1}],0,T[0],RVM_OUT);};
 g.text.forEach(function(t){off(t.e,0,T[0]);t.v.forEach(function(x){up(x);rvmA(L,x,[{strokeDashoffset:0},{strokeDashoffset:85}],T[0]*.5,T[1]*.8,RVM_IN);});});
 g.ml.concat(g.btn.map(function(b){return b.e;})).forEach(function(e){off(e,0,T[0]);});
 g.all.forEach(function(b){off(b.f,0,T[0]);b.p.forEach(function(p){up(p);rvmA(L,p,[{strokeDashoffset:0},{strokeDashoffset:1.02}],T[0]*.5,T[1],RVM_IN);});});
 g.glyph.concat(g.mg).forEach(function(p){rvmA(L,p,[{strokeDashoffset:0},{strokeDashoffset:1.02}],T[0]*.4,T[1]*.8,RVM_IN);});
 if(solo)off(fr||pan.parentNode.querySelector('.rv-div'),T[0]*.5,T[1]);
 /* hold the end state until the caller has taken el out, so nothing flashes back */
 return rvmRun(L,pan,function(){el.style.display='none';g.end();});}
```

## Dark theme

The app ships one light today, Snow. There is no dark theme to test in. Dark was checked by putting this panel on the dark tokens still in `head.html` (`--panel` `#1A1D26`, `--ink` `#EFEDE8`). The motion is the same to the millisecond. Two values change, on `body`:

- `--rvm-line`: `#7EB8D4` in place of `#2F6E92`
- `--rv-hair`: `rgba(255,255,255,.12)` in place of `rgba(20,23,28,.11)`

The symbol is drawn in the line colour and turns to its own ink as the tile fills. That is needed on dark: its ink is near black and would be drawn unseen. The card's own colours are typed as light values, so a dark theme would need them changed too. `src/dark.css` has a set that works.

## Cost

**The budget:** 16.7 ms a frame, so no frame is dropped on a 60 Hz screen. The one set-up call: under 100 ms on a phone four times slower than a laptop. Nothing running at rest.

**What it is.** Only transform, opacity and stroke-dashoffset move, plus the colour of the one symbol's stroke. Transform and opacity can run on the graphics card. The line drawing and the symbol's colour cannot: they are repainted by the main thread each frame, inside the small area of the card. 64 animations for the first card at 1600, 67 at 390, 22 for a folded second card. Zero after it ends, and no leftover element. All positions are read once, then all is written once. No layout is forced while it runs.

**Measured** in Chromium at 4x processor slowdown, no graphics card, three runs, middle frame time in ms, best to worst run:

| | M1 arrives | M2 arrives | Second card | Not now | Page doing nothing |
|---|---|---|---|---|---|
| 390 by 844 | 16.7 to 50 | 16.7 to 33.4 | 16.7 | 16.7 to 33.3 | 16.7 |
| 1600 by 1000 | 33.3 to 100 | 50 to 66.7 | 33.4 to 83.3 | 33.4 to 150 | 16.7 to 33.3 |

The set-up call took 35 to 254 ms at 390 and 61 to 182 ms at 1600.

**So: the phone size meets the frame budget when the machine is free, and the desktop size does not meet it here.** Other work was using this machine throughout, which is why the runs are so far apart. A later run under a heavier load was slower still (`check.txt`). At 1600 without a graphics card, repainting the page is most of the cost. A real computer has one, and should do much better, but that has not been measured. **Do this before it ships:** record it once on a real laptop and a real phone. If it drops frames, the first thing to cut is the letter outlines on the "why now" line. The avatar's own drawing was stopped for these figures, so they are the reveal and the page, not the avatar.

**Behaviour, checked on the final code at both widths, all passing:** Insight's text does not move. Focus is not taken. The finished card is the same, pixel for pixel, as one that was never animated. A press while it draws finishes it. After the last "Not now" the panel is gone. No page errors. Three cards handed in at once also draw, 110 ms apart, 926 ms in all.

## Files

- `materialise.html`: the page. Tap Play M1, Play M2, Second card, Not now, Dark, No motion, Right side, Phone. Opens as a plain file.
- `M1-vs-M2.mp4`: both, side by side, the right panel only. **The one to send him.**
- `M1-panel.mp4`, `M2-panel.mp4`: the right panel. `M1-desktop.mp4`, `M2-desktop.mp4`: the whole page at 1600 by 1000. `M1-phone.mp4`, `M2-phone.mp4`: 390 by 844. `M2-dark-panel.mp4`: dark.
- `M1-filmstrip.png`, `M2-filmstrip.png`: eight frames each.
- `text-alternatives.png`: the five ways to bring in text.
- `raw/`: the same runs through Playwright's `recordVideo`, in real time. This machine has no graphics card and draws the avatar in software, so they drop frames. They show that it runs. They do not show how it looks.
- `src/`: the source, and the scripts that made all of it.

The clips above `raw/` are frame exact: the page was stepped a sixtieth of a second at a time and photographed. They show the intended timing, not a speed test. They were filmed just before a last tidy of the code. The final code was compared at 45 moments across five sequences: the card and panel are drawn identically, pixel for pixel.

Not checked: Safari, Firefox, a real phone, or the Story page on a desktop.
