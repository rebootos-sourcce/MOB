/* ============================================================
   A CQ YOU CAN READ, 24 December. The walk of the live site as a new person
   (build v5640) typed a story and saw nothing: CQ's answer went to #srcsay and
   #status, which only a screen reader gets, and no voice was asked for, because
   the voice is for a person who pressed Talk. Its own questions, how many lines,
   keep this, were said aloud and drawn nowhere. So nobody with the sound off
   could finish the loop.

   THE TEXT SCREEN IS WHERE IT GOES, and that is his ruling and not this file's:
   17 November, "The text that pops up on the screen doesn't belong on the
   screen. It belongs on the text screen", and 1 December on his own spoken words
   under the circle. The keyboard is that text screen. With it open the whole
   talk is here, both sides, what was spoken before it opened included. With it
   shut and Talk on the circle stays free of words, as he ruled. A person who
   presses one of CQ's symbols, or its yes or no, with Talk off is answered here
   too: nobody chose sound, and a question they cannot hear is a dead end.

   IT DRAWS AND DECIDES NOTHING. The rows are SRC_CHAT's and the hub's own lines
   in the order they happened. They are copied into a list of this file's own
   because SRC_CHAT is emptied when an entry is kept, and a talk that vanishes as
   it is saved is not one a person can read back. Page memory only: never the
   record, never the browser store, never sent.

   A LINE THE CHECK HOLDS IS NOT DRAWN, the same door the voice asks. The answer
   is kept with the row, because the check reads a line against the turn it was
   written for, and asked again three turns later it would be read against
   somebody else's words.
   ============================================================ */
var TALKR={pid:null, chat:null, rows:[], hand:false, k:''};
var TALKR_MAX=200;
function talkrPush(x){TALKR.rows.push(x); while(TALKR.rows.length>TALKR_MAX)TALKR.rows.shift(); return x;}
/* SRC_CHAT's rows, in place. A CQ row that was swapped for another before the
   person answered it (srcChatNote) is swapped here too, so one turn never shows
   two answers. A new SRC_CHAT array is a new entry, and what stood stays; unless
   the entry was edited in the box, when the new array holds the same words again
   as one turn and the old rows of it would be a second copy. */
function talkrSync(){
 if(typeof SRC_CHAT==='undefined'||!CURP)return;
 if(TALKR.pid!==CURP.id){TALKR.pid=CURP.id; TALKR.rows=[]; TALKR.chat=null; TALKR.hand=false;}
 var R=TALKR.rows, live=SRC_CHAT;
 if(TALKR.chat!==live){
  var f=live.filter(function(r){return r.w==='me';})[0];
  if(f&&TALKR.chat){
   var old=TALKR.chat, last=old.filter(function(r){return r.w==='me';}).pop();
   if(last&&last.t&&String(f.t).indexOf(last.t)>=0)R=TALKR.rows=R.filter(function(x){return old.indexOf(x.row)<0;});}
  TALKR.chat=live;}
 var at=-1;
 live.forEach(function(r,i){
  var j=R.findIndex(function(x){return x.row===r;});
  /* the opener is spoken on the first tap and written as a row after it, and
     again on a fresh array while nobody has said a thing to it: said once */
  if(j<0&&/^open\|/.test(r.key||''))for(var k=R.length-1;k>=0&&!(R[k].w==='me'&&R[k].row);k--)if(R[k].row?R[k].row.key===r.key:R[k].w==='src'&&R[k].t===r.q){R[k].row=r; R[k].chat=live; j=k; break;}
  if(j<0&&r.w==='src'){
   /* the last CQ row under the same turn, no longer in the chat: replaced */
   for(var q=R.length-1;q>at;q--)if(R[q].row&&R[q].row.w==='src'&&R[q].chat===live&&live.indexOf(R[q].row)<0){R[q].row=r; j=q; break;}}
  if(j<0&&/^open\|/.test(r.key||'')&&R.some(function(x){return x.w==='me';}))return;
  if(j<0){talkrPush({w:r.w,row:r,chat:live}); j=R.length-1;}
  at=j;});
 TALKR.rows=R.filter(function(x){return !x.row||x.chat!==live||live.indexOf(x.row)>=0;});}
/* one hub answer: what was asked, then what CQ said to it (hubSay, ui/hub.js) */
function talkrHub(ask,line){
 talkrSync(); ask=String(ask||'').trim(); line=String(line||'').trim();
 if(ask)talkrPush({w:'me',t:ask});
 if(line)talkrPush({w:'src',t:line,ok:true});
 talkrPaint();}
/* Talk's greeting is not always a row of the talk, so it is taken where it is
   said, and only when it has not been drawn since the person last spoke
   (stSrcSpeak): the first tap speaks an opener whose row already stands */
function talkrSaid(line){
 talkrSync(); var R=TALKR.rows;
 for(var k=R.length-1;k>=0&&!(R[k].w==='me'&&R[k].row);k--)if(R[k].w==='src'&&talkrText(R[k])===line)return;
 talkrPush({w:'src',t:line,ok:true}); talkrPaint();}
/* they have said or typed something here already, so nothing greets them again */
function talkrMe(){return !!CURP&&TALKR.pid===CURP.id&&TALKR.rows.some(function(x){return x.w==='me'&&(!x.row||x.row.sent);});}
function talkrText(x){
 if(x.w==='me')return String(x.row?x.row.t:x.t||'').trim();
 if(!x.row)return x.ok?x.t:'';
 var r=x.row, q=srcRowSay(r); if(!q)return '';
 if(x.q!==q){x.q=q; x.ok=srcLineOk(q,r.mCtx||srcTalkCtx({kind:r.mv2?'model':'talk'}));}
 return x.ok?q:'';}
/* on CQ's screen the talk is drawn only under an open typing line, and then only CQ's answer to what
   was typed since it opened, never the talk that came before (his picture, 25 December) */
function talkrOn(){return typeof HUB!=='undefined'&&(HUB.typing||(!(typeof cqBare==='function'&&cqBare())&&TALKR.hand&&!ST_WANT_LISTEN));}
function talkrHtml(){return '<div class="cq-read" id="cqread" role="log" aria-live="off" aria-label="Your talk with SeaQ" tabindex="0" hidden></div>';}
function talkrPaint(){
 var h=typeof document!=='undefined'&&document.getElementById('cqread'); if(!h)return;
 talkrSync();
 if(ST_WANT_LISTEN)TALKR.hand=false;
 var bare=typeof cqBare==='function'&&cqBare(), from=HUB.from||0;
 var rows=!bare?TALKR.rows:TALKR.rows.filter(function(x,i){return i>=from&&x.w!=='me';}).slice(-1);
 var last=rows.length-1, o=talkrOn()?rows.map(function(x,i){
  var t=talkrText(x);
  if(x.w==='me')return t?'<p class="cq-me">'+esc(t)+'</p>':'';
  if(t)return '<p class="cq-cq src-ai">'+srcMark()+'<span class="src-ai-t">'+esc(t)+'</span></p>';
  return i===last&&x.row&&x.row.mp?'<p class="cq-cq"><span class="src-wait" role="img" aria-label="SeaQ is preparing a reply"><span></span><span></span><span></span></span></p>':'';
 }).join(''):'';
 h.hidden=!o;
 document.body.classList.toggle('cq-reading',!!o&&!bare);
 if(o===TALKR.k&&h.innerHTML)return;
 /* a person reading back is left where they are; at the foot, the new line is
    what they are waiting for */
 var foot=!h.innerHTML||h.scrollHeight-h.scrollTop-h.clientHeight<40;
 TALKR.k=o; h.innerHTML=o;
 if(foot)h.scrollTop=h.scrollHeight;}
function talkrCss(){
 if(typeof document==='undefined'||document.getElementById('talkr-css'))return;
 var st=document.createElement('style'); st.id='talkr-css';
 st.textContent=[
  '.cq-read{box-sizing:border-box;width:min(560px,calc(100% - 32px));max-height:min(30vh,300px);margin:18px auto 0;padding:4px 8px;',
  ' overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column;gap:14px;font-size:16px;line-height:1.5}',
  '.cq-read[hidden]{display:none}',
  '.cq-read:focus-visible{outline:2px solid var(--accent);outline-offset:2px;border-radius:var(--r-s)}',
  '.cq-read p{margin:0;max-width:84%;overflow-wrap:anywhere;text-align:left}',
  '.cq-read p:first-child{margin-top:auto}',
  '.cq-read .cq-cq{align-self:flex-start}',
  '.cq-read .cq-me{align-self:flex-end;color:var(--ink);white-space:pre-wrap}'
 ].join('\n');
 document.head.appendChild(st);}
talkrCss();
/* a yes or a no pressed and not spoken, so the answer is one to read. CQ's three symbols are not here:
   OVERRIDDEN 25 December, a press of those draws nothing (hubTap, ui/hub.js). Capture, Capture, because the
   press's own handler says its line before a bubbling listener would run. */
if(typeof document!=='undefined')addEventListener('click',function(e){
 if(!ST_WANT_LISTEN&&e.target&&e.target.closest&&e.target.closest('#hubyes,#hubno,.hubsz'))TALKR.hand=true;},true);
