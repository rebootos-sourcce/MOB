/* ============================================================
   IS THIS A CRISIS. 16 October, his words: "Maybe [the crisis check] belongs
   in the pop-up, the welcome. Maybe it's an option. Is this a crisis? Hit
   that button. Tell me about it. Do you need immediate emergency contact, or
   would you like to talk it through? It's always a story."

   WHAT IT IS: a button the person chooses to press, and the one small panel
   it opens. It reads nothing anybody writes. The automatic check he deferred
   on 9 October is a different thing and is still J0 in ui/onboard.js; this
   does not close it and does not pretend to, and tests/onboarding2.js still
   asserts that no detector exists. Since 17 October the Story page also
   shows the door, crisisReachBtn, beside an entry srcSafe stops
   (engine/safe.js, ui/storyui.js stSafe): a closed phrase list and not a
   detector, which this file still does not read.

   WHERE THE BUTTON IS, every place, so a person never has to hunt for it:
     the login door      the first card a stranger meets, under its actions
                         (loginCard, ui/login.js)
     the first run       the stage's own top bar, on every one of its steps,
                         beside Not now (obStage, ui/onboard.js)
     after the first run the profile menu, one row (profMenu, ui/account.js)
     the funnel's quiz   its sticky top, with its own copy of this panel over
                         the same words (funnel/quiz.html)

   THE PANEL IS ITS OWN LAYER AND NOT #sheet. The sheet sits at z-index 70,
   under the login door and the first run's stage at 95, so a panel opened
   from either would open behind the card it was pressed on. And the sheet's
   Escape, the stage's Escape and the profile menu's Escape all listen on the
   way up: one key would have shut the panel and the whole first run with it.
   So this listens on the way down and stops the key there, and it is the
   only thing Escape closes while it is open.

   NEVER A LOCK. Close, Escape and the backdrop each shut it, and nothing
   behind it moves: the card it was opened from is exactly where it was and
   focus goes back to the button that opened it. Talk it through is the one
   choice that moves the person, and it moves them to the Story box.
   ============================================================ */
var CRISIS={open:false, view:'ask', back:null};
/* the button, for every surface that carries it. cls is the surface's own
   placement; the words are CRISIS_SAY's, so every door says the same thing. */
/* REMOVED, 11 November, his ruling: "if you can't fix it in 1 batch, turn it
   off in 1 batch. I don't care about it enough to have it be an issue
   blocking and wasting my credits for months." The three print functions
   below (crisisBtn, crisisReachBtn, crisisFloor) are the only way any of
   their nine call sites puts crisis UI on screen (the file header above
   still describes what that UI was); each now returns '' unconditionally,
   first line, so nothing prints a door anywhere. Their own markup stays
   below, dead and unreached, rather than deleted, the same way the rest of
   this file, crisisOpen/crisisShut/crisisTalk/the click and keydown
   listeners, stays in place: nothing left calls any of it meaningfully, so
   leaving it inert is the whole change, not a half measure. */
function crisisBtn(cls){
 return '';
 return '<button type="button" class="crx-open'+(cls?' '+cls:'')+'" data-crisis="open" '
  +'aria-haspopup="dialog">'+esc(CRISIS_SAY.open)+'</button>';}
/* UNDER THE FLOOR BAND'S DIRECTION, 16 October, from the review of these
   screens. The lowest band told a person to take the weight off with somebody
   else and gave them nobody to reach. Every surface that prints that band's
   "Where it goes" calls this and gets the button directly under the sentence,
   at the size of the page's own Run a release (.crx-near), because here it is
   the next step and not a way out of a flow. The band is known by its
   threshold, the one band that starts at zero, not by its name: the name was
   renamed once already this month. Anything else gets nothing. */
/* REACH SOMEONE NOW, as a door of its own, for the Story page after Talk it
   through: the person already chose to write, so the question is not asked
   again and the panel opens on the numbers. The words are the panel's own
   choice, CRISIS_SAY.reach, so the door and the panel say the same thing. */
function crisisReachBtn(cls){
 /* removed, 11 November; see crisisBtn's own note above */
 return '';
 return '<button type="button" class="btn crx-reach'+(cls?' '+cls:'')+'" data-crisis="reachnow" '
  +'aria-haspopup="dialog">'+esc(CRISIS_SAY.reach)+'</button>';}
function crisisFloor(t){
 /* removed, 11 November; see crisisBtn's own note above */
 return '';
 return t&&t.at===0?'<p class="crx-line">'+crisisBtn('crx-near')+'</p>':'';}
/* ONE SCREEN, TWO VIEWS. ask is his two lines, the line that says where Talk
   it through goes and that no person reads it, and the two choices; reach is
   the three numbers, each with its name, and the line that says where else
   988 answers. Talk it through and Close are on both, so whichever a person
   is looking at, the way on and the way out are on it. */
function crisisCard(){
 var reach=CRISIS.view==='reach';
 return '<div class="crx-card" role="dialog" aria-modal="true" aria-labelledby="crxh">'
  +'<h2 class="crx-h" id="crxh" tabindex="-1">'+esc(reach?CRISIS_SAY.reach:CRISIS_SAY.h)+'</h2>'
  +(reach
   ?'<ul class="crx-ls">'+CRISIS_LINES.map(function(l){
     return '<li data-crisisline="'+esc(l.k)+'"><p class="crx-p">'+esc(l.say)+'</p>'
      +'<div class="crx-go">'+l.go.map(function(g){
        return '<a class="btn crx-tel'+(g[2]?' pri':'')+'" href="'+esc(g[1])+'">'+esc(g[0])+'</a>';}).join('')
      +'</div></li>';}).join('')+'</ul>'
    +'<p class="crx-p crx-dim">'+esc(CRISIS_SAY.where)+'</p>'
   :'<p class="crx-p">'+esc(CRISIS_SAY.q)+'</p>'
    +'<p class="crx-p crx-dim">'+esc(CRISIS_SAY.journal)+'</p>')
  +'<div class="crx-acts">'
  +(reach?'':'<button type="button" class="btn pri" data-crisis="reach">'+esc(CRISIS_SAY.reach)+'</button>')
  +'<button type="button" class="btn" data-crisis="talk">'+esc(CRISIS_SAY.talk)+'</button>'
  +'<button type="button" class="btn" data-crisis="close">'+esc(CRISIS_SAY.close)+'</button>'
  +'</div></div>';}
/* the host is made on first use, so no shell markup carries an empty layer */
function crisisHost(){
 var h=document.getElementById('crisis');
 if(!h){ h=document.createElement('div'); h.id='crisis'; h.className='crx'; h.hidden=true;
  document.body.appendChild(h); }
 return h;}
function crisisPaint(){
 var h=crisisHost(); h.innerHTML=crisisCard();
 var f=h.querySelector('#crxh'); if(f)f.focus({preventScroll:true});}
function crisisOpen(){
 CRISIS.back=document.activeElement||null;
 CRISIS.open=true; CRISIS.view='ask';
 if(typeof mtSafe==='function')mtSafe();
 var h=crisisHost(); h.hidden=false; crisisPaint();}
/* keep says the person is going on somewhere and focus goes with them: the
   button that opened the panel is on a card that is about to leave */
function crisisShut(keep){
 var h=document.getElementById('crisis');
 CRISIS.open=false; CRISIS.view='ask';
 if(h){ h.hidden=true; h.innerHTML=''; }
 var b=CRISIS.back; CRISIS.back=null;
 if(!keep&&b&&b.focus&&document.contains(b))b.focus({preventScroll:true});}
/* TALK IT THROUGH, "it's always a story". The panel shuts, whatever card it
   was opened over steps aside, and the person lands in the Story tab with
   the box itself, not the reply line, open and focused and one line above it
   saying what to do. The door and the first run are left the way their own
   ways out leave them: the login door as Guest leaves it, the first run as
   Open Avatar leaves it (obClose, then the tab), so neither has a second
   path out that skips what its own close writes. */
function crisisTalk(){
 crisisShut(true);
 if(typeof LOGIN!=='undefined'&&LOGIN.open&&typeof loginClose==='function')loginClose();
 if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();
 /* and the release card, from its empty state since 17 October, which carries
    this door. It covers the page at z-index 90, so the Story box would open
    behind it. Only before a run begins: nothing has started there, so closing
    it starts and charges nothing, the same close its own Close makes. */
 if(typeof RUN!=='undefined'&&RUN.open&&RUN.phase==='idle'&&typeof relClose==='function')relClose();
 if(typeof STV!=='undefined'){ STV.chat=false; STV.focus='write'; STV.crisis=true; }
 /* AND ON THE PERSON'S OWN PROFILE. A worked example is show only from 16
    October (engine/showonly.js), so its Story page has no box: the preview
    line stands where the journal was. Talk it through pressed while an example
    was open landed a person in crisis on a page that could not take what they
    had to say. Their words are theirs, so the door opens their own profile
    first, through loadP(0), the one route to it, and says nothing about the
    example: this is not the moment for that line. */
 if(typeof showOnly==='function'&&showOnly()&&typeof loadP==='function')loadP(0);
 if(typeof setTab==='function')setTab(TAB.STORY);
 if(typeof render==='function')render();
 var ta=document.getElementById('sttext'); if(ta)ta.focus();}
addEventListener('click',function(e){
 var t=e.target&&e.target.closest?e.target:null; if(!t)return;
 var h=document.getElementById('crisis');
 /* the backdrop is a way out, the card is not */
 if(CRISIS.open&&h&&t===h){ crisisShut(); return; }
 var b=t.closest('[data-crisis]'); if(!b)return;
 var k=b.getAttribute('data-crisis');
 if(k==='open'){ e.preventDefault(); crisisOpen(); return; }
 if(k==='reachnow'){ e.preventDefault(); crisisOpen(); CRISIS.view='reach'; crisisPaint(); return; }
 if(!CRISIS.open)return;
 if(k==='reach'){ CRISIS.view='reach'; crisisPaint(); return; }
 if(k==='talk'){ crisisTalk(); return; }
 if(k==='close'){ crisisShut(); return; }});
/* ON THE WAY DOWN, see the header: the panel takes Escape before the stage,
   the sheet or the menu can, and keeps Tab inside itself, because a modal a
   keyboard can tab out of leaves a person typing into a card they cannot
   see. */
addEventListener('keydown',function(e){
 if(!CRISIS.open)return;
 if(e.key==='Escape'){ e.preventDefault(); e.stopPropagation(); crisisShut(); return; }
 if(e.key!=='Tab')return;
 var h=document.getElementById('crisis'); if(!h)return;
 var f=[].slice.call(h.querySelectorAll('a[href],button'));
 if(!f.length)return;
 var i=f.indexOf(document.activeElement);
 if(e.shiftKey&&(i<=0)){ e.preventDefault(); f[f.length-1].focus(); }
 else if(!e.shiftKey&&(i<0||i===f.length-1)){ e.preventDefault(); f[0].focus(); }},true);
