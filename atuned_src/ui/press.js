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
