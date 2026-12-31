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
 if(x.k==='offer')HUB.armed={at:Date.now(),kind:'ask',pid:CURP.id,net:{name:'quick-release',intent:'qr',arg:''},ids:[n.i],named:true,heard:String(HUB.ask||'release it').trim()};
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
/* THE DIALS, SAID, 28 December (engine/hubintent.js). One plain sentence off
   the app's own numbers, then one offer. A good thing held high is never called
   impaired: the five state words are for held weight only. Nothing here writes. */
var HUB_UNREAD='Nothing is read yet, so I have no number for that. Tell me what happened and it fills in.';
function hubOfferTalk(name,intent,arg){
 HUB.armed={at:Date.now(),kind:'ask',pid:CURP.id,net:{name:name,intent:intent,arg:arg},ids:null,heard:String(HUB.ask||'your reading').trim()};}
function hubBand(p){return p<34?'low':p<67?'in the middle':'high';}
function hubDialSay(k){
 var r=computeSeen(); if(!r||r.unread)return '';
 if(k==='balance'){var b=r.balance;
  if(!b.read)return '';
  if(Math.abs(b.lean)<.05)return 'Your balance is about even between masculine and feminine.';
  return 'You are leaning '+(Math.abs(b.lean)<.34?'a little ':'clearly ')+(b.lean>0?'masculine':'feminine')+'.';}
 if(k==='orientation'){var L=leanRead(r); if(L.read===false)return '';
  var m=Math.round(L.mal);
  return 'What you carry is '+(m<45?'mostly not costing you':m>55?'mostly costing you':'about half costing you')+', around '+m+' percent on the costing side.';}
 if(k==='compass'){var v=cqFigure(r);
  return v===null?'Your compass needs every law answered before it can place you.'
   :'On your compass your coherence is '+hubPct('cq',v)+' and the charge you carry is '+hubPct('dq',r.DQ)+'.';}
 if(k==='flow'){var f=flSpeed(); return 'Your flow is about '+hubPct('flow',f)+', which is what gets from the base of your spine to the top of your head.';}
 if((k==='vitality'||k==='radiance'||k==='energy')&&r.felt===false)return '';
 var x=k==='vitality'?r.X:k==='awareness'?r.Y:k==='will'?r.Z:k==='radiance'?r.radiance:(r.X+r.Y+r.Z)/3;
 var p=Math.round(100*x);
 return 'Your '+k+' is '+hubBand(p)+', around '+p+' percent.';}
function hubDial(k){
 var say=hubDialSay(k);
 if(!say){var r=computeSeen(); return {say:!r||r.unread?HUB_UNREAD:'Your '+k+' is not read yet. There is not enough entered to name it.',facts:null};}
 if(/needs every law/.test(say))return {say:say,facts:null};
 hubOfferTalk('dial-mean','dialmean',k);
 return {say:say+' Would you like to talk about what that means?',facts:null};}
var HUB_DIAL_MEAN={balance:'Masculine is energy sent outward, into doing and the world. Feminine is energy held inward, into feeling and taking in. Neither is better, and neither means a man or a woman.',
 compass:'The compass sets how well you keep your laws beside the weight you carry. It shows where you stand today, and it moves.'};
function hubDialMean(k){
 var m=HUB_DIAL_MEAN[k]||unpackOf(k,'rail'); 
 return {say:(m||'It is one of the readings on your panel.')+' Where do you notice that in your week?',kind:'define'};}
/* WHY A DIAL IS WHERE IT IS AND WHAT LIFTS IT: their own figures, how the dial is made, and one thing the
   app does. At most one question, and a release is offered only when a yes could run one. */
var HUB_UPWHY={vitality:'Apathy and the charge you carry take it down.',awareness:'The charge you carry narrows it.',
 will:'It is how much of your integrity gets through the charge you carry.',flow:'Each place that holds charge passes less up to the next.'};
function hubDialUp(k){
 var r=computeSeen(); if(!r||r.unread)return {say:HUB_UNREAD,facts:null};
 if(k==='cq'){var c=hubCq(); if(!c.facts)return c;
  var low=cqCard('record').read.laws().facts, l=low&&low.lowest[0];
  return {say:c.say+(l?' Your lowest law is '+l+'. What is one thing you could do about '+l+' this week?':''),facts:c.facts};}
 var say=k==='stress'?'The app reads stress as the charge you carry, your DQ. Yours is '+hubPct('dq',r.DQ)+'.'
  :k==='dq'?'Your DQ is '+hubPct('dq',r.DQ)+'. That is the charge you carry.':hubDialSay(k);
 if(!say)return {say:'Your '+k+' is not read yet. There is not enough entered to name it.',facts:null};
 if(k==='balance'){hubOfferTalk('dial-mean','dialmean',k);
  return {say:say+' Neither side is better, so there is no higher number to chase. Would you like to talk about what it means?',facts:null};}
 if(k==='radiance'||k==='energy'){
  var low3=[['vitality',r.X],['awareness',r.Y],['will',r.Z]].sort(function(a,b){return a[1]-b[1];})[0];
  say+=' It is vitality, awareness and will together, and your '+low3[0]+' is the lowest at '+Math.round(100*low3[1])+' percent.';}
 else if(HUB_UPWHY[k])say+=' '+HUB_UPWHY[k];
 say+=k==='dq'||k==='stress'?' Releasing that charge brings it down.'
  :k==='will'?' Releasing charge and keeping your laws both lift it.':' Releasing charge is what lifts it.';
 var b=CURP&&!showOnly()&&QUICK_RELEASE_ENABLED&&meterBudget(CURP);
 if(b&&b.allow&&b.left>0){hubOfferTalk('quick-release','qr',''); say+=' Do you want a quick release?';}
 return {say:say,facts:null};}
/* WHAT A WORD MEANS, then their own reading of it when it is a dial */
function hubMean(w){
 var t=hubTerm(w); if(!t)return '';
 var own=new RegExp('^(?:'+HUB_DIALS+')$').test(t.w)?hubDialSay(t.w):'';
 if(t.w==='stress'){var r=computeSeen(); if(r&&!r.unread)own='Yours reads '+hubPct('dq',r.DQ)+'.';}
 if(!own&&(t.w==='cq'||t.w==='coherence')){var c=hubCq(); own=c.facts?c.say:'';}
 return {say:t.d+(own?' '+own:''),kind:'define'};}
/* A SEAT'S TONE. A sound reference the app ties to a seat, never a reading of
   the body and never a cure. It sounds only when asked, after her line, with
   the microphone shut, and not at all with sound off. */
var HUB_SEATN={root:'Root',sacral:'Sacral',solar:'Solar',heart:'Heart',throat:'Throat',eye:'3rd Eye',crown:'Crown'};
function hubSeatHeld(b){
 var r=computeSeen(); if(!r||r.unread)return '';
 var n=NODES.filter(function(x){return x.b===b&&x.sq>0;}).sort(function(a,c){return c.sq-a.sq;})[0];
 return n?'The heaviest place there, '+hubTopicNm(n)+', is '+nodeStateOf(n.sq).nm+', around '+Math.round(weightShown(n.sq)*10)+' percent.':'Nothing is held there in your reading.';}
function hubSeatTone(arg){
 var a=String(arg).split('|'), b=HUB_SEATN[a[0]], hz=b&&seatHz(b); if(!hz)return '';
 var nm=a[0]==='eye'?'third eye':a[0], lead='The app ties '+hz+' hertz to your '+nm+' seat. It is a sound reference, not a measure of your body.';
 var held=hubSeatHeld(b); if(held)lead+=' '+held;
 if(a[1]==='play')return {say:lead+' '+hubTonePlay(a[0]),kind:'define'};
 hubOfferTalk('play-tone','toneplay',a[0]);
 return {say:lead+' Want to hear it?',kind:'define'};}
function hubTonePlay(k){
 var b=HUB_SEATN[k], hz=b&&seatHz(b); if(!hz)return '';
 var why=sfxWhy(true); if(why==='off'||why==='quiet')return 'Sound is off, so I will not play it. You can turn it on in your profile.';
 var n=0, go=function(){
  /* after her own line has finished */
  if(typeof SRC_VOICE!=='undefined'&&(SRC_VOICE.el||SRC_VOICE.pendingAbort)&&n++<60){setTimeout(go,250); return;}
  medClaim(); HUB.toned=hz; tone({f0:hz,ms:5000,a:600,hold:3200,peak:.12,lp:2400});};
 setTimeout(go,900);
 return 'Here it is.';}
cqPlug({id:'record',read:{dialup:hubDialUp,dial:hubDial,dialmean:hubDialMean,seattone:hubSeatTone,toneplay:function(k){return {say:hubTonePlay(k),kind:'define'};}}});
cqPlug({id:'explain',read:{word:hubMean}});
/* the challenges on their week, by name, off the rows the Ritual page keeps */
function hubWeekChal(){
 var nm=[]; ritSched().forEach(function(r){
  if(r.kind!=='chal')return;
  var c=ritSchedChal(r,{})||rit9ChalOf(String(r.id).slice(3)); if(c&&nm.indexOf(c.nm)<0)nm.push(c.nm);});
 if(!nm.length){hubOfferTalk('open-ritual','show','ritual'); return 'No challenge is on your week yet. Want to set one up?';}
 return (nm.length>1?'Your challenges this week are ':'Your challenge this week is ')+ritsayList(nm)+'.';}
cqPlug({id:'ritual',read:{weekchal:hubWeekChal}});
/* WHAT SEAQ IS FOR, 29 December (engine/data/seaqself.js). HUB.self is what was
   just answered and what was said before it, one turn long, so "tell me more"
   goes deeper and is a story's word at any other time. A yes opens the page. */
function hubSelf(k,it){
 var was=HUB.selfWas||'', now=Date.now(), lately=!!(k==='main'&&HUB.selfAt&&now-HUB.selfAt<600000), x=seaqSay(k,lately,it&&it.who);
 if(!x)return '';
 if(k==='main')HUB.selfAt=now;
 HUB.self=[k].concat(was?was.split('|'):[]).slice(0,12).join('|');
 if(x.go==='release')hubOfferTalk('quick-release','qr',''); else if(x.go==='story')hubOfferTalk('tell-a-story','story',''); else if(x.go)hubOfferTalk('open-page','show',x.go);
 return {say:x.say,kind:'define'};}
cqPlug({id:'self',read:{self:hubSelf}});
