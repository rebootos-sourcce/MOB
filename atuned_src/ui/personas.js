
/* ---- THE MATRIX. 19 domains across, 9 child fetters down. Cells drill. ---- */
/* ITS HOST LEFT THE FIELD'S RAIL, 30 November, with everything under Psyche
   (shell/body.html). This runs at load, unguarded, and $('mx').appendChild on
   a missing host throws; in one joined script that stops every module after
   this one in MANIFEST. So the grid is built only where a host exists, MXC
   stays empty, and syncMx and mxKey, still called from the paint loop and the
   lighting pass, walk nothing. Kept and not deleted, as stDashMasks was, so a
   host put back is the whole of bringing it back. */
const MXC=[], MXH=$('mx');
if(MXH){
for(let rw=0;rw<9;rw++)for(let c=0;c<19;c++){
 const b=document.createElement('button');b.type='button';
 b.title=DOMAINS[c].nm+' meets '+CHILD[rw].nm.toLowerCase();
 b.setAttribute('aria-label',DOMAINS[c].nm+' by '+CHILD[rw].nm);
 b.dataset.c=c;b.dataset.rw=rw;
 b.addEventListener('click',function(){runCellDrill(c,rw);});
 b.addEventListener('mouseenter',function(){
  const seg=W.filter(function(n){
   return Math.min(18,Math.floor(n.slot/(108/19)))===c&&n.cf===CHILD[rw].nm;});
  const held=seg.length?seg.reduce(function(a,n){return a+n.sq;},0)/seg.length:0;
  $('mxk').innerHTML='<b>'+DOMAINS[c].nm+'</b> × <b>'+CHILD[rw].nm+'</b><br>'
   +seg.length+' address'+(seg.length===1?'':'es')+', SQ <b>'+fmtPct('weight',held)+'</b>'
   +((AFFIN[DOMAINS[c].r]||[]).indexOf(CHILD[rw].nm)>=0
     ?'<br><b>1.3× affinity pair</b> for '+DOMAINS[c].r:'');});
 MXH.appendChild(b);MXC.push(b);}
MXH.addEventListener('mouseleave',mxKey);}
/* THE ROOT NAMES CAME OFF THE MATRIX. FV in TASKS.md, his words: "All the
   tools, the spiritual, psycho spiritual, and psycho physiological, on the
   matrix, get rid of the architect engine weaver witness." The tools are this
   rail, divided by those three words on his own ruling in BF2, and the one
   place on it where the four root names stood as labels on a matrix was this
   key: a row of Architect, Engine, Weaver and Witness under the grid. Its
   swatches measured 0 by 0, so what a person saw was four bare words with
   nothing to key them to. The hover line still names a root where a cell is an
   affinity pair, because there it is telling you something about that cell. */
/* AND THE KEY READ THE MODEL ALOUD. "Brightness is the SQ held in that cell"
   and "a 1.3× affinity pair" are a variable name and a weighting constant.
   Said as what a person sees. */
/* HS sweep: the key keeps what the eye cannot work out alone, brightness and
   the gold ring. "Columns are domains, rows are child emotions" repeated the
   label over the grid, and "Press any cell" told a person how to use it. */
function mxKey(){var k=$('mxk'); if(!k)return;
 k.innerHTML='The brighter a cell, the more charge it holds. '
 +'A gold ring marks a pair that weighs more together.';
 /* THE CAPTION'S TERM CARRIES ITS MEANING, 18 November. "9 child emotions" is
    the one place on the Psyche panel that still says the term now that the
    section named for it is gone, so the sentence the table keeps for it
    (engine/data/gloss.js, 'child emotions') is on the caption itself, on hover
    and tap and to a screen reader, and the table entry has a caller. Set from
    the table and never typed, so a sentence that is reworded changes here. */
 var cap=$('mxcap'), ce=unpackOf('child emotions');
 if(cap&&ce){cap.setAttribute('data-tip-k','Child emotions'); cap.setAttribute('data-tip',ce);
  cap.setAttribute('aria-label','19 domains by 9 child emotions. '+ce);}}
function syncMx(){MXC.forEach(function(b){
 const c=+b.dataset.c,rw=+b.dataset.rw,cf=CHILD[rw].nm,D=DOMAINS[c];
 const seg=W.filter(function(n){return Math.min(18,Math.floor(n.slot/(108/19)))===c&&n.cf===cf;});
 const held=seg.length?seg.reduce(function(a,n){return a+n.sq;},0)/seg.length/10:0;
 const base=hx(rootPlain(D.r)).join(',');
 b.style.background='rgba('+base+','+(seg.length?(0.05+held*0.9).toFixed(2):'0.02')+')';
 b.dataset.sel=S.doms.indexOf(c)>=0?'1':'0';
 b.style.outline=(AFFIN[D.r]||[]).indexOf(cf)>=0
  ?('1px solid rgba(223,204,126,'+(S.doms.indexOf(c)>=0?'.95':'.3')+')'):'none';});}

/* ---- spiritual states. behaviour, not definition. every row drills. ---- */
function renderSpirit(){
 var el=$('spirit'); if(!el)return;
 var p=PEOPLE[S.who]||PEOPLE[0], sp=spiritual(p.nm);
 /* A person's own birth data goes into Intake, is saved to CURP.who.born, and
    until now nothing read it. BIRTH.You is null and always was, so the whole
    ephemeris was visible to nine fixtures and to nobody real. spiritualOf was
    written to close exactly this and was never called. It is called here,
    through bornAsBirth, the one translation every reader of who.born shares. */
 if(!sp)sp=spiritualOf(bornAsBirth(CURP));
 if(!sp){
  /* THIS LINE PROMISED A DESIGN TYPE, AND NOTHING COMPUTES ONE. The Type row
     below says unresolved for every birth there is, because the type needs the
     full bodygraph, so a person who entered a date to unlock it found the one
     reading it named still missing. The gene key is what a date does produce.

     And it named what unlocks the section without saying where. Date, time and
     place are asked on Energetics, which is the Intake integer under its bar
     name, and nothing on the Field led there. The door carries the words the
     account page already uses for the same door, and lands on the date field
     rather than on the top of a long page. A sealed profile has no date field
     on the page, so it lands on the sealed card and its edit control. */
  el.innerHTML='<div class="sp-none">No birth data. Date, time and place unlock sun, moon, '
   +'rising, the year animal, life path and the gene key.</div>'
   +'<button class="btn" type="button" id="spgo">Avatar</button>'
   /* a name is not a birth date, so the name's own numbers still read */
   +spNumRows(p.nm,false);
  spNumWire(el);
  /* The focus waits a frame. setTab puts the page back to the top once now and
     once more on the next frame, so a focus made straight after it scrolled the
     date field into view and was then scrolled away from it: measured at 390,
     the field held focus and sat below the bottom edge. Frame callbacks run in
     the order they were queued, so this one lands after that reset. */
  $('spgo').onclick=function(){
   setTab(TAB.INTAKE);
   requestAnimationFrame(function(){var d=$('wdate'); if(d)d.focus();});};
  return;}
 /* ROUND PO. A row carries what its label and its value are, from
    engine/data/gloss.js, as the one tooltip: reachable by tap on a phone and by
    keyboard, and said the same on every surface that shows the same sign. */
 function say(){return Array.prototype.slice.call(arguments).filter(Boolean).join(' ');}
 /* ICONS, NO TEXT, SV18, 5 November. His words on the live panel: "For the
    root energetics, this just needs to be visual only. Icons, no text. Except
    for the numerology keep the numerology numbers." Every row printed three
    columns, Sun, Taurus, earth, and the rail around it prints none: its bars
    are a mark and a figure, its Awareness line a ring of circles. So a row is
    one circle now, reTile below, and the three words it printed ride in the
    tooltip, where round PO already put the meaning, and in the document for a
    screen reader and the gates, the way .rb-sub keeps Flow's caption. The
    meaning is still one tap away, which is V23's third shape: a line with no
    room makes the mark the carrier of its sentence. */
 function row(k,glyph,v,x,dk,dv,tip){return reTile(k,glyph,v,x,dk,dv,tip,false);}
 function nrow(k,glyph,v,x,dk,dv,tip,pill){return reTile(k,glyph,v,x,dk,dv,tip,true,pill);}
 /* ONE SHAPE FOR EVERY READING THE RECORD CANNOT SETTLE. Rising was the only
    row that said so, and the moon, both gates and the gene key beside it were
    printed off an instant the engine had guessed by reading an unlocated
    birthplace as Greenwich. The engine now returns null for any of them that
    the missing offset could change, and a null is only ever this row: static,
    because a drill into a value nobody read would be the same claim again.
    What settles all of them is the offset and not the horizon, so the row asks
    for a time zone, which the owner ruled is how a person supplies it. With a
    zone given the only thing left open is a clock reading that the clocks
    going back or forward made happen twice or not at all. */
 /* the tile keeps this shape: static, a dash where the mark would be, which is
    the honest glyph for a value nobody read (V19), and the reason in its
    tooltip and in its spoken name */
 function unres(k,x){
  /* rl-off: on the Summary a placement the record cannot settle is one of
     the dim marks, ui/railtiles.js rlSumPaint; the class draws nothing
     anywhere else */
  return '<div class="sp-row static sp-tile rl-off" tabindex="0" data-tip-k="'+esc(k)+'" data-tip-t="unresolved"'
   +' data-tip="'+esc(x.charAt(0).toUpperCase()+x.slice(1)+'.')+'" aria-label="'+esc(k+', unresolved, '+x+'.')+'">'
   +'<span class="sp-tg sp-tdash" aria-hidden="true">–</span>'
   +'<span class="sp-said"><span class="sp-k">'+k+'</span> <span class="sp-v">unresolved</span> '
   +'<span class="sp-x">'+x+'</span></span></div>';}
 var noPlace='needs a birthplace the instrument can locate';
 /* short when nothing was given, because it sits beside five rows in a rail
    264 wide and the long form wrapped to four lines on every one of them */
 /* An untimed birth is refused for its day and not its offset. Chosen on
    needsZone alone its moon and gates would read 'the clocks changed at
    that hour', because an untimed record never needs a zone. */
 var noZone=sp.needsTime?'needs a birth time'
  :!sp.needsZone?'the clocks changed at that hour'
  :sp.birth.z?'needs a time zone the instrument can read':'needs a birth time zone';
 /* EVERY HEADING CARRIES ITS SYSTEM'S MARK, FV: "everything should have an
    icon." SYSGLYPH in ui/component.js, the same four the summary on the right
    rail lights in its band, so a system reads as the same thing on both. */
 /* AND THE FOUR HEADINGS ARE THE CHOICE NOW, SV18. His words: "Any of these
    groups I select, like if I select Western, I get the combination of sun,
    moon, rising in my summary. If I select Eastern, I get the combination
    Earth and goat." The four systems were drawn twice, as circles in a
    picture nobody could press (rlMeetHtml, role img) and as headings over
    rows that were always all open, so nothing he pressed chose anything. The
    heading is the press: one circle per system in the rail's own ring, and a
    pressed one shows its line of tiles. Each line closes its own heading's
    tiles, so a system's mark leads the line it chose. */
 function hd(k,t){var on=!!RE_SEL[k];
  return '<button type="button" class="sp-hd sp-sys'+(on?' on':'')+'" data-sys="'+k+'" aria-pressed="'+on+'"'
   +' data-tip-t="'+esc(t)+'" data-tip="'+esc(unpackOf(t.toLowerCase())||t)+'"'
   +' aria-label="'+esc(t+'. Shows or hides its readings.')+'">'
   +'<svg class="sp-hi" viewBox="0 0 24 24" aria-hidden="true">'+SYSGLYPH[k]+'</svg>'
   +'<span class="sp-said">'+esc(t)+'</span></button>';}
 /* the tiles wrap inside their own column, so Number's seven circles break
    onto a second row that starts under the first tile and not under the
    system's mark, where it read as a second system with no mark */
 function line(k,tiles){return '<div class="sp-line" data-sys="'+k+'"'+(RE_SEL[k]?'':' hidden')+'>'
  +'<svg class="sp-lm" viewBox="0 0 24 24" aria-hidden="true">'+SYSGLYPH[k]+'</svg>'
  +'<span class="sp-tiles">'+tiles+'</span></div>';}
 /* THE EASTERN ROWS SAY WHAT THEY DO, as the number rows beside them always
    have. Their third column was empty, so the only two rows on the rail with
    nothing to say were the two whose behaviour lines, CH_RUNS and CE_RUNS,
    were already written and opening in their drills. And the year carries the
    element's own mark, the one the Summary's chip for the same year uses. */
 var cic=(typeof CELEM_IC!=='undefined'&&CELEM_IC[sp.celem])||'';
 /* THE PICTURE OF WHAT MEETS WHAT CAME OFF THE HEAD OF THIS SECTION, SV18:
    "this design element looks nothing like the left side of the menu."
    rlMeetHtml in ui/railtiles.js drew it, and it is left there unchanged,
    unread, so the call is one line to put back. What the four systems say
    together was the Energetic summary's job, and he hid that the same day. */
 reSelRead();
 /* the birth itself, which no system owns: one mark, the pin SYSGLYPH
    already carries, with the day and the place in its tooltip and the two
    rows the gates read kept in the document beside it. Every part is escaped,
    main's rule from the row this replaced: all of it comes from the record,
    and a record can arrive by link or paste carrying markup the boundary did
    not write. */
 var bornSay=[sp.birth.d,sp.birth.t].filter(Boolean).join(' ')+(sp.birth.p?', '+sp.birth.p:'')+(sp.birth.z?', '+sp.birth.z:'');
 var born='<div class="sp-tile sp-born" tabindex="0" data-tip-t="Born" data-tip="'+esc(bornSay)+'" aria-label="'+esc('Born, '+bornSay)+'">'
  +'<span class="sp-tg" aria-hidden="true"><svg class="sp-gi" viewBox="0 0 24 24">'+SYSGLYPH.born+'</svg></span>'
  +'<span class="sp-said"><span class="sp-row static"><span class="sp-k">When</span> <span class="sp-v">'
  +esc(sp.birth.d)+'</span> <span class="sp-x">'+esc(sp.birth.t||'')+'</span></span>'
  +'<span class="sp-row static"><span class="sp-k">Where</span> <span class="sp-v">'
  +esc(sp.birth.p)+'</span> <span class="sp-x">'+esc(sp.birth.z||'')+'</span></span></span></div>';
 /* a gate is printed as "gate 23.4" in its spoken name and as 23.4 in its
    pill: the pill has no room for the word, and the tooltip's kicker says it */
 var gnum=function(g){return g.gate+'.'+g.line;};
 el.innerHTML='<div class="sp-sysrow">'+hd('W','Western')+hd('E','Eastern')+hd('N','Western numerology')+hd('D','Design')+born+'</div>'
  +line('W',
  (sp.sun?row('Sun',ZGLYPH[sp.sun],sp.sun,sp.sunEl,'sign',null,say(unpackOf('sun sign'),unpackOf(sp.sun,'sign'))):unres('Sun',noZone))
  +(sp.moon?row('Moon',ZGLYPH[sp.moon],sp.moon,sp.moonEl,'sign',null,say(unpackOf('moon sign'),unpackOf(sp.moon,'sign'))):unres('Moon',noZone))
  /* The ascendant is the one reading that needs a place, because it is the
     degree rising on the horizon and that depends on where the horizon was.
     A blank row says nothing, so the row says what is missing and why. */
  +(sp.rising
    ? row('Rising',ZGLYPH[sp.rising],sp.rising,sp.risingEl,'sign',null,say(unpackOf('rising sign'),unpackOf(sp.rising,'sign')))
    /* a zone gives a horizon now, so a timed Rising with one that is still
       refused is the clock change and not a missing place */
    : unres('Rising',sp.needsTime?'needs a birth time':sp.needsPlace?noPlace:noZone)))
  /* EARTH AND GOAT IS ONE TILE, SV18. They are one reading, the year, its
     element and its animal, and as two rows they both wore the element's
     mark, which as two circles side by side is one picture twice. The year
     animals have no drawn mark in this product, so the tile wears the
     element's and its tooltip says both halves, from the same two gloss
     entries the two rows carried. The element's own drill is still the
     Summary's chip for it (sumChips, ui/summary.js). */
  /* the year is null for an untimed birth on the Li Chun day, where the hour
     decides the animal (chineseYear, engine/birth.js), and is that row then */
  +line('E',
   (sp.chinese?row('Year',cic,sp.celem+' '+sp.chinese,CH_RUNS[sp.chinese]||'','chinese',sp.chinese,
    say(unpackOf('year animal'),unpackOf(sp.chinese,'animal'),unpackOf('year element'),unpackOf(sp.celem,'year')))
    :unres('Year','needs a birth time')))
  +line('N',
   nrow('Life path',NUMFIELD_IC.path,String(sp.lp),sp.lpMean,'lp',String(sp.lp),say(unpackOf('life path'),unpackOf('path:'+sp.lp)))
  +(sp.master?nrow('Master',NUMFIELD_IC.master,String(sp.master),'survives reduction','lp',String(sp.master),unpackOf('master number')):'')
  +spNumRows(p.nm,true))
  /* the personality and design gates are real and computed. the type is
     not, and it was a row that said so on every birth there is; it is a
     tile nobody could ever fill, so it is not drawn, and the drill for the
     profile still says the type needs the full bodygraph. */
  /* These three fell back to the word unresolved inside a drill button, with
     the explanation of a value that was not there beside it. The fallback
     could not fire until the engine learned to refuse, and now it can. */
  +line('D',
   (sp.hd.profile?nrow('Profile',DESIGNFIELD_IC.profile,sp.hd.profile,'personality line over design line','hd',sp.hd.profile,unpackOf('profile'))
    :unres('Profile',noZone))
  +(sp.hd.personality?nrow('Personality',DESIGNFIELD_IC.personality,'gate '+gnum(sp.hd.personality),
    'the sun at birth','gk',String(sp.hd.personality.gate),
    say(unpackOf('personality gate'),unpackOf('gate'),unpackOf('line')),gnum(sp.hd.personality)):unres('Personality',noZone))
  +(sp.hd.design?nrow('Design',DESIGNFIELD_IC.design,'gate '+gnum(sp.hd.design),
    'the sun 88 degrees earlier','gk',String(sp.hd.design.gate),
    say(unpackOf('design gate'),unpackOf('gate'),unpackOf('line')),gnum(sp.hd.design)):unres('Design',noZone))
  /* this printed null.null the moment the engine could return no gate */
  +(sp.gk.gate!=null?nrow('Gene key',DESIGNFIELD_IC.genekey,gnum(sp.gk),'the gate the sun occupied','gk',
    gnum(sp.gk),say(unpackOf('gene key'),unpackOf('gate'),unpackOf('line'))):unres('Gene key',noZone)));
 el.querySelectorAll('[data-sp]').forEach(function(btn){
  btn.onclick=function(){runSpDrill(btn.getAttribute('data-sp'),btn.getAttribute('data-spv'));};});
 reSelWire(el);
 spNumWire(el);}
/* WHAT THE BIRTH SUGGESTS IS GONE FROM ROOT ENERGETICS, 1 December, his red
   X on screenshot 117: "suggested by your birth... sage, first archetype,
   use." Found on the real rail before it came off: it was bsHtml's block, the
   last thing under Celestial, a line saying Suggested by your birth over a
   row reading Sage, first archetype, and a Use button. bsHtml and bsWire had
   no other caller and went with it. birthSuggest stays in engine/birth.js,
   held by tests/engine.js, so the reading is one call away if a surface asks
   for it again; nothing a person chose is touched, because Use was the only
   writer and it wrote only on a press. */
/* WHICH OF THE FOUR SYSTEMS ARE CHOSEN. Western on arrival, because it is
   the one he named first and a section that opens on nothing chosen is a row
   of four circles and an empty space. Kept in the browser store as a
   convenience, the way the Field's own view is (fviewGet, ui/rings.js): it is
   how this person likes to look, not a reading about them, so it is never on
   the profile, and a store that cannot be read gives Western. */
/* AND WESTERN NUMEROLOGY ARRIVES OPEN BESIDE IT, 1 December, his note on
   screenshot 117: Root Energetics "is missing a Western numerology option".
   It was not missing, it was shut and misnamed. The one numerology this
   engine carries is Pythagorean (engine/numerology.js, "the system the codex
   uses"), which is the Western system, and it stood behind the fourth
   circle as Number, shut on arrival, so a rail that opened on Western showed
   the sun, the moon and the rising and no number at all. No second system
   was added: there is no Chaldean or other table anywhere in engine/data,
   and a number table is not something to invent. Its circle is named
   Western numerology now (the hd call below) and it opens with Western. A
   choice already kept in the store is the person's and still wins. */
var RE_SEL={W:1,N:1}, RE_SEL_READ=false;
function reSelRead(){
 if(RE_SEL_READ)return; RE_SEL_READ=true;
 try{var v=STORE.get('resel');
  if(typeof v==='string'&&/^[WEND]*$/.test(v)){RE_SEL={}; v.split('').forEach(function(k){RE_SEL[k]=1;});}}
 catch(e){}}
/* a press shows or hides that system's line and nothing else: no render, so
   a tooltip open on another tile stays where it is */
function reSelWire(el){
 el.querySelectorAll('.sp-sys').forEach(function(b){
  b.onclick=function(){
   var k=b.getAttribute('data-sys'), on=!RE_SEL[k];
   if(on)RE_SEL[k]=1; else delete RE_SEL[k];
   b.classList.toggle('on',on); b.setAttribute('aria-pressed',String(on));
   var ln=el.querySelector('.sp-line[data-sys="'+k+'"]'); if(ln)ln.hidden=!on;
   try{STORE.set('resel',Object.keys(RE_SEL).join(''));}catch(e){}};});}
/* ONE READING, ONE CIRCLE. The rail's own object: a ring with the mark
   inside it, 38 across inside the 44 target, which is what the Awareness
   line's domain and archetype already are (awC, ui/railtiles.js), and where
   the reading is a number it rides in a pill at the lower right, which is
   the glass bar's grammar (fbOrb, ui/fieldbar.js). The kicker, the title and
   the meaning are the tooltip's; the same three words are kept in the
   document, clipped off the screen, for the spoken name and for the gates
   that read a row by its label. A sign is the sign's own character, forced
   to its text form with VS15 so a device does not paint it as a coloured
   emoji, which is what it was doing beside ring icons. */
function reTile(k,glyph,v,x,dk,dv,tip,num,pill){
 var mark=glyph?(glyph.charAt(0)==='<'?'<svg class="sp-gi" viewBox="0 0 24 24">'+glyph+'</svg>'
  :'<em class="sp-g">'+glyph+'︎</em>'):'';
 var pv=num?(pill!=null?pill:v):'';
 return '<button type="button" class="sp-row sp-tile'+(num?' sp-num':'')+'" data-sp="'+dk+'" data-spv="'+esc(dv||v)+'"'
  +' data-tip-k="'+esc(k)+'" data-tip-t="'+esc(v+(x?', '+x:''))+'" data-tip="'+esc(tip||v)+'"'
  +' aria-label="'+esc(k+', '+v+(x?', '+x:'')+'. Opens the reading.')+'">'
  +'<span class="sp-tg" aria-hidden="true">'+mark+'</span>'
  +(pv?'<b class="sp-tn" aria-hidden="true">'+esc(pv)+'</b>':'')
  +'<span class="sp-said"><span class="sp-k">'+esc(k)+'</span> <span class="sp-v">'+esc(v)+'</span> '
  +'<span class="sp-x">'+esc(x||'')+'</span></span></button>';}
/* ALL HIS NUMEROLOGY, IN ROOT ENERGETICS. EZ in TASKS.md: "I need all my
   numerology stuff." This section carried the life path and a master and
   nothing else, while the name's own numbers, expression, soul urge,
   personality, birthday and maturity, were computed by numerologyOf and read
   only on the Summary. They read here too, off the same call with the same
   arguments sumNum makes, so the rail and the Summary cannot disagree, and
   each row is the door the Summary's row is, runNumDrill.

   ONLY OFF A NAME THAT IS SOMEBODY'S. numerologyOf falls back to the roster
   name, and a blank profile's roster name is You, so a reading of the word
   You would print under a header saying these are your numbers. sumNum met
   the same fallback and guards it on an unread field; here the guard is the
   name itself, because a person who has typed their name and nothing else has
   a real expression number and no reading yet. */
function spNumRows(nm,under){
 var real=numFullName(CURP)||(typeof FULLNAME!=='undefined'&&FULLNAME[nm]);
 if(!real)return '';
 var N=numerologyOf(nm,CURP); if(!N)return '';
 /* the life path row above is spiritual's own and drills on its own terms, so
    under it this one would be the same number twice */
 var K=(under?[]:['lifePath']).concat(['expression','soul','personality','birthday','maturity']);
 /* each number is reTile's circle, SV18, the number in its pill: "Except for
    the numerology keep the numerology numbers." Its door is still runNumDrill
    by data-num, so the attribute the tile is built with is swapped in, and
    the spoken value is the number alone, which is what .sp-v has always held */
 var rows=K.filter(function(k){return N[k]!==null&&N[k]!==undefined;}).map(function(k){
  var lab=NUM_LABEL[k]||k, nsay=unpackOf(lab.toLowerCase()), n=String(N[k]);
  return reTile(lab,NUMFIELD_IC[k]||'',n,spNumSays(k,N[k]),'','',nsay||lab+' '+n,true)
   .replace(/ data-sp="" data-spv="[^"]*"/,' data-num="'+k+'"');}).join('');
 /* with no birth data this line stands alone under the refusal, with no
    choice of systems above it, so it carries its own system's mark */
 return rows?(under?rows:'<div class="sp-line" data-sys="N"><svg class="sp-lm" viewBox="0 0 24 24" aria-hidden="true">'
  +SYSGLYPH.N+'</svg><span class="sp-tiles">'+rows+'</span></div>'):'';}
/* ONE KIND OF NOTE IN ONE COLUMN. The path row beside these says its number
   by the verb, moves, and so do expression, soul urge and personality by
   theirs. Maturity printed the number's title, "The one who tends", capital
   and all, in the column where every other row printed what it does, and the
   birthday printed nothing. Both say their verb now, the birthday off the day
   reduced, which is how its meaning is read. */
function spNumSays(k,v){
 if(k==='maturity'||k==='birthday'){var d=k==='birthday'?numReduce(v):v;return LPMEAN[d]||'';}
 return numSays(k,v)||'';}
function spNumWire(el){
 el.querySelectorAll('[data-num]').forEach(function(btn){
  btn.onclick=function(){runNumDrill(btn.getAttribute('data-num'));};});}

/* ---- the compass. where coherence sits, and how far it swings. ---- */
/* THE OSCILLATING BAND, BUILT ONCE AND MOVED EVERY FRAME.

   This wrote its whole SVG through innerHTML on every animation frame, and it
   is called from the rAF loop while the Field is up. Measured on the Field at
   1600x1000: 59.96 forced layouts and 59.96 style recalculations per second,
   which is one of each per frame, from this one write.

   Only four nodes move. Everything else is a function of the reading and is
   the same on every frame until the reading changes. So the picture is built
   when its signature changes and the marker is moved by attribute writes after
   that, which the compositor takes without a layout. The drift is deliberately
   not in the signature, because the drift is the thing that moves.

   REDUCED gets the end state rather than a slower one: drift is already zero
   under it, so the signature never changes and nothing is rewritten at all. */
var POL2={sig:null,el:null,mv:null,yB:0,dy:0};
/* WHERE COHERENCE SWINGS, on its own scale. The band narrows as coherence
   rises: tight alignment leaves little room to wander, a decohering field
   ranges wide. Lifted out of renderPol2 unchanged, because the Field's two
   renditions draw the same range round their core, and two copies of one
   formula are two places for one range to be drawn two sizes. */
function cqRange(cq){
 cq=Math.max(0,Math.min(100,cq));
 var swing=(1-cq/100), band=2.5+swing*swing*26;
 return {cq:cq, band:band, lo:Math.max(0,cq-band/2), hi:Math.min(100,cq+band/2)};}
function renderPol2(r){
 var el=$('pol2'); if(!el)return;
 /* the labels sit at x+20 and run right, so a 58 wide box cut them off.
    the box is wide enough to hold what it draws. */
 var H=360,Wd=104,top=30,bot=H-30,x=34;
 var rg=cqRange(r.CQ), cq=rg.cq, bandPts=rg.band;
 var t=REDUCED?0:S.t;
 /* one wander, rbDrift (ui/component.js), shared with the CQ edge of the
    rail's pair bar, so the marker and the bar swing as one */
 var drift=REDUCED?0:rbDrift(t);
 var live=cq+drift*(bandPts/2);
 var y=bot-(Math.max(0,Math.min(100,live))/100)*(bot-top);
 /* the marker is DRAWN at the undrifted position and MOVED from there */
 var yB=bot-(Math.max(0,Math.min(100,cq))/100)*(bot-top);
 var mid=bot-(bot-top)*0.50, y60=bot-(bot-top)*0.60, y40=bot-(bot-top)*0.40;
 var up=cq>=50, gc=GOLD, rc=PAL.Root;
 var mc=up?gc:rc;
 /* THE SIGNATURE IS CHECKED BEFORE THE PICTURE IS BUILT, not after. Building
    twenty five SVG nodes into a string and then discovering the string was not
    needed is the same work as writing it. On the Field this ran every frame. */
 var sig=[Math.round(cq*100),Math.round(bandPts*100),r.unread?1:0,up?1:0,mc,
          REDUCED?1:0,Wd,H].join('|');
 if(POL2.sig===sig&&POL2.el===el&&el.firstChild){
  /* HALF PIXEL STEPS, NOT HUNDREDTHS. The drift is slow, about a quarter
     of a pixel a frame, and a transform written to two decimals changed on
     every frame, so the marker's layer was re-composited sixty times a
     second under translucent panes. Measured on the Field under glass, with a
     second page open as the design gate keeps one: 22.5 frames a second on
     Gordon, and 23.3, 26.1 and 23.2 on Diane, Rosa and James before the CQ
     rebuild touched anything. Gordon alone passed, because his old CQ of 0.8
     pinned the marker at the floor where the drift clamps and nothing was
     written. At half pixel steps, which is a whole device pixel on a 2x
     screen, the write lands every few frames: glass 35.9 on Gordon and 35.5
     on Diane, and every other lighting back near 60. */
  var dy0=Math.round((y-POL2.yB)*2)/2;
  if(POL2.mv&&dy0!==POL2.dy){POL2.mv.style.transform='translateY('+dy0+'px)';POL2.dy=dy0;}
  return;}
 var s='<svg viewBox="0 0 '+Wd+' '+H+'" preserveAspectRatio="xMidYMid meet" aria-hidden="true">';
 s+='<line x1="'+x+'" y1="'+top+'" x2="'+x+'" y2="'+mid+'" stroke="'+gc+'" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>';
 s+='<line x1="'+x+'" y1="'+mid+'" x2="'+x+'" y2="'+bot+'" stroke="'+rc+'" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>';
 s+='<rect x="'+(x-5)+'" y="'+y60+'" width="10" height="'+(y40-y60).toFixed(1)+'" rx="2" fill="rgba(128,128,128,.10)"/>';
 [[60,y60],[50,mid],[40,y40]].forEach(function(tk){
  s+='<line x1="'+(x-6)+'" y1="'+tk[1]+'" x2="'+(x+6)+'" y2="'+tk[1]+'" stroke="rgba(128,128,128,.34)" stroke-width="1"/>';
  /* the scale in the marker's own unit, 17 October, percent phase 2: a tick
     at 60 beside a marker reading 62% would be two units on one axis */
  s+='<text x="'+(x-10)+'" y="'+(tk[1]+3.5)+'" text-anchor="end" class="pol2-t">'+tk[0]+'%</text>';});
 /* THE TWO ENDS ARE DOORS. The compass was a picture of a direction with
    nothing at either end of it. The top of the cone is anchored by the
    twelve, the bottom by the blueprint and the nine circles, and both are
    behaviours rather than figures. Each end carries its own hit box, which
    is generous because the glyphs are small, and opens its own roster. */
 s+='<g class="p2end" data-polend="up" opacity="'+(up?1:.35)+'">'
  +'<rect x="'+(x-22)+'" y="'+(top-30)+'" width="44" height="34" fill="transparent"/>'
  +'<ellipse cx="'+x+'" cy="'+(top-15)+'" rx="8" ry="3.2" fill="none" stroke="'+gc+'" stroke-width="1.6"/>'
  +'<path d="M'+(x-7)+' '+(top-4)+' Q'+x+' '+(top-11)+' '+(x+7)+' '+(top-4)+'" fill="none" stroke="'+gc+'" stroke-width="1.3" opacity=".6"/></g>';
 s+='<g class="p2end" data-polend="dn" opacity="'+(up?.35:1)+'">'
  +'<rect x="'+(x-22)+'" y="'+(bot)+'" width="44" height="32" fill="transparent"/>'
  +'<path d="M'+x+' '+(bot+22)+' L'+x+' '+(bot+11)+'" stroke="'+rc+'" stroke-width="1.8" fill="none"/>'
  +'<path d="M'+(x-6)+' '+(bot+11)+' L'+(x-6)+' '+(bot+4)+' M'+x+' '+(bot+11)+' L'+x+' '+(bot+2)
  +' M'+(x+6)+' '+(bot+11)+' L'+(x+6)+' '+(bot+4)+'" stroke="'+rc+'" stroke-width="1.5" fill="none"/>'
  +'<path d="M'+(x-7)+' '+(bot+11)+' L'+(x+7)+' '+(bot+11)+'" stroke="'+rc+'" stroke-width="1.5" fill="none"/></g>';
 /* THE RANGE IS A PILL NOW, AND "SWING 11" IS GONE.
    Ruled: "where is this swing 11, get rid of that", and with it the whole
    class, "100 plus minus 12, swing 11, that shit has to all go". A figure
    with a tolerance stapled to it is a lab readout. And the replacement was
    ruled in the same breath: "give a pill to the lower right side of the
    number of the coherence slider, like it oscillates within the person's
    range." So the range is drawn and never stated.

    What was here drew the range twice and said it a third time: a seven wide
    wash on the line at .16, which is the smudge proto/dials names (an
    interval is defined by its ends, and a fill with no ends has none), plus
    the words above it. One drawing, and it is the pill: a capsule on the
    axis's own scale with a hairline giving it its two ends, sitting in the
    column right of the number, with the marker's crossbar riding inside it.
    The number keeps its place because it labels the marker, not the range.

    AND IT DOES NOT DRAW OFF THE DEFAULTS. bandPts is widest at coherence
    nought, so an empty field drew the widest range this instrument can
    report, which is it reporting on itself as though it had read somebody.
    Same rule the number two lines down already kept and this did not.

    THE COLUMN IS FIXED AND IT IS FIXED WHERE IT IS FOR A REASON. The number
    starts at x+20 and is set in the tabular face at 11px, so three digits
    reach x+40, and coherence can round to 100. A pill that slid left when
    the reading dropped under ten would be a frame that moves, and a frame
    that moves cannot be read against. So it sits at the tightest column that
    clears the widest number this axis can print, and it stays there. */
 /* AND THE PILL IS GONE, round LU, 29 September, reversing the ruling quoted
    above. His words, with a screenshot of Gordon at 19 and a circle drawn
    round it: "on the heaven and hell item on the field page, the halo and
    pitchfork, there's a little pill to the right of the arrow that got
    introduced, I want that removed." The capsule went and so did the crossbar
    that rode inside it, because a tick with no capsule round it is a mark
    pointing at nothing. The range is still drawn: the marker's own drift below
    moves through it, bandPts wide, so how far it wanders is the range. */
 /* the marker and its number ride in one group so the frame to frame move is a
    single compositor transform rather than four geometry writes */
 s+='<g class="pol2-mv">';
 s+='<path class="pol2-mk" d="M'+(x+9)+' '+yB.toFixed(1)+' L'+(x+17)+' '+(yB-4.5).toFixed(1)+' L'+(x+17)+' '+(yB+4.5).toFixed(1)+' Z" fill="'+mc+'"/>';
 s+='<circle class="pol2-dot" cx="'+x+'" cy="'+yB.toFixed(1)+'" r="3.6" fill="'+mc+'"/>';
 s+='<circle class="pol2-ring" cx="'+x+'" cy="'+yB.toFixed(1)+'" r="7" fill="none" stroke="'+mc+'" stroke-width="1" opacity=".45"/>';
 /* not off the defaults. the marker still sits where the arithmetic puts it,
    because the picture of an unread field is a real picture, but the number
    beside it is not printed until somebody has entered something. */
 s+='<text x="'+(x+20)+'" y="'+(yB+4).toFixed(1)+'" class="pol2-c" style="fill:'+mc+'">'
  +fmtPct('cq',cq,{unread:r.unread})+'</text></g>';
 el.innerHTML=s+'</svg>';
 POL2.sig=sig; POL2.el=el; POL2.yB=yB;
 POL2.mv=el.querySelector('.pol2-mv');
 if(POL2.mv)POL2.mv.style.transform='translateY(0px)';
 POL2.dy=0;}

/* ---- accuracy. one value, given room. B19 scope. ---- */
function renderAcc(r){
 var el=$('acc'); if(!el)return;
 var a=accuracy(r), w=[];
 if(a.cov<21) w.push((21-a.cov)+' law'+(21-a.cov===1?'':'s')+' not answered yet');
 if(a.signal<70) w.push(a.signal>0?'signal '+fmtPct('signal',a.signal)+', '+a.held+' held':'no signal yet');
 if(a.exq<0.7) w.push(a.exq>=0.005&&!r.unread?'expression '+fmtPct('exq',a.exq):'no expression yet');
 if(a.deg) w.push(a.deg+(a.deg>1?' pairs':' pair')+' of patterns too alike to tell apart');
 /* This was a figure and three lines of diagnostics, 325 by 140, parked in
    the bottom corner of the stage. A circle inside a rectangle leaves the
    corners free, but not that much of them: the block reached into the wheel
    and the wheel had to give up radius to clear it, which is why the field
    was rendering small. The figure stays on the stage. The three lines move
    into the drill, which is where a person asks for them, and the figure
    becomes a button, because the house rule is that a number on the stage
    has a door. */
 /* and not off the defaults either. A field nobody has entered anything into
    identifies with nothing, and printing a percentage against that is the
    instrument reporting on itself as though it had read somebody. */
 var un=r.unread;
 /* ACCURACY. He did not know what family match meant either, and said to
    just use the word accuracy. It is what he has called this number from the
    beginning.

    THE LABEL GOES TO THE LEFT OF THE FIGURE. Ruled: "the text to the right of
    it, I don't know what that is, but that should go to the left of it."

    He did not recognise it because it said Identification, which is a
    truncation of family identification and names nothing on its own. It says
    what it is now, and it says what the number is out of, which is the
    standing rule: a number without its scale does not print.

    AND THE INTERVAL CAME OFF IT. Ruled: "get rid of where it says 50 in the
    lower right hand corner, is accuracy of 100 plus or minus 12." This line
    read "of 100, plus or minus 12" under the word Accuracy, which is a lab
    readout printed on a stage. The scale stays, because the rule above still
    holds and a number without its scale does not print. What went is the
    tolerance stapled to it.

    The spread is not lost and it is not hidden. runAccDrill names every
    thing widening it, by name, as facts a person can act on: laws still at
    the default, signal, expression, degenerate pairs. A list of causes is
    the honest half. A number nobody can act on was the decoration. */
 /* AND THEN THE SCALE CAME OFF TOO. Ruled 26 September, CH in TASKS.md:
    "the modelled accuracy, we just want the word accuracy, we don't need
    anything else after that." That reverses the paragraph above on the scale,
    and it is his rule to reverse: the figure sits in a ring, and the ring's
    fill is the share, so the scale is drawn rather than printed, which is V18's
    own settlement for a range. The empty state went with it for the same
    reason. The ring already holds a dash on an unread field, which is the
    value's one wording for not read yet, so a second line saying so under the
    word was the same state printed twice. */
 /* THE EYE, round 14's window controls (rule 4: "zoom 83% / fit 1.0x / eye"):
    the room's wash behind the field, the 'shadow' layer, on and off. A real
    layer a person can see go, so the press is honest (rule 128). */
 el.innerHTML='<button type="button" id="fieye" aria-pressed="true" aria-label="The room behind the field"'
  +' data-tip-t="The room" data-tip="Shows or hides the room\'s wash behind the field. The field itself stays.">'
  +'<svg class="gl" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.8 12.3L5 10L6 8.7L6.9 7.7L7.7 7.2L8.9 6.8L10.8 6.5L12.4 6.5L13.7 6.7L14.6 6.8L15.5 7.1L16 7.4L17.1 8.1L18.6 9.3L19.8 10.5L20.6 11.6L20.7 12L20.7 12.4L20.4 13.2L19.8 14L18.1 15.6L16.5 16.8L15.6 17.2L14.7 17.4L13.1 17.6L11.1 17.6L9.5 17.3L8.3 16.9L7.6 16.5L6.6 15.7L4 13L2.9 11.6L2.7 11.5L2.7 11.4L3.3 11.1L3.7 10.8L3.7 10.5L3.5 10.3L3.3 10.3L2.6 10.6L1.8 11.2L1.7 11.8L1.8 12.3L3 14.3L4.5 16.3L5.9 17.5L6.9 18.2L8.4 18.8L9.9 19.1L12.1 19.2L13.9 19.1L15.1 18.8L16.5 18.2L17.4 17.6L19.7 15.9L21.3 14.3L21.8 13.7L22.2 12.9L22.5 12L22.5 11.4L22.2 10.6L21.3 9.2L19.7 7.6L18 6.2L16.6 5.4L15.5 5L13.6 4.7L11.7 4.7L9.9 4.8L8.4 5.2L7 5.9L5.7 6.9L4.7 8L3.8 9.1L2 11.7L1.9 12L2.1 12.4L2.4 12.5Z" style="fill:currentColor"/><path d="M12 9.6L12.5 9.9L13.3 10.5L13.7 11.1L13.9 11.5L14 12.2L14 12.7L13.7 13.4L13.4 13.8L12.9 14.1L12.4 14.2L11.9 14.2L11.4 14L10.9 13.8L10.4 13.3L10.1 12.9L9.9 12.4L9.8 11.9L9.9 11.4L10.2 10.7L10.7 10L11.4 9.6L12.3 9.3L12.4 9L12.3 8.7L12.1 8.6L11.6 8.6L10.8 8.7L10 9L9.3 9.5L8.7 10.2L8.5 10.6L8.3 11L8.2 11.9L8.2 12.3L8.3 13.2L8.5 13.7L9 14.4L9.6 15.1L10 15.3L10.4 15.5L11.3 15.8L11.8 15.8L12.7 15.7L13.5 15.4L13.9 15.2L14.9 14.4L15.2 14L15.7 13.2L16 12.3L16 11.4L15.8 10.5L15.3 9.6L14.6 8.9L13.8 8.4L13.4 8.3L12.9 8.3L11.8 8.4L11.4 8.7L11.4 9L11.5 9.4Z" style="fill:currentColor;opacity:.62"/></svg></button>'
  +'<button type="button" class="acc-b" id="accbtn" '
  +'aria-label="Family identification. How much of you the instrument has '
  +'measured. Opens the detail.">'
  /* AND THE WORD CAME OFF, 21 November, his words on the Insight panel:
     "Where it says accuracy, get rid of the text accuracy and just keep the
     icon of the pill." The meaning is not lost with it. The ring below
     carries its own title, Accuracy and the value, from cr()'s label, and that
     title is the carrier tip.js answers on hover and on a held press
     (carrierIn falls back to the [title] inside the button), so the word was
     never the anchor and the definition still opens from the circle. The
     aria-label above already says what this is to a screen reader. */
  /* AND IT NEVER PRINTS RED. Ruled: "ninety six percent flow accuracy and
     yet it is red, red is a colour of danger, that is bad colouring." A
     well measured person is the good case and the ring says so. */
  /* ONE SIZE WITH EVERY READOUT BESIDE IT, ruled 26 September. It was the
     one large ring on the Field. The dock is in the left rail now as circles,
     ED in TASKS.md, so the size they share is the circle, and CQ alone is
     larger, on his ruling.
     It lies on the stage again, round LR, level with zoom in the lower left,
     and keeps the orb: zoom's circles beside it are 44, the orb's size. */
  /* a percent, 17 October, percent phase 2: fill and pill are both the
     registry's accuracy kind (engine/pct.js), so the orb reads 58% and not a
     bare 58 beside the CQ percents around it */
  +cr('Crown',un?0:pct('accuracy',a.pct),{size:'orb',raw:fmtPct('accuracy',a.pct,{unread:un}),
    label:'Accuracy',hot:false})
  +'</button>';
 var bt=document.getElementById('accbtn');
 if(bt)bt.onclick=function(){runAccDrill();};
 var ey=document.getElementById('fieye');
 if(ey)ey.onclick=function(e){e.stopPropagation(); layGesture(); layToggle('shadow'); if(typeof fbUnpin==='function')fbUnpin(); render();};}
/* the detail the stage used to print whether it was asked for or not */
function runAccDrill(){
 var r=compute(), a=accuracy(r), w=[];
 if(a.cov<21) w.push((21-a.cov)+' law'+(21-a.cov===1?'':'s')+' not answered yet');
 if(a.signal<70) w.push(a.signal>0?'signal '+fmtPct('signal',a.signal)+', '+a.held+' held':'no signal yet');
 if(a.exq<0.7) w.push(a.exq>=0.005&&!r.unread?'expression '+fmtPct('exq',a.exq):'no expression yet');
 if(a.deg) w.push(a.deg+(a.deg>1?' pairs':' pair')+' of patterns too alike to tell apart');
 rdShell('<div class="pm-eye">Family identification</div>'
  +'<div class="ad-nm">'+(!r.unread&&a.pct>=0.05?fmtPct('accuracy',a.pct):'\u2013')+'</div>'
  /* THE SPREAD IS SAID BY ITS CAUSES, NOT BY A TOLERANCE. This printed
     "Plus or minus 11.4 at this reading" and then explained what a narrow
     one and a wide one mean, which is a person being handed a figure and
     then taught to convert it. The list underneath already names every
     thing widening it, and a cause is actionable where a tolerance is not.
     Same ruling as the corner: "100 plus minus 12, swing 11, that shit has
     to all go." */
  +'<div class="pm-eye">What it is</div>'
  +'<p class="ad-p">How closely this field matches a named family. When one family '
  +'fits and the others do not, the name is a reading. When several fit about as '
  +'well, the name is a guess, and everything below is what is keeping it one.</p>'
  +'<div class="pm-eye">What is limiting it</div>'
  +'<p class="ad-p">'+esc(w.length?w.join('. '):'Moral integrity, signal and expression are all full.')+'</p>'
  +'<div class="pm-eye">How reliable</div>'
  +'<p class="ad-p">'+(a.relN>=0.6?'Reliable':(a.relN>=0.3?'Partial':'Too close to call'))
  +'. '+(a.rel>0?'<b>'+a.rel+'%</b> of the laws are':'None of the laws are')+' spread three or more, which is what separates one '
  +'family from another. Laws of Moral Integrity sitting close together name nothing.</p>');}

/* ---- personas ---- */
/* CUSTOM, and a line a person can actually read.

   It said "Set the root, the archetypes, and the nine poled axes. Everything
   else derives." Nobody arriving at this software knows what any of that
   means, and it was the first sentence on the first screen. Three internal
   terms and a claim about derivation, addressed to somebody who has not been
   told what a root is.

   The replacement says what will happen, in the order it happens, using words
   that carry their own meaning. */
PEOPLE.unshift({nm:'You',age:'',role:'custom',dom:0,a1:0,a2:1,
 /* HS SWEEP: no quote on the blank card. On a first load this was the third
    "Nothing has been read yet" on one rail, under the rail's own line and
    above the four doors that already say it. The quote slot is for what a
    person says, and this one has not said anything. */
 says:'',
 /* This was 3 on every axis, and it is the persona the app opens on. So a
    stranger's first screen showed Fear 3.0, Anger 3.0, Shame 3.0 and the rest,
    three rows below a panel correctly saying nothing was held. Nobody entered
    those numbers. An empty field is empty. */
 c:{Fear:0,Anger:0,Shame:0,Disgust:0,Apathy:0,Shock:0,Sad:0,Surprise:0,Anticipation:0},
 rep:{Fear:0,Anger:0,Shame:0,Disgust:0,Apathy:0,Shock:0,Sad:0,Surprise:0,Anticipation:0},you:true});
/* THE CUSTOM PERSONA'S UNMEASURED LAWS TAKE THE ENGINE'S SEED, NOT A SECOND
   ONE. This said 6.5 and the engine's boundary says LAW_DEFAULT, which is 6,
   so one empty profile read CQ 42.25 through loadP(0) and 36.00 through
   blankProfile plus loadProfile. Both numbers were printed by the same build
   on the same day off a person who had entered nothing. */
BIRTH.You=null; LAWSET.You={_:LAW_DEFAULT};
/* a profile per persona, so switching one never overwrites another's diagnostic.
   the original assigned every persona's seeded answers straight onto CURP. */
var PROF_BY={};
/* and the guard for a persona with no table at all takes the same seed. It
   said 5.5, which was a third answer to the one question. Every persona in
   the roster carries a LAWSET entry, so this arm is a guard and not a path,
   which is exactly why it was free to disagree for as long as it did. */
function lawsFor(p){ return p.law || LAWSET[p.nm] || {_:LAW_DEFAULT}; }
/* THE PICKER SAYS WHEN THE FIELD IS NOT THE PERSON'S OWN. Ruled 25 September
   (BA9), with the sentence that used to say it.

   A worked example was marked by one line, the release's refusal, and he
   struck it as unnecessary text. The job it did was real and nothing else did
   it. Closed, the picker read "Abraham, 74, retired ju", cut at its 190 pixel
   cap, and the heading that says More examples shows only with the list
   open. So a closed screen never said the field was a demonstration.

   The slot keeps its label and the value carries the state: the loaded
   example reads "Abraham, example", name first, the shape the Intake's own
   switcher already uses. Not "a worked example", which is the product's word
   for it and which the refusal still uses. Measured in the bar's own 14 pixel
   type, the closed picker shows 150 pixels of text and "Abraham, a worked
   example" is 188, so the words that carry the state would have been the
   part cut off. Every entry not loaded keeps its age and role, because that
   is what a person chooses by. */
/* THE PERSON'S OWN ENTRY SAYS WHOSE IT IS, round RB. His words: "replace the
   word custom with the word profile", and "where it says your own, it'll be
   the person's name. Everyone underneath that is our test cases." It read
   Custom, a word for a setting and not for a person, under a heading, Your
   own, that was the only thing on the list saying the entry was theirs.

   The name is the record's own, the one Profiles edits (accProfSave), read
   off the record the entry loads (PROF_BY, the same pointer toYou and the
   boot use). It is not the signed in email: an account carries no name, and
   an address printed in the bar is an address on every screenshot. A record
   still called You, which every blank one is, has no name yet and reads
   Profile. Printed as typed, because title casing a name is a claim about
   how the person spells it.

   21 DECEMBER, THE ADDRESS SPEAKS WHEN THE RECORD HAS NO NAME. The owner
   signed in for the first time, before any quiz, and the chip read Profile
   over an account that had just said who it was: a blank record has no name
   and nothing carried the account's into the label. Now a record with no
   name falls back to the first word of the signed in address, capitalised
   (lance@atuned.world reads Lance), and only that word, never the address,
   so a screenshot still carries no email. An address with no letters up
   front (a number) has no word and reads Profile. This is the one place the
   chip's name is decided: the bar entry, the picker's list and the profile
   menu header all read it. */
function pselMailName(){
 var ses=(typeof authSession==='function')?authSession():null;
 var m=ses&&typeof ses.email==='string'?/^\s*([A-Za-z\u00C0-\u024F]+)/.exec(ses.email):null;
 return m?m[1].charAt(0).toUpperCase()+m[1].slice(1).toLowerCase():'';}
function pselOwnName(){
 var own=(typeof PROF_BY!=='undefined')?PROF_BY[PEOPLE[0].nm]:null;
 var nm=(own&&typeof own.name==='string')?own.name.trim():'';
 return (nm&&nm!=='You')?nm:(pselMailName()||'Profile');}
/* and the bar's entry is rewritten when the name or the record under it
   changes: the list is built once, before the boot has pointed PROF_BY at the
   stored record, so without this a named record read Profile until the first
   switch of profile */
function pselOwnSync(){
 var o=document.querySelector('#psel option[value="0"]');
 if(o)o.textContent=pselOwnName();}
function pselName(p,up){
 if(p.you)return pselOwnName();
 /* the age off the birth, never the typed one (exampleAge, engine/birth.js) */
 return up?p.nm+', example':p.nm+', '+exampleAge(p)+', '+p.role.replace(' · ICP','');}
/* THE PICKER READS THE SAME CQ THE PROFILE WILL, AND IS SORTED BY IT.
   The examples were two groups by an accident of how they were added: the six
   ICPs under Examples and everyone else under More examples. Ruled round PL
   (J12): "Fix all of the profiles. By tier." So the group heading is the
   coherence tier, Contracted first and Mastery last, and inside a tier the
   lowest CQ comes first, which gives one run from the floor of the scale to
   the ceiling with the person's name and role unchanged on each row.

   The number a person sorts under is not LAWSET summed over 210, though the two
   agree to a tenth. It is the mean of the seeded intake answers, which is what
   loadP puts in S.law and what every surface prints, so a person at 40.0 in the
   table cannot sit under one word here and read the next one on screen. That
   needs the seed to exist before the first load, which seedIntake allows: it is
   idempotent and loadP calls it again for free.

   The blank profile stays in front, because it is the person's own and not an
   example. Nothing else changed about the select: the value is still the
   index into PEOPLE, so loadP, the phone menu that reads this element and
   every gate that loads by index are untouched.

   ROUND RB TOOK THE OWN ENTRY OUT OF ITS GROUP AND NAMED THE REST TEST CASES.
   "I want to separate the users from our test users." The Your own heading
   went, because the entry under it now carries the person's name and a
   heading over one row saying whose it is says it twice. Every tier heading
   now opens on Test cases, so no heading anywhere in the list can be read as
   a group of real people: an optgroup cannot hold an optgroup, so the one
   word that says these are ours rides on each tier instead of over them. The
   phone loader reads these labels straight off the element, so it says the
   same. */
function personaCQ(p){
 seedIntake(p);
 var sc=iqScore({intake:{answers:p.intakeAnswers}});
 return SINAMES.reduce(function(a,l){return a+(sc[l]?sc[l].score:0);},0)/(SINAMES.length*10)*100;}
(function(){var sel=$('psel');
 var mk=function(lab){var g=document.createElement('optgroup');g.label=lab;sel.appendChild(g);return g;};
 var ex=[];
 PEOPLE.forEach(function(p,i){
  if(p.you){var o=document.createElement('option');o.value=i;o.textContent=pselName(p,false);
   sel.appendChild(o);}
  else ex.push({i:i,cq:personaCQ(p)});});
 /* THE TEST CASES ARE OURS AND NOT A STRANGER'S, 24 December. The first list a
    new person opened on their phone was forty odd people they had never met,
    under Test cases, and one press put somebody else's reading on every page.
    They stay behind developer mode (devHome, ui/login.js), where the gates and
    the team load them, and a person's list holds the person. With one name in
    it the phone's loader opens a list of nothing to choose, so it goes too: the
    door is taken away and not the menu emptied. The width rule that shows it on
    a phone is an id rule in the shell, which is why this is important. */
 if(!devHome()){
  var pw=$('pwrap'); if(pw)pw.style.setProperty('display','none','important');
  return;}
 /* a tie keeps the roster order, so the sort is stable on every engine */
 ex.sort(function(a,b){return a.cq-b.cq||a.i-b.i;});
 var g=null, gt=null;
 ex.forEach(function(e){
  var t=tierOf(e.cq).nm;
  if(t!==gt){g=mk('Test cases, '+t); gt=t;}
  var o=document.createElement('option');o.value=e.i;
  o.textContent=pselName(PEOPLE[e.i],false); g.appendChild(o);});})();
$('psel').addEventListener('change',function(e){loadP(+e.target.value);});
/* THE LOADER ON A PHONE, GF in TASKS.md. A circle beside help, and the list it
   opens is read off #psel every time it opens, groups and names and which one
   is loaded, so it can never list a profile the picker does not have or miss
   the name pselName just changed. A choice is handed to #psel and its change
   handler above, so loading a profile still has exactly one route. */
(function(){
 var btn=$('ploadbtn'), menu=$('pload'), sel=$('psel'); if(!btn||!menu||!sel)return;
 function shut(){menu.hidden=true; btn.setAttribute('aria-expanded','false');}
 function open(){
  var h='<div class="gmenu-hd">Load a profile</div>';
  [].forEach.call(sel.children,function(g){
   var opts=g.tagName==='OPTGROUP'?[].slice.call(g.children):[g];
   if(g.tagName==='OPTGROUP')h+='<div class="pl-g">'+esc(g.label)+'</div>';
   opts.forEach(function(o){var on=o.value===sel.value;
    h+='<button type="button" class="pl-i" data-pv="'+esc(o.value)+'" aria-pressed="'+on+'">'
     +esc(o.textContent)+'</button>';});});
  menu.innerHTML=h; menu.hidden=false; btn.setAttribute('aria-expanded','true');}
 btn.addEventListener('click',function(e){e.stopPropagation(); if(menu.hidden)open(); else shut();});
 menu.addEventListener('click',function(e){e.stopPropagation();
  var b=e.target.closest('[data-pv]'); if(!b)return;
  shut();
  if(b.getAttribute('data-pv')===sel.value)return;
  sel.value=b.getAttribute('data-pv');
  sel.dispatchEvent(new Event('change'));});
 document.addEventListener('click',function(){if(!menu.hidden)shut();});
 document.addEventListener('keydown',function(e){
  if(e.key==='Escape'&&!menu.hidden){shut();btn.focus();}});})();
/* This set the flag and moved the dropdown and left CURP pointing at whichever
   reference case was loaded, so the next save wrote the person's own edit into
   that case's record. It repoints the record without reloading S, because the
   caller is usually midway through a drag and reloading would undo it. */
/* THE IDENTITY AND THE FIELD MOVE TOGETHER, OR NOTHING IS TRUE.

   S.who===0 is a claim that S holds the person's own field. This repointed the
   identity and left the reference case's field sitting in S, so the claim was
   false for the rest of the session and saveYou then wrote that field into the
   person's record as if they had entered it.

   Measured before the fix: a person whose nine axes were all zero ended a
   release run, started while James was loaded, carrying 50.6 of James's
   charge. A stranger's field became theirs, silently, and persisted.

   loadP(0) is what makes the claim true, and it is the same call every other
   route to the person's own record already goes through. */
/* AND IT SAYS SO, because it was silent. A slider moved on a worked example
   is an edit, and the edit going to the person's own record is the ruling
   above, so the move stands. But it loads a different profile under the
   person's hand: every reading on the screen changes at once, and measured
   on Gordon one move of the Fear slider took his coherence from 19.3 to 0,
   the own profile's laws being unanswered, with only the profile menu, at
   the other end of the screen, saying why. A write that reports nothing is
   the thing this codebase forbids by name. The line names the example it
   left, so the person knows what they were looking at a moment ago. */
function toYou(){if(S.who===0)return;
 var was=(PEOPLE[S.who]||{}).nm||'The reference case';
 loadP(0);
 var own=PROF_BY[PEOPLE[0].nm];
 if(own&&PROFILES.indexOf(own)>=0)CURP=own;
 var sel=$('psel'); if(sel)sel.value='0';
 renderSpirit();
 status(was+' is a worked example, so the change went to your own profile.');}
/* A PRESS THAT LOOKS LIKE READING NEVER WALKS A PERSON OFF A WORKED EXAMPLE.
   BC1a in TASKS.md, and it is the guard for it.

   The blueprint domains, the root domains and the archetypes are icons in the
   left rail and rings on the wheel, and a press on one called toYou() before
   it set anything. On a reference profile that is a different profile loaded
   under the person, silently. Measured on Gordon at 1600: one press on a
   blueprint domain, a root domain, either archetype, or the domain or
   archetype ring on the wheel, and the profile became the blank own one,
   coherence 19.3 became "not read yet", and the status line was empty. Six
   entrances, one defect, and all six do the same at 390, the rail icons on
   the second tap, which is the one a phone acts on.

   A slider is plainly an edit and toYou above is right for it. An icon that
   names a thing is pressed to find out what it is, and turning that into a
   change of profile is the large change of the wrong kind. So on a worked
   example these refuse, in the words the release, the story and the save
   already use for the same crossing, and nothing moves. On the person's own
   profile S.who is 0 and this returns false without a word, so a press sets
   exactly what it set before.

   AND THOSE WORDS ARE ONE LINE NOW. Ruled 25 September (BA9): the sentence
   that ended "Switch to your own profile to" plus what was the one he struck
   above the Field as unnecessary text, and this printed it from six more
   controls. The state it carried is on the picker ("Gordon, example"), so the
   refusal says what did not happen and why, and nothing else. what still
   names the refused press where it is called; it filled the clause that went,
   and nothing prints it now. */
/* AND NOW IT SAYS NOTHING AT ALL. Round HS, his words: "You've got red text
   underneath the logo it's like small text there's nothing changed get rid
   of that so it's never there" This was that line. It went out with the fail
   kind, and status() clears every kind but fail, so one press on a domain or
   an archetype on a worked example left it in red under the logo across every
   tab and every profile switch until something else was said. Reproduced on
   Sofia at 1600: one press on a rail domain, and the line was still there six
   seconds later.

   The press was never a failure. On the wheel it opens the drill, which is
   the reading the person pressed for, and the picker already reads "Sofia,
   example". So the refusal holds and is silent: nothing moves, and nothing is
   said about nothing moving. The save and release refusals are different,
   because there a person pressed Save or Release and did not get it, and
   they keep their line. */
function notYours(what){
 if(S.who===0)return false;
 void what;
 return true;}
/* A WORKED EXAMPLE IS SHOW ONLY, AND ITS REFUSAL IS A PREVIEW. Ruled 16
   October, his words: "it allows people to see the patterns. But not run
   them. If you're a tier one, it allows you to see what you're missing as a
   product." The rule itself is the engine's, showRefuse in engine/showonly.js,
   asked by every writer; these are its words, which are the host's to choose.

   The refusals this replaces were walls: "Nothing committed on a worked
   example.", "Nothing released on a worked example.", in the fail kind, which
   holds on screen in the alarm colour and sounds the refusal. A press on an
   example is not a failure. It is a person asking what the control does, so
   the line says what it would do on their own profile, and then one of two
   things, read off the sight table and never typed here (SIGHT, planNextSight,
   engine/plan.js). If their own plan already shows every layer the example
   shows, it says to open their own profile. If it does not, it names the next
   layer the example is showing them and the tier that opens it on their own.
   Running a story or a release is never tier gated, every plan runs one inside
   its allowance, so the line never says a plan is needed to run anything.

   The person's own plan is read off their own record, the one loadP(0) goes
   back to, because CURP is the example's here and says tier four. Plain kind,
   so it fades like any line that is not a failure. */
var SHOW_DOES={
 story:'Commit puts what your words carry on your map',
 release:'a release empties charge from the addresses it reaches',
 intake:'each answer here moves how your laws read',
 export:'Export copies your profile to the clipboard',
 talk:'SeaQ reads a pattern aloud and talks it through with you'};
function showOwnPlan(){
 var own=(typeof PROF_BY!=='undefined')?PROF_BY[PEOPLE[0].nm]:null;
 return (own&&own.plan)||null;}
/* WHETHER THE OWN RECORD IS INSIDE THE GIFT, off its own meter, for the same
   reason the plan is read off it: CURP is the example's here. Inside the gift
   the own profile already shows every layer the example shows, so this line
   told a new person that saboteurs "open on tier one" on a profile where they
   were drawn that minute. */
function showOwnGift(){
 var own=(typeof PROF_BY!=='undefined')?PROF_BY[PEOPLE[0].nm]:null;
 return !!own&&planInGift((own.meter&&own.meter.unique)||[]);}
/* THE HEAD SENTENCE IS GONE, 13 December, his words on the Imprints page:
   "get rid of the text that says a worked example shows every reading." He
   struck the same sentence once before, 1 December, and the whole note was
   put back because the release must still never run on an example. That
   holds, and it never needed this sentence: it describes the product's own
   rule to a person who only asked what a control does. The line now opens
   on what the control would do on their own profile, which is the part a
   press is asking about, everywhere this one sentence is said. */
function showLine(what){
 if(what==='import')return 'Open your own profile first, then load the file.';
 var does=SHOW_DOES[what];
 var nx=planNextSight(showOwnPlan(),showOwnGift());
 var tail=nx
  ?(function(t){return t.charAt(0).toUpperCase()+t.slice(1);})(planList(nx.adds.map(function(g){return g.nm;})))
   +' show here, and on your own profile they open on '+planNmIn(nx.to)+'.'
  :'Open your own profile to run it.';
 return (does?'On your own profile, '+does+'. ':'')+tail;}
/* the same line, where a control that cannot run on an example used to sit */
function showNote(what,cls){
 return '<p class="show-note'+(cls?' '+cls:'')+'" role="note">'+esc(showLine(what))+'</p>';}
bindShowSay(function(what){ status(showLine(what)); });
/* THE MIRROR ONLY WRITES FOR THE RECORD IT MIRRORS.

   PEOPLE[0] is the table loadP(0) reads the person's own field back out of, and
   it mirrors exactly one record: PROF_BY['You']. This guarded on S.who===0,
   and S.who is a persona index, so all of the person's own records answer 0.
   Switching between two of them through the Intake left S holding record B's
   field with who still 0, and the next slider drag wrote B's field into the
   table A is read from. Measured: 2.20 before, 63.00 after, and 63.00 still
   there on the way back through loadP(0).

   So the guard is the record's id and not the persona's index, which is the
   ruling engine/undo.js carried, before it was removed, for the same failure
   on a different route. Nothing repoints and S.who is not touched, because two attempts at
   repointing are recorded in ui/release.js as each worse than the bug.

   It returns false rather than reporting through status(), because this fires
   on every pointer move of a slider and it is not a failed write: the record
   the person is actually editing is still written by persistYou below, which
   does land and does report. There is nothing here to tell them about.

   AND THE WRITE THROUGH IS NOT INSIDE THE GUARD, which is the half of this
   the first cut got wrong. persistYou has exactly one caller and it is this
   function, so it is the only route by which a slider drag reaches storage.
   Returning early took it with it: measured on a second own record, one drag
   to 63 units of held charge and 0 in the record 600 milliseconds later,
   against 63 before the guard landed. That trades destroying record A for
   losing every edit to record B without saying so, which is the silent
   failure this codebase forbids by name and is not an improvement.

   The two writes are different writes and they key on different things. The
   mirror is PEOPLE[0] and keys on the record it mirrors. The write through is
   CURP and keys on nothing, because CURP is by definition the record being
   edited. So the mirror is guarded and the write through is not. */
function saveYou(){if(S.who!==0)return false;
 var own=PROF_BY[PEOPLE[0].nm];
 var mine=!!(own&&own.id&&S.rec===own.id);
 if(mine)mirrorYou();
 persistYou();
 return mine;}
function mirrorYou(){
 var Y=PEOPLE[0];
 Y.dom=S.dom;Y.a1=S.a1;Y.a2=S.a2;Y.doms=S.doms.slice();Y.arcs=S.arcs.slice();Y.roots=S.roots.slice();
 CHARGES.forEach(function(c){Y.c[c]=S.charge[c];});
 Y.rep={};CHARGES.forEach(function(c){Y.rep[c]=S.replace[c]||0;});
 /* the named address layer rides with the charge, because loadP(0) reads it
    back out of this row and an own record that lost it on a visit to a worked
    example would lose what its stories named */
 Y.addr=Object.assign({},S.addr||{});
 /* the original wrote Y.law here and lawsFor could never read it back. */
 Y.law={};SINAMES.forEach(function(l){Y.law[l]=S.law[l];});
 return true;}
/* The write through to the record, which the mirror used to own and does not.
   Every charge, law, domain and archetype a person set in the tools panel was
   gone on reload unless they happened to open Intake and press Save, because
   only the in memory persona was written. Debounced, because this fires on
   every pointer move of a slider and a write per frame is a write per frame. */
var YOU_T=null;
function persistYou(){
 if(!CURP)return;
 if(YOU_T)clearTimeout(YOU_T);
 YOU_T=setTimeout(persistNow,400);}
/* the write, and the check that it can land. a profile outside the list is
   not reachable by any save, so claiming success would be the lie this
   codebase forbids by name. */
function persistNow(){
 if(YOU_T){clearTimeout(YOU_T); YOU_T=null;}
 if(!CURP)return;
 saveProfile(CURP);
 if(PROFILES.indexOf(CURP)<0){
  status('Not saved. This profile is not in the record list.'); return;}
 /* "Not saved. Error." was this line, with no fail mark: the exception's own
    name read out to the person, and the line was neither held on screen nor
    counted as a failure. statusSaved is the one wording for a refused save. */
 if(!pPersist())statusSaved();}
/* a debounce with no flush loses whatever is in flight when the tab closes,
   and never reports it, because the write never reaches the store at all. */
if(typeof addEventListener==='function')['pagehide','visibilitychange'].forEach(function(ev){
 addEventListener(ev,function(){ if(YOU_T)persistNow(); });});
/* each persona gets a real 63-answer intake derived from the laws they carry,
   so their spread and lean are theirs and not a default. */
function seedIntake(p){
 if(p._seeded)return; p._seeded=1;
 var LS=lawsFor(p), base=(LS._!==undefined)?LS._:LAW_DEFAULT, bias=(p.nm||'').length%3;
 p.intakeAnswers={};
 SI.forEach(function(l,li){
  var v=(LS[l.nm]!==undefined)?LS[l.nm]:base;
  /* a weak law splits wide: it holds in one context and fails in another. under
     3 the spread is inside self-report noise, so do not manufacture one. */
  var split=Math.max(0,(9-v))*(0.62+bias*0.30);
  if(v<7) split=Math.max(split,3.4);
  /* THE SPREAD STOPS AT THE EDGE OF THE SCALE, AND THE MEAN STAYS WHERE THE
     TABLE PUT IT. This clamped each end on its own, so a law at 1.1 with a
     4.9 split gave 3.6, 0 (from -1.35) and 1.1, which averages 1.6, and iqScore
     reads the mean. Every weak law in the roster was therefore scored higher on
     screen than its own table said, and the heaviest examples read the most
     wrong: Tomas is solved to 25.9 and showed 30.8, one band up, beside a field
     carrying 77 addresses. LAWSET is the persona's measurement (loadP says so
     in as many words), so the intake derived from it must hand the same mean
     back. The half spread is capped at the distance to the nearer end, which
     keeps L and R inside 0 to 10 and keeps (L+R+N)/3 equal to the law. The
     cost is that a law under 1.7 cannot carry the 3.4 spread asked for above,
     which is true of a law that low and was previously bought with the wrong
     score. */
  var h=Math.min(split/2,Math.max(0,v),Math.max(0,10-v));
  var L=clamp(v+h,0,10), R=clamp(v-h,0,10), N=clamp(v,0,10);
  if(bias===1){var t=L;L=R;R=t;}
  p.intakeAnswers[li*3]=Math.round(L*10)/10;
  p.intakeAnswers[li*3+1]=Math.round(R*10)/10;
  p.intakeAnswers[li*3+2]=Math.round(N*10)/10;});}
function loadP(i){
 var p=PEOPLE[i];
 /* refused by name. An index with nobody at it (a findIndex that found no one
    hands back -1) used to throw inside seedIntake about _seeded, which says
    nothing about a missing person. Round QD cut a roster that three callers
    looked up by a name that went with it. */
 if(!p)throw new Error('loadP: there is nobody at index '+i+' in a roster of '+PEOPLE.length);
 seedIntake(p); S.who=i; S.pin=null;
 S.dom=p.dom;S.a1=p.a1;S.a2=p.a2;
 S.doms=p.doms?p.doms.slice():[p.dom];
 S.arcs=p.arcs?p.arcs.slice():[p.a1,p.a2];
 S.roots=p.roots?p.roots.slice():[];
 buildSoul();
 CHARGES.forEach(function(c){
  S.charge[c]=(p.c&&p.c[c]!==undefined)?p.c[c]:0;
  S.replace[c]=(p.rep&&p.rep[c])||0;});
 /* AND THE NAMED ADDRESS LAYER COMES FROM THE SAME ROW, or it stays behind.
    S.addr is what a story that names a body place adds at that address
    (engine/compute.js, 26 October), and this was the one S field loadP never
    set. So a worked example opened after the person wrote a story was read
    with the person's addresses on top of its own table and saved them onto
    its scratch record: Derek on a fresh page DQ 26.221 and 20 loaded, after
    one story on You DQ 26.475 and 22 loaded. No example row carries a layer,
    so an example opens on none. The person's own row carries theirs because
    mirrorYou copies it into PEOPLE[0] beside the charge, which is how the way
    back through loadP(0) gets it back. */
 S.addr=Object.assign({},(p.addr&&typeof p.addr==='object')?p.addr:{});
 /* THE CUSTOM PERSONA IS NOT A DEMO AND MUST NOT BE GIVEN LAW SCORES.

    lawsFor falls back to the seed for anybody with no table, and "You" is the
    profile a stranger arrives on, so every one of the twenty one laws was set
    to it: a score nobody entered, on the one profile that is supposed to hold
    nothing. The number was 5.5 when this was written and is LAW_DEFAULT now,
    which changes the reading and not the defect. saveProfile then wrote all of them, so measured went to 21 and
    unread went false, which is the flag every surface checks before it agrees
    to print a band, a tier or a reading. Measured on a fresh page: 21 of 21
    laws non null on a profile with zero charge.

    A demo persona keeps its table, because that is what a demo is. The custom
    one is left unmeasured and stays unmeasured until the intake writes a real
    score. */
 var LS=lawsFor(p);
 /* THE CUSTOM PERSONA'S OWN LAWS COME FROM ITS OWN PROFILE, never from CURP.
    This read CURP, and at this point in loadP CURP is still whoever was
    loaded BEFORE this call: it is not repointed until eight lines below. So
    arriving at You from any demo persona copied that persona's twenty one law
    scores into the blank and kept them as measurements. saveProfile then
    persisted them, so it did not wash out on the next render either.

    Measured, both on a fresh page. loadP(0) alone: unread true, measured 0,
    21 laws unset, CQ 42.3 with no tier printed. loadP(14) then loadP(0):
    unread false, measured 21, law mean 9.72, Truth 9.9, CQ 94.2 and the word
    Mastery, off Lance's numbers, on a profile where nobody had entered
    anything. Every guard in the product that checks unread before printing a
    band, a tier or a reading was passing for a stranger.

    This is the second route into the failure FINDINGS-fixed.md already
    recorded once. That fix corrected the seeding and left the ordering, which
    is why it came back wearing a different cause. The target profile is the
    only thing entitled to answer what the target profile has measured. */
 var OWN=PROF_BY[p.nm];
 SINAMES.forEach(function(l){
  var v=(p.you&&OWN&&OWN.laws)?OWN.laws[l]:undefined;
  /* The placeholder is unchanged, so the field geometry is unchanged. What
     changes is only whether it is allowed to persist as a measurement: on the
     custom persona an unmeasured law is seeded and marked, and saveProfile
     leaves a seeded law alone until somebody moves it. A demo persona's table
     IS its measurement, so it is written as before. */
  S.law[l]=(v!=null)?v:((LS[l]!==undefined)?LS[l]:(LS._!==undefined?LS._:LAW_DEFAULT));
  LAW_UNSET[l]=!!(p.you&&v==null);
  LAW_SEED[l]=S.law[l];});
 /* switch profiles, never overwrite one. */
 /* A WORKED EXAMPLE IS NOT A RECORD ON THIS DEVICE, SO IT NEVER JOINS THE
    RECORD LIST.

    PROFILES is the person's own list: account.js prints its length as
    "Profiles on this device", the Intake offers it as the profile switcher, and
    pPersist writes the whole of it to the one storage key. So pushing a demo
    persona's scratch profile onto it wrote that persona into the person's own
    store the moment anything saved, which is any drag of a slider.

    Reproduced on a clean page: visit Gordon, come back, move one charge. Two
    records on disk under source.profiles, the second named Gordon carrying
    78.0 units of held charge and 21 of 21 measured laws, surviving a reload,
    and the account surface reporting two profiles. In a full functional run the
    store reached 21 records, 15 of them personas and 6 of those duplicated,
    because a reload empties PROF_BY and the next visit pushes a second copy.

    Three further things came free with it, and each was a real hole. Deleting
    your own record took CURP to PROFILES[0], which could be a reference case.
    The Intake's switcher offered reference cases as though they were yours, and
    picking one loads its field while S.who still says 0. And the person's own
    record list could not be counted, because it was counting demos.

    PROF_BY still holds one scratch profile per persona, which is what keeps a
    reference case's diagnostic from overwriting another's. It is memory only,
    and it is discarded with the page, which is what a demonstration is. */
 if(!PROF_BY[p.nm]){
  /* THE INTAKE ANSWERS, THE PURPOSE HEXAGON, THE BIRTH AND THE NAME all come
     from the example's own PEOPLE row, through exampleRecord
     (engine/birth.js), which the Clients page calls too. Seeded here alone,
     a record the Clients page built first came back without the birth. */
  var pr=exampleRecord(p);
  if(p.you)PROFILES.push(pr);
  PROF_BY[p.nm]=pr;}
 CURP=PROF_BY[p.nm];
 /* EVERY WORKED EXAMPLE OPENS ON TIER FOUR SIGHT, the owner's own words: "for
    the profiles unlock their tiers so that they all have tier four. Yeah, I
    can't see anything." A demo persona carries no plan field (PEOPLE never
    sets one), so it defaulted to the blank's tier, free, and every layer past
    saboteurs (engine/plan.js SIGHT) read locked on every example. Ruled 2
    October.

    Keyed to !p.you, never to S.who, because p.you is the one flag the real
    custom profile ("You", PEOPLE[0], the stranger who arrives with nothing)
    carries and no example does, so this branch is reached exactly when
    S.who!==0 and can never fire for the blank. The blank keeps whatever plan
    its own record already holds and is never touched here.

    THIS IS NOT THE SAME DOOR AS J11 (PLAN.md), which is a pasted or imported
    record (pImport, engine/schema.js) claiming its own tier THROUGH THE
    BOUNDARY. Nothing here goes near validateProfile or pImport: a demo is a
    developer-authored object baked into the build at PEOPLE, never something
    a stranger typed or pasted, and this write happens after the boundary, not
    instead of it. J11 stays open and unfixed on purpose, tracked separately;
    tests/plan-selfgrant.js is a new, narrow gate that watches pImport still
    accepts a self-declared tier exactly as it did before this change, and
    that this file's own unlock cannot be reached by handing pImport a tier.
    status 'active' is the one PLAN_LIVE
    recognises (engine/plan.js), the same literal tests/seed.js's FULL_SIGHT
    and ui/lock.js's devSight already use to mean full sight. */
 if(!p.you)CURP.plan={tier:'four',status:'active',granted:0,carried:0,base:null,since:null,until:null};
 /* AND IT IS SHOW ONLY, ruled 16 October: it reads at tier four and runs
    nothing. The mark is the record's identity, held by the engine
    (engine/showonly.js), so every writer refuses it, and it is made here on
    the same !p.you key as the stamp above, so the person's own record is never
    marked. A scratch record the practitioner page made first is the same
    object and is marked the first time it is opened. */
 if(!p.you)showMark(CURP);
 /* AND EVERY WORKED EXAMPLE OPENS WITH A BANK AND A VAULT, round QD, his
    words: "load up their bank and their vault. With real data." Its journal
    and its releases are replayed through the real writers (engine/exdepth.js)
    into this scratch record, once, the first time it is opened with none, and
    S is put back exactly as the table set it above, so the reading is the
    table's. Asked by what the record holds and not by whether it is new,
    because the practitioner page makes these records blank before a first
    load. A history the engine refuses is a defect in the table and says so. */
 if(!p.you&&typeof exdepthFill==='function'&&!exdepthHas(CURP)){
  try{exdepthFill(CURP,p,Date.now());}
  catch(e){status('The history for '+p.nm+' did not load: '+((e&&e.message)||'error')+'.','fail');}}
 /* AND ITS RITUALS, round RB, his words: "different configurations for the
    profile so I can see how it actually looks when it's being utilized."
    Every example opened the Ritual page on zero plans and zero days. The day
    log goes on this scratch record and the plans to RIT_EX (ui/ritual.js),
    both in memory. Built once per record, asked by what the record holds,
    the same posture as the bank and vault above. Since 4 November every
    example has a row; only the blank still shows the page a person with
    nothing running sees. */
 if(!p.you&&typeof ritexBuild==='function'&&!ritexHas(CURP)){
  try{var RX=ritexBuild(p,Date.now());
   if(RX){CURP.rituals=RX.rituals; RIT_EX[CURP.id]=RX.plans;}}
  catch(e){status('The rituals for '+p.nm+' did not load: '+((e&&e.message)||'error')+'.','fail');}}
 /* AND ITS AVATAR, 4 November, the same ask: no example carried a pair, so
    Ritual to avatar and the Ongoing goal sat empty on every one and each
    affirmation fell through to a held pattern's line. The pairs go on this
    scratch record only, asked by what it holds, and the field is not moved,
    engine/ritex.js says why. */
 if(!p.you&&typeof ritexAvatar==='function'&&!ritexHasAvatar(CURP)){
  try{var AV0=ritexAvatar(p,Date.now()); if(AV0)CURP.avatar=AV0;}
  catch(e){status('The avatar for '+p.nm+' did not load: '+((e&&e.message)||'error')+'.','fail');}}
 /* loadP fills S from the persona table rather than through loadProfile, so it
    is the one route that has to say for itself which record S now holds. */
 S.rec=CURP.id||null;
 /* and the record the laws came from, which the release lift reads (LAW_REC) */
 LAW_REC=CURP;
 saveProfile(CURP); iqApply(CURP);
 $('psel').value=String(i);
 /* the loaded entry says what it is, and the one it replaced goes back to its
    age and role. Here because loadP is the only writer of S.who, so boot, the
    picker and toYou all pass through it. */
 $('psel').querySelectorAll('option').forEach(function(o){
  var k=+o.value; if(PEOPLE[k])o.textContent=pselName(PEOPLE[k],k===i);});
 /* A PROFILE SWITCH CLOSES EVERY STALE SNAPSHOT AND IN-PROGRESS EDIT, found by
    the profile-switch-audit workflow 14 November: 18 confirmed cases where a
    drill card, a running game or an open form was built from the record this
    function is about to replace and then kept showing or editing it under the
    new one's name. Each line below reuses an idiom this codebase already has
    for closing the same thing on its own surface (rdClose for a picked drill,
    the timer stop at ritual.js:979) rather than inventing a second one. */
 if(typeof studioScopeSync==='function')studioScopeSync();
 if(typeof rdClose==='function')rdClose();
 if(typeof RIT!=='undefined'&&RIT){
  RIT.sel={}; RIT.add=false; RIT.edit=null; RIT.exp=null; RIT.rang=null;
  if(RIT.run){clearInterval(RIT.run.iv); RIT.run=null;}}
 if(typeof LG!=='undefined'&&LG){
  if(typeof lgStop==='function')lgStop();
  LG.cards=[]; LG.open=null; LG.done=false; LG.t0=0; LG.turned=0;}
 if(typeof MT!=='undefined'&&MT){MT.open=[]; MT.pick=null; MT.lock=false;}
 if(typeof IMP_PICK!=='undefined'){IMP_PICK={}; IMP_PICK_FOR=null;}
 if(typeof pracPaint==='function')pracPaint();
 /* THE AVATAR AND THE INTAKE ARE DRAWN WHERE THEY ARE SEEN. This drew
    #iqbody, and through renderIntake's own avRefresh the whole of #avbody,
    on every profile load, including the one boot makes before it has chosen a
    surface. On the Discover landing both hosts are hidden: measured 20
    December, a cold boot spent 288 ms in renderIntake (1,159 nodes) and 274 ms
    in renderAvatar (252 nodes) into hosts with no box, which is most of the
    353 ms this function cost and is the reason loadP(0) and the stored-record
    reload that follows it looked like a double load. setTab draws both on the
    way in (panels.js, TAB.INTAKE and TAB.QUESTIONS), so a profile loaded
    from another tab is still drawn fresh the moment it is opened. tests/
    bootlazy.js holds that both hosts are empty at boot on a Discover landing
    and full the first time each tab is opened. */
 syncSoul();syncCh();syncLw();renderSpirit();
 if(S.tab===TAB.INTAKE||S.tab===TAB.QUESTIONS)renderIntake();
 render();
 /* RITUAL, KNOWLEDGE AND GAMES HAVE NO BRANCH IN render()'S OWN DISPATCH
    (ui.js), on purpose, after a branch tried there broke tests/flowtools.js's
    FT23: setTab (panels.js) already calls ritRender() once on tab entry and
    then calls this file's render() again later in the same setTab, so a
    render()-level branch fired ritRender() a second time, right after the
    first had armed and drawn RIT.arrive, erasing the one-time arrival class
    it had just painted. loadP calls render() directly, never through setTab,
    so dispatching here instead fires exactly once, on an actual profile
    switch, and never doubles up with setTab's own call. Knowledge and Games
    carry no such one-shot flag, so this is their only gap closed either
    way, not a second cause the way Ritual had one. */
 if(S.tab===TAB.RITUAL&&typeof ritRender==='function')ritRender();
 else if(S.tab===TAB.KNOW&&typeof kbRender==='function')kbRender();
 else if(S.tab===TAB.GAMES&&typeof gmRender==='function')gmRender();}

/* ---- release button ---- */
/* THE RELEASE BUTTON MOVED INTO THE INSIGHT READING, 18 November, and it acts
   on what is selected. This handler stood here for the old foot button, which
   queued the heaviest eight addresses on the whole field whether or not
   anything was picked. His words: "I can see the different layers of it, and
   I can run a release from it." The button is #bRel inside the reading
   (railInsight, ui/insightui.js), drawn only when the selection holds charge a
   release can open, and the press is handled there with the bars' own run
   glyphs, so every door to a run is one function (insRunRelease). A person
   with nothing selected has the release doors on Summary, the Journal and the
   Story, which queue the whole field. The 24 September rule that a run is
   never made out of a field holding nothing is kept: insightCanRelease
   refuses it by name and says why through status(). */
