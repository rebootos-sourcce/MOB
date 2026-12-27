/* EVERY BUTTON ANSWERS A PRESS. 27 December. It gives a little under the
   finger (0.97, in 120ms) and comes back on the house curve (220ms). Run by
   element.animate with composite add, so it sits on top of whatever transform
   the control already has, touches no rule, and leaves nothing behind: the
   text is drawn crisp again the moment it lands.

   NOT ON A SCROLL OR A DRAG. A finger waits PRESSFX_WAIT before anything
   moves, and either one that travels PRESSFX_SLOP lets go. Still under Quiet
   and reduced motion (rbStill). Games, the badges, the reveal panels, the
   intro, the first run sheet and SeaQ's own circle are left as they are, and
   so are the few controls that already had a press of their own. */
var PRESSFX_WHAT='button,[role=button],[role=tab],[role=switch],[role=menuitem],[role=menuitemcheckbox],[role=radio],summary,a.btn,a.pm-it,.kbx-r1,.kbx-sh,.cs-r,.kb[tabindex]';
var PRESSFX_NOT='#boot,#games,.obx,.st-glow,.ach-ic,.ach-ban,.rvc-veil,.bm-pt,.ins-pb,.ins-harm,.rb-orb,.rb-flow,.st-mini-link';
var PRESSFX_WAIT=60, PRESSFX_SLOP=8;
(function(){
 var held=null;
 function still(){ return typeof rbStill==='function'&&rbStill(); }
 function find(t){
  var el=t&&t.closest?t.closest(PRESSFX_WHAT):null;
  if(!el||el.disabled||el.getAttribute('aria-disabled')==='true'||el.closest(PRESSFX_NOT))return null;
  return el.querySelector('canvas')?null:el; }
 /* the top menu's pills are measured off the buttons' own boxes (ui/navpour.js),
    so there the words and the mark give and the box does not. An inline or a
    drawn (SVG) target cannot be scaled, so it dims instead */
 function parts(el){
  if(el.matches('.secb,.tabtop,.qkb')&&el.children.length)return [].slice.call(el.children);
  return [el]; }
 function down(el){
  return parts(el).map(function(n){
   var dim=!(n instanceof HTMLElement)&&!(n instanceof SVGSVGElement)
     ||(n instanceof HTMLElement&&getComputedStyle(n).display==='inline');
   var w=n.getBoundingClientRect().width, to=dim?{opacity:.6}:{transform:'scale('+(w>240?.985:.97)+')'};
   var from=dim?{opacity:1}:{transform:'scale(1)'};
   var comp=dim?'replace':'add';
   var a=n.animate([from,to],{duration:120,easing:MOTION.css.out,fill:'forwards',composite:comp});
   a.id='pressfx';
   return {n:n,a:a,from:from,to:to,comp:comp}; }); }
 function up(list){
  list.forEach(function(p){
   p.a.finished.then(function(){
    var b=p.n.animate([p.to,p.from],{duration:220,easing:MOTION.css.out,composite:p.comp});
    b.id='pressfx'; p.a.cancel(); },function(){}); }); }
 function start(){ if(held&&!held.list){ clearTimeout(held.t); held.list=down(held.el); } }
 function end(tapped){
  if(!held)return;
  clearTimeout(held.t);
  if(tapped)start();
  if(held.list)up(held.list);
  held=null; }
 document.addEventListener('pointerdown',function(e){
  end(false);
  if(e.button!==0||still())return;
  var el=find(e.target); if(!el)return;
  held={el:el,id:e.pointerId,x:e.clientX,y:e.clientY,list:null,t:0};
  if(e.pointerType==='mouse')start(); else held.t=setTimeout(start,PRESSFX_WAIT);
 },true);
 document.addEventListener('pointermove',function(e){
  if(held&&e.pointerId===held.id&&Math.hypot(e.clientX-held.x,e.clientY-held.y)>PRESSFX_SLOP)end(false);},true);
 document.addEventListener('pointerup',function(e){ if(held&&e.pointerId===held.id)end(true); },true);
 document.addEventListener('pointercancel',function(e){ if(held&&e.pointerId===held.id)end(false); },true);
 document.addEventListener('keydown',function(e){
  if(e.repeat||(e.key!=='Enter'&&e.key!==' ')||still())return;
  var el=find(e.target); if(!el||el!==e.target)return;
  end(false); held={el:el,id:'key',list:null,t:0}; start(); },true);
 document.addEventListener('keyup',function(e){ if(held&&held.id==='key')end(true); },true);
 addEventListener('blur',function(){ end(false); });
})();

/* NO HOVER LEFT STUCK ON A PHONE, 27 December. A tap leaves :hover behind, so
   where the screen cannot hover, the looks a hover gives its own control (a
   lift, a grow, a change of color) are taken out of the rules. A hover that
   opens or shows something is left alone: there, the tap is the way in. */
var HOVERFX_LOOK=/^(transform|translate|scale|box-shadow|filter|color|fill|stroke|background|border|text-decoration|outline)/;
function hoverfxSplit(t){
 var out=[], d=0, a=0, i, c;
 for(i=0;i<t.length;i++){ c=t[i]; if(c==='(')d++; else if(c===')')d--; else if(c===','&&!d){ out.push(t.slice(a,i).trim()); a=i+1; } }
 out.push(t.slice(a).trim()); return out; }
function hoverfxOwn(s){ return /:hover(?::not\((?:[^()]|\([^()]*\))*\)|:[a-z-]+)*$/.test(s); }
function hoverfxStrip(host){
 var list=host.cssRules, i, r;
 for(i=list.length-1;i>=0;i--){
  r=list[i];
  if(r.media&&/hover/.test(r.media.mediaText))continue;
  if(!r.selectorText){ if(r.cssRules&&!r.name)hoverfxStrip(r); continue; }
  if(r.selectorText.indexOf(':hover')<0)continue;
  var all=hoverfxSplit(r.selectorText), keep=all.filter(function(s){ return !hoverfxOwn(s); });
  if(keep.length===all.length)continue;
  var props=[].slice.call(r.style), look=props.filter(function(p){ return HOVERFX_LOOK.test(p); });
  if(!look.length)continue;
  /* the other selectors keep the rule whole; the hover ones keep what is not a look */
  var own=all.filter(hoverfxOwn), css=r.style.cssText;
  if(keep.length){ r.selectorText=keep.join(','); if(look.length<props.length){ host.insertRule(own.join(',')+'{'+css+'}',i+1); r=host.cssRules[i+1]; } else continue; }
  look.forEach(function(p){ r.style.removeProperty(p); }); } }
/* most parts of the app add their own style when first opened, so it watches */
if(window.matchMedia&&matchMedia('(hover: none)').matches){
 var hoverfxAll=function(){ [].forEach.call(document.styleSheets,function(s){ try{ hoverfxStrip(s); }catch(e){} }); };
 hoverfxAll();
 new MutationObserver(hoverfxAll).observe(document.head,{childList:true,subtree:true}); }

/* THE KEYBOARD KEEPS ITS PLACE, 27 December. A press that redraws its own
   panel used to drop focus to the page. The control's twin takes it back: the
   same id, or the same kind carrying the same data, or the same one in line.
   Only when focus has fallen all the way out, so a press that moves a person
   somewhere on purpose is left alone. */
(function(){
 function mark(el){
  if(el.id)return {id:el.id};
  var data=[].filter.call(el.attributes,function(a){ return a.name.indexOf('data-')===0; })
   .map(function(a){ return '['+a.name+'="'+CSS.escape(a.value)+'"]'; }).join('');
  var sel=el.tagName.toLowerCase()+[].slice.call(el.classList,0,1).map(function(c){ return '.'+CSS.escape(c); }).join('')+data;
  return {sel:sel, n:[].indexOf.call(document.querySelectorAll(sel),el)}; }
 function back(el,m){
  var at=document.activeElement;
  if(at&&at!==document.body&&at!==el)return;
  if(el.isConnected&&el.getClientRects().length)return;
  var all=m.id?[document.getElementById(m.id)]:document.querySelectorAll(m.sel);
  var twin=all[m.n]||all[0];
  if(twin&&twin!==el&&twin.getClientRects().length)twin.focus({preventScroll:true}); }
 document.addEventListener('keydown',function(e){
  if(e.repeat||(e.key!=='Enter'&&e.key!==' '))return;
  var el=document.activeElement;
  if(!el||el===document.body||!el.matches(PRESSFX_WHAT))return;
  var m=mark(el);
  [0,80,350].forEach(function(ms){ setTimeout(function(){ back(el,m); },ms+(e.key===' '?120:0)); });
 },true);
})();
