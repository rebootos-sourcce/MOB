/* ============================================================
   THE PRESETS, 31 December (DECISIONS.md, "The quick release gets ten presets,
   with a library behind them"). Twelve buttons on the Quick page, an arrow that
   turns the board to the next twelve, and a switch at the top of the card from
   Top picks to the Library, which opens in the same place. A button carries a
   short name; pressing it sends the belief behind the name into the page's own
   box, where the person can add their part, and Start is the press the page
   already has (qpgGenerate). Nothing here plans, spends or keeps anything.
   NOT WIRED YET: the habit preset's five word release, and marking a preset
   done off the receipts (presetDone is what that will call).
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
 habit:['M10.2 13.8a4 4 0 0 0 5.7 0l3.3-3.3a4 4 0 0 0-5.7-5.7l-1.4 1.4M13.8 10.2a4 4 0 0 0-5.7 0l-3.3 3.3a4 4 0 0 0 5.7 5.7l1.4-1.4','sacral'],
 fear:['M20 14.6A8.5 8.5 0 1 1 9.4 4a6.6 6.6 0 0 0 10.6 10.6zM17.8 3.6a1.4 1.4 0 1 0 0 2.8a1.4 1.4 0 1 0 0-2.8z','root'],
 worth:['M7 4h10l4 5.5l-9 11l-9-11zM3 9.5h18M10 4L8.5 9.5l3.5 11l3.5-11L14 4','solar'],
 control:['M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM12 9.6a2.4 2.4 0 1 0 0 4.8a2.4 2.4 0 1 0 0-4.8zM12 14.4V21M9.7 11.3L3.5 9.2M14.3 11.3l6.2-2.1','solar'],
 love:['M12 20.5l-7.6-7.4a5 5 0 0 1 7-7.2l.6.6.6-.6a5 5 0 0 1 7 7.2z','heart'],
 work:['M5 7.5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2zM9 7.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v1.5M3 13h18','root'],
 away:['M12 4.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7zM5 20.5a7 7 0 0 1 14 0','heart']};
/* Snow's seat set, because this page is paper in every lighting: no seatCol here */
var PRESET_SEAT={root:'#9B4B47',sacral:'#8E6231',solar:'#7E6C29',heart:'#2A7A5C',throat:'#2C6F88'};
/* [symbol, name, line]. The first board: the ten, then two from the lists */
var PRESET_TOP=[
 ['good','Not good enough',"I'm not good enough"],
 ['look','How I look','I hate how I look'],
 ['worry',"Worry that won't stop",'Something bad is going to happen'],
 ['heart','A broken heart',"I can't get over them"],
 ['alone','Feeling alone','Nobody is there for me'],
 ['heard','Not being heard','Nobody listens to me'],
 ['trust','Trusting people',"I can't trust anyone"],
 ['think','What people think','I need everyone to like me'],
 ['deserve','Not deserving it',"I don't deserve good things"],
 ['habit',"A habit I can't stop","I can't stop "],
 ['fear','Fear of failing','I will fail'],
 ['control','All on me','I have to do it all myself']];
/* the library: his own lists (LIBRARY.md), six groups of eight, lines word for word */
var PRESET_LIB=[
 ['fear','Fear',[
  ['Fear of the dark','I\'m not safe in the dark'],
  ['Worry that won\'t stop','I can\'t stop overthinking'],
  ['Afraid of everything','I\'m afraid of everything'],
  ['Fear of failing','I will fail'],
  ['Taking risks','Taking risks is unsafe'],
  ['Can\'t relax','I\'m afraid to let go and relax'],
  ['Always on guard','I need to guard myself constantly'],
  ['Unsafe at rest','I am unsafe when I rest']]],
 ['worth','Worth',[
  ['Not good enough','I\'m not good enough'],
  ['Not enough','I\'m not enough'],
  ['How I look','I judge myself solely based on appearance'],
  ['Not deserving it','I don\'t deserve success or happiness'],
  ['Must be perfect','I must be perfect to be loved'],
  ['Needing approval','I\'m unworthy without approval'],
  ['Just average','I\'m just average, not special'],
  ['Doubting myself','I doubt my abilities']]],
 ['control','Control',[
  ['Letting go','I can\'t let go of control'],
  ['All on me','I have to do it all myself'],
  ['Losing control','I must be in control to be secure'],
  ['Being right','I need to be right all the time'],
  ['Can\'t make mistakes','I can\'t make mistakes'],
  ['Asking for help','I can\'t ask for help'],
  ['Slowing down','Relaxation isn\'t productive'],
  ['A habit I can\'t stop','I can\'t stop ']]],
 ['love','Love',[
  ['A broken heart','I avoid revisiting my past hurts'],
  ['Trusting people','I feel uncertain in relying on others'],
  ['What people think','Others\' opinions determine my value'],
  ['Being rejected','Openness leads to rejection'],
  ['Saying what I mean','I\'m afraid to express my truth'],
  ['Getting close','I\'m afraid of letting others get too close'],
  ['Putting myself first','It\'s selfish to put myself first'],
  ['Needing to be needed','I need to be needed']]],
 ['work','Work',[
  ['Being found out','I\'m a fraud'],
  ['Work is my worth','My work defines my value'],
  ['Working all the time','I need to work all the time to be successful'],
  ['Doing it myself','If I want something done right, I must do it myself'],
  ['Failure','Failure is not an option'],
  ['Having the answers','I must always have the answers'],
  ['No time','I don\'t have enough time'],
  ['Money','Material gain equals success']]],
 ['away','Alone',[
  ['Feeling alone','I\'m alone'],
  ['On my own','I\'m always on my own'],
  ['Not belonging','I don\'t belong'],
  ['Not being heard','My words don\'t hold value'],
  ['Not understood','No one understands me'],
  ['Better alone','I\'m better alone'],
  ['Standing out','It\'s better to stay unnoticed'],
  ['Fitting in','I have to blend in to be accepted']]]];
var PRESET_ON='', PRESET_VIEW='top', PRESET_SET=0, PRESET_GROUP=0, PRESET_DONE={}, PRESET_SETS=null;
var PRESET_TICK='M5 12.5l4.5 4.5L19 7.5';
var PRESET_TURN_IC='M19.6 13.6a7.8 7.8 0 1 1-2.3-7.1L20 9M20 4v5h-5';
/* the boards: the first is the top picks, then every other name in the library, a turn through the
   groups at a time, twelve to a board. A name outside the ten wears its group's symbol */
function presetSets(){
 if(PRESET_SETS)return PRESET_SETS;
 var seen={}, rest=[];
 PRESET_TOP.forEach(function(p){seen[p[1]]=1;});
 for(var i=0;i<8;i++)PRESET_LIB.forEach(function(g){
  var p=g[2][i]; if(!seen[p[0]])rest.push([g[0],p[0],p[1]]);});
 PRESET_SETS=[PRESET_TOP];
 for(var k=0;k<rest.length;k+=12)PRESET_SETS.push(rest.slice(k,k+12));
 return PRESET_SETS;}
function presetSvg(d,cls){
 return '<svg'+(cls?' class="'+cls+'"':'')+' viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>';}
function presetStill(){
 return matchMedia('(prefers-reduced-motion:reduce)').matches||document.body.classList.contains('rm');}
/* Start is lit while the box holds words, and the pressed button stays marked
   while the box still opens with its line */
/* Start is lit while the box holds words, and the pressed button stays marked while the box still opens
   with its line */
function presetSync(){
 var h=document.getElementById('quickpg'), box=document.getElementById('qpg-text'); if(!h||!box)return;
 h.querySelector('.qpg-col').classList.toggle('qpg-lit',!!box.value.trim());
 if(PRESET_ON&&box.value.indexOf(PRESET_ON)!==0)PRESET_ON='';
 [].forEach.call(h.querySelectorAll('[data-line]'),function(b){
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
/* one button. A released one keeps its place for the day, with a tick for its symbol and a quieter edge */
function presetButton(k,name,line,sym){
 var done=!!PRESET_DONE[name];
 return '<button type="button" class="pre-w'+(done?' pre-done':'')+'" style="--seat:'+PRESET_SEAT[PRESET_IC[k][1]]+'"'
  +' data-tip-k="'+esc(name)+'" data-tip="'+esc(line)+'" data-line="'+esc(line)+'" aria-pressed="false"'
  +(done?' aria-label="'+esc(name+', released today')+'"':'')+'>'
  +(done?presetSvg(PRESET_TICK,'pre-tick'):sym?presetSvg(PRESET_IC[k][0]):'')+'<span>'+esc(name)+'</span></button>';}
function presetBody(){
 var el=document.getElementById('pre-view'); if(!el)return;
 var lib=PRESET_VIEW==='lib';
 if(lib){
  var g=PRESET_LIB[PRESET_GROUP];
  el.innerHTML='<div class="pre-groups" role="tablist">'+PRESET_LIB.map(function(x,i){
    return '<button type="button" role="tab" class="pre-w pre-tab" style="--seat:'+PRESET_SEAT[PRESET_IC[x[0]][1]]+'" data-g="'+i+'" aria-selected="'+(i===PRESET_GROUP)+'"><span>'+esc(x[1])+'</span></button>';}).join('')
   +'</div><div class="pre-list" role="tabpanel">'+g[2].map(function(p){return presetButton(g[0],p[0],p[1],false);}).join('')+'</div>';
 } else el.innerHTML='<div class="pre-board">'+presetSets()[PRESET_SET].map(function(p){return presetButton(p[0],p[1],p[2],true);}).join('')+'</div>';
 var h=el.parentNode;
 [].forEach.call(h.querySelectorAll('[data-view]'),function(b){
  b.setAttribute('aria-pressed',String(b.getAttribute('data-view')===PRESET_VIEW));});
 h.querySelector('.pre-turn').style.visibility=lib?'hidden':'';
 presetSync();}
/* the next twelve: the old board slides off, the new one slides on; at once where motion is off */
function presetTurn(){
 var el=document.getElementById('pre-view'), arrow=document.querySelector('#quickpg .pre-turn svg'); if(!el)return;
 function swap(){PRESET_SET=(PRESET_SET+1)%presetSets().length; presetBody();}
 if(presetStill()){swap();return;}
 arrow.animate([{transform:'rotate(0)'},{transform:'rotate(360deg)'}],{duration:420,easing:'cubic-bezier(.22,1,.36,1)'});
 el.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateX(-24px)'}],{duration:140,easing:'ease-in',fill:'forwards'}).onfinish=function(){
  this.cancel(); swap();
  el.animate([{opacity:0,transform:'translateX(24px)'},{opacity:1,transform:'none'}],{duration:240,easing:'cubic-bezier(.22,1,.36,1)'});};}
/* a release on a preset marks it for the day. Nothing calls this yet */
function presetDone(name){PRESET_DONE[name]=1; presetBody();}
/* qpgRender calls this each time it draws the Quick page */
function presetsMount(h){
 var col=h.querySelector('.qpg-col'); if(!col)return;
 if(!col.querySelector('#pre-view')){
  var top=document.createElement('div'); top.className='pre-head';
  top.innerHTML='<div class="pre-seg" role="group" aria-label="Show">'
   +'<button type="button" data-view="top">Top picks</button><button type="button" data-view="lib">Library</button></div>'
   +'<button type="button" class="pre-turn" aria-label="Next twelve" title="Next twelve">'+presetSvg(PRESET_TURN_IC)+'</button>';
  var v=document.createElement('div'); v.id='pre-view';
  col.appendChild(top); col.appendChild(v);
  top.onclick=function(ev){
   var b=ev.target.closest('[data-view]');
   if(b){PRESET_VIEW=b.getAttribute('data-view'); presetBody();}
   else if(ev.target.closest('.pre-turn'))presetTurn();};
  v.onclick=function(ev){
   var t=ev.target.closest('.pre-tab');
   if(t){PRESET_GROUP=+t.getAttribute('data-g'); presetBody(); v.querySelector('[aria-selected="true"]').focus(); return;}
   var b=ev.target.closest('[data-line]'); if(b)presetFill(b.getAttribute('data-line'),b);};
  h.querySelector('#qpg-text').addEventListener('input',presetSync);
  presetBody();}
 else presetSync();}
