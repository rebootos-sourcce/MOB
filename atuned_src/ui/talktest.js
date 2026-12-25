/* ============================================================
   THE TALK TEST PANEL. 18 December, the owner's order, his words: "Create a
   couple buttons that have the rules, hook up the right audio. You already
   have the API in our system, in our product. Just use that." No support
   page, no support key, no Cloudflare: three buttons inside the app.

   WHERE IT IS. The profile menu (ui/account.js, profMenu) carries a Talk test
   row, and the row opens this in the sheet. Two presses from any tab: the
   profile button, then the row. The profile sheet in ui/panels.js was the
   first suggestion, and nothing in the app opens profileSheet (measured, its
   own comment in ui/panels.js says so), so a section there would be a door
   to a room with no door.

   THREE LAYERS, ONE MORE EACH, so a fault is pinned to the layer that adds it:
     Plain model   'hello, can you hear me', no rules, no claims, no schema
     With rules    the same sentence under TALK_RULES alone
     Full route    'I feel tight in my chest when she goes quiet.' through
                   POST /v2/talk/reply with the claims scope, exactly the
                   body srcModelAsk (ui/storyui.js) sends through authTalk2
   The first two are the server's own model tests (reboot-os src/talk.js,
   talkProbe), asked through POST /v2/talk/probe with a test name and the
   device code and no field for anything else (authTalkProbe, ui/auth.js).
   The sentences are the server's; the ones here are only what the third
   button sends, because that route takes the text.

   WHAT IT SHOWS is the facts as they came back, as values: the status, the
   time, the model, the reply word for word, and on a refusal the server's
   reason word and code. Every label carries its meaning on hover and tap
   (engine/data/gloss.js, 'talk test' and the tt family), never printed.

   AND IT SPEAKS THE REPLY, through speakStudio (ui/sound.js), the product's
   one voice path, which is /v1/voice/synthesize. The Source AI rule that a
   held line is never spoken (CLAUDE.md, 15 November and 4 December) is about
   Source AI's own lines to a person. This is a test bench he asked to hear
   raw, so the reply is not put through srcLineOk and does not wear the
   Source AI mark: it is not a Source AI line, it is a measurement of one.
   A refusal has no reply and nothing is spoken.
   ============================================================ */
var TT_FULL='I feel tight in my chest when she goes quiet.';
/* the ring is the plain model, a ring with a bar across is the rules on it,
   and a ring inside a ring is the whole route around it. Stroke only. */
var TT_TESTS=[
 {k:'plain', nm:'Plain model', ic:'<circle cx="12" cy="12" r="7.5"/>'},
 {k:'rules', nm:'With rules',  ic:'<circle cx="12" cy="12" r="7.5"/><path d="M7.5 12h9"/>'},
 {k:'claims',nm:'Full route',  ic:'<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="3.6"/>'}];
var TT={res:{}, busy:''};
function ttCss(){
 if(document.getElementById('tt-css'))return;
 var st=document.createElement('style'); st.id='tt-css';
 /* three equal columns with one gap between each, at 1600 and at 390 alike:
    symmetry in space, ruled 16 November. Icon over label, the symbol first
    rule, which is also what lets three fit in the sheet at phone width. */
 st.textContent=[
  '.tt-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:12px}',
  '.tt-row .btn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;'
   +'min-height:calc(var(--tap) + 24px);padding:10px 6px;text-align:center;line-height:1.25}',
  '.tt-row .btn svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.6}',
  '.tt-row .btn[aria-busy="true"]{opacity:.6}',
  '.tt-res{margin-top:16px}',
  '.tt-res .sh-row b{text-align:right;overflow-wrap:anywhere;min-width:0}'].join('');
 document.head.appendChild(st);}
function ttRowHtml(k,label,value){
 return '<div class="sh-row" data-ttk="'+k+'"><span>'+unp('tt:'+k,label)+'</span><b>'+esc(String(value))+'</b></div>';}
function ttResHtml(t){
 var r=TT.res[t.k]; if(!r)return '';
 return '<div class="tt-res" data-ttres="'+t.k+'"><div class="pm-eye">'+esc(t.nm)+'</div>'
  +ttRowHtml('status','Status',r.status)
  +ttRowHtml('time','Time',r.ms+' ms')
  +(r.model?ttRowHtml('model','Model',r.model):'')
  +(r.reply?ttRowHtml('reply','Reply',r.reply):'')
  +(r.reason?ttRowHtml('reason','Reason',r.reason):'')
  +(r.code?ttRowHtml('code','Code',r.code):'')
  +(r.voice?ttRowHtml('voice','Voice',r.voice):'')
  +'</div>';}
/* CQ read against the 21 laws it measures, over what it said in this talk
   (cqcTalk, engine/cqconduct.js), 25 December */
function ttCohHtml(){
 var c=cqcTalk(SRC_CHAT);
 return ttRowHtml('coh','Coherence',c?c.score+', '+c.lines+(c.lines===1?' line, ':' lines, ')+c.breaks+' known bad '+(c.breaks===1?'phrase':'phrases'):'\u2013');}
function ttHtml(){
 return '<div class="pm-eye">'+unp('talk test','Talk test')+'</div>'
  +'<div class="tt-row">'+TT_TESTS.map(function(t){
   return '<button type="button" class="btn" data-tt="'+t.k+'"'+unpAttr(t.nm.toLowerCase(),null,t.nm)
    +(TT.busy===t.k?' aria-busy="true"':'')+'>'
    +'<svg viewBox="0 0 24 24" aria-hidden="true">'+t.ic+'</svg><span>'+esc(t.nm)+'</span></button>';}).join('')
  +'</div>'
  +TT_TESTS.map(ttResHtml).join('')
  +ttCohHtml()
  +(typeof talkLogHtml==='function'?talkLogHtml():'')
  +'<div class="sh-sec"><button class="btn" type="button" id="ttclose">Close</button></div>';}
/* drawn again in place when a result lands, and only while the sheet is
   still this panel: a person who closed it or opened another sheet is not
   pulled back to it by a reply arriving late */
function ttDraw(){
 var c=$('sheet-card'), s=$('sheet');
 if(!c||!s||s.hidden||!c.querySelector('[data-tt]'))return;
 c.innerHTML=ttHtml(); ttWire();}
function ttOpen(){
 ttCss();
 if(typeof sheetOpen==='function')sheetOpen(ttHtml());
 ttWire();}
function ttWire(){
 var c=$('sheet-card'); if(!c)return;
 c.querySelectorAll('[data-tt]').forEach(function(b){
  b.onclick=function(){ttRun(b.getAttribute('data-tt'));};});
 if(typeof talkLogWire==='function')talkLogWire(c);
 var x=$('ttclose'); if(x)x.onclick=function(){if(typeof sheetShut==='function')sheetShut();};}
/* the two bare tests: the route's own status when it refused, and the
   model's status when the route ran the test, because a 200 from the route
   over a 401 from the provider is the failure this bench exists to show */
function ttProbe(k){
 return authTalkProbe(k).then(function(r){
  var b=r.body||{}, ran=r.http===200;
  var held=k==='rules'&&b.checks&&b.passes===false?Object.keys(b.checks).filter(function(n){return !b.checks[n];}).join(', '):'';
  return {status:ran&&typeof b.status==='number'&&b.status?b.status:(r.http||'no answer'), ms:r.ms,
   model:b.model_reported||b.model||'', reply:typeof b.text==='string'?b.text:'',
   reason:b.err_code||b.err_type||held||'', code:ran?(b.outcome&&b.outcome!=='ok'?b.outcome:''):(b.code||(r.late?'timeout':r.http?'':'net'))};});}
/* the full route, discovered and sent the way the Talk button sends it:
   authTalkState for the route and its model, then authTalk2 with the claims
   scope srcModelAsk builds, evidence read by srcRecoveryEvidence on an empty
   history, which is the current turn alone */
function ttFull(){
 return authTalkState().then(function(st){
  var t0=Date.now();
  var ev=srcRecoveryEvidence([],TT_FULL,'say');
  return authTalk2(TT_FULL,'say',[],undefined,st.by||'',SRC_TALK_RECOVERY_REVISION,
   {claimsRevision:SRC_TALK_CLAIMS_REVISION,turnId:'talktest-'+t0,evidence:ev.ids}).then(function(r){
   return {status:r.ok?200:(r.status||'no answer'), ms:Date.now()-t0, model:st.model||'',
    reply:r.ok?r.line:'', reason:r.ok?'':(r.reason||''), code:r.ok?'':(r.code||'')};});});}
function ttRun(k){
 if(TT.busy)return;
 TT.busy=k; delete TT.res[k]; ttDraw();
 (k==='claims'?ttFull():ttProbe(k)).then(function(r){
  TT.busy=''; TT.res[k]=r; ttDraw();
  if(r.reply)ttSpeak(k,r);},
 function(){TT.busy=''; TT.res[k]={status:'no answer',ms:0,code:'net'}; ttDraw();});}
/* onfail is speakStudio's own: the voice route's status, 0 for anything else */
function ttSpeak(k,r){
 var said=typeof speakStudio==='function'&&speakStudio(r.reply,1,'list',
  function(){if(TT.res[k]===r){r.voice='spoken'; ttDraw();}},
  function(st){if(TT.res[k]===r){r.voice='not spoken'+(st?', '+st:''); ttDraw();}});
 r.voice=said?'playing':'not spoken'; ttDraw();}
