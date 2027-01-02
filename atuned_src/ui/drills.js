
/* ============================================================
   THE DRILLS. Every element that carries data opens one. Same panel
   for all of them, so there is one place to look.
   ============================================================ */
/* Opening a drill only set display:block on a div far down a long rail, so
   the answer to a click arrived below the fold with nothing saying it had. */
/* true for the length of one drill, set by a caller whose press was made
   inside the rail itself. Read by the phone half of the test in rdOpen. */
var RD_INRAIL=false;
function rdOpen(){
 /* a drill opened anywhere but Knowledge answers in the rail, so a panel
    still lent to that page's answer layer comes home first */
 if(typeof kbAnsHome==='function'&&typeof TAB!=='undefined'&&S.tab!==TAB.KNOW)kbAnsHome();
 var b=document.getElementById('rdrill');if(!b)return null;
 b.style.display='block';
 /* the Imprints page has no rail of its own, so a drill opened there brings
    the column beside the page for as long as it is open (shell/head.html,
    body.imp-sel), and rdClose and leaving the tab take it away again */
 if(typeof mjOn==='function'&&mjOn()){ document.body.classList.add('imp-sel');
  /* a rail shut on another surface would come in as a strip with the answer
     hidden in it; this one exists to show the answer, so it comes in open,
     for this drill only (the store is not written, railTab repaints it on
     the next tab change) */
  if(typeof railFoldPaint==='function')railFoldPaint(false); }
 var none=document.getElementById('rdrill-none'); if(none)none.style.display='none';
 /* open Selection, and leave open whatever else the person had open. */
 if(typeof OPENSEC==='object'&&OPENSEC&&OPENSEC.right){OPENSEC.right.sel=1;
  if(typeof paintSections==='function')paintSections();}
 /* BRING THE DRILL INTO VIEW, BUT ONLY WHEN IT IS BESIDE THE SURFACE.

    A drill opens in the right rail. Beside the stage, scrolling it into view
    is the whole courtesy: a person pressed something and the answer appears
    where they are looking.

    Stacked under the stage, which is every phone, it is the opposite. The
    rail sits below the whole surface, so this scrolled the page four
    thousand pixels down and left a person who had pressed Compass looking at
    a rail with the compass off the top of the screen. Measured at 390: the
    canvas at minus 3617 with the page at 4165. It reads as the tab doing
    nothing, which is the worst kind of defect, because the answer a person
    tries is to press it again.

    Found with a trap on scrollIntoView after two wrong theories, a scroll
    reset and a focus move, both of which measured clean on their own and
    neither of which was the cause. The rule the repository already carries:
    reproduce the failure before fixing it, and re-measure after.

    The test is where the rail actually is, read at run time, not a width
    somebody typed. A rail that starts below the surface it belongs to is
    stacked, and a stacked drill does not move the page. */
 /* AND THE TEST MEASURED THE SECTION, NOT THE RAIL, SO IT NEVER FIRED ON A
    DESKTOP. This is BC1, and it was the main cause of "I click and nothing
    changes".

    It read the top of the Selection section, and that section lives inside
    the rail's own scroll, under the Reading. The Reading is 1,440 to 1,888
    pixels tall on every profile measured, so on a desktop the section's top
    sat at 1,648 to 2,091 against a stage whose bottom is at 990: the test
    answered "stacked" on every screen wide enough to put the rail beside the
    stage, and nothing was ever scrolled. Measured with a Knowledge row
    pressed on seven profiles at 1600 and at 1280: none of the fourteen
    answers reached the screen, and the blank profile a stranger arrives on
    was the furthest, at 2,147. The Field's key strip landed at 1,790 and a
    Compass axis name at 1,704.

    Beside or under is a fact about the rail column, which is the thing the
    grid places next to the stage or below it. So the column is measured,
    and the section is still what is scrolled to. On a phone the column
    starts below the stage and this still does nothing, which is the rule
    above holding. */
 var sec=b.closest?b.closest('.lsec'):null;
 var col=b.closest?b.closest('.col'):null;
 var stage=document.querySelector('.stage');
 var beside=true;
 try{
  var rr=(col||sec||b).getBoundingClientRect(), sr=stage?stage.getBoundingClientRect():null;
  if(sr)beside=(rr.top<sr.bottom-8);
 }catch(e){}
 /* AND ON A PHONE, A PRESS MADE IN THE RAIL IS STILL BROUGHT TO ITS ANSWER.
    The rule above protects the stage: somebody who pressed the compass must
    not be carried four thousand pixels away from it. A press made inside the
    rail is the other case, because the answer is in the column the person
    is already reading. Body's shelf is where it showed. Its seat rows
    printed their reading just under themselves, seen at y 707 on a 390
    wide screen, and once Body answered in Selection that reading opened 742
    pixels above the top of the screen: a press that had answered in view
    stopped answering, which is worse than before and not allowed to ship.

    Only the caller knows where its press was made, so it says so for the
    length of one drill (RD_INRAIL, set by pmAnswer for the shelf's rows).
    A press on the stage never sets it, so the rule above holds for every
    one of those exactly as it did. */
 /* THE ANSWER A PRESS IS BROUGHT TO IS THE READING, 18 November. Selection is the
    last block of the rail now, under the stack, and Insight is the first, so
    bringing the card into view scrolled the reading, the thing a person pressed
    to read, off the top of the rail. Where the Insight section is on screen it
    is the target; where it is not (the Story, the Summary and the Character
    page keep only Selection) the card is, as it always was. */
 var go=sec;
 try{var iz=document.querySelector('.lsec[data-rail="right"][data-sec="you"]');
  if(iz&&iz.getBoundingClientRect().height>0)go=iz;}catch(e){}
 if((beside||RD_INRAIL)&&go&&go.scrollIntoView){
  try{go.scrollIntoView({block:'start',behavior:REDUCED?'auto':'smooth'});}
  catch(e){go.scrollIntoView();}}
 return b;}
function rdClose(){ANA_PICK=null;S.pin=null;
 /* the Avatar's field point goes down with its card (avmFieldOpen, ui/avmenu.js) */
 if(typeof AV!=='undefined'&&AV&&AV.fld){AV.fld=null; if(S.tab===TAB.INTAKE)setTimeout(renderAvatar,0);}
 document.body.classList.remove('imp-sel');
 if(typeof insClear==='function')insClear();
 /* AND BODY'S PICK GOES DOWN WITH THE ANSWER, now that Body answers here. The
    way back is where every surface puts its pick down, the Field's S.pin and
    Analytics' ANA_PICK above, and Body's was missing because Body never
    answered in this panel. Left up, the figure went on drawing the one
    pattern it had pinned, with its name beside it and the other rings
    hidden, under a Selection section that said nothing was selected. */
 PMPICK=null;
 /* the Knowledge page lends this panel to its answer layer, and closing the
    answer is closing the drill, so the panel goes home first */
 if(typeof kbAnsHome==='function')kbAnsHome();
 var b=document.getElementById('rdrill');if(b){b.innerHTML='';b.style.display='none';}
 var none=document.getElementById('rdrill-none'); if(none)none.style.display='';
 render();}
/* THE WAY BACK, AND IT WAS AT THE BOTTOM. Ruled: "If I click, how do I get
   back?" A close control existed and it sat after the whole card, so on a long
   drill a person had to read to the end of something they did not want in
   order to leave it. That is a one way door on the one surface built to be
   pressed into, which punishes exactly the behaviour the Field invites.

   The control moves to the top and sticks there, it says where it goes rather
   than saying close, and escape does the same thing. The bottom one stays,
   because a person who did read to the end should not have to scroll back up. */
/* A LABEL IS A NAME FOR A REGION. A STATEMENT TAKES PLAIN.

   The rule is the stylesheet's and is stated there in full: a label is four
   words or fewer with no comma and a word after it, and it keeps the capital
   on every word. Everything else is a statement, takes plain, and stays in
   sentence case.

   It is applied here, once, to the markup on its way into the panel, rather
   than judged at each of forty sites. The reason is measured. A drill eyebrow
   is a statement more often than it is a name, and until the surface walk
   learned to open a drill nothing read any of them: eighty eight distinct
   strings in these two classes came back titled on the screen, including
   "Law Of Integrity, Throat", "What Did You Argue About With A Friend, And
   Which Corner Did You Take?" and "Depth 2, Lust". Every one of them is
   written correctly in the source, in sentence case, because the transform is
   what does the capitalising. They were only wrong on the screen.

   Deciding it here also means the next drill somebody writes is right without
   their having to remember, which is the only version of this rule that does
   not rot. A site that has already chosen plain keeps it: this only reads the
   bare class. */
/* THE PATTERN IS BUILT FROM A STRING, not written as a regular expression
   literal. A literal needs the closing tag's slash escaped, and BUILD.sh
   counts opening and closing divs across the whole file to prove the shell
   closes everything it opens. An escaped slash is not the closing tag it
   counts, so the literal form reported the build one div out of balance. */
var RD_CASE=new RegExp('<div class="(pm-eye|ad-nm)">([\\s\\S]*?)</div>','g');
function rdCase(h){
 return String(h).replace(RD_CASE,
  function(all,cls,body){
   var t=body.replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim();
   /* AND A VALUE WRITTEN IN LOWER CASE IS A READING, NOT A NAME. This
      product writes a name with its capital on it, so a string that starts
      lower case is a reading and a reading is never titled: "not read yet"
      came back as "Not Read Yet", which reads like a proper noun. Four words
      was not enough on its own to tell the two apart. */
   var label=t&&!/[,;:]\s*\S*[A-Za-z]/.test(t)&&!/[.!?]\s+\S/.test(t)
    &&t.split(/\s+/).length<=4&&/^[A-Z0-9]/.test(t);
   return '<div class="'+cls+(label?'':' plain')+'">'+body+'</div>';});}
function rdShell(h){
 /* WHAT THE DOOR SAID IT WAS OPENING BECOMES THE SELECTION, 18 November. A door
    announces itself with insDoor (ui/insightui.js) just before it calls this,
    and a card that never did leaves the selection empty, so the Insight reading
    can never name one thing while Selection shows another. */
 if(typeof insTake==='function')insTake();
 h=rdCase(h);
 var b=rdOpen(); if(!b){if(typeof insRefresh==='function')insRefresh();return;}
 var backTo=(typeof TABDEF!=='undefined'&&typeof S!=='undefined')
  ? (TABDEF.filter(function(t){return t.k===S.tab;})[0]||{}).nm : '';
 b.innerHTML='<div class="rd-card">'
  +'<div class="rd-top"><button type="button" class="rd-back" id="rdback">'
  +'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>'
  /* backTo's own rule puts "the" before the tab's name ("the field", "the
     body"). Knowledge was not a place and "back to the knowledge" read as a
     translation, so PR #189's follow up gave it "Back to Knowledge". On 18
     November the tab became Wisdom school, which is a place, and "Back to
     the wisdom school" reads the way the field and the body do, so the
     exception went with the old name. */
  +'<span>'+esc(backTo?'Back to the '+String(backTo).toLowerCase():'Back')+'</span>'
  +'</button></div>'
  +h
  +'<button class="btn" id="rdx" style="margin-top:14px">Close</button></div>';
 var x=document.getElementById('rdx'); if(x)x.onclick=rdClose;
 var k=document.getElementById('rdback'); if(k)k.onclick=rdClose;
 /* the reading and the stack follow the card that was just opened, in place */
 if(typeof insRefresh==='function')insRefresh();}
/* ESCAPE LEAVES, the same as every other sheet in this product. It is bound
   once rather than per drill, and it only fires when a drill is actually open,
   so it never eats an escape another surface wanted. */
addEventListener('keydown',function(e){
 if(e.key!=='Escape')return;
 var b=document.getElementById('rdrill');
 if(!b||b.style.display==='none'||!b.innerHTML)return;
 rdClose();});
/* addrRow lives in component.js, beside the component it renders. */

function runDrillRail(o){
 var lv=leaves(o).slice().sort(function(a,b){return (+b.sq||0)-(+a.sq||0);});
 var TN={sup:'Super complex',hy:'Hyper complex',cx:'Complex',sab:'Saboteur'};
 var h='<div class="pm-eye">'+(TN[o.kind]||'Pattern')+(o.over?', overshot':'')+'</div>'
  +'<div class="ad-nm">'+esc(traceSummaryBase(o.nm))+'</div>'
  +'<div class="ad-sub">'+esc(fmtPct('chain',o.w))+(o.auth?'. '+esc(o.auth):'')+'</div>'
  +(o.kind==='sab'&&o.unnamed?'<div class="ad-sub">One of ours. The name is taken from what these patterns do together.</div>':'')
  +'<div class="pm-eye">Addresses</div><div class="ad-rows">'
  +lv.slice(0,8).map(addrRow).join('')
  +(lv.length>8?'<div class="pm-more">and '+(lv.length-8)+' more</div>':'')+'</div>';
 rdShell(h);}
function runDrill(o){
 if(!o){rdClose();return;}
 /* A CHILD EMOTION IS NOT A PATTERN, 5 December. The owner, live: "if I
    select the word sad, for example, it doesn't update. So the insight
    panel is broken." The Field's nine fetter beads (wheel.js, THE NINE
    FETTERS) push their CHILD row as the hit's o with kind 'fet', so a press
    on Sad came through hitPress's pattern tail into here. Nothing below
    reads a fetter: leaves() hands back the CHILD row itself as the only
    leaf, addrRow sends it to crbNode, and crbNode reads n.b.toLowerCase()
    off a row that has a seat and no band. That threw before rdShell, so
    insTake never ran, the reading kept the last selection, and render()
    after the press never ran either. Measured on Lance 15 at 1600: Sad,
    Fear and Shame each pinned and each left Insight on the saboteur picked
    before. runFetterDrill already exists, announces 'fet' through insDoor,
    and engine/insight.js already reads that kind, so a fetter goes there. */
 if(o.kind==='fet'){runFetterDrill(o);return;}
 /* THE RAIL'S CARD IS IDENTITY ONLY, 18 November: the name, the kind and the
    percent, and the addresses under it as rows that open the address drill.
    What it used to print beyond that, The opposite, What happens, The
    sentence it runs, What becomes available, Next move, Runs under and Made
    of, was Source AI's reading borrowed into the wrong section (his words:
    "the information that's within that selection panel looks like it's
    borrowing some information from the insight panel"), and it is composed
    into the Insight reading now, from the same records (engine/insight.js). The
    Wisdom school opens this same door to say what a pattern is, and there the
    full card stays as it was. */
 if(!(typeof kbAnsOn==='function'&&kbAnsOn())){runDrillRail(o);return;}
 var lv=leaves(o), bs=[], fets=[];
 lv.forEach(function(n){if(bs.indexOf(n.b)<0)bs.push(n.b);
  if(n.cf&&fets.indexOf(n.cf)<0)fets.push(n.cf);});
 var oppOf=function(f){var c=CHILD.filter(function(x){return x.nm===f;})[0];return c?c.opp:'';};
 var opps=fets.map(oppOf).filter(Boolean);
 var inst=fets.filter(function(f){return (S.replace[f]||0)>=4;});
 var TN={sup:'Super-complex',hy:'Hyper-complex',cx:'Complex',sab:'Saboteur'};
 var h='<div class="pm-eye">'+(TN[o.kind]||'Pattern')+(o.over?', overshot':'')+'</div>'
  +'<div class="ad-nm">'+esc(o.nm)+'</div>'
  +(o.auth?'<div class="ad-sub">'+esc(o.auth)+'</div>':'')
  +(o.kind==='sab'&&o.unnamed?'<div class="ad-sub">One of ours. The name is taken from what these patterns do together.</div>'
   :(o.kind==='sab'&&SAB_PI.indexOf(o.nm)>=0?'<div class="ad-sub">One of the ten Positive Intelligence saboteurs, after Shirzad Chamine'
     +(SAB_PI_AS[o.nm]?', who calls it the '+esc(SAB_PI_AS[o.nm]):'')+'.</div>':''))
  /* HOW IT RUNS THROUGH YOU, FROM THE RECORD. 4 November, his live reaction
     to this drill: "Where it says built from 5 held addresses. That's a big
     no. We don't do that." It read "Built from N held addresses across
     Heart, Sacral... It fires when those carry at once, and the output bends
     on the way out", which is the engine describing its own arithmetic to the
     person, and the overshot form opened on Jouissance, the word round 81
     retired everywhere else. Now the paragraph is the family's own record
     (patFam, ui/component.js): a complex and a hyper complex say their
     family's line, a super complex the line of each hyper complex it joins,
     with the house sentence on what a super complex costs. A saboteur says
     nothing here, because its own card, kbSabBlock below, opens on what
     happens, from SABCARD; an overshot one has no card and says its
     family's line instead. The match score went with the address count:
     both are how the engine found the pattern, not what the pattern does. */
  +(function(){
   var cap=function(t){return t.charAt(0).toUpperCase()+t.slice(1);};
   var say='';
   if(o.kind==='sup')say=(o.parts||[]).map(function(x){var f=patFam(x);
     return f?esc(x.nm)+': '+esc(f.d)+'.':'';}).filter(Boolean).join(' ')
    /* SUBJECT FIRST, ONE SENTENCE, NO GLOSS, as it was written for this
       drill: same length as the two it replaced, and it starts on the noun. */
    +' A super-complex costs more than it looks like it should, because you cannot see it as separate from you.';
   else if(o.kind!=='sab'||o.over){var f=patFam(o);
    if(f)say=o.kind==='hy'?esc(cap(f.d))+'.':'Part of the '+esc(f.nm)+' family: '+esc(f.d)+'.';}
   return say?'<div class="pm-eye">How it runs through you</div><p class="ad-p">'+say.trim()+'</p>':'';})()
  +'<div class="pm-eye">The opposite</div><p class="ad-p">'
  +(o.kind==='sab'&&sabOpp(o.nm)
   ? 'The opposite is <b>'+esc(sabOpp(o.nm))+'</b>.'
   : opps.length
   ? 'It runs on '+fets.join(', ')+'. The coherent opposite is <b>'+opps.join(', ')+'</b>. '
     +(inst.length?'You already have '+inst.map(oppOf).join(', ')+' partly installed.'
       :'None of it is installed yet. Release empties the address, the opposite is what fills it.')
   : 'No poled axis sits underneath this one.')+'</p>'
  /* a saboteur's and a hyper complex's own card carries it; a pair or a super
     complex has none, so it stands under the opposite */
  +(o.kind==='sab'||(o.kind==='hy'&&HCXCARD[KB_KEY(o.nm)])?'':actHtml(actOfPattern(o)))
  +(o.kind==='sab'?kbSabBlock(o.nm):'')
  +(o.kind==='hy'?kbHcxBlock(o.nm):'')
  /* "RUNS UNDER," SECTION 5, DESIGN-character-effects.md 5. Every read mask
     this pattern's own addresses sit under, each with how many of them
     land there, so a saboteur picked off the weave answers the question MX
     asked it to: "if you select it on one mask, then you see how it shows
     up in all the others." Honest when the answer is none, the design's
     own example: "it runs at the heart, where no mask is worn yet." The
     uncovered seats are read off MASKS_READ's own .b arrays rather than
     Heart and Crown typed here, so this keeps answering correctly if a
     sixth mask is ever built before either seat gets one. */
  +(function(){
   var under=MASKS_READ.map(function(m){
    var n=lv.filter(function(x){return m.b.indexOf(x.b)>=0;}).length;
    return n?{m:m,n:n}:null;}).filter(Boolean);
   var h2='<div class="pm-eye">Runs under</div>';
   if(under.length)return h2+'<div class="chv-rows">'+under.map(function(u){
     return '<button type="button" class="chv-row" data-rununder="'+esc(u.m.nm)+'">'
      +'<span>'+esc(maskSay(u.m.nm))+'</span><span class="chv-ru-n">'+chPl(u.n,'address','addresses')+'</span></button>';}).join('')
    +'</div>';
   var covered=MASKS_READ.reduce(function(a,m){return a.concat(m.b);},[]);
   var uncov=bs.filter(function(b){return covered.indexOf(b)<0;})
    .map(function(b){return b==='3rd Eye'?'3rd eye':b.toLowerCase();});
   return h2+'<p class="ad-p">It runs at the '+esc(chAnd(uncov))+', where no mask is worn yet.</p>';})()
  /* MADE OF IS THE RUNG BELOW, NOT THE ADDRESSES UNDER EVERYTHING. 4
     November, his reaction: "the parent to children are not" right. A super
     complex listed every address under its whole tree, so the drill skipped
     the three layers the Insight cascade now shows between them. A
     saboteur's children are its addresses and it lists them as before; every
     higher rung lists its own parts, each a door into its own drill through
     the stack's delegated handler (data-sk, ui/ui.js), so the drill walks
     down the same tree the cascade does. */
  +'<div class="pm-eye">Made of</div><div class="ad-rows">'
  +(o.kind==='sab'
   ?lv.slice(0,8).map(addrRow).join('')
    +(lv.length>8?'<div class="pm-more">and '+(lv.length-8)+' more</div>':'')
   :(function(){var rs=computeSeen();
    var below={sup:'hys',hy:'cxs',cx:'sabs'}[o.kind];
    return (o.parts||[]).map(function(x){
     var si=(rs[below]||[]).map(function(y){return y.kind+':'+y.nm;}).indexOf(x.kind+':'+x.nm);
     /* a rung the plan cannot see is printed but is not a door */
     return si<0?'<div class="stk-r static"><span class="stk-l">'+crPat(x,'xs')+'<span class="stk-nm">'+esc(x.nm)+'</span></span></div>'
      :'<button type="button" class="stk-r" data-sk="'+x.kind+'" data-si="'+si+'">'
      +'<span class="stk-l">'+crPat(x,'xs')+'<span class="stk-nm">'+esc(x.nm+(x.over?', overshot':''))+'</span></span></button>';}).join('');})())
  +'</div>';
  /* WHAT THIS RUNG FEEDS, AND THE BLEND, CAME OFF THIS DRILL, 4 November.
     Pull request 180 appended tsBlockHtml here: a Feeds up list and the
     narrated paragraph from traceSummary. His live reaction to that screen
     the same day: the selection "should be using the records", and "built
     from 5 held addresses. That's a big no. We don't do that." The paragraph
     read, on Gordon's first complex, "carries nothing further on file beyond
     its own name and weight (a complex has no card of its own; by THE CHAIN
     it is its own two saboteurs compounded...)" and closed on "This
     paragraph narrates what the graph and the library already hold", in an
     edged block he called "an old legacy design" on the Flow cards. And
     Feeds up said a second time what the Insight box above it already says,
     "It runs inside Predatory". So the drill ends on Made of. traceSummary
     is not dropped: insightRead (engine/insight.js, from 18 November) reads the
     same records and quotes the lines it finds, which is the job he gave the
     summary box.
     The address drill's blend in nodeDrillHtml and the fetter drill's
     tsBlockHtml were left as they landed, read then as different surfaces,
     and that was wrong: the ruling (DECISIONS.md, "The selection summary
     reads from the real records, never from engine internals") applies
     wherever the summary is built. Both came off on 16 November; the
     comments at each say what they printed. */
 rdShell(h);
 /* a "Runs under" row opens that mask's own drill, the same rail press
    chDrill is already opened by, so "does this show up here" (MX) can be
    followed straight through from the saboteur it was asked about. */
 var ru=$('rdrill');
 if(ru)ru.querySelectorAll('[data-rununder]').forEach(function(el){el.onclick=function(){
  var m=MASKS.filter(function(x){return x.nm===el.getAttribute('data-rununder');})[0]; if(!m)return;
  if(typeof CHV!=='object'||!CHV)return;
  CHV.pick=m.nm; if(typeof uiSet==='function')uiSet('chmask',m.nm);
  chDrill(m); render();};});}

/* THE LAW'S CARD, AS MARKUP, round RB. runLawDrill shows it on its own and
   Analytics shows the same card inside its trail (ui/analytics.js), so there
   is one card and two doors, not two cards. o.ana marks the held rows so a
   press on one stays inside the Analytics trail. */
function runLawDrill(l){if(l){insDoor('law',l.nm);rdShell(lawDrillHtml(l));}}
function lawDrillHtml(l,o){
 o=o||{};
 var v=S.law[l.nm], seg=W.filter(function(n){return n.b===l.b;});
 var hot=seg.filter(function(n){return n.sq>=4;});
 var sc=CURP?(iqScore(CURP)[l.nm]||null):null;
 /* A LAW NOBODY HAS ANSWERED SITS AT THE SEED, and the drill read it out as a
    finding: "Truth 6.0. Working but not strong." lawIn is the engine's own
    answer to whether it was entered. Round J13. */
 var read=(typeof lawIn!=='function')||lawIn(l.nm);
 /* plain: a comma with a word after it makes this a sentence by the
    capitalize rule in shell/head.html, which the old "Law of integrity, root"
    broke as well and no walk reached */
 /* what the instrument reads back from the answer, as a percent, percent
    phase 2 slice 4. The answer itself stays on nought to ten where it is
    given (PERCENT-FRAMEWORK-2026-10-16.md, open item 3). */
 /* WHAT THE LAW IS, BEFORE HOW IT RUNS THROUGH YOU. This card printed the
    person's reading of Unity and never said what Unity is: measured on main
    at 15f6952b, every one of the 21 opened on a score and a seat, while 20 of
    them had the book's text on file under the universal law of the same name.
    It is the first thing now, as a definition comes first anywhere this
    product explains a name. One card for two doors, so Analytics' trail
    gains it too. */
 var mean=lawMeaning(l.nm);
 var h='<div class="pm-eye plain">Law of Moral Integrity, '+l.b.toLowerCase()+'</div>'
  +'<div class="ad-nm">'+l.nm+(read?' '+fmtPct('law',v):'')+'</div>'
  +(mean?'<div class="pm-eye">What it is</div><p class="ad-p">'+esc(mean)+'</p>':kbGap())
  +'<div class="pm-eye">How it runs through you</div><p class="ad-p">'
  /* V21 and pass 1. "Under 4 it is not resisting, it is closed, and
     everything seated there pays for it" read the threshold aloud, ran an
     antithesis, and named a cost with no mechanism. compute.js has the
     mechanism: a law's seat relief scales down what is held there, so a shut
     law leaves more of the charge held. DESIGN-tooltip-copy.md, example 6. */
  +(!read?'Not read yet.'
   :v<4?'This law is <b>shut</b>. A shut law lets more charge stay held at its point.'
   :v>=7?'This law is <b>open</b>. It is one of the things carrying your coherence.'
   :'Working but not strong. It holds in some places and slips in others.')
  /* the count of what is held is the fact. Against the seat's total it is a
     score, and this is a reading. */
  +(read?' Seated at the '+l.b.toLowerCase()+(hot.length?', where <b>'+hot.length+'</b> address'
   +(hot.length===1?' is':'es are')+' held.':', where nothing is held.'):'')+'</p>';
 h+= sc
  /* ONE SENTENCE, NOT A STOP AND THEN A LOWER CASE CLAUSE. It printed
     "Spread 3.6. holds when it costs, slips when unseen", which is a full stop
     with a sentence after it starting in lower case. The intake prints the
     same two facts joined by a comma and reads correctly, so this joins them
     the same way. */
  /* ROUND RG: "Spread" said what kind of number it was and not what it was. */
  /* "DIAGNOSTIC" IS A CLINICAL WORD AND IT WAS ON THE SCREEN. 15 October,
     under the owner's non clinical ruling: the instrument does not diagnose,
     it asks questions, so the eyebrow names the answers. tests/copy.js bans
     the word on every app surface now. */
  ? '<div class="pm-eye">From your answers</div><p class="ad-p">Your three answers '
    /* the gap as a percent, percent phase 2 slice 4, and a gap of nothing is
       said, never a dash */
    +(fmtPct('spread',sc.spread)!==PCT_DASH?'sit <b>'+fmtPct('spread',sc.spread)+'</b> apart':'agree')+', '+sc.lean+'.</p>'
  : '<div class="pm-eye">Not measured</div><p class="ad-p">Not answered in the questions, so '
    +'it defaults to '+fmtPct('law',v)+'. Three questions would replace the guess.</p>';
 if(hot.length)h+='<div class="pm-eye">Held here</div><div class="ad-rows">'
  +hot.slice(0,6).map(function(n){return addrRow(n,{ana:!!o.ana});}).join('')+'</div>';
 return h;}

/* THE ADDRESS CARD, AS MARKUP, round RB, for the same reason as the law's:
   Analytics traces a pattern down to this card and must show this card, not
   a second one. o.ana turns the Feeds chips into rows that climb back up the
   chain, because a trace that can only go down is half a trace. */
/* WHAT A FIELD ANCHOR IS, ONE SENTENCE FOR EVERY PLACE THAT SHOWS ONE.
   Round of 31 October. The four outside the body (Sol Star, Stellar Gateway,
   Earth Star, Gaia Gateway) were shown three ways and none of them said what
   the engine does with them. The drill below printed "Charge held here 0.0.
   Left after that 3.2.", which reads as more left than was ever held, because
   compute() forces held to 0 on these four and then writes sq as the mean of
   the seat they extend (engine/compute.js, THE FOUR OUTSIDE THE BODY ARE SQ
   TOO, ruled 25 September). The renditions' hover named the anchor and gave
   no weight at all, and the chain key on the Field never mentioned them.

   This says only what the code does: no nerve and no axis under them, so
   nothing in the saboteur chain reads them; a weight that is the seat's
   average; and that weight counted in DQ, which is the one place compute()
   uses it. No ruling gives them more than that yet (TASKS.md SH12 and CB10
   are open, and the torus field they may belong on is not built), so this
   does not invent more. Null for every address that is not one of the four,
   so a caller can branch on it. */
/* a field cluster (core.js, THE FOUR FIELD ANCHORS ENTER THE CHAIN) carries no
   child emotion, so its inferred line names only its point. 11 December. */
function anchorSeat(n){return !n?null:n.b==='Field-Above'?'Crown':n.b==='Field-Below'?'Root':null;}
function anchorSays(n){var s=anchorSeat(n); if(!s)return null;
 var p=Math.max(0,Math.min(100,Math.round((n.sq||0)*10)));
 return 'No nerve sits under it, so it holds no charge of its own and no saboteur forms here. '
  +'It carries the average weight of the '+s.toLowerCase()+' point it extends, <b>'+p+'%</b>. '
  +'That weight counts in decoherence, your total shadow, and nowhere in the chain.';}
/* o.amp names a Superego defence when the press came from one of its four
   symbols (renderAmplifiers, ui/ui.js), and the card then says which defence
   it opened for. See the header below. */
function runNodeDrill(n,o){if(n){insDoor('addr',null,n.i);rdShell(nodeDrillHtml(n,o));}}
function nodeDrillHtml(n,o){
 o=o||{};
 var c=CHILD.filter(function(x){return x.nm===n.cf;})[0]||{};
 var r=computeSeen();
 var owners=[].concat(r.sups,r.hys,r.cxs,r.sabs).filter(function(o){return leaves(o).indexOf(n)>=0;});
 /* The header read "Address 007, root". The index is a storage key and a
    person's Scarcity is not 007 to them. The seat is what carries meaning. */
 /* A PRESS ON A SUPEREGO SYMBOL SAYS WHICH DEFENCE IT IS. 18 November, the
    skeptic's finding on the Psyche round: the card opened headed "Solar,
    Arrogance" and never said Justification, so a person who pressed the
    balance and read 54% could take the card for a reading of Justification,
    which the figure is not. Its own figure is the charge left at the address
    the book seats the defence at, and the card now opens on the defence's
    name and on the one sentence the meaning table keeps for it, the same one
    the symbol's hover carries (unpackOf, engine/data/gloss.js), so the figure
    is defined in the place it is opened and is never described a second way.
    Nothing is invented here: the sentence is read off the table.

    An address with no name yet is shown as the engine's own helper shows it,
    "Unnamed, Root 08" (charAddrName, engine/charfield.js), and never as the
    key it is stored under, which is what the title printed for Entitlement's
    address until now. The card says why no story reaches it and stops there:
    "this one is an open ruling" is the team's own word, and it was being
    printed to a person under a heading it does not belong to. The eyebrow
    names the seat the way the rest of the product does, "the solar seat"
    (anchorSays, above), and not "at the solar". */
 var amp=o.amp?String(o.amp):'', ampSay=amp?unpackOf(amp,'superego'):'';
 var unnamed=/_Unnamed$/.test(n.k);
 /* a field anchor says what it is in the place a seat is named for every other
    address: its bucket key, Field-Above, is storage and not a word for a person
    (engine/data/gloss.js, 'field anchor', is the sentence on hover and tap) */
 var anchor=anchorSeat(n), fa=anchor?unpackOf('field anchor'):'';
 var h=amp
   ?'<div class="pm-eye plain">'+esc(amp)+', at the '+esc(String(n.b).toLowerCase())+' point</div>'
   :anchor
   ?'<div class="pm-eye plain" data-tip-k="Field anchor" data-tip="'+esc(fa)+'">Field anchor, '+(n.b==='Field-Above'?'above':'below')+' the body</div>'
   :'<div class="pm-eye">'+esc(n.b)+'</div>';
 h+='<div class="ad-nm'+(unnamed?' plain':'')+'">'+esc(unnamed?charAddrName(n.k):n.k)+'</div>'
  /* V21. The sentence read "Held 5.4, opposite installed 0.0, net SQ 5.4.
     Distorts as Self-rejection.", three variable names and a one noun
     behaviour, which is the string he pressed and could not read. Each figure
     now says what it counts. SQ is compute.js's own sentence for it: what is
     left of the held state after the opposite is in. DESIGN-tooltip-copy.md,
     example 1. */
  /* a null n meant a field anchor until 12 December, when 99 and 108 took
     null too (nodes.js, no real structure), and this line put both of them
     "just outside the body". Only an anchor is; a somatic null says nothing */
  +'<div class="ad-sub">'+[n.n||(/^Field/.test(n.b)?'just outside the body':''),n.a||''].filter(Boolean).map(esc).join(' · ')+'</div>'
  +(ampSay?'<p class="ad-p amp-say">'+esc(ampSay)+'</p>':'')
  /* both ends of the pole, the same bar the codex row draws. Round JQ. */
  +(typeof poleDrillHead==='function'?poleDrillHead(n):'')
  /* no fetter had a meaning on file, only the one word it shows up as, so the
     wisdom school printed the gap on all 108 (kbGap). Each now has one line
     composed from its own row (ADDR_SAY, engine/data/kbsay.js), and since it
     is composed and not the book's it wears the Source AI mark. Still only in
     the wisdom school, where the gap printed: the Field's rail card is
     identity only on his 18 November ruling (runFetterDrill, below). */
  +(anchorSeat(n)?'':kbSaid(addrSay(n),true))
  +'<div class="pm-eye">How it runs through you</div><p class="ad-p">'
  /* a field anchor's d is the word "field", a category and not a behaviour,
     so it never reaches "It shows up as field." */
  +(anchorSeat(n)?anchorSays(n)
   :'Charge held here <b>'+fmtPct('held',n.held)+'</b>. '
   +(c.opp?esc(c.opp)+' installed <b>'+fmtPct('installed',n.rep)+'</b>. ':'')
   +'Left after that <b>'+fmtPct('weight',n.sq)+'</b>.'
   +(n.d?' It shows up as '+esc(n.d.toLowerCase())+'.':''))+'</p>'
  /* 2 January 2027: the four field points have no opposite, feed and hold what the
     record says and nothing more. A line with nothing in it is left out, never
     filled with a sentence about why */
  +(anchorSeat(n)?'':'<div class="pm-eye">The opposite</div><p class="ad-p">'
  +(c.opp?'The other end of <b>'+c.nm.toLowerCase()+'</b> is <b>'+c.opp.toLowerCase()+'</b>. '
    +c.nm+' itself lives mainly at the '+c.addr.toLowerCase()+(c.loc?', in the '+esc(c.loc):'')
    +'. '+((S.replace[c.nm]||0)>=4?'You have '+c.opp.toLowerCase()+' partly installed.'
      :c.opp+' is what fills this address once it is emptied.')
   :'No feeling is seated at this address yet, so no story can put charge here.')+'</p>')
  +actHtml(actOfAddr(n))
  /* in the Analytics trail, the feeling and the seat under this address are
     the next two steps down, round RB */
  +(o.ana&&typeof anaTraceRows==='function'?anaTraceRows(n):'')
  /* WHAT AN ADDRESS FEEDS IS WHAT IS RUNNING ON IT, so below tier one it is the
     lock's own panel: "nothing compounds from here" would be a false statement
     about an address that feeds a saboteur */
  +(anchorSeat(n)&&!owners.length?'':lockSees('sab')
   ?(o.ana&&owners.length&&typeof anaPatRow==='function'
    ?'<div class="pm-eye">Feeds '+owners.length+'</div><div class="ad-rows">'
     +owners.slice(0,8).map(anaPatRow).join('')+'</div>'
    :'<div class="pm-eye">Feeds'+(owners.length?' '+owners.length:'')+'</div><div class="pm-chips">'
    +(owners.length?owners.slice(0,8).map(function(o){
     return '<span class="pm-chip'+(o.over?' over':'')+'">'+esc(o.nm)+' '+fmtPct('chain',o.w)+'</span>';}).join('')
    :'<span class="pm-chip">nothing compounds from here</span>')+'</div>')
   :'<div class="pm-eye">Feeds</div>'+lockPanelHtml('sab',{brief:true}));
 /* NO BLEND HERE, 16 November. A block titled "Source AI, the blend" sat
    under Feeds and printed traceSummary's narrated paragraph, which on
    Doubt Of God read "The selected address, Doubt Of God, reads as
    coherent, 'Faith'; collapsed, 'Separation'. Nothing sits below it on
    this graph: an address is the floor of the chain..." and closed on
    "This paragraph narrates what the graph and the library already hold."
    That is the engine describing its own graph to the person, the class he
    struck on 4 November ("That's a big no. We don't do that.", DECISIONS.md,
    the selection summary reads from the real records). It also said a
    second time what Feeds directly above it already shows. Feeds stays the
    last word on what this address compounds into, and the card goes
    straight on to the person's own stories. */
 h+=nodeStories(n);
 /* RUN THE PROTOCOL HERE. The reading ended at the reading: a person could see
    exactly which address was costing them and had no way to act on it from
    where they were standing. The release runner has always taken a list of
    node ids, so scoping a run to one address is the call it was built for and
    nothing new had to be invented. Only offered where there is something to
    release: a protocol on an empty address is a ritual, not a protocol. */
 if(n.sq>=1)
  h+='<div class="ad-prot"><button class="btn pri" data-prot="'+n.i+'">'
   +'Let this go</button>'
   +'<span class="ad-prot-n">'+esc(n.k)+', '+(c.nm?esc(c.nm)+' toward '+esc(c.opp):'this address')
   +'. Four channels, twenty five lines.</span></div>';
 else if(!anchorSeat(n))
  h+='<p class="ad-p">Nothing is held here, so there is nothing to release. '
   +'The protocol opens once this address is carrying.</p>';
 return h;}
/* THE STORY AT THIS ADDRESS. Round JQ, his words: "And then seeing the story,
   the story is just the imprint associated with those, and you can run those
   from there." atomIndex in ui/wheel.js already reads which of a person's own
   entries landed on which address, newest parse, memoised on the entry count,
   and the Field draws them as atoms. This reads the same index, so the drill
   and the Field cannot disagree about which story put weight here.

   Running one goes through relPick, the one release entry point, with every
   address that story landed on that is still carrying. Nothing is invented:
   relPick has always taken a list, and the imprints panel already hands it
   one. On a worked example relPick refuses the way it refuses everywhere. */
function nodeStories(n){
 if(typeof kbpCss==='function')kbpCss();
 var list=(typeof atomIndex==='function')?((atomIndex()||{})[n.i]||[]):[];
 if(!list.length&&anchorSeat(n))return '';
 if(!list.length)
  return '<div class="ad-stw"><div class="pm-eye">Your stories here</div><p class="ad-p">'
   +'Nothing you have written has landed here yet.</p></div>';
 var ents=(CURP&&CURP.story&&CURP.story.entries)||[], by=atomIndex()||{};
 var h='<div class="ad-stw"><div class="pm-eye">Your stories here</div><div class="ad-sts">';
 list.slice(0,3).forEach(function(x){
  /* every address this one entry landed on, still carrying */
  var ids=[];
  Object.keys(by).forEach(function(k){
   if(by[k].some(function(y){return y.ei===x.ei;})){
    var m=BY[+k]; if(m&&m.cf&&m.sq>=1)ids.push(m.i);}});
  var txt=x.text.length>150?x.text.slice(0,150)+'…':x.text;
  h+='<div class="ad-st"><p class="ad-q">'+esc(txt)+'</p>'
   +'<span class="ad-stm">'+esc(new Date(x.t).toLocaleDateString())
   +', put <b>'+fmtPct('atom',x.amt)+'</b> here</span>'
   +(ids.length?'<button type="button" class="btn" data-protl="'+ids.join(',')+'">'
     +'Release this story</button>':'')+'</div>';});
 if(list.length>3)h+='<div class="pm-more">and '+(list.length-3)+' more</div>';
 return h+'</div></div>';}
/* one listener for every protocol control, wherever it is drawn */
addEventListener('click',function(e){
 var b=e.target&&e.target.closest?e.target.closest('[data-prot],[data-protl]'):null;
 if(!b)return;
 if(b.hasAttribute('data-protl')){
  var ids=String(b.getAttribute('data-protl')).split(',').map(Number)
   .filter(function(v){return isFinite(v);});
  if(!ids.length)return;
  rdClose(); relOpen(ids); return;}
 var i=+b.getAttribute('data-prot');
 if(!isFinite(i))return;
 rdClose(); relOpen([i]);});

/* THE CORE DRILL LED WITH ITS OWN ARITHMETIC.

   Every word a person got about the most important number in the product was
   a restatement of the formula: intention times integrity over resistance,
   three values divided. That explains the calculation to somebody who already
   knows what the calculation is for, which is nobody who opens this.

   What it measures goes first. Then where the distortion sits, because that
   is the only actionable thing on the screen. Then the arithmetic, which is
   how the number was reached and not what it says. */
/* THE RANGE, SAID ONLY AS FAR AS THE ANSWERS SUPPORT IT. This printed
   cqRange on every read field, and cqRange is a band round the figure
   alone: with 1 law of 21 answered at 10 it said the reading swings between
   0 and 18 and that the figure is the middle, where the figure was 5, the
   middle of 0 to 18 is 9, and the finished figure could still land anywhere
   from 5 to 100. So it says three different things now, by how much is in:

     most laws open    that there are not enough answers yet, and the count
     half or more in   where the finished figure can still land, cqSpan's two
                       ends, with what each end means beside it
     every law in      the swing cqRange draws, and "the middle" only when
                       the figure really is the middle, which it is not when
                       the band is cut off at nothing or at a hundred

   The drill is the one place a range is printed (the 14 October ruling),
   and every number in it carries its meaning in the same sentence. */
/* NO FRACTIONS, 18 November (NO-FRACTIONS-AUDIT.md, finding S04, found in
   the source and not by the live walk, which never opened the drill with
   some laws open and some still closed). "4 of 21 laws are answered" and
   "With 12 of 21 laws answered" were both a measure of the person as a
   fraction; both become the percent of the 21 laws answered, through the
   portion kind (engine/pct.js). */
function coreRangeSay(r){
 if(r.unread)return '';
 var sp=cqSpan(), of=sp.of;
 if(!sp.enough)return '<p class="ad-p">There are not enough answers yet to give a range. <b>'
  +fmtPct('portion',sp.answered/of)+'</b> of the laws are answered.</p>';
 if(!sp.complete)return '<p class="ad-p">With <b>'+fmtPct('portion',sp.answered/of)+'</b> of the laws answered, the finished figure lands between <b>'
  +fmtPct('cq',sp.lo)+'</b> and <b>'+fmtPct('cq',sp.hi)+'</b>. It is <b>'+fmtPct('cq',sp.lo)
  +'</b> if every law still open is answered at nothing, and <b>'+fmtPct('cq',sp.hi)+'</b> if every one is answered at ten.</p>';
 var rg=cqRange(r.CQ);
 /* "not a mark out of a hundred" went with the percents, percent phase 2
    slice 4: the figure is printed as a percent now, and a percent is out of
    a hundred, so the clause contradicted the figure above it. What it warned
    against is already said where the figure is: a small move is not a
    reading. */
 return '<p class="ad-p">The reading swings between <b>'+fmtPct('cq',rg.lo)+'</b> and <b>'+fmtPct('cq',rg.hi)+'</b>. '
  +(rg.lo>0&&rg.hi<100?'The figure is the middle of that range.'
   :rg.hi>=100?'The figure sits near the top of that range, because the scale stops at 100%.'
   :'The figure sits near the bottom of that range, because the scale stops at nothing.')+'</p>';}
function runCoreDrill(){
 insDoor('core');
 var r=compute();
 /* THE FIGURE LIVES HERE, ONE TAP DOWN, WITH ITS RANGE. 15 October, under
    the owner's 14 October ruling: no bare score on a daily surface. The
    Summary plate prints how much has been measured and opens this, where the
    number sits beside the range it swings in (cqRange, the same range the
    Field's key draws), so nobody reads 62 without its plus or minus. */
 var h='<div class="pm-eye">The core</div>'
  +'<div class="ad-nm">'+(r.unread?'not read yet'
    :cqText(r,function(v){return 'CQ '+fmtPct('cq',v)+', '+tierSay(r).toLowerCase();}))+'</div>'
  +coreRangeSay(r)
  +'<div class="pm-eye">What coherence is</div><p class="ad-p">'
  +'Coherence is the alignment between the world around you, what arrives from '
  +'it, the way you read what arrives, the intention behind it, and the action '
  +'that follows. Four stations and one circuit. This instrument reads every '
  +'register in that circuit and reports where they stop agreeing.</p>'
  +'<div class="pm-eye">Where the distortion sits</div><p class="ad-p">'
  +'A circuit distorts somewhere specific. In the field, and it shows up as '
  +'perception. In the body, and it shows up in the nervous system or in what '
  +'the ego is holding. The reading does not tell you that you are incoherent. '
  +'It tells you which register bent, and the body page shows you where.</p>'
  +'<div class="pm-eye">How the number is reached</div><p class="ad-p">'
  /* THIS PARAGRAPH DESCRIBED A FORMULA THAT IS GONE. It said intention times
     integrity over resistance, with shadow weight the only thing dividing
     you down. Ruled 25 September: CQ is the 21 laws and nothing else, and
     the shadow pulls on expression instead. It says that now, with the
     person's own figures in it. */
  +'The '+SI.length+' laws, each read from nothing to ten, added together. '
  +(r.complete?'All '+SI.length+' are in. '
    :'<b>'+(SI.length-r.answered)+'</b> are still to answer, and each counts nothing until it is. ')
  +'The shadow does not touch this number. It pulls on expression, which is '
  +'coherence times what the shadow leaves'
  +(r.unread?'':': expression <b>'+fmtPct('expression',r.EX)+'</b>'
   +(fmtPct('pull',r.PULL)!==PCT_DASH?', with the shadow taking <b>'+fmtPct('pull',r.PULL)+'</b>':''))+'.</p>'
  +'<div class="pm-eye">The read</div><p class="ad-p">'
  /* benign is null while CQ is still filling, and the clause waits with it */
  +(r.benign===null?'':'Your energy is <b>'
    +(r.benign?'expanding':'contracting '+fmtPct('lean',r.malig))+'</b>. ')+'Radiance <b>'
  +fmtPct('radiance',r.radiance)+'</b>. The field is the geometry of that '
  +'radiance. It is harmonic, so patterns sit at registers rather than '
  +'anywhere, and what radiates outward tends to carry the color of the '
  +'loudest point. The core takes its color from the coherence ramp, so '
  +'saturation and size are coherence and nothing else.</p>'
  +gatesBlock(null);
 rdShell(h);}

/* THE LAWS OF ACTION, three moves of right action and three of wrong action,
   each row its share of every Law of Action read in the stories.

   THE MULTIPLIER IS GONE FROM THE ROWS AND THE PARAGRAPH. Each row printed
   x0.70 or x1.35 and the paragraph called it "the cost on everything held",
   and nothing held is multiplied by it (engine/verp.js says where it goes).
   And the two sides were told apart by colour alone, Heart against Root, with
   no word on the drill to say which was which, so each side stands under its
   own name now. */
function gatesBlock(focus){
 var V=verpRead(), evid=V.some(function(v){return v.pct>0;});
 /* v.pct+'%' printed "0%" for a gate with no evidence on a story where some
    OTHER gate had evidence, because evid is true for the row even when this
    one is nought. That is the exact defect the dash rule exists for: the
    hardest carrying zero percent. fmtPct('gate',...), the same registry
    entry verp.js already matches, prints the dash for that gate instead and
    leaves the other five alone, percent phase 2 slice 4. */
 var rows=function(side){return V.filter(function(v){return v.side===side;}).map(function(v){
  var c=side==='higher'?seatCol('Heart'):seatCol('Root');
  return '<button class="ad-r gate-r'+(focus===v.k?' on':'')+'" data-gate="'+v.k+'" style="--c:'+c+'">'
   +'<span class="ad-k">'+esc(v.nm)+'</span>'
   +'<span class="ad-v">'+(evid?fmtPct('gate',v.pct):'')+'</span></button>';}).join('');};
 /* ACTION, GO in TASKS.md, and his reading of it: right action and wrong
    action. Named the Laws of Action on 22 October, the third set beside the
    Laws of Moral Integrity and the Laws of Expression. The six keep their own
    names. */
 return '<div class="pm-eye">Laws of Action</div><p class="ad-p">'
  +'The moves you make when a strong feeling rises. Right action lets the feeling pass. Wrong action makes it stick. '
  +(evid?'Each row is its share of every Law of Action read in your stories.'
   :'Nothing read yet, so none of your sentences has run through them.')+'</p>'
  +'<div class="pm-eye">Right action</div><div class="ad-rows">'+rows('higher')+'</div>'
  +'<div class="pm-eye">Wrong action</div><div class="ad-rows">'+rows('lower')+'</div>';}
/* ONE LAW OF ACTION. This said "Everything held is multiplied by 0.70 for the
   share that runs this way, so it lightens the load", which no arithmetic in
   the engine does. It says what the move does to a feeling now, names the move
   across from it in that move's own words (VERP_VS, engine/verp.js), and counts
   what ran through it.

   NOTHING READ YET ONLY WHEN NOTHING WAS. Once any story has run through any
   of the six, a gate with none of its own says that, because "nothing read
   yet" beside five rows carrying a share would be false. */
function runGatesDrill(k){
 var V=verpRead(), v=V.filter(function(x){return x.k===k;})[0];
 if(!v){runCoreDrill();return;}
 insDoor('gates',k);
 var o=V.filter(function(x){return x.k===VERP_VS[k];})[0], up=v.side==='higher';
 var read=V.some(function(x){return x.n>0;});
 var h='<div class="pm-eye">'+(up?'Right action':'Wrong action')+'</div>'
  +'<div class="ad-nm">'+esc(v.nm)+'</div>'
  +'<div class="pm-eye">What it sounds like</div><p class="ad-p">'+esc(v.d)+'</p>'
  +'<div class="pm-eye">What it does</div><p class="ad-p">'
  +(up?'It lets the feeling pass without sticking. ':'It makes the feeling stick in your body as charge. ')
  +(v.n?'<b>'+v.n+' sentence'+(v.n===1?'':'s')+'</b> ran through '+esc(v.nm.toLowerCase())
     +', <b>'+fmtPct('gate',v.pct)+'</b> of every Law of Action read in your stories.'
   :read?'No sentence of yours has run through it yet.'
   :'Nothing read yet, so no sentence of yours has run through it.')+'</p>'
  +(o?'<div class="pm-eye">Across from it</div><p class="ad-p"><b>'+esc(o.nm)+'</b>. '+esc(o.d)+'</p>':'')
  +gatesBlock(k);
 rdShell(h);}

/* the three quotients and the pole. the key strip above the wheel opens
   these, one per element, so nothing on the stage is a label without a door. */
function runQDrill(q){
 if(q==='cq'){runCoreDrill();return;}
 if(q==='xyz'){runXYZDrill();return;}
 if(q==='flow'){runFlowDrill();return;}
 if(q==='lean'){runLeanDrill();return;}
 /* ACTION, AS SIX ICONS, 2 December: each of the Field rail's six gate
    tiles (#actbar, ui/ui.js) carries its own door through the one real
    opener a single gate already has, stOpenVerp (ui/stdash.js), the same
    card the mini dashboard's own VERP pills open. */
 if(q.indexOf('verp:')===0){if(typeof stOpenVerp==='function')stOpenVerp(q.slice(5));return;}
 var r=compute(), h='';
 if(q==='dq'){
  var top=r.loaded.slice().sort(function(a,b){return b.sq-a.sq;}).slice(0,5);
  /* REWRITTEN 25 SEPTEMBER. It said DQ was every address above its floor
     and the whole of resistance, with CQ divided by it. DQ is the total
     shadow on all 112 now, out of 100, and it pulls on expression. */
  h='<div class="pm-eye">Shadow weight</div><div class="ad-nm">DQ '+fmtPct('dq',r.DQ)+'</div>'
   +'<div class="pm-eye">How it is built</div><p class="ad-p">The weight at your 108 addresses and 4 field anchors, summed, out of the most they can hold. '
   +'It is the wash pressing in from the edge of the wheel. It leaves coherence alone and pulls on expression, and an address near 100% pulls far harder than one near 20%.</p>'
   +'<div class="pm-eye">Where it sits</div><p class="ad-p">'+(r.loaded.length?'<b>'+r.loaded.length+'</b> addresses carry it. The heaviest:':'No address carries it.')+'</p>'
   +'<div class="ad-rows">'+top.map(addrRow).join('')+'</div>';}
 else if(q==='sq'){
  h='<div class="pm-eye">Segment depth</div><div class="ad-nm">SQ '+fmtPct('weight',r.SQm)+' mean</div>'
   +'<div class="pm-eye">How it is built</div><p class="ad-p">The charge held at one address, from nothing to 100%. '
   +'Each segment of the shell is drawn to its own depth, so the wheel is 112 segments side by side. The mean is across the addresses that hold anything.</p>'
   +'<div class="pm-eye">Heaviest point</div><p class="ad-p"><b>'+esc(r.darkB)+'</b> at <b>'+fmtPct('weight',r.darkV)+'</b>. Click a segment on the wheel to read one address.</p>';}
 else {
  var inst=CHARGES.filter(function(c){return (S.replace[c]||0)>=4;});
  h='<div class="pm-eye">Pole</div><div class="ad-nm">'+fmtPct('pole',r.poleMean)+' on average</div>'
   /* PASS 1 BEFORE V21. This said the pole was "0 to 1 averaged across the
      nine". compute.js scores each address's pole 0 to 10, as how far the
      installed opposite outweighs the charge held there, and averages it over
      every address in the body. DESIGN-tooltip-copy.md, example 7. */
   +'<div class="pm-eye">How it is built</div><p class="ad-p">Each child emotion has an opposite. Fear turns to trust, and anger to equanimity, a steady calm. '
   +'Release empties an address and the opposite fills it. The pole is how far the opposite outweighs the charge at each address, from nothing to 100%, averaged across every address in your body.</p>'
   +'<div class="pm-eye">'+unp('installed','Installed')+'</div><p class="ad-p">'+(inst.length?inst.map(function(c){
     var o=CHILD.filter(function(x){return x.nm===c;})[0];return esc(o.opp)+' over '+esc(c);}).join(', ')+'.':'Nothing installed yet.')+'</p>';}
 rdShell(h);}

/* THE THREE AXES. energy read on three independent lines, each a pure
   function of quantities already in the reading. Vitality is what is left
   after apathy and shadow weight. Awareness is law reach against
   distortion. Will is integrity through a clear segment.

   RENAMED FROM INTENTION, 28 October. r.It fed this axis under that name
   since before intention meant anything else. It still does, the arithmetic
   is unchanged and untested against the new meaning, so it keeps its own
   name, law reach, the same law mean read seat by seat that feeds the
   Instruments row (ui/ui.js). The real intention, what a person said against
   what they did, is wired in there now and does not enter this axis: that
   would be new, unfitted arithmetic, the same shape of change already tried
   and killed once inside CQ itself (engine/compute.js, the model 3 note). */
function runXYZDrill(){
 var r=compute();
 /* every figure in these lines on the registry, percent phase 2 slice 4;
    the fifth slot is each axis's own kind, so the ring and its pill agree */
 /* PLAINER, 13 December. His words, on this panel with Vitality open: "If I
    were a first-time user, there's no way I would understand what any of this
    means... 9th grade reading level, 10th grade reading level. Mature, we're
    not talking down to them." Each line now says, in plain words, what raises
    the axis and what pulls it down, in the order the figures after it print,
    so the sentence names the thing and the figure names its term. Every claim
    is read off compute.js: X weighs apathy at 0.3 and shadow weight at 0.7,
    so the charge counts for more; dist counts saboteurs, complexes and
    the larger complexes built from them; Z is the law mean multiplied by one
    less the mean depth, so deep charge cuts it down. Terms keep their unp().
    The old lines, kept so the repair can be read:
      what is left after apathy and the shadow weight.
      law reach against distortion.
      your laws carried through a clear segment. Your laws, lifted by what is
      installed and pulled down by overshoot, read ...

    Two fixes found by independent review before merge. Vitality's own
    tooltip for shadow weight already says "all the charge you carry", not
    "your body carries": the weight also counts the 4 field anchors outside
    the body, so the line was narrower than the term it names. And on a
    profile with no address holding any charge (r.loaded.length is 0), the
    mean-depth figure prints a dash; the old line still claimed "it sits
    deep on average" over that dash, which reads as broken rather than
    empty, so Will now names the empty case in words instead. */
 var A=[['Vitality',r.X,'Solar','Two things drain it: apathy, and all the charge you carry. Of the two, the charge counts for more. '
   +unp('feeling:apathy','Apathy')+' <b>'
   +fmtPct('charge',S.charge.Apathy||0)+'</b>, '+unp('shadow weight','shadow weight')+' <b>'+fmtPct('dq',r.DQ)+'</b>.','vitality'],
  ['Awareness',r.Y,'3rd Eye','Keeping your laws raises it. The '+unp('saboteur','saboteurs')+' and '+unp('complex','complexes')
   +' running on your charge pull it down. Law reach <b>'+fmtPct('lawseat',r.It)
   +'</b>, '+unp('distortion','distortion')+' <b>'+fmtPct('distortion',r.dist)+'</b>.','awareness'],
  /* r.Ig is not the integrity the table defines, which is the laws kept and
     is CQ: it is the law mean lifted by the poles and pulled down by
     overshoot, so it says that here rather than borrowing the word, the same
     ruling as the Compass paragraph (ui/cone.js), 18 November */
  ['Will',r.Z,'Root','Keeping your laws builds it. Deep charge cuts it down. Your laws read <b>'+fmtPct('integrity',r.Ig)
   +'</b>, raised by what you have '+unp('installed','installed')
   +' and lowered by '+unp('overshoot','overshoot')+'. '+(r.loaded.length?'Where your body holds charge, it sits <b>'+fmtPct('weight',r.SQm)+'</b> deep on average.':'No address holds enough charge to read a depth.'),'will']];
 var mean=(r.X+r.Y+r.Z)/3;
 var low=A.slice().sort(function(a,b){return a[1]-b[1];})[0];
 var h='<div class="pm-eye">Energy</div><div class="ad-nm">'+(r.unread?'\u2013':fmtPct('energy',mean)+' across all three')+'</div>'
  /* the figure above is the mean, so this no longer says the three do not
     average: it says what the mean hides, which one is low */
  +'<div class="pm-eye">How to read it</div><p class="ad-p">Each of the three is worked out on its own. '
  +'The lowest one shows where your energy runs short. Yours is <b>'
  +low[0]+'</b>.</p>'
  +'<div class="ad-rows">'+A.map(function(a){
    /* ONE FIGURE PER ROW. The ring's pill printed 0.17 and the row's end
       printed 17%, one reading in two units. The pill is the registry's
       percent now and the end of the row would only say it again (V17). */
    return '<div class="ad-r static"><span class="ad-k">'+cr(a[2],pct(a[4],a[1])||0,{size:'xs',raw:fmtPct(a[4],a[1],{unread:r.unread}),hot:false})
     +a[0]+'</span></div>';}).join('')+'</div>'
  +A.map(function(a){return '<div class="pm-eye">'+a[0]+'</div><p class="ad-p">'+a[3]+'</p>';}).join('');
 rdShell(h);}

/* ONE ATOM. The smallest true unit this instrument holds: one story, one
   address, one weight. Everything above it on the wheel is a sum of these.

   It is the person's own sentence that did this, so the sentence is quoted
   whole and not summarised, and the address it landed on is named with what
   it is standing on and what it costs. */
function runAtomDrill(n,x){
 /* the address goes with it, so Insight reads the imprint that is open and
    not one word that is the same for every imprint (insParasAtom) */
 insDoor('atom','Imprint',n.i);
 var d=''; try{d=new Date(x.t).toLocaleDateString(undefined,
   {year:'numeric',month:'long',day:'numeric'});}catch(e){d='';}
 var cf=CHILD.filter(function(y){return y.nm===n.cf;})[0];
 var all=(atomIndex()||{})[n.i]||[];
 var tot=all.reduce(function(a,y){return a+y.amt;},0);
 var h='<div class="pm-eye">What put it here</div>'
  +'<div class="ad-nm">'+esc(n.k)+'</div>'
  +'<div class="pm-eye">Your words</div>'
  +'<p class="ad-p"><em>'+esc(x.text)+'</em></p>'
  +'<div class="pm-eye">What it weighed</div><p class="ad-p">'
  /* one entry is the atom kind, several added up the one cap, atomsum,
     both on nought to ten (engine/pct.js) */
  +(d?'Written '+d+'. ':'')+'This entry put <b>'+fmtPct('atom',x.amt)+'</b> at this '
  +'address'+(all.length>1?'. The '+all.length+' entries that landed here put <b>'+fmtPct('atomsum',tot)
    +'</b> in all':'')+'.</p>'
  +'<div class="pm-eye">The address</div><p class="ad-p">'
  +esc(n.k)+' sits at the '+String(n.b).toLowerCase()+', on the <b>'
  +esc(n.cf||'unrouted')+'</b> axis'+(cf&&cf.opp?', against <b>'+esc(cf.opp)+'</b>':'')
  +'. It is holding <b>'+fmtPct('weight',n.sq)+'</b> and the opposite is installed at <b>'
  +fmtPct('pole',n.pole||0)+'</b>.</p>'
  /* ONE CONTROL, ONE LABEL. The same button, the same data-prot attribute and
     the same handler, two hundred lines above this one, says "Run the protocol
     here", which is the phrasing COPY.md carries as the example and the
     phrasing the refusal beside it uses. This one said "Run a release here". */
  +(n.cf?'<div class="ad-acts"><button class="btn ad-prot" data-prot="'+n.i
    +'">Let this go</button></div>':'');
 rdShell(h);}

/* FLOW. WHAT REACHES THE CROWN FROM THE ROOT.

   The seven seats pass signal in series, so the throughput of the whole
   column is each seat's pass multiplied by the next. One shut seat closes
   the column regardless of how clear the six above it are, which is the
   reading, and it is why this is drawn as a channel on the Body page rather
   than as seven numbers.

   It was computed there and read nowhere else. */
function runFlowDrill(){
 var r=compute(), seats=flSeats(), f=flSpeed();
 var stop=null; seats.slice().reverse().forEach(function(s){if(!stop&&s.held)stop=s;});
 var h='<div class="pm-eye">Flow</div><div class="ad-nm">'+(r.unread?'not read yet'
    :fmtPct('flow',f)+' reaches the crown')+'</div>'
  +'<div class="pm-eye">How it is built</div><p class="ad-p">'
  +'The seven assemblage points pass signal in series, root upward. Each one passes a share '
  +'and the column carries the product of all seven, so one shut point closes '
  +'the column whatever the six above it are doing. This is the number the Body '
  +'page draws as a channel, and where it pinches is where the work is.</p>'
  +'<div class="pm-eye">Point by point</div><div class="ad-rows">'
  +seats.slice().reverse().map(function(s){
    /* one figure per row, the pass as the registry prints it; the end of
       the row said the same figure again in a second unit */
    return '<div class="ad-r static"><span class="ad-k">'
     +cr(K2B[s.p.k],pct('pass',s.pass)||0,{size:'xs',raw:s.hot?fmtPct('pass',s.pass):'\u2013',hot:false})+esc(s.p.n)+'</span>'
     +'</div>';}).join('')+'</div>'
  +'<div class="pm-eye">Where it stops</div><p class="ad-p">'
  +(stop?'The column closes at the <b>'+esc(String(stop.p.n).toLowerCase())+'</b>, which is '
    +'carrying <b>'+stop.hot+'</b> address'+(stop.hot===1?'':'es')+'. Clear those and the '
    +'points above it open with them.'
   :'No point is holding enough to close the column.')+'</p>';
 rdShell(h);}

/* ORIENTATION, the Field rail's Positive and Negative rows. They were carriers with no
   reading behind them (ui/ui.js said so), and a row that opens nothing is a dead control, so
   each now opens this. Every figure is leanRead's own (engine/verp.js), the one the pair bar
   prints; a field with nothing read says so and shows no split. */
function runLeanDrill(){
 var r=compute(), L=r.unread?{read:false}:leanRead(r), read=L.read!==false;
 var h='<div class="pm-eye">Orientation</div>';
 if(!read){
  h+='<div class="ad-nm">not read yet</div>'
   +'<p class="ad-p">'+(r.unread?'Nothing is read yet, so there is no split to show.'
    :'Coherence is still filling, so there is no split to show.')+'</p>';
 } else {
  var lead=L.ben>L.mal?'Leans positive':L.mal>L.ben?'Leans negative':'Even';
  var n=Math.round(L.cues||0), sh=function(v){var t=fmtPct('lean',v);return t==='\u2013'?'none':t;};
  h+='<div class="ad-nm">'+lead+'</div>'
   +'<p class="ad-p">What is held, split between positive and negative: <b>Positive '+sh(L.ben)
   +'</b> and <b>Negative '+sh(L.mal)+'</b>.</p>'
   +'<div class="pm-eye">Where it is read from</div><p class="ad-p">'
   +(n?(r.malig!==null&&r.malig!==undefined?'Your coherence and ':'')+n+' cue'+(n===1?'':'s')+' in your stories.'
      :'No story yet, so it is read from your coherence alone.')+'</p>';}
 rdShell(h);}

/* BALANCE. which way the field discharges, and what it is built from. */
function runBalDrill(){
 insDoor('bal','Balance');
 var r=compute(), b=r.balance;
 var sx=CURP&&CURP.who?CURP.who.sex:'';
 var SXN={m:'male',f:'female',o:'other'}[sx]||'';
 var row=function(c,v,col){return '<div class="ad-r static"><span class="ad-k">'
  +cr(col,pct('charge',v)||0,{size:'xs',raw:fmtPct('charge',v)})+esc(c)+'</span></div>';};
 /* THE SAME REFUSAL IN THE SAME KIND OF SLOT, one door further in. ad-nm is
    the drill's value line and it read "not enough held to read", which is the
    engine's own wording for declining to call a direction, printed where the
    direction goes. It is less wrong here than on the strip, because there are
    no pole labels either side of it to make a sentence out of, but it is the
    same defect and it gets the same treatment: the slot says the state in the
    product's one term for it, and the paragraph two lines down already
    carries the reason with both means printed beside it.

    The term is the copy seat's, not mine and not provisional: five phrasings
    of this one state were in the product and its sweep rules them down to
    "not read yet" as a value. It is the same string the strip now carries. */
 /* A LEAN IS SAID, NEVER SCORED. A bare percent here ("19% outward") is the
    same defect the bar's own sentence already avoids (ui.js, renderBal: "It
    leans masculine.", "It leans feminine.", "It is even.", no figure). Matched to that
    established wording rather than inventing a second one. The real figures,
    the two means it is computed from, still carry the arithmetic below. */
 var h='<div class="pm-eye">Balance</div><div class="ad-nm">'
  +(!b.read?'not read yet'
    :b.lean===0?'even':'leans '+(b.lean>0?'outward':'inward'))+'</div>'
  +'<div class="pm-eye">How to read it</div><p class="ad-p">The nine axes split by the direction the '
  +'body takes under them. Four discharge outward, five withdraw inward. Four against five is not a '
  +'fair sum, so the means are what compare.'
  +(b.read?' Outward mean <b>'+fmtPct('charge',b.outMean)+'</b> against inward mean <b>'+fmtPct('charge',b.inMean)+'</b>.':'')
  /* THE REFUSAL, IN FULL, ONE DOOR IN. The strip's value slot carries a dash
     and nothing else, which is the whole of the fix: a refusal is not a value.
     This is where the refusal is allowed its own sentence, because there is
     room here to say what failed and what changes it. Wording from the copy
     seat's sweep, which also rules the five phrasings of the empty state down
     to one. "Too little held" was one of the five. */
  +(b.read?'':' Neither side reaches 1, so no direction is named. '
    +'Write what happened and both sides move.')+'</p>'
  /* THE TICK LEFT THE STRIP with the dial, round RB, ported in the P3 menu
     pass: a mark with no word beside it is the standalone symbol round PC
     ruled out. The balance bar's own sentence says it in words now, so this
     line says where it went and no longer points at a tick nobody can see. */
  +(SXN?'<div class="pm-eye">Sex at birth</div><p class="ad-p">You gave <b>'+SXN+'</b>. It is stored '
    +'and said in the balance bar\'s own sentence, and it does not enter the arithmetic.</p>':'')
  +'<div class="pm-eye">Outward</div><div class="ad-rows">'
  +OUTWARD.map(function(c){return row(c,S.charge[c]||0,'Solar');}).join('')+'</div>'
  +'<div class="pm-eye">Inward</div><div class="ad-rows">'
  +INWARD.map(function(c){return row(c,S.charge[c]||0,'Throat');}).join('')+'</div>';
 rdShell(h);}

/* ---- the wisdom school drills. every drill lives in this file. ---- */
/* the catalog entry for one seat. the counts are the clinical record, not a
   score, so they are stated as what was released and what installed. */
/* the eyebrow follows the bar's name for the layer, GO in TASKS.md: a press on
   Assemblage Points and then on a band of it must not answer under "Seat" */
function runSeatDrill(c){
 insDoor('seat',c&&c.b);
 var h='<div class="pm-eye">Assemblage point</div><div class="ad-nm">'+esc(c.b)+'</div>'
  +'<div class="ad-sub">'+esc(c.nv)+'</div>'
  +'<div class="pm-eye">What encodes here</div><p class="ad-p">'+esc(c.d)+'</p>'
  +'<div class="pm-eye">The record</div><div class="ad-rows">'
  +c.sub.map(function(x){
    return '<div class="ad-r static"><span class="ad-k">'+esc(x[0])+'</span>'
     +'<span class="ad-m">'+([x[1]?x[1]+' released':'',x[2]?x[2]+' installed':''].filter(Boolean).join(', ')||'\u2013')+'</span></div>';}).join('')
  +'</div>'
  +'<div class="pm-eye">Addresses here</div><div class="ad-rows">'
  +W.filter(function(n){return n.b===c.b;}).slice(0,10).map(addrRow).join('')+'</div>';
 rdShell(h);}

function runFetterDrill(c){
 insDoor('fet',c.nm);
 var held=S.charge[c.nm]||0, inst=S.replace[c.nm]||0;
 var at=W.filter(function(n){return n.cf===c.nm;});
 /* THE RAIL'S CARD IS IDENTITY ONLY, 18 November. His words, on this card's
    "Back to the field, child emotion Apathy" block: "That's the information
    that seems like it belongs in the insight panel, not there." Where it sits,
    Both halves and Which way it leans are Source AI's reading now (railInsight,
    ui/insightui.js, composed in engine/insight.js from CHILD and the two
    charge tables), so this card keeps the name, its opposite and the addresses
    it runs. The Wisdom school opens this same door to answer what a child
    emotion is, and there the whole card stays, because nothing else on that
    page says it. */
 if(!(typeof kbAnsOn==='function'&&kbAnsOn())){
  var sh='<div class="pm-eye">Child emotion</div><div class="ad-nm">'+esc(c.nm)+'</div>'
   +'<div class="ad-sub">toward '+esc(c.opp)+'</div>'
   +actHtml(actOfChild(c.nm))
   +'<div class="pm-eye">Addresses</div><div class="ad-rows">'
   +at.slice(0,10).map(addrRow).join('')
   +(at.length>10?'<div class="pm-more">and '+(at.length-10)+' more</div>':'')+'</div>';
  rdShell(sh); return;}
 var h='<div class="pm-eye">Child emotion</div><div class="ad-nm">'+esc(c.nm)+'</div>'
  +'<div class="ad-sub">toward '+esc(c.opp)+'</div>'
  +actHtml(actOfChild(c.nm))
  /* the book's entry for each of the nine is on file as a universal law,
     "Fear · Safety" and the rest, printed unmarked because it is quoted
     (childBookSays). Six now agree with CHILD, his 21 November ruling.
     Shock, Surprise and Anticipation have no pole in the book, so for them
     the card printed the gap; they carry their two named forms instead
     (childSubHtml), and a card that lists them must not also say it has
     no meaning on file. */
  +(childBookSays(c)||!(c.sub&&c.sub.length)?kbSaid(childBookSays(c),false):'')
  +childSubHtml(c)
  +'<div class="pm-eye">Where it sits</div><p class="ad-p">'+esc(c.addr)+', at '+esc(c.loc)
  +'. Seated at the '+esc(c.seat).toLowerCase()+'.</p>'
  +'<div class="pm-eye">Both halves</div><p class="ad-p">Held <b>'+fmtPct('charge',held)+'</b>. '
  +esc(c.opp)+' installed <b>'+fmtPct('installed',inst)+'</b>. Release empties the address, the opposite is what fills it.</p>'
  /* THE CENTRE IS CALM, NOT A THIRD HALF. His words, 27 October, reading this
     exact pair on screen: "the fetter state having both poles is showing two
     things, the freeze or flight state of a nerve and then the center point
     is neutral." One sentence, no new number: held and installed are the two
     sides this nerve can tip toward, and level between them is where it is
     not tipped either way. DECISIONS.md carries the full ruling and the map
     to EX, the figure that moves with this across every nerve at once. */
  +'<div class="pm-eye">Which way it leans</div><p class="ad-p">Held high or installed high, either one '
  +'is this nerve pulled to that side. Level between them is the center, where it is not pulled either way.</p>'
  +'<div class="pm-eye">It runs '+at.length+' addresses</div><div class="ad-rows">'
  +at.slice(0,10).map(addrRow).join('')
  +(at.length>10?'<div class="pm-more">and '+(at.length-10)+' more</div>':'')+'</div>';
  /* THE CARD ENDS ON ITS ADDRESSES, 16 November. On 11 November tsBlockHtml
     was appended here, "the identical gap runDrill's own tsBlockHtml call
     already closed", a week after that call had come off runDrill on his
     ruling (the comment above rdShell in runDrill, this file). It printed a
     Feeds up line and "Source AI, blended from the records above and
     below", which on Fear read "The selected fetter, Fear, carries nothing
     further on file beyond its own name and weight (a fetter is the
     classification several addresses share (NODES[].cf)...": the engine's
     own field name, read to the person. Struck on the same ruling,
     DECISIONS.md, the selection summary reads from the real records. */
 rdShell(h);}

/* a saboteur the reading is not currently carrying. it still has a definition. */
function runSabDrill(s){
 var pi=SAB_PI.indexOf(s.nm)>=0;
 var nodes=(s.nids||[]).map(function(i){return BY[i];}).filter(Boolean);
 var h='<div class="pm-eye">Saboteur, not running</div><div class="ad-nm">'+esc(s.nm)+'</div>'
  +'<div class="ad-sub">'+(s.unnamed?'One of ours'
    :(pi?'One of the ten Positive Intelligence saboteurs, after Shirzad Chamine'
      +(SAB_PI_AS[s.nm]?', who calls it the '+esc(SAB_PI_AS[s.nm]):''):'Source library'))+'</div>'
  +'<div class="pm-eye">What it would take</div><p class="ad-p">It fires when its addresses carry at '
  +'once. Yours are not carrying enough for it to run, which is why it is here and not on the wheel.'
  +(s.hcx?' It compounds into <b>'+esc(s.hcx)+'</b>.':'')+'</p>'
  +(sabOpp(s.nm)?'<div class="pm-eye">The opposite</div><p class="ad-p"><b>'+esc(sabOpp(s.nm))+'</b></p>':'')
  +kbSabBlock(s.nm)
  +'<div class="pm-eye">Made of</div><div class="ad-rows">'+nodes.map(addrRow).join('')+'</div>';
 rdShell(h);}

/* A HYPER COMPLEX THE READING IS NOT CARRYING, round LY. The six families had
   their line (HCX_LIB.d) and a whole researched card (HCXCARD, through
   kbHcxBlock) and no deck to be found from, so the wisdom school could only
   reach them through a saboteur's "It belongs to the ... family". The deck is
   kbRowsOf('hcx'); a running one opens runDrill like a running saboteur does,
   and this is the card for one that is not. Nothing here is new writing:
   the line is HCX_LIB's own, the card is kbHcxBlock's, and what feeds it is
   read off ALL_SAB by family name. sub is never printed, the same rule
   kbSabLinked keeps: it is a diagnostic name. */
function runHcxDrill(f){
 if(!f)return;
 var cap=function(t){return t.charAt(0).toUpperCase()+t.slice(1);};
 var feeds=ALL_SAB.filter(function(s){return s.hcx===f.nm;});
 var h='<div class="pm-eye">Hyper complex, not running</div><div class="ad-nm">'+esc(f.nm)+'</div>'
  +'<div class="ad-sub">Held at the '+esc(f.b==='3rd Eye'?'3rd eye':String(f.b).toLowerCase())+'</div>'
  +'<div class="pm-eye">What it is</div><p class="ad-p">'+esc(cap(f.d))+'.</p>'
  +'<div class="pm-eye">What it would take</div><p class="ad-p">It forms when two complexes of this '
  +'family run at once, or one runs hard. Yours are not carrying enough for it to form.</p>'
  +kbHcxBlock(f.nm)
  +(feeds.length?'<div class="pm-eye">Fed by '+feeds.length+' saboteurs</div><p class="ad-p">'
   +feeds.map(function(s){return esc(s.nm);}).join(', ')+'.</p>':'');
 rdShell(h);}

/* A COMPLEX, FROM THE CATALOG, round GRAPH1. CXROSTER/CXCARD
   (engine/data/cxcard.js) carry canon.json's 23 named complexes with real
   researched content and their real saboteur links, the exact gap the
   Hyper complexes deck's own commit named: "complex and super complex have
   no text field in the data model." Unlike runHcxDrill, there is no live
   branch to check first: compute()'s own complex nodes are named by their
   two saboteurs joined ("Controller + Judge") and never match one of these
   23 stable names, so a complex from this deck is always read from the
   catalog, never from a reading. "Fed by" lists its real saboteurs the same
   plain way runHcxDrill lists a family's, not as doors into their own
   drills: that is the one thing this file does not yet do, named rather
   than built quietly, since runHcxDrill set the precedent of a plain list
   first and a door is a separate, later call. */
function runCxDrill(c){
 if(!c)return;
 var sabs=(c.sab||[]);
 var h='<div class="pm-eye">Complex</div><div class="ad-nm">'+esc(c.nm)+'</div>'
  +'<div class="ad-sub">Built from '+esc(chAnd(sabs))+'</div>'
  +kbCxBlock(c.nm)
  +(sabs.length?'<div class="pm-eye">Fed by '+sabs.length+' saboteur'+(sabs.length===1?'':'s')+'</div>'
   +'<p class="ad-p">'+esc(sabs.join(', '))+'.</p>':'');
 rdShell(h);}

/* THE DOMAIN, read clear and read distorted. The book prints both readings
   for all nineteen. Four are under a different name in the engine, and the
   drill says both rather than picking one, because that ruling is not mine.

   SPLIT IN TWO, 14 November, round SV22 finally landed. His words, 5
   November, never built until tonight: "that little area right there is a
   summary. When I look further down where it says selection or it says
   dissolution, that is the actual summary. So that field needs to be moved
   into the insight field." domReadHtml is the pure markup, with no side
   effect on the rail, so the Insight summary box (ui/ui.js, the #person
   writer) can print the same card this drill opens, read off the same two
   tables, rather than a second, composed version of it. runDomDrill is
   unchanged in what it does: rdShell(domReadHtml(d)).

   FOUR DOMAINS ARE A DIFFERENT KEY IN DOMDEF, 4 November. DOMAINS[] still
   names Descent, Connection, Exchange and Restoration; DOMDEF is keyed by
   the codex name KB_RENAME points each one to (sacrifice, love,
   communication, healing), never by the old one. The lookup above found
   def undefined for exactly these four and fell to the one line "what it
   is" fallback, so the book's own clear/distorted text never printed for
   them. def now also tries DOMDEF under the renamed key. */
function domReadHtml(d){
 var k=KB_KEY(d.nm), alt=KB_RENAME[k], def=DOMDEF[k]||(alt&&DOMDEF[KB_KEY(alt)]);
 var h='<div class="pm-eye">Blueprint domain</div>'
  +'<div class="ad-nm">'+esc(d.nm)+'</div>'
  +'<div class="ad-sub">'+esc(d.r)+' cluster'+(alt?', called '+esc(alt)+' in the book':'')+'</div>';
 if(def){
  h+='<div class="pm-eye">Read clear</div><p class="ad-p">'+esc(def.c)+'</p>'
   +'<div class="pm-eye">Read distorted</div><p class="ad-p">'+esc(def.x)+'</p>';}
 else h+='<div class="pm-eye">What it is</div><p class="ad-p">'+esc(d.d||'')+'</p>';
 return h;}
function runDomDrill(d){insDoor('dom',d&&d.nm);rdShell(domReadHtml(d));}

/* THE ARCHETYPE AND THE MASK, one drill each, for Knowledge and the Field.

   Reported by the owner on the shipped Field, 26 September (DY): "I click on
   Ideological, I get nothing in the information panel. I click on Magician,
   I get nothing." Reproduced on all three pictures: a press on a mask ran
   render() and nothing else, and a press on an archetype or a domain changed
   the selection, or on a worked example refused to, and opened nothing. The
   drills existed, but only Knowledge called them, inline, so the Field had
   no door to them. They are lifted out here unchanged, and the Field adds
   where this person sits, read off the same compute() the wheel draws from. */
function runArchDrill(a){
 if(!a)return;
 insDoor('arch',a.nm);
 var j=ARCH.indexOf(a), r=compute(), at=archMine().indexOf(j);
 /* THE SENTENCE WAS ON FILE AND NOT PRINTED. ARCH carries two lines for each
    of the twelve, v, the four words the Knowledge row shows under the name,
    and d, the sentence that says what the archetype does. This printed v
    again under "What it is" and never d, so pressing Warrior answered with
    the words already on the row. Both now, the row's words first. */
 var said=[a.v?a.v.charAt(0).toUpperCase()+a.v.slice(1)+'.':'',a.d||''].filter(Boolean).join(' ');
 var h='<div class="pm-eye">Archetype</div><div class="ad-nm">'+esc(a.nm)+'</div>'
  +'<div class="ad-sub">how the blueprint expresses</div>'
  +(said?'<div class="pm-eye">What it is</div><p class="ad-p">'+esc(said)+'</p>':kbGap());
 if(!r.unread&&j>=0&&r.aff)
  /* HOW FULLY IT IS EXPRESSED, ruled 16 October, his words: "the archetypes
     themselves should be 100%. The limiting beliefs are going to drag it
     down." Affinity, the soul map's lean, still orders the twelve and is
     printed nowhere (engine/archexpr.js). */
  h+='<div class="pm-eye">Where you sit</div><p class="ad-p">Expressed <b>'
   +fmtPct('archetype',archExpr(j))+'</b>. Charge held at its point pulls it down, and a release lifts it.'
   +(at===0?' Set as your primary.':at>0?' Set as one of yours.':'')+'</p>';
 rdShell(h);}
function runMaskDrill(m){
 if(!m)return;
 insDoor('mask',m.nm);
 var b=m.b||m.bands||[], seats=b.join(' and ');
 /* EVERY MASK ANSWERED WITH THE SAME PARAGRAPH. It is about what a mask is
    in general, and it was the whole of "What it is" for all five, so Child
    and Ideological read the same. MASKS carries v, each mask's own line, the
    one the Knowledge row prints under its name. It leads now, and the
    general paragraph keeps its words under a label that says it is general. */
 var own=m.v?m.v.charAt(0).toUpperCase()+m.v.slice(1)+'.':'';
 var h='<div class="pm-eye">Mask</div><div class="ad-nm">'+esc(maskSay(m.nm))+'</div>'
  +'<div class="ad-sub">worn over the '+esc(seats)+'</div>'
  +(own?'<div class="pm-eye">What it is</div><p class="ad-p">'+esc(own)+'</p>':kbGap())
  +actHtml(actOfMask(m.nm))
  +'<div class="pm-eye">What a mask is</div><p class="ad-p">'
  +'A mask is not a fault and it is not a stage you failed to leave. It is a '
  +'shape held in front of the points it covers, and it costs what holding it '
  +'costs. This one sits over the '+esc(seats)+'. Its charge is '
  +'read from the story, never from a question about your age.</p>';
 var r=compute(), ring=(r.maskRing||[]).filter(function(x){return x.nm===m.nm;})[0];
 var hot=W.filter(function(n){return b.indexOf(n.b)>=0&&n.sq>=4;})
  .sort(function(x,y){return y.sq-x.sq;});
 if(!r.unread&&ring){
  h+='<div class="pm-eye">Where you sit</div><p class="ad-p">Load <b>'+fmtPct('weight',ring.w)
   +'</b>, the mean charge on the addresses under it.</p>';
  if(hot.length)h+='<div class="pm-eye">Held here</div><div class="ad-rows">'
   +hot.slice(0,6).map(addrRow).join('')+'</div>';}
 rdShell(h);}

/* THE SABOTEUR CARD, SAID AS WHAT HAPPENS. Round SB, ruled: "that's good
   copy... let's integrate this across the system, wire it all in."

   This printed SABDEF straight, What it is, When it fires, What it says, The
   interrupt, and the first field was a clinical definition read to the person
   it describes: "Hypervigilance at the level of outcomes. The foundation of
   the Type A pattern." The facts were right and the stance was a case note.
   The card now opens on the situation and the behaviour, from SABCARD in
   engine/data/sabcard.js, which is composed from SABDEF's own trigger and
   definition and carries no fact SABDEF does not. The sentence is still
   SABDEF.q, verbatim, and the interrupt is the same move said as notice,
   separate, choose. A row SABCARD does not carry falls back to the SABDEF
   field it was composed from, so a gap prints the old copy and never nothing;
   tests/engine.js fails before that can ship.

   CONNECTED IS ONLY WHAT SAB_LIB KNOWS. Thirteen of the 33 had fetters and a
   family in the engine and the other twenty were left unnamed on purpose,
   because a card that drew three addresses for Martyr would have been a
   guess. On 22 October the library was filled from each saboteur's own words
   and its own canon charges, with the grounding written beside every row in
   engine/data/nodes.js, and the one row that could not be grounded, Innocent,
   was left out by name. A saboteur with no row still prints the gap as a gap,
   never a guess. The family
   prints d and never sub: sub is a diagnostic name, and engine/data/nodes.js
   records the day a person was handed "depression, BPD and anxiety" about
   themselves as a subtitle. */
/* THE ONE THING TO DO INSTEAD, on every drill that names a pattern
   (engine/acts.js). Nothing where no act is named. */
function actHtml(a){return a?'<div class="pm-eye">Do this instead</div><p class="ad-p"><b>'+esc(a.t)+'</b></p>':'';}
function kbSabBlock(nm){
 /* an inferred saboteur has no entry in the book and cannot have one, since
    the book names 33 and these are built from a seat and a child emotion
    (UNNAMED, engine/core.js). It printed the gap on all thirteen; each now
    has one line composed from that pair (INFER_SAY, engine/data/kbsay.js),
    marked as Source AI's because it is not the book's. kbSaid keeps it to
    the wisdom school, where the gap was, and a name with no line still
    prints the gap. No kbSabLinked here: it reads SAB_LIB, which holds no
    inferred one, and would say the body map is missing for a pattern whose
    addresses the card already lists under Made of. */
 var def=SABDEF[KB_KEY(nm)];
 var act=actHtml(actOfSab(String(nm).replace(/ overshot$/,'')));
 if(!def)return (INFER_SAY.hasOwnProperty(nm)?kbSaid(INFER_SAY[nm],true):kbGap())+act;
 var c=(typeof SABCARD!=='undefined'&&SABCARD[KB_KEY(nm)])||{};
 var h=c.h||def.d, n=c.n||def.i;
 return (h?'<div class="pm-eye">What happens</div><p class="ad-p">'+esc(h)+'</p>':'')
  +(def.q?'<div class="pm-eye">The sentence it runs</div><p class="ad-q">“'+esc(def.q)+'”</p>':'')
  +(c.a?'<div class="pm-eye">What becomes available</div><p class="ad-p">'+esc(c.a)+'</p>':'')
  +act
  +(n?'<div class="pm-eye">Next move</div><p class="ad-p">'+esc(n)+'</p>':'')
  +kbSabLinked(nm);}
/* the quiet part of the card. Looked up by name in SAB_LIB, never by
   position, and each address by its id through BY. */
function kbSabLinked(nm){
 var lib=SAB_LIB.filter(function(s){return s.nm===nm;})[0];
 if(!lib)return '<div class="ad-gap"><div class="pm-eye">Connected</div><p class="ad-sub">'
  +'The charge this pattern runs on is known. Where it sits in the body is not mapped '
  +'yet, so no place is shown here. The gap stays open, and it is never filled in with a guess.</p></div>';
 var fam=HCX_LIB.filter(function(f){return f.nm===lib.hcx;})[0];
 var seat=function(b){return b==='3rd Eye'?'3rd eye':String(b).toLowerCase();};
 return '<div class="ad-con"><div class="pm-eye">Connected</div>'
  +lib.nids.map(function(i){return BY[i];}).filter(Boolean).map(function(x){
   return '<p class="ad-sub"><b>'+esc(x.k)+'</b>, at the '+esc(seat(x.b))
    +(x.n?', in the '+esc(String(x.n).toLowerCase()):'')+'.</p>';}).join('')
  +(fam?'<p class="ad-sub">It belongs to the <b>'+esc(fam.nm)+'</b> family: '+esc(fam.d)+'.</p>':'')
  +'</div>';}

/* THE HYPER COMPLEX CARD. Round HC. A hyper complex's family line, HCX_LIB's
   own d, was the one thing a person was ever shown, and only on hover: the
   drill a click opens had nothing of its own. HCXCARD in
   engine/data/hcxcard.js carries what was already researched and written for
   each of the six and never read by this drill. Looked up by name, never by
   position, the same KB_KEY every other card in this file is keyed by. An
   overshoot family (Grandiosity run past the point it helps, read off
   FAM_POLE) is not one of the six and has no row here, so it prints nothing
   rather than a guess, the same rule kbSabLinked holds for an address nobody
   has mapped. */
function kbHcxBlock(nm){
 var c=(typeof HCXCARD!=='undefined'&&HCXCARD[KB_KEY(nm)])||null; if(!c)return '';
 return '<div class="pm-eye">What happens</div><p class="ad-p">'
   +esc(c.triggerMechanism)+' '+esc(c.behavior)+'</p>'
  +'<div class="pm-eye">What you might recognise</div><p class="ad-p">'+esc(c.livedExample)+'</p>'
  +'<div class="pm-eye">What it costs</div><p class="ad-p">'+esc(c.impact)+'</p>'
  +'<div class="pm-eye">What becomes available</div><p class="ad-p"><b>'+esc(c.inverseName)
   +'.</b> '+esc(c.inverseDefinition)+'</p>'
  +actHtml(actOfHyper(nm))
  +'<div class="pm-eye">Next move</div><p class="ad-p">'+esc(c.practice)+'</p>';}

/* THE COMPLEX CARD, from CXCARD (engine/data/cxcard.js), the same shape
   kbHcxBlock already reads one rung up, plus one block kbHcxBlock has no
   need of: HCX_LIB already prints its own one-line d on hover everywhere a
   hyper complex appears, so kbHcxBlock opens straight on what it does. A
   complex has no such line anywhere else on the product today, so this
   opens on CXCARD's own def first, under the same "What it is" eyebrow
   every other definition on this page opens on. Looked up by name, never
   by position, the rule every card in this file already keeps. */
function kbCxBlock(nm){
 var c=(typeof CXCARD!=='undefined'&&CXCARD[KB_KEY(nm)])||null; if(!c)return '';
 return '<div class="pm-eye">What it is</div><p class="ad-p">'+esc(c.def)+'</p>'
  +'<div class="pm-eye">What happens</div><p class="ad-p">'
   +esc(c.triggerMechanism)+' '+esc(c.behavior)+'</p>'
  +'<div class="pm-eye">What you might recognise</div><p class="ad-p">'+esc(c.livedExample)+'</p>'
  +'<div class="pm-eye">What it costs</div><p class="ad-p">'+esc(c.impact)+'</p>'
  +'<div class="pm-eye">What becomes available</div><p class="ad-p"><b>'+esc(c.inverseName)
   +'.</b> '+esc(c.inverseDefinition)+'</p>'
  +actHtml(actOfPattern({kind:'cx',nm:nm}))
  +'<div class="pm-eye">Next move</div><p class="ad-p">'+esc(c.practice)+'</p>';}

/* WHAT A THING WITH NO TEXT SAYS, IN THE WISDOM SCHOOL AND ONLY THERE.
   Content Alpha, 23 October: everything has a record, and where there is no
   record the page says so rather than padding. The 19 October restore's rule
   is kept: a person who came to Knowledge to ask what a thing means is told
   there is no meaning on file, and a surface that never promised a meaning
   (the Field's rail, Analytics, the Body page) prints nothing. kbAnsOn is
   ui/knowledge.js's: true only while an answer is open on that page. The
   wording is the house's for a missing record, ui/summary.js. */
var KB_NOTE='No meaning on file yet.';
function kbGap(){
 return (typeof kbAnsOn==='function'&&kbAnsOn())
  ?'<div class="pm-eye">What it is</div><p class="ad-p">'+KB_NOTE+'</p>':'';}
/* WHAT IT IS, WHERE THE GAP STOOD, round LY. The same place and the same rule
   as kbGap: only while a wisdom school answer is open, and the gap itself
   when t is empty, so a row with nothing on file is never padded. composed
   says the line is Source AI's and not the book's, and then it wears the one
   mark and the src-ai treatment, never the icon alone (the 15 November
   ruling, srcMark in ui/storyui.js). Its tip says what this line was written
   from: the house tip says "from your words and your reading", and a
   definition of Scarcity is written from neither, so printing that tip here
   would be the mark telling a person something false about itself. */
var KB_SAID_TIP='SeaQ wrote this line from what the instrument holds about this one thing. It is not quoted from the book.';
function kbSaid(t,composed){
 if(!(typeof kbAnsOn==='function'&&kbAnsOn()))return '';
 if(!t)return kbGap();
 /* a composed definition through the one door, Stage 5, as a definition;
    a held one leaves the gap, the same as nothing on file */
 if(composed)t=illPlain(t);
 if(composed&&!(typeof srcLineOk==='function'&&srcLineOk(t,{kind:'define'})))return kbGap();
 return '<div class="pm-eye">What it is</div>'
  +(composed&&typeof srcMark==='function'
   ?'<p class="ad-p src-ai">'+srcMark(KB_SAID_TIP)+'<span class="src-ai-t">'+esc(t)+'</span></p>'
   :'<p class="ad-p">'+esc(t)+'</p>');}
/* THE BOOK'S OWN ENTRY FOR A CHILD EMOTION, only where the book and CHILD
   name the same opposite. HARM's emotion rows are titled "Shame · Worth", so
   the two agree when the title is exactly the emotion and CHILD's own opp.
   Read, not listed: on 20 November that was Shame and Disgust, and on 21
   November CHILD moved to the book's opposite for Fear, Anger, Apathy and
   Sad, so it is six, with no change here. Shock, Surprise and Anticipation
   have no pole in the book, so for those this returns ''. */
/* THE NAMED FORMS OF A CHILD EMOTION THAT IS NOT A SIMPLE PAIR, CHILD's
   `sub` (engine/data/canon.js), his 21 November ruling. Only in the Wisdom
   school, where the whole card shows, and only for a row that carries them.
   Each form names its valence in words beside it (CHILD_VAL), because a
   label never stands alone. Excitement and Anxious are his; the other four
   are the team's, so the lines wear the Source AI mark the way ADDR_SAY's
   composed lines do, and the mark is unpacked on hover by its own tip. */
function childSubHtml(c){
 if(!(c&&c.sub&&c.sub.length)||!(typeof kbAnsOn==='function'&&kbAnsOn()))return '';
 var mark=typeof srcMark==='function'?srcMark(KB_SAID_TIP):'';
 return '<div class="pm-eye">Two forms it runs as</div>'
  +c.sub.map(function(f){
   if(!(typeof srcLineOk==='function'&&srcLineOk(f.nm+', '+(CHILD_VAL[f.val]||'')+' '+f.d,{kind:'define'})))return '';
   return '<p class="ad-p src-ai">'+mark+'<span class="src-ai-t"><b>'+esc(f.nm)+'</b>, '
    +esc((CHILD_VAL[f.val]||'').charAt(0).toLowerCase()+(CHILD_VAL[f.val]||'').slice(1))
    +' '+esc(f.d)+'</span></p>';}).join('');}
function childBookSays(c){
 if(!c||!c.opp)return '';
 var want=c.nm+' · '+c.opp;
 for(var i=0;i<HARM.length;i++)if(HARM[i].a==='emotion'&&HARM[i].t===want)return HARM[i].d||'';
 return '';}
/* the meaning of one of the 21 laws, read off the universal law of the same
   name. SI and HARM's spirit axis are one set by name (kbRowsOf builds the
   Moral Integrity deck by walking one into the other), so the text is held
   once, in engine/data/kb.js, and never copied here. '' when none is on file. */
function lawMeaning(nm){
 for(var i=0;i<HARM.length;i++)if(HARM[i].a==='spirit'&&HARM[i].t===nm)return HARM[i].d||'';
 return '';}
function runKbDrill(eyebrow,title,sub,body){
 rdShell('<div class="pm-eye">'+esc(eyebrow)+'</div><div class="ad-nm">'+esc(title)+'</div>'
  +(sub?'<div class="ad-sub">'+esc(sub)+'</div>':'')
  +(body?'<div class="pm-eye">What it is</div><p class="ad-p">'+esc(body)+'</p>':''));}

/* ============================================================
   THE TWO ENDS OF THE COMPASS.

   The cone points up toward twelve coherent expressions of eight
   human qualities, and down toward the inversion of the same eight.
   Same energy, opposite direction, and the person reading is
   somewhere between them on every axis.

   Rendered as behaviours and never as figures. Nobody meets Lucifer.
   A person runs pride as false light, and the name is what four
   thousand years of people called that behaviour when they saw it.
   That is the only reason the names earn their place: they carry
   the historical footprint, and the echo is in the room today.
   ============================================================ */
/* A POLE, PHRASE BY PHRASE. Round PO, UNPACK EVERY SYMBOL. The codex's line for
   a pole is a run of short phrases and each one is a claim: "Love generated
   from within", "No transaction". Each is printed as the phrase, then what it
   means, in one paragraph, from POLE_MEANS in engine/data/compass.js. The
   phrase is the codex's own words and the meaning is beside it, so nothing is
   left for the person to assume. */
function poleMeansHtml(m,end){
 return compassPoleLines(m,end).map(function(x){
  return '<p class="ad-p un-pair"><b>'+esc(x[0])+'</b>'+(x[1]?' '+esc(x[1]):'')+'</p>';}).join('');}
/* ONE TEACHER, OR ONE INVERSION. Clicking a name on the compass did nothing,
   because the figure had no hit testing at all: sixteen names were drawn as
   though they were buttons and were not.

   Named as behaviours, on the owner's standing ruling. Nothing here treats a
   teacher or a demon as an entity. Each is one end of one axis and what the
   reading says is how far along that axis this person currently sits. */
function runTeacherDrill(m,end){
 if(!m)return;
 /* THE BEHAVIOUR COMPLEX FIRST, round PL J14. The panel is the pole as a pair
    of behaviours with starter rituals, from engine/data/teachers_recipes.js.
    The body below it is what the drill said before, kept for a pole the table
    does not carry, which tests/engine.js says is none on the Compass. */
 var cx=(typeof ritComplexHtml==='function')?ritComplexHtml(m.k):'';
 if(cx){rdShell(cx); ritComplexWire(function(){runTeacherDrill(m,end);}); return;}
 var up=(end!=='dn'), r=compute();
 var nm=up?m.up:m.dn, d=up?m.upd:m.dnd, ic=up?m.ic:m.dic;
 var other=up?m.dn:m.up, od=up?m.dnd:m.upd;
 /* THE SEAT IS FOUND BY ITS ENGINE BAND, NOT BY ITS PRINTED NAME. FLOWSEAT
    prints the third eye as Brow while MIRROR names its seat 3rd Eye, so a
    lookup by name found nothing for that one seat and the Buddha axis read
    nought load for every person. K2B maps the flow key to the band. */
 var load=(typeof flSeats==='function')
  ?(flSeats().filter(function(x){return K2B[x.p.k]===m.seat;})[0]||{load:0}).load:0;
 var ig=(typeof bandIg==='function')?bandIg(m.seat):0;
 /* WHERE THE PERSON SITS IS THE ONE READER THE COMPASS USES. This passed
    mirrorAt the flow's load, a fraction of one over the seat's hot addresses,
    where mirrorAt takes the mean charge of all of them out of ten, so the
    same axis printed two different numbers (95 of 120 readings differed, by
    up to 38). coneMirPos is the arithmetic the mirror drill and the Compass
    panel already share. */
 var at=(typeof coneMirPos==='function')?coneMirPos(m):null;
 var h='<div class="pm-eye">'+esc(m.q)+(up?', at the crown':', at the floor')+'</div>'
  +'<div class="ad-nm">'+(ic?'<svg class="ad-ic" viewBox="0 0 24 24" aria-hidden="true">'
    +'<path d="'+ic+'"/></svg>':'')+esc(nm)+'</div>'
  +'<div class="ad-sub">'+esc(m.seat)+' \u00b7 '
  +(up?'the quality running clean':'the same quality, inverted')+'</div>'
  +'<div class="pm-eye">What this is</div>'+poleMeansHtml(m,up?'up':'dn')
  +'<div class="pm-eye">The other end, '+esc(other)+'</div>'+poleMeansHtml(m,up?'dn':'up')
  +'<div class="pm-eye">Where you sit</div><p class="ad-p">'
  +(r.unread
    ?'Nothing has been entered yet, so this axis has no reading. It is still the axis.'
    :'The '+esc(String(m.seat).toLowerCase())
     +(fmtPct('seatload',load)!==PCT_DASH?' is carrying <b>'+fmtPct('seatload',load)+'</b> and its integrity reads <b>'
      :' has nothing held, and its integrity reads <b>')+fmtPct('integrity',ig)
     +'</b>.'+(at?' That puts you at <b>'+esc(at)+'</b> on this axis.':''))
  +'</p>'
  +'<div class="pm-eye">The question that separates them</div>'
  +'<p class="ad-p">'+esc(m.ask||'')+'</p>'
  +'<p class="ad-p">Neither of these is a being. Both are behaviours, and they '
  +'are the same behaviour at two settings.</p>'
  /* ROUND KQ, the rituals of becoming: the coherent pole carries the ritual
     that moves toward it. The inversion carries none. */
  +(up&&typeof ritTeachHtml==='function'?ritTeachHtml(m.k):'');
 rdShell(h);
 if(up&&typeof ritTeachWire==='function')ritTeachWire(function(){runTeacherDrill(m,end);});}
/* ONE OF THE FIVE PATHS. Their badges on the needle had a name on hover and
   nothing on a press. Jesus on the path of the body and Buddha on the path of
   awareness are their mirror axes, read off MIRROR by PATHS itself, so a
   press on either opens that axis's own drill rather than a second copy of
   it. Krishna, Rama and Lao Tzu stand on no axis and get this one. */
function runPathDrill(p){
 if(!p)return;
 var cx=(typeof ritComplexHtml==='function')?ritComplexHtml(p.k):'';
 if(cx){rdShell(cx); ritComplexWire(function(){runPathDrill(p);}); return;}
 for(var i=0;i<MIRROR.length;i++)
  if(MIRROR[i].up===p.up&&MIRROR[i].upd===p.upd){runTeacherDrill(MIRROR[i],'up');return;}
 var h='<div class="pm-eye">One of the five paths</div>'
  +'<div class="ad-nm">'+(p.ic?'<svg class="ad-ic" viewBox="0 0 24 24" aria-hidden="true">'
    +'<path d="'+p.ic+'"/></svg>':'')+esc(p.up)+'</div>'
  +'<div class="ad-sub">the path of '+esc(p.q)+'</div>'
  +'<div class="pm-eye">What this is</div>'+poleMeansHtml(p,'up')
  +'<div class="pm-eye">The other end, '+esc(p.dn)+'</div>'+poleMeansHtml(p,'dn')
  +(typeof ritTeachHtml==='function'?ritTeachHtml(p.k):'');
 rdShell(h);
 if(typeof ritTeachWire==='function')ritTeachWire(function(){runPathDrill(p);});}
/* AKHENATEN, ZOROASTER AND CONFUCIUS, round RB. They stand on no axis and are
   not paths (HOME_POLES in engine/data/compass.js), so a press on one of their
   names opens their behaviour panel, the same one every other teacher opens.
   The codex gives them no line, so when the table has no row for one the
   panel says the names and what is missing, and writes no line of its own. */
function runHomePoleDrill(p){
 if(!p)return;
 var cx=(typeof ritComplexHtml==='function')?ritComplexHtml(p.k):'';
 if(cx){rdShell(cx); ritComplexWire(function(){runHomePoleDrill(p);}); return;}
 rdShell('<div class="pm-eye">'+esc(p.q)+'</div>'
  +'<div class="ad-nm">'+(p.ic?'<svg class="ad-ic" viewBox="0 0 24 24" aria-hidden="true">'
    +'<path d="'+p.ic+'"/></svg>':'')+esc(p.up)+'</div>'
  +'<div class="ad-sub">opposite '+esc(p.dn)+'</div>'
  +'<p class="ad-p">No behaviours are written for this teacher yet.</p>');}
function runPoleDrill(end){
 insDoor('pole',end==='dn'?'The downward cone':'The upward cone');
 var up=(end!=='dn'), r=compute();
 var h='<div class="pm-eye">'+(up?'The upward cone':'The downward cone')+'</div>'
  +'<div class="ad-nm">'+(up?'Eight qualities at full expression':'The same eight, inverted')+'</div>'
  +'<p class="ad-p">'+(up
    ?'Each of the twelve is the maximum coherent expression of one human quality, at one moment when it was most needed. They are coordinates, not a summit. Nothing here is a person to become.'
    :'The same quality at maximum inversion. Same energy, opposite direction. These are behaviours, not entities, and they are named because the names have survived: the patterns are still running.')
  +'</p>';
 /* where this person sits on each axis, read rather than asked */
 h+='<div class="pm-eye">Where you sit on each</div><div class="ad-rows">';
 var seatRowsNow=compute().seats;
 MIRROR.forEach(function(m){
  var row=seatRowsNow.filter(function(s){return s.seat===m.seat;})[0];
  var pos=compassAt(row); if(pos==null)pos=50;
  var c=seatCol(m.seat);
  h+='<button type="button" class="ad-r" data-mirror="'+m.k+'" title="'+esc(m.ask)+'">'
   +cr(m.seat,pos,{size:'xs',raw:fmtPct('axis',pos),hot:false})
   +'<span class="ad-wrapnm">'+esc(up?m.up:m.dn)+'</span>'
   +'<em style="color:'+c+'">'+esc(m.q.toLowerCase())+'</em></button>';});
 h+='</div>';
 if(up){
  /* AND IT IS WRITTEN IN SENTENCE CASE. Title case was typed into this one
     string by hand, so it printed "The Eleven, And Where Each One Stood" and
     would have gone on doing it with the transform turned off. The source is
     sentence case everywhere and the sheet does the capitalising. */
  h+='<div class="pm-eye">'+NUMWORD(MASTERS.length)+', and where each one stood'
   +'</div><div class="ad-rows">';
  /* IF IT HAS A NAME IT HAS AN ICON. Ruled: "every figure gets an icon. Rumi,
     Buddha, Geryon, Moloch, all of them. Today they are names with marks on
     some and nothing on others." The sixteen mirror poles had theirs; these
     three lists were the ones with nothing. Names that appear on both reuse
     the mirror icon rather than getting a second drawing. */
  MASTERS.forEach(function(x){
   h+='<div class="ad-r static" title="'+esc(x.d)+'">'
    +'<span class="ad-k">'+adGl(x.ic)+esc(x.word||x.nm)+'</span>'
    /* the quality he stood for, unless it is the same word the row already
       printed: "Discipline  discipline" read as a stutter */
    +((x.word||'').toLowerCase()===x.was.toLowerCase()?'':'<span class="ad-v">'+esc(x.was.toLowerCase())+'</span>')
    +'</div>';});
  /* THE COUNT IS READ, NEVER TYPED. This heading said "the twelve" while the
     list under it held eleven, from the moment Eckhart came out on a ruling.
     Three gates in this repository have already failed on a number somebody
     typed into a label and the product then grew past. */
  h+='</div><p class="ad-p">They appeared at moments of maximum collective decoherence. '
   +'That is the law of rhythm running at the scale of a civilisation rather than a person.</p>';
 } else {
  /* malignancy, not the outward share. See the note on darkRead: the two are
     different measurements and passing the second one meant this read false
     for every person in the roster, the heaviest case included. */
  /* NEITHER IS READ WHILE CQ IS STILL FILLING. CQ 0 with no law answered
     lit the deepest of the nine circles for somebody who had only not done
     the intake, and a null malignancy divided to 0 rather than to unread.

     AND THE DEPTH IS READ OFF EXPRESSION, NOT CQ, because this is where the
     clinician referral lives. The descent is decoherence, which is load, and
     since 25 September CQ is the laws alone and cannot see load at all:
     Gordon, the heaviest case in the roster with 22 addresses near
     paralysis, went from CQ 0.8 to 17.5 and the referral at under 11 went
     dark for him. Expression is CQ with the shadow's pull taken off, 7.9 for
     him, so the referral reaches the person it was written for. Whether the
     tier word names CQ or expression is the owner's open question 1; a
     safety referral is not a label, so it does not wait on that. */
  /* THE STEP IS READ OFF THE CHAIN AS THE PLAN SEES IT, 26 October. This
     drill reads compute() whole, and a tied step (Sociopathy, Psychopathy)
     lit from a rung the plan hides would show the rung through the side
     door. sightR empties the hidden rungs and the step falls back to depth. */
  var dk=darkRead(r.malig===null?null:r.malig/100,r.EX,typeof sightR==='function'?sightR(r):r),
   circ=r.complete?circleAt(r.CQ):null;
  h+='<div class="pm-eye">The four modes at the floor</div><div class="ad-rows">';
  BLUEPRINT.forEach(function(x){
   h+='<div class="ad-r static" title="'+esc(x.d)+'"><span class="ad-k">'
    +adGl(x.ic)+esc(x.nm)+'</span></div>';});
  h+='</div>';
  h+='<div class="pm-eye">The descent, nine depths</div><div class="ad-rows">';
  CIRCLES.forEach(function(c){
   var here=circ&&circ.c===c.c;
   /* A GOVERNOR THAT IS THE DEPTH'S OWN NAME IS NOT PRINTED TWICE. Fraud and
      Violence are both the circle and the behaviour that governs it now (17
      November, the governors are behaviour words), so the row read "Fraud
      Fraud". The mark stays on the right, where the eye looks for it. */
   h+='<div class="ad-r static'+(here?' on':'')+'" title="'+esc(c.p+' '+c.at+'.')+'">'
    +'<span class="ad-k">'+esc(c.nm)+'</span>'
    +'<span class="ad-v">'+adGl(c.ic)+(c.by===c.nm?'':esc(c.by))+'</span></div>';});
  h+='</div>';
  h+='<p class="ad-p">Read as a taxonomy rather than a poem. Each depth is a behaviour at a '
   +'specific compression, and the floor is stasis rather than power: no flow, no movement, '
   +'nothing completing anywhere. The pit is a downward triangle and the frozen figure at the '
   +'point of it is expressing every depth above it outward at once.</p>';
  /* THE FOUR CORNERS. Two axes, and the fourth corner is the one this
     material has got wrong for a thousand years. Chaos is not malice. */
  h+='<div class="pm-eye">Organised or chaotic, benign or malignant</div>'
   +'<div class="ad-rows">'+GOVERN.map(function(gv){
     var on=r.gov&&r.gov.nm===gv.nm;
     return '<div class="ad-r static'+(on?' on':'')+'" title="'+esc(gv.d)+'">'
      +'<span class="ad-k">'+esc(gv.nm)+'</span>'
      +'<span class="ad-v">'+(gv.org?'organised':'chaotic')+', '
      +(gv.mal?'malignant':'benign')+'</span></div>';}).join('')+'</div>'
   /* NAMES A PATTERN, NEVER A PERSON. The corner describes the shape of what
      is firing. With nothing firing there is no shape and the surface says
      that rather than defaulting a quiet field to the top corner. */
   +'<p class="ad-p">Two measurements, not one twice. <b>Shape</b> is where what is running '
   +'points, at other people or at the person carrying it. <b>Control</b> is whether the will '
   +'is directing or the drag is. '
   +(r.gov
     ?('What is running here reads <b>'+esc(r.gov.nm.replace(/^The /,''))+'</b>: shape '
       +fmtPct('shape',r.outward)+', control '+fmtPct('control',r.organized||0)+'.')
     :'Nothing is firing that points either way, so there is no shape to read here.')
   +'</p>'
   +'<p class="ad-p">The devil is the ordinary case, not a rare one: resistance dominating, '
   +'aimed outward, and compounded into structure. It starts small, gets conditioned, and '
   +'becomes who we are. A demon is the same harm before it has compounded. Turned inward is '
   +'the same conditioning with the person carrying it as the target, and it has no figure '
   +'because history named outward harm and never named this. Loose charge aimed at nobody is '
   +'the storm, and calling that a demon is the oldest mistake in this material. Angel is not '
   +'a fifth shape. It is what is left when nothing is running.</p>';
  /* THE DARK READ. Only when both conditions hold, once, with the referral. */
  if(dk.dark){
   h+='<div class="pm-eye">Both at once</div><p class="ad-p">'+esc(dk.say)+'</p>'
    +'<div class="ad-rows">'+DESCENT.map(function(d){
      return '<div class="ad-r static'+(dk.step&&dk.step.nm===d.nm?' on':'')
       +'" title="'+esc(d.d)+'"><span class="ad-k">'+esc(d.nm)+'</span>'
       +'<span class="ad-v">'+esc(d.kind)+'</span></div>';}).join('')+'</div>';
   if(dk.refer)h+='<p class="ad-p"><b>'+esc(DESCENT_REFER)+'</b></p>';
   /* THE CASCADE, BEHIND THE SAME GATE AND AFTER THE REFERRAL. CASCADE sat in
      engine/data/compass.js as six named states that nothing drew. It is
      inside dk.dark and not beside it, so a field that is not malignant and
      decoherent at once is never shown it, and it comes after the referral so
      the clinician line is never pushed below a list. It is not gated on
      dk.refer as well: the six span early decoherence to full fragmentation,
      by their own table's heading, and the referral is the floor of that.

      NO ROW IS LIT. The descent's rows light the step darkRead chose; nothing
      in the engine reads which cascade state a field is in, so lighting one
      here would be a label the chain does not support. The row shape is the
      blueprint's, mark then name, the line on hover. */
   h+='<div class="pm-eye">The cascade, '+NUMWORD(CASCADE.length).replace(/^The /,'')+' states</div>'
    +'<p class="ad-p">From going through the motions to harm done on purpose. Each row names a behaviour.</p>'
    +'<div class="ad-rows">'+CASCADE.map(function(c){
      return '<div class="ad-r static" data-cascade="'+esc(c.nm)+'" title="'+esc(c.d)+'">'
       +'<span class="ad-k">'+adGl(c.ic)+esc(c.nm)+'</span></div>';}).join('')+'</div>';}
 }
 /* one row of doors, on BOTH ends of the cone, so the volume is reachable
    from the flat reading rather than only from a tab nobody has found. This
    sat inside the downward branch on its first write, so the upward roster
    had no way through to the thing it describes. */
 h+='<div class="ad-act">'
  +'<button class="btn pri" id="rdcone">Go to the compass</button>'
  +(up?'':'<button class="btn" id="rdsee">Start from a sentence</button>')
  +'</div>';
 rdShell(h);
 var cn=document.getElementById('rdcone');
 if(cn)cn.onclick=function(){rdClose();coneOpen();};
 var see=document.getElementById('rdsee');
 if(see)see.onclick=runRecogniseDrill;
 /* a row opens the axis, both poles and the question a practitioner asks */
 var host=document.getElementById('rdrill');
 if(host)host.querySelectorAll('[data-mirror]').forEach(function(b){
  b.onclick=function(){runMirrorDrill(b.getAttribute('data-mirror'));};});}

/* ============================================================
   THE ENTRY FRAMEWORK, WHICH IS THE OWNER'S OWN.

   "When I first started getting into my limiting beliefs I didn't
   have a framework, because I didn't think of myself as bad. So I
   started looking at the seven deadly sins, Dante's Inferno, and
   the psychological behaviour description of the Inferno as a
   layer."

   That is the discovery problem this product has, solved once
   already by the person who has it. Nobody ticks a box that says
   narcissist. Everybody recognises a sentence about themselves.
   Nine sentences, plain, first person, no diagnosis in any of
   them, and each one routes to a seat that already has addresses
   at it.
   ============================================================ */
function runRecogniseDrill(){
 var h='<div class="pm-eye">Where to start</div>'
  +'<div class="ad-nm">Nine sentences</div>'
  +'<p class="ad-p">None of these is a diagnosis and none of them is about being a bad '
  +'person. They are descriptions of things that run. Read them and notice which ones you '
  +'recognise. The one you would rather skip is usually the one.</p>'
  +'<div class="ad-rows">';
 CIRCLES.forEach(function(c){
  h+='<button type="button" class="ad-r" data-circ="'+c.c+'" title="'+esc(c.p)+'">'
   +'<span>'+esc(c.see)+'</span>'
   +'<em>'+esc(c.sin||c.nm)+'</em></button>';});
 h+='</div><p class="ad-p">Each one has a body address behind it, which is where the work '
  +'happens. The name on the right is what people called the pattern for eight hundred years '
  +'before anybody measured it. If none of them fits, start from your age.</p>'
  +'<div class="ad-act"><button class="btn" id="rdage">Try by age</button></div>';
 rdShell(h);
 var ag=document.getElementById('rdage'); if(ag)ag.onclick=runAgeDrill;
 var host=document.getElementById('rdrill');
 if(host)host.querySelectorAll('[data-circ]').forEach(function(b){
  b.onclick=function(){runCircleDrill(+b.getAttribute('data-circ'));};});}
/* ONE LABEL FOR ONE SLOT. The list of addresses belonging to whatever is on
   screen was called four things: "Addresses at this seat", "Its addresses",
   "The addresses there" and "Addresses here". One slot, four names, so a
   person re-parses the same row on every surface. It is "Addresses here"
   everywhere, and the held subset of it is "Held here".

   one depth, what it is, where it sits, and the way out of it */
function runCircleDrill(n){
 var c=CIRCLES.filter(function(x){return x.c===n;})[0]; if(!c)return;
 var seat=(c.at.match(/Crown|Sacral|Solar|Root|Third eye|Heart|Throat/i)||[''])[0];
 seat=seat?seat.replace(/^Third eye$/i,'3rd Eye'):'';
 seat=BANDS.indexOf(seat)>=0?seat:(BANDS.indexOf(seat.replace(/^\w/,function(m){return m.toUpperCase();}))>=0?seat:'');
 var h='<div class="pm-eye">Depth '+c.c+(c.sin?', '+esc(c.sin.toLowerCase()):'')+'</div>'
  +'<div class="ad-nm">'+esc(c.nm)+'</div>'
  +(c.by===c.nm?'':'<div class="ad-sub">'+esc(c.by)+'</div>')
  +'<div class="pm-eye">What you might recognise</div><p class="ad-p">'+esc(c.see)+'</p>'
  +'<div class="pm-eye">What it is</div><p class="ad-p">'+esc(c.p)+'</p>'
  +'<div class="pm-eye">Where it sits</div><p class="ad-p">'+esc(c.at)+'.</p>';
 if(seat){
  var grp=W.filter(function(x){return x.b===seat;}).sort(function(a,b){return b.sq-a.sq;}).slice(0,5);
  if(grp.length){
   h+='<div class="pm-eye">Addresses here</div><div class="ad-rows">'
    +grp.map(function(x){return addrRow(x);}).join('')+'</div>';}}
 h+='<p class="ad-p">The governor is a name for the pattern, not a person and not a thing '
  +'that exists. It is still recognisable because the pattern is still running.</p>';
 rdShell(h);}

/* ============================================================
   THE AVATAR, on screen.

   Two columns. Left is who you are becoming, right is the
   inversion of the same attribute in the person's own words. The
   right side goes to the resolver and comes back as a seat, and
   the seat has addresses with weight on them, which is what turns
   a value into something the release queue can aim at.

   The product never rules on whether an attribute is a real edge
   or a saboteur wearing a virtue. That is the owner's standing
   ruling and the monthly review exists because of it.
   ============================================================ */
/* ONE NAMED FIGURE'S ICON, AS MARKUP. currentColor, so it takes the colour of
   the row it sits in and can never disagree with the name beside it. Nothing
   when the figure has no icon, rather than an empty box. */
function adGl(d){
 if(!d)return '';
 return '<svg class="ad-gl" viewBox="0 0 24 24" aria-hidden="true">'
  +'<path d="'+d+'" fill="none" stroke="currentColor" stroke-width="1.7" '
  +'stroke-linecap="round" stroke-linejoin="round"/></svg>';}
/* A COUNT IN A HEADING IS WRITTEN OUT, AND IT IS READ RATHER THAN TYPED.
   "The twelve" sat above a list of eleven for as long as it took to notice,
   because the number was in the string. Sentence case headers spell a small
   number, which is the house style, so this spells it. */
const NUMWORDS=['Zero','One','Two','Three','Four','Five','Six','Seven','Eight',
 'Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen',
 'Seventeen','Eighteen','Nineteen','Twenty'];
function NUMWORD(n){
 return 'The '+((NUMWORDS[n]||String(n)).toLowerCase());}
function avOf(){ return (CURP&&CURP.avatar)||avatarBlank(); }
function avRows(){
 var av=avOf(), seatRowsNow=compute().seats;
 return (av.pairs||[]).map(function(pr){
  var seg=readSeat(pr.notbe);
  var load=0, ig=6;
  if(seg){var row=seatRowsNow.filter(function(s){return s.seat===seg;})[0];
   load=row?row.weight*10:0;
   /* honest, not bandIg's seeded six: a seat only partly answered no longer
      blends in a guess for the laws it hasn't got yet. 6 stays the fallback
      for the true nothing-answered case, same as it always read. */
   ig=row&&row.ig!=null?row.ig*10:6;}
  return {pair:pr, gap:seg?avatarGap(pr,seg,load,ig):null};});}
/* the seat a sentence about a bad day resolves to. the story parser already
   does this work, so this asks it rather than owning a second lexicon. */
function readSeat(text){
 var p=parseStory(String(text||''));
 /* imprints, not hits. a hit carries a lowercase band name and no node, and
    reading BY[h.i] off it gave undefined for every sentence, so the resolver
    silently answered nothing for text it had in fact parsed. an imprint
    carries the seat already cased the way the rest of the product cases it. */
 if(!p||!p.imprints||!p.imprints.length)return null;
 var tally={};
 p.imprints.forEach(function(x){
  if(x&&x.band)tally[x.band]=(tally[x.band]||0)+(x.amt||1);});
 var best=null,bv=0;
 Object.keys(tally).forEach(function(b){if(tally[b]>bv){bv=tally[b];best=b;}});
 return best;}
function runAvatarDrill(){
 var av=avOf(), rows=avRows(), pg=avatarProgress(rows);
 var h='<div class="pm-eye">The avatar</div>'
  +'<div class="ad-nm">Who you are becoming</div>'
  +'<p class="ad-p">One side is who you are at your best. The other is who you are not, in '
  +'your own words. They are written as a pair, because a value has no address and a '
  +'sentence about a bad day does.</p>'
  +'<p class="ad-p">Nothing here is a diagnosis. This product does not rule on whether an '
  +'attribute is a real edge or a saboteur wearing a virtue. That depends on where you are, '
  +'and it is the thing you revise upward as you climb.</p>';
 if(rows.length){
  h+='<div class="pm-eye">What is in the way</div><div class="ad-rows">';
  rows.forEach(function(r,i){
   var g2=r.gap;
   h+='<button type="button" class="ad-r" data-avp="'+i+'">'
    +(g2?cr(g2.seat,pct('axis',g2.at)||0,{size:'xs',raw:fmtPct('axis',g2.at),hot:false}):'')
    +'<span>'+esc(r.pair.be)+'</span>'
    +'<em>'+(g2?(g2.clear?'clear':esc(String(g2.seat).toLowerCase())+', '+fmtPct('weight',g2.load))
      :'not resolved')+'</em></button>';});
  h+='</div>';
  /* a count against a total is a score, the standing ruling, round RB */
  if(pg)h+='<p class="ad-p"><b>'+(pg.done===0?'None':pg.done===pg.total?'All of them':String(pg.done))+'</b> clear at the address behind '
   +'them. Read from what you have actually cleared, not from what you wrote.</p>';
 } else {
  /* THE PROMISE WAS FALSE, round RB, S3 (BECOMING-AUDIT.md R11): no journal
     prompt ever asked these two questions. The Avatar page is where a pair is
     written, one seat at a time. */
  h+='<p class="ad-p">Nothing written yet. Write it on the Avatar page, one point at a time. '
   +'Say how you are on your best day, and how you are on a bad one.</p>';}
 if(av.built){
  var d=avatarDaysLeft(av);
  /* a complete avatar has no next look (avatarComplete, engine/avatar.js),
     so d is null and the old line read "null days to the next one" */
  h+='<p class="ad-p">'+(avatarDone(av)?'Complete. No monthly look comes due until you start again.'
   :'Reviewed monthly. '+(avatarDue(av)?'Due now.':d+' days to the next one.'))
   +'</p>';}
 h+='<div class="ad-act">'
  +'<button class="btn pri" id="avpur">The purpose map</button>'
  +'</div>';
 rdShell(h);
 var pu=document.getElementById('avpur'); if(pu)pu.onclick=runPurposeDrill;
 var host=document.getElementById('rdrill');
 if(host)host.querySelectorAll('[data-avp]').forEach(function(b){
  b.onclick=function(){runAvPair(+b.getAttribute('data-avp'));};});}
/* one attribute, both halves, and the addresses standing in the way of it */
function runAvPair(i){
 var rows=avRows(), r=rows[i]; if(!r)return;
 var g2=r.gap;
 var h='<div class="pm-eye">At your best</div>'
  +'<div class="ad-nm">'+esc(r.pair.be)+'</div>'
  +'<div class="pm-eye">And not</div><p class="ad-p">'+esc(r.pair.notbe)+'</p>';
 if(g2){
  h+='<div class="pm-eye">Where that sits</div>'
   +'<p class="ad-p">The '+String(g2.seat).toLowerCase()+', carrying <b>'
   +fmtPct('weight',g2.load)+'</b>. On the axis between the two poles of that point you read <b>'
   +fmtPct('axis',g2.at)+'</b>.</p>';
  var grp=W.filter(function(n){return n.b===g2.seat;})
   .sort(function(a,b){return b.sq-a.sq;}).slice(0,5);
  if(grp.length)h+='<div class="pm-eye">What is in the way</div><div class="ad-rows">'
   +grp.map(function(n){return addrRow(n);}).join('')+'</div>';
  h+='<p class="ad-p">The right hand sentence steers the release, because that is what is '
   +'in the way. The left hand one steers the reframe, because that is what is being '
   +'installed. Never the other way round.</p>';
 } else {
  h+='<p class="ad-p">The resolver could not read a feeling out of the second sentence. '
   +'Say it again with one in.</p>';}
 h+='<div class="ad-act"><button class="btn" id="avback">All of them</button></div>';
 rdShell(h);
 var b=document.getElementById('avback'); if(b)b.onclick=runAvatarDrill;}

/* ============================================================
   THE PURPOSE MAP. Two overlapping triangles and a hexagon.
   Six values in, three readings out, and a person may type none
   of the three.
   ============================================================ */
function runPurposeDrill(){
 var pu=(CURP&&CURP.purpose)||purposeBlank();
 var rd=purposeRead(pu), bc=boundaryCount(pu);
 var h='<div class="pm-eye">The purpose map</div>'
  +'<div class="ad-nm">Two triangles and what they overlap</div>'
  +'<p class="ad-p">Meaning is the end point of expression. At the end of expression, '
  +'meaning creates purpose. So purpose is not entered. It is what is left standing at the '
  +'end of the other two.</p>'
  +'<div class="pm-eye">Upward, the higher purpose</div>'
  +'<p class="ad-p">Three values, the soul\u2019s. '+esc(PUR_SOUL)+'</p>'
  +'<div class="ad-rows">'+[0,1,2].map(function(i){
    return '<div class="ad-r static"><span class="ad-k">'+(i+1)+'</span>'
     +'<span>'+esc(pu.soul[i]||'not written')+'</span></div>';}).join('')+'</div>'
  +'<div class="pm-eye">Downward, the earthly purpose</div>'
  +'<p class="ad-p">Three more, the ego\u2019s. '+esc(PUR_EGO)+'</p>'
  +'<div class="ad-rows">'+[0,1,2].map(function(i){
    return '<div class="ad-r static"><span class="ad-k">'+(i+1)+'</span>'
     +'<span>'+esc(pu.ego[i]||'not written')+'</span></div>';}).join('')+'</div>';
 if(rd){
  h+='<div class="pm-eye">What motivates you in the spirit</div><p class="ad-p">'
   +esc(rd.higher)+'</p>'
   +'<div class="pm-eye">What drives you on the earth</div><p class="ad-p">'
   +esc(rd.earthly)+'</p>'
   +'<div class="pm-eye">And between them</div><p class="ad-p"><b>'+esc(rd.between)+'</b></p>';
 } else {
  h+='<p class="ad-p">Six values in and the three readings come out. Until then there is '
   +'nothing to derive.</p>';}
 h+='<div class="pm-eye">The boundary</div>'
  +'<p class="ad-p">Overlap the two triangles and the six sided shape is the boundary of '
  +'your behaviour. That is your containment. A mirror you hold up to yourself. Inside it is '
  +'yours to protect and outside it is choice.</p>'
  +'<div class="ad-rows">'+PUR_SIDES.map(function(sd){
    var n=((pu.sides&&pu.sides[sd])||[]).filter(function(x){return x&&String(x).trim();}).length;
    /* five marks a side, lit or not, and no count against the five or the
       thirty, the standing ruling, round RB. The side's own name and meaning
       come from the one table, PUR_SIDE_SAY. */
    var say=(typeof PUR_SIDE_SAY!=='undefined'&&PUR_SIDE_SAY[sd])||{nm:sd,say:''};
    return '<div class="ad-r static'+(n>=PUR_PER_SIDE?' on':'')+'">'
     +'<span class="ad-k">'+esc(say.nm)+'</span>'
     +'<span class="ad-v" aria-label="'+esc(n?n+' written':'none written')+'">'
     +[0,1,2,3,4].map(function(i){return i<n?'\u25CF':'\u25CB';}).join(' ')+'</span></div>';}).join('')+'</div>'
  +'<p class="ad-p">'+(bc.filled?'':'Nothing written on any side yet. ')+'Thirty is not a lot to ask of a '
  +'mirror you will hold for as long as this takes. A mirror half described shows half a '
  +'person.</p>'
  +'<div class="ad-act"><button class="btn pri" id="puwrite">Write it</button>'
  +'<button class="btn" id="puback">The avatar</button></div>';
 rdShell(h);
 var b=document.getElementById('puback'); if(b)b.onclick=runAvatarDrill;
 /* the writer, round RB, S3: the Avatar page's Purpose subtab */
 var w=document.getElementById('puwrite'); if(w)w.onclick=function(){
  if(typeof AV!=='undefined')AV.sub='purpose';
  if(typeof rdClose==='function')rdClose();
  setTab(TAB.INTAKE); if(typeof renderAvatar==='function')renderAvatar();};}

/* ============================================================
   THE AGE LADDER, on screen.

   Sixteen years, one question each, and then a three question test
   that turns an answer into a finding. The order of the test is
   load bearing: defence, then cost, then care. Asking care first
   lets a person answer for the person they would like to be.
   ============================================================ */
var AGE_AT=null, AGE_ANS={};
function runAgeDrill(){
 var h='<div class="pm-eye">Another way in</div>'
  +'<div class="ad-nm">Three to eighteen</div>'
  +'<p class="ad-p">Not a memory exercise. A person who cannot think of anything they identify '
  +'with is not unusual, because an identification that is working does not feel like one. So '
  +'go year by year and look at what got picked up. Toys, games, characters, teams, machines, '
  +'sides taken in arguments that did not matter.</p>'
  +'<div class="pm-eye">How it was found</div><p class="ad-p">'+esc(AGE_WORKED)+'</p>'
  +'<div class="pm-eye">The mechanic</div><p class="ad-p"><b>The mind sticks to anything that '
  +'it defends. Once it is stuck, the bias is set.</b> So the question is never what you liked. '
  +'It is what you would still argue for, and whether you actually care.</p>'
  +'<div class="ad-rows">';
 AGES.forEach(function(x){
  var done=AGE_ANS[x.a];
  h+='<button type="button" class="ad-r'+(done?' on':'')+'" data-age="'+x.a+'" '
   +'title="'+esc(x.q)+'"><span class="ad-k">'+x.a+'</span>'
   +'<span>'+esc(x.k)+'</span>'
   +'<em>'+(done?esc(done.found?'a groove':'clear'):'')+'</em></button>';});
 h+='</div>';
 var found=Object.keys(AGE_ANS).filter(function(k){return AGE_ANS[k].found;});
 if(found.length)h+='<p class="ad-p"><b>'+found.length+'</b> position'
  +(found.length===1?'':'s')+' defended and not meant. Each one is a groove worn by arguing '
  +'for it, and a groove is releasable at the address it sits on.</p>';
 rdShell(h);
 var host=document.getElementById('rdrill');
 if(host)host.querySelectorAll('[data-age]').forEach(function(b){
  b.onclick=function(){runAgeYear(+b.getAttribute('data-age'));};});}
/* one year, the question, and the three that test the answer */
function runAgeYear(a){
 var x=AGES.filter(function(y){return y.a===a;})[0]; if(!x)return;
 AGE_AT=a;
 var st=AGE_ANS[a]||{defend:null,care:null};
 var h='<div class="pm-eye">Age '+a+', '+esc(x.k)+'</div>'
  +'<div class="ad-nm">'+esc(x.q)+'</div>'
  +'<p class="ad-p">Name it to yourself. Nothing is stored here, and nothing is scored.</p>'
  +'<div class="pm-eye">Now test it</div>';
 AGE_TEST.forEach(function(t){
  if(t.k==='cost')return;                       /* the middle one is to sit with, not to answer */
  var v=st[t.k];
  h+='<div class="ag-q"><span>'+esc(t.q)+'</span>'
   +'<span class="ag-b"><button type="button" class="btn'+(v===true?' pri':'')
   +'" data-ag="'+t.k+'" data-v="1">Yes</button>'
   +'<button type="button" class="btn'+(v===false?' pri':'')
   +'" data-ag="'+t.k+'" data-v="0">No</button></span></div>';});
 h+='<p class="ad-p">'+esc(AGE_TEST[1].q)+' Sit with that one rather than answering it.</p>';
 if(st.defend!==null&&st.care!==null){
  var f=ageFinding(st.defend,st.care);
  h+='<div class="pm-eye">'+(f.found?'A groove':'Not a groove')+'</div>'
   +'<p class="ad-p">'+esc(f.say)+'</p>';}
 h+='<div class="ad-act"><button class="btn" id="agback">All sixteen</button></div>';
 rdShell(h);
 var host=document.getElementById('rdrill'); if(!host)return;
 host.querySelectorAll('[data-ag]').forEach(function(b){
  b.onclick=function(){
   var k=b.getAttribute('data-ag'), v=b.getAttribute('data-v')==='1';
   var cur=AGE_ANS[a]||{defend:null,care:null};
   cur[k]=v;
   if(cur.defend!==null&&cur.care!==null)cur.found=ageFinding(cur.defend,cur.care).found;
   AGE_ANS[a]=cur; runAgeYear(a);};});
 var bk=document.getElementById('agback'); if(bk)bk.onclick=runAgeDrill;}

/* one axis, both ends, and the question that tells them apart */
function runMirrorDrill(k){
 var m=MIRROR.filter(function(x){return x.k===k;})[0]; if(!m)return;
 var row=compute().seats.filter(function(s){return s.seat===m.seat;})[0];
 /* a null ig means the seat's own laws are not yet answered. The ring still
    needs a number to draw at; 50 is the least wrong one until this gets its
    own unread treatment, which is a design pass and not decided here. The
    value shown as text says so honestly rather than printing a guess. */
 var pos=compassAt(row), unread=(pos==null); if(unread)pos=50;
 var c=seatCol(m.seat);
 rdShell('<div class="pm-eye">'+esc(m.q)+'</div>'
  +'<div class="ad-nm">'+esc(m.up)+' against '+esc(m.dn)+'</div>'
  +'<div class="ad-sub">at the '+String(m.seat).toLowerCase()+'</div>'
  +'<div class="pm-eye">At full expression</div>'+poleMeansHtml(m,'up')
  +'<div class="pm-eye">At full inversion</div>'+poleMeansHtml(m,'dn')
  +'<div class="pm-eye">The question that tells them apart</div>'
  +'<p class="ad-p"><b>'+esc(m.ask)+'</b></p>'
  +'<div class="pm-eye">Where you sit</div>'
  +'<div class="ad-rows"><div class="ad-r static">'
   +cr(m.seat,pos,{size:'sm',raw:fmtPct('axis',pos),hot:false})
   +'<span class="ad-k">'+esc(m.dn)+' at nought, '+esc(m.up)+' at a hundred</span>'
   +'<span class="ad-v" style="color:'+c+'">'+(unread?'not yet answered':fmtPct('axis',pos))+'</span></div></div>'
  +'<p class="ad-p">Read from what is held at the '+String(m.seat).toLowerCase()
  +' and the integrity measured there. Not asked, and not a verdict. Both ends are behaviours '
  +'and the axis is one you are on whether or not you look at it.</p>');}

/* the compass on the right of the stage. it was a picture with no door. */
function runCompassDrill(){
 insDoor('path','Compass');
 var r=compute(), cq=Math.max(0,Math.min(100,r.CQ));
 /* the band formula stood here as a second copy of renderPol2's, kept only to
    print "the swing, 11 points". With the figure gone it had no reader, and a
    duplicated formula with no reader is the drift this file has been bitten
    by before. renderPol2 owns it, and it is the only one. */
 /* the tier table was a second copy of the one in the engine and could drift
    from it silently. It reads TIERDEF now, which is the only one. */
 var me=r.unread?null:TIER_BY[r.tier];
 /* in percent, percent phase 2 slice 4: CQ prints as a percent, so
    the scale it is read against does too */
 var h='<div class="pm-eye">The compass</div><div class="ad-nm">'
  +(r.unread?'not read yet':'CQ '+fmtPct('cq',cq)+', '+tierSay(r).toLowerCase())+'</div>'
  +'<div class="pm-eye">How to read it</div><p class="ad-p">The line runs from nothing at the base to 100% at the crown, and the word changes every 10%. '
  +'Above '+MEDIAN+'% your energy builds more than it costs. Below '+MEDIAN+'% it costs more than it builds. '
  +MEDIAN_LO+'% to '+MEDIAN_HI+'% is the median range, where the reading crosses the line in both directions'
  +(medianRange(cq)&&!r.unread&&r.complete?', and that is where this one sits':'')+'. '
  /* "THE SWING, 11 POINTS" IS GONE FROM HERE TOO. Ruled as a class rather
     than as two strings: "do a sweep of text like that, 100 plus minus 12,
     swing 11, that shit has to all go." The quantity survives, as the pill
     renderPol2 now draws beside the marker, so this sentence points at a
     shape on the screen instead of restating it as a figure. And the pill
     went too, round LU, 29 September: "there's a little pill to the right of
     the arrow that got introduced, I want that removed." The range is the
     marker's own drift now, so the sentence points at the drift. */
  +'The marker is where coherence sits now, and how far it drifts is the range it moves in. Tight alignment leaves little room. A decohering field ranges wide.</p>'
  /* THE RULING. A label this product puts on a person carries a definition,
    the behaviour it produces, and the direction out of it. A word like Severe
    with nothing attached is a judgement. The same word with those three is a
    reading. */
 if(me)h+='<div class="pm-eye">What '+esc(me.nm.toLowerCase())+' means</div>'
  +'<p class="ad-p">'+esc(me.def)+'</p>'
  /* THE STATE THE BODY IS IN. The other three fields say what the field is
     doing, what the day feels like, and where it goes. None of them says
     what condition the hardware is in, which is the reading a person
     recognises first. */
  +(me.soma?'<div class="pm-eye">The state</div><p class="ad-p"><b>'
    +esc(me.state)+'.</b> '+esc(me.soma)+'</p>':'')
  +'<div class="pm-eye">How it shows up</div><p class="ad-p">'+esc(me.energy)+'</p>'
  +'<div class="pm-eye">Where it goes</div><p class="ad-p">'+esc(me.toward)+'</p>'+crisisFloor(me);
 h+='<div class="pm-eye">The whole scale</div><div class="ad-rows">'
  +TIERDEF.map(function(t){
    return '<div class="ad-r static'+(t.nm===r.tier&&!r.unread?' on':'')+'" title="'+esc(t.soma||t.def)+'">'
     /* ten bands, ten colours, so the ladder reads as a gradient a person
        can place themselves on rather than as ten identical rows. */
     +'<span class="ad-k" style="color:'+(TIERCOL[t.nm]||'var(--ink)')+'">'+esc(t.nm)
     +(t.state?'<em>'+esc(t.state)+'</em>':'')+'</span>'
     +'<span class="ad-v">'+tierRange(t)+'</span></div>';}).join('')
  +'</div>';
 rdShell(h);}

/* the matrix cell. the handshake lists this as never wired: either the cells
   drill to the addresses at that intersection, or they come out. */
function runCellDrill(c,rw){
 var D=DOMAINS[c], cf=CHILD[rw];
 var seg=W.filter(function(n){return Math.min(18,Math.floor(n.slot/(108/19)))===c&&n.cf===cf.nm;});
 var affine=(AFFIN[D.r]||[]).indexOf(cf.nm)>=0;
 var held=seg.filter(function(n){return n.sq>=4;});
 var h='<div class="pm-eye">Matrix cell</div>'
  +'<div class="ad-nm">'+D.nm+' × '+cf.nm+'</div>'
  +'<div class="ad-sub">'+D.r+' cluster, '+cf.addr.toLowerCase()+'</div>'
  +'<div class="pm-eye">What the crossing does</div><p class="ad-p">'
  +(seg.length
   ? 'This domain holds <b>'+seg.length+'</b> address'+(seg.length===1?'':'es')+' on the '
     +cf.nm.toLowerCase()+' axis, <b>'+held.length+'</b> of them held.'
     +(affine?' This is a <b>1.3× affinity pair</b>: running '+D.r+' makes you more '
       +'susceptible here, and that multiplier is where distortion comes from.'
       :' No affinity multiplier applies to this pair.')
   : 'No address sits at this crossing. '+D.nm+' does not reach the '+cf.nm.toLowerCase()
     +' axis, so the cell is structurally empty rather than merely clear.')+'</p>';
 if(seg.length)h+='<div class="pm-eye">Addresses here</div><div class="ad-rows">'
  +seg.slice().sort(function(a,b){return b.sq-a.sq;}).slice(0,8).map(addrRow).join('')+'</div>';
 rdShell(h);}

function runSpDrill(kind,val){
 var r=compute(), t='', nm=val, sub='', runs='', extra='', means=[], subh='';
 if(kind==='sign'){
  var z=null; ZSIGN.forEach(function(x){if(x[2]===val)z=x;});
  t='Zodiac sign'; sub=z?(z[3]+', '+z[4]):''; runs=SIGN_RUNS[val]||'';
  /* ROUND PO. What a sign is, its element and its mode, each said once. */
  means=[unpackOf(val,'sign'),z?unpackOf(z[3]):'',z?unpackOf(z[4]):''];
  subh=z?unp(z[3])+', '+unp(z[4]):'';
  nm=(ZGLYPH[val]||'')+' '+val;
  var rootNow=(DOMAINS[S.doms[0]]||{}).r||'', maps=ELEM2ROOT[z?z[3]:''];
  /* ROUND PO. Each root is a carrier of what it is, and the disagreement says
     what it means in words a person has: something put on top of the blueprint
     that has run so long it feels like personality. */
  extra=maps?('This element points to the <b>'+unp(maps.toLowerCase(),maps)+'</b> '+unp('root')
   +'. What is running now is <b>'+unp(rootNow.toLowerCase(),rootNow)
   +'</b>. '+(maps===rootNow?'Those agree.':'Those do not agree. Something was put on top of the '
   +unp('blueprint')+', and it has been carried so long that it feels like your personality.')):'';
 } else if(kind==='chinese'){ t='Year animal'; runs=CH_RUNS[val]||''; sub='twelve year cycle';
  means=[unpackOf('year animal'),unpackOf(val,'animal')];
 } else if(kind==='celem'){ t='Element'; runs=CE_RUNS[val]||''; sub='ten year stem cycle';
  means=[unpackOf('year element'),unpackOf(val,'year')];
 } else if(kind==='lp'){
  t='Life path'; runs=LP_RUNS[+val]||''; sub='birth date, reduced';
  means=[unpackOf('life path'),unpackOf('path:'+val),(+val===11||+val===22||+val===33)?unpackOf('master number'):''];
  var archNow=(ARCH[r.pi]||{}).nm||'';
  extra='This path points to <b>'+(LP2ARCH[+val]?unp(LP2ARCH[+val].toLowerCase(),LP2ARCH[+val],'archetype'):'unmapped')
   +'</b>. '+(!archNow?ARCH_TIED:'Your first '+unp('archetype')+' is <b>'+unp(archNow.toLowerCase(),archNow,'archetype')
   +'</b>. '+(LP2ARCH[+val]===archNow?'Those agree.':'Those do not agree.'));
 } else if(kind==='hd'){
  t='Design type'; runs=HD_RUNS[val]||''; sub='type';
  means=[unpackOf('design'),/^\d\/\d$/.test(String(val))?unpackOf('profile'):''];
  /* the comparison reads CQ against the median, which a CQ still filling
     cannot answer: it would call every Generator's field contracting */
  extra=!r.complete?'A '+val+'. Coherence is still filling, so your energy has no direction to compare yet.'
   :'A '+val+' at CQ <b>'+fmtPct('cq',r.CQ)+'</b>. '
   +((val==='Generator'||val==='Manifesting Generator')===(r.CQ>=50)
     ?'Type and energy point the same way.':'Type and energy point differently.');
 } else if(kind==='auth'){
  t='Authority'; sub='where the decision lands';
  runs='the body signal this person is meant to decide from, rather than the mind';
 } else if(kind==='gk'){
  t='Gene key'; sub='gate and line';
  means=[unpackOf('gene key'),unpackOf('gate'),unpackOf('line')];
  var top=W.filter(function(n){return n.sq>=4;}).sort(function(a,b){return b.sq-a.sq;})[0];
  var c2=top?(CHILD.filter(function(x){return x.nm===top.cf;})[0]||{}):{};
  runs='shadow to gift to siddhi, read one axis at a time';
  extra=top?('Your heaviest address is <b>'+top.k+'</b>, which sits on the <b>'+c2.nm
   +' toward '+(c2.opp||'')+'</b> axis. That is the shadow and the gift.')
   :'Nothing held, so no shadow is running to read.';}
 rdShell('<div class="pm-eye">'+(kind==='lp'?unp('life path',t):kind==='gk'?unp('gene key',t):kind==='hd'?unp('design',t):esc(t))
  +'</div><div class="ad-nm">'+(kind==='sign'?unp(val,nm,'sign'):esc(nm))+'</div>'
  +(sub?'<div class="ad-sub">'+(subh||esc(sub))+'</div>':'')
  +(means.filter(Boolean).length?'<div class="pm-eye">What it is</div><p class="ad-p">'
    +means.filter(Boolean).map(esc).join(' ')+'</p>':'')
  +'<div class="pm-eye">How it runs through you</div>'
  +'<p class="ad-p">'+(runs||'no behaviour on file')+'</p>'
  +(extra?'<div class="pm-eye">Against your energy</div><p class="ad-p">'+extra+'</p>':''));}

/* ============================================================
   THE NUMEROLOGY DRILL. One number, what it was reduced from, and
   what it says against what the field is actually running. The
   summary prints six of these and every one of them opens.
   ============================================================ */
const NUM_OF={
 lifePath:'the birth date, every digit summed and reduced',
 expression:'every letter of the full name, each name reduced first',
 soul:'the vowels only, which is why it is the one nobody sees',
 personality:'the consonants only, which is what arrives before you speak',
 birthday:'the day of the month, unreduced, because a single day is a single gift',
 maturity:'life path plus expression, which is what the second half is for'};
const NUM_LABEL={lifePath:'Life path',expression:'Expression',soul:'Soul urge',
 personality:'Personality',birthday:'Birthday',maturity:'Maturity'};
function runNumDrill(k){
 var r=compute(), nm=(PEOPLE[S.who]||{}).nm||'You';
 var N=numerologyOf(nm,CURP); if(!N)return;
 var v=N[k]; if(v===undefined||v===null)return;
 var core=NUM_CORE[v]||{};
 var archNow=(ARCH[r.pi]||{}).nm||'';
 var h='<div class="pm-eye">Numerology</div>'
  +'<div class="ad-nm">'+esc(NUM_LABEL[k]||k)+' '+v+'</div>'
  +'<div class="ad-sub">'+esc(core.n||'')+'</div>'
  +'<div class="pm-eye">What it is</div><p class="ad-p">'+esc(NUM_OF[k]||'')+'.</p>'
  +'<div class="pm-eye">What it says</div><p class="ad-p">'+esc(numSays(k,v)||core.n||'')+'.</p>';
 if(NUM_MASTER.indexOf(v)>=0)
  h+='<p class="ad-p">This is a master number. It survives reduction at every step, '
   +'including inside a single name, and a master reduced is a master lost.</p>';
 if(k==='expression'&&N.split)
  h+='<p class="ad-p">Your names reduce to '+N.split.byPart+' and the flat sum of every '
   +'letter comes to '+N.split.flat+'. They disagree because one of your names carries a '
   +'master. The parts are the reading.</p>';
 if(k==='expression'&&N.debt)
  h+='<p class="ad-p">Karmic debt '+N.debt+'. '+esc(NUM_DEBT_SAYS[N.debt])+'</p>';
 if(k==='lifePath'&&typeof LP2ARCH!=='undefined')
  h+='<p class="ad-p">This path reads <b>'+esc(LP2ARCH[v]||'unmapped')+'</b>. '
   +(archNow?'Your first archetype is <b>'+esc(archNow)+'</b>. '
   +(LP2ARCH[v]===archNow?'They agree.':'They do not.'):ARCH_TIED)+'</p>';
 h+='<div class="pm-eye">Every name</div><div class="ad-rows">'
  +N.each.map(function(x){
   return '<div class="ad-r static"><span class="ad-k">'+esc(x.nm)+'</span>'
    +'<span class="ad-m">'+x.role+', '+x.v+(x.debt?', debt '+x.debt:'')+'</span></div>';}).join('')
  +'</div>'
  +'<p class="ad-p">Cornerstone <b>'+esc(N.cornerstone)+'</b>, '+esc(N.cornerSays)
  +'. Capstone <b>'+esc(N.capstone)+'</b>, '+esc(N.capSays)+'.</p>';
 rdShell(h);}
