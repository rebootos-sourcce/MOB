/* ============================================================
   THE FULL READ, 31 December. The owner: the story reader is "doing a full
   ontological read of all of your kind of framework from celestial down. And
   giving a read of how those things play out through you as little secrets."
   The story reader heard feelings in one story, and the rest of a person sat
   in readers nothing joined: the sky, the name, the stack picks, the mask
   ring, the pattern lists, their own words. fullRead(p) asks each of them
   once and lays the answers out top down. It stores nothing.

   p is the LOADED profile, as mirrorRead takes it: compute() reads the state
   loadProfile set. o.r a reading the caller holds, o.past false their own no
   to using past entries.

   A rung is {k, s, sym, from, say}.
     s     'read'   theirs: told, answered, picked, or computed off the sky
           'guess'  the app worked it out and they have not agreed. say is a
                    question, never a statement
           'none'   not read yet. say says what would read it, and is not told
                    out loud as a finding
     sym   sky, name, and a root read off the sun. say is an offer
     from  told, record, computed or guess (engine/mirror.js)

   What it will not say: a domain or archetype every record is born with
   (stackSet), a body place they did not put on themselves (the map's place is
   never used), and the name of a complex, because several of those names are
   names of illnesses to a person reading them.
   ============================================================ */
var FULL_RUNGS=['sky','name','root','law','character','domain','archetype','mask','super','hyper','complex','saboteur','fetter','nerve'];
/* day words for the four roots and the five masks. MASKS[].v says "files what
   it cost", which a child reads as paperwork */
var FULL_ROOT={Architect:'someone who builds order',Engine:'someone who gets things moving',Weaver:'someone who holds people together',Witness:'someone who watches and notices'};
var FULL_MASK={Child:'do you sometimes go small, so somebody else has to decide?',
 Preteen:'do you check the room before you say the thing?',
 Teen:'do you sometimes push back at the person and not at the problem?',
 Adult:'do you handle it, and not tell anyone what it cost you?',
 Ideological:'do you sometimes answer with your rule before you look at what is happening?'};
/* SIGN_RUNS (engine/data/people.js) is said here in words a ten year old
   knows: "dissolves the boundary and absorbs what is there" was read aloud */
var FULL_SIGN={Aries:'start before you are ready',Taurus:'hold on until the thing is built',Gemini:'start more things than you finish',
 Cancer:'protect first and think after',Leo:'want your work to be seen',Virgo:'fix the small thing nobody asked about',
 Libra:'wait for both sides to be even',Scorpio:'go all the way or not at all',Sagittarius:'step back until a problem looks smaller',
 Capricorn:'build a plan and then live inside it',Aquarius:'stand outside a group to see it',Pisces:'soak up how other people feel'};
var FULL_NONE='That is as far as I can see for now.';
var FULL_BLANK='I can\u2019t read you yet. Tell me one story from your day.';
/* the stories a read may use, newest first. A held story is never read */
function fullStories(p,o){
 if(o.past===false)return [];
 return ((p.story&&p.story.entries)||[]).filter(function(e){return e&&typeof e.text==='string'&&e.text.trim()&&!srcSafe(e.text);}).slice().reverse();}
/* ONLY WHAT THEY SAY OF THEMSELVES, 31 December. A review fed this stories and
   got falsehoods back as fact: "My mother said my chest of drawers was ugly"
   read as "You said you feel it in your chest", and "My husband says I am
   jealous and angry all the time. I am not." as "You told me about anger". The
   sniffer's reading is right for weighing a story and too loose to quote a
   person to themselves. So a sentence here is used only when it is plainly
   theirs, and anything unsure is left unsaid. */
var FULL_NOT=/\b(?:said|says|saying|(?<!\bi (?:(?:never|always|can't|cannot) )?)say|told|tells?|asked|asks|called|calls|thinks?|thought|reckons?|claims?|wrote|texted|shouted|yelled|words|if|whether|wish|used to|as if|no longer|anymore|any more|not really|not at all)\b|["\u201c\u201d?]/i;
/* a joke, or them taking it back, anywhere in the story puts all of it out */
var FULL_DENIED=/\bjok(?:e|es|ed|ing)\b|\bi(?:'m| am| was| do| did)? not\b|\bi (?:wasn't|don't|didn't)(?=[.!,]|$)|\bnot true\b|\ba lie\b/i;
function fullOwnSentences(text){
 var t=String(text).replace(/[\u2018\u2019]/g,"'");
 if(FULL_DENIED.test(t))return [];
 return (t.match(/[^.!;\n]+[.!;]?/g)||[]).filter(function(x){return !FULL_NOT.test(x);});}
var FULL_WORDS={angry:'Anger',furious:'Anger',ashamed:'Shame',guilty:'Shame',afraid:'Fear',scared:'Fear',frightened:'Fear',anxious:'Fear',worried:'Fear',sad:'Sad',upset:'Sad',lonely:'Sad',hurt:'Sad',disgusted:'Disgust',numb:'Apathy'};
var FULL_W=Object.keys(FULL_WORDS).join('|');
var FULL_VERY='(?:(?:so|really|very|just|still|also|a bit|a little|kind of|pretty|totally) )*';
/* "I am so angry at myself and ashamed": the word after "I am", then any
   joined to it by "and" or a comma. "she is ashamed" joins nothing */
var FULL_SELF=new RegExp("\\b(?:i am|i'm|i was|i feel|i felt|i get|i got|i have been|i've been) "+FULL_VERY+'('+FULL_W+')\\b(?! (?:to say|i |for you)|(?: (?:of|at|about))? (?:nothing|nobody|no one))','i');
var FULL_MORE=new RegExp('^(?: (?:at|with|about|of) (?:my(?:self| \\w+)|him|her|them|it|this|that))?(?:,| and|, and) '+FULL_VERY+'('+FULL_W+')\\b(?! (?:him|her|them|me)\\b)','i');
/* the feelings they put on themselves, in their own words, two at the most */
function fullFeels(es,own){
 var out=[];
 var add=function(w){w=w.toLowerCase(); if(out.length<2&&out.indexOf(w)<0&&!own.no.feelings[FULL_WORDS[w]])out.push(w);};
 for(var i=0;i<es.length&&i<6&&out.length<2;i++)
  fullOwnSentences(es[i].text).forEach(function(x){
   var m=FULL_SELF.exec(x); if(!m||/\b(?:not|never|no|nobody|nothing)\b|n't\b/i.test(x.slice(0,m.index)))return;
   /* "I'm afraid the shop is closed" is manners and not fear */
   if(/^afraid$/i.test(m[1])&&/^ (?:the|that|this|there|it|we|you|your|he|she|they|my|our|not|so)\b/i.test(x.slice(m.index+m[0].length)))return;
   add(m[1]);
   var rest=x.slice(m.index+m[0].length), n;
   while((n=FULL_MORE.exec(rest))){add(n[1]); rest=rest.slice(n[0].length);}});
 return out;}
/* A PLACE IS STATED ONLY FROM THEIR ANSWER to "Where do you feel it?"
   (e.placed). From a story it is asked, and only when one sentence says a
   feeling in their own place: "my chest gets tight", "a knot in my stomach" */
var FULL_FELT='(?:tight|heavy|sore|hot|cold|numb|sick|hurts?|hurting|aches?|aching|burns?|burning|churns?|churning|clench(?:es|ed|ing)?|knots?|knotted|sinks?|sinking|drops?|shakes?|shaking|pounds?|pounding|closes?|closed up)';
function fullFeltAt(x,w){
 return new RegExp('\\bmy '+w+' (?:(?:is|was|gets|got|feels|felt|goes|went|keeps|starts|started) )?(?:(?:so|really|very|all|a bit|to) )*'+FULL_FELT+'\\b(?! (?:out|for|of|off))','i').test(x)
  ||new RegExp('\\b(?:tightness|ache|pain|pressure|knot|weight|heaviness|burning) in my '+w+'\\b','i').test(x);}
/* a body being ill or worked is not a feeling */
var FULL_ILL=/\b(?:infection|cough|cold|flu|asthma|virus|surgery|injur\w*|broke|broken|gym|running|ran|workout|lifting|ate|food)\b/i;
function fullPlace(es,own){
 for(var i=0;i<es.length;i++){
  var P=Array.isArray(es[i].placed)?es[i].placed:[];
  for(var j=0;j<P.length;j++){
   var x=P[j]||{}, k=K2BAND[x.at]?x.at:x.seat, b=K2BAND[k]; if(!b||own.off(k))continue;
   var ob=OB_PLACES.filter(function(q){return q.b===b;})[0]; if(ob)return {w:ob.n.toLowerCase(),told:true};}}
 for(i=0;i<es.length;i++){
  var S0=fullOwnSentences(es[i].text);
  for(j=0;j<S0.length;j++){
   if(FULL_ILL.test(S0[j])||/\b(?:not|never|no)\b|n't\b/i.test(S0[j].split(/\bmy\b/i)[0]))continue;
   var W0=srcPlaceSaid(S0[j]).words;
   for(var w=0;w<W0.length;w++){
    var said=String(W0[w].w).toLowerCase();
    if(/^[a-z ]+$/.test(said)&&!own.off(W0[w].seat)&&fullFeltAt(S0[j],said))return {w:said,told:false};}}}
 return null;}
function fullRead(p,o){
 o=o||{}; p=p||{};
 var r=o.r||compute(), es=fullStories(p,o), own=picOwn(es.slice().reverse()), got={};
 var set=function(k,s,say,from,sym){got[k]={k:k,s:s,sym:!!sym,from:from,say:say};};
 var none=function(k,say){set(k,'none',say,'');};
 var T=function(f){try{f();}catch(e){}};
 var sp=null; T(function(){sp=spiritualOf(bornAsBirth(p));});
 T(function(){
  if(sp&&sp.sun&&FULL_SIGN[sp.sun])set('sky','read','Astrology says '+sp.sun+' people '+FULL_SIGN[sp.sun]+'. Does that sound like you?','computed',true);});
 T(function(){var n=nameRoots(p.who)[0]; if(!n)return;
  if(n.own)set('name','read','You told me '+n.nm+' means '+n.root+'.','told');
  else set('name','read','Your name, '+n.nm+', means '+n.root+'. Does that sound like you?','computed',true);});
 var ss=stackSet();
 T(function(){var picked=(S.roots||[]).filter(function(x){return FULL_ROOT[x];})[0];
  if(picked)set('root','read','You picked '+picked+' as your root. That is '+FULL_ROOT[picked]+'.','told');
  else if(sp&&sp.root&&FULL_ROOT[sp.root])set('root','read','Your sun sign also points at '+FULL_ROOT[sp.root]+'. Does that sound like you?','computed',true);});
 /* the lowest law only when it is lowest alone (mirrorRead) */
 T(function(){var L=SI.filter(function(l){return insLawRead(l.nm);}).sort(function(a,b){return S.law[a.nm]-S.law[b.nm];});
  if(L.length>1&&S.law[L[0].nm]<S.law[L[1].nm])set('law','read','From your own answers, '+L[0].nm.toLowerCase()+' is the law you keep least right now.','record');});
 T(function(){var d=ss.dom&&DOMAINS[(S.doms||[])[0]];
  if(d)set('domain','read','You picked '+d.nm.toLowerCase()+' as the part of life you lead from. That means '+d.d+'.','told');});
 T(function(){var a=ss.arc&&ARCH[archMine()[0]];
  if(a)set('archetype','read','Your first archetype, the kind of part you play most, is the '+a.nm+'.','told');});
 if(r&&!r.unread){
  /* a tie names nobody (archLead) */
  T(function(){var m=maskLead(r); if(!m||!FULL_MASK[m])return;
   var w=(r.maskRing||[]).map(function(x){return x.w;}).sort(function(a,b){return b-a;});
   if(w.length>1&&w[0]-w[1]<1e-9)return;
   set('mask','guess','A guess: '+FULL_MASK[m],'guess');});
  if((r.sups||[]).length)set('super','guess','A guess: do several of your habits go off at once, like one big knot?','guess');
  if((r.hys||[]).length)set('hyper','guess','A guess: when one habit starts, do others pile on after it?','guess');
  if((r.cxs||[]).length)set('complex','guess','A guess: do two of your habits set each other off?','guess');}
 /* a formed one first, else what the newest story half shows. Either is asked,
    in the words that voice uses, and its name is not said */
 T(function(){var L=(r&&!r.unread&&r.sabs||[]).slice().sort(function(a,b){return (b.w||0)-(a.w||0);}).map(function(s){return s.nm;});
  if(!L.length&&es.length)L=sniffStory(es[0].text).saboteurs.filter(function(s){return s.confidence>=0.5;}).map(function(s){return s.name;});
  for(var i=0;i<L.length;i++){var d=SABDEF[KB_KEY(L[i])]; if(!d||!d.q)continue;
   set('saboteur','guess','Does a voice in you ever say \u201c'+d.q.split(' / ')[0].replace(/[.\s]+$/,'')+'\u201d?','guess'); return;}});
 T(function(){var f=fullFeels(es,own);
  if(f.length)set('fetter','read','You told me about feeling '+f.join(' and ')+'.','told');});
 T(function(){var w=fullPlace(es,own);
  if(w&&w.told)set('nerve','read','You said you feel it in your '+w.w+'.','told');
  else if(w)set('nerve','guess','Do you feel it in your '+w.w+'?','guess');});
 var tell='Tell me one story and I can read this.', born='A birth date would read this.';
 var why={sky:born,name:'Your first name would read this.',root:born,law:'Answering the law questions would read this.',
  character:'Not read yet.',domain:'You have not picked this yet.',archetype:'You have not picked this yet.',
  mask:tell,super:tell,hyper:tell,complex:tell,saboteur:tell,fetter:tell,nerve:'You have not said where you feel it.'};
 return FULL_RUNGS.map(function(k){if(!got[k])none(k,why[k]); return got[k];});}
/* ONE SHORT THING. The first rung below `at` that has something to say (at -1
   is the top), as {at, say, more}. The three complex rungs ask near enough the
   same question, so one walk asks only the highest. */
function fullNext(rungs,at){
 var L=rungs.filter(function(x){return x.s!=='none';}), seen=false, i, k;
 for(i=0;i<rungs.length;i++){
  k=rungs[i].k; if(rungs[i].s==='none')continue;
  var knot=k==='super'||k==='hyper'||k==='complex';
  if(i>at&&!(knot&&seen))return {at:i, say:rungs[i].say, more:true};
  if(knot)seen=true;}
 if(!L.length)return {at:rungs.length, say:FULL_BLANK, more:false};
 var told=L.some(function(x){return x.k==='fetter'||x.k==='nerve'||x.k==='mask'||x.k==='saboteur';});
 return {at:rungs.length, say:FULL_NONE+(told?' Tell me another story and I can look again.':' Tell me one story and I can follow this down.'), more:false};}
/* ASKED OF SEAQ, on the device (ui/hub.js answers). Whole, so "she asked what
   do you see in me" stays the story. Going down is read only straight after a
   line of this read (ctx.reading), and a yes or a no to its question only
   then: any other time those are ordinary words. Nothing here starts a
   release or offers one. */
var HUB_README=[/^(?:so )?what (?:do|can) you (?:see|notice) (?:in|about) me(?: (?:so far|now|right now|today))?$/,
 /^(?:tell|show|give) me (?:one|a) true thing(?: about (?:me|myself))?(?: (?:please|now|today))?$/];
var HUB_READNEXT=/^(?:show me more|go on|more|more please|tell me more|keep going)$/;
cqPlug({id:'cq',asks:[{name:'readme',kind:'read',words:HUB_README},
 {name:'readnext',kind:'read',words:function(t,raw,ctx){return ctx.reading&&HUB_READNEXT.test(t)?{arg:''}:null;}},
 {name:'readfit',kind:'read',words:function(t,raw,ctx){return !ctx.reading?null:HUB_FITS.test(t)?{arg:'yes'}:HUB_NOFIT.test(t)?{arg:'no'}:null;}}]});
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{fullRead:fullRead,fullNext:fullNext,FULL_RUNGS:FULL_RUNGS,FULL_BLANK:FULL_BLANK});
