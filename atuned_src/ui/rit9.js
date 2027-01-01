/* ============================================================
   THE RITUAL BUILDER, ROUND 9, ui/rit9.js. 19 December, ruling 278, his
   words on the black version: "this is approved". The comp is the design
   thread's ritual/r9/rit9_field.html, and the build order is the executive
   handshake's "Ritual builder: what it needs", items 1 to 9.

   WHAT IT REPLACES, AND WHAT IT DOES NOT. The page was three columns of
   cards built over two months of rounds: a builder that was always open in
   the left rail, a goal tile and saboteur challenges over a week list in the
   centre, and the thirty cubes over an avatar panel on the right. Round 9 is
   one frame: what you run on the left, your week in the middle on the Body
   page's room, and the record of it on the right. Only the drawing moved.
   Every write still goes through the writer it went through before
   (ritStartPlan, ritLog, ritChalMark, ritDayMark, ritSchedSet, ritStartFor),
   every read is the read the old cards made (ritRead, ritWeekDay, chalRows),
   so a record written by the old page reads here unchanged and the other way
   round. Nothing in this file stores anything of its own: RIT9 is what is
   open and what is picked, a moment, and never persisted.

   THE CHALLENGES ARE THE COMPASS'S THREE, NOT THE SABOTEURS'. The handshake,
   item 2: "from Compass, not saboteur names". ritChallenge (ui/ritcal.js)
   answers that now, so the week, the schedule pop-up and this strip all
   read one list. The colours are his three flat colours and nothing else,
   and the level track is ruling 248's three levels of 21 days, read off the
   engine (chalStep) and never counted here.

   NO YELLOW OR ORANGE ON THIS PAGE. The four kinds take the live palette's
   four (Affirmation #A77EDB, Action #DF4743, Meditation #7D93E0, Release
   #52D7A4), set once as the --kd tokens in ui/ritweek.js, which every block,
   swatch and legend here reads.
   ============================================================ */
var RIT9={pop:null, pick:null, popFrom:null};
/* his three, by Compass station key. The name is his card name, the law is
   the station's own (climbNameOf), the seat is the one xwOf gives the station. */
var RIT9_CHAL=[
 {k:'TU', nm:'Expert communication', col:'#5EBBDB'},
 {k:'IL', nm:'Self-love', col:'#52D7A4'},
 {k:'TR', nm:'Compassion of others', col:'#3DBB8C'}];
/* A RITUAL ADDED FROM THE POP-UP RUNS FOR THREE WEEKS. The comp's pop-up has
   no length field, and a ritual with no end could only be stopped from a
   control this page no longer draws. Twenty one days is ruling 248's own
   unit, the length of one challenge level, so a ritual and a level end on
   the same day. Asked in docs/design/BUILD_STATUS.md, row 12. */
var RIT9_REP=21;
/* the pop-up's seven circles in the week's own order, Sunday first, carrying
   the Monday based index ritDue reads (RIT_WDN, ui/ritual.js) */
var RIT9_DAYS=[[6,'S','Sunday'],[0,'M','Monday'],[1,'T','Tuesday'],[2,'W','Wednesday'],
 [3,'T','Thursday'],[4,'F','Friday'],[5,'S','Saturday']];

function rit9Chal(st){return ritChallenge(st);}
function rit9ChalOf(id){
 for(var i=0;i<RIT9_CHAL.length;i++)if('st:'+RIT9_CHAL[i].k===id)return RIT9_CHAL[i];
 return null;}
/* one challenge's level, read off its row in the record by the engine's own
   rule for that row (achRuleOf), so an older record pinned to a replaced
   rule reads through its days exactly as achievementsRead does. full is the
   levels kept: the days' own count, or the receipts if they say more,
   because a level's receipt stays when a day is taken back (ca-11, 6
   December) and a track that read only the days would open a closed ring.
   on is the level being worked, filled by its own days, and nothing when
   the receipts are ahead of the days. */
function rit9Lv(id){
 var rid='ch:'+id, row=(typeof chalRows==='function'&&CURP)?chalRows(CURP).filter(function(r){return r.id===rid;})[0]:null;
 var rule=(typeof achRuleOf==='function'&&CURP)?achRuleOf(CURP,rid):CHAL_RULE;
 var n=row?row.did.length:0, s=chalStep(n,rule), N=chalLevels(rule), at=chalAt(rule);
 var live=s.done?N:s.level-1, rec=(typeof chalLevelKept==='function'&&CURP)?chalLevelKept(CURP,rid):0;
 var full=Math.min(N,Math.max(live,rec)), done=full>=N, lo=full?at[full-1]:0, hi=done?lo:at[full];
 var kept=done?0:Math.max(0,Math.min(n,hi)-lo), of=done?0:hi-lo;
 return {n:n, N:N, full:full, done:done, kept:kept, of:of, w:done||!of?0:Math.round(100*kept/of)};}
function rit9Kind(k){return ritKind(k);}
function rit9KindOfStep(k){return RIT_KIND_OF[k]||'med';}
/* what a block, a row or a box is coloured by: a challenge by its own flat
   colour, everything else by its kind */
function rit9SegCol(s){
 if(s.sc&&s.sc.kind==='chal'){var c=rit9ChalOf(String(s.sc.id).slice(3)); if(c)return c.col;}
 return ritKindCol(s.kind||ritKindOf(s.sc?s:(s.p||s.x)));}
function rit9SegKey(s){return s.sc?'s:'+s.sc.id:'k:'+ritKey((s.p||s.x).steps);}
/* held is the practice a ritual being edited already has */
function rit9Fit(st,held){
 var tier=st.c&&st.c.tier||1;
 return PRACTICE.filter(function(p){return p.tier<=tier&&(p.k!=='refine'||held==='refine'||rqOpen());});}

/* ---------------- the left rail ---------------- */
function rit9Row(o){
 return '<div class="r9-row'+(o.cls?' '+o.cls:'')+'">'
  +'<button type="button" class="r9-rowb" data-act="'+o.act+'" data-id="'+esc(o.id)+'"'+(o.tip?rvTip(o.nm,o.tip):'')+'>'
  +'<i class="r9-sw" style="--c:'+o.col+'" aria-hidden="true"></i><span class="r9-rnm">'+esc(o.nm)+'</span>'
  +(o.mn?'<span class="r9-mn" data-say="value">'+esc(o.mn)+'</span>':'')+'</button>'
  +(o.extra||'')
  /* ON THE WEEK IS NOT A MARK, rule 281, 19 December: the approved rail
     draws a + on every row it can add and nothing on a row that is already
     on the week, so an on-week row keeps the +'s width and shows nothing,
     and the minutes stay in one column. The row's own press still opens it. */
  +(o.plus&&o.plus.on?'<span class="r9-plx" aria-hidden="true"></span>'
   :o.plus?'<button type="button" class="r9-pl" style="--c:'+o.col+'" data-act="'+o.plus.act+'" data-id="'+esc(o.id)+'"'
   +' aria-label="'+esc(o.plus.say)+'"'+rvTip(o.nm,o.plus.say)+'>'+ritIc('plus')+'</button>':'')
  +'</div>';}
function rit9Sec(nm,body){
 return body?'<section class="r9-sec" aria-label="'+esc(nm)+'"><h3 class="r9-leg">'+esc(nm)+'</h3>'+body+'</section>':'';}
/* THE LAW OF THE WEEK AND THE AFFIRMATIONS ARE ROWS IN RITUALS. Both were
   cards in Called for (ritLawCardHtml, ui/ritlaw.js, 22 November; ritAffCard
   Html, ui/ritweek.js), and Called for is the Rituals section now, so they
   move with it rather than off the page. The law's own ring leads its row
   where a swatch leads the others, and says what the law asks on hover and
   tap; its name opens the same pop-up with the same three questions, and
   what is left of the week is its value. The affirmations row opens the
   affirmations' pop-up, which is where their days are set. Each is lit
   once done or set, the cards' own rule. */
function rit9LawRow(st){
 var W=(typeof ritLawOf==='function')?ritLawOf(CURP):null; if(!W)return '';
 if(typeof iqArtCss==='function')iqArtCss();
 var l=SI[W.li], sc=iqScore(CURP)[l.nm], g=iqGot(CURP,W.li), K=ritKind('msr'), left=ritLawLeft(W,g);
 return '<div class="r9-row r9-law'+(W.done?' r9-lit':'')+'" data-kind="msr" style="--c:'+ritKindCol('msr')+'">'
  +'<span class="r9-lawb"'+rvTip(l.nm,ritLawSays(l))+' role="img" aria-label="'+esc(l.nm+'. '+ritLawSays(l))+'">'+iqLawBadge(l,sc,g,'md')+'</span>'
  +'<button type="button" class="r9-rowb" data-act="law-open" data-wlaw="'+W.li+'"'
  +rvTip(K.nm,'This week\'s law, from the laws your intake has not measured. '+K.says)
  +' aria-label="'+esc('This week\'s law, '+l.nm+'. '+(W.done?'Measured this week. Open':'Answer its questions'))+'">'
  +'<span class="r9-rnm">'+esc(l.nm)+'</span><span class="r9-mn" data-say="value">'+esc(left)+'</span></button></div>';}
function rit9AffRow(st){
 if(typeof ritAffirm!=='function'||!ritAffirm(st).length)return '';
 var on=!!ritSchedOf('aff'), K=ritKind('aff'), col=ritKindCol('aff');
 return rit9Row({act:'aff-set', id:'aff', nm:'Affirmations', col:col, mn:on?ritOften(ritSchedOf('aff').on):'',
  tip:K.says+' '+(on?'On your week.':'Not on your week yet.'),
  plus:{act:'aff-set', on:on, say:on?'Affirmations are on your week. Change the days':'Set the days for your affirmations'}});}
function rit9LeftHtml(st){
 var r=st.r, M=st._mo=st._mo||ritMore();
 /* with no law measured the dash is a press to the questions (iqNoCq, ui/intakeui.js) */
 var cq=r.unread&&iqNoCq()?'<button type="button" class="r9-cq r9-cqgo" data-iqgo aria-label="CQ, not read yet. Answer the questions"'+unpAttr('CQ')+'><span class="r9-cqk">CQ</span><b class="r9-cqv" data-say="value">\u2013</b></button>'
  :'<div class="r9-cq"><span class="r9-cqk"'+(typeof unpAttr==='function'?unpAttr('CQ'):'')+'>CQ</span>'
  +'<b class="r9-cqv" data-say="value">'+(r.unread?'\u2013':cqText(r,Math.round))+'</b></div>';
 var nu='<button type="button" class="r9-new" id="ritnew" data-act="r9-new" aria-haspopup="dialog">'
  +'<span class="r9-newc" aria-hidden="true">'+ritIc('plus')+'</span><span>New ritual</span></button>';
 /* the morning release's one door (ui/morning.js) */
 nu+='<button type="button" class="r9-new" id="ritmorn" data-act="r9-morn"'+rvTip('Morning','A release from your own record, read to you or by you, in 3 to 20 minutes.')+'>'
  +'<span class="r9-newc" aria-hidden="true">'+ritIc('sun')+'</span><span>Morning</span></button>';
 /* RITUALS IS WHAT RUNS, THEN WHAT IS CALLED FOR. The comp's rows carry a +
    and name the practices the old Called for cards named (Active Listening
    for Sofia is her heaviest seat's call), so the section is both: a ritual
    on the week first, lit, its press opening it on the right; then each
    practice ritSuggest calls for, its + the old card's green (ritBankAdd,
    every day for a week, ritWhen0), its name the old card's name press,
    which opens the same pop-up with the reasons it is called for. A reframe the journal calls for keeps
    its face, the reframe's name, with its line on hover and tap and the
    practice it adds in its accessible name, SRC_REFRAME's rule (5 December).
    A release schedule's call is the Releases section's, and a card the
    person saved or dismissed stays where they put it. */
 var rits=st.act.map(function(p){
  var k=ritKindOf(p);
  return rit9Row({act:'r9-pick', id:'k:'+ritKey(p.steps), nm:ritName(p.steps), mn:ritTm(p)+' min', col:ritKindCol(k),
   tip:'On your week, '+ritOften(p.on).toLowerCase()+(p.at?', at '+p.at:'')+'.',
   plus:{act:'r9-pick', on:true, say:ritName(p.steps)+' is on your week'}});}).join('');
 var MO=ritMore(), held={};
 (MO.save||[]).forEach(function(x){held[ritSugKey(x)]=1;}); (MO.gone||[]).forEach(function(k){held[k]=1;});
 RIT.sug=ritSuggest(st).filter(function(x){return x.rel==null&&!held[ritSugKey(x)];});
 rits+=rit9AffRow(st)+rit9LawRow(st);
 rits+=RIT.sug.map(function(x,i){
  var nm=x.re?x.re.to:x.p.nm, tip=x.re?x.re.line:x.why[0];
  return '<div class="r9-row r9-sug">'
   +'<button type="button" class="r9-rowb" data-act="r9-bank" data-id="'+i+'"'+rvTip(nm,tip)+' aria-label="'+esc(nm+(x.re?', '+x.p.nm:'')+'. '+tip)+'">'
   +'<i class="r9-sw" style="--c:'+ritKindCol(rit9KindOfStep(x.k))+'" aria-hidden="true"></i><span class="r9-rnm">'+esc(nm)+'</span>'
   +'<span class="r9-mn" data-say="value">'+x.p.min+' min</span></button>'
   +'<button type="button" class="r9-pl" style="--c:'+ritKindCol(rit9KindOfStep(x.k))+'" data-act="r9-sugadd" data-id="'+i+'" aria-label="'+esc('Add '+x.p.nm+' to your week, every day for a week')+'"'
   +rvTip(nm,'Add '+x.p.nm+' to your week, every day for a week.')+'>'+ritIc('plus')+'</button></div>';}).join('');
 /* WHAT A PERSON SAVED OR DISMISSED IN A CALL'S POP-UP STAYS REACHABLE. The
    pop-up keeps its Save and Dismiss (ui/ritbank.js), and both took the card
    off Called for into a shelf of its own on the old page; with no shelf a
    saved practice would be kept somewhere nobody can see. So each saved one
    is a row here with its own + (ritSavedStart, the shelf's Add), and once
    anything is dismissed one row offers them all back (ritSugAll). */
 rits+=(MO.save||[]).map(function(s0,i){var p=ritPr(s0.k); if(!p)return '';
  return rit9Row({act:'r9-saved', id:String(i), nm:p.nm, mn:p.min+' min', col:ritKindCol(rit9KindOfStep(s0.k)), cls:'r9-svd',
   tip:'Saved. It runs each day for a week once you add it.',
   plus:{act:'sv-add', say:'Add '+p.nm+' to your week, every day for a week'}});}).join('')
  +((MO.gone||[]).length?'<button type="button" class="r9-row r9-back" data-act="sug-all"'+rvTip('Bring back dismissed','Every practice you dismissed goes back on this list.')+'>'
   +ritIc('back','r9-chev')+'<span class="r9-rnm">Bring back dismissed</span></button>':'');
 var sched={}; ritSched().forEach(function(x){sched[x.id]=1;});
 var chal=rit9Chal(st).map(function(c){
  var on=!!sched['ch:'+c.id], r=on?ritSchedOf('ch:'+c.id):null, off=r&&ritMissOffer(r,st);
  /* IF I MISS STAYS THE ONE NEUTRAL PRESS (ritChalTile's rule, ui/ritweek.js):
     it rode the challenge's tile, and the tile is a press of its own now, the
     level track's, so the offer rides the challenge's row instead, the same
     word and the same pop-up with the why question first */
  return rit9Row({act:'r9-pick', id:'c:'+c.id, nm:c.nm, col:c.col, tip:c.act,
   extra:off?'<button type="button" class="r9-why" data-act="miss-why" data-id="'+esc('ch:'+c.id)+'"'
    +rvTip('Why?','Days set for '+c.nm+' went by unmarked. Say what got in the way.')+'>Why?</button>':'',
   plus:{act:'r9-chal', on:on, say:on?c.nm+' is on your week':'Add '+c.nm+' to your week, every day'}});}).join('')
  +rit9PastHtml();
 var fr=r.unread?null:relFit(CURP,3), rel=!fr?'':fr.nodes.map(function(n){
  var on=st.act.some(function(p){return p.rel===n.i;}), why=fr.why&&fr.why.feeling===n.cf?' '+ritWhySay(fr.why):'';
  return rit9Row({act:'r9-rel', id:String(n.i), nm:n.k, col:ritKindCol('rel'), tip:'You hold '+String(n.k).toLowerCase()+' at '+ritThe(n.b)+'.'+why,
   plus:{act:'r9-rel', on:on, say:on?n.k+' is on your week':'Release '+n.k+' each day for '+RIT9_REP+' days'}});}).join('');
 var fit=rit9Fit(st), quests=rit9Quests(), lib=RIT_KINDS.filter(function(K){return K.k!=='aff'&&K.k!=='msr';}).map(function(K){
  var n=fit.filter(function(p){return rit9KindOfStep(p.k)===K.k;}).length; if(!n)return '';
  return '<button type="button" class="r9-row r9-lib" data-act="r9-lib" data-id="'+K.k+'"'+rvTip(K.nm,K.says)+'>'
   +'<i class="r9-sw" style="--c:'+ritKindCol(K.k)+'" aria-hidden="true"></i><span class="r9-rnm">'+esc(K.nm)+'</span>'
   +'<span class="r9-cnt" data-say="value">'+n+'</span>'+ritIc('fwd','r9-chev')+'</button>';}).join('');
 return '<div class="r9-left">'+cq+nu+'<div class="r9-mid">'+rit9Sec('Quests',quests)+rit9Sec('Rituals',rits)+rit9Sec('Challenges',chal)+rit9Sec('Releases',rel)
  +'</div>'+rit9Sec('Library',lib)+'</div>';}

/* EVERY QUEST THEY HAVE ON OR SAVED, 26 December, his words: "you should be
   able to see all your active quests in the ritual builder". Drawn off the
   runs themselves, so there is one list and no ritual row to fall out of step.
   A pattern's quest runs from here; any other opens on the Avatar page. */
function rit9Quests(){
 if(!ritOwn())return '';
 return questRuns(CURP).map(function(r){return {r:r, d:questRunDef(r), s:questState(r)};})
  .filter(function(x){return x.d&&questShows(x.d)&&['active','accepted','paused'].indexOf(x.s.status)>=0;})
  .map(function(x){
   var mine=questPickIs(x.d), far=mine?questPickFar(x.r):'';
   var say=far||(x.s.status==='active'?'On':x.s.status==='paused'?'Paused':'Later');
   return '<div class="r9-row r9-quest"><button type="button" class="r9-rowb" data-act="r9-quest" data-id="'+esc(x.r.id)+'"'+rvTip(x.d.title,x.d.intention)+'>'
    +'<i class="r9-sw" style="--c:'+ritKindCol('rel')+'" aria-hidden="true"></i><span class="r9-rnm">'+esc(x.d.title)+'</span>'
    +'<span class="r9-mn" data-say="value">'+esc(say)+'</span></button>'
    +(mine&&far!=='Closed'?'<button type="button" class="btn r9-go" data-act="r9-qgo" data-id="'+esc(x.r.id)+'"'+rvTip(x.d.title,'Opens the release at its places. Nothing starts until you press Begin.')+'>Run now</button>':'')
    +'</div>';}).join('');}

/* A PAST CHALLENGE STAYS IN SIGHT WHILE IT COUNTS, 19 December, the site
   audit. Round 9 made the page's challenges the Compass's three stations, and
   a record that kept days on the ones before (ch:sab:, the saboteur reading,
   and ch:cf:, the fetter's) still had them on practice.chal, where chalPoints
   counts every row into coherence: points nobody could see the source of and
   nothing on any page could stop. Each row that is not a station is drawn
   here, as the challenge rows above are, with its days kept and one press
   that stops it. A station is the Compass's to show, so it is never here. */
function rit9PastRows(){
 return (typeof chalRows==='function'&&CURP)?chalRows(CURP).filter(function(r){return !/^ch:st:/.test(r.id);}):[];}
function rit9PastName(id){return ritCap(String(id).replace(/^ch:[^:]*:/,'').replace(/_/g,' '));}
function rit9PastHtml(){
 return rit9PastRows().map(function(r){
  var n=r.did.length, days=n+(n===1?' day':' days'), nm=rit9PastName(r.id);
  return rit9Row({act:'r9-past', id:r.id, nm:'Past challenge', mn:days, col:ritKindCol('act'),
   tip:nm+'. '+days+' kept. It still counts toward your coherence.',
   extra:'<button type="button" class="r9-why" data-act="r9-stop" data-id="'+esc(r.id)+'"'
    +rvTip('Stop','Takes '+nm+' and its '+days+' off your record. The coherence they add goes with them.')
    +' aria-label="'+esc('Stop '+nm)+'">Stop</button>'});}).join('');}
/* STOPPING IT, the ritChalMark posture: a worked example is refused by name,
   the row and any day it is set on come off the record together, and a save
   that did not land puts both back and says so. */
function rit9PastStop(id){
 if(!ritOwn()){status(ritWhose()+' is a worked example, so nothing was saved to it.','fail');return false;}
 var r=rit9PastRows().filter(function(x){return x.id===id;})[0]; if(!r)return false;
 var P=CURP.practice||(CURP.practice=practiceBlank()), was=P.chal, wasS=P.sched, ok=false;
 try{P.chal=chalRows(CURP).filter(function(x){return x.id!==id;});
  if(Array.isArray(P.sched))P.sched=P.sched.filter(function(x){return !(x&&x.id===id);});
  ok=!!pSave();}
 catch(err){ok=false;}
 if(!ok){if(was===undefined)delete P.chal; else P.chal=was; if(wasS===undefined)delete P.sched; else P.sched=wasS; try{pSave();}catch(e){}
  status('Not saved. Your browser refused the write. Nothing changed.','fail'); ritRender(); return false;}
 var n=r.did.length;
 status('Stopped. '+rit9PastName(id)+' and its '+n+(n===1?' day':' days')+' are off your record.');
 ritRender(); return true;}

/* ---------------- the centre: challenges over the week ---------------- */
/* A CHALLENGE OPENS, OR SAYS WHY NOT, 25 December. A tile's press painted the
   rail beside it, which on a phone is off the bottom of the screen, so the
   press did nothing anybody could see; and a station the person's coherence
   has not opened read "Not started", the same words as one they could start.
   The reason is chalMarkRefusal's, the one rule that refuses a day on it. */
function rit9ChalWhy(id){
 var rid='ch:'+id;
 return (typeof chalMarkRefusal==='function'&&CURP)?chalMarkRefusal(CURP,rid,{cq:(typeof achCqNow==='function')?achCqNow():null}):null;}
function rit9ChalSay(id){
 var w=rit9ChalWhy(id);
 return w==='locked'?ritChalShut(id):w==='paused'?'Paused':w==='done'?'Complete':'';}
function rit9TileHtml(c){
 var L=rit9Lv(c.id), sub=L.done?'Complete':rit9ChalSay(c.id)||(!L.n&&!L.full?'Not started':''); /* every day kept is Complete, whatever coherence reads today */
 var trk='';
 for(var i=1;i<=L.N;i++){
  var full=i<=L.full, on=!L.done&&i===L.full+1;
  trk+='<span class="r9-seg'+(on?' r9-on':'')+(full?' r9-full':'')+'" style="--w:'+(full?100:on?L.w:0)+'%"><i aria-hidden="true"></i><span>Level '+i+'</span></span>';}
 var say=L.done?'Complete, all '+L.N+' levels kept.'
  :L.full+' of '+L.N+' levels kept, '+L.kept+' of '+L.of+' days into level '+(L.full+1)+'.';
 return '<button type="button" class="r9-tile" style="--c:'+c.col+'" data-act="r9-pick" data-id="c:'+esc(c.id)+'" aria-label="'+esc(c.nm+'. '+(!L.done&&rit9ChalWhy(c.id)==='locked'?ritChalShut(c.id)+'. ':'')+say)+'">'
  +'<span class="r9-tnm">'+esc(c.nm)+'</span>'
  +'<span class="r9-tsub">'+esc(c.law)+(sub?' \u00b7 '+sub:'')+'</span>'
  +'<span class="r9-trk" role="img" aria-label="'+esc(say)+'"'+(typeof unpAttr==='function'?unpAttr('Level','challenge'):'')+'>'+trk+'</span></button>';}
function rit9WeekHtml(st){
 var today=st.today, lo=ritWkMin(st);
 RIT.wk=Math.max(lo,Math.min(RIT_WK_AHEAD,RIT.wk|0));
 var sun=today-ritWc(today)+7*RIT.wk, first=ritDateOf(sun), last=ritDateOf(sun+6);
 var mo=function(dt){return dt.toLocaleDateString('en-GB',{month:'long'});};
 /* "13 to 19 December". The comp sets an en dash between the dates; the
    page has always said "to", and the house voice reads a range in words */
 var range=first.getDate()+(mo(first)!==mo(last)?' '+mo(first):'')+' to '+last.getDate()+' '+mo(last);
 var days=[], rows={}, untimed=false;
 /* A RITUAL'S TIME IS ITS PLAN'S, rule 281. A day the record already holds
    comes back as an entry with no plan on it, so its time is read off the
    plan with the same steps; a ritual with no time sits in All day. */
 var atK={}; (st.plans||[]).forEach(function(p){if(p.at&&!atK[ritKey(p.steps)])atK[ritKey(p.steps)]=p.at;});
 var atOf=function(s){return s.at||(s.p&&s.p.at)||(s.sc&&s.sc.at)||(s.x&&atK[ritKey(s.x.steps)])||'';};
 for(var i=0;i<7;i++){
  var d=sun+i, segs=ritWeekDay(d,st);
  segs.forEach(function(s){s.at=atOf(s); if(s.at)rows[s.at]=1; else untimed=true;});
  days.push({d:d, segs:segs});}
 var times=Object.keys(rows).sort();
 var lines=(untimed?[['','All day']]:[]).concat(times.map(function(t){return [t,t.replace(/^0(\d)/,'$1')];}));
 var head='<span class="r9-gh" aria-hidden="true"></span>'+days.map(function(D){
  var dt=ritDateOf(D.d), now=D.d===today;
  return '<span class="r9-gh r9-dh'+(now?' r9-now':'')+'" data-d="'+D.d+'"><span class="r9-dn">'+RIT_WDN[ritWd(D.d)]+'</span>'
   +'<span class="r9-dd">'+dt.getDate()+'</span></span>';}).join('');
 var body=lines.map(function(L){
  return '<span class="r9-tl" data-say="value">'+esc(L[1])+'</span>'+days.map(function(D){
   var on=D.segs.filter(function(s){return (s.at||'')===L[0];});
   return '<span class="r9-cell'+(D.d===today?' r9-now':'')+'" data-d="'+D.d+'">'+on.map(function(s){
    var kind=s.sc&&s.sc.kind==='chal'?'Challenge':rit9Kind(s.kind).nm;
    var said=kind+', '+(RIT_DAY_SAY[s.st]||s.st)+(s.at?', at '+s.at:'');
    return '<button type="button" class="r9-bk r9-'+s.st+'" style="--c:'+rit9SegCol(s)+'" data-act="r9-pick" data-id="'+esc(rit9SegKey(s))+'"'
     +rvTip(s.nm,said)+' aria-label="'+esc(s.nm+'. '+said)+'">'+esc(s.nm)+'</button>';}).join('')+'</span>';}).join('');}).join('');
 var empty=!lines.length?'<p class="r9-empty">Nothing on this week. Press New ritual to add one.</p>':'';
 var key=RIT_KINDS.filter(function(K){return K.week!==false;}).map(function(K){
  return '<span class="r9-k"'+rvTip(K.nm,K.says)+'><i style="--c:'+ritKindCol(K.k)+'" aria-hidden="true"></i>'+esc(K.nm)+'</span>';}).join('')
  +'<span class="r9-k"'+rvTip('Challenge','A day of one of your three challenges, in its own color.')+'><i class="r9-ktri" aria-hidden="true"></i>Challenge</span>';
 return '<div class="r9-wh"><button type="button" class="r9-arw" data-act="wk" data-d="-1" aria-label="Week before"'+(RIT.wk<=lo?' disabled':'')+'>'+ritIc('back')+'</button>'
  +'<h3 class="r9-date" data-say="value">'+esc(range)+'</h3>'
  +'<button type="button" class="r9-arw" data-act="wk" data-d="1" aria-label="Week after"'+(RIT.wk>=RIT_WK_AHEAD?' disabled':'')+'>'+ritIc('fwd')+'</button>'
  +'<span class="r9-key" role="group" aria-label="Kinds">'+key+'</span></div>'
  +'<div class="r9-grid" role="group" aria-label="'+esc('Week of '+range)+'">'+head+body+'</div>'+empty;}
function rit9CentreHtml(st){
 return '<div class="r9-cc"><canvas class="r9-room" aria-hidden="true"></canvas><div class="r9-in">'
  +'<h3 class="r9-leg r9-legd">Challenges</h3><div class="r9-tiles">'+rit9Chal(st).map(rit9TileHtml).join('')+'</div>'
  +rit9WeekHtml(st)+'</div></div>';}
/* THE ROOM BEHIND THE WEEK IS THE BODY PAGE'S, DRAWN BY ITS RENDERER. The
   handshake, item 9: the renderer in the app, coloured by CQ, "not a picture,
   not a flat colour". One still at t=0 per paint, never a loop: the week is
   read, not watched, and a still costs nothing between paints, which is also
   the reduced motion floor (rbStill) met by not moving at all. A field with
   no reading draws at 50, the room's own slate, since a blank profile has no
   CQ to colour it and red would claim a reading nobody made. */
function rit9Room(st){
 var cv=document.querySelector('#rit .r9-room'); if(!cv||typeof EnvFX==='undefined')return;
 var host=cv.parentNode, w=host.clientWidth, h=host.clientHeight; if(!w||!h)return;
 var o={w:w, h:h, cx:w/2, cy:h*0.42, cq:st.r.unread?50:st.r.CQ, dq:st.r.DQ||0, chaos:'cq', on:1,
  dpr:atuDpr(2), step:6};
 /* a canvas that cannot draw leaves the card's own dark ground, and the
    page under it still works: the room is the setting, never the content */
 try{EnvFX.size(cv,o); EnvFX.draw(cv,o,0);}catch(e){}
 /* DRAWN AT THE SIZE THE CARD SETTLES TO. The first paint can run before the
    frame has its columns, and the room then came out 1600 wide inside a
    958 card, its centre off to one side and the rest cut away. The card is
    watched, and a size that differs from the one drawn is drawn again: the
    canvas is absolute, so redrawing it never resizes the card it watches. */
 RIT9.st=st;
 if(typeof ResizeObserver!=='undefined'){
  if(!RIT9.ro)RIT9.ro=new ResizeObserver(function(){
   var c=document.querySelector('#rit .r9-room'), H=c&&c.parentNode;
   if(c&&H&&RIT9.st&&(Math.abs(H.clientWidth-parseFloat(c.style.width||0))>1||Math.abs(H.clientHeight-parseFloat(c.style.height||0))>1))rit9Room(RIT9.st);});
  RIT9.ro.disconnect(); RIT9.ro.observe(host);}}

/* ---------------- the right rail: Accountability ---------------- */
function rit9Days(st){
 var out=[], miss=0;
 for(var d=st.today-ACCT_LOOP+1;d<=st.today;d++){
  var segs=ritWeekDay(d,st), done=segs.filter(function(s){return s.st==='done';}),
   ms=segs.filter(function(s){return s.st==='miss';}), pl=segs.filter(function(s){return s.st==='plan';});
  var X={d:d, done:done, st:done.length?'done':pl.length?'plan':ms.length?'miss':'none', segs:segs};
  if(X.st==='miss')miss++;
  out.push(X);}
 return {days:out, miss:miss};}
function rit9BoxHtml(X,today){
 var bg='';
 if(X.done.length){var w=100/X.done.length;
  bg=';background:linear-gradient(90deg,'+X.done.map(function(s,j){var c=rit9SegCol(s);
   return c+' '+(j*w).toFixed(1)+'%,'+c+' '+((j+1)*w).toFixed(1)+'%';}).join(',')+')';}
 var nm=function(st){return X.segs.filter(function(s){return s.st===st;}).map(function(s){return s.nm;}).join(', ');};
 var said=[X.done.length?'Done: '+nm('done')+'.':'', nm('plan')?'Planned: '+nm('plan')+'.':'', nm('miss')?'Missed: '+nm('miss')+'.':'']
  .filter(Boolean).join(' ')||'Nothing was set for this day.';
 var day=ritDayName(X.d,today);
 return '<span class="r9-bx r9-bx-'+X.st+(X.d===today?' r9-bxnow':'')+'" style="'+bg.slice(1)+'"'+rvTip(day,said)
  +' role="img" aria-label="'+esc(day+'. '+said)+'"></span>';}
function rit9Picked(st){
 var M=st._mo=st._mo||ritMore(), id=RIT9.pick;
 if(!id){
  var segs=ritWeekDay(st.today,st);
  id=segs.length?rit9SegKey(segs[0]):st.act.length?'k:'+ritKey(st.act[0].steps):null;}
 if(!id)return null;
 var t=id.slice(0,2), v=id.slice(2);
 if(t==='k:'){
  var p=st.plans.filter(function(x){return ritKey(x.steps)===v&&ritActive(x,st.today);})[0]
   ||st.plans.filter(function(x){return ritKey(x.steps)===v;})[0];
  if(!p)return null;
  var e=ritEntryFor(p,st.today), pr=ritPr(p.steps[0])||{};
  return {t:'plan', p:p, kind:ritKindOf(p), seat:ritSeat(p), nm:ritName(p.steps), line:pr.d||'', how:pr.how||'',
   /* WHEN IS THEIR OWN WORDS, rule 281: "Before the first session" is what
      the record says, and "Every day" was the page's own reading of it */
   when:p.when?String(p.when):[p.at||'', ritOften(p.on)].filter(Boolean).join(', '), where:p.where||'', tm:ritTm(p)+' min',
   kept:!!(e&&ritIsDone(e.x)), live:ritActive(p,st.today)};}
 if(t==='s:'&&v==='aff'){
  var ra=ritSchedOf('aff');
  return {t:'aff', kind:'aff', seat:'', nm:'Affirmations', line:'', how:'',
   when:ra?[ra.at, ritOften(ra.on)].filter(Boolean).join(', '):'', where:'', tm:'',
   kept:M.said.some(function(x){return x[0]===st.today;}), live:!!ra};}
 var cid=t==='s:'?v.slice(3):t==='c:'?v:null, c=cid&&rit9Chal(st).filter(function(x){return x.id===cid;})[0];
 if(!c)return null;
 var rc=ritSchedOf('ch:'+c.id), L=rit9Lv(c.id);
 return {t:'chal', c:c, kind:'chal', seat:c.b, nm:c.nm, line:c.act, how:'',
  when:rc?[rc.at, ritOften(rc.on)].filter(Boolean).join(', '):'', where:'',
  tm:L.done?'Complete':L.full+' of '+L.N+' kept', why:rit9ChalWhy(c.id), shut:rit9ChalSay(c.id),
  kept:ritDayOn(M.did,st.today,c.id), live:true};}
function rit9KvHtml(k,v){return v?'<span class="r9-kk">'+esc(k)+'</span><span class="r9-kv" data-say="value">'+esc(v)+'</span>':'';}
function rit9SumHtml(P){
 if(!P)return '<p class="r9-empty r9-sume">Nothing on your week yet. Press New ritual to add one.</p>';
 var col=P.t==='chal'?P.c.col:ritKindCol(P.kind), kn=P.t==='chal'?'Challenge':rit9Kind(P.kind).nm;
 return '<div class="r9-sum"><span class="r9-sk"><i class="r9-sw" style="--c:'+col+'" aria-hidden="true"></i>'
  +'<span style="--c:'+col+'">'+esc(kn+(P.seat?', '+P.seat:''))+'</span></span>'
  /* NO RING BESIDE THE NAME, rule 281: the approved summary has the name
     alone. The name is the press now, the same pop-up the ring opened. */
  +'<div class="r9-snr"><h4 class="r9-snm"><button type="button" class="r9-open" data-act="r9-open" aria-label="'+esc('Open '+P.nm)+'"'
  +rvTip(P.nm,'Everything for '+P.nm+': its days, its timer, and stopping it.')+'>'+esc(P.nm)+'</button></h4></div>'+(P.line?'<p class="r9-sl">'+esc(P.line)+'</p>':'')
  +'<div class="r9-kvs">'+rit9KvHtml('When',P.when)+rit9KvHtml('Where',P.where)+rit9KvHtml('Status',P.shut)
  +rit9KvHtml(P.t==='chal'?'Level':'How long',P.tm)+'</div>'
  +(P.t==='plan'&&P.p.jr&&P.live?'<button type="button" class="btn pri r9-refine" data-act="r9-jr" data-id="'+esc(P.p.id)+'">'+esc('Play '+(medJrName(P.p.jr)||'the journey'))+'</button>':'')
  +(P.t==='plan'&&P.live&&!P.kept&&P.p.steps.indexOf('refine')>=0&&rqOpen()?'<button type="button" class="btn pri r9-refine" data-act="r9-refine" data-id="'+esc(P.p.id)+'">Answer</button>':'')
  +(P.how?'<details class="r9-how"><summary>How</summary><p>'+esc(P.how)+'</p></details>':'')+'</div>';}
/* EVERYTHING ELSE A RITUAL HAD IS ONE PRESS AWAY, NOT CUT. The comp's
   summary carries a name, a line, three facts and How. The block pop-up of
   21 November carries the rest, and the rest is not decoration: the Timer,
   Stop, Release now on a release schedule, the said rings on the
   affirmations, a challenge's did ring and its If I miss. Dropping them with
   the old page would leave a ritual nobody can stop. So the ring beside the
   name opens that same pop-up (ritSashOpen, ritBankOpen), on the first day
   this week the ritual is set, and the summary stays the comp's. */
function rit9Open(){
 var st=ritRead(), P=rit9Picked(st); if(!P)return;
 if(P.t==='chal'){ritBankOpen({t:'chal', id:'ch:'+P.c.id}); return;}
 if(P.t==='aff'){ritBankOpen({t:'aff'}); return;}
 var key='k:'+ritKey(P.p.steps);
 for(var d=st.today;d<st.today+7;d++){
  var i=ritWeekDay(d,st).map(rit9SegKey).indexOf(key);
  if(i>=0){ritSashOpen(d,i); return;}}
 status(P.nm+' is not set on any day this week, so there is nothing to open.','fail');}
/* SEAQ IS THE TALK CONTROL THE OTHER RAILS CARRY, BY ITS CLASS. Ruling 253:
   talking to Source AI is "the exact control from the Field's right rail",
   never a second one. .sum-hello is that control's class, and the one
   delegated press in ui/inforail.js answers every copy of it, so this pill
   opens the same conversation by the same route. The face is rulings 56 and
   73: capital S, "ea", capital Q, one weight. Rule 303: the lens icon, not the word. */
function rit9SeaQ(){
 return '<button type="button" class="sum-hello r9-seaq" aria-label="SeaQ" data-tip-k="SeaQ"'
  +' data-tip="Opens SeaQ, where you speak and she answers.">'+seaqIcon()+'</button>';}
function rit9RightHtml(st){
 var D=rit9Days(st), run=(st.L.streak&&st.L.streak.run)||0, P=rit9Picked(st);
 /* A ZERO IS A DASH, COPY.md Value, as acctStreakHtml has it, and Best and
    Kept ride in the streak's press the same way: the comp's two figures are
    the strip's two, and what the strip said on its press is not dropped */
 var S0=st.L.streak||{}, best=S0.best||0, kd=S0.days||0;
 var fig=function(k,n,nm,tip,fl){
  return '<span class="r9-ac r9-ac-'+k+'"'+rvTip(nm,tip,fl)+' aria-label="'+esc(nm+', '+(n?n+' '+(n===1?'day':'days'):'none'))+'">'
   +'<span class="r9-acn"><svg viewBox="0 0 24 24" aria-hidden="true">'+ACCT_IC[k]+'</svg><b>'+(n?n:'\u2013')+'</b>'+(n?'<small>'+(n===1?'day':'days')+'</small>':'')+'</span>'
   +'<span class="r9-acl">'+esc(nm)+'</span></span>';};
 var kept=P&&P.kept, can=P&&P.live&&!(P.why&&!P.kept);
 /* THE TIMER IS HERE TOO, 26 December: a tester could not find a way to run Box Breathing, because the
    timer sat one press away behind the ritual's name. The same button and the same count (ritTimer). */
 var tmr=P&&P.t==='plan'&&P.live?ritTimerHtml(P.p):'';
 /* one nobody has taken on offers that, and not a Kept that would be refused */
 var foot=!P?'':P.why==='off'?'<button type="button" class="r9-kept r9-take" data-act="r9-chal" data-id="'+esc('c:'+P.c.id)+'" aria-pressed="false"'
   +rvTip('Take it on','Puts '+P.nm+' on your week, every day.')+'><span>Take it on</span></button>':'<button type="button" class="r9-kept'+(kept?' r9-kon':'')+'" data-act="r9-kept" aria-pressed="'+!!kept+'"'+(can?'':' disabled')
   +rvTip('Kept today',kept?'Marked done for today. Press again to take it off.':'Mark '+P.nm+' done for today.')+'>'
   +ritIc('check')+'<span>Kept today</span></button>';
 return '<div class="r9-right"><div class="r9-rt"><h3 class="r9-rtt">Accountability</h3>'+rit9SeaQ()+'</div>'
  +'<div class="r9-rs"><div class="r9-acs">'
  +fig('streak',run,'Streak',STREAK_MEANS+' Best is your longest run with no gap. Kept is the days you marked a ritual done.',
    'Best|'+(best?acctDays(best):'\u2013')+';Kept|'+(kd?acctDays(kd):'\u2013'))
  +fig('miss',D.miss,'Missed','Days in the last thirty a ritual was due and nothing was marked done.')+'</div>'
  +'<hr class="r9-sep"><h4 class="r9-leg">Last 30 days</h4>'
  +'<div class="r9-bxs" role="group" aria-label="Last 30 days">'+D.days.map(function(X){return rit9BoxHtml(X,st.today);}).join('')+'</div>'
  +'<hr class="r9-sep">'+rit9SumHtml(P)
  +tmr+foot+'</div></div>';}

/* ---------------- the New ritual pop-up ---------------- */
function rit9PopOpen(o){
 o=o||{};
 RIT9.popFrom=document.activeElement;
 /* A FIRST VISIT'S NEW RITUAL ALREADY NAMES ONE. The old builder opened with
    the lightest practice the reading calls for picked (round SW, RIT.needPick),
    so Start worked with no press of its own first. The pop-up keeps that: an
    empty New ritual names the practice called for, in its kind, and a person
    picks the days and adds it, or types another */
 if(!o.nm&&!o.kind&&!o.edit){var c0=ritRead().c.called; if(c0){o.nm=c0.nm; o.kind=rit9KindOfStep(c0.k);}}
 RIT9.pop={held:o.held||'', kind:o.kind||'act', nm:o.nm||'', on:o.on?o.on.slice():[], at:o.at||'', tm:o.tm||'', where:o.where||'', from:o.from||null, rel:o.rel==null?null:o.rel, edit:o.edit||null, jr:o.jr||''};
 rit9PopPaint(); var f=document.getElementById('ritname'); if(f)f.focus();}
function rit9PopShut(){
 RIT9.pop=null; rit9PopPaint();
 var b=RIT9.popFrom; RIT9.popFrom=null;
 /* a press that took no focus (a mouse on some browsers) leaves the body
    as the active element, and focus handed back there is focus lost */
 if(b&&b!==document.body&&document.contains(b)&&b.focus)b.focus(); else{var n=document.getElementById('ritnew'); if(n)n.focus();}}
/* the fields are read back into RIT9.pop before any repaint, so a chip
   press never loses what was typed */
function rit9PopRead(){
 var P=RIT9.pop; if(!P)return;
 var v=function(id){var e=document.getElementById(id); return e?e.value:'';};
 P.nm=v('ritname'); P.at=v('ritat'); P.tm=v('rittm'); P.where=v('ritwhere');
 if(document.getElementById('ritjr'))P.jr=v('ritjr');}
function rit9PopHtml(st){
 var P=RIT9.pop, fit=rit9Fit(st,P.held);
 var kinds=RIT_KINDS.filter(function(K){return K.k!=='msr';}).map(function(K){
  var on=P.kind===K.k;
  return '<button type="button" class="r9-chip'+(on?' r9-on':'')+'" style="--c:'+ritKindCol(K.k)+'" data-act="r9-pk" data-id="'+K.k+'" aria-pressed="'+on+'"'+rvTip(K.nm,K.says)+'>'+esc(K.nm)+'</button>';}).join('');
 var list=fit.filter(function(p){return rit9KindOfStep(p.k)===P.kind;}).map(function(p){return '<option value="'+esc(p.nm)+'"></option>';}).join('');
 var days=RIT9_DAYS.map(function(D){var on=P.on.indexOf(D[0])>=0;
  return '<button type="button" class="r9-day'+(on?' r9-on':'')+'" data-act="r9-pd" data-id="'+D[0]+'" aria-pressed="'+on+'" aria-label="'+D[2]+'">'+D[1]+'</button>';}).join('');
 var aff=P.kind==='aff';
 return '<div class="r9-scrim" data-act="r9-scrim"><div class="r9-pop" role="dialog" aria-modal="true" aria-labelledby="r9pt">'
  +'<div class="r9-ph"><h3 id="r9pt">'+(P.edit?'Edit ritual':'New ritual')+'</h3><button type="button" class="r9-x" data-act="r9-shut" aria-label="Close">'+ritIc('x')+'</button></div>'
  /* what a release that opened this worked, named once: the person's own
     record, so it is a value and not a caption */
  +(P.from&&P.from.length?'<p class="rit-from" data-say="value">From your release: '+esc(P.from.join(', '))+'</p>':'')
  +'<div class="r9-f"><label class="r9-leg" for="ritname">Name</label><div class="r9-nmr"><input type="text" id="ritname" list="ritlib" maxlength="'+RIT_PLAN_MAX+'" autocomplete="off"'
  +' placeholder="'+(aff?'Affirmations':'What will you do?')+'" value="'+esc(aff?'Affirmations':P.nm)+'"'+(aff?' disabled':'')+'>'
  /* THE AFFIRM DOOR LIVES HERE NOW, 18 November, his words: "a small
     affirmation engine utility that I want added to the ritual builder".
     The builder is this pop-up since round 9, and the door stands beside
     the name when the kind is Affirmation, which is when its lines are
     what is being added. Its press is affirmui.js's own, below. */
  +(aff&&typeof affDoorHtml==='function'?affDoorHtml('ritual'):'')+'</div></div>'
  +'<datalist id="ritlib">'+list+'</datalist>'
  /* which journey, shown only while the practice is the listening one */
  +(rit9Listens(P)?'<label class="r9-f"><span class="r9-leg">Journey</span><select id="ritjr"><option value="">None</option>'
    +medJrList().map(function(j){return '<option value="'+esc(j[0])+'"'+(P.jr===j[0]?' selected':'')+'>'+esc(j[1])+'</option>';}).join('')+'</select></label>':'')
  +'<div class="r9-f"><span class="r9-leg">Kind</span><div class="r9-chips" role="group" aria-label="Kind">'+kinds+'</div></div>'
  +'<div class="r9-f"><span class="r9-leg">Days</span><div class="r9-days" role="group" aria-label="Days">'+days+'</div></div>'
  +'<div class="r9-two"><label class="r9-f"><span class="r9-leg">Time</span><input type="time" id="ritat" value="'+esc(P.at)+'"></label>'
  +'<label class="r9-f"><span class="r9-leg">How long</span><input type="number" id="rittm" min="1" max="240" inputmode="numeric" placeholder="Minutes" value="'+esc(P.tm)+'"'+(aff?' disabled':'')+'></label></div>'
  +'<label class="r9-f"><span class="r9-leg">Where</span><input type="text" id="ritwhere" maxlength="'+RIT_PLAN_MAX+'" placeholder="In bed, the car, the studio" value="'+esc(P.where)+'"'+(aff?' disabled':'')+'></label>'
  +'<div class="r9-pa"><button type="button" class="r9-ghost" data-act="r9-shut">Cancel</button>'
  +'<button type="button" class="r9-add" data-act="r9-add">'+ritIc(P.edit?'check':'plus')+'<span>'+(P.edit?'Save':'Add to my week')+'</span></button></div></div></div>';}
function rit9Listens(P){return P.kind!=='aff'&&String(P.nm||'').trim().toLowerCase()===ritPr('listen').nm.toLowerCase();}
function rit9PopPaint(){
 var h=document.getElementById('rit9pop');
 if(!RIT9.pop){if(h)h.remove(); return;}
 if(!h){h=document.createElement('div'); h.id='rit9pop'; document.body.appendChild(h);
  h.addEventListener('click',rit9PopClick);}
 h.innerHTML=rit9PopHtml(ritRead());
 /* a name typed or picked opens or shuts the Journey field */
 var n=document.getElementById('ritname');
 if(n)n.addEventListener('change',function(){rit9PopRead(); if(!!document.getElementById('ritjr')!==rit9Listens(RIT9.pop))rit9PopPaint();});}
function rit9PopClick(ev){
 var b=ev.target.closest&&ev.target.closest('[data-act]'); if(!b)return;
 var a=b.getAttribute('data-act'), id=b.getAttribute('data-id'), P=RIT9.pop; if(!P)return;
 /* the scrim closes only on a press on the scrim itself, never one that
    bubbled up from inside the card */
 if(a==='r9-scrim'){if(ev.target===b)rit9PopShut(); return;}
 rit9PopRead();
 switch(a){
  case 'r9-shut': rit9PopShut(); return;
  /* the name stays as typed across a kind press: a name that does not
     belong to the kind is refused by name at Add, and clearing it here
     would throw away a person's typing for a press that only filters */
  case 'r9-pk': P.kind=id; break;
  case 'r9-pd': {var d=+id, i=P.on.indexOf(d); if(i>=0)P.on.splice(i,1); else P.on.push(d); break;}
  case 'r9-add': if(rit9Add())rit9PopShut(); return;
  default: return;}
 var keep=a+'|'+id; rit9PopPaint();
 var f=[].slice.call(document.querySelectorAll('#rit9pop [data-act]')).filter(function(x){return x.getAttribute('data-act')+'|'+x.getAttribute('data-id')===keep;})[0];
 if(f)f.focus();}
/* the Affirm door opens the sheet from a capture listener of its own (ui/
   affirmui.js, after this file in MANIFEST, so this one runs first): the
   pop-up steps out of the sheet's way on that press, and the press goes on */
document.addEventListener('click',function(e){
 if(RIT9.pop&&e.target&&e.target.closest&&e.target.closest('#rit9pop [data-affopen]')){RIT9.pop=null; RIT9.popFrom=null; rit9PopPaint();}},true);
document.addEventListener('keydown',function(e){
 if(e.key==='Escape'&&RIT9.pop){e.preventDefault(); e.stopPropagation(); rit9PopShut();}},true);
/* THE NAME IS A PRACTICE FROM THE LIBRARY, NOT FREE TEXT. A ritual on the
   record is a list of practice steps (PR_PLAN_KEYS, engine/practice.js:
   there is no name field to put free words in), and the practice is what
   carries the how, the minutes and the tier that paces it. So the field
   offers the library for the picked kind, at the tier ritFor allows, and a
   name that is not one of them is refused by name through status() before
   anything is written, rule 3. Asked in BUILD_STATUS row 12. */
function rit9Add(){
 var P=RIT9.pop, st=ritRead(), today=ritToday0();
 if(!P.on.length){status('Pick at least one day. Nothing was added.','fail'); return false;}
 var on=P.on.length===7?null:P.on.slice().sort(), W={on:on, at:P.at||'', rep:RIT9_REP};
 if(P.kind==='aff')return ritSchedSet('aff','aff',W,null,'Added. Affirmations');
 var want=String(P.nm||'').trim().toLowerCase();
 var p=rit9Fit(st,P.held).filter(function(x){return x.nm.toLowerCase()===want&&rit9KindOfStep(x.k)===P.kind;})[0];
 if(!p){status(want?'"'+String(P.nm).trim()+'" is not in the library for '+rit9Kind(P.kind).nm.toLowerCase()+'. Pick one from the list. Nothing was added.'
   :'Pick a practice from the list. Nothing was added.','fail'); return false;}
 var tm=Math.round(+P.tm||0);
 if(P.tm&&!(tm>=1&&tm<=240)){status('How long is a number of minutes from 1 to 240. Nothing was added.','fail'); return false;}
 if(!ritAtCheck(W))return false;
 if(P.edit)return rit9SaveEdit(P,p,on,tm);
 var S=ritWhenSpan(W,today), seat=st.r.unread?'':st.c.band;
 var ok=ritStartPlan({steps:[p.k], band:seat, track:p.track, tags:seat?[seat]:null, at:W.at||null, tm:tm||null,
  where:String(P.where||'').trim(), on:on, days:S.days, fromDay:S.from, join:true, rel:P.rel, jr:p.k==='listen'?P.jr:''},
  'Added. '+p.nm+', '+ritWhenSay(W,S.from,today)+'.');
 if(ok)RIT9.pick='k:'+p.k;
 return ok;}

/* EDIT IS THE SAME POP-UP, FILLED IN. A block's pop-up still carries Edit
   (ritSashSheet, ui/ritcal.js), and it opened the ritual in the old builder
   (ritEditOpen). The builder is this pop-up now, so Edit opens it holding
   the ritual's practice, days, time, minutes and place, and Save writes them
   onto that plan, ritSaveEdit's rules: today's entry follows only while it is
   set and not done, and the days it ran stay its history. */
function rit9EditOpen(id){
 var p=ritPlans().filter(function(x){return x.id===id;})[0]; if(!p)return;
 var pr=ritPr(p.steps[0])||{};
 rit9PopOpen({edit:id, held:p.steps[0], kind:rit9KindOfStep(p.steps[0]), nm:pr.nm||'', on:p.on?p.on.slice():[0,1,2,3,4,5,6],
  at:p.at||'', tm:p.tm?String(p.tm):'', where:p.where||'', jr:p.jr||''});}
function rit9SaveEdit(P,pr,on,tm){
 var id=P.edit, today=ritToday0(), steps=[pr.k];
 return ritWrite(function(plans){
  var p=plans.filter(function(x){return x.id===id;})[0]; if(!p)throw new Error('gone');
  var e=ritEntryFor(p,today);
  if(pr.k==='listen'&&P.jr)p.jr=P.jr; else delete p.jr;
  p.steps=steps; p.on=on; p.at=P.at||null; p.tm=tm||null; p.where=String(P.where||'').trim();
  if(e&&!ritIsDone(e.x)){e.x.steps=steps; e.x.min=ritMin(steps); e.x.where=p.where;}
  return plans;},'Saved. '+pr.nm+'.');}

/* ---------------- one paint, three columns ---------------- */
/* A CALLER THAT OPENED THE OLD BUILDER OPENS THE POP-UP. Two routes still
   arrive with something to build: a finished release (ritOpen with its log,
   ui/release.js), and a practice picked on the Avatar page (ritOpen, then
   RIT.sel). Both used to land in the always open builder; the builder is
   the New ritual pop-up now, so it opens on arrival with what they brought:
   the release's kind and what it worked, or the practice by name. Read once
   and cleared, so a repaint never reopens a pop-up a person closed. */
function rit9Arrive(){
 if(RIT.edit){var eid=RIT.edit; RIT.edit=null; RIT.sel={}; RIT.order=[]; rit9EditOpen(eid); return;}
 var picked=ritDraft();
 if(RIT.add&&RIT.from&&RIT.from.length){
  var from=RIT.from.map(function(x){return x&&(x.name||x.nm||x.k);}).filter(Boolean);
  /* THE RITUAL KEEPS THE PLACE ITS RELEASE WORKED, 19 December, the site
     audit. The release's log carries each place by index (RUN.log, node,
     ui/release.js) and only the names reached the pop-up, so the ritual it
     opened was written with rel null: on the record it had no tie to the
     release at all, and the Releases row for that place never showed it on
     the week. The first place the run worked is the one it keeps, the
     field a release schedule already writes (ritStartFor). */
  var rel=RIT.from.map(function(x){return x&&x.node;}).filter(function(n){return typeof n==='number'&&!!BY[n];})[0];
  RIT.add=false; RIT.from=null;
  rit9PopOpen({kind:'rel', from:from, rel:rel==null?null:rel}); return;}
 if(picked.length){
  var p=ritPr(picked[0]); RIT.sel={}; RIT.order=[]; RIT.all=false;
  if(p)rit9PopOpen({kind:rit9KindOfStep(p.k), nm:p.nm});}}
function rit9Render(st){
 var h=document.getElementById('rit'), left=document.getElementById('flowleft'), side=document.getElementById('flowside');
 rit9Css();
 ['flowhd','flownewhd'].forEach(function(id){var x=document.getElementById(id); if(x)x.innerHTML='';});
 if(h)h.innerHTML=rit9CentreHtml(st);
 if(left)left.innerHTML=rit9LeftHtml(st);
 if(side)side.innerHTML=rit9RightHtml(st);
 [h,left,side].forEach(function(x){if(x)x.onclick=rit9Click;});
 rit9Room(st);
 if(RIT9.pop&&document.getElementById('rit9pop'))rit9PopPaint();
 else if(!RIT9.pop)rit9Arrive();}
/* where the rail is under the page and not beside it, the press brings it up */
function rit9SumShow(){
 var x=document.querySelector('#flowside .r9-sum'); if(!x)return;
 var r=x.getBoundingClientRect(); if(r.top>=0&&r.top<innerHeight-60)return;
 x.scrollIntoView({block:'center'});
 var b=x.querySelector('.r9-open'); if(b)try{b.focus({preventScroll:true});}catch(e){}}
function rit9Click(ev){
 var b=ev.target.closest&&ev.target.closest('[data-act]'); if(!b||b.disabled)return;
 var a=b.getAttribute('data-act'), id=b.getAttribute('data-id'), st;
 switch(a){
  case 'wk': {var w=+b.getAttribute('data-d'); RIT.wk=w?RIT.wk+w:0; ritRender(); return;}
  case 'r9-new': rit9PopOpen(); return;
  case 'r9-qgo': questPickGo(id); ritRender(); return;
  case 'r9-quest': setTab(TAB.INTAKE); avSub('quest'); return;
  case 'r9-morn': mornOpen(); return;
  case 'timer': ritTimer(id); return;
  case 'r9-lib': rit9PopOpen({kind:id}); return;
  case 'r9-pick': RIT9.pick=id; ritRender(); rit9SumShow(); return;
  case 'aff-set': ritBankOpen({t:'aff'}); return;
  /* the law is pinned on the press, so its third answer does not swap the
     pop-up to the next law, ritWire's own rule for the same press */
  case 'law-open': ritBankOpen({t:'law', li:+b.getAttribute('data-wlaw'), W:{}}); return;
  case 'r9-bank': {var bx=(RIT.sug||[])[+id]; if(bx)ritBankOpen({t:'sug', x:bx}); return;}
  case 'r9-open': rit9Open(); return;
  case 'r9-refine': rqRitual(id); return;
  case 'r9-jr': medFromRitual(id); return;
  case 'r9-sugadd': {var sx=(RIT.sug||[])[+id]; if(!sx)return;
   if(ritBankAdd(sx,ritWhen0()))RIT9.pick='k:'+sx.k; ritRender(); return;}
  case 'r9-chal': {if(b.getAttribute('aria-pressed')==='true'){RIT9.pick=id; ritRender(); return;}
   var c=rit9Chal(ritRead()).filter(function(x){return 'c:'+x.id===id;})[0]; if(!c)return;
   /* THE + TAKES IT ON FIRST, 19 December, the site audit. These are
      Compass stations, and a day on one is marked only once it is open
      and taken on (chalMarkRefusal, engine/achieve.js), so a + that only
      put it on the week set days the kept press would then refuse. A shut
      station is refused by name and nothing is added; one nobody took on
      is taken on through the Compass's own writer, and a refused save
      stops here with that writer's own line. */
   var rid='ch:'+c.id, why=(typeof chalMarkRefusal==='function')?chalMarkRefusal(CURP,rid,{cq:(typeof achCqNow==='function')?achCqNow():null}):null;
   if(why==='locked'){status(ritChalShut(c.id)+'. Nothing was added.','fail'); return;}
   if(why==='off'&&(typeof chalEnrolSave!=='function'||!chalEnrolSave(rid,'enrol')))return;
   if(ritSchedSet('ch:'+c.id,'chal',{on:null, at:'', rep:RIT9_REP},null,'Added. '+c.nm))RIT9.pick=id; ritRender(); return;}
  case 'r9-rel': {st=ritRead(); var n=BY[+id]; if(!n)return;
   var run=st.act.filter(function(p){return p.rel===n.i;})[0];
   if(run){RIT9.pick='k:'+ritKey(run.steps); ritRender(); return;}
   ritStartFor({seat:n.b, n:n},RIT9_REP); return;}
  case 'miss-why': ritBankOpen({t:'chal', id:id, at:'why'}); return;
  case 'r9-stop': rit9PastStop(id); return;
  case 'r9-saved': {var s1=ritMore().save[+id];
   if(s1)ritBankOpen({t:'sug', x:{k:s1.k, p:ritPr(s1.k), seats:s1.b?[s1.b]:[], why:[], rel:s1.rel==null?null:s1.rel}}); return;}
  case 'sv-add': if(ritSavedStart(+id))ritRender(); return;
  case 'sug-all': if(ritSugAll())ritRender(); return;
  case 'r9-kept': {st=ritRead(); var P=rit9Picked(st); if(!P)return;
   if(P.t==='plan')ritLog(P.p.id);
   else if(P.t==='chal')ritChalMark(P.c.id);
   else if(P.t==='aff')ritDayMark('said','aff');
   return;}
  default: return;}}

/* ---------------- the look ----------------
   Every length is read off the comp at 1440 and set against the frame's own
   unit, --f-u (shell/head.html, the 300 / 760 / 300 frame scaled from 1440),
   so the page grows with the window the way the frame does. Each var()
   carries the comp's own pixel value as its fallback, for a build where the
   frame tokens have not landed yet. */
function rit9Css(){
 if(document.getElementById('rit9css'))return;
 var u='var(--f-u,1px)';
 var s=document.createElement('style'); s.id='rit9css';
 s.textContent=[
  '@media (min-width:1181px){body.tab-ritual .mid{grid-template-columns:var(--f-l,300px) minmax(0,1fr) var(--f-r,300px)}',
  ' body.lshut.tab-ritual .mid{grid-template-columns:58px minmax(0,1fr) var(--f-r,300px)}',
  ' body.rshut.tab-ritual .mid{grid-template-columns:var(--f-l,300px) minmax(0,1fr) 58px}}',
  'body.tab-ritual #flownewhd,body.tab-ritual #flowhd{display:none}',
  /* the comp's three columns are the page: the left rail flat on the page
     with no card, the centre the room itself and the right rail one card,
     Accountability. So the panels the shell draws around every column step
     back on this tab, and the Insight sections the right panel keeps on
     other Flow pages are not drawn here, the comp's right rail being the
     one card. */
  'body.tab-ritual #lpanel,body.tab-ritual #rpanel,body.tab-ritual #stage{background:transparent;border-color:transparent;box-shadow:none;padding:0}',
  'body.tab-ritual #rpanel>[data-sec="you"]{display:none!important}',
  'body.tab-ritual #rpanel,body.tab-ritual #flowrail{display:flex;flex-direction:column}',
  /* THE CARD GROWS WITH WHAT IT HOLDS AND THE RAIL SCROLLS. This was flex
     1 1 auto under min-height 0 with the card at height 100%, which fits at
     1440 by 900 and nowhere shorter: with the frame scaled (rule 272) a 2000
     by 1014 window drew the card's border at the rail's foot while Kept
     today ran 50 pixels past it, outside the card, cut by the window. The
     card is at least the rail's height, as the comp draws it, and taller
     when its content is, and #rpanel (overflow auto) scrolls it whole.
     #rpanel itself grows to fill #rcol: it is 0 1 auto there, sized by its
     content, so a card shorter than the rail stopped short of the foot. */
  'body.tab-ritual #rpanel{flex:1 1 auto;min-height:0}',
  'body.tab-ritual #flowrail,body.tab-ritual #flowside{flex:1 0 auto;display:flex;flex-direction:column}',
  'body.tab-ritual #flowside>.r9-right{flex:1 0 auto;min-height:0}',
  'body.tab-ritual #rit{inset:0;padding:0;overflow:hidden}',
  /* the left rail: flat on the page, no card, rows of 46 */
  '.r9-left{display:flex;flex-direction:column;padding:0 calc(4*'+u+')}',
  '.r9-leg{font-size:calc(11*'+u+');font-weight:600;color:var(--dim);margin:calc(20*'+u+') 0 calc(4*'+u+');letter-spacing:0}',
  '.r9-cq{display:flex;align-items:center;justify-content:space-between;min-height:calc(46*'+u+');border-bottom:1px solid var(--edge)}',
  '.r9-cqgo{width:100%;padding:0;border-width:0 0 1px;background:none;font:inherit;color:inherit;text-align:left;cursor:pointer}','.r9-cqgo:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}',
  '.r9-cqk{font-size:calc(11*'+u+');font-weight:600;color:var(--dim)}',
  '.r9-cqv{font-size:calc(15*'+u+');font-weight:600;color:var(--accent)}',
  '.r9-new{display:flex;align-items:center;gap:calc(12*'+u+');min-height:44px;margin:calc(12*'+u+') 0 calc(4*'+u+');padding:0 calc(4*'+u+');background:none;border:0;color:var(--ink);font:inherit;font-size:calc(15*'+u+');font-weight:500;cursor:pointer;border-radius:12px}',
  '.r9-newc{display:grid;place-items:center;width:calc(30*'+u+');height:calc(30*'+u+');min-width:30px;min-height:30px;border-radius:50%;background:#1B1714;color:#fff}',
  '.r9-newc svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2}',
  '.r9-new:hover .r9-newc,.r9-new:focus-visible .r9-newc{background:#000}',
  '.r9-sec{display:flex;flex-direction:column}',
  /* LIBRARY STAYS ON SHOW, rule 281: a person with more rituals than the
     comp's two pushed Library off the bottom of the rail. The three lists
     scroll in their own box and fade at the foot; Library sits under them. */
  '.r9-left{flex:1 1 auto;min-height:0;box-sizing:border-box}',
  /* the band's own height, the frame's tokens (shell/head.html), so the
     three lists know where the rail ends */
  'body.tab-ritual #flownew,body.tab-ritual #flowleft{flex:0 0 auto;height:calc(100vh - var(--f-hd) - var(--f-top) - var(--f-foot) - 2px);min-height:0;display:flex;flex-direction:column}',
  '.r9-mid{flex:1 1 auto;min-height:0;overflow-y:auto;scrollbar-width:none;-webkit-mask:linear-gradient(#000 calc(100% - 28px),transparent);mask:linear-gradient(#000 calc(100% - 28px),transparent);padding-bottom:12px}',
  '.r9-mid::-webkit-scrollbar{display:none}',
  '.r9-plx{flex:0 0 auto;display:block;width:44px;height:44px}',
  '.r9-row{display:flex;align-items:center;gap:calc(8*'+u+');min-height:calc(46*'+u+')}',
  '.r9-rowb,.r9-lib{display:flex;align-items:center;gap:calc(10*'+u+');flex:1;min-width:0;min-height:44px;padding:0 calc(4*'+u+');background:none;border:0;border-radius:10px;color:var(--ink);font:inherit;text-align:left;cursor:pointer}',
  '.r9-lib{width:100%}',
  '.r9-why{min-height:44px;padding:0 calc(10*'+u+');border:1px solid var(--edge);border-radius:22px;background:none;color:var(--ink);font:inherit;font-size:calc(13*'+u+');cursor:pointer}',
  '.r9-back{display:flex;align-items:center;gap:calc(10*'+u+');width:100%;min-height:44px;padding:0 calc(4*'+u+');background:none;border:0;border-radius:10px;color:var(--dim);font:inherit;text-align:left;cursor:pointer}',
  '.r9-rowb:hover,.r9-lib:hover,.r9-rowb:focus-visible,.r9-lib:focus-visible{background:var(--panel-2)}',
  '.r9-sw{flex:0 0 auto;width:calc(14*'+u+');height:calc(14*'+u+');min-width:12px;min-height:12px;border-radius:4px;background:var(--c)}',
  '.r9-rnm{flex:1;min-width:0;font-size:calc(13*'+u+');font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
  '.r9-mn{font-size:calc(13*'+u+');color:var(--dim)}',
  '.r9-pl{flex:0 0 auto;display:grid;place-items:center;width:44px;height:44px;padding:0;background:none;border:0;cursor:pointer;color:var(--c)}',
  '.r9-pl svg{width:calc(26*'+u+');height:calc(26*'+u+');min-width:24px;min-height:24px;padding:5px;box-sizing:border-box;border-radius:50%;background:color-mix(in srgb,var(--c) 14%,transparent);fill:none;stroke:currentColor;stroke-width:2.2}',
  '.r9-pl[aria-pressed="true"] svg{background:var(--c);stroke:#fff}',
  '.r9-lawb{flex:0 0 auto;display:grid;place-items:center;width:calc(22*'+u+');height:calc(22*'+u+');min-width:20px;min-height:20px;margin-left:calc(4*'+u+')}',
  '.r9-lawb svg{width:100%;height:100%}',
  '.r9-law .r9-rowb{padding-left:0}',
  '.r9-law.r9-lit .r9-rnm{font-weight:600}',
  '.r9-cnt{font-size:calc(11*'+u+');font-weight:600;padding:2px 8px;border-radius:999px;background:var(--panel-2);color:var(--dim)}',
  '.r9-chev{width:16px;height:16px;fill:none;stroke:var(--dim);stroke-width:2}',
  '.r9-sec:last-child>.r9-leg{border-bottom:1px solid var(--edge);padding-bottom:calc(10*'+u+')}',
  /* the centre: the room, then challenges, then the week */
  '.r9-cc{position:relative;flex:1;min-height:100%;border-radius:calc(20*'+u+');overflow:hidden;background:#2B363B;color:#fff}',
  '.r9-room{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}',
  '.r9-in{position:relative;height:100%;box-sizing:border-box;overflow-y:auto;padding:calc(20*'+u+') calc(24*'+u+') calc(24*'+u+');display:flex;flex-direction:column}',
  '.r9-legd{color:rgba(255,255,255,.72);margin-top:0;padding-bottom:calc(10*'+u+');border-bottom:1px solid rgba(255,255,255,.14)}',
  '.r9-tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:calc(10*'+u+');margin-top:calc(12*'+u+')}',
  '.r9-tile{display:flex;flex-direction:column;align-items:stretch;gap:calc(2*'+u+');padding:calc(12*'+u+') calc(14*'+u+') calc(14*'+u+');border:0;border-radius:calc(10*'+u+');background:var(--c);color:#1B1714;font:inherit;text-align:left;cursor:pointer}',
  '.r9-tile:focus-visible{outline:2px solid #fff;outline-offset:2px}',
  '.r9-tnm{font-size:calc(15*'+u+');font-weight:700}',
  '.r9-tsub{font-size:calc(13*'+u+');font-weight:500;opacity:.85}',
  '.r9-trk{display:flex;margin-top:calc(10*'+u+');padding:2px;border-radius:999px;background:rgba(255,255,255,.38);min-height:calc(26*'+u+')}',
  '.r9-seg{position:relative;flex:1;display:grid;place-items:center;border-radius:999px;overflow:hidden;font-size:calc(11*'+u+');font-weight:600}',
  '.r9-seg>i{position:absolute;left:0;top:0;bottom:0;width:var(--w);background:rgba(255,255,255,.72)}',
  '.r9-seg.r9-on{background:rgba(255,255,255,.55)}',
  '.r9-seg.r9-on>i{background:#fff}',
  '.r9-seg>span{position:relative}',
  '.r9-wh{display:flex;align-items:center;gap:calc(10*'+u+');padding:calc(16*'+u+') 0 calc(14*'+u+');flex-wrap:wrap}',
  /* the comp's arrow is a white disc of 30, and a press of 30 is under the
     tap floor: the button is 44 and clear, and the disc is drawn inside it */
  '.r9-arw{display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:none;color:#1B1714;cursor:pointer;position:relative}',
  '.r9-arw::before{content:"";position:absolute;width:calc(30*'+u+');height:calc(30*'+u+');min-width:30px;min-height:30px;border-radius:50%;background:#fff}',
  '.r9-arw svg{position:relative;width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.2}',
  '.r9-arw::before{transition:background-color var(--t-micro) var(--ease-out)}',
  '.r9-tile{transition:filter var(--t-micro) var(--ease-out)}',
  '@media (hover:hover){.r9-arw:not(:disabled):hover::before{background:#E7E4DF}.r9-tile:hover{filter:brightness(1.05)}}',
  '.r9-arw:disabled{opacity:.35;cursor:default}',
  '.r9-date{margin:0;font-size:calc(20*'+u+');font-weight:500;color:#fff}',
  '.r9-key{margin-left:auto;display:flex;flex-wrap:wrap;gap:calc(14*'+u+');font-size:calc(12*'+u+');font-weight:500;color:#C5CED2}',
  '.r9-k{display:inline-flex;align-items:center;gap:6px}',
  '.r9-k>i{width:10px;height:10px;border-radius:3px;background:var(--c)}',
  '.r9-k>i.r9-ktri{background:linear-gradient(90deg,#5EBBDB 0 33%,#52D7A4 33% 66%,#3DBB8C 66%)}',
  '.r9-grid{display:grid;grid-template-columns:calc(44*'+u+') repeat(7,minmax(0,1fr));column-gap:4px;align-items:stretch}',
  '.r9-gh{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;min-height:calc(46*'+u+');padding-bottom:4px;border-radius:10px 10px 0 0}',
  '.r9-dn{font-size:calc(11*'+u+');font-weight:600;color:#9AA6AB}',
  '.r9-dd{font-size:calc(17*'+u+');color:#fff;padding:0 6px;border-radius:999px;line-height:1.3}',
  '.r9-dh.r9-now{background:rgba(255,255,255,.06)}',
  '.r9-dh.r9-now .r9-dd{background:#fff;color:#1B1714}',
  '.r9-tl{font-size:calc(11*'+u+');font-weight:600;color:#9AA6AB;padding:calc(8*'+u+') 0;border-top:1px solid rgba(255,255,255,.10)}',
  '.r9-cell{display:flex;flex-direction:column;gap:4px;padding:calc(6*'+u+') 2px;border-top:1px solid rgba(255,255,255,.10);min-width:0}',
  '.r9-cell.r9-now{background:rgba(255,255,255,.06)}',
  '.r9-bk{min-height:44px;padding:3px 7px;border:0;border-radius:8px;background:var(--c);color:#fff;font:inherit;font-size:calc(12*'+u+');font-weight:600;text-align:left;cursor:pointer;overflow:hidden;text-overflow:ellipsis;overflow-wrap:anywhere}',
  '.r9-bk:focus-visible{outline:2px solid #fff;outline-offset:1px}',
  '.r9-bk.r9-miss{background:transparent;box-shadow:inset 0 0 0 1.5px var(--c);color:#fff;border:0;background-image:none;outline-offset:1px;opacity:.85}',
  '.r9-bk.r9-ahead{opacity:.82}',
  '.r9-empty{margin:calc(16*'+u+') 0 0;font-size:calc(13*'+u+');color:#C5CED2}',
  /* THE PHONE, night QA 21 December. Three tiles side by side left each Level pill 27 pixels
     and broke "Level 1" in two, and seven day columns of 35 left a block's name one letter
     group to a line. The tiles stack one to a row, and the week keeps a readable column
     (64 pixels a day) and scrolls sideways inside its own frame. */
  '@media (max-width:720px){.r9-tiles{grid-template-columns:minmax(0,1fr)}',
  ' .r9-seg{white-space:nowrap;font-size:12px}',
  /* five pills in a 390 row came to 59.8 each; a pixel each side of the track keeps them 60 */
  ' .r9-trk{padding-left:1px;padding-right:1px}',
  ' .r9-grid{grid-template-columns:44px repeat(7,minmax(88px,1fr));overflow-x:auto;-webkit-overflow-scrolling:touch}',
  /* a day was 64 wide and left 50 for a name, so "Visualisation" and
     "Meditation" broke in the middle of the word. The week already scrolls
     sideways here, so a day is wide enough for the longest word in the
     library, 88 since the week's words went to 12; a longer word of the person's own still breaks rather than spill */
  ' .r9-bk{overflow-wrap:break-word;padding:3px 5px}}',
  /* the right rail: one card, Accountability */
  /* THE CARD IS SCALED BY THE HEIGHT'S FACTOR WHERE THE HEIGHT IS SHORTER.
     The comp's card fills the rail top to foot at 1440 by 900, and the rail
     is a height: at 2000 by 1014 the width's factor (1.389) made the card
     about 950 tall in a rail of 859. --f-v is the shell's own answer for
     vertical lengths (shell/head.html), the same factor held under the
     window's height ratio, so the card reads it as its unit and fits the
     rail it was drawn to fill; at 1440 by 900 both are 1 and nothing moves.
     The width is the frame's --f-r and is not set from inside. */
  '.r9-right{--f-u:var(--f-v,1px);display:flex;flex-direction:column;min-height:100%;box-sizing:border-box;border-radius:calc(20*'+u+');background:linear-gradient(180deg,#EEF1F2,#DDE6EA);box-shadow:inset 0 0 0 1.5px #B0C8D6;color:#1B1714}',
  '.r9-rt{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:calc(20*'+u+') calc(24*'+u+') 0}',
  '.r9-rtt{margin:0;font-size:calc(20*'+u+');font-weight:500}',
  'body.tab-ritual .sum-hello.r9-seaq{display:inline-flex;align-items:center;justify-content:center;width:44px;min-width:44px;height:44px;min-height:44px;box-sizing:border-box;padding:0;margin:0 -7px 0 0;border:7px solid transparent;background-clip:padding-box;border-radius:50%;background:#1B1714;color:#fff;cursor:pointer}',
  '.r9-rs{display:flex;flex-direction:column;gap:calc(14*'+u+');flex:1;padding:calc(18*'+u+') calc(24*'+u+') calc(24*'+u+')}',
  '.r9-rs>.r9-leg{margin:0}',
  '.r9-acs{display:grid;grid-template-columns:1fr 1fr;gap:calc(10*'+u+')}',
  '.r9-ac{display:flex;flex-direction:column;gap:2px;padding:calc(12*'+u+') calc(14*'+u+');border-radius:calc(14*'+u+');background:#fff;color:#1B1714}',
  '.r9-acn{display:flex;align-items:baseline;gap:6px}',
  '.r9-acn svg{width:16px;height:16px;fill:none;stroke:var(--accent);stroke-width:2;align-self:center}',
  '.r9-acn b{font-size:calc(20*'+u+');font-weight:500}',
  '.r9-acn small{font-size:calc(13*'+u+')}',
  '.r9-acl{font-size:calc(11*'+u+');font-weight:600;color:var(--dim)}',
  '.r9-sep{border:0;border-top:1px solid rgba(27,23,20,.12);margin:0;width:100%}',
  '.r9-bxs{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:5px}',
  '.r9-bx{aspect-ratio:1;border-radius:5px;background:#1B1714}',
  '.r9-bx-miss,.r9-bx-plan{background:#fff;box-shadow:inset 0 0 0 1.3px #A79F98}',
  '.r9-bxnow{box-shadow:0 0 0 2px #fff,0 0 0 3.5px #2F6E92}',
  '.r9-sum{display:flex;flex-direction:column;gap:calc(8*'+u+')}',
  '.r9-sk{display:flex;align-items:center;gap:8px;font-size:calc(13*'+u+');font-weight:500}',
  '.r9-sk>span{color:color-mix(in srgb,var(--c) 70%,#1B1714)}',
  '.r9-snr{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}',
  '.r9-open{display:inline;min-height:44px;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}',
  '.r9-open:hover,.r9-open:focus-visible{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px}',
  '.r9-snm{margin:0;font-size:calc(28*'+u+');font-weight:500;line-height:1.15}',
  '.r9-sl{margin:0;font-size:calc(15*'+u+');line-height:1.45}',
  '.r9-kvs{display:grid;grid-template-columns:calc(76*'+u+') 1fr;row-gap:calc(6*'+u+');padding:calc(10*'+u+') 0;border-top:1px solid rgba(27,23,20,.12);border-bottom:1px solid rgba(27,23,20,.12);font-size:calc(13*'+u+')}',
  '.r9-kvs:empty{display:none}',
  '.r9-kk{color:var(--dim);font-size:calc(11*'+u+');font-weight:600;align-self:center}',
  '.r9-how summary::after{content:"\\00a0+";color:var(--dim)}','.r9-how[open] summary::after{content:"\\00a0\\2212"}','.r9-how summary{cursor:pointer;font-size:calc(11*'+u+');font-weight:600;color:var(--dim);min-height:44px;display:flex;align-items:center}',
  '.r9-how p{margin:0;font-size:calc(13*'+u+');line-height:1.5}',
  '.r9-right .rv-tmr{justify-content:center;margin:auto 0 calc(10*'+u+');width:100%}',
  '.r9-right .rv-tmr+.r9-kept{margin-top:0}',
  '.r9-kept{margin-top:auto;display:flex;align-items:center;justify-content:center;gap:8px;min-height:calc(48*'+u+');border:0;border-radius:12px;background:#1B1714;color:#fff;font:inherit;font-size:calc(16*'+u+');font-weight:600;cursor:pointer}',
  '.r9-kept svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.4}',
  /* KEPT IS THE SOLID BLACK, rule 281: the comp draws The Plain Word, kept
     today, with the black button. Not yet kept is the outline. */
  '.r9-kept:not(.r9-kon){background:transparent;color:#1B1714;box-shadow:inset 0 0 0 1.5px #1B1714}',
  '.r9-kept:disabled{opacity:.4;cursor:default}',
  '.r9-sume{color:var(--dim)}',
  /* the pop-up */
  '#rit9pop .r9-scrim{position:fixed;inset:0;z-index:9000;display:grid;place-items:center;background:rgba(27,23,20,.32)}',
  '.r9-pop{width:min(520px,calc(100vw - 32px));box-sizing:border-box;display:flex;flex-direction:column;gap:16px;padding:26px 28px 24px;border-radius:20px;background:#fff;color:#1B1714;box-shadow:0 24px 60px rgba(27,23,20,.22)}',
  '.r9-ph{display:flex;align-items:center;justify-content:space-between}',
  '.r9-ph h3{margin:0;font-size:28px;font-weight:500}',
  '.r9-x{display:grid;place-items:center;width:44px;height:44px;margin:-7px;padding:0;border:0;background:none;color:#1B1714;cursor:pointer;border-radius:50%}',
  '.r9-x svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2}',
  '.r9-x:hover,.r9-x:focus-visible{background:var(--panel)}',
  '.rit-from{margin:-6px 0 0;font-size:13px;color:#6F675F}',
  '.r9-f{display:flex;flex-direction:column;gap:6px;min-width:0}',
  '.r9-f>.r9-leg{margin:0;color:#6F675F}',
  '.r9-f input,.r9-f select{height:44px;box-sizing:border-box;padding:0 12px;border:1px solid #D3CFCA;border-radius:10px;background:#fff;color:#1B1714;font:inherit;font-size:14px;width:100%}',
  '.r9-nmr{display:flex;gap:8px;align-items:center}',
  '.r9-nmr .aff-door{flex:0 0 auto;min-height:44px}',
  '.r9-f input:disabled{background:#F4F2F0;color:#6F675F}',
  '.r9-chips{display:flex;flex-wrap:wrap;gap:8px}',
  '.r9-chip{min-height:34px;padding:0 14px;border-radius:999px;border:1px solid #D3CFCA;background:#fff;color:#1B1714;font:inherit;font-size:13px;font-weight:500;cursor:pointer;position:relative}',
  '.r9-chip::after,.r9-day::after{content:"";position:absolute;inset:-5px -2px}',
  '.r9-chip.r9-on{background:var(--c);border-color:var(--c);color:#fff}',
  /* padded by the day's own reach (::after, -2px a side), or the last day's
     press overhangs the row by a pixel and the row scrolls */
  '.r9-days{display:flex;justify-content:space-between;gap:6px;padding:0 2px}',
  '.r9-day{width:40px;height:40px;border-radius:50%;border:1px solid #D3CFCA;background:#fff;color:#1B1714;font:inherit;font-size:13px;font-weight:600;cursor:pointer;position:relative}',
  '.r9-day.r9-on{background:#1B1714;border-color:#1B1714;color:#fff}',
  '.r9-two{display:grid;grid-template-columns:1fr 1fr;gap:12px}',
  '.r9-pa{display:flex;justify-content:flex-end;gap:10px;margin-top:4px}',
  '.r9-ghost,.r9-add{display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:0 20px;border-radius:12px;font:inherit;font-size:15px;font-weight:600;cursor:pointer}',
  '.r9-ghost{background:#fff;border:1px solid #D3CFCA;color:#1B1714}',
  '.r9-add{background:#1B1714;border:0;color:#fff}',
  '.r9-add svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.2}'
 ].join('\n');
 /* THE RAILS AT 1920, 20 December (the block "THE RAILS AND THE HEADER AT 1920" in shell/head.html says why): every font
    size this sheet draws in a rail is written again as its own size times --tk, the type factor, scoped to the two rails so the
    room in the middle keeps its own. Read off the rules above, so a size changed there is followed here. */
 var tk=[], re=/(?<=^|[{}])\s*([^{}@][^{}]*)\{([^{}]*?font-size:calc\(([\d.]+)\*var\(--f-u,1px\)\)[^{}]*)\}/g, mm;
 while((mm=re.exec(s.textContent))){
  var sels=mm[1].split(',').map(function(x){x=x.trim(); var lead=/^((?:body[^\s>+~]*\s+)*)(.*)$/.exec(x); return lead[1]+':is(#lpanel,#rpanel) '+lead[2];}).join(',');
  tk.push(sels+'{font-size:calc('+mm[3]+'*var(--f-u,1px)*var(--tk,1))'+(/font-size:[^;}]*!important/.test(mm[2])?'!important':'')+'}');}
 s.textContent+='\n'+tk.join('\n');
 document.head.appendChild(s);}
