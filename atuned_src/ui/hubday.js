/* ============================================================
   CQ READS THE DAY, 25 December. The owner: "CQ should also be able to do a
   daily summary." Then: "when I say summary, I'm asking about the type of
   summary that is in the summary section", "different perspectives of how you
   can see yourself through your system", and "Only when you ask."

   WHY THIS EXISTS. "Daily summary" reached the first two lines of a day
   summary the Summary page stopped drawing on 27 November, so CQ read a page
   nobody can open. It reads the Summary as it stands now, a view at a time:
   mind, body, energy, spirit, in the page's own order.

   IT COMPOSES NOTHING ABOUT A PERSON. Every view is a sentence off sumLead,
   sumStoryParts or the Energetics bars, so CQ and the page cannot disagree.
   A view the record does not hold is not said. What they did today is one
   closing sentence, and the next step is the one the app already names.

   ONLY WHEN ASKED. Nothing here runs on a clock, a page or a release.

   SPOKEN, NEVER DRAWN, and the page does not move. His ruling the same day:
   no text ever pops up on the CQ screen. Each view says where to look.

   NEXT, MORE AND STOP ARE HEARD ONLY WHILE CQ'S LAST LINE WAS A VIEW. Any
   other line or any talk in between ends it, so a "yes" said to something
   else is never taken as "read me the next one".
   ============================================================ */
var HDAY=null, HDAY_MS=5*60*1000;
var HDAY_ASK=' Next, more, or stop?';
/* the views the record holds, each {k, nm, say, more, look} */
function hdayViews(r){
 var P=sumTalkParas(r), lead=sumLead(r).map(function(x){return sumTalkTidy(sumPlain(String(x).replace(/<span class="s-un">[^<]*<\/span>/g,'')));});
 var out=[], k=sumStackRead(true), stack=(k.roots.length||k.doms.length||k.arcs.length)?sumTalkStack(true):'';
 /* the three parts under the name on that page, read off the bar it draws */
 var bar=formulaBarHtml(formulaRead(r)), parts=[], rx=/data-k="(\w+)"[\s\S]*?<b>([^<]*)<\/b>/g, m;
 while((m=rx.exec(bar)))parts.push(m[1]+' '+m[2]);
 if(parts.length===3)out.push({k:'score', nm:'Your score', say:'Of your 100: '+stkSayList(parts)+'.', more:'', look:'The bar is on your Summary page, under Today.'});
 var put=function(key,nm,para,n,look){
  var all=sumTalkSentences(para).map(function(s){return s.trim();}).filter(Boolean); if(!all.length)return;
  out.push({k:key, nm:nm, say:all.slice(0,n).join(' '), more:all.slice(n).join(' '), look:look});};
 var top='It\u2019s on your Summary page.';
 /* two sentences of the page's opening, without its "You may know this one" */
 if(lead.length){var a=sumTalkSentences(lead[0].replace(INS_KNOW,'')).map(function(s){return s.trim();}).filter(Boolean);
  out.push({k:'mind', nm:'Your mind', say:a.slice(0,2).join(' '), more:a.slice(2).concat(lead.slice(1),stack||[]).join(' '), look:top});}
 else if(stack)out.push({k:'mind', nm:'Your mind', say:stack, more:'', look:'It\u2019s on your Summary page, under Energetics.'});
 put('body','Your body',P[1],1,'Your Body page shows where.');
 put('energy','Your energy',P[2],2,top);
 put('spirit','Your spirit',P[0],1,top);
 return out;}
/* shadow weight before today's first finished release and after its last,
   said only when the after is the figure the page prints now */
function hdayChange(r,done){
 if(!done.length)return '';
 var a=done[0].dq0, b=done[done.length-1].dq1; if(typeof a!=='number'||typeof b!=='number')return '';
 var was=fmtPct('dq',a), is=fmtPct('dq',b);
 return was!==is&&is===fmtPct('dq',r.DQ)&&was!==PCT_DASH?'Today your shadow weight went from '+was+' to '+is+'.':'';}
/* what they did today, off the record and nothing else */
function hdayDid(now){
 var today=pracDay(now), on=function(t){return !!t&&pracDay(t)===today;}, said=[];
 var es=((CURP.story&&CURP.story.entries)||[]).filter(function(e){return e&&on(e.t);});
 var rel=rcptOf(CURP.id,false).filter(function(x){return x&&on(x.t)&&!x.halted;}).sort(function(a,b){return Date.parse(a.t)-Date.parse(b.t);});
 if(es.length){
  /* a story of a loss or a safety entry is counted and never quoted */
  var e=es[es.length-1], nm=srcSafe(e.text)||srcAngleLoss(e.text,parseStory(e.text).hits)?'':hubStoryNm(e.text);
  said.push(es.length===1?(nm?'told '+nm:'kept a story'):'kept '+es.length+' stories'+(nm?', the last one '+nm:''));}
 var th=thrRows(CURP.id).filter(function(x){return on(x.t)&&!x.loss&&!thrQuiet(x,now);})[0];
 if(th)said.push('spoke about '+th.p);
 if(rel.length)said.push('finished '+(rel.length===1?'a release':rel.length+' releases'));
 var rit=[]; ritEntries(today).forEach(function(x){
  if(!ritIsDone(x.x)||!x.x.steps)return; var n=ritName(x.x.steps); if(n&&rit.indexOf(n)<0)rit.push(n);});
 if(rit.length)said.push('did '+stkSayList(rit));
 var won=((CURP.achieve&&CURP.achieve.marks)||[]).filter(function(m){return m&&on(m.at);}).map(function(m){
  var x=MARKS.filter(function(q){return 'mark:'+q.k===m.k;})[0]; return x?x.nm:'';}).filter(Boolean);
 var pts=((CURP.progress&&CURP.progress.credits)||[]).concat(progressSettle(CURP,now).credits)
  .reduce(function(n,c){return n+(c&&on(c.at)?c.n:0);},0);
 if(pts)won.push(pts+(pts===1?' point':' points'));
 if(won.length)said.push('earned '+stkSayList(won));
 return {line:said.length?'Today you '+stkSayList(said)+'.':'', rel:rel};}
/* one step, the first the app already asks for: the first turn's, then a
   ritual due, then what is still held, then a story */
var HDAY_FIRST={story:'tell me one true story',release:'release the story you kept',
 act:'pick one small thing to do',do:'do the thing you picked'};
function hdayNext(r,now){
 if(showOnly())return '';
 var f=firstNext(CURP,now), today=ritToday0(), step='';
 if(f)step=HDAY_FIRST[f.k];
 else{
  var due=ritPlans().filter(function(p){var e=ritEntryFor(p,today); return ritActive(p,today)&&ritCovers(p,today)&&!(e&&ritIsDone(e.x));})[0];
  if(due)step='your ritual, '+ritName(due.steps);
  else if(!r.unread&&mornLeft().length)step='release what you still hold';
  else if(!((CURP.story&&CURP.story.entries)||[]).some(function(e){return e&&pracDay(e.t)===today;}))step='tell me one thing that happened';}
 return step?'One thing to do next: '+step+'.':'Nothing else is due today.';}
/* the line for view i, and the place kept for next and more */
function hdayTell(i,head){
 var v=HDAY.views[i], last=i===HDAY.views.length-1;
 var line=[head, v.nm+'.', v.say, v.look, last?HDAY.tail:'', last?(v.more?'Say more, or stop.':''):HDAY_ASK.trim()].filter(Boolean).join(' ');
 HDAY.i=i; HDAY.line=line; HDAY.at=Date.now(); HUB.unseen=true;
 return {say:line,facts:null};}
/* CQ's last line was this reading and nothing has been said since */
function hdayLive(){
 var x=HUB.log[HUB.log.length-1];
 return !!(HDAY&&CURP&&HDAY.pid===CURP.id&&Date.now()-HDAY.at<HDAY_MS&&x&&x.line===hubHush(HDAY.line)
  &&x.after===(SRC_CHAT[SRC_CHAT.length-1]||null));}
function hdayRead(){
 HUB.unseen=true;
 var now=Date.now(), r=computeSeen(), own=showOnly()?'That\u2019s '+hubExName()+'\u2019s record.':'';
 HDAY=null;
 var did=hdayDid(now), next=hdayNext(r,now);
 /* a record with nothing read yet still says what they did today */
 if(!r||r.unread)return {say:[own,'Your Summary has no reading yet.',did.line,next||'Make your own record and tell me one thing that happened.'].filter(Boolean).join(' '),facts:null};
 var views=hdayViews(r), empty=!did.line;
 if(!views.length)return {say:[own,'Your Summary has nothing to read yet.',next].filter(Boolean).join(' '),facts:null};
 HDAY={pid:CURP.id, views:views, tail:[did.line, empty?'':next].filter(Boolean).join(' ')};
 return hdayTell(0,[own,'Your daily summary, one view at a time.',empty?'Nothing new from you today.':'',empty?next:'',hdayChange(r,did.rel)].filter(Boolean).join(' '));}
function hdayMore(k){
 var i=HDAY.i;
 HDAY.views.forEach(function(v,n){if(v.k===(k==='blueprint'?'spirit':k))i=n;});
 var v=HDAY.views[i], last=i===HDAY.views.length-1;
 var line=(v.more||'That\u2019s all your Summary holds there.')+(last?'':' Next, or stop?');
 HDAY.i=i; HDAY.line=line; HDAY.at=Date.now(); HUB.unseen=true;
 return {say:line,facts:null};}
var HDAY_NEXT=/^(?:next(?: one| view| please)?|yes(?: please| next)?|go on|keep going|continue|carry on)$/;
var HDAY_MORE=/^(?:(?:tell me )?more(?: (?:on|about) (?:that|this|it|(?:my |the )?(score|mind|body|energy|spirit|blueprint)))?|(?:say|read) more)$/;
cqPlug({id:'record',
 asks:[{name:'daynext',kind:'read',words:function(t){return HDAY_NEXT.test(t)&&hdayLive()&&HDAY.i<HDAY.views.length-1?{arg:''}:null;}},
  {name:'daymore',kind:'read',words:function(t){var m=HDAY_MORE.exec(t); return m&&hdayLive()?{arg:m[1]||''}:null;}},
  {name:'daystop',kind:'read',words:function(t){return (HUB_NO.test(t)||HUBS_STOP.test(t))&&hdayLive()?{arg:''}:null;}}],
 read:{today:hdayRead,
  daynext:function(){return hdayTell(HDAY.i+1,'');},
  daymore:hdayMore,
  daystop:function(){HDAY=null; HUB.unseen=true; return 'Okay. It\u2019s all on your Summary page.';}}});
