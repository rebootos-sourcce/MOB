/* ============================================================
   THE FOLLOW UP, 25 December. The owner asked for his heaviest, then "what do
   you mean", "tell me more", "why can't you tell me about compulsion", and got
   the same two sentences back or "I don't have that detail yet". Every one of
   those went to the reply model, which was never told what compulsion means,
   and could only name the card again (hubWant).

   So a follow up is answered here, with no model: what the address means
   (ADDR_SAY, the line its own drill prints), what their record says of it,
   the name the app gives the pattern, what comes after it, and last one offer.
   Each is said once a talk. When there is nothing left unsaid the words go on
   to the model as they always did.
   ============================================================ */
var HUB_TOPIC_MS=300000;
function hubOnTopic(){var T=HUB.topic; return !!(T&&CURP&&T.pid===CURP.id&&T.fresh&&Date.now()-T.at<HUB_TOPIC_MS);}
function hubTopicNm(n){return String(n.k).replace(/\s*\([^)]*\)/,'').toLowerCase();}
function hubTopicTheme(n){return hubJoin(String(n.a||'').split(/,\s*/));}
function hubTold(i){
 var k=CURP.id+':'+i; HUB.told=HUB.told||{};
 return HUB.told[k]||(HUB.told[k]={});}
function hubTopicSet(i){HUB.topic={pid:CURP.id,i:i,at:Date.now(),fresh:true};}
/* what their record says of one address */
function hubTopicRecord(n){
 var L=hubTop()||[], at=-1; L.forEach(function(x,j){if(x.i===n.i)at=j;});
 var s=at===0?'On your record it carries more than anything else.':at>0?'On your record it is carrying charge.':'Your record shows no charge on it right now.';
 s+=' It sits at the '+String(n.b).toLowerCase().replace('solar','solar plexus')+', and the app files it under '+String(n.cf||n.c).toLowerCase()+'.';
 var rc=(typeof rcptRead==='function'&&rcptRead().ok?rcptOf(CURP.id,false):[]).filter(function(r){return r&&r.t&&!r.undone&&(r.addr||[]).indexOf(n.i)>=0;})
  .sort(function(a,b){return Date.parse(b.t)-Date.parse(a.t);})[0];
 return s+(showOnly()?'':rc?' You last released it '+hubWhen(rc.t,Date.now())+'.':' You have not released it yet.');}
/* the next thing about an address that has not been said this talk, or null */
function hubTopicNext(n){
 var said=hubTold(n.i), nm=hubTopicNm(n);
 var steps=[
  ['mean',function(){return addrSay(n);}],
  ['record',function(){return hubTopicRecord(n);}],
  ['pattern',function(){return n.d?'Left running, the app calls it '+String(n.d).toLowerCase()+'.':'';}],
  ['after',function(){var L=(hubTop()||[]).filter(function(x){return x.i!==n.i;}).slice(0,2).map(hubTopicNm);
    return L.length?'After '+nm+', the heaviest on your record '+(L.length>1?'are '+L[0]+' and '+L[1]:'is '+L[0])+'.':'';}],
  ['offer',function(){return showOnly()||!(n.sq>0)?'':'Want a quick release on '+nm+'?';}],
  ['end',function(){return 'That is all the app holds on '+nm+'. Name another one and I will open it up.';}]];
 for(var j=0;j<steps.length;j++){
  var k=steps[j][0]; if(said[k])continue;
  var t=steps[j][1](); if(!t)continue;
  said[k]=true;
  if(typeof srcLineOk==='function'&&!srcLineOk(t,{kind:k==='offer'?'reading':'define'}))continue;
  return {k:k,t:t};}
 return null;}
/* the line, with the yes armed when it is the offer */
function hubTopicSay(n,lead){
 var x=hubTopicNext(n); if(!x)return null;
 hubTopicSet(n.i);
 if(x.k==='offer')HUB.armed={at:Date.now(),kind:'ask',pid:CURP.id,net:{name:'quick-release',intent:'qr',arg:''},ids:[n.i],heard:String(HUB.ask||'release it').trim()};
 return {say:(x.k==='offer'||x.k==='end'?'':lead)+x.t,kind:x.k==='offer'?'reading':'define'};}
/* the ask (engine/hubintent.js, card explain): arg is the address they named,
   or nothing for "that", and it.how is mean, theme, more or why */
function hubExplain(arg,it){
 var i=arg||(HUB.topic&&HUB.topic.i), n=i&&BY[i]; if(!n||!CURP)return '';
 var how=it&&it.how, said=hubTold(n.i), nm=hubTopicNm(n), th=hubTopicTheme(n);
 var Nm=nm.charAt(0).toUpperCase()+nm.slice(1);
 /* the words they are asking about have been defined already, so the answer is not the definition again */
 if(how==='theme'&&said.mean&&!said.own){said.own=true; hubTopicSet(n.i);
  var q=th.charAt(0).toUpperCase()+th.slice(1)+' is the short name for what '+nm+' is about. Where do you see it in your own week?';
  if(typeof srcLineOk!=='function'||srcLineOk(q,{kind:'reading'}))return q;}
 var lead=how==='why'?'I can tell you about '+nm+'. ':said.mean?'Staying with '+nm+'. ':how==='theme'?'By '+th+' I mean this. '
  :how==='more'?'More on '+nm+'. ':Nm+' is the pattern, and '+th+' is what it is about. ';
 return hubTopicSay(n,lead)||'';}
/* WHAT IS HEAVIEST, ASKED AGAIN: the same two sentences are never said twice.
   The second ask goes one step further in. */
function hubHeavyTurn(line){
 var L=hubTop(), n=L&&L[0]; if(!n)return {say:line,kind:'reading'};
 var said=hubTold(n.i); hubTopicSet(n.i);
 if(!said.heavy){said.heavy=true; return {say:line,kind:'reading'};}
 var lead='Still '+hubTopicNm(n)+'. ', x=hubTopicSay(n,lead);
 /* everything said: round again from the meaning, which is never the line just said */
 if(!x){HUB.told[CURP.id+':'+n.i]={heavy:true}; x=hubTopicSay(n,lead);}
 return x||{say:line,kind:'reading'};}
/* A FACT ASKED TWICE IN A ROW is the same fact, said so */
var HUB_AGAIN_READS=/^(?:cq|dq|laws|changed|doing|morning|avatar|releases|ritual|points|achieved|archetype|sun|stack)$/;
function hubAgainSay(intent,line){
 if(!HUB_AGAIN_READS.test(intent)||!line||/\?$/.test(line))return line;
 var last=HUB.log.filter(function(x){return !!CURP&&x.pid===CURP.id;}).slice(-1)[0], was=last?String(last.line):'';
 if(was===line)return 'Same as before. '+line;
 return was==='Same as before. '+line?'No change there. '+line:line;}
/* TWO QUESTIONS IN ONE BREATH, both of them facts: "tell me about my avatar.
   What are my rituals?" was read as one long sentence, fitted nothing, and the
   model answered half of it. Both are read, and one question is asked at most. */
var HUB_PAIR={avatar:function(){return hubAvatar();},ritual:function(){return hubRitual();},heaviest:function(){return hubHeaviest().say;},
 changed:function(){return hubChanged();},cq:function(){return hubCq().say;},dq:function(){return hubDq().say;},releases:function(){return hubReleases().say;}};
function hubPair(v){
 var parts=String(v).split(/[.?!]+/).map(function(s){return s.trim();}).filter(Boolean); if(parts.length!==2)return '';
 var its=parts.map(function(s){return hubIntent(s,{});});
 if(!its.every(function(x){return x&&HUB_PAIR[x.intent];})||its[0].intent===its[1].intent)return '';
 var out=its.map(function(x){return HUB_PAIR[x.intent]();}).join(' ');
 if(its.some(function(x){return x.intent==='ritual';})&&!ritPlans().length&&!showOnly()&&!/\?/.test(out)){
  HUB.armed={at:Date.now(),kind:'ask',pid:CURP.id,net:{name:'set-up-ritual',intent:'ritset',arg:''},ids:null,heard:String(v).trim()};
  out+=' Want to set one up?';}
 return out;}
/* what CQ has told them is heaviest, for the model's notes, so a question the
   list does not know is answered from the same definition */
function hubTopicNote(){
 var T=HUB.topic, n=T&&CURP&&T.pid===CURP.id&&Date.now()-T.at<HUB_TOPIC_MS&&BY[T.i];
 var m=n&&addrSay(n); if(!m)return null;
 return {nm:hubTopicNm(n),t:'You have been talking about '+hubTopicNm(n)+', which is about '+hubTopicTheme(n)+'. In this app it means: '+m};}
cqPlug({id:'explain',read:{explain:hubExplain}});
