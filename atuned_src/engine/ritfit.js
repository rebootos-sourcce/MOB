/* ============================================================
   WHICH PRACTICE AND WHICH RELEASE FIT THIS PERSON NOW, 1 January. The owner,
   on the story reader, the ritual builder and the release: "it should be
   identifying if that's part of a person's avatar journey, and then weight
   those things appropriately." One reading, used by both (ritFor in
   ui/ritual.js, relFitQueue below).

   Read: the newest stories (feelings said count more than guessed, newest
   counts more), habits heard when engine/heard.js is on, the heavy places,
   and the avatar, through avatarMarks and avatarPull so there is one rule.
   Same record, same answer. Reads only and writes nothing. Pure, no browser.
   tests/ritfit.js holds it.
   ============================================================ */
/* WHICH FEELING EACH PRACTICE ANSWERS, 3 the most. The team's pick, read off
   what each practice's own d and how lines say it does. A practice not named
   here is reached by its place only. No practice is added. */
var RITFIT_MAP={
 box:      {Fear:3, Shock:3, Surprise:2, Anticipation:1, Anger:1},
 slow:     {Anger:3, Fear:2, Anticipation:2, Shock:1},
 sig:      {Apathy:1, Surprise:1},
 escan:    {Apathy:2, Surprise:1, Disgust:1},
 sysbreath:{Apathy:3, Sad:1},
 resist:   {Disgust:3, Anger:2, Sad:1, Shame:1},
 truth:    {Shame:3, Surprise:1},
 heartpt:  {Sad:3, Shame:1},
 noting:   {Anticipation:3, Anger:1, Shame:1},
 listen:   {Surprise:3, Apathy:2, Anticipation:1},
 observer: {Anger:2, Shame:2, Fear:1},
 detect:   {Apathy:1, Surprise:1},
 hands:    {Sad:2},
 hardtrauma:{Shock:2, Fear:2},
 superego: {Shame:2, Disgust:2},
 candle:   {Apathy:1, Anticipation:1}};
var RITFIT_WORD={Fear:'fear',Anger:'anger',Shame:'shame',Disgust:'disgust',Surprise:'surprise',
 Sad:'sadness',Apathy:'apathy',Shock:'shock',Anticipation:'anticipation'};
var RITFIT_STORIES=5, RITFIT_CACHE={}, RITFIT_NEW_DAYS=3;

/* what the newest stories carried: per feeling, its weight and where it came from */
function ritHeard(p){
 var L=(p&&p.story&&p.story.entries)||[], feel={}, from={}, back=0;
 var add=function(f,x,src){
  if(!RITFIT_WORD[f]||!(x>0))return;
  feel[f]=(feel[f]||0)+x;
  if(!from[f]||x>from[f].x){src.x=x; from[f]=src;}};
 for(var i=L.length-1;i>=0&&back<RITFIT_STORIES;i--){
  var e=L[i]; if(!e||typeof e.text!=='string'||srcSafe(e.text))continue;
  var read=parseStoryEntryCached(e,RITFIT_CACHE), recent=Math.pow(0.5,back);
  var said={}, n=0, guess={}, g=0;
  storySaid(read).forEach(function(im){if(im.fetter){said[im.fetter]=(said[im.fetter]||0)+im.amt; n+=im.amt;}});
  (read.named||[]).forEach(function(f){if(!(read.wept&&read.wept[f])){said[f]=(said[f]||0)+1; n+=1;}});
  /* the one guess, and never a place's: a feeling we filled in at a named
     place was not heard, so it cannot be the reason */
  if(!n)(read.put||[]).forEach(function(im){if(im.fetter&&!im.place){guess[im.fetter]=(guess[im.fetter]||0)+im.amt; g+=im.amt;}});
  Object.keys(said).forEach(function(f){add(f,recent*said[f]/n,{i:i,back:back,said:true,habit:''});});
  Object.keys(guess).forEach(function(f){add(f,recent*0.35*guess[f]/g,{i:i,back:back,said:false,habit:''});});
  (read.habits||[]).slice(0,2).forEach(function(h){
   var row=SAB33.filter(function(r){return r[0]===h.nm;})[0]; if(!row)return;
   /* each feeling by the middle of its own range in SAB33, the strongest 1 */
   var top=Math.max.apply(null,row[1].map(function(x){return x[1]+x[2];}));
   row[1].forEach(function(x){
    var f=x[0]==='sadness'?'Sad':x[0].charAt(0).toUpperCase()+x[0].slice(1);
    add(f,recent*(h.sure?0.8:0.3)*(x[1]+x[2])/top,{i:i,back:back,said:!!h.sure,habit:h.nm});});});
  back++;}
 return {feel:feel, from:from};}

/* the reading both choosers share. lvl is how hard the avatar pulls a feeling
   (avatarPull's own levels, 2 and up is on the avatar); f is the weight after
   it: on the avatar and heard counts far more than either alone */
function ritSignal(p){
 var h=ritHeard(p), av=p&&p.avatar, lvl={}, M=null, out={}, any=false;
 if(av){M=avatarMarks(av,parseStory,typeof readSeat==='function'?readSeat:null);
  W.forEach(function(n){if(!n.cf)return; var v=avatarPull(n,M); if(v>(lvl[n.cf]||0))lvl[n.cf]=v;});}
 Object.keys(RITFIT_WORD).forEach(function(f){
  var x=h.feel[f]||0, on=(lvl[f]||0)>=2?lvl[f]/4:0;
  var v=x*(1+1.5*on)+0.35*on;
  if(v>0){out[f]=v; any=true;}});
 /* a body place named in the newest story with no feeling heard anywhere */
 var at=!Object.keys(h.feel).length&&ritPlaceNamed(p);
 return {f:out, any:any||at, lvl:lvl, M:M, from:h.from, at:at};}
function ritPlaceNamed(p){
 var L=(p&&p.story&&p.story.entries)||[], e=L[L.length-1];
 if(!e||typeof e.text!=='string'||srcSafe(e.text))return false;
 return placesNamed(e.text).length>0||!!(SEAQ_HEARS&&(e.heard||[]).some(function(r){return r&&r.whose==='speaker'&&r.seat;}));}

/* fewer than three days with a ritual done: short comes first */
function ritNewcomer(p){
 var d={}; ((p&&p.rituals)||[]).forEach(function(x){if(x&&x.done!==false)d[String(x.t).slice(0,10)]=1;});
 return Object.keys(d).length<RITFIT_NEW_DAYS;}

/* EVERY PRACTICE IN THE LIBRARY, its fit for this person now, best first. A tie
   goes to the lightest. The caller holds the tier ceiling and who may be called. */
function ritFitList(p,r,sig){
 var band=(r&&r.darkB)||'Root', track=TRACK4BAND[band]||'Body', fresh=ritNewcomer(p);
 return PRACTICE.map(function(q){
  var m=RITFIT_MAP[q.k]||{}, top='', best=0, s=0;
  Object.keys(sig.f).forEach(function(f){
   var v=sig.f[f]*(m[f]||0)/3; s+=v; if(v>best){best=v; top=f;}});
  /* the heavy place, what ritFor read alone before this */
  if(q.track===track)s+=0.15;
  if(q.k==='heartpt'&&band==='Heart')s+=0.15;
  if(q.k==='chakra')s+=0.2;
  /* a place and nothing else: the practices that work at the place */
  if(sig.at)s+=q.k==='resist'?0.5:(q.k==='escan'?0.3:0);
  s-=fresh?q.min*0.012+(q.tier===3?0.5:0):q.min*0.004;
  return {p:q, k:q.k, fit:s, f:top};
 }).sort(function(a,b){return (b.fit-a.fit)||(a.p.min-b.p.min)||(a.p.tier-b.p.tier)||(a.k<b.k?-1:1);});}

/* the practice to call, out of the ones allowed, and why in plain parts. null
   when no story and no avatar say anything, so the caller keeps today's answer */
function ritFitCall(p,r,allowed){
 var sig=ritSignal(p); if(!sig.any)return null;
 var ok={}; allowed.forEach(function(q){ok[q.k]=1;});
 var x=ritFitList(p,r,sig).filter(function(y){return ok[y.k];})[0]; if(!x)return null;
 return {called:x.p, why:ritFitWhy(sig,x.f,(r&&r.darkB)||'')};}
function ritFitWhy(sig,f,band){
 var s=f?sig.from[f]:null;
 return {feeling:f||'', story:s?{i:s.i, back:s.back, said:s.said}:null, habit:s?s.habit:'',
  place:band, at:!f&&!!sig.at, avatar:!!f&&(sig.lvl[f]||0)>=2};}
/* one short plain sentence, or '' when no feeling chose it */
function ritWhySay(w){
 if(w&&w.at)return 'Your newest story names a place in your body.';
 if(!w||!w.feeling)return '';
 var word=RITFIT_WORD[w.feeling], s=w.story;
 if(!s)return 'Your avatar is letting go of '+word+'.';
 var who=s.back?'An earlier story':'Your newest story';
 var say=w.habit?who+' shows the '+w.habit+' habit'
  :who+(s.said?' has '+word+' in it':' may have '+word+' in it');
 return say+(w.avatar?', and your avatar is letting '+word+' go.':'.');}

/* WHICH RELEASE. The same reading over the addresses a release can reach
   (relQueueOf), and the door that fits: grip (words naming an addiction),
   pattern (what is on the avatar), story (a story's own feeling) or quick.
   With no story and no avatar the order is relQueueOf's, unchanged. It names
   and orders; nothing runs without a tap. */
function relFit(p,max){
 var sig=ritSignal(p), q=relQueueOf(W.length);
 var at=function(n){return [sig.f[n.cf]||0, sig.M?avatarPull(n,sig.M):0, n.sq];};
 q=q.map(function(n,j){return {n:n,j:j,a:at(n)};}).sort(function(x,y){
  return (y.a[0]-x.a[0])||(y.a[1]-x.a[1])||(y.a[2]-x.a[2])||(x.j-y.j);}).map(function(x){return x.n;});
 if(!sig.any&&!(sig.M&&Object.keys(sig.M.seat).length))q=relQueueOf(W.length);
 var top=q[0]||null, f=top?top.cf:'', L=(p&&p.story&&p.story.entries)||[];
 var grip=L.length?gripIn(L[L.length-1].text):null;
 var why=top?ritFitWhy(sig,sig.f[f]?f:'',top.b):null;
 var door=grip?'grip':(why&&why.avatar?'pattern':(why&&why.story?'story':'quick'));
 return {door:door, nodes:q.slice(0,max>0?max:3), thing:grip?grip.thing:'', why:why};}
function relFitQueue(p,max){return relFit(p,max).nodes;}
