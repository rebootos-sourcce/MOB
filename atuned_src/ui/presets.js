/* ============================================================
   THE PRESETS, 31 December (DECISIONS.md, "The quick release gets ten presets,
   with a library behind them"). Twelve buttons on the Quick page, an arrow that
   turns the board to the next twelve, and a switch at the top of the card from
   Common to the Library, which opens in the same place. A button carries a
   short name; pressing it sends the belief behind the name into the page's own
   box, where the person can add their part, and Start is the press the page
   already has (qpgGenerate). Nothing here plans, spends or keeps anything.
   A button whose release ran to its end is marked for that day, then steps
   aside. All of that is read off this device's own release receipts and its
   kept stories. The note this keeps, which button a run came from and what is
   on the board, lives in the browser store beside the record, never in it,
   and nothing is sent.
   ============================================================ */
/* the art director's sixteen line symbols, one grammar: 24 box, one open line */
var PRESET_IC={
 good:'M12.0 3.4L14.3 9.4L20.7 9.8L15.7 13.8L17.4 20.0L12.0 16.5L6.6 20.0L8.3 13.8L3.3 9.8L9.7 9.4Z',
 look:'M12 2.5a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13zM10.5 15.4v4.7a1.5 1.5 0 0 0 3 0v-4.7M9.3 10.2l3.4-3.4M12.4 11.2l2-2',
 worry:'M12.0 12.8L11.7 12.9L11.4 13.0L11.1 12.9L10.7 12.7L10.4 12.4L10.2 12.0L10.1 11.5L10.1 10.9L10.3 10.3L10.7 9.8L11.3 9.4L12.0 9.2L12.8 9.1L13.6 9.2L14.4 9.6L15.1 10.2L15.6 11.0L15.9 12.0L15.9 13.0L15.7 14.1L15.1 15.1L14.3 15.9L13.2 16.6L12.0 16.9L10.7 16.9L9.4 16.5L8.2 15.8L7.2 14.8L6.4 13.5L6.1 12.0L6.1 10.4L6.6 8.9L7.4 7.4L8.7 6.3L10.2 5.5L12.0 5.0L13.8 5.1L15.6 5.7L17.3 6.7L18.6 8.2L19.5 10.0L20.0 12.0L19.9 14.1L19.2 16.2L18.0 18.0L16.3 19.5L14.3 20.5L12.0 21.0',
 heart:'M12 20.5l-7.6-7.4a5 5 0 0 1 7-7.2l.6.6.6-.6a5 5 0 0 1 7 7.2zM12 6.5l-2 3.4 3.4 2-2 3.4',
 alone:'M12 6.6a2.3 2.3 0 1 0 0 4.6a2.3 2.3 0 1 0 0-4.6zM8 17a4 4 0 0 1 8 0M20.8 15.6A9.5 9.5 0 0 1 15.6 20.8M8.4 20.8A9.5 9.5 0 0 1 3.2 15.6M3.2 8.4A9.5 9.5 0 0 1 8.4 3.2M15.6 3.2A9.5 9.5 0 0 1 20.8 8.4',
 heard:'M6.5 9.5a5.5 5.5 0 0 1 11 0c0 3.2-3 4.2-3 7.2a3.3 3.3 0 0 1-6 1.9M9.8 9.6a2.2 2.2 0 0 1 4.4 0c0 1.6-1.7 2-2.2 3.4',
 trust:'M8 11.5a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0-9zM11.2 12.8L20 4M17 7l2.6 2.6M14.4 9.6l2.4 2.4',
 think:'M2.5 12s3.5-6.5 9.5-6.5s9.5 6.5 9.5 6.5s-3.5 6.5-9.5 6.5S2.5 12 2.5 12zM12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z',
 deserve:'M4.5 11v8.5a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1V11M3 7.5h18V11H3zM12 7.5v13M12 7.5c-1.6-4.2-6.2-4-5.6-1.6c.4 1.4 3 1.6 5.6 1.6zM12 7.5c1.6-4.2 6.2-4 5.6-1.6c-.4 1.4-3 1.6-5.6 1.6z',
 habit:'M10.2 13.8a4 4 0 0 0 5.7 0l3.3-3.3a4 4 0 0 0-5.7-5.7l-1.4 1.4M13.8 10.2a4 4 0 0 0-5.7 0l-3.3 3.3a4 4 0 0 0 5.7 5.7l1.4-1.4',
 fear:'M20 14.6A8.5 8.5 0 1 1 9.4 4a6.6 6.6 0 0 0 10.6 10.6zM17.8 3.6a1.4 1.4 0 1 0 0 2.8a1.4 1.4 0 1 0 0-2.8z',
 worth:'M7 4h10l4 5.5l-9 11l-9-11zM3 9.5h18M10 4L8.5 9.5l3.5 11l3.5-11L14 4',
 control:'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM12 9.6a2.4 2.4 0 1 0 0 4.8a2.4 2.4 0 1 0 0-4.8zM12 14.4V21M9.7 11.3L3.5 9.2M14.3 11.3l6.2-2.1',
 love:'M12 20.5l-7.6-7.4a5 5 0 0 1 7-7.2l.6.6.6-.6a5 5 0 0 1 7 7.2z',
 work:'M5 7.5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2zM9 7.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v1.5M3 13h18',
 away:'M12 4.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7zM5 20.5a7 7 0 0 1 14 0'};
/* [symbol, name]. The first board. A name fills the same line here and in the library */
var PRESET_TOP=[
 ['good','Not good enough'],
 ['look','How I look'],
 ['worry',"Worry that won't stop"],
 ['heart','A broken heart'],
 ['alone','Feeling alone'],
 ['heard','Not being heard'],
 ['trust','Trusting people'],
 ['think','What people think'],
 ['deserve','Not deserving it'],
 ['habit',"A habit I can't stop"],
 ['fear','Fear of failing'],
 ['control','All on me']];
/* the library: his own lists (LIBRARY.md), six groups of nine, lines word for word, but the habit's, which
   opens on the words the grip release hears. The number is the address a line releases when its words name
   none, chosen by the feeling and the seat the line is about (engine/data/nodes.js) */
var PRESET_LIB=[
 ['fear','Fear',[
  ['Fear of the dark','I\'m not safe in the dark',1],
  ['Worry that won\'t stop','I can\'t stop overthinking',45],
  ['Afraid of everything','I\'m afraid of everything',1],
  ['Fear of failing','I will fail',45],
  ['Taking risks','Taking risks is unsafe',5],
  ['Can\'t relax','I\'m afraid to let go and relax',4],
  ['Always on guard','I need to guard myself constantly',79],
  ['Unsafe at rest','I am unsafe when I rest',79],
  ['Moving forward','Moving forward feels unsafe',11]]],
 ['worth','Worth',[
  ['Not good enough','I\'m not good enough',44],
  ['Not enough','I\'m not enough',44],
  ['How I look','I judge myself solely based on appearance',46],
  ['Not deserving it','I don\'t deserve success or happiness',44],
  ['Must be perfect','I must be perfect to be loved',40],
  ['Needing approval','I\'m unworthy without approval',31],
  ['Just average','I\'m just average, not special',69],
  ['Doubting myself','I doubt my abilities',85],
  ['Taking up space','I am too much if I assert myself',65]]],
 ['control','Control',[
  ['Letting go','I can\'t let go of control',4],
  ['All on me','I have to do it all myself',54],
  ['Losing control','I must be in control to be secure',4],
  ['Being right','I need to be right all the time',72],
  ['Can\'t make mistakes','I can\'t make mistakes',40],
  ['Asking for help','I can\'t ask for help',65],
  ['Slowing down','Relaxation isn\'t productive',12],
  ['Staying alert','I must always stay alert',79],
  ['A habit I can\'t stop','I\'m addicted to ',17]]],
 ['love','Love',[
  ['A broken heart','I struggle to let go of past ties',55],
  ['Trusting people','I feel uncertain in relying on others',78],
  ['What people think','Others\' opinions determine my value',31],
  ['Being rejected','Openness leads to rejection',61],
  ['Saying what I mean','I\'m afraid to express my truth',65],
  ['Getting close','I\'m afraid of letting others get too close',56],
  ['Putting myself first','It\'s selfish to put myself first',3],
  ['Needing to be needed','I need to be needed',63],
  ['Past hurts','I avoid revisiting my past hurts',62]]],
 ['work','Work',[
  ['Being found out','I\'m a fraud',2],
  ['Work is my worth','My work defines my value',94],
  ['Working all the time','I need to work all the time to be successful',12],
  ['Doing it myself','If I want something done right, I must do it myself',4],
  ['Failure','Failure is not an option',41],
  ['Having the answers','I must always have the answers',81],
  ['No time','I don\'t have enough time',7],
  ['Money','Material gain equals success',35],
  ['Taking feedback','Feedback means I\'m failing',46]]],
 ['away','Alone',[
  ['Feeling alone','I\'m alone',53],
  ['On my own','I\'m always on my own',13],
  ['Not belonging','I don\'t belong',107],
  ['Not being heard','My words don\'t hold value',65],
  ['Not understood','No one understands me',53],
  ['Better alone','I\'m better alone',56],
  ['Standing out','It\'s better to stay unnoticed',2],
  ['Fitting in','I have to blend in to be accepted',66],
  ['Carrying it alone','I must carry my own burdens',54]]]];
var PRESET_ON='', PRESET_VIEW='top', PRESET_SET=0, PRESET_GROUP=0;
var PRESET_NOTE='source.presets.';
var PRESET_TICK='M5 12.5l4.5 4.5L19 7.5';
var PRESET_TURN_IC='M19.6 13.6a7.8 7.8 0 1 1-2.3-7.1L20 9M20 4v5h-5';
/* name to {sym, name, line}, and the library order, one of each group in turn */
var PRESET_BY={}, PRESET_ORDER=[];
(function(){
 for(var i=0;i<9;i++)PRESET_LIB.forEach(function(g){
  var p=g[2][i]; PRESET_BY[p[0]]={sym:g[0],name:p[0],line:p[1],at:p[2]}; PRESET_ORDER.push(p[0]);});
 PRESET_TOP.forEach(function(p){PRESET_BY[p[1]].sym=p[0];});})();
function presetWho(){
 return (typeof STORE_BOUND!=='undefined'&&STORE_BOUND&&CURP&&CURP.id&&!showOnly(CURP))?CURP.id:'';}
function presetNote(){
 var n=null;
 try{n=JSON.parse(STORE.get(PRESET_NOTE+presetWho())||'null');}catch(e){}
 return n&&n.v===1&&n.runs?n:{v:1,runs:{},board:null};}
function presetKeep(n){
 var k=PRESET_NOTE+presetWho(), t=JSON.stringify(n);
 try{STORE.set(k,t); if(STORE.get(k)===t)return;}catch(e){}
 status('This browser would not save which buttons are done, so their marks will not be kept.','fail');}
function presetFlat(x){return String(x||'').toLowerCase().replace(/[\u2018\u2019]/g,"'").trim();}
/* a button's own words, unchanged, play the line's own address: the word reader hears the words and not the
   belief ("I'm not enough" read as Restless). Worry keeps what its words reach, and the habit is the grip's */
function presetExact(words){
 var bare=function(x){return presetFlat(x).replace(/[.!?\s]+$/,'');}, t=bare(words);
 var name=PRESET_ORDER.filter(function(x){return bare(PRESET_BY[x].line)===t;})[0];
 if(!name||name==="Worry that won't stop"||name==="A habit I can't stop")return [];
 var n=BY[PRESET_BY[name].at]; return n&&n.cf?[n]:[];}
/* the address of the library line the words open with, for words that name none (qpgIds) */
function presetAt(words){
 var t=presetFlat(words), hit=null;
 PRESET_ORDER.forEach(function(x){var p=PRESET_BY[x], l=presetFlat(p.line);
  if((t===l||t.indexOf(l+' ')===0||t.indexOf(l+',')===0||t.indexOf(l+'.')===0)&&(!hit||l.length>presetFlat(hit.line).length))hit=p;});
 return hit&&BY[hit.at]&&BY[hit.at].cf?[BY[hit.at]]:[];}
/* the habit's words with nothing after them name nothing: Start asks for the word and runs nothing */
function presetBare(words){return /^i(?:'m| am) addicted to\W*$/.test(presetFlat(words));}
/* the run a press on Start became. qrGo and the grip door call this with the run's id and its words; it is
   noted only when those words still open with the line a button put there */
function presetRan(runId,words){
 if(!presetWho()||!runId||!PRESET_ON||presetFlat(words).indexOf(presetFlat(PRESET_ON))!==0)return;
 var name=PRESET_ORDER.filter(function(x){return PRESET_BY[x].line===PRESET_ON;})[0]; if(!name)return;
 var n=presetNote(); n.runs[runId]=name; presetKeep(n);}
/* the library names a story carries: its words hold the line, or it reaches every address the line reaches.
   The habit is carried by a story the grip release hears. A line's addresses are read once and a story once:
   the reader is the dear part, and it ran once a line a story on every draw */
var PRESET_REACH={}, PRESET_READ=0, PRESET_SAID={}, PRESET_DUE=0, PRESET_MORE=false;
function presetHeard(text){
 if(!text)return [];
 if(PRESET_SAID.hasOwnProperty(text))return PRESET_SAID[text];
 /* a draw reads lines and stories for 12 ms and no more; what is left is read after it, and the board waits */
 while(PRESET_READ<PRESET_ORDER.length){
  if(performance.now()>PRESET_DUE){PRESET_MORE=true; return [];}
  var x=PRESET_ORDER[PRESET_READ++];
  PRESET_REACH[x]=qrFoundFromText(PRESET_BY[x].line).map(function(a){return a.i;});}
 if(performance.now()>PRESET_DUE){PRESET_MORE=true; return [];}
 if(srcSafe(text))return PRESET_SAID[text]=[];
 var t=presetFlat(text), at={};
 qrFoundFromText(text).forEach(function(a){at[a.i]=1;});
 return PRESET_SAID[text]=PRESET_ORDER.filter(function(name){
  if(name==="A habit I can't stop")return !!gripIn(text);
  if(t.indexOf(presetFlat(PRESET_BY[name].line))>=0)return true;
  var ids=PRESET_REACH[name];
  return ids.length>0&&ids.every(function(a){return at[a];});});}
/* WHERE EACH NAME STANDS: 'today' released today, 'gone' released before and stepped aside, 'back' released
   before and carried again by a story kept since. A run ended early marks nothing. And the board: twelve
   names, a gone one's place taken first by what a kept story carries, else by the next name not yet done */
function presetState(){
 var st={}, board=PRESET_TOP.map(function(p){return p[1];}), pid=presetWho();
 PRESET_DUE=performance.now()+12; PRESET_MORE=false;
 if(!pid)return {st:st,board:board};
 var n=presetNote(), last={};
 rcptOf(pid,false).forEach(function(r){
  var name=r&&!r.halted&&n.runs[r.id];
  if(name&&PRESET_BY[name]&&!(last[name]>r.t))last[name]=r.t;});
 var said=((CURP.story&&CURP.story.entries)||[]).slice().sort(function(a,b){return String(b.t).localeCompare(String(a.t));});
 var today=relDayStamp();
 Object.keys(last).forEach(function(name){
  st[name]=relDayStamp(last[name])===today?'today'
   :said.some(function(e){return e.t>last[name]&&presetHeard(e.text).indexOf(name)>=0;})?'back':'gone';});
 if(n.board&&n.board.length===board.length&&n.board.every(function(x){return PRESET_BY[x];}))board=n.board.slice();
 /* stories still unread: nothing steps aside or moves until they are, a moment later (presetBody) */
 if(PRESET_MORE){Object.keys(st).forEach(function(x){if(st[x]!=='today')delete st[x];}); return {st:st,board:board};}
 var was=board.join('|');
 var free=function(x){return st[x]!=='gone'&&st[x]!=='today'&&board.indexOf(x)<0;};
 var backs=PRESET_ORDER.filter(function(x){return st[x]==='back';});
 /* a gone name's place: one that came back, else what a kept story carries, newest first, else the next */
 var fill=function(){
  var c=backs.filter(free)[0];
  for(var i=0;!c&&i<said.length;i++)c=presetHeard(said[i].text).filter(free)[0];
  return c||PRESET_ORDER.filter(free)[0];};
 board.forEach(function(x,i){
  if(st[x]!=='gone')return;
  var c=fill(); if(c&&!PRESET_MORE)board[i]=c;});
 /* one that came back returns even when no place is empty: it takes the last place nobody has released */
 backs.filter(function(x){return board.indexOf(x)<0;}).forEach(function(x){
  for(var i=board.length-1;i>=0;i--)if(!st[board[i]]){board[i]=x; return;}});
 if(board.join('|')!==was){n.board=board; presetKeep(n);}
 return {st:st,board:board};}
/* the boards the arrow turns through: the board, then every other name not stepped aside, twelve at a time.
   No name is on two of them */
function presetSets(s){
 s=s||presetState();
 var rest=PRESET_ORDER.filter(function(x){return s.board.indexOf(x)<0&&s.st[x]!=='gone';}), out=[s.board];
 for(var k=0;k<rest.length;k+=12)out.push(rest.slice(k,k+12));
 return out;}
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
  {duration:320,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'}).onfinish=function(){s.remove();box.placeholder=hint;presetLand(line);};}
/* one button. A released one keeps its place for the day, with a tick for its symbol and a quieter edge.
   In the library the tick stays, and only the group carries a symbol */
function presetButton(name,s,lib){
 var p=PRESET_BY[name], how=s.st[name];
 var done=how==='today'||(lib&&how==='gone'), back=how==='back';
 return '<button type="button" class="pre-w'+(done?' pre-done':'')+'"'
  +' data-name="'+esc(name)+'" data-tip-k="'+esc(name)+'" data-tip="'+esc(back?p.line.trim()+'. It came back.':p.line)+'" data-line="'+esc(p.line)+'" aria-pressed="false"'
  +(done||back?' aria-label="'+esc(name+(back?', came back':how==='today'?', released today':', released'))+'"':'')+'>'
  +(done?presetSvg(PRESET_TICK,'pre-tick'):lib?'':presetSvg(PRESET_IC[p.sym]))+'<span>'+esc(name)+'</span></button>';}
function presetBody(){
 var el=document.getElementById('pre-view'); if(!el)return;
 var lib=PRESET_VIEW==='lib', s=presetState(), html;
 if(lib){
  var g=PRESET_LIB[PRESET_GROUP];
  html='<div class="pre-groups" role="tablist">'+PRESET_LIB.map(function(x,i){
    return '<button type="button" role="tab" class="pre-w pre-tab" data-g="'+i+'" aria-selected="'+(i===PRESET_GROUP)+'">'+presetSvg(PRESET_IC[x[0]])+'<span>'+esc(x[1])+'</span></button>';}).join('')
   +'</div><div class="pre-list" role="tabpanel">'+g[2].map(function(p){return presetButton(p[0],s,true);}).join('')+'</div>';
 } else {
  var sets=presetSets(s); PRESET_SET%=sets.length;
  html='<div class="pre-board">'+sets[PRESET_SET].map(function(x){return presetButton(x,s,false);}).join('')+'</div>';}
 /* redrawn only when it changed, so a render elsewhere does not take the focus */
 if(el.preHtml!==html){el.innerHTML=html; el.preHtml=html;}
 var h=el.parentNode;
 [].forEach.call(h.querySelectorAll('[data-view]'),function(b){
  b.setAttribute('aria-selected',String(b.getAttribute('data-view')===PRESET_VIEW));});
 h.querySelector('.pre-turn').classList.toggle('pre-away',lib);
 presetSync();
 if(PRESET_MORE)setTimeout(presetBody,0);}
/* a new view, from the switch or a group: fades in and rises; the end state at once where motion is off */
function presetRise(){
 var el=document.getElementById('pre-view'); if(!el||presetStill())return;
 el.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:220,easing:'cubic-bezier(.22,1,.36,1)'});}
/* the next twelve: the old board slides off, the new one slides on; at once where motion is off */
function presetTurn(){
 var el=document.getElementById('pre-view'), arrow=document.querySelector('#quickpg .pre-turn svg'); if(!el)return;
 function swap(){PRESET_SET++; presetBody();}
 if(presetStill()){swap();return;}
 arrow.animate([{transform:'rotate(0)'},{transform:'rotate(360deg)'}],{duration:420,easing:'cubic-bezier(.22,1,.36,1)'});
 el.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateX(-24px)'}],{duration:200,easing:'cubic-bezier(.4,0,1,1)',fill:'forwards'}).onfinish=function(){
  this.cancel(); swap();
  el.animate([{opacity:0,transform:'translateX(24px)'},{opacity:1,transform:'none'}],{duration:220,easing:'cubic-bezier(.22,1,.36,1)'});};}
/* qpgRender calls this each time it draws the Quick page */
function presetsMount(h){
 var col=h.querySelector('.qpg-col'); if(!col)return;
 if(!col.querySelector('#pre-view')){
  var top=document.createElement('div'); top.className='pre-head';
  top.innerHTML='<div class="pre-seg" role="tablist" aria-label="Show">'
   +'<button type="button" role="tab" data-view="top">Common</button><button type="button" role="tab" data-view="lib">Library</button></div>'
   +'<button type="button" class="pre-turn" aria-label="Next twelve" title="Next twelve">'+presetSvg(PRESET_TURN_IC)+'</button>';
  var v=document.createElement('div'); v.id='pre-view';
  col.appendChild(top); col.appendChild(v);
  top.onclick=function(ev){
   var b=ev.target.closest('[data-view]');
   if(b){if(PRESET_VIEW!==b.getAttribute('data-view')){PRESET_VIEW=b.getAttribute('data-view'); presetBody(); presetRise();}}
   else if(ev.target.closest('.pre-turn'))presetTurn();};
  v.onclick=function(ev){
   var t=ev.target.closest('.pre-tab');
   if(t){PRESET_GROUP=+t.getAttribute('data-g'); presetBody(); presetRise(); v.querySelector('[aria-selected="true"]').focus(); return;}
   var b=ev.target.closest('[data-line]'); if(b)presetFill(b.getAttribute('data-line'),b);};
  h.querySelector('#qpg-text').addEventListener('input',presetSync);
  presetBody();}
 else presetBody();}
