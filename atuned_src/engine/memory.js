/* ============================================================
   WHAT CQ REMEMBERS BETWEEN TALKS, 25 December. Slices 2 and 3 of the mirror
   (engine/mirror.js is slice 1). The owner, about a live talk: CQ "as a mirror,
   it should want to get to know me", and "The AI should know my fucking name".

   Four things and no others: a person they named and who that is to them, a
   place in their life (where they work, live or come from), something they said
   they want, and a story thread they want to come back to. The words are theirs.
   Never a feeling, a body place, a pattern or anything the app worked out.

   NOTHING IS KEPT WITHOUT A YES. memHears finds one thing in one turn, the page
   asks (memAsk), and memKeep is called only on the yes. A no keeps a mark so it
   is never asked again (memNo), and the mark is a number made from the words,
   not the words. Taking one out (memDrop) leaves the same mark, and from then
   on the words are held back from what the page sends (memHides).

   IT LIVES IN THE RECORD, p.memory, through validateProfile like everything a
   person can paste. The threads ledger (engine/threads.js) is where a talk was
   left, in the browser, for thirty days; this is what a person asked to have
   kept, so it has no end date and goes with the record. A thread here names its
   ledger row by ref, so a finished release or a "drop it" there is heeded here.

   HOW IT IS USED, lightly:
     memReleased what they have released, read off the receipts each time
     memTouches  today's sentence beside a kept thread, as a question
     memBrief    what the reply model may be told, and only what today's words
                 name: never the whole list, newest and most used first
     memReply    holds a reply to it: the right word for who somebody is, a
                 name not said twice running, and nothing they had taken out

   PRECISION BEFORE RECALL. A wrong name kept is worse than one missed, so a
   person needs both a name with a capital and a word for who they are. What
   this cannot see: a name nobody gave a relation, two people with one name, and
   a name the microphone wrote wrong, which is why the question says it back.
   Pure. No browser. tests/memory.js holds it.
   ============================================================ */
var MEM_KINDS=['person','place','want','thread'], MEM_PLACE=['work','home','from'];
var MEM_MAX=40, MEM_NO_MAX=200, MEM_P=60, MEM_REST=7*864e5;
var MEM_ROLE='mum|mom|mother|dad|father|stepmum|stepmom|stepdad|husband|wife|fianc(?:e|\u00e9)e?|partner|boyfriend|girlfriend|ex|son|daughter|baby|brother|sister|grandmother|grandfather|grandma|grandpa|nan|gran|uncle|aunt|auntie|cousin|niece|nephew|best friend|friend|mate|roommate|flatmate|neighbour|neighbor|boss|manager|coworker|colleague|business partner|client|teacher|coach|dog|cat';
/* capitals that are not somebody's name */
var MEM_NOTNAME=/^(?:i|im|ive|id|ill|monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|march|april|may|june|july|august|september|october|november|december|christmas|easter|thanksgiving|halloween|god|jesus|mum|mom|dad|he|she|it|we|they|you|this|that|these|those|what|who|here|there|and|but|so|then|because|when|if|yes|yeah|no|ok|okay|well|now|today|work|money|still|always|never|also|just|really|maybe|the|a|an|my|his|her|their|our|is|was|has|had|said|says|told|seaq|cq|atuned|whoever|everyone|nobody|someone|life|love)$/i;
var MEM_CAP="[A-Z\u00c0-\u00de][a-z\u00df-\u024f]+(?:-[A-Z\u00c0-\u00de][a-z\u00df-\u024f]+)?";
var MEM_ADJ='(?:(?:older|younger|big|little|elder|eldest|youngest|oldest|twin|new|old|other) )?';
/* [pattern, name at, role at]. The name keeps its capital, so these are read
   with no case folding and the role is folded by hand */
var MEM_WHO=[
 [new RegExp('\\b[Mm]y '+MEM_ADJ+'('+MEM_ROLE+")(?:'s name is| is called| is named| named| called|,)? ("+MEM_CAP+")(?!(?:'s)? ?[A-Za-z]*(?:day|mas)\\b)"),2,1],
 [new RegExp('\\b('+MEM_CAP+")(?: is|'s|,| was) my "+MEM_ADJ+'('+MEM_ROLE+')\\b(?!\'s| [a-z]+\'s)'),1,2]];
var MEM_WORKS='school|hospital|office|bar|cafe|restaurant|shop|store|warehouse|clinic|library|bank|hotel|factory|garage|university|college|nursery|studio|gym|bakery|farm|kitchen|theatre|theater|museum|call centre|call center|care home|law firm|start ?up';
var MEM_WHERE=[
 [new RegExp("\\bI(?:'ve)? (?:(?:still|just|also) )?work(?:ed)? (?:at|for) ((?:"+MEM_CAP+')(?: '+MEM_CAP+'){0,2}|(?:a|an|the) (?:[a-z]+ )?(?:'+MEM_WORKS+'))\\b'),'work'],
 [new RegExp('\\bI (?:still )?live in ('+MEM_CAP+'(?: '+MEM_CAP+')?)\\b'),'home'],
 [new RegExp("\\bI(?:'ve)? (?:just )?moved (?:back )?to ("+MEM_CAP+'(?: '+MEM_CAP+')?)\\b'),'home'],
 [new RegExp('\\bI (?:grew up|was born|was raised) in ('+MEM_CAP+'(?: '+MEM_CAP+')?)\\b'),'from']];
/* a want that is about a life and not about lunch: a verb off a short list, and
   words after it that say what */
var MEM_WANTS=/\bi(?:(?:'ve)? always wanted|'ve wanted|'d love|would love|'d (?:really )?like| (?:really |just |still )?want) to ((?:be|become|learn|write|quit|start|finish|open|build|have (?:kids|children|a (?:baby|family|child))|find|move|travel|train|study|paint|sing|run (?:a|my) )(?: ?[a-z][a-z']*){0,7}?)\s*(?=$|[.,;!]|\b(?:and|but|because|so|one day|someday|some day)\b)/;
var MEM_VAGUE=/\b(?:it|that|this|him|her|them|there|now|today|tonight|tomorrow|later|again|home|bed|alone|dead|gone|clear|honest|fair|sure|quiet|quick|there|nothing|away|out|over|done|okay|ok|fine|happy|better|enough|normal|invisible|someone else|somebody else)$|\b(?:conversation|talk|thread|subject|session|story|dinner|lunch|breakfast|coffee|meeting|call|email|tonight|today|tomorrow|this week)\b/;

function memFold(t){return String(t==null?'':t).replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/\s+/g,' ').trim();}
function memCap(s){return s.charAt(0).toUpperCase()+s.slice(1);}
function memWords(t){return memFold(t).toLowerCase().replace(/'s\b/g,'').split(/[^a-z0-9\u00c0-\u024f']+/).filter(Boolean);}
/* THE MARK A NO LEAVES: a number made from the words. A name is marked with its
   capital, so a person called Will is not every "will" in a story. */
function memMark(k,p){
 var s=k==='person'||k==='place'?'n|'+memFold(p):(k==='released'?'r|':'p|')+memWords(p).join(' '), h=5381;
 for(var i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))>>>0;
 return h.toString(36);}
function memBlank(){return {kept:[],no:[]};}
function memOf(p){return p&&p.memory&&Array.isArray(p.memory.kept)?p.memory:memBlank();}
function memSaidNo(p,k,q){var no=memOf(p).no; return Array.isArray(no)&&no.indexOf(memMark(k,q))>=0;}

/* THE BOUNDARY. Called by validateProfile with a memory that is there. A field
   of the wrong type is refused by name and a key this does not name is too. */
var MEM_KEYS=['id','k','p','r','t','ref','n'];
function memValidate(errs,m){
 var out=memBlank(), seen={};
 if(!m||typeof m!=='object'||Array.isArray(m)){errs.push('memory is not an object'); return out;}
 Object.keys(m).forEach(function(k){if(k!=='kept'&&k!=='no')errs.push('memory may not carry '+k);});
 if(m.kept!==undefined){
  if(!Array.isArray(m.kept)||m.kept.length>MEM_MAX)errs.push('memory.kept is not a list of '+MEM_MAX+' or fewer');
  else m.kept.forEach(function(x,i){
   var at='memory.kept['+i+']', bad=errs.length;
   if(!x||typeof x!=='object'||Array.isArray(x)){errs.push(at+' is not an object'); return;}
   Object.keys(x).forEach(function(k){if(MEM_KEYS.indexOf(k)<0)errs.push(at+' may not carry '+k);});
   if(typeof x.id!=='string'||!/^m[a-z0-9]{1,24}$/.test(x.id)||seen[x.id])errs.push(at+'.id is not an id of its own');
   if(MEM_KINDS.indexOf(x.k)<0)errs.push(at+'.k is not one of '+MEM_KINDS.join(', '));
   if(typeof x.p!=='string'||!x.p.trim()||x.p.length>MEM_P||/[\r\n]|\d{3,}|@/.test(x.p))errs.push(at+'.p is not a short plain phrase');
   if(x.k==='person'?!(typeof x.r==='string'&&new RegExp('^(?:'+MEM_ROLE+')$').test(x.r)):x.k==='place'?MEM_PLACE.indexOf(x.r)<0:x.r!==undefined)errs.push(at+'.r is not who or what it is');
   if(typeof x.t!=='number'||!isFinite(x.t)||x.t<0)errs.push(at+'.t is not a time');
   if(x.n!==undefined&&(typeof x.n!=='number'||!isFinite(x.n)||x.n<0))errs.push(at+'.n is not a time');
   if(x.ref!==undefined&&(typeof x.ref!=='string'||!/^[a-zA-Z0-9]{1,24}$/.test(x.ref)))errs.push(at+'.ref is not a thread');
   if(errs.length>bad)return;
   seen[x.id]=1; var q={}; MEM_KEYS.forEach(function(k){if(x[k]!==undefined)q[k]=x[k];}); out.kept.push(q);});}
 if(m.no!==undefined){
  if(!Array.isArray(m.no)||m.no.length>MEM_NO_MAX||!m.no.every(function(h){return typeof h==='string'&&/^[a-z0-9]{1,8}$/.test(h);}))errs.push('memory.no is not a list of marks');
  else out.no=m.no.slice();}
 return out;}

/* ---- what one turn offers to be kept ---- {k,p,r} or null, the first found.
   A turn with a question in it, a safety word or a death in it offers nothing. */
function memHears(text){
 var raw=memFold(text), i, m, nm;
 if(!raw||/\?/.test(raw)||srcSafe(raw)||PLUCK_HEAVY.test(raw.toLowerCase())||srcAngleLoss(raw,parseStory(raw).hits))return null;
 for(i=0;i<MEM_WHO.length;i++){
  m=MEM_WHO[i][0].exec(raw); if(!m)continue;
  nm=m[MEM_WHO[i][1]];
  if(MEM_NOTNAME.test(nm)||new RegExp('^(?:'+MEM_ROLE+')$','i').test(nm))continue;
  return {k:'person',p:nm,r:m[MEM_WHO[i][2]]};}
 for(i=0;i<MEM_WHERE.length;i++){
  m=MEM_WHERE[i][0].exec(raw);
  if(m&&!MEM_NOTNAME.test(m[1].split(' ')[0].replace(/^(?:a|an|the)$/,'')))return {k:'place',p:m[1],r:MEM_WHERE[i][1]};}
 m=MEM_WANTS.exec(raw.toLowerCase());
 if(m){var w=m[1].replace(/\s+/g,' ').trim();
  if(!MEM_VAGUE.test(w)&&w.split(' ').length>1&&w.length<=MEM_P)return {k:'want',p:w};}
 return null;}
/* a turn quiet enough to be asked about keeping something. One that weighs
   anything is about what weighs, and the question waits. */
function memCalm(text){
 var t=memFold(text);
 return !!t&&!/\?/.test(t)&&!srcSafe(t)&&!PLUCK_HEAVY.test(t.toLowerCase())&&!parseStory(t).imprints.length&&!lucNamed(t)&&!pluckFind(t,{});}

/* ---- the words ---- always theirs, turned round to them */
function memTurn(q){return pluckTurned(memFold(q));}
function memSay(x){
 return x.k==='person'?x.p+' is your '+x.r:
  x.k==='place'?(x.r==='work'?'You work at ':x.r==='home'?'You live in ':'You grew up in ')+x.p:
  x.k==='want'?'You want to '+memTurn(x.p):
  memIsThing(x.p)?'You were on '+x.p:'You said \u201c'+memFold(x.p).replace(/'/g,'\u2019')+'\u201d';}
/* "the boss thing" is a name for a thread; "nothing I do counts" is a quote */
function memIsThing(p){return /^the (?:[a-z ]+ thing|part where )/.test(memFold(p).toLowerCase());}
function memQuote(p){return '\u201c'+memFold(p).replace(/'/g,'\u2019')+'.\u201d';}
function memAsk(x){
 if(x.k==='thread')return memIsThing(x.p)?'Before you go. Do you want to come back to '+x.p+' next time?'
  :'Before you go. You said '+memQuote(x.p)+' Do you want to come back to that next time?';
 return memSay(x)+'. Do you want me to remember that?';}

/* ---- the writes ---- on the record in hand; the caller saves and puts back */
function memKeep(p,x,now){
 if(!p||!x||MEM_KINDS.indexOf(x.k)<0)return {ok:false,err:'Nothing'};
 var m=memOf(p), n=thrMs(now), was=m.kept.filter(function(y){return memSame(y,x);})[0], row, errs=[];
 row={id:was?was.id:'m'+Math.floor(n).toString(36)+m.kept.length.toString(36),k:x.k,p:x.p};
 if(x.r)row.r=x.r; row.t=n; if(x.ref)row.ref=x.ref;
 memValidate(errs,{kept:[row]}); if(errs.length)return {ok:false,err:errs[0]};
 var h=memMark(x.k,x.p); p.memory={kept:[row].concat(m.kept.filter(function(y){return y!==was;})).slice(0,MEM_MAX),no:(m.no||[]).filter(function(z){return z!==h;})};
 return {ok:true,row:row};}
/* one person is one row, by name; a role is one place of each kind */
function memSame(a,b){return a.k===b.k&&(a.k==='place'?a.r===b.r:memMark(a.k,a.p)===memMark(b.k,b.p));}
function memNo(p,x){
 if(!p||!x)return; var m=memOf(p), h=memMark(x.k,x.p);
 p.memory={kept:m.kept,no:(m.no||[]).filter(function(z){return z!==h;}).concat(h).slice(-MEM_NO_MAX)};}
function memDrop(p,id){
 var m=memOf(p), x=m.kept.filter(function(y){return y.id===id;})[0];
 /* a released feeling is not a kept row: taking it out leaves the mark, and the receipt stays the record it is */
 if(!x&&p&&String(id).indexOf('r:')===0){x={id:id,k:'released',p:String(id).slice(2)}; memNo(p,x); return x;}
 if(!x)return null;
 p.memory={kept:m.kept.filter(function(y){return y!==x;}),no:m.no}; memNo(p,x); return x;}
/* offered or asked and not taken up: that one thing is left alone for a week */
function memRest(p,id,now){var m=memOf(p); if(p)p.memory={kept:m.kept.map(function(y){return y.id===id?Object.assign({},y,{n:thrMs(now)}):y;}),no:m.no};}
/* may this be asked about at all: not kept already, and never after a no */
function memFresh(p,x){return !!x&&!memSaidNo(p,x.k,x.p)&&!memOf(p).kept.some(function(y){return y.k==='place'&&x.k==='place'?y.r===x.r&&y.p===x.p:memSame(y,x);});}

/* ---- what they say about it out loud ---- {do:'keep',x} {do:'drop',id} {do:'list'} or null */
function memTold(text,p,last,released){
 var t=memFold(text).replace(/^(?:(?:ok|okay|so|hey|please|and|can you|could you|will you)[, ]+)+/i,'').replace(/[.!?]+$/,''), m;
 if(/^(?:what|who) do you (?:remember|know)(?: about me| of me)?$/i.test(t)&&/remember/i.test(t))return {do:'list'};
 m=/^remember (?:that )?(.+)$/i.exec(t);
 if(m){var x=memHears(memCap(m[1])); return x?{do:'keep',x:x}:null;}
 m=/^(?:forget|stop remembering|do not remember|don't remember) (?:about |that )?(.+)$/i.exec(t)||(/^(?:forget that|don't remember that|do not remember that|don't keep that|do not keep that)$/i.test(t)?[t,'that']:null);
 if(!m)return null;
 var w=' '+memWords(m[1]).map(function(y){return y==='my'?'your':y;}).join(' ')+' ', rows=memOf(p).kept.concat(released||[]);
 if(/^ (?:that|it|about it) $/.test(w))return last&&rows.some(function(y){return y.id===last;})?{do:'drop',id:last}:null;
 var hit=rows.filter(function(y){var q=y.k==='person'||y.k==='place'?memWords(y.p).join(' '):memWords(memTurn(y.p)).join(' ');
  return w.indexOf(' '+q+' ')>=0||(y.k==='person'&&w===' your '+y.r+' ');});
 return hit.length===1?{do:'drop',id:hit[0].id}:null;}
function memList(p,released){
 var r=memOf(p).kept, q=released||[]; if(!r.length&&!q.length)return 'Nothing yet.';
 var say=r.slice(0,3).map(function(x){return memSay(x)+'.';});
 if(q.length)say.push('You released '+q.slice(0,3).map(function(x){return x.p;}).join(', ')+'.');
 return say.join(' ')+(r.length>3||q.length>3?' The rest is in Settings, under Privacy.':'');}

/* ---- slice 3: picking it up ---- */
/* the ledger row of a thread, when it still has one: dropped, resting or let go
   there is quiet here too. rows is the ledger's own (thrRows, engine/threads.js) */
function memShut(x,rows,n){
 if(x.n&&n-x.n<MEM_REST)return true;
 var r=x.ref?(rows||[]).filter(function(y){return y.id===x.ref;})[0]:null;
 return !!r&&(r.open===false||!!r.loss||thrQuiet(r,n));}
/* NOTHING REMEMBERED OPENS A TALK, 26 December, on his order: she never recites it or opens with it. The hello of
   a new day that asked about the last kept thread is gone; a kept thing is met only where their own words touch it. */

/* ---- what they released ---- */
/* WHAT THEY RELEASED, 26 December: the longer half of the memory. Only the last release reached a reply, so
   anything let go before it was forgotten. It is read off the release receipts each time and never copied into
   the record: a deleted profile takes its receipts with it, an undone release stops counting, and nothing worked
   out is stored as fact. By the feeling and never the place, which can be a flaw. Stopped early is not released. */
function memRelName(i){var q=BY[i]; return q&&q.cf?storyFeelNoun(q.cf):'';}
function memReleased(p,receipts){
 var by={};
 (receipts||[]).forEach(function(r){
  if(!r||r.undone||r.halted)return;
  var t=Date.parse(r.t), seen={}; if(!isFinite(t))return;
  (r.addr||[]).forEach(function(i){var nm=memRelName(i); if(!nm||seen[nm])return; seen[nm]=1;
   var x=by[nm]||(by[nm]={id:'r:'+nm,k:'released',p:nm,t:0,uses:0}); x.uses++; if(t>x.t)x.t=t;});});
 return memRank(Object.keys(by).map(function(k){return by[k];}).filter(function(x){return !memSaidNo(p,'released',x.p);}));}
/* NEWEST AND MOST USED FIRST: a row's place by age plus its place by use; on a tie the more used, then the newer */
function memRank(list){
 var at=function(key){var s=list.slice().sort(function(a,b){return (b[key]||0)-(a[key]||0);}).map(function(x){return x[key]||0;});
  return function(x){return s.indexOf(x[key]||0);};}, age=at('t'), use=at('uses');
 return list.slice().sort(function(a,b){return age(a)+use(a)-age(b)-use(b)||(b.uses||0)-(a.uses||0)||b.t-a.t;});}
/* how often their own writing comes back to a kept row */
function memUses(x,texts){
 var q=memWords(x.k==='person'||x.k==='place'?x.p:memTurn(x.p)).join(' ');
 return (texts||[]).filter(function(t){return (' '+memWords(t).join(' ')+' ').indexOf(' '+q+' ')>=0;}).length;}
function memDay(t){var d=new Date(t); return d.getDate()+' '+['January','February','March','April','May','June','July','August','September','October','November','December'][d.getMonth()];}

/* what a person says to that. yes, no (which is also "something else"), or '' for
   a turn that is simply the talk */
function memAnswer(text){
 var a=thrAnswer(text), t=memFold(text).toLowerCase().replace(/[^a-z' ]+/g,' ').replace(/\s+/g,' ').trim();
 if(a)return a;
 if(/^(?:yes |yeah |sure |ok |okay )?(?:let's |let us )?(?:go back to (?:that|it)|(?:remember|keep) (?:that|it|her|him|them)|back to that|pick (?:that|it) up|same thing|it is|i do|do that|that's fine|please do|of course|definitely|absolutely|yes i do|yes it is|i think so|kind of|probably)(?: please)?$/.test(t)||/^(?:yes|yeah|yep) (?:it is|i do|please|definitely|i think so|remember (?:that|her|him|it))$/.test(t))return 'yes';
 if(/^(?:no |nah |nope )?(?:it's |today is |today's |let's do |let's try |i'd like |something |)(?:something else|a new (?:one|thread|thing)|a different (?:one|thing|thread)|new|different|else|it's not|it isn't|i don't|i'd rather not|please don't|don't|not really|don't remember that)$/.test(t)||/^(?:no|nah|nope) (?:it's not|it isn't|i don't|please don't|don't|i'd rather not|thank you|thanks)$/.test(t))return 'no';
 return '';}
/* TODAY BESIDE A THREAD THEY KEPT, as a question and never a claim. It takes a
   word of weight they used both times, or the same person. Not a turn that asks,
   a loss, or a first telling (o.quiet, the caller's). */
function memTouches(p,text,now,o){
 o=o||{}; var t=memFold(text); if(!t||o.quiet||/\?/.test(t)||srcSafe(t)||PLUCK_HEAVY.test(t.toLowerCase())||srcAngleLoss(t,parseStory(t).hits))return null;
 var n=thrMs(now), said=srcBriefWords(t).filter(function(w){return w.length>3;}).map(mirrorStem);
 var x=memOf(p).kept.filter(function(y){
  if((y.k!=='thread'&&y.k!=='want')||(o.not||[]).indexOf(y.id)>=0||memShut(y,o.rows,n)||y.t>n-36e5)return false;
  return srcBriefWords(y.p).filter(function(w){return w.length>2&&!/^(?:part|where)$/.test(w);}).map(mirrorStem).some(function(w){return said.indexOf(w)>=0||(w.length<4&&memWords(t).indexOf(w)>=0);});})[0];
 if(!x)return null;
 return {row:x,line:x.k==='want'?'You told me you want to '+memTurn(x.p)+'. Is this part of that?':
  memIsThing(x.p)?'You were on '+x.p+' before. Is this part of that?':'You told me before: '+memQuote(x.p)+' Is this part of that?'};}

/* WHAT THE REPLY MODEL MAY BE TOLD. Only a row today's words name: the person or
   who they are, the place or the word for it, the want or thread by a word of
   it, a release by its feeling. Newest and most used first, three at the most.
   Answers [{t,w}] in plain sentences. o is {released: memReleased's rows, texts:
   their own entries, read for use and never sent from here}. */
function memBrief(p,talk,o){
 o=o||{}; var words=memWords(talk), low=' '+words.join(' ')+' ', raw=' '+memFold(talk)+' ', st=srcBriefWords(talk).map(mirrorStem), P={work:/ (?:work|job|office|boss|manager|colleague|coworker|shift) /,home:/ (?:home|live|city|town|house|flat|apartment) /,from:/ (?:grew|childhood|kid|child|home|parents) /};
 var kept=memOf(p).kept.filter(function(x){
  if(x.k==='person')return new RegExp('[^A-Za-z]'+srcModelEsc(x.p)+'[^a-z]').test(raw)||low.indexOf(' my '+x.r+' ')>=0;
  if(x.k==='place')return P[x.r].test(low)||raw.indexOf(' '+x.p)>=0;
  return srcBriefWords(x.p).map(mirrorStem).some(function(w){return w.length>3&&st.indexOf(w)>=0;});
 }).map(function(x){return Object.assign({},x,{uses:memUses(x,o.texts)});});
 var gone=(o.released||[]).filter(function(x){var h=x.p.slice(0,5); return words.some(function(w){return w===x.p||h.length>3&&w.indexOf(h)===0;});});
 return memRank(kept.concat(gone)).slice(0,3).map(function(x){
  return {w:x.k==='person'||x.k==='place'||x.k==='released'?[x.p]:[],t:x.k==='person'?x.p+' is their '+x.r:x.k==='place'?(x.r==='work'?'they work at ':x.r==='home'?'they live in ':'they grew up in ')+x.p:
   x.k==='want'?'they want to '+x.p:x.k==='released'?'they have released '+x.p+(x.uses>1?' '+x.uses+' times, last':'')+' on '+memDay(x.t):'a story thread they want to come back to is "'+memFold(x.p)+'"'};});}
/* DO THESE WORDS HOLD SOMETHING THEY SAID NO TO, or had taken out. said is what
   they said in this talk: what they raise themselves is theirs to raise. */
function memHides(p,text,said){
 var no=memOf(p).no||[]; if(!no.length)return false;
 var hit=function(t){
  var out={}, f=memFold(t).split(/[^A-Za-z\u00c0-\u024f'-]+/).filter(Boolean).map(function(w){return w.replace(/'s$/,'');}), ws=memWords(t), i, j, h;
  for(i=0;i<f.length;i++)if(/^[A-Z\u00c0-\u00de]/.test(f[i]))for(j=1;j<=3;j++){h=memMark('person',f.slice(i,i+j).join(' ')); if(no.indexOf(h)>=0)out[h]=1;}
  for(i=0;i<ws.length;i++)for(j=1;j<=9&&i+j<=ws.length;j++){h=memMark('thread',ws.slice(i,i+j).join(' ')); if(no.indexOf(h)>=0)out[h]=1;}
  return out;};
 var a=hit(text), k=Object.keys(a); if(!k.length)return false;
 var b=hit(said||''); return k.some(function(h){return !b[h];});}
/* A WRITTEN REPLY, HELD TO IT. prev is CQ's last line, now their turn, talk all
   they said in this talk. Answers the reply, or '' when none of it may stand. */
function memReply(p,line,o){
 o=o||{}; var s=String(line||''), kept=memOf(p).kept.filter(function(x){return x.k==='person';});
 var same=function(a,b){var g=[['mum','mom','mother'],['dad','father'],['neighbour','neighbor'],['coworker','colleague'],['best friend','friend','mate']]; return a===b||g.some(function(x){return x.indexOf(a)>=0&&x.indexOf(b)>=0;});};
 kept.forEach(function(x){
  var nm=srcModelEsc(x.p), your='your '+x.r;
  /* the wrong word for who somebody is */
  s=s.replace(new RegExp('\\b([Yy])our ('+MEM_ROLE+'),? '+nm+'\\b','g'),function(m0,y,r){return same(r,x.r)?m0:y+'our '+x.r+' '+x.p;});
  s=s.replace(new RegExp('\\b'+nm+'(,| is) your ('+MEM_ROLE+')\\b','g'),function(m0,j,r){return same(r,x.r)?m0:x.p+j+' '+your;});
  /* the name again, straight after CQ said it, when they did not */
  var has=new RegExp('\\b'+nm+'\\b');
  if(has.test(o.prev||'')&&!has.test(memFold(o.now)))s=s.replace(new RegExp('(?:\\b[Yy]our '+srcModelEsc(x.r)+',? )?\\b'+nm+'\\b','g'),function(m0,at,all){return /(?:^|[.!?]\s*)$/.test(all.slice(0,at))?memCap(your):your;});});
 if(memHides(p,s,o.talk))s=(s.match(/[^.!?]+[.!?]*/g)||[]).filter(function(q){return !memHides(p,q,o.talk);}).join('').trim();
 return s;}
if(typeof module!=='undefined'&&module.exports){
 Object.assign(module.exports,{memBlank:memBlank,memValidate:memValidate,memHears:memHears,memCalm:memCalm,memSay:memSay,memAsk:memAsk,memKeep:memKeep,memNo:memNo,memDrop:memDrop,memRest:memRest,memReleased:memReleased,memRank:memRank,memRelName:memRelName,memFresh:memFresh,
  memTold:memTold,memList:memList,memAnswer:memAnswer,memTouches:memTouches,memBrief:memBrief,memHides:memHides,memReply:memReply,memMark:memMark,MEM_KINDS:MEM_KINDS,MEM_MAX:MEM_MAX});}
