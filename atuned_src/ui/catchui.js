/* ============================================================
   WHAT THE MODEL HEARD, ON THE PAGE, 24 December (engine/catch.js checks it,
   and the owner's words are there). Page memory only: nothing in here is ever
   written to the record, the browser's store or a log. A new talk empties it.

   ONE OFFER A STORY, WHEN THEY HAVE FINISHED. A turn that is only "thanks" or
   "that's it" (catchClosing) ends it, and CQ asks the hub's own "Keep this?"
   with their words on the yes card. Never after a line, never in the middle.
   A yes is hubStoryKeep, the Story's own save. A no forgets the catch, and the
   same words are not taken again in that talk. Silence, or going on talking,
   is a no to the asking and not to the story, so it is not asked twice.

   The model's own guess at a feeling is on no line here and goes nowhere.
   Three doors, one call each: catchLand (srcModelLand), catchOffer and
   catchDone (ui/hub.js). catchStory puts their words back in the notes once
   the recent turns no longer hold them, as things they said. catchQuote is for
   the pluck (engine/pluck.js).
   ============================================================ */
var CATCH={chat:null,pid:'',held:[],no:{},off:{},n:{ok:0}};
function catchSync(){
 var pid=typeof CURP!=='undefined'&&CURP&&CURP.id||'';
 if(CATCH.pid!==pid||CATCH.chat!==SRC_CHAT||CATCH.held.some(function(h){return SRC_CHAT.indexOf(h.row)<0;})||!SRC_CHAT.some(function(r){return r.w==='me';}))
  CATCH={chat:SRC_CHAT,pid:pid,held:[],no:{},off:{},n:CATCH.n};
 return CATCH;}
/* WORDS THE EAR WAS NOT SURE OF, marked as they come through the microphone's
   one door (srcMicDoor) against the floor a spoken yes already has. They stay
   in the talk; nothing is lifted out of them as a story. */
var CATCH_LOW=[];
function catchHear(v){
 if(typeof SRC_MIC_CONF==='number'&&SRC_MIC_CONF>0&&SRC_MIC_CONF<RELHIT_VOICE_FLOOR)CATCH_LOW=CATCH_LOW.concat(catchLow(v)).slice(-12);}
function catchMis(row){
 if(row&&row.mis)return true;
 if(!row||row.mis||row.heard&&(row.heard.low||row.heard.alt))return true;
 var t=catchLow(row.t); return CATCH_LOW.some(function(x){return x&&t.indexOf(x)>=0;});}
/* whether this turn asks the model to listen for one */
function catchWants(row){return !!(SRC_MODEL.catchReady&&row&&!stSafe()&&!showOnly()&&!catchMis(row));}
function catchLand(row,sent,raw){
 var c=raw&&raw.catch; if(!c||!row)return null;
 catchSync();
 var r; try{r=catchTake(c,{turn:row.t,sent:sent,mis:catchMis(row),safe:stSafe(),example:showOnly()});}catch(e){r={ok:false,why:'error'};}
 var k=r.ok&&catchLow(r.quote);
 if(r.ok&&(CATCH.no[k]||CATCH.held.some(function(h){return catchLow(h.quote)===k;})))r={ok:false,why:'again'};
 if(!r.ok){CATCH.n[r.why]=(CATCH.n[r.why]||0)+1; return null;}
 CATCH.n.ok++; CATCH.held.push({row:row,quote:r.quote,kind:r.kind,said:r.said,guess:r.guess,both:r.both});
 return r;}
/* the newest words worth asking about, or '' */
function catchQuote(){var h=catchSync().held; return h.length?h[h.length-1].quote:'';}
function catchOffer(v){
 var C=catchSync();
 if(!C.held.length||C.off[SRC_FROM]||!catchClosing(v)||showOnly()||stSafe())return '';
 var line=hubStoryEnd(); if(!HUB.armed||HUB.armed.kind!=='story')return '';
 C.off[SRC_FROM]=1;
 var h=C.held.filter(function(x){return x.both;}); h=h[h.length-1]||C.held[C.held.length-1];
 HUB.armed.heard=h.quote;
 /* the thread they followed goes on the yes card too: saving starts a new talk, which would forget it */
 var open=SRC_PLUCK.open;
 if(open&&C.held.some(function(x){return x.quote===open;}))HUB.armed.open={p:open,conv:srcConvText()};
 return typeof hubStoryNm==='function'?line:'Okay. That\'s your story. Keep this?';}
function catchDone(kept,armed){
 var C=catchSync(); if(!kept)C.held.forEach(function(h){C.no[catchLow(h.quote)]=1;});
 /* the thread they followed is kept with the story, on this yes and no other */
 var open=armed&&armed.open; SRC_PLUCK.open='';
 if(kept&&open)srcPluckKeep(open.p,null,'past',open.conv);
 C.held=[];}
/* their words, for the notes: a caught line the recent turns no longer carry,
   two at most, before the rest of the story so far */
function catchStory(story,recent,who){
 story=Array.isArray(story)?story:[];
 try{
  var win=(recent||[]).filter(function(x){return x&&x.speaker==='them';}).map(function(x){return x.text;}), cur=srcLatestUserTurn();
  var L=catchSync().held.filter(function(h){var t=h.row!==cur&&srcTalkTurn(h.row,who);
   return !!t&&win.indexOf(t.text)<0&&!story.slice(-2).some(function(s){return s.indexOf(h.quote)>=0;});}).slice(-2).map(function(h){return h.quote;});
  return L.length?L.concat(story.slice(-(4-L.length))):story;
 }catch(e){return story;}}
