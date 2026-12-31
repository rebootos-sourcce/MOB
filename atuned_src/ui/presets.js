/* ============================================================
   THE PRESETS, 31 December (DECISIONS.md, "The quick release gets ten presets,
   with a library behind them"). Ten buttons on the Quick page and a library
   behind one small control. A button carries a short name; pressing it sends
   the belief behind the name into the page's own box, where the person can add
   their part, and Start is the press the page already has (qpgGenerate).
   Nothing here plans, spends or keeps anything of its own.

   One button everywhere: wide, short, the name inside on one line, with the
   page's white edge and the Story buttons' lift. PRESET_SYM puts the line
   symbol at its left.
   NOT WIRED YET: the habit preset's five word release; it opens the usual one.
   ============================================================ */
/* the art director's sixteen line symbols, one grammar: 24 box, one open line. [path, the seat the belief
   sits in]. The seats are the team's pick; each line's own address decides it once the library is wired */
var PRESET_IC={
 good:['M12.0 3.4L14.3 9.4L20.7 9.8L15.7 13.8L17.4 20.0L12.0 16.5L6.6 20.0L8.3 13.8L3.3 9.8L9.7 9.4Z','solar'],
 look:['M12 2.5a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13zM10.5 15.4v4.7a1.5 1.5 0 0 0 3 0v-4.7M9.3 10.2l3.4-3.4M12.4 11.2l2-2','solar'],
 worry:['M12.0 12.8L11.7 12.9L11.4 13.0L11.1 12.9L10.7 12.7L10.4 12.4L10.2 12.0L10.1 11.5L10.1 10.9L10.3 10.3L10.7 9.8L11.3 9.4L12.0 9.2L12.8 9.1L13.6 9.2L14.4 9.6L15.1 10.2L15.6 11.0L15.9 12.0L15.9 13.0L15.7 14.1L15.1 15.1L14.3 15.9L13.2 16.6L12.0 16.9L10.7 16.9L9.4 16.5L8.2 15.8L7.2 14.8L6.4 13.5L6.1 12.0L6.1 10.4L6.6 8.9L7.4 7.4L8.7 6.3L10.2 5.5L12.0 5.0L13.8 5.1L15.6 5.7L17.3 6.7L18.6 8.2L19.5 10.0L20.0 12.0L19.9 14.1L19.2 16.2L18.0 18.0L16.3 19.5L14.3 20.5L12.0 21.0','root'],
 heart:['M12 20.5l-7.6-7.4a5 5 0 0 1 7-7.2l.6.6.6-.6a5 5 0 0 1 7 7.2zM12 6.5l-2 3.4 3.4 2-2 3.4','heart'],
 alone:['M12 6.6a2.3 2.3 0 1 0 0 4.6a2.3 2.3 0 1 0 0-4.6zM8 17a4 4 0 0 1 8 0M20.8 15.6A9.5 9.5 0 0 1 15.6 20.8M8.4 20.8A9.5 9.5 0 0 1 3.2 15.6M3.2 8.4A9.5 9.5 0 0 1 8.4 3.2M15.6 3.2A9.5 9.5 0 0 1 20.8 8.4','heart'],
 heard:['M6.5 9.5a5.5 5.5 0 0 1 11 0c0 3.2-3 4.2-3 7.2a3.3 3.3 0 0 1-6 1.9M9.8 9.6a2.2 2.2 0 0 1 4.4 0c0 1.6-1.7 2-2.2 3.4','throat'],
 trust:['M8 11.5a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0-9zM11.2 12.8L20 4M17 7l2.6 2.6M14.4 9.6l2.4 2.4','heart'],
 think:['M2.5 12s3.5-6.5 9.5-6.5s9.5 6.5 9.5 6.5s-3.5 6.5-9.5 6.5S2.5 12 2.5 12zM12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z','solar'],
 deserve:['M4.5 11v8.5a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1V11M3 7.5h18V11H3zM12 7.5v13M12 7.5c-1.6-4.2-6.2-4-5.6-1.6c.4 1.4 3 1.6 5.6 1.6zM12 7.5c1.6-4.2 6.2-4 5.6-1.6c-.4 1.4-3 1.6-5.6 1.6z','solar'],
 habit:['M19.6 13.6a7.8 7.8 0 1 1-2.3-7.1L20 9M20 4v5h-5','sacral'],
 fear:['M20 14.6A8.5 8.5 0 1 1 9.4 4a6.6 6.6 0 0 0 10.6 10.6zM17.8 3.6a1.4 1.4 0 1 0 0 2.8a1.4 1.4 0 1 0 0-2.8z','root'],
 worth:['M7 4h10l4 5.5l-9 11l-9-11zM3 9.5h18M10 4L8.5 9.5l3.5 11l3.5-11L14 4','solar'],
 control:['M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM12 9.6a2.4 2.4 0 1 0 0 4.8a2.4 2.4 0 1 0 0-4.8zM12 14.4V21M9.7 11.3L3.5 9.2M14.3 11.3l6.2-2.1','solar'],
 love:['M12 20.5l-7.6-7.4a5 5 0 0 1 7-7.2l.6.6.6-.6a5 5 0 0 1 7 7.2z','heart'],
 work:['M5 7.5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2zM9 7.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v1.5M3 13h18','root'],
 away:['M12 4.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7zM5 20.5a7 7 0 0 1 14 0','heart']};
/* Snow's seat set, because this page is paper in every lighting: no seatCol here */
var PRESET_SEAT={root:'#9B4B47',sacral:'#8E6231',solar:'#7E6C29',heart:'#2A7A5C',throat:'#2C6F88'};
/* [symbol, name, line] */
var PRESET_TEN=[
 ['good','Not good enough',"I'm not good enough"],
 ['look','How I look','I hate how I look'],
 ['worry',"Worry that won't stop",'Something bad is going to happen'],
 ['heart','A broken heart',"I can't get over them"],
 ['alone','Feeling alone','Nobody is there for me'],
 ['heard','Not being heard','Nobody listens to me'],
 ['trust','Trusting people',"I can't trust anyone"],
 ['think','What people think','I need everyone to like me'],
 ['deserve','Not deserving it',"I don't deserve good things"],
 ['habit',"A habit I can't stop","I can't stop "]];
/* the library, by what the belief is about. MOCKUP LIST: the names and some
   lines are the team's, and the owner's own lists replace them before it ships */
var PRESET_LIB=[
 ['fear','Fear',[
  ['Fear of the dark',"I'm not safe in the dark"],['Speaking in public',"I'm not safe when everyone looks at me"],
  ["Worry that won't stop",'Something bad is going to happen'],['Being hurt again','If I open, I will be hurt again'],
  ['When they pull away','If they pull away, I did something wrong'],['Being stuck','If I stay, I will be stuck']]],
 ['worth','Worth',[
  ['Not good enough',"I'm not good enough"],['How I look','I hate how I look'],
  ['Not deserving it',"I don't deserve good things"],['Earning it','I have to earn it'],
  ['Too small to be seen','I am too small to be seen'],['Not perfect','It has to be perfect or it does not count']]],
 ['control','Control',[
  ['Letting go','If I let go, it will all fall apart'],['Slowing down','If I slow down, I will lose'],
  ['All on me','If I am not running this, no one is'],['Losing control','If I lost control I would hate it'],
  ['Asking for it','If I say what I want, it will not happen'],["A habit I can't stop","I can't stop "]]],
 ['love','Love',[
  ['A broken heart',"I can't get over them"],['Trusting people',"I can't trust anyone"],
  ['What people think','I need everyone to like me'],['People leaving','If I get serious, people will leave'],
  ['Saying what I mean','If I say what I actually mean, I will be rejected'],['Looking too close','If I look too closely, it will spoil']]],
 ['work','Work',[
  ['Being needed','If I stop helping, nobody will need me'],['Knowing enough','I need to know more before I start'],
  ['Being found out',"They will find out I don't know enough"],['Falling behind','I am falling behind'],
  ['Never finished',"I can't rest until it is done"],['Money','There is never enough money']]],
 ['away','Alone',[
  ['Feeling alone','Nobody is there for me'],['Not being heard','Nobody listens to me'],
  ['Standing out','If I stand out, I will be left out'],['Left out','I feel left out'],
  ['On my own','I have to do it on my own'],['Not belonging',"I don't belong here"]]]];
/* false is words only, true the symbol at the left inside the button */
var PRESET_SYM=true, PRESET_ON='', PRESET_GROUP=0, PRESET_BACK=null;
var PRESET_LIB_IC='M4.5 4.5h6v6h-6zM13.5 4.5h6v6h-6zM4.5 13.5h6v6h-6zM13.5 13.5h6v6h-6z';
function presetSvg(d){
 return PRESET_SYM?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>':'';}
function presetSeat(k){return ' style="--seat:'+PRESET_SEAT[PRESET_IC[k][1]]+'"';}
function presetStill(){
 return matchMedia('(prefers-reduced-motion:reduce)').matches||document.body.classList.contains('rm');}
/* Start is lit while the box holds words, and the pressed button stays marked
   while the box still opens with its line */
function presetSync(){
 var h=document.getElementById('quickpg'), box=document.getElementById('qpg-text'); if(!h||!box)return;
 h.querySelector('.qpg-col').classList.toggle('qpg-lit',!!box.value.trim());
 if(PRESET_ON&&box.value.indexOf(PRESET_ON)!==0)PRESET_ON='';
 [].forEach.call(document.querySelectorAll('[data-line]'),function(b){
  b.setAttribute('aria-pressed',String(b.getAttribute('data-line')===PRESET_ON));});}
function presetLand(line){
 var box=document.getElementById('qpg-text'); if(!box)return;
 PRESET_ON=line; box.value=line;
 /* the page's own handler keeps the words as a typed release is kept */
 box.dispatchEvent(new Event('input',{bubbles:true}));
 box.focus(); box.setSelectionRange(line.length,line.length);}
/* the line glides from the button it was pressed on into the box */
function presetFill(line,from){
 var box=document.getElementById('qpg-text'); if(!box)return;
 if(!from||presetStill()){presetLand(line);return;}
 var a=from.getBoundingClientRect(), b=box.getBoundingClientRect(), s=document.createElement('span');
 s.className='pre-fly'; s.textContent=line; s.setAttribute('aria-hidden','true');
 document.body.appendChild(s);
 var x=a.left+a.width/2-s.offsetWidth/2, y=a.top+a.height/2-s.offsetHeight/2;
 var hint=box.placeholder; box.value=''; box.placeholder='';
 s.animate([{transform:'translate('+x+'px,'+y+'px)',opacity:0},
   {opacity:1,offset:.2},
   {transform:'translate('+b.left+'px,'+(b.top+(b.height-s.offsetHeight)/2)+'px)',opacity:1}],
  {duration:460,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'}).onfinish=function(){s.remove();box.placeholder=hint;presetLand(line);};}
function presetTip(name,line){
 return ' data-tip-k="'+esc(name)+'" data-tip="'+esc(line)+'" data-line="'+esc(line)+'" aria-pressed="false"';}
/* three across: nine presets in three rows, then the habit and the Library share the last row */
function presetTenHtml(){
 return PRESET_TEN.map(function(p){
  return '<button type="button" class="pre-w pre-p"'+presetSeat(p[0])+presetTip(p[1],p[2])+'>'
   +presetSvg(PRESET_IC[p[0]][0])+'<span>'+esc(p[1])+'</span></button>';}).join('')
  +'<button type="button" class="pre-w pre-open" id="pre-open" aria-haspopup="dialog">'+presetSvg(PRESET_LIB_IC)+'<span>Library</span></button>';}
function presetItems(g){
 return g[2].map(function(p){
  return '<button type="button" class="pre-w pre-it"'+presetSeat(g[0])+presetTip(p[0],p[1])+'><span>'+esc(p[0])+'</span></button>';}).join('');}
/* a computer shows all six groups at once; a phone shows one, picked from a row of group buttons */
function presetLibBody(){
 var el=document.getElementById('pre-body'); if(!el)return;
 var one=matchMedia('(max-width:720px)').matches;
 el.className='pre-body '+(one?'pre-one':'pre-all');
 el.innerHTML=one
  ?'<div class="pre-tabs" role="tablist">'+PRESET_LIB.map(function(g,i){
     return '<button type="button" role="tab" class="pre-w pre-tab"'+presetSeat(g[0])+' data-g="'+i+'" aria-selected="'+(i===PRESET_GROUP)+'"><span>'+esc(g[1])+'</span></button>';}).join('')
    +'</div><div class="pre-list" role="tabpanel">'+presetItems(PRESET_LIB[PRESET_GROUP])+'</div>'
  :PRESET_LIB.map(function(g){
    return '<section class="pre-cell" aria-label="'+esc(g[1])+'"><h3>'+esc(g[1])+'</h3><div class="pre-list">'+presetItems(g)+'</div></section>';}).join('');
 presetSync();}
function presetLibClose(){
 var d=document.getElementById('pre-lib'); if(!d)return;
 d.remove(); document.removeEventListener('keydown',presetKey,true);
 if(PRESET_BACK)PRESET_BACK.focus();}
function presetKey(ev){
 if(ev.key==='Escape'){ev.preventDefault();presetLibClose();return;}
 if(ev.key!=='Tab')return;
 var f=document.querySelectorAll('#pre-lib button'), i=[].indexOf.call(f,document.activeElement);
 if(ev.shiftKey?i<=0:i===f.length-1){ev.preventDefault();f[ev.shiftKey?f.length-1:0].focus();}}
function presetLibOpen(){
 presetLibClose();
 PRESET_BACK=document.activeElement;
 var d=document.createElement('div'); d.id='pre-lib';
 d.innerHTML='<div class="pre-card" role="dialog" aria-modal="true" aria-labelledby="pre-h">'
  +'<h2 id="pre-h">Library</h2>'
  +'<button type="button" class="pre-x" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>'
  +'<div id="pre-body"></div></div>';
 document.body.appendChild(d);
 d.onclick=function(ev){
  if(ev.target===d||ev.target.closest('.pre-x')){presetLibClose();return;}
  var t=ev.target.closest('.pre-tab');
  if(t){PRESET_GROUP=+t.getAttribute('data-g'); presetLibBody(); d.querySelector('[aria-selected="true"]').focus(); return;}
  var b=ev.target.closest('.pre-it');
  if(b){var line=b.getAttribute('data-line'); PRESET_BACK=null; presetLibClose();
   presetFill(line,document.getElementById('pre-open'));}};
 document.addEventListener('keydown',presetKey,true);
 presetLibBody();
 d.querySelector('.pre-x').focus();}
/* qpgRender calls this each time it draws the Quick page */
function presetsMount(h){
 var col=h.querySelector('.qpg-col'); if(!col)return;
 if(!col.querySelector('.pre-ten')){
  var w=document.createElement('div'); w.className='pre-ten';
  w.innerHTML=presetTenHtml();
  col.appendChild(w);
  w.onclick=function(ev){
   var b=ev.target.closest('.pre-p'); if(b)presetFill(b.getAttribute('data-line'),b);
   else if(ev.target.closest('.pre-open'))presetLibOpen();};
  h.querySelector('#qpg-text').addEventListener('input',presetSync);}
 presetSync();}
