/* ============================================================
   THE MIRROR: ONE PICTURE OF THE PERSON, AS ROWS, 24 December.

   The owner was asked "Should the AI on our server read a person's whole
   record, stories included, to write about them?" and said: "Yeah, do it for
   now." (DECISIONS.md, 24 December). This is slice 1 of the mirror design:
   what is read, how it is labelled, and the check on what comes back.

   mirrorRead(p,o)      every row of the picture, worked out fresh, never saved
   mirrorView(rows)     the same rows inside the budget, in the shape sent
   mirrorCheck(j,v,a)   is this reply true to those rows. One fault drops it all
   mirrorAlive(cites,rows) does what a kept reading stands on still exist

   WHERE A ROW CAME FROM IS PART OF THE ROW. from is one of
     told      the person's own words
     record    something they did in the app, or an answer they gave
     computed  worked out from their answers or their birth data
     guess     the engine read it in a story and they have not agreed. It is
               sent so the model does not contradict it, and may never be
               stated or cited: mirrorCheck drops a reply that does.

   A BODY PLACE HAS ITS OWN LABEL, on every row that names one. place is
     said      their own words named it
     agreed    they answered yes to it
     map       the app's map puts it there and they never did
   A place marked map is sent, so the model can see which feelings sit
   together, and a reply that says one is dropped. A place turned down is not
   sent at all, nor is a feeling turned down with it (srcBriefDeclined).

   NEVER IN A ROW: surname, email, birth date, time or place, an account or
   profile code, a payment, another profile, a story the safety check holds.
   Email addresses, phone numbers and the person's own surname are cut out of
   the story text by the same strip the talk uses (srcModelStrip). The names of
   other people a person wrote about are NOT cut, and the Privacy page says so.

   What this cannot catch is stated where it is decided, at mirrorCheck.
   Pure given the loaded profile. No browser. hostfree.py holds it.
   ============================================================ */
/* the whole view as JSON, in characters. About 10,000 tokens at the very
   most; a typical record is a third of it. Stories are kept inside theirs. */
var MIRROR_MAX=40000, MIRROR_STORIES=30000, MIRROR_STORY=6000, MIRROR_ITEMS=150;
var MIRROR_DAY=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
var MIRROR_MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
var MIRROR_TABS=['sky','pattern','body','energy'];
function mirrorDate(t){var d=new Date(t); return isNaN(d.getTime())?'':MIRROR_DAY[d.getDay()]+' '+d.getDate()+' '+MIRROR_MON[d.getMonth()];}
/* WHICH BODY PLACES ARE THEIRS. rows are the entries, oldest first. Answers
   {seat key: 'said' or 'agreed'}. A no or a correction takes a seat out
   whatever was said before it, and a later yes puts it back (evCarried reads
   the last answer). entry.placed is their own answer to "Where do you feel
   it?". A place word in a sentence about somebody else is not told apart:
   "her chest" counts as said, and that is the known miss. Pure. */
function mirrorPlaces(rows){
 var out={}, no=evCarried(rows||[]), last={};
 (rows||[]).forEach(function(e){
  if(!e)return;
  var s=e.text?srcPlaceSaid(e.text).seats:{}; Object.keys(s).forEach(function(k){out[k]='said';});
  (Array.isArray(e.placed)?e.placed:[]).forEach(function(x){if(x&&K2BAND[x.at])out[x.at]='said'; else if(x&&K2BAND[x.seat])out[x.seat]='said';});
  (Array.isArray(e.verdicts)?e.verdicts:[]).forEach(function(v){if(v&&K2BAND[v.seat])last[v.seat]=v.v;});});
 Object.keys(last).forEach(function(k){if(last[k]==='yes'&&!out[k])out[k]='agreed';});
 Object.keys(no).forEach(function(k){delete out[k];});
 return out;}
/* THE WORDS THE LENS MAY DRAW FOR ONE SEAT, 25 December. "He walked past me at
   work today and said nothing" drew "Heart, Sad": a place and a feeling nobody
   had said. rows are the entry in hand, {text, placed, verdicts}; k is the seat
   key; fets are the feelings read there, heaviest first. A place comes from
   mirrorPlaces above, a feeling only when they put it on themselves
   (lucOwnFeels). Neither is '', and the light stands on its own. */
function mirrorSeatWords(rows,k,fets){
 var own=picOwn(rows), out=[]; if(own.place(k))out.push(K2BAND[k]);
 var f=(fets||[]).filter(own.feel)[0];
 if(f)out.push(f);
 return out.join(', ');}
/* o: {now, r, who, past, stack:{roots,doms,arcs}, mask, prev}
   past false is the person's own no to using their entries: no story, no
   thread and no reading of one is in the picture. */
function mirrorRead(p,o){
 o=o||{}; var r=o.r||compute(), now=o.now||Date.now(), out=[], n={};
 if(!p||!r||r.unread)return out;
 var who=o.who||srcModelWho(p,null);
 var T=function(f){try{f();}catch(e){}};
 var cut=function(t,max){return srcModelFit(srcModelStrip(String(t==null?'':t),who).text.replace(/\s+/g,' ').trim(),max);};
 var add=function(k,from,t,x){if(!t)return; n[k]=(n[k]||0)+1;
  var row={id:k+n[k], k:k, from:from, t:t}; if(x)Object.keys(x).forEach(function(q){if(x[q])row[q]=x[q];}); out.push(row);};
 var all=((p.story&&p.story.entries)||[]).filter(function(e){return e&&typeof e.text==='string'&&e.text.trim()&&!srcSafe(e.text);});
 var es=o.past===false?[]:all, own=picOwn(all), no=own.no, mine=own.places;
 var off=function(b){return !!no.seats[B2K[b]];}, pl=function(b){return mine[B2K[b]]||'map';};
 T(function(){var f=String(p.name==null?'':p.name).trim().split(/[^\p{L}\p{M}'\u2019-]+/u)[0];
  if(f&&f.length>1&&f.length<=30&&!/@/.test(p.name)&&SRC_MODEL_NOT_NAMES.indexOf(String(p.name).trim().toLowerCase())<0)add('name','told',f);});
 T(function(){var s=spiritualOf(bornAsBirth(p)); if(!s)return;
  if(s.sun)add('sky','computed','Born with the sun in '+s.sun+(s.sunEl?', '+(/^[aeiou]/i.test(s.sunEl)?'an ':'a ')+String(s.sunEl).toLowerCase()+' sign':'')+'.');
  if(s.moon)add('sky','computed','Born with the moon in '+s.moon+'.');
  if(s.rising)add('sky','computed',s.rising+' was rising when they were born.');
  if(s.chinese)add('sky','computed','Their Chinese year is the '+(s.celem?s.celem+' ':'')+s.chinese+'.');
  if(s.lp)add('sky','computed','Their life path is '+s.lp+'.');});
 T(function(){var k=o.stack||{};
  if(k.roots&&k.roots.length)add('root','computed','Their root is '+k.roots.join(' and ')+'.');
  if(k.doms&&k.doms.length)add('domain','told','The part of life they lead from is '+k.doms.join(' and ')+'.');
  (k.arcs||[]).forEach(function(a,i){add('arch','told',(i?'Their second':'Their first')+' archetype is '+a+'.');});
  if(o.mask)add('mask','told','The mask they wear most is '+o.mask+'.');});
 T(function(){((p.practice&&p.practice.goals)||[]).forEach(function(g){if(g&&g.title&&g.status!=='archived')add('wants','told',cut(g.title,200),{q:1});});});
 T(function(){((p.avatar&&p.avatar.pairs)||[]).slice(0,8).forEach(function(x){if(x&&x.be&&String(x.be).trim())add('becoming','told',cut(x.be,200),{q:1});});});
 T(function(){var u=p.purpose||{}, s=function(a){return (a||[]).map(function(x){return cut(x,120);}).filter(Boolean);};
  s(u.soul).forEach(function(x){add('herefor','told',x,{q:1});}); s(u.ego).forEach(function(x){add('egowants','told',x,{q:1});});});
 /* the stories: newest first, then the ones that carry the most. id order is
    the order sent, so st1 is always the newest */
 T(function(){
  var heavy=function(e){var b=e.bands||{}; return Object.keys(b).reduce(function(a,k){return a+(+b[k]||0);},0);};
  var a=es.slice().sort(function(x,y){return Date.parse(y.t)-Date.parse(x.t);}), first=a.slice(0,3);
  first.concat(a.slice(3).sort(function(x,y){return heavy(y)-heavy(x);})).forEach(function(e){
   var t=cut(e.text,MIRROR_STORY); if(!t)return;
   add('story','told',t,{on:mirrorDate(e.t),at:Date.parse(e.t)||0,src:String(e.t),q:1});
   var id='story'+n.story, seen={};
   if(n.story<=6)parseStory(e.text,e.verdicts).imprints.forEach(function(im){
    /* 25 December: a feeling the sniffer guessed (inferred) never goes to the AI */
    if(im.inferred||!im.fetter||seen[im.fetter]||no.feelings[im.fetter]||off(im.band)||normMap(e.text).s.indexOf(String(im.fetter).toLowerCase())>=0)return; seen[im.fetter]=1;
    if(Object.keys(seen).length<=2)add('read','guess',id+' reads as '+String(im.fetter).toLowerCase()+'.');});
   var pr=n.story<=6?parseStoryEntry(e):null;
   /* a line only a saying read stays on the device, his ruling of 24 December */
   if(pr&&(pr.heard||pr.hits.some(function(h){return h.band!=='coherent'&&(!h.every||h.lex);})))(pr.put||[]).forEach(function(im){
    /* the one guess goes as a guess and says so */
    if(!im.guess||no.feelings[im.fetter]||off(im.band))return;
    add('read','guess',id+' may read as '+String(im.fetter).toLowerCase()+', a guess.');});
   if(pr&&pr.heard)pr.habits.slice(0,1).forEach(function(h){
    add('read','guess',id+' may show the habit '+h.nm.toLowerCase()+', a guess.');});});});
 T(function(){rcptOf(p.id).slice().sort(function(a,b){return (Date.parse(b.t)||b.t)-(Date.parse(a.t)||a.t);}).slice(0,12).forEach(function(x){
   var by={}, names=[], place='', at=typeof x.t==='number'?x.t:Date.parse(x.t);
   (x.addr||[]).forEach(function(i){var w=BY[i]; if(!w)return; if(names.indexOf(w.k)<0)names.push(w.k); by[w.b]=1;});
   if(!names.length||!at)return;
   add('release','record','They released '+names.slice(0,4).join(', ')+(names.length>4?' and more':'')+'.',{on:mirrorDate(at),at:at,src:String(x.t)});});});
 T(function(){if(o.past===false)return; thrLive(p.id,now).filter(function(x){return !x.loss;}).slice(0,6).forEach(function(x){add('thread','told',cut(x.p,60),{on:mirrorDate(x.t),at:x.t,q:1});});});
 /* a law is called the lowest only when it is, alone: two that tie have none */
 T(function(){var LV=SI.filter(function(l){return insLawRead(l.nm);}).map(function(l){return S.law[l.nm];}).sort(function(a,b){return a-b;}), lone=LV.length>1&&LV[0]<LV[1]?LV[0]:null;
  SI.forEach(function(l){if(!insLawRead(l.nm))return; var v=S.law[l.nm];
   add('law','record',l.nm+' is '+insLawWord(v)+(v===lone?', and it is the lowest law':'')+'. '+Math.round(v)+' of 10.');});});
 /* the heaviest addresses: the feeling, the child emotion it runs on, and the
    nerve or plexus it is mapped to. One seat turned down is left out whole.
    Two addresses at the crown have no nerve named yet, and the row for one
    read "mapped to the null at the crown" on its way to the server, so a row
    with no name says the seat alone. */
 T(function(){W.filter(function(w){return w.sq>0&&!off(w.b)&&!no.feelings[w.cf];}).sort(function(a,b){return b.sq-a.sq;}).slice(0,10).forEach(function(w,i){
   add('address','computed',w.k+(w.cf&&w.cf!==w.k?', which runs on '+(w.cf==='Sad'?'sadness':String(w.cf).toLowerCase()):'')+', '+(i?'':'the heaviest, ')+'mapped to '+(w.n?'the '+w.n+' at ':'')+mirrorSeat(w.b)+'.',{place:pl(w.b),seat:B2K[w.b]});});});
 /* THE FOUR POINTS OUTSIDE THE BODY. They hold no charge of their own: the two
    above carry the crown's load and the two below the root's (FIELD_SEAT,
    core.js), so the row says what they follow and never a figure of its own. */
 T(function(){FIELD.forEach(function(f){var up=f.b==='Field-Above', v=+f.sq||0;
   add('field','computed',f.k+', one of the two points '+(up?'above':'below')+' the body, is '+(v>=4?'loaded':v>0?'lightly loaded':'quiet')+'.');});});
 T(function(){(r.sabs||[]).filter(function(s){return s&&s.nm;}).slice().sort(function(a,b){return (b.w||0)-(a.w||0);}).slice(0,6).forEach(function(s,i){
   var up=[], x=s, g=0; while(g++<4&&(x=insUp(x,r))&&x.nm)up.push(x.nm);
   add('pattern','computed',s.nm+' is running'+(i?'':' the loudest')+(up.length?'. Above it sits '+up.join(', and above that '):'')+'.');});});
 T(function(){mirrorChanged(o.prev,mirrorSnap(p,{r:r,now:now})).forEach(function(t){add('change','record',t,{on:o.prev&&o.prev.at?mirrorDate(o.prev.at):''});});});
 return out;}
function mirrorSeat(b){return {Crown:'the crown','3rd Eye':'the third eye',Throat:'the throat',Heart:'the heart',Solar:'the solar plexus',Sacral:'the sacral',Root:'the root'}[b]||String(b||'');}
/* what the next reading is compared with: words and counts, no text of theirs */
function mirrorSnap(p,o){
 o=o||{}; var r=o.r||compute(), L={}, es=((p.story&&p.story.entries)||[]);
 SI.forEach(function(l){if(insLawRead(l.nm))L[l.nm]=insLawWord(S.law[l.nm]);});
 var h=W.filter(function(w){return w.sq>0;}).sort(function(a,b){return b.sq-a.sq;})[0], s=(r.sabs||[]).slice().sort(function(a,b){return (b.w||0)-(a.w||0);})[0];
 return {at:o.now||Date.now(), stories:es.length, releases:rcptOf(p.id).length, laws:L, top:h?h.k:'', pattern:s&&s.nm||''};}
function mirrorChanged(a,b){
 var out=[]; if(!a||!b||!a.laws)return out;
 var ds=b.stories-a.stories, dr=b.releases-a.releases;
 if(ds>0)out.push('Since the last reading they wrote '+(ds===1?'one new story':'new stories')+'.');
 if(dr>0)out.push('Since the last reading they finished '+(dr===1?'one release':'more than one release')+'.');
 Object.keys(b.laws).forEach(function(k){if(out.length<8&&a.laws[k]&&a.laws[k]!==b.laws[k])out.push('Since the last reading '+k+' went from '+a.laws[k]+' to '+b.laws[k]+'.');});
 if(a.top&&b.top&&a.top!==b.top)out.push('Since the last reading the heaviest feeling went from '+a.top+' to '+b.top+'.');
 if(a.pattern&&b.pattern&&a.pattern!==b.pattern)out.push('Since the last reading the loudest pattern went from '+a.pattern+' to '+b.pattern+'.');
 if(!out.length)out.push('Nothing in their record moved since the last reading.');
 return out;}
/* INSIDE THE BUDGET. The facts are small and are all kept. Stories are taken in
   the order mirrorRead put them until theirs is spent, and a story is sent
   whole up to MIRROR_STORY or not at all past the budget. A guess about a
   story that was left out goes with it. */
function mirrorSend(x){var y={id:x.id,k:x.k,from:x.from,t:x.t}; if(x.on)y.on=x.on; if(x.place)y.place=x.place; return y;}
function mirrorView(rows){
 var len=function(x){return JSON.stringify(mirrorSend(x)).length+1;}, used=2, st=0, gone={}, keep=[];
 /* a row the safety reader fires on never leaves, whichever kind it is */
 rows=(rows||[]).filter(function(x){return !(typeof srcSafe==='function'&&srcSafe(String(x.t||'')));});
 var facts=(rows||[]).filter(function(x){return x.k!=='story'&&x.k!=='read';}).slice(0,MIRROR_ITEMS-40);
 facts.forEach(function(x){used+=len(x);});
 (rows||[]).forEach(function(x){
  if(x.k==='story'){var l=len(x); if(st+l>MIRROR_STORIES||used+l>MIRROR_MAX||keep.length>=40){gone[x.id]=1; return;} st+=l; used+=l; keep.push(x); return;}
  if(x.k==='read'){var g=len(x); if(gone[x.t.split(' ')[0]]||used+g>MIRROR_MAX||keep.length>=40)return; used+=g; keep.push(x); return;}
  if(facts.indexOf(x)>=0)keep.push(x);});
 /* over the cap on facts alone is a record this was never measured on: the
    tail goes rather than the send being refused */
 while(used>MIRROR_MAX&&keep.length>2)used-=len(keep.pop());
 return keep;}
/* what makes today's reading stale before tomorrow: a story, a release, a
   birth date, who they said they are, or what they want. A hash, so what is
   kept beside the reading holds none of their words. */
function mirrorPrint(rows,p){
 var s=(rows||[]).filter(function(x){return /^(name|sky|root|domain|arch|wants|becoming|herefor|egowants|story|release)$/.test(x.k);}).map(function(x){return x.k+'|'+(x.src||'')+'|'+x.t;}).join('\n'), h=5381;
 for(var i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))>>>0;
 return h.toString(36)+'.'+s.length;}

/* ---- THE CHECK ----
   The server is asked for a true line and the model may still write a false
   one, so the page proves what can be proved and drops the whole reply on one
   fault. A dropped good reading costs the reading the app writes itself; a
   shown false one costs the person's trust in all of it. So every rule here is
   set to miss toward dropping.

   WHAT IT CANNOT CATCH, said plainly: a sentence made of true words in a false
   order ("you snapped because" is caught, "you snapped and then slept" is
   not), and a true but dull join. Those are read by a person, not a rule. */
var MIRROR_LINE=240, MIRROR_PART=200;
var MIRROR_SCAFFOLD=' they their them when were born with sign was rising year path life root part lead from archetype first second mask wear most released more running loudest above that sits below lowest heaviest mapped which runs points point body lightly loaded quiet since last reading wrote finished went one the and nothing record moved working open shut story stories release releases new law reads ';
var MIRROR_PEOPLE='mother mum mom father dad parent parents brother sister son daughter child children kid kids baby husband wife partner boyfriend girlfriend ex boss manager colleague coworker friend friends teacher doctor uncle aunt cousin grandmother grandfather grandma grandpa nan neighbour neighbor family team client'.split(' ');
var MIRROR_FEEL='fear afraid scared terror shame ashamed guilt guilty anger angry rage furious grief grieving sad sadness sorrow disgust apathy numb pride proud desire lonely loneliness alone anxious anxiety worry worried panic hurt jealous envy resentment resentful hopeless helpless worthless depressed trauma love joy happy calm peace relief tired exhausted'.split(' ');
var MIRROR_STATE='open opened shut closed narrow working quiet loaded heaviest loudest lowest highest strongest weakest biggest rose risen fell fallen dropped higher lower lighter heavier released finished moved changed new'.split(' ');
var MIRROR_START=' a an the your you it its that this these those there here when while on in at of for from by with under over above below behind before after since and but so yet or both neither nothing something someone one two three what where who how as if not no then now today each every still again once twice most more less all another same only part half between inside i\u2019m ';
var MIRROR_NUM='two three four five six seven eight nine ten eleven twelve dozen hundred thousand twice thrice'.split(' ');
/* THE WORDS A SENTENCE MAY JOIN WITH. Everything else it says outside a quote
   has to be in a note it cites, and one word may not be: that is what stops
   "You slammed the door", which holds no name, no feeling and no day and is
   still made up. The one is slack for a plain verb nobody listed. A thing they
   are said to have DONE has no slack at all (MIRROR_DID). */
var MIRROR_JOIN=' speak speaks speaking take takes taking cost costs keep keeps kept sit sits sitting hold holds holding held stay stays stayed come comes came back return returns returned carry carries carrying pull pulls push pushes turn turns show shows line lines match matches agree agrees differ differs disagree meet meets join joins follow follows land lands leave leaves left start starts starting stop stops end ends move moves begin begins count counts name names answer answers ask asks want wants say says read reads sound sounds look looks like need needs give gives given get gets put puts let lets go goes set sets wait waits belong belongs reach reaches rest rests '
 +'same side sides day days time times word words story stories entry entries feeling feelings pattern patterns law laws point points place places note notes record avatar body field part parts thing things way ways page chart sky birth root domain archetype mask nerve weight charge pressure heavy light loud quietly plain clear full empty near far deep long short old small big hard soft slow fast whole own next last first second third later early late together apart alone around across along against underneath beneath beside behind ahead inside outside without through toward towards during since until already always never often sometimes only just even yet almost nearly also instead rather far much many few several any every each other others another both either neither nobody everybody everyone anyone someone anything everything something nothing somewhere anywhere nowhere here there now once maybe perhaps still what which who whose whom that this these those than then them they their theirs his her hers him she he you your yours yourself me my mine we our us it its itself is are was were be been being am do does did done doing have has had having can could would should will shall may might must not no nor and or but if as at by for from in into of off on onto out over per to up upon via with within about above after again before below between down under while where when why how so too very more most less least enough own such all some one ones the a an ';
var MIRROR_DID=/\byou(?:'ve| have| had| did| both| then| just| also| still| never| always| even| once| finally| almost)*\s+([a-z']+)/g;
var MIRROR_DO=' wrote write said say told tell released release finished carry hold keep named name called set want wanted put gave felt feel have had were was do did and in on at to with the a when while your it that '
 +'came come go went back again first last still both ';
function mirrorNew(ws,has,nm){
 return ws.filter(function(w,i){w=w.replace(/'(t|re|ve|ll|d|m)$/,''); return w.length>2&&!/^\d+$/.test(w)&&ws.indexOf(w)===i&&!has[mirrorStem(w)]&&w!==nm&&MIRROR_JOIN.indexOf(' '+w+' ')<0&&MIRROR_SCAFFOLD.indexOf(' '+w+' ')<0&&MIRROR_START.indexOf(' '+w+' ')<0&&SRC_BRIEF_STOP.indexOf(' '+w+' ')<0;});}
var MIRROR_NOT=[
 [/[\u2014\u2013!?\[\]{}<>*_#|~`\u2018]|\.\.\.|\u2026|[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/u,'a mark a reading never carries'],
 [/%|\bper ?cent\b|\bscored?\b|\bout of\b|\b(cq|dq|sq)\b/i,'a figure'],
 [/\byou(?:'re| are)\b(?!\s+\w+ing\b)/i,'tells them what they are'],
 [/\b(you(?:'ll| will)|will (be|come|bring|find|feel|get)|going to|gonna|soon)\b/i,'a prediction'],
 [/\b(you (should|need to|must|have to|ought|could|can|might)|try to|make sure|remember to|let yourself|allow yourself|be gentle|be kind|it'?s ok(ay)?|it is ok(ay)?|give yourself|take care)\b/i,'advice or comfort'],
 [/\b(doctor|therap\w*|counsell?\w*|psycholog\w*|psychiatr\w*|professional|clinic\w*|medical\w*|medication|diagnos\w*|disorder|symptom\w*|syndrome|hospital|treatment|seek help|get help)\b/i,'a medical word'],
 [/\b(universe|cosmic|destiny|destined|manifest\w*|abundance|vibrations?|energies|journey|embrace|align\w*|meant to|trust the|the stars|healing|unlock|transform\w*|powerful|beautiful|amazing|brave|strong enough|well done|proud of)\b/i,'horoscope filler or praise'],
 [/\b(because|which is why|that'?s why|that is why|caused?|so that|in order to|due to|makes? you)\b/i,'gives a reason']];
function mirrorFold(t){return String(t==null?'':t).replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/\s+/g,' ').trim();}
function mirrorWords(t){return mirrorFold(t).toLowerCase().replace(/'s\b/g,'').split(/[^a-z0-9\u00c0-\u024f']+/).filter(Boolean);}
function mirrorStem(w){return w.length>4?w.replace(/(ing|ed|es|s)$/,''):w;}
/* one sentence against the rows it says it stands on. Answers '' when it
   holds, else the fault in plain words */
function mirrorSay(o,view,max,lo,hi){
 if(!o||typeof o!=='object'||typeof o.text!=='string'||!Array.isArray(o.uses))return 'not in the shape asked for';
 var t=o.text.trim(), by={}, c, i, why='';
 if(!t||t.length>max)return 'empty or too long';
 view.forEach(function(x){by[x.id]=x;});
 var ids=o.uses.filter(function(x,k){return o.uses.indexOf(x)===k;});
 if(ids.length<lo||ids.length>hi)return 'cites '+ids.length+' notes';
 for(i=0;i<ids.length;i++){c=by[ids[i]]; if(!c)return 'cites a note that was not sent'; if(c.from==='guess')return 'states a guess';}
 var cited=ids.map(function(x){return by[x];}), told=cited.filter(function(x){return x.from==='told';});
 /* 1. their words are their words, letter for letter, whole words, in a cited row */
 var f=mirrorFold(t), quotes=[], bad='', from={};
 if((f.match(/"/g)||[]).length%2)return 'an open quotation mark';
 var bare=f.replace(/"([^"]*)"/g,function(_,q){quotes.push(q.trim().replace(/[.,;:]+$/,'')); return ' \u00a7 ';});
 quotes.forEach(function(q){
  if(/[\[\]]/.test(q)){bad='quotes a gap where something was cut out'; return;}
  if(q.split(' ').length<2&&q.length<4){bad='quotes too little'; return;}
  var hit=told.filter(function(x){var s=mirrorFold(x.t).toLowerCase(), k=q.toLowerCase(), at=s.indexOf(k);
   while(at>=0){if(!/[a-z0-9]/.test(s.charAt(at-1)||' ')&&!/[a-z0-9]/.test(s.charAt(at+k.length)||' '))return true; at=s.indexOf(k,at+1);} return false;});
  hit.forEach(function(x){from[x.id]=1;}); hit=hit.length;
  if(!hit)bad='quotes words they did not write';});
 if(bad)return bad;
 if(!quotes.length&&/\byou('ve| have)?( just| once| also| still| often| always)? (wrote|write|said|say|told|tell|called|call|described|mentioned|named|admitted|asked)\b/i.test(bare))return 'says they said something and does not quote it';
 /* 2. the words no reading carries */
 for(i=0;i<MIRROR_NOT.length;i++)if(MIRROR_NOT[i][0].test(bare))return MIRROR_NOT[i][1];
 if(srcNoDoctor(t)!==t)return 'sends them to a doctor';
 /* 3. every risky word is in a row it cites: a person, a feeling, a state, a
    number, a day, a name of anything, a body place */
 var ev=cited.map(function(x){return mirrorFold(x.t)+' '+(x.on||'');}).join(' '), has={}, hasRaw=' '+mirrorWords(ev).join(' ')+' ';
 mirrorWords(ev).forEach(function(w){has[mirrorStem(w)]=1;});
 var nm=view.filter(function(x){return x.k==='name';})[0],
  /* "two days" over two dated notes counts what it cites, and is not a figure */
  ws=mirrorWords(ids.length===2?bare.replace(/\btwo (days|stories|entries|things|notes)\b/gi,'$1'):bare);
 var risky=[[MIRROR_PEOPLE,'a person'],[MIRROR_FEEL,'a feeling'],[MIRROR_STATE,'a state'],[MIRROR_NUM,'a number'],
  [MIRROR_DAY.concat(MIRROR_MON.filter(function(m){return m!=='May'&&m!=='March';})).map(function(x){return x.toLowerCase();}).concat(['yesterday','tomorrow','tonight','morning','evening','night','week','month','weekend']),'a day']];
 risky.forEach(function(R){ws.forEach(function(w){if(!why&&(R[0].indexOf(w)>=0||R[0].indexOf(w.replace(/s$/,''))>=0)&&!has[mirrorStem(w)]&&!has[mirrorStem(w.replace(/s$/,''))])why=R[1]+' the notes do not give: '+w;});});
 if(why)return why;
 var fresh=mirrorNew(ws,has,nm?nm.t.toLowerCase():''), low=bare.toLowerCase(), m; MIRROR_DID.lastIndex=0;
 if(fresh.length>1)return 'says what no note says: '+fresh.join(', ');
 while((m=MIRROR_DID.exec(low)))if(!has[mirrorStem(m[1])]&&MIRROR_DO.indexOf(' '+m[1]+' ')<0)return 'says they did something no note says: '+m[1];
 var dates=cited.map(function(x){return (x.on||'')+' '+(/^(sky|story|release|thread|wants|becoming)$/.test(x.k)?x.t:'');}).join(' ');
 (bare.match(/\d+/g)||[]).forEach(function(d){if(!new RegExp('(^|\\D)'+d+'(\\D|$)').test(dates))why='a figure the notes do not give as a date: '+d;});
 if(why)return why;
 /* a capital inside a sentence is a name, and a first word nobody would start
    a plain sentence with is one too */
 bare.split(/[.:;]\s*/).forEach(function(s){
  s.trim().split(/\s+/).forEach(function(w,k){
   var raw=w.replace(/^[^A-Za-z\u00c0-\u024f]+|[^A-Za-z\u00c0-\u024f']+$/g,'').replace(/'s?$/,''), l=raw.toLowerCase();
   if(!raw||!/^[A-Z\u00c0-\u00de]/.test(raw)||raw==='I'||(nm&&l===nm.t.toLowerCase()))return;
   if(!k&&(MIRROR_START+MIRROR_JOIN).indexOf(' '+l+' ')>=0)return;
   if(!mirrorWords(l).every(function(x){return hasRaw.indexOf(' '+x+' ')>=0||has[mirrorStem(x)];}))why='a name the notes do not give: '+raw;});});
 if(why)return why;
 /* 4. a body place only where the person put it. Words of a row marked map do
    not count as evidence for a place, their own words always do */
 var okPlace=normMap(cited.filter(function(x){return x.from==='told'||x.place==='said'||x.place==='agreed';}).map(function(x){return x.t;}).join(' ')).s;
 var nb=' '+normMap(bare).s.trim()+' ', pw=qcPlaces().concat(['crown','sacral','heart','root','throat','spine','nerve','plexus','vagus','ganglion']);
 var skyRoot=cited.some(function(x){return x.k==='root';});
 pw.forEach(function(w){var k=normMap(w).s.trim();
  if(why||nb.indexOf(' '+k+' ')<0||(' '+okPlace.trim()+' ').indexOf(' '+k+' ')>=0||(w==='root'&&skyRoot))return;
  why='a body place they never named: '+w;});
 if(why)return why;
 cited.forEach(function(x){if(x.place==='map'&&!why){var m=/mapped to the (.+?) at /.exec(x.t); if(m&&nb.indexOf(' '+normMap(m[1]).s.trim()+' ')>=0)why='a nerve they never named';}});
 if(why)return why;
 /* 5. every row it cites is really in the sentence. A story by a quote or a
    word of it, a fact by the word that makes it that fact */
 var mineW={}; mirrorWords(f).forEach(function(w){mineW[mirrorStem(w)]=1;});
 cited.forEach(function(x){
  if(from[x.id])return;
  var own=mirrorWords(x.t+' '+(x.k==='release'?x.on||'':'')).filter(function(w){return w.length>2&&MIRROR_SCAFFOLD.indexOf(' '+w+' ')<0&&SRC_BRIEF_STOP.indexOf(' '+w+' ')<0;});
  if(x.k==='field')own=own.concat(['above','below']);
  if(!own.length)own=mirrorWords(x.t);
  if(!own.some(function(w){return mineW[mirrorStem(w)];}))why='cites '+x.id+' and says nothing from it';});
 return why;}
/* the whole reply. {ok, why, day:{line,do,parts}} */
function mirrorCheck(j,view,actions){
 var no=function(w){return {ok:false, why:w, day:null};};
 if(!j||typeof j!=='object'||Array.isArray(j)||!j.line||!Array.isArray(j.parts))return no('not in the shape asked for');
 var by={}; (view||[]).forEach(function(x){by[x.id]=x;});
 var ctx={kind:'model', text:view.filter(function(x){return x.from!=='guess'&&x.place!=='map';}).map(function(x){return x.t;}).join(' \n')};
 var one=function(o,max,lo,hi){var w=mirrorSay(o,view,max,lo,hi); if(w)return w;
  var v=srcVetLine(o.text.trim(),ctx); return v.ok?'':'the line check: '+v.fails.map(function(x){return x.rule;}).join(', ');};
 var w=one(j.line,MIRROR_LINE,2,2); if(w)return no('line: '+w);
 var a=by[j.line.uses[0]], b=by[j.line.uses[1]];
 /* two facts of one kind are not a join, unless both are things that happened
    or things they said */
 if(a.k===b.k&&a.k!=='story')return no('line: joins two notes of one kind');
 if(!(actions||[]).some(function(x){return x.id===j.do;}))return no('an action the app did not offer');
 if(j.parts.length>MIRROR_TABS.length)return no('too many parts');
 var tabs={}, said=[mirrorFold(j.line.text).toLowerCase()], parts=[];
 for(var i=0;i<j.parts.length;i++){var p=j.parts[i];
  if(!p||MIRROR_TABS.indexOf(p.tab)<0||tabs[p.tab])return no('a part for no tab');
  w=one(p,MIRROR_PART,1,3); if(w)return no(p.tab+': '+w);
  var f=mirrorFold(p.text).toLowerCase(); if(said.indexOf(f)>=0)return no(p.tab+': says a line twice');
  said.push(f); tabs[p.tab]=1; parts.push({tab:p.tab,text:p.text.trim(),uses:p.uses.slice()});}
 return {ok:true, why:'', day:{line:{text:j.line.text.trim(),uses:j.line.uses.slice()}, do:j.do, parts:parts}};}
/* The notes as the AI read them: the names, places and numbers swapped on the
   device (ui/aiout.js). A quote of a swapped word is held to these. */
function mirrorAsSent(view,sent){
 var by={}; (sent||[]).forEach(function(x){by[x.id]=x.t;});
 return view.map(function(x){return typeof by[x.id]==='string'?Object.assign({},x,{t:by[x.id]}):x;});}
/* A KEPT READING STANDS ONLY WHILE ITS SOURCES DO. cites is what mirrorCites
   kept when it landed; a story or release deleted since, words edited since,
   or a place or feeling turned down since, and the reading is not shown. */
function mirrorCites(day,view){
 var by={}, out=[], seen={}; view.forEach(function(x){by[x.id]=x;});
 [day.line].concat(day.parts).forEach(function(p){p.uses.forEach(function(id){var x=by[id]; if(!x||seen[id])return; seen[id]=1;
  out.push({k:x.k, src:x.src||'', seat:x.place&&x.place!=='map'?x.seat:'', h:mirrorPrint([{k:'story',t:x.t,src:x.src}])});});});
 return out;}
function mirrorAlive(cites,rows){
 var KEEP=/^(story|release|wants|becoming|herefor|egowants|thread)$/;
 return (cites||[]).every(function(c){
  if(KEEP.test(c.k))return rows.some(function(x){return x.k===c.k&&mirrorPrint([{k:'story',t:x.t,src:x.src}])===c.h;});
  if(c.seat)return rows.some(function(x){return x.seat===c.seat&&x.place!=='map';});
  return true;});}
/* ---- WHAT IS KEPT, in this browser under its own key, one object a profile:
   {day, print, read, cites, acts, prev, snap, tries, at}. Never on the record
   and never in p.summaries, so an exported or synced record carries none of
   it, and it goes when the profile goes (profDelete). day is the person's own
   date. tries counts every send of that day, a failed one too, because three
   a day is a ceiling on what leaves and not on what comes back. ---- */
var MIRROR_KEY=PKEY+'.mirror', MIRROR_A_DAY=3, MIRROR_GAP_MS=10*6e4;
function mirrorAll(){try{var t=STORE.get(MIRROR_KEY),o=t?JSON.parse(t):null; if(o&&typeof o==='object'&&o.by&&typeof o.by==='object')return o;}catch(e){} return {by:{}};}
function mirrorKept(pid){var x=pid&&mirrorAll().by[pid]; return x&&typeof x==='object'?x:null;}
function mirrorKeep(pid,x){
 if(!STORE_BOUND||!pid)return false;
 var a=mirrorAll(); if(x===null)delete a.by[pid]; else a.by[pid]=x;
 try{var t=JSON.stringify(a); STORE.set(MIRROR_KEY,t); return STORE.get(MIRROR_KEY)===t;}catch(e){return false;}}
function mirrorForget(pid){return mirrorKept(pid)?mirrorKeep(pid,null):true;}
/* MAY A READING BE ASKED FOR NOW. One for the day; again only when the record
   moved in a way that matters (mirrorPrint); three sends a day at most and ten
   minutes between them. Pure. */
function mirrorDue(k,day,print,now){
 if(!k||k.day!==day)return !k||!(now-k.at<MIRROR_GAP_MS&&now>=k.at)||!k.tries;
 if(k.read&&k.print===print)return false;
 return k.tries<MIRROR_A_DAY&&!(now-k.at<MIRROR_GAP_MS&&now>=k.at);}
if(typeof module!=='undefined'&&module.exports){
 Object.assign(module.exports,{mirrorSeatWords:mirrorSeatWords,mirrorRead:mirrorRead,mirrorView:mirrorView,mirrorSend:mirrorSend,mirrorCheck:mirrorCheck,mirrorAsSent:mirrorAsSent,mirrorPlaces:mirrorPlaces,
  mirrorPrint:mirrorPrint,mirrorCites:mirrorCites,mirrorAlive:mirrorAlive,mirrorSnap:mirrorSnap,mirrorChanged:mirrorChanged,
  MIRROR_MAX:MIRROR_MAX,MIRROR_KEY:MIRROR_KEY,mirrorKept:mirrorKept,mirrorKeep:mirrorKeep,mirrorForget:mirrorForget,mirrorDue:mirrorDue,MIRROR_TABS:MIRROR_TABS});}
