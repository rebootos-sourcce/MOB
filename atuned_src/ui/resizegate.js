
/* ============================================================
   ONE REDRAW A FRAME, HOWEVER MANY TIMES THE WINDOW MOVES, 24 December.

   Each surface used to answer the window's resize event with its own
   listener and redraw inside it, and several watched their own box with a
   ResizeObserver as well. Measured: thirty resize events inside one frame
   laid the wheel out thirty times and repainted both rails thirty times, and
   twenty nine of those were never on screen.

   So a surface asks here instead. atuResize(fn) runs fn after the window has
   moved, atuFrame(fn) runs it for any other reason (an observer), and each fn
   runs at most once in a frame, in the order asked, reading the box as it is
   by then: the last size wins. The resize event is delivered ahead of the
   frame's own callbacks, so nothing on screen is a frame later than it was.

   THE FRAME LOOPS FLUSH IT FIRST. Sizing a canvas clears it. A loop's callback
   was queued a frame ago and this one just now, so left alone the loop drew
   and the resize wiped the drawing after it, a blank wheel on every frame of
   a drag. loop() in ui/ui.js and coneTick() in ui/cone.js call atuFlush
   before they draw.
   ============================================================ */
var RZ_ON=[], RZ_Q=[], RZ_RAF=0;
function atuFrame(fn){
 if(RZ_Q.indexOf(fn)<0)RZ_Q.push(fn);
 if(!RZ_RAF)RZ_RAF=requestAnimationFrame(atuFlush);}
function atuFlush(){
 if(RZ_RAF){cancelAnimationFrame(RZ_RAF); RZ_RAF=0;}
 if(!RZ_Q.length)return;
 var q=RZ_Q; RZ_Q=[];
 /* a listener that throws never stopped the one after it, so nor does this:
    the error is thrown again on its own and the rest still redraw */
 q.forEach(function(fn){try{fn();}catch(e){setTimeout(function(){throw e;},0);}});}
/* asked for twice, held once, the way addEventListener does */
function atuResize(fn){if(RZ_ON.indexOf(fn)<0)RZ_ON.push(fn);}
/* the visual viewport moves on its own (an on screen keyboard), and is coalesced the same way */
function atuViewport(fn){var v=window.visualViewport; if(!v)return;
 var go=function(){atuFrame(fn);}; v.addEventListener('resize',go); v.addEventListener('scroll',go);}
/* and a surface that has closed is not placed by a frame it left waiting */
function atuResizeOff(fn){
 RZ_ON=RZ_ON.filter(function(f){return f!==fn;});
 RZ_Q=RZ_Q.filter(function(f){return f!==fn;});}
addEventListener('resize',function(){RZ_ON.forEach(atuFrame);});

/* NO :has() ASKS ABOUT AN INLINE STYLE, 26 December. A selector such as :has(#rel[style*="flex"]) makes every
   style write anywhere in the document, a hit button or a glow moved each frame, restyle html and body before the
   next one: on the Compass that was most of its style work. The four elements the sheet asks about carry their
   inline display as data-d instead, kept here so no code that opens or closes them has to know. */
(function(){
 if(typeof MutationObserver==='undefined')return;
 function said(el){var d=el.style.display; if(el.getAttribute('data-d')!==d)el.setAttribute('data-d',d);}
 var watch=new MutationObserver(function(L){L.forEach(function(m){said(m.target);});});
 ['rdrill-none','login','ob','rel'].forEach(function(id){var el=document.getElementById(id); if(!el)return;
  said(el); watch.observe(el,{attributes:true,attributeFilter:['style']});});})();
