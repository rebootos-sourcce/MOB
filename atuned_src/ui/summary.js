/* lensName is gone. It reduced a whole name to one digit and called that the
   name lens, which is the Expression and only one of six numbers, and it was
   computing it off a first name. numerology.js does the job properly and the
   spiritual block reads that. */

/* ============================================================
   THE SUMMARY.

   Redesigned on the owner's ruling. The app opens here, so this is
   the first screen and the whole reading has to be on it.

   Analytics across the top as a strip of rings. The story on the
   left, in prose, as the instrument would say it out loud. The
   structures on the right, at a glance. The spiritual layer beneath
   as glyphs with no boxes around them. Full numerology under that.

   THREE COLUMNS ON A DESKTOP, ONE SEQUENCE ON A PHONE. The order in
   the document is the order a phone reads: verdict, story,
   structures, spiritual, numbers. The grid puts the middle two side
   by side when there is room and stacks them when there is not, so
   it is one build and not two.

   EVERY PERCENTAGE IS THE SAME OBJECT. An icon, a ring carrying the
   percentage as an arc, and a pill carrying the number. cr() is that
   object and nothing on this surface prints a bare figure.

   NOTHING HERE IS INVENTED. Every sentence in the prose is
   conditional on the value it names existing. A selection is drawn
   as a selection and never given a ring, because a ring is a
   measurement and a blueprint domain is a choice.
   ============================================================ */

/* which span the integrity chart is showing. its own, not the compass's, so
   a person looking at a year here does not change what the compass shows. */
var SUM_SPAN='quarter';

/* ---- the story. three paragraphs, in the instrument's voice. ----

   Spiritual into psychological, psychological into the body, and then what the
   patterns are doing to momentum. The owner asked for this in his words and
   these are the three joints he named.

   Every clause is guarded. A person with no birth data gets two paragraphs and
   a line saying what is missing, rather than a paragraph of hedges. */
/* ============================================================
   "WHAT YOU TOLD IT" IS GONE FROM THIS PAGE. Ruled 3 November, his words:
   "get rid of the text, what you told it." The raw journal block (the
   entries, newest first, and sumWords colouring a matched word by the seat
   it landed in) sat above the Reading and restated in full what the Reading
   already turns into a measurement. It had no caller outside this file
   (sumFull alone built `told` from it), so nothing else on the build reads
   for it. The journal itself is not gone: Story is where a person's own
   words live and are written. This page reads them into the measurement and
   shows the measurement, not the diary entry a second time.
   ============================================================ */
/* A BOLD NAME WEARS ITS OWN FAMILY'S COLOUR. Ruled: "where it's bold text,
   like Witness, Architect, Sage, those bold colours need to relate back to
   their icon colours."

   Measured before: twelve bold names in the reading and every one of them
   computed to plain ink. The mechanism already worked four inches away, in
   sumWords, where a matched word in a story wears its seat. This is that rule
   applied to the block that lacked it, not a new one.

   A name with no family stays plain rather than being given a colour it has
   not earned. The numerology figures are the case: an expression of 1 belongs
   to no seat and no root, so it is not painted. */
function sumB(text,col,tk,tc){
 /* A BOLD NAME CAN CARRY ITS MEANING. Round PO, unpack every symbol. When the
    meaning table has a sentence for the name, the name becomes the product's
    one tooltip carrier, reachable by tap and by keyboard as well as by hover. */
 var say=tk?unpackOf(tk,tc):'';
 var cls=(col?'s-w':'')+(say?(col?' ':'')+'tipu':'');
 return '<b'+(cls?' class="'+cls+'"':'')+(col?' style="--c:'+col+'"':'')
  +(say?' tabindex="0" data-tip-k="'+esc(text)+'" data-tip="'+esc(say)+'"':'')+'>'+esc(text)+'</b>';}
function rootB(nm){return sumB(nm,rootPlain(nm)||null,String(nm).toLowerCase());}
function archB(nm){
 var a=ARCH.filter(function(x){return x.nm===nm;})[0];
 return sumB(nm,a&&a.b?seatCol(a.b):null,nm,'archetype');}
function seatB(nm,band,tk,tc){return sumB(nm,band?seatCol(band):null,tk,tc);}
/* THE MEANING, PRINTED IN THE LINE. Round PO. One sentence from the table, set
   in the quieter ink so the reading stays a reading and the meaning stays
   beside the word it explains. The sentence is the table's, character for
   character, which is how tests/unpack.js knows it is there. */
function sumUn(term,ctx,word){
 var s=unpackOf(term,ctx);
 /* word is the word on the page this meaning stands behind (sumDefs) */
 if(s)SUM_UNW[esc(s)]=String(word||term);
 return s?'<span class="s-un">'+esc(s)+'</span>':'';}
var SUM_UNW={};
/* A CHUNK MARK: which component of the person the sentences after it are, and
   the colour it wears. A comment, so the voice, the Avatar page and every
   reader of these paragraphs see the same words as before. */
function sumK(k,col){return '<!--k:'+k+(col?':'+col:'')+'-->';}
/* THE READING'S PARAGRAPHS, as an array, built once. sumStory prints them and
   ui/sumtalk.js speaks them, so what Source AI says on the Summary and what
   the page shows are one text and cannot drift. Each carries its meaning spans
   (.s-un) as the page prints them; the voice strips those. */
function sumStoryParts(r){
 /* the reading sumBirth holds, which is the person's own when they typed a
    birth. converge asked for the roster name alone, and only a reference case
    has one in BIRTH, so the blueprint paragraph never opened for anyone real. */
 var nm2=(PEOPLE[S.who]||{}).nm||'You';
 var B=sumBirth(), C=B.sp?converge(B.p.nm,r,B.sp):null, e=C?C.e:null;
 var held=W.filter(function(n){return n.sq>=4;}).sort(function(a,b){return b.sq-a.sq;});
 var named=r.sabs.filter(function(s){return s.named;}).sort(function(a,b){return b.score-a.score;});
 var loud=[].concat(r.sups,r.hys,r.cxs,r.sabs).sort(function(a,b){return b.w-a.w;})[0];
 var seats=flSeats(), stop=null;
 seats.slice().reverse().forEach(function(x){if(!stop&&x.held)stop=x;});
 /* only what was picked or answered is said to be running (stackSet) */
 var set=stackSet();
 var arch=set.arc?(ARCH[r.pi]||{}).nm||'':'';
 var rootNow=set.dom?(DOMAINS[S.doms[0]]||{}).r||'':'';
 var tied=archTied()?' '+ARCH_TIED:'';
 var lean=leanRead(r);
 var p=[];

 /* FIRST, FOR SOMEBODY FROM THE SPOKEN QUIZ: the lines CQ said at the end of
    the questions, from the same function, so what they heard is here. */
 var reads=CURP&&CURP.intake&&CURP.intake.reads, quiz=qzFromQuiz(reads);
 if(quiz)p.push.apply(p,sumQuiz(reads));

 /* ONE. the spiritual into the psychological.

    ROUND PO, UNPACK EVERY SYMBOL. His words: "The blueprint you were born on
    reads Earth, which is the architect route on life path nine. There's a
    bunch of assumptions here that the person has to make... you have to unpack
    blueprint. They don't know what that means. Earth, they don't know what
    that means. Architect... And they don't know what life path nine."

    So the lead sentence stays exactly as it was, because it is the reading,
    and every symbol in it is followed by what it means, in the same paragraph,
    from engine/data/gloss.js and from nowhere else. The sentences come in the
    order the terms come in the lead. The last of them says whose claim this
    is: a symbolic reading, with nothing in the body measured. */
 if(e){
  var elRoot=ELEM2ROOT[e.sunEl]||'';
  var num=numerologyOf(nm2,CURP);
  /* ONE PARAGRAPH, FOUR BLOCKS. The story is three paragraphs, the three joints
     he named, and a gate holds that, so the meanings do not become paragraphs of
     their own. They stand in the same paragraph as the lead, one block for each
     thing the blueprint is read from: the sun, the date as a number, the name as
     a number, and what is running now. A person can see where each claim comes
     from, which is the point of unpacking it. */
  /* A SUN THAT WAS NOT READ HAS NO ELEMENT. A person's own birth reaches this
     now, and a date alone on a day the sun changed sign leaves the element
     null, which printed "reads null" and then "the blueprint says nothing,
     these differ". The element clause and its comparison are left out and the
     paragraph says what would settle it, the way converge's open bucket does. */
  var sunGap='The element is not read: the sun changed sign that day, and '
   +(e.needsTime?'a birth time':'a birth time zone')+' settles which. ';
  var bc=elRoot?rootPlain(elRoot)||'':'', rc=rootNow?rootPlain(rootNow)||'':'';
  p.push(sumK('blueprint',bc)+'The blueprint you were born on '+(elRoot
    ?'reads '+sumB(e.sunEl,rootPlain(elRoot)||null,e.sunEl)+', which is the '+rootB(elRoot)+' '+unp('root')+', on life path '
    :'runs on life path ')+sumB(String(e.lp),null,'life path')+', the one who '
   +esc(e.lpMean||'runs')+'. '
   +sumUn('blueprint')+' '+sumUn('symbolic reading',null,elRoot?'reads':'blueprint')
   +'<span class="s-blk">'+(elRoot?(e.sun?sumUn('sun sign',null,e.sunEl)+' '+sumUn(e.sun,'sign',e.sunEl)+' ':'')+sumUn(e.sunEl)+' '+sumUn(elRoot.toLowerCase()):esc(sunGap))+'</span>'
   +'<span class="s-blk">'+sumUn('life path')+' '+sumUn('path:'+e.lp,null,'life path')
   +(num?' '+sumK('name')+'Your full name carries an expression of <b>'+num.expression+'</b>, and numerology claims that '
     +'one '+esc(numSays('expression',num.expression))+'. '+sumUn('expression'):'')+'</span>'
   +(!rootNow?(arch?'<span class="s-blk">'+sumK('running')+'What is actually running is '+archB(arch)+'. '+sumUn('running')+' '+sumUn('archetype:'+arch.toLowerCase(),null,arch)+'</span>':'')
   :'<span class="s-blk">'+sumK('running',rc)+'What is actually running is '+rootB(rootNow)+(arch?', through '+archB(arch):'')+'.'+(arch?'':tied)+' '
   /* the running root is said once. When it is the born root, this same
      paragraph has just said what it means, three lines up, and saying it
      again was the 14 to 18 words Sofia and Angela read twice */
   +sumUn('running')+' '+(elRoot===rootNow?'':sumUn(rootNow.toLowerCase())+' ')+(arch?sumUn('archetype:'+arch.toLowerCase(),null,arch):'')+' '
   +(!elRoot?''
    :elRoot===rootNow
     /* A CAUSE IS NOT A READING. The blueprint says one thing and the field
        runs another, and the instrument can say they differ. It cannot say
        why, and "something was installed on top" was a story about a person
        the ledger cannot show. Round J13. */
     ? sumK('differ')+'Those agree.'
     : sumK('differ')+'The '+unp('blueprint')+' says '+rootB(elRoot)+'. Your energy runs '+rootB(rootNow)+'. These differ.')+'</span>'));
 /* off the quiz with no domain, the archetypes alone add nothing here: the
    lead already names them, and this block opened on what is missing */
 }else if(!quiz||rootNow){
  p.push(sumK('blueprint')+'There is no birth data on file, so the spiritual layer is not in this reading. '
   +'Date, time and place would put it in.'
   +(rootNow||arch?' '+sumK('running',rootNow?rootPlain(rootNow)||'':'')+'What is running now is '+(rootNow?rootB(rootNow)+(arch?', through ':''):'')+(arch?archB(arch):'')
     +'.'+(arch?'':tied)+' '+sumUn('running')+(rootNow?' '+sumUn(rootNow.toLowerCase()):'')
     +(arch?' '+sumUn('archetype:'+arch.toLowerCase(),null,arch):''):''));}

 /* TWO. the psychological into the body. */
 if(held.length){
  /* its own subject, 25 December: "That" opened a paragraph and pointed at nothing in it */
  var hc=seatCol(held[0].b);
  p.push(sumK('address',hc)+'What is running reaches the body at '+seatB(held[0].k,held[0].b,'address')+', on the '
   /* the weight is the reading. "of 10" made it a mark out of ten. */
   +seatB(String(held[0].cf).toLowerCase(),held[0].b,String(held[0].cf).toLowerCase(),'feeling')
   +' '+unp('axis')+', at a weight of '
   /* a percent, 17 October, percent phase 2: the weight the address ring
      beside it prints, the registry's weight kind */
   +fmtPct('weight',held[0].sq)+'.'
   +(loud?' '+sumK('pattern',hc)+'The biggest thing compounding on it is <b>'+esc(loud.nm)+'</b>.':'')
   +(stop?' '+sumK('flow',seatCol(K2B[stop.p.k]))+'Flow stops at the '+seatB(String(stop.p.n).toLowerCase(),stop.p.b,String(stop.p.n).toLowerCase(),'seat')
     +', which is where the charge is dense enough to close the point.'
    :' '+sumK('flow')+'No point is closed, so what is held is not yet stopping flow.')
   /* ROUND RG. "Shadow weight is 54" was a bare figure under a term nobody
      on this page had been told. The term carries its sentence now. */
   +' '+sumK('shadow')+unp('shadow weight','Shadow weight')+' is '+fmtPct('dq',r.DQ)+'.'
   /* weakL is null until a law is answered: an unanswered law is a seed,
      and naming a seed as the law furthest shut is a reading nobody gave */
   +(r.weakL?' '+sumK('law',seatCol(r.weakL.b))+'The law furthest shut is '
   +seatB(r.weakL.nm,r.weakL.b,r.weakL.nm.toLowerCase(),'law')+', at the '
   +seatB(String(r.weakL.b).toLowerCase(),r.weakL.b,String(r.weakL.b).toLowerCase(),'seat')+'.'
    :' '+sumK('law')+'No law is answered yet, so none is named as furthest shut.'));
 }else if(!quiz){
  /* ROUND RG. "The line" was never said, and "signal and not yet cost" was
     shorthand that had also stopped being true: DQ counts the charge under
     the line since it was rebuilt, and vitality and drag feel it. The line
     carries its sentence and the clause that overstated is gone. */
  p.push(sumK('address')+'Nothing is held above '+unp('the line')+', so nothing is reaching the body as load. '
   +(r.under?'There are '+r.under+' addresses carrying charge under it.':''));}

 /* THREE. momentum, and what stands between here and the avatar.
    A PAIR IS {be,notbe}, NOT {seat,becoming}. This read pair.seat and
    pair.becoming, which round HG's own pairs never carried, so st was
    always undefined, blocked was always empty and every avatar read as
    passing. avRows() is the one place a pair resolves to a seat and a
    gap, shared with the Avatar tab itself, so this asks it rather than
    keeping a second, wrong resolver. Found by the uiux-architect dispatch,
    round HS, measured against three held pairs before this fix shipped. */
 var rows=(typeof avRows==='function')?avRows():[];
 var blocked=rows.filter(function(x){return x.gap&&!x.gap.clear;});
 var gapLine='';
 if(rows.length){
  gapLine=blocked.length
   /* A CAUSE IS NOT A READING. "Blocked by the same charge named above" said
      why the avatar is short, and the ledger cannot show the chain. What the
      instrument can say is that the part is not passing and which charge sits
      under it. Round J13. */
   /* THE LINES ARE THEIR SENTENCES, SO THEY ARE QUOTED, 25 December. Each was
      typed with its own capital and full stop, and dropped in bare it ended
      this sentence twice before its verb: "Someone who is held. and Someone
      who asks for help. are not passing." And "the charge named above" is
      said only when the paragraph above named one. */
   ? ' '+sumK('avatar',held.length?seatCol(held[0].b):'')+'Against the avatar you stated, '+blocked.map(function(x,i){
       return (!i?'':i===blocked.length-1?' and ':', ')+'\u201c<b>'+esc(String(x.pair.be).trim().replace(/[.!?]+$/,''))+'</b>\u201d';}).join('')
     +(blocked.length>1?' are not passing.':' is not passing.')
     +(held.length?' '+sumK('under')+'The charge named above sits under '+(blocked.length>1?'them.':'it.'):'')
   : ' '+sumK('avatar')+'Every point your avatar depends on is passing.';
 }else if(!quiz){
  gapLine=' '+sumK('avatar')+'No avatar has been stated, so there is nothing to measure this against. '
   +'Say who you are becoming and this paragraph names what stands in the way.';}
 /* "100 percent" OF WHAT. The sentence read "the field leans benign at 100
    percent", which is a share with no denominator on a surface where a
    percentage could mean the share of the field, the share of the stack or a
    confidence. It is the split between the two leans, so the sentence says
    that: benign against malignant, and the two add to a hundred. */
 /* AND THE LABEL COMES OFF THE FRONT OF IT. "Momentum:" is a Label and the
    rest of the string is a Reading, so one string was doing two jobs, and
    neither of the other two paragraphs on this surface carries a label. The
    sentence also opened on its denominator, "of the two leans the field is",
    which defers its subject by five words. Both ends are still named and they
    still add to a hundred, which is what that clause was there for. */
 /* no lean sentence at all while CQ is still filling and no story cue has
    come in: leanRead reports read false, and 100 per cent benign off a field
    with no laws answered is a reading nobody took */
 /* NO PERCENT. "Leans 100 per cent benign against 0 per cent malignant" was
    a score, and on a field with one cue in it a share of a hundred reads as a
    finding. The direction is the reading and the sentence says it once. The
    clause "which means it is expanding" stated a cause and is now a
    direction. Round J13, his words: "I keep seeing this percent shit, the
    hardest carrying zero percent. I don't want that." */
 /* THE WORD CARRIES ITS MEANING HERE, 16 October, from the review of the
    crisis screens. He ruled "Your energy leans malignant" and kept the word,
    and round PO rules that no term stands without its plain meaning in the
    same place. A hover tip is not the same place on a phone, so the sentence
    the glossary already holds for the word follows it on the page, read from
    that one table so the two can never say different things.
    RENAMED 30 October, his words: "change it to positive and negative."
    The glossary keys moved too (rail:positive, rail:negative in
    engine/data/gloss.js); lean.ben, lean.mal and r.benign below are the
    engine's own field names and are untouched, only the word shown and
    looked up changed. */
 var leanW=lean.ben>=lean.mal?'positive':'negative';
 p.push(((lean.read===false?'':sumK('energy')+'Your energy leans <b>'
  +leanW+'</b>'
  +(r.benign===null?'':', toward '+(r.benign?'expanding':'contracting'))+'. '
  +unpSay(leanW,'rail'))
  /* .length, because r.excess is a list and an empty list is truthy: this
     told every one of the fourteen reference cases the pole was past paying,
     including the ones with nothing past it. ui.js reads it the same way. */
  /* "Installed pole" was two terms of art and no picture. Round RG. */
  +(r.excess.length?' '+sumK('excess')+'At '+r.excess.length+(r.excess.length===1?' address':' addresses')
    +' the opposite quality has been pushed past the point where it helps, so some of the work is now costing.':'')
  +gapLine).trim());

 /* FOR SOMEBODY FRESH OFF THE QUESTIONS, what is missing is one invitation at
    the end and nothing else: no line saying there is no birth, nothing held
    and no avatar. Each real paragraph above comes back once there is something
    to say it from. */
 if(quiz){
  if(!p[p.length-1])p.pop();
  if(!e)p.push('Add your birth date and who you want to become, and this page reads more.'); }
 return p;}
/* WHAT THE 42 ANSWERS SAY (qzFull), for the top of the page: what CQ said at
   the end, in the same words, then the laws, the ways of moving, the childhood
   pulls and the one thing to do first. */
/* the one button under the first step, set as the step is worded */
var SUM_DO=null;
function sumStep(f,reads){
 /* what they have done since answering: a release finished, or a story told */
 var at=reads.reduce(function(a,x){return x.at&&(!a||x.at<a)?x.at:a;},'');
 var done=CURP.id&&rcptOf(CURP.id).some(function(x){return x.t>=at;});
 var told=((CURP.story&&CURP.story.entries)||[]).some(function(x){return x.t>=at;});
 var hard=f.first?esc(qzIngOf(f.set)[f.first]):'thing that bothered you this week';
 if(done){SUM_DO={go:'story',lab:'Tell SeaQ'};
  return '<b>First step done.</b> You let something go. Next, tell SeaQ about another '+hard+'.';}
 if(told){SUM_DO={go:'quick',lab:'Quick release'};
  return '<b>Do this next.</b> You told SeaQ. Now let it go with a quick release.';}
 SUM_DO={go:'story',lab:'Tell SeaQ'};
 return '<b>Do this first.</b> Tell SeaQ about one '+(f.first?'recent ':'')+hard+'. Then let it go with a quick release.';}
function sumIsStep(t){return /^<b>(Do this|First step done)/.test(t);}
function sumQuiz(reads){
 var f=qzFull(reads);
 /* the lowest habit is said once, under what to do first */
 var said=qzLight(reads).filter(function(l){return !(f.first&&l===qzLightOf(f.set)[f.first][1]);});
 var p=said.length?[esc(said.join(' '))]:[];
 var list=function(g,mark){ var n=g.names.map(mark);  return n.length<2?n.join(''):n.slice(0,-1).join(', ')+' and '+n[n.length-1]; };
 var law=function(nm){ var l=SI.filter(function(x){return x.nm===nm;})[0]; return seatB(nm,l&&l.b,nm,'law'); };
 var laws=[];
 if(f.strong.names.length)laws.push((f.strong.more?'Among your strongest laws: ':'Your strongest laws: ')+list(f.strong,law)+'.');
 if(f.low.names.length)laws.push((f.low.more?'Among your lowest: ':'Your lowest: ')+list(f.low,law)+'.');
 if(laws.length)p.push(laws.join('<br>'));
 if(f.arch.names.length)p.push('You leaned toward '+list(f.arch,function(nm){
  var a=ARCH.filter(function(x){return x.nm===nm;})[0]; return 'the '+archB(nm)+' ('+esc(a.d.charAt(0).toLowerCase()+a.d.slice(1).replace(/\.$/,''))+')'; })+'.');
 if(f.kid.names.length)p.push('From when you were a kid, the strongest pull: '+list(f.kid,function(nm){return sumB(nm==='Sad'?'sadness':nm.toLowerCase(),null,nm.toLowerCase(),'feeling');})+'.');
 p.push(sumStep(f,reads));
 return p;}
/* THE "WRITTEN FROM" LINE IS GONE, 27 November, his words: "Written from the
   nine axes" is struck. The Reading is the heading and its paragraphs. */
/* THE PERSON FIRST, THE SKY LAST, 25 December. On the same opening, a root and an archetype
   by name, he said "you basically just said 2 sentences that I have no fucking clues what
   you're talking about". The Avatar page opens on the person since this morning and this page
   did not. Same source, avsWhole: their own words, the day of it, what it gives and costs, a
   question. Then the body, then what they are becoming, and the blueprint closes. */
function sumLead(r){
 var w=avsWhole(r); if(!w.ok)return [];
 return [w.you,w.works,w.ask].map(avsPara).filter(Boolean);}
function sumStory(r){
 var p=sumStoryParts(r), lead=sumLead(r), quiz=qzFromQuiz(CURP&&CURP.intake&&CURP.intake.reads);
 /* off the questions, their answers stay first: the turn below would put them last */
 var w=(lead.length&&!quiz)?avsWhole(r):null;
 if(w)p=p.slice(1).concat(p.slice(0,1));
 var front=[], marked=[], after=[];
 p.forEach(function(t){
  if(t.indexOf('<!--k:')>=0)marked.push(t); else (marked.length?after:front).push(t);});
 return '<div class="s-story np">'
  +'<div class="np-lead"'+(w||front.length?'':' hidden')+'>'
  +(w?sumLeadHtml(avsPara(w.you),avsPara(w.works),avsPara(w.ask)):sumFrontHtml(front,lead))+'</div>'
  +sumPlate(sumBirth())
  +sumColsHtml(marked)
  +(after.length?'<div class="np-after">'+after.map(sumP).join('')+'</div>':'')
  +'</div>';}
function sumP(t){return '<p class="s-p">'+t+'</p>'
  +(SUM_DO&&sumIsStep(t)?'<div class="s-do"><button type="button" class="btn pri" data-sumdo="'+SUM_DO.go+'">'+SUM_DO.lab+'</button></div>':'');}
/* sentences, losing nothing: split after a stop and keep the stop */
function sumSentences(t){
 var out=[], cur='';
 String(t||'').split(/(\s+)/).forEach(function(w){
  cur+=w;
  if(/[.!?]["\u201d\u2019']?$/.test(w)){out.push(cur.trim()); cur='';}});
 if(cur.trim())out.push(cur.trim());
 return out;}
/* no block on the page runs past about four lines */
var SUM_BLOCK=170;
function sumBlocks(t){
 var out=[];
 sumSentences(t).forEach(function(s){
  var i=out.length-1;
  if(i>=0&&out[i].length+s.length<SUM_BLOCK)out[i]+=' '+s; else out.push(s);});
 return out;}
/* THE LEAD STORY: the opening sentence is the headline, the rest runs in two
   columns, and the closing question stands alone */
function sumLeadHtml(you,works,ask){
 var first=sumSentences(you||works), head=first.shift()||'';
 var body=[first.join(' '),you?works:''].filter(Boolean);
 var blocks=[]; body.forEach(function(t){blocks=blocks.concat(sumBlocks(t));});
 return '<div class="np-kick pm-eye">Reading</div>'
  +(head?'<h2 class="np-head s-p">'+head+'</h2>':'')
  +(blocks.length?'<div class="np-body">'+blocks.map(sumP).join('')+'</div>':'')
  +(ask?'<blockquote class="np-pull"><p class="s-p">'+ask+'</p></blockquote>':'');}
/* off the questions: what CQ said at the end leads, and the first step */
function sumFrontHtml(front,lead){
 var all=lead.concat(front);
 if(!all.length)return '';
 return '<div class="np-kick pm-eye">Reading</div><div class="np-body np-quiz">'+all.map(sumP).join('')+'</div>';}
/* THE THREE COLUMNS. Each chunk is one component of the person, under a short
   head in the app's own words, on a thin rule in its own colour. Two chunks
   that name the same seat or root and stand together share one rule. */
var SUM_CHUNK={
 address:['body','Address','seat'],pattern:['body','Pattern','chain'],flow:['body','Flow','flow'],
 shadow:['body','Shadow weight','shadow'],law:['body','Law','law'],
 avatar:['become','Avatar','who'],energy:['become','Your energy','energy'],excess:['become','Addresses','seat'],
 blueprint:['born','Blueprint','born'],name:['born','Expression','num'],running:['born','Running','run']};
/* under and differ are a second block of the chunk above them */
var SUM_JOIN={under:'avatar',differ:'running'};
var SUM_COLS=[['body','Body','body'],['become','Becoming','who'],['born','Born','born']];
function sumChunkIc(kind,col){
 var sq=Object.keys(SEATGLYPH).filter(function(b){return seatCol(b)===col;})[0];
 var d=kind==='seat'||kind==='flow'?SEATGLYPH[sq]||SEATGLYPH.Heart
  :kind==='law'?SEATGLYPH[sq]||'<path d="M12 4v16M5 8h14M5 8l-2 6h4zM19 8l-2 6h4z"/>'
  :kind==='chain'?'<path d="'+CHAINGLYPH.sab+'"/>'
  :kind==='shadow'?'<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 010 16"/>'
  :kind==='energy'?'<path d="M3 12c3-6 6-6 9 0s6 6 9 0"/>'
  :kind==='born'?SYSGLYPH.born
  :kind==='num'?NUMFIELD_IC.path
  :kind==='body'?'<circle cx="12" cy="5" r="2.4"/><path d="M5 10h14M12 9v6M12 15l-4 6M12 15l4 6"/>'
  :SUM_IC[kind]||SUM_IC.who;
 if(d.charAt(0)!=='<')d='<path d="'+d+'"/>';
 return '<svg class="np-ic" viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>';}
/* one paragraph's markup cut at its marks into {k,col,frag} */
function sumCut(html){
 /* a range, not a template: a template's fragment is read by a name that is also a field of the descent records,
    and the voice check then takes their research notes for copy */
 var root=document.createRange().createContextualFragment(html);
 Array.prototype.forEach.call(root.querySelectorAll('.s-blk'),function(b){
  while(b.firstChild)b.parentNode.insertBefore(b.firstChild,b); b.parentNode.removeChild(b);});
 var out=[], cur=null;
 Array.prototype.slice.call(root.childNodes).forEach(function(n){
  if(n.nodeType===8){var m=/^k:(\w+)(?::(.*))?$/.exec(n.nodeValue);
   if(m){cur={k:m[1],col:m[2]||'',frag:document.createElement('p')}; cur.frag.className='s-p'; out.push(cur);} return;}
  if(!cur){cur={k:'blueprint',col:'',frag:document.createElement('p')}; cur.frag.className='s-p'; out.push(cur);}
  cur.frag.appendChild(n);});
 return out;}
/* EVERY LONG MEANING SITS BEHIND ITS WORD, on hover, tap and focus, in the one
   tooltip. The word is the underlined one already there, or it is underlined
   here. */
function sumDefs(cuts){
 var defs=[];
 cuts.forEach(function(c){Array.prototype.forEach.call(c.frag.querySelectorAll('.s-un'),function(u){
  defs.push({say:u.textContent,word:SUM_UNW[esc(u.textContent)]||'',own:c}); u.parentNode.removeChild(u);});});
 defs.forEach(function(d){
  if([].some.call(d.own.frag.querySelectorAll('[data-tip]'),function(x){
   return x.getAttribute('data-tip').indexOf(d.say)>=0;}))return;
  /* the word in the block that said it first, then anywhere in the paragraph */
  var near=[d.own].concat(cuts);
  var at=null, want=d.word.toLowerCase();
  near.some(function(c){
   at=[].filter.call(c.frag.querySelectorAll('b,.tipu'),function(x){return x.textContent.toLowerCase()===want;})[0];
   if(at)return true;
   var wk=document.createTreeWalker(c.frag,NodeFilter.SHOW_TEXT), t;
   while((t=wk.nextNode())){var i=t.nodeValue.toLowerCase().indexOf(want);
    if(i<0||!want||t.parentNode.closest('[data-tip]'))continue;
    var hit=t.splitText(i); hit.splitText(want.length);
    at=document.createElement('span'); hit.parentNode.insertBefore(at,hit); at.appendChild(hit); return true;}
   return false;});
  /* no word to stand behind: it stays behind the first block */
  if(!at)at=d.own.frag;
  var had=at.getAttribute('data-tip');
  at.classList.add('tipu'); at.setAttribute('tabindex','0');
  if(!had)at.setAttribute('data-tip-k',want==='reads'?'symbolic reading':d.word);
  at.setAttribute('data-tip',had?had+' '+d.say:d.say);});}
function sumColsHtml(marked){
 /* each paragraph's meanings stand behind words of that paragraph */
 var cuts=[]; marked.forEach(function(t){var c=sumCut(t); sumDefs(c); cuts=cuts.concat(c);});
 var chunks=[];
 cuts.forEach(function(c){
  c.frag.normalize();
  if(!c.frag.textContent.trim())return;
  var k=SUM_JOIN[c.k]||c.k, last=chunks[chunks.length-1];
  if(SUM_JOIN[c.k]&&last&&last.k===k){last.ps.push(c.frag.outerHTML); return;}
  chunks.push({k:k,col:c.col,ps:[c.frag.outerHTML]});});
 /* what they are becoming leads its column, level with the address it names,
    and a rule in that seat's colour runs from the one to the other */
 var av=chunks.filter(function(c){return c.k==='avatar';})[0], ad=chunks.filter(function(c){return c.k==='address';})[0];
 if(av){chunks.splice(chunks.indexOf(av),1); chunks.unshift(av);
  if(ad&&av.col&&av.col===ad.col&&av.ps.length>1)av.link=ad.link=true;}
 return SUM_COLS.map(function(col){
  var mine=chunks.filter(function(c){return (SUM_CHUNK[c.k]||[])[0]===col[0];});
  if(!mine.length)return '';
  return '<section class="np-col" data-col="'+col[0]+'"><h3 class="np-sec">'+sumChunkIc(col[2],'')+'<span>'+col[1]+'</span></h3>'
   +mine.map(function(c,i){
    var d=SUM_CHUNK[c.k], tied=i&&c.col&&mine[i-1].col===c.col;
    return '<article class="np-chunk'+(tied?' tied':'')+(c.col?'':' plain')+(c.link?' link':'')+'" data-k="'+c.k+'"'
     +(c.col?' style="--c:'+esc(c.col)+'"':'')+'>'
     +'<h4 class="np-h">'+sumChunkIc(d[2],c.col)+'<span>'+d[1]+'</span></h4>'+c.ps.join('')+'</article>';}).join('')
   +'</section>';}).join('');}

/* ---- THE STAR PLATE: the person's own birth sky as flat line art, off
   engine/astro.js. The ring of signs, the sun and the moon where their signs
   were read, the horizon where a time and a place give one, and the moon's
   phase off the date. What was not read is not drawn. No figure is printed. */
function sumPlate(B){
 var sp=B&&B.sp; if(!sp||!sp.birth)return '';
 var at=birthJD(sp.birth); if(!at)return '';
 var jd=at.jd, C=200, asc=(sp.rising&&at.place)?ascendant(jd,at.place.lat,at.place.lon):null;
 /* the rising degree stands on the left, as a chart is drawn; with no
    horizon the ring starts at Aries there */
 var zero=asc==null?0:asc;
 var xy=function(lon,r){var a=(180+(lon-zero))*Math.PI/180;
  return [C+r*Math.cos(a), C-r*Math.sin(a)];};
 var P=function(lon,r){var q=xy(lon,r); return q[0].toFixed(1)+' '+q[1].toFixed(1);};
 var names=Object.keys(ZGLYPH), o='';
 o+='<circle class="np-ln2" cx="200" cy="200" r="196"/><circle class="np-ln" cx="200" cy="200" r="190"/>'
  +'<circle class="np-ln" cx="200" cy="200" r="154"/><circle class="np-ln" cx="200" cy="200" r="104"/>';
 for(var t=0;t<72;t++)o+='<path class="np-ln" d="M'+P(t*5,154)+'L'+P(t*5,t%6?149:144)+'"/>';
 var mine=[sp.sun,sp.moon,sp.rising];
 names.forEach(function(n,i){
  var q=xy(i*30+15,172), el=ZSIGN[ZI[i]][3], col=mine.indexOf(n)>=0?rootPlain(ELEM2ROOT[el]||'')||'':'';
  o+='<path class="np-ln" d="M'+P(i*30,154)+'L'+P(i*30,190)+'"/>'
   +'<text class="np-z'+(col?' on':'')+'" x="'+q[0].toFixed(1)+'" y="'+q[1].toFixed(1)+'"'+(col?' style="fill:'+col+'"':'')
   +' data-sign="'+n+'">'+ZGLYPH[n]+'\ufe0e</text>';});
 if(asc!=null)o+='<path class="np-hz" data-mark="rising" d="M'+P(asc,154)+'L'+P(asc+180,154)+'"/>'
  +'<path class="np-hz" d="M'+P(asc+3,146)+'L'+P(asc,154)+'L'+P(asc-3,146)+'"/>';
 var seatOf=function(n){var i=names.indexOf(n); return rootPlain(ELEM2ROOT[ZSIGN[ZI[i]][3]]||'')||'';};
 var sl=sunLon(jd), ml=moonLon(jd);
 if(sp.sun){var s=xy(sl,129);
  o+='<g data-mark="sun" style="color:'+seatOf(sp.sun)+'"><path class="np-ray" d="M'+P(sl,104)+'L'+P(sl,120)+'"/>'
   +'<circle class="np-pl" cx="'+s[0].toFixed(1)+'" cy="'+s[1].toFixed(1)+'" r="9"/><circle cx="'+s[0].toFixed(1)+'" cy="'+s[1].toFixed(1)+'" r="2.4" fill="currentColor"/></g>';}
 var el=((ml-sl)%360+360)%360;
 if(sp.moon){
  var m=xy(ml,129);
  o+='<g data-mark="moon" style="color:'+seatOf(sp.moon)+'"><path class="np-ray" d="M'+P(ml,104)+'L'+P(ml,120)+'"/>';
  /* no time given: the arc the moon crossed that day */
  if(!at.timed&&at.span){var a0=moonLon(at.span[0]), a1=moonLon(at.span[1]);
   o+='<path class="np-span" d="M'+P(a0,114)+'A114 114 0 0 0 '+P(a1,114)+'"/>';}
  o+=sumPhase(m[0],m[1],9,el)+'</g>';}
 o+='<g data-mark="phase">'+sumPhase(200,200,46,el)+'</g>';
 var key=[['Sun',sp.sun],['Moon',sp.moon],['Rising',sp.rising]].filter(function(x){return x[1];});
 var say=key.map(function(x){return x[0]+' '+x[1];}).join(', ')||'Your birth sky';
 return '<figure class="np-plate"><svg viewBox="0 0 400 400" role="img" aria-label="'+esc(say)+'">'+o+'</svg>'
  +'<figcaption><span class="pm-eye">Your birth sky</span>'+key.map(function(x){
   return '<span><i style="background:'+seatOf(x[1])+'"></i>'+x[0]+' <b>'+esc(x[1])+'</b></span>';}).join('')+'</figcaption></figure>';}
/* the moon's lit part, el being how far it stands ahead of the sun */
function sumPhase(x,y,r,el){
 var rx=Math.abs(Math.cos(el*Math.PI/180))*r, wax=el<180;
 var term=(el<90||(el>=180&&el<270))?0:1;
 return '<circle class="np-pl" cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+r+'"/>'
  +'<path class="np-lit" data-el="'+el.toFixed(1)+'" d="M'+x.toFixed(1)+' '+(y-r).toFixed(1)
  +'A'+r+' '+r+' 0 0 '+(wax?1:0)+' '+x.toFixed(1)+' '+(y+r).toFixed(1)
  +'A'+rx.toFixed(1)+' '+r+' 0 0 '+term+' '+x.toFixed(1)+' '+(y-r).toFixed(1)+'Z"/>';}

/* ---- the spiritual layer. glyphs, no boxes. ----
   The owner ruled the little boxes out and icons in: a sign, an animal with
   its element, a life path. Each opens its own detail. Date of birth came out
   with the boxes, because a birth date is an input and this is a reading. */
/* ============================================================
   "UPDATED DAILY, LIKE A HOROSCOPE." INVESTIGATED, 3 November, AND IT IS NOT
   THERE TO WIRE.

   He asked for a summary of how the celestial layer "works through you in
   the cycles every single day." Everything this page reads for Western and
   Eastern astrology and for numerology is a pure function of a birth date, a
   birth time, a birth place and a name: engine/astro.js (sun, moon, rising,
   Chinese year and element, Human Design gates, gene key, all off the actual
   sky at the moment of birth, Meeus low precision series) and
   engine/numerology.js (the six numbers, off the name and the birth date).
   Neither file, nor anything else under engine/, takes today's date as an
   input. There is no personal-day-number function and no transit
   calculation, today's planetary longitudes read against the natal chart,
   anywhere in this build. engine/daily.js is a different feature under the
   same word: the Daily Summary, a frozen journal day and an aim a person
   sets and answers, nothing to do with the sky.

   So "daily, like a horoscope" is not a display change on real data that
   already exists; it is new engineering, a transit or personal-day
   calculation nobody has written. Faking one, a number that looks like it
   moved but is actually the static natal chart read again, is exactly the
   plausible looking fake rule 6 forbids. Nothing of that kind is built here.
   What ships is the real, static, natal reading: Western and Eastern
   placements (sumChips, above) and full numerology (sumNum, below), exposed
   rather than hidden, which is real and valuable on its own. A true daily
   reading is a real, separate piece of work for whoever takes it: a
   transit engine (today's sky against the birth chart) or a personal-day
   number (life path plus the universal day, numerology's own real method),
   neither of which exists in this codebase yet. */
const CELEM_IC={
 Metal:'<circle cx="12" cy="12" r="7"/><path d="M12 5v14"/>',
 Water:'<path d="M4 10c3 3 5 3 8 0s5-3 8 0M4 16c3 3 5 3 8 0s5-3 8 0"/>',
 Wood:'<path d="M12 21V7M12 7L7 3M12 7l5-4M12 13l-5-3M12 13l5-3"/>',
 Fire:'<path d="M12 21c4 0 6-2.6 6-6 0-4-4-5-4-9 0 0-3 2-3 5 0-1-1.6-2-1.6-2C9.4 11 6 12 6 15c0 3.4 2 6 6 6z"/>',
 Earth:'<path d="M3 17h18M6 13h12M9 9h6"/>'};
/* THE BIRTH MARKS, AS ONE STRIP, and the comparison under them as its own
   piece. The strip is evidence for the person's root energetics and sits with
   them; the comparison is working, and folds. sumSpirit is both together, kept
   for the page that has no reading yet. */
function sumChips(C){
 var e=C.e;
 function chip(k,v,glyph,lab,val,t){
  return '<button type="button" class="s-chip" data-sp="'+k+'" data-spv="'+esc(String(v))+'" '
   +'title="'+esc(t)+'"><span class="s-chip-g">'+glyph+'</span>'
   +'<span class="s-chip-l">'+esc(lab)+'</span>'
   +(val?'<span class="s-chip-v">'+esc(val)+'</span>':'')+'</button>';}
 function uni(ch){return '<span class="s-uni">'+ch+'</span>';}
 /* ROUND PO, UNPACK EVERY SYMBOL. Each chip's tooltip said a few words of what
    the sign does in a person ("What it runs on underneath", "Design profile")
    and never what the sign, the number or the system is. It says that now, from
    engine/data/gloss.js: what the placement is, then what the sign claims. */
 function say(){return Array.prototype.slice.call(arguments).filter(Boolean).join(' ');}
 var out='<div class="s-chips">';
 /* THE SUN AND THE GENE KEY ARE LEFT OFF WHEN THEY WERE NOT READ, as the moon
    and the rising already are. Only reference cases reached this strip until
    a person's own birth was routed into converge, and every one of them has a
    time, so a date alone on a day the sun changed sign would have printed a
    chip reading null, and a gene key reading null.null, the same defect
    renderSpirit records. What is missing is named in the comparison. */
 if(e.sun)out+=chip('sign',e.sun,uni(ZGLYPH[e.sun]||'*'),e.sun,'',
  say(unpackOf('sun sign'),unpackOf(e.sun,'sign')));
 if(e.moon)out+=chip('sign',e.moon,uni(ZGLYPH[e.moon]||'*'),e.moon,'moon',
  say(unpackOf('moon sign'),unpackOf(e.moon,'sign')));
 if(e.rising)out+=chip('sign',e.rising,uni(ZGLYPH[e.rising]||'*'),e.rising,'rising',
  say(unpackOf('rising sign'),unpackOf(e.rising,'sign')));
 /* no chip for a year the hour decides (chineseYear, engine/birth.js) */
 if(e.chinese)out+=chip('celem',e.celem,svgI(CELEM_IC[e.celem]||CELEM_IC.Earth),e.celem+' '+e.chinese,'',
  say(unpackOf(e.chinese,'animal'),unpackOf(e.celem,'year')));
 out+=chip('lp',e.lp,'<span class="s-num-g">'+e.lp+'</span>','Life path',String(e.lp),
  say(unpackOf('life path'),unpackOf('path:'+e.lp)));
 out+=chip('hd',(e.hd.profile||'unresolved'),
  svgI('<path d="M7 4v16M17 4v16M7 9h10M7 15h10"/>'),'Human design',
  e.hd.profile?('profile '+e.hd.profile):'unresolved',
  e.hd.unresolved?say(unpackOf('design'),'The type needs the full bodygraph and is not computed. The profile is.')
   :say(unpackOf('design'),unpackOf('profile')));
 if(e.gk.gate!=null)out+=chip('gk',e.gk.gate,svgI(GATE_IC),
  'Gene key',e.gk.gate+'.'+e.gk.line,say(unpackOf('gene key'),unpackOf('gate')));
 return out+'</div>';}


/* ---- the two paths, each balanced, and one wrapper written once ---- */
function sumRender(){
 /* #sumbody, not #sum. #sum is the tab host and it also carries the folded
    analytics surface, which this function would otherwise overwrite. */
 var h=document.getElementById('sumbody'); if(!h)return;
 /* the reading this plan may see: the chain below and the story's biggest
    compounding pattern are only what a plan can see (ui/lock.js) */
 var r=computeSeen();
 h.innerHTML='<div class="sum-wrap">'+(r.unread?sumUnread(r):sumFull(r))+'</div>';
 sumWire();
 if(typeof sumTypePaint==='function')sumTypePaint();
 /* the left rail's bars, off the same reading. A paint and never a write. */
 if(typeof sumStackPaint==='function')sumStackPaint(r);
 /* the three parts of the 100 count and slide with the rest */
 var fig=[];
 [].forEach.call(h.querySelectorAll('.fmla:not([data-move])'),function(bar){
  [].forEach.call(bar.querySelectorAll('.fmla-p'),function(p){var k=p.getAttribute('data-k'), b=p.querySelector('b'), s=bar.querySelector('.fmla-s.fmla-'+k);
   fig.push({k:'v:'+k,el:b},{k:'w:'+k,el:s,p:'width',snap:!b||!/[0-9]/.test(b.textContent)});});});
 figMove('sum',fig);}

/* NOTHING READ YET IS ITS OWN PAGE.

   The app opens here, so this surface is the first thing a stranger sees. It
   was printing coherence 42 percent in the largest ring on the screen off
   nothing but the default six on the laws. A reading is never invented and a
   percentage is never printed off a default, so the ring holds a dash and the
   page is the way in instead. The spiritual layer stays: it is derived from a
   birth date a person entered, not from a default, so it is real or absent. */
function sumUnread(r){
 var B=sumBirth();
 var hero='<div class="sum-hero">'
  +cr(r.darkB,0,{size:'lg',label:'Coherence',raw:'–',hot:false,color:'var(--dim)'})
  /* ONE SLOT, ONE LABEL, the same correction as the analytics hero. The
     label said "Coherence, not read yet" and the line directly under it says
     the same thing in a full sentence, so the label was both changing with the
     data and repeating the line. */
  +'<div><div class="pm-eye">Coherence</div>'
  /* ONE WORDING FOR THE EMPTY STATE, and nothing after it. This said "Nothing
     has been entered" where the canonical sentence is "Nothing has been read
     yet" (objections.json, canonical), then spent a sentence on why the
     arithmetic is hidden, which is the product explaining itself to a person
     who did not ask, and then reassured them they would not need a term. The
     doors underneath are the route. */
  /* AND THEN NOT EVEN THAT, Imprints pass, 4 December: the ring already
     holds a dash, and "Nothing has been read yet." beside it was the second
     of two copies on this one screen, over a doors block whose own lead said
     "Four ways in." Both lines are cut; the dash and the four doors say it. */
  +'</div></div>'
  +'<div class="sum-start">'+startHTML()+'</div>';
 /* A NAME OR A BIRTH WAS ENTERED. Then the name stands at the head, with
    Source AI's button, and the four doors under it. The first drivers card
    that stood beside the doors is struck (27 November), and the birth's own
    marks are the left rail's bars. Nothing here is read off the field, so
    nothing here is a reading. */
 return sumWho(r,B,false)+sumNames()+hero+(B.sp?'<div class="np np-solo">'+sumPlate(B)+'</div>':'');}

/* ============================================================
   THE SUMMARY, REBUILT. Named wrong four times and this is the correction.

   What it was: a glance strip, then the reading and the blueprint stack side
   by side, then the spiritual layer, then numerology at the very bottom.
   Measured at 3990px and 115 interactive elements, with the person's name
   first appearing 1.9 screens down inside a numerology sentence, and the
   reading itself sitting as bare text on the page ground with nothing around
   it. The owner: terrible layout, terrible use of space, the chain beneath
   the stack is weird, the numerology should be above, and the reading needs
   a home.

   What it is now, and every part of this is his instruction:

   THE PLATE. The first name at display size, because this page has one job
   before any other and that job is to say this is you. The band beside it,
   and the direction out of that band, which lives in TIERDEF and has only
   ever been reachable through a tooltip.

   THE READING HAS A HOME. A display panel with its own ground and its own
   edge, so the paragraph a person came here to read is a thing on the page
   rather than text on the background.

   EVERYTHING STRUCTURAL GOES RIGHT. Blueprint, primary, secondary, masks,
   expression, soul urge, numerology, the spiritual layer. He asked for it
   above and he asked for it on the right in the same breath; the right is
   the one that holds, because the centre then carries the reading and
   nothing else, and the right column is what this product already calls the
   information panel. The best arrangement inside that column is the thing
   the ICPs are being simulated on.

   THE OUTPUT ROW. The block this page has never had: what this state calls
   for, what to release, and how far to the next marker. A summary with no
   next action is a diagnosis with no prescription.
   ============================================================ */
/* ============================================================
   WHO THIS IS. Ruled, his words today: "for a summary, we want to add their
   name, root meaning, energetics as well, as if it's the person, written in
   grounded language, whatever our documentation says."

   Read as: the name, then what their root energetics mean, said as the person
   and not as a table. EVERY SENTENCE HERE COMES OUT OF A TABLE THE PRODUCT
   ALREADY HOLDS and names it in data-src, so nothing on this block is
   written for the occasion:

     the born root and the running root   the root sentences in engine/data/gloss.js, DOMAINS d
     a meeting of the four systems        ROOT_SAYS, off rootOverlap
     any other way it shows up            SIGN_RUNS, CH_RUNS, CE_RUNS,
                                          LP_RUNS, HD_LINE_RUNS
     the name's number                    NUM_CORE ex, so and pe

   the name's root                      engine/data/nameroots.js, sumNames below
   A name that table does not hold has no root here and is never guessed.

   Nothing prints off a default. The block reads only what the person entered,
   a name and a birth, so it is the same on a profile that has been read and on
   one that has not, and it is empty on one that has neither.
   ============================================================ */
/* one profile's birth reading and name numbers, read once per render and
   handed to every piece that needs them */
function sumBirth(){
 var p=PEOPLE[S.who]||PEOPLE[0], sp=spiritual(p.nm)||spiritualOf(bornAsBirth(CURP));
 /* the name's numbers only off a name that is somebody's, for the reason
    spNumRows gives: a blank profile's roster name is the word You */
 var full=numFullName(CURP)||(typeof FULLNAME!=='undefined'&&FULLNAME[p.nm])||'';
 var N=full?numerologyOf(p.nm,CURP):null;
 return {p:p,sp:sp,N:N,full:full,R:rootOverlap(sp,N)};}
const SUM_IC={
 who:'<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-4 3.5-6 7-6s6.2 2 7 6"/>',
 run:'<path d="M19.5 12a7.5 7.5 0 11-2.2-5.3"/><path d="M19.5 4.5v4h-4"/>',
 cost:'<path d="M8.4 10a3.6 3.6 0 117.2 0"/><path d="M6 10h12l2 10H4z"/>',
 todo:'<circle cx="12" cy="12" r="8.4"/><path d="M8.4 12h7M12.6 8.4L16.2 12l-3.6 3.6"/>',
 src:'<circle cx="12" cy="12" r="8.4"/><path d="M12 8v4.4l2.8 1.8"/>',
 drive:'<path d="M4 6h6v6h6v6h4"/>',
 down:'<circle cx="12" cy="12" r="8.4"/><path d="M12 8v8M8.6 12.8L12 16.2l3.4-3.4"/>',
 chev:'<path d="M6 9.5l6 6 6-6"/>'};
function sumIc(k,cls){return '<svg class="'+(cls||'sg-ic')+'" viewBox="0 0 24 24" aria-hidden="true">'+SUM_IC[k]+'</svg>';}
/* the person's own name, or nothing. It knew one label the product gives a
   record, You, so "Web reading" printed as a person called Web on the first
   screen after the funnel, F3 of the 31 October walk. ownName in
   engine/schema.js knows every label the product writes. */
function sumRealName(){
 return capName(ownName(CURP&&CURP.name));}
function sumNameBlock(B,fallback){
 var nm=sumRealName(), first=nm.split(/\s+/)[0]||(fallback?'You':'');
 var line=(CURP&&CURP.who&&CURP.who.line)?'<div class="s-pwho">'+esc(CURP.who.line)+'</div>':'';
 var full=(B.full&&B.full!==first)?'<div class="s-pwho">'+esc(B.full)+'</div>':'';
 return first?'<div class="s-pname">'+esc(first)+'</div>'+full+line:'';}
/* THE HEAD OF THE PAGE, 27 November: the name on the left and Source AI's
   button on the right, on one line, with the gift line under them. "Who this
   is" and its icon are struck, so there is no zone heading any more and no
   coherence ring. On a read profile it is the name and the button. On an
   unread one it is what was entered and nothing else, so a name and a birth
   date still read and a default never does. */
function sumWho(r,B,full){
 /* A NAME IS ENTERED OR IT IS NOT. A blank profile carries the roster word
    You, which is a default and not somebody, so it never counts. */
 if(!full&&!(B.sp||B.N||sumRealName()))return '';
 /* THE GIFT SITS UNDER THE NAME, 20 November, his words on the live page:
    "where it says oscillating 50%, just get rid of that entirely." That was
    sumStatus(), the band, its state and "Where it goes", and the gift rode
    inside it, so the gift stays under the name: tests/gift.js holds that line
    on a new person's first screen, and it was not struck. */
 /* THE MASTHEAD: the name large, then the full name and today on one ruled line */
 var nm=sumNameBlock(B,full), day=new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});
 var first=sumRealName().split(/\s+/)[0]||(full?'You':'');
 var line=(CURP&&CURP.who&&CURP.who.line)?'<div class="s-pwho">'+esc(CURP.who.line)+'</div>':'';
 return '<header class="sg-name" data-grp="who"><div class="s-pl-l">'+(nm?'<h1 class="s-pname">'+esc(first)+'</h1>':'')+'</div>'
  +(typeof sumTalkBtn==='function'?sumTalkBtn(r):'')
  +'<div class="np-date"><span class="s-pwho">'+((B.full&&B.full!==first)?esc(B.full):'')+'</span><time>'+esc(day)+'</time></div>'
  +line+'</header>'+(full?sumGift():'');}
/* THE ROOT ENERGY OF THE NAME, owner, 27 December: "that's where that
   information should go", the page that reads like a newspaper, and "maybe a
   paragraph. On each part of their name." One column a part, straight under
   the masthead: the energy's name, the part, the root and the paragraph. The
   rules and the table are engine/data/nameroots.js. A name nobody entered, or
   one the table does not hold, draws nothing. */
function sumNames(){
 var R=nameRoots(CURP&&CURP.who); if(!R.length)return '';
 return '<section class="sg-names" data-grp="names" data-n="'+Math.min(R.length,3)+'">'+R.map(function(x){
  return '<article class="sg-nm"><h2><span class="sg-nm-n">'+esc(x.nm)+'</span>'
   +(x.label?'<span class="sg-nm-e">'+esc(x.label)+'</span>':'')+'</h2>'
   +'<p>'+esc(x.say)+'</p></article>';}).join('')+'</section>';}
/* THE BAND AND THE GIFT, MOVED OFF THE NAME AND INTO THE INFORMATION COLUMN.
   Read once, at the top of the drivers card (sg-side), next to "What drives
   it" rather than crowding the plate. Both pieces are unchanged, only their
   place moved: tierSay(r) and TIERCOL still carry the band exactly as
   before (design.js's GATE 16 reads `.s-pband b` by class, not by position,
   so it still finds it here), and sumGift() still writes #sumgift with the
   same id and the same sentence tests/gift.js reads on a brand new person's
   first screen (inView at scroll 0 holds: this column sits above the fold
   at the widths that gate opens at).
   NO CALLER SINCE 20 NOVEMBER. His words: "where it says oscillating 50%,
   just get rid of that entirely." That is this block, the band's word, its
   state and Where it goes, so sumFull stopped calling it and the gift moved
   under the plate (sumWho). Kept rather than deleted on the same footing as
   sumOutput below: free for a surface that wants the band, and the tier's
   colour still reads on the plate's own ring. */
function sumStatus(r,B){
 var t=TIER_BY[r.tier]||null;
 /* no band line at all while CQ is still filling: "N laws to answer" was
    exactly the clutter he named, and the ring in the plate already carries
    that state as its own pill (early, partial). Once a tier exists it is
    real, named structure and belongs here. */
 var band=r.tier?('<div class="s-pband"><b style="color:'+(TIERCOL[r.tier]||'var(--ink)')+'">'
   +esc(tierSay(r))+'</b>'+(t&&t.state?'<em>'+esc(t.state)+'</em>':'')+'</div>'
   +(t&&t.toward?'<div class="s-ptoward"><span class="pm-eye">Where it goes</span>'
     +esc(t.toward)+crisisFloor(t)+'</div>':'')):'';
 var gift=sumGift();
 return (band||gift)?'<div class="s-status">'+band+gift+'</div>':'';}
/* THE GIFT, SAID ONCE AND QUIETLY, in the information column now rather than
   under the name on the page a new person lands on (tabLandFirst,
   ui/panels.js). The ruling is "100 patterns, free, with everything
   visible", and the lock now keeps it (lockGift, ui/lock.js), so nothing on
   this page is padlocked while it lasts. This is the one line that says why.
   No count of what is left, no price and no button: the first screen is the
   person's reading, opened, and not a shop. The count is in Billing and on
   the card before a release, where it is spent. Read off the lock's own
   answer, so it goes when the padlocks come back, and never on a worked
   example. The size is GIFT_N and not a typed hundred. */
function sumGift(){
 if(typeof lockGift!=='function'||!lockGift())return '';
 return '<p class="s-src" id="sumgift">Your gift: '+GIFT_N+' '+unp('pattern','patterns','gift')
  +', no card. Everything is open.</p>';}
/* the birth marks, one strip across the page under the story and the roots, so
   neither card has to make room for them and a five or a seven stands level.
   LABELLED "THE CELESTIAL LAYER" now, ruled 3 November, his words: "the
   summary needs to show the celestial layer, a summary of how that works
   through you." The strip itself is unchanged, real Western (sun, moon,
   rising) and Eastern (Chinese year and element) placements off the same
   birth record as the full numerology card, through sumChips, which already
   existed and already read real data (engine/astro.js); it only went
   unlabelled before. */
function sumMarks(B,r){
 var C=B.sp?converge(B.p.nm,r,B.sp):null;
 return C?'<div class="sg-marks" data-grp="marks"><div class="pm-eye">The celestial layer</div>'
  +sumChips(C)+'</div>':'';}
var SUM_OPEN={};
/* THE DAY SLOT MOVED TO THE SIDE. It stood here, under the story and above
   the output row, full width, holding nothing until the daily summary was
   built. It was built on 2 October in ui/daily.js, and it went to this page's
   own side column instead, the right rail, on the funnel review's placement
   (F24): the words go to the side. sumRender paints it; nothing here does. */
/* WHAT THIS STATE CALLS FOR. ritFor is a pure function of the reading and has
   only ever been called from inside the ritual overlay, which opens after a
   release run, which means a person who has not run one has never seen it. */
/* the feeling an address carries, as a name: the ritual calendar's own word
   for it (ritCfWord, ui/ritcal.js), so "Sad" reads Sadness and no second
   word is made for one feeling */
function sumFeel(n){
 var cf=n&&n.cf; if(!cf)return (n&&n.k)||'';
 var w=(typeof ritCfWord==='function')?ritCfWord(cf):String(cf).toLowerCase();
 return w.charAt(0).toUpperCase()+w.slice(1);}
function sumOutput(r){
 var rit=(typeof ritFor==='function')?ritFor(r):null;
 var m=(typeof meterRead==='function')?meterRead(CURP):null;
 var hot=r.loaded.slice().sort(function(a,b){return b.sq-a.sq;})[0];
 /* how much of the reading a release can still reach, from the engine. It
    is expression's headroom since 25 September. CQ is the laws alone and a
    release lifts them only slowly (LIFT_R), so a CQ headroom read almost 0 for
    everybody; what a release moves visibly is the shadow, through expression. */
 var rhead=(typeof exHeadroom==='function')?exHeadroom(r.EX):99;
 var card=function(eye,nm,sub,act){
  return '<div class="s-out">'
   +'<span class="pm-eye">'+eye+'</span>'
   +'<div class="s-out-n">'+esc(nm)+'</div>'
   +(sub?'<div class="s-out-s">'+esc(sub)+'</div>':'')
   +(act||'')+'</div>';};
 /* THE CARD THAT SAYS FIRST GOES FIRST, round RF. "Release this first" stood
    second, under the protocol, so the row's own words and its order
    disagreed and the one card carrying the page's main action was the one a
    person reached second. The release slot leads now in every one of its
    cases, then the protocol, then the marker, which has no button. */
 return '<div class="s-outrow">'
  /* WHAT RELEASE HAS LEFT IN IT, said before the person spends the time, and
     only when there is something to spend it on.

     A release works on the shadow; it cannot manufacture integrity, because
     integrity is the twenty one laws and those move when a person answers
     them or when what they do changes. Measured under the old formula by
     clearing every charge and reading CQ back: Marcus could run every release
     this product would ever offer him and move 0.3, Sofia 1.5, Angela 1.0.
     Since 25 September CQ is the laws alone and a release moves it by
     nothing, so what is measured here is expression, which is CQ times what
     the shadow leaves: the most a release can still give back.

     Four cases, and each says only what is true of it. Something above the
     line, release it. Carrying below the line with room left, release that.
     Carrying with the room gone, name the lever that is not gone. Carrying
     nothing, say so, which is the right answer for the people it is true of
     and was previously said to everybody.

     THIN is 1.5 points of expression. Not a tuned constant: the reading is published
     to plus or minus about thirteen, so a lever with under one and a half in
     it cannot produce a move this instrument would call a reading, and the
     product should not spend a person's fifteen minutes pretending otherwise. */
  +(function(){
    var THIN=1.5;
    /* THE FEELING, NOT THE ADDRESS'S NAME, P0-3 of the inference audit, 23
       October. This card printed the address, "Release this first:
       Victimhood, Root seat", after three entries about a father's death,
       and "Escapism" after three of "I am exhausted". Words never name an
       address: which one is heaviest is the node table and the blueprint
       domain choosing, and the address names are character labels. So the
       card names the feeling the address carries, and leaves the place out
       until the owner rules where a story's charge lands, because today the
       place comes from that same table. The address keeps its name on its
       own drill and on the release card. */
    if(hot)return card('Release this first',sumFeel(hot),
     'Your heaviest address holds it, at '+fmtPct('weight',hot.sq)
      /* ROUND RG. "Points of expression" was a term of art on the same page
         where Expression is a numerology number, so one word meant two
         things a scroll apart. The headroom is coherence held back by the
         charge, which is what exHeadroom measures, and it is said that way. */
      /* AND THE POINTS ARE A PERCENT, 17 October, percent phase 2. The
         headroom is a gap on expression's own scale, nought to a hundred, so
         three points is 3% (PERCENT-FRAMEWORK-2026-10-16.md, item 5), and a
         gap that rounds to nothing says no sentence at all. */
      +(r.unread||!r.complete||fmtPct('expression',rhead)===PCT_DASH?''
        :'. What you carry holds back about '+fmtPct('expression',rhead)+' of your coherence, and release can give it back'),
     '<button class="btn s-oact" data-sout="rel" data-n="'+hot.i+'">Run a release</button>');
    if(r.heaviest&&(r.unread||rhead>=THIN))return card('Release this first',sumFeel(r.heaviest),
     'Your heaviest address is carrying it, below the line, at '+fmtPct('weight',r.heaviest.sq),
     '<button class="btn s-oact" data-sout="rel" data-n="'+r.heaviest.i+'">Run a release</button>');
    /* four words, so it is a label. "now" was the fifth and it was carrying
       nothing: the whole surface is the reading now. */
    /* while CQ is still filling, expression cannot rise above it, so the
       headroom is near 0 whatever is held and the figure says nothing */
    if(!r.complete)return card('What moves the reading','The twenty one laws',
     'Coherence fills as you answer them. Until it is full, release has little to give back',
     '<button class="btn s-oact" data-sout="iq">Answer the laws</button>');
    if(r.heaviest)return card('What moves the reading','The twenty one laws',
     (fmtPct('expression',rhead)!==PCT_DASH?'What you carry holds back about '+fmtPct('expression',rhead)+' of your coherence, and release '
      +'can give it back. Past that only the laws move it, and they move when you answer them or when what you do changes'
      /* under one percent is not nothing, and pass 1 says so: 0.1 of a
         point printed "nothing left" the day this moved to percents */
      :(rhead>=0.05?'Release has under 1% left to give back to your coherence. ':'Release has nothing left to give back to your coherence. ')
      +'What is left is the laws, and they move '
      +'when you answer them or when what you do changes'),
     '<button class="btn s-oact" data-sout="iq">Answer the laws</button>');
    return card('Release this first','Nothing is carrying',
     'No address is holding anything','');}())
  /* A LABEL, NOT A CLAUSE. "The protocol this calls for" is five words and
     came back as "The Protocol This Calls For". card() writes one eyebrow for
     every card in this row, so the fix belongs in the string rather than in a
     per call opt out: the row is driven by the reading, which is what "this
     calls for" was there to say, and the row says it already. */
  /* THE PROTOCOL NAMED NOTHING, round RF. This read rit.nm, rit.how and rit.d,
     and ritFor has never returned any of them: it returns the seat, the track
     and the practice it calls for, under called. So every read profile in the
     roster was told its protocol was "A practice", with nothing under it, on
     the card a person is meant to act on. The practice is named now, with its
     own one line and how long it takes, read off PRACTICE and nowhere else. */
  +(function(){
    var c=rit&&rit.called;
    if(c)return card('The protocol',c.nm,
     /* the length, unless the practice's own line already says it: Active
        Listening's reads "Ten minutes on sound", and a card saying ten
        minutes twice is a card that was not read */
     [c.d||'',(c.min&&!/minute/i.test(c.d||''))?c.min+(c.min===1?' minute.':' minutes.'):'']
      .filter(Boolean).join(' '),
     '<button class="btn s-oact" data-sout="rit">Open it</button>');
    if(rit)return card('The protocol','A practice',
     'Nothing in the library fits this reading yet',
     '<button class="btn s-oact" data-sout="rit">Open it</button>');
    return card('The protocol','Not read yet',
     'Write what happened and this fills in','');}())
  /* A NUMBER CARRIES ITS UNIT. This read "12 away", twelve of what; the
     record card says the same distance, in patterns since 16 October, the
     unit the markers count (meterRead, engine/schema.js). And
     the fallback said "The first one. Open some ground and it appears",
     which is false: markersFor() always returns the ladder, on a reference
     age when there is no birth date, so m.next is null only once every
     marker is behind the person. */
  +(m&&m.next?card('Next marker',m.next.nm,
      m.next.left+(m.next.left===1?' new pattern':' new patterns')+' away','')
    :m?card('Next marker','None left','Every marker is behind you',''):'')
  +'</div>';}

/* THE PAGE'S TEXT AS PLAIN WORDS: tags out and entities back. Read by the voice
   (ui/sumtalk.js). It also held a once per page set of printed sentences until
   27 November (SUM_SAID), for a drivers card that is gone. */
function sumPlain(html){
 return String(html||'').replace(/<[^>]*>/g,' ').replace(/&quot;/g,'"').replace(/&#39;/g,"'")
  .replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/\s+/g,' ');}
function sumFull(r){
 var B=sumBirth();
 /* WHO I AM TODAY AND WHAT SOURCE AI IS SEEING, 27 November, his words for
    this page. The name on the left and her button on the right, the Reading
    directly under them, and under the name only the conversation, which is
    there while it has turns. Struck, each by his naming: Who this is and its
    icon, the 15 percent ring, the three Today fields, What drives it, Your
    Patterns, "Written from the nine axes", the right rail, What is running and
    the masks. The conversation sits above the Reading and not below it,
    because under a long Reading an answer would land off screen from the
    button that asked for it. */
 /* THE THREE PARTS, under the name, 25 December: why the score is not 100.
    Nothing draws for a reading that is not complete. */
 return sumWho(r,B,true)+sumNames()
  +formulaBarHtml(formulaRead(r))
  +'<section id="sumtalk" class="sum-talkp" aria-live="polite">'+(typeof sumTalkPanel==='function'?sumTalkPanel():'')+'</section>'
  +'<section class="sg-card sg-story" data-grp="story"><div class="s-readbox sg-flat">'+sumStory(r)+'</div></section>';}
 /* WHERE EACH STRUCK PART WENT, 27 November. The celestial placements, every
    numerology number, the roots, the domain and the two archetypes are the
    left rail's bars now (ui/sumstack.js). The masks, the seats, the binds and
    integrity over time are Analytics. The functions stay, because Analytics,
    the unread page, personas and the gates still call sumNum, sumChips,
    sumMarks, sumIg, sumConverge and sumOutput by name. sumGlance, sumSeats,
    sumChain, sumNine and the row sumStructRow drew them with were in that
    list or beside it and had no caller at all, measured 12 December by a
    whole word search over atuned_src, tests and tools with comments set
    aside; they went to make room under the packed ceiling for the chord's
    amplitude and tone (engine/charfield.js chordOf). Your
    Patterns, which sumLoopSlot drew here, has no other home since the Field's
    copy went on 14 November, so it is off the product's screens and the
    engine's loopRead stays. Today's summary (#sumday) is no longer painted
    here, so nothing saves a day on opening this page (panels.js, ui.js). */

/* ============================================================
   "THE HEAVIEST OF THE NINE IS SAD AT YOUR WEIGHT OF 97" IS GONE. Ruled 3
   November, his words reading it back verbatim. sumAxes() wrote that
   sentence (and "under it, X, Y, Z are carrying something", and "standing
   against them") as the prose version of the same nine axes sumNine()
   already draws as a compact ring grid two lines above it, real percentages
   on real rings, with no sentence to parse. The prose had one caller
   (sumFull) and no test depends on it (tests/dailyui.js's duplicate-sentence
   probe runs on the page as rendered, not on this function, so it still
   covers the page with sumAxes gone), so it is removed rather than left
   calling nothing. The nine still read here through sumNine() alone, until
   sumNine itself lost its last caller and went, 12 December.
   ============================================================ */



/* ---- one delegated listener for everything on this surface ---- */
function sumWire(){
 var h=document.getElementById('sumbody'); if(!h||h.dataset.wired)return;
 h.dataset.wired='1';
 h.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('[data-sumdo]'); if(!b)return;
  if(b.getAttribute('data-sumdo')==='quick'){setTab(TAB.QUICK);}
  else{setTab(TAB.STORY); if(typeof STV!=='undefined')STV.dash=false;}
  render();});
 /* a fold remembers that it was opened through the next repaint, because
    the surface is rewritten whole whenever a reading changes. toggle does not
    bubble, so it is caught on the way down. */
 h.addEventListener('toggle',sumFoldKeep,true);
 h.addEventListener('click',sumClick);}
/* NAMED, 20 November, and nothing in them changed. They were the two
   anonymous handlers above, and What is running moved to the left rail
   (sumRunPaint) carrying rows whose data-mask this routing already answers,
   so the rail attaches the same two functions rather than a copy of them. */
function sumFoldKeep(ev){var d=ev.target;
 if(d&&d.getAttribute&&d.getAttribute('data-fold'))SUM_OPEN[d.getAttribute('data-fold')]=d.open;}
function sumClick(ev){
  var b=ev.target.closest?ev.target.closest('[data-sout],[data-sp],[data-num],[data-arch],[data-dom],[data-seat],[data-mask],[data-gl],[data-igspan]'):null;
  if(!b)return;
  /* the integrity chart's own span. It repaints the surface rather than the
     chart alone, so the pressed button and the drawn line cannot disagree. */
  var ig=b.getAttribute('data-igspan');
  if(ig){SUM_SPAN=ig; sumRender(); return;}
  /* THE TWO PRIMARY ACTIONS ON THIS PAGE DID NOTHING.

     The output row prints "Open it" under the protocol and "Run a release"
     under the heaviest address, and data-sout was not in the selector above,
     so closest() returned null and the handler returned on its first line.
     Both buttons have been inert since the row was built. They are the only
     two actions on the surface a stranger opens on, so the product's front
     door had no handle on it.

     They go to the surfaces that already exist. Open it opens the ritual
     builder. Run a release picks the one address the card names and opens the
     run, which is the same call the Story panel makes. */
  if(b.hasAttribute('data-sout')){
   var w=b.getAttribute('data-sout');
   if(w==='rit'&&typeof ritOpen==='function'){ritOpen(null);return;}
   if(w==='rel'&&typeof relOpen==='function'){
    var nid=+b.getAttribute('data-n');
    if(!isNaN(nid)){relOpen([nid]);return;}}
   /* the intake, for the person whose release ground is already spent. it is
      the only lever left that moves integrity, so it needs a door from here. */
   if(w==='iq'){setTab(TAB.INTAKE);return;}
   return;}
  if(b.hasAttribute('data-sp'))return runSpDrill(b.getAttribute('data-sp'),b.getAttribute('data-spv'));
  if(b.hasAttribute('data-num'))return runNumDrill(b.getAttribute('data-num'));
  if(b.hasAttribute('data-dom'))return runCellDrill(+b.getAttribute('data-dom'),0);
  if(b.hasAttribute('data-seat')){
   /* runSeatDrill takes the APC entry, not a name. Looked up by band rather
      than passed a string it would then have to parse. */
   var sn=b.getAttribute('data-seat');
   var sc=APC.filter(function(x){return x.b===sn;})[0];
   return sc?runSeatDrill(sc):runCoreDrill();}
  if(b.hasAttribute('data-gl'))return runCoreDrill();
  /* an archetype or a mask has no drill of its own yet, so the core reading is
     the honest destination rather than a button that does nothing. */
  return runCoreDrill();}
