/* ============================================================
   THE ACCOUNT AREA. Six sections, one column, no rails.

   Ruled by the owner: "our profile page is non-standard, I want for now go out
   to the internet, let's get a very standard profile page for a technology
   such as this. We don't need coherence and everything else, because coherence
   is all over the app. What we need are security settings, privacy settings,
   account settings, billing, your tier."

   Two independent passes reached the same two rulings without seeing each
   other's working, which is the strongest evidence either of them produced.

   THE RAILS DO NOT RENDER HERE. The architect counted 98 simultaneous choices
   on this surface against a working memory of about four, 52 of them the left
   rail, and 12 of them actually settings. The art director measured the same
   thing from the other end: 69 percent of the phone scroll on this surface is
   the instrument the person navigated away from. One CSS rule takes 98 to 27.

   A STUB IS NOT A DISABLED CONTROL. Five of the things the owner asked for
   have no route at all today, and four of them cannot exist until sign in
   does. A stub row renders at full opacity with its real label and the words
   "not built yet" where a value would sit. It is never dimmed, because dim
   reads as "you may not" rather than "not yet", and it never takes a press,
   because a control that takes a press and then says no is the dead upgrade
   button this surface already shipped.

   WHAT IS A READING DOES NOT LIVE HERE. Coherence, tier as a band, addresses
   carrying, ground opened and the next marker are all printed on Summary or by
   record.js. Printing them a third time on an account page is what made a
   stranger's account page say "not read yet" four times.
   ============================================================ */
var ACC_OPEN='account';

/* One glyph per section. A named thing wears its own mark, the mark has a
   family, and the family has a colour. Crown is deliberately left unspent. */
var ACC_SECS=[
 {k:'account', nm:'Account',       b:'Throat',
  ic:'<circle cx="12" cy="8" r="3.6"/><path d="M5 20a7 7 0 0114 0"/>'},
 /* THE PROFILES ON THIS DEVICE, round JZ. Throat, the family of the section
    above it, because both are the person and not a setting. Two heads, the
    one in front drawn whole, because the section is about there being more
    than one. */
 {k:'profiles',nm:'Profiles',      b:'Throat',
  ic:'<circle cx="10" cy="8.6" r="3.3"/><path d="M3.6 19.6a6.4 6.4 0 0112.8 0"/>'
    +'<path d="M15.4 5.6a3.1 3.1 0 010 6M17.6 13.9a6.2 6.2 0 012.8 5.7"/>'},
 {k:'display', nm:'Display',       b:'3rd Eye',
  ic:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21'
    +'M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6"/>'},
 {k:'security',nm:'Security',      b:'Root',
  ic:'<path d="M12 3l7 3.5v5.5c0 4.2-3 7.4-7 9-4-1.6-7-4.8-7-9V6.5z"/><path d="M12 11v3"/>'},
 {k:'privacy', nm:'Privacy',       b:'Heart',
  ic:'<rect x="4.5" y="10.5" width="15" height="9.5" rx="2"/>'
    +'<path d="M8 10.5V7.8a4 4 0 018 0v2.7"/>'},
 /* ONE WORD, AND THE WORD SAYS WHAT THE SURFACE DOES. Ruled in COPY.md, and
    every other section here is one word. A tier is what the billing is for. */
 {k:'billing', nm:'Billing',b:'Solar',
  ic:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10.5h18"/>'},
 {k:'help',    nm:'Help',          b:'Sacral',
  ic:'<circle cx="12" cy="12" r="8.4"/><path d="M9.6 9.6a2.5 2.5 0 114 2.4c-.9.6-1.6 1-1.6 2"/>'
    +'<path d="M12 17.1v.1"/>'}];
function accSec(k){for(var i=0;i<ACC_SECS.length;i++)if(ACC_SECS[i].k===k)return ACC_SECS[i];
 return ACC_SECS[0];}

/* ---------- the six row types, and there is no seventh ---------- */
/* A value row states a fact. The value takes the tabular face, because these
   are numbers in a column and a column of numbers that does not line up is
   the whole reason --num exists. */
function accRow(label,value,o){
 o=o||{};
 return '<div class="ac-row'+(o.cls?' '+o.cls:'')+'">'
  +'<span class="ac-rl">'+esc(label)+'</span>'
  +'<span class="ac-rv'+(o.num?' num':'')+'" data-say="value">'+(o.raw?value:esc(String(value)))+'</span></div>';}
/* A stub row. Full opacity, real label, and the honest value in the value
   slot. aria-disabled and not a button, so nothing can press it. */
function accStub(label,why){
 return '<div class="ac-row ac-stub" aria-disabled="true">'
  +'<span class="ac-rl">'+esc(label)+'</span>'
  +'<span class="ac-rv" data-say="value">'+esc(why||'not built yet')+'</span></div>';}
function accAct(label,id,o){
 o=o||{};
 return '<div class="ac-row ac-act"><span class="ac-rl">'+esc(label)+'</span>'
  +'<button class="btn'+(o.danger?' dgr':'')+'" id="'+id+'" type="button">'
  +esc(o.btn||'Open')+'</button></div>';}
/* A toggle row. The switch is the control and the row label is its name, so
   the switch carries no label of its own. col paints the note, for the one
   switch whose note is a seat's hertz: ruled, a hertz number is the seat's own
   colour. */
/* tip is what the switch does, as its tooltip on hover, tap and focus. It used
   to be the note, a muted line under the label, which is the caption he struck
   as junk on 27 November, CO-33. */
/* onLabel moves the tip from the switch to its name, with the dotted underline
   every other term that carries a meaning wears. The Release screen asked for
   it on 6 December: the Voice and Mark by voice disclosures came off the screen
   onto hover and tap, and a tip on the switch opens under the finger that is
   reaching to press it, the same fault that once covered Pause (relShade). */
function accTog(label,id,on,note,col,tip,onLabel){
 var lt=!!(tip&&onLabel);
 return '<div class="ac-row ac-tog"><span class="ac-rl">'
  +(lt?'<span class="tipu" tabindex="0" data-tip-t="'+esc(label)+'" data-tip="'+esc(tip)+'">'+esc(label)+'</span>':esc(label))
  +(note?'<em'+(col?' style="color:'+col+'"':'')+'>'+esc(note)+'</em>':'')+'</span>'
  +'<button class="ac-sw'+(on?' on':'')+'" id="'+id+'" type="button" role="switch" '
  +'aria-checked="'+(!!on)+'" aria-label="'+esc(label)+'"'
  +(tip&&!lt?' data-tip-t="'+esc(label)+'" data-tip="'+esc(tip)+'"':'')+'><i></i></button></div>';}
/* say declares what the footer is, for tests/nocaption.js. The default is a
   disclosure, because the Settings sweep kept only those (what is held, where,
   who has sight, what a delete does); a footer that is an empty state or a
   refusal passes its own word, so the declaration is a claim that can be read
   and not a blanket. */
function accGroup(title,rows,foot,say){
 return '<div class="ac-grp">'+(title?'<div class="ac-gh">'+esc(title)+'</div>':'')
  +rows+(foot?'<div class="ac-gf" data-say="'+(say||'disclosure')+'">'+foot+'</div>':'')+'</div>';}

/* THE ACCOUNT ID, 22 December. The owner reads it off here and pastes it into
   OWNER_ACCOUNT_IDS on the server, which until now meant opening the browser's
   storage by hand. Signed in only, and only when the session carries one (an
   older sign in kept none). A symbol and a hover, no caption under it: the
   meaning is gloss.js's 'account id'. The id is a code and not a secret
   (the sign in key is the secret and is never drawn), but it names the
   account, so it is drawn once, here, and sent nowhere by this row. */
function accIdRow(ses){
 var id=ses&&typeof ses.accountId==='string'?ses.accountId:'';
 if(!id)return '';
 return '<div class="ac-row"><span class="ac-rl">'+unp('account id','Account id')+'</span>'
  +'<span class="ac-rv" data-say="value" style="display:flex;align-items:center;justify-content:flex-end;gap:8px">'
  +'<code id="acid" style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12.5px;color:var(--ink);word-break:break-all;user-select:all">'+esc(id)+'</code>'
  +'<button class="btn" id="acidcopy" type="button" aria-label="Copy account id"'+unpAttr('account id',null,'Copy account id')+'>'
  +'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">'
  +'<rect x="8.5" y="8.5" width="11" height="11" rx="2.4"/><path d="M15.5 8.5v-2a2 2 0 00-2-2h-7a2 2 0 00-2 2v7a2 2 0 002 2h2"/></svg></button></span></div>';}
/* writeText answers later, so the line waits for it, the same rule as Export.
   With no clipboard, or one that refuses, the id is selected where it stands
   and the copy command is tried on that selection; if that fails too the
   status says it is selected, never that it is copied. */
function accIdCopy(){
 var ses=typeof authSession==='function'?authSession():null, id=ses&&ses.accountId;
 if(!id)return;
 new Promise(function(res){res(navigator.clipboard.writeText(id));}).then(
  function(){status('Account id copied to the clipboard.','ok');},
  function(){
   var el=document.getElementById('acid'), done=false;
   try{if(el){var r=document.createRange();r.selectNodeContents(el);var g=window.getSelection();g.removeAllRanges();g.addRange(r);}
    done=!!(el&&document.execCommand&&document.execCommand('copy'));}catch(e){done=false;}
   if(done)status('Account id copied.','ok');
   else status(el?'Account id selected. Press Ctrl+C to copy it.':'Could not reach the clipboard. Nothing was copied.',el?undefined:'fail');});}

/* ---------- 4.1 account ---------- */
function accAccount(){
 var w=(CURP&&CURP.who)||{}, bn=w.born||{};
 var nm=[w.first,w.middle,w.last].filter(function(x){return x&&x.trim();}).join(' ');
 var born=[bn.date,(bn.timeUnknown?'time not known':bn.time),bn.place,bn.zone]
  .filter(function(x){return x;}).join(' · ');
 /* SIGN IN. Round IA, his words: "I need the login page, I need it wired in".
    This was a shell that said so, because there was nothing to sign in to:
    Continue said "Accounts are not live yet" and cleared the password. The
    reboot-os Worker deployed on 30 September and this goes to it now, through
    ui/auth.js, the one file that makes a request.

    It goes first on this section: a sign in is the first thing an account
    page is for, and it is what he asked to look at. Signed out, it is the
    form, and Create account is a row of its own under it rather than a second
    button beside Continue, because an action is one of the six row types and
    a row carrying two actions would be a seventh. Signed in, it is the email
    and Sign out, which returns the row the stubs took away while nothing
    could reach it.

    THE FOOTER IS THE DISCLOSURE AND IT CHANGED BECAUSE THE FACT DID. "Nothing
    typed here is sent or kept" was true of the shell and is false now: the
    email and password go to the server. What stays true is the part a person
    most needs, that a sign in does not copy their record anywhere, so both
    footers say that. Neither field is written to the record or the outbox;
    the session is kept by ui/auth.js under its own key in this browser. */
 var ses=(typeof authSession==='function')?authSession():null;
 /* THE WAY OUT OF AN ACCOUNT, beside the way out of a browser. Signed in
    only, because signed out there is no account here to delete. What the
    press does is said in its confirm before anything is sent, and what it did
    is the receipt below, read off the server's own answer (authGone,
    ui/auth.js). The receipt is held in memory for this visit and never
    stored: it names what the account was, and the account is gone. */
 if(ses)ACC_GONE=null;
 /* whether this account's yes to sync is held on this device, read once: the
    footer below and the group under it both say what follows from it */
 var synced=!!(ses&&typeof syncConsented==='function'&&syncConsented());
 var h=(!ses&&ACC_GONE?'<div id="acgone">'+accGroup('Account deleted','',
   ACC_GONE.map(function(l){return '<p>'+esc(l)+'</p>';}).join(''))+'</div>':'')
  +(ses?accGroup('Sign in',
   accRow('Signed in as',ses.email)
   +accIdRow(ses)
   +accAct('Sign out of this browser','acout',{btn:'Sign out'})
   +accAct('Delete this account','acdelacc',{btn:'Delete',danger:true}),
   /* TRUE ONLY WITHOUT THE YES, 21 November. Signing in still copies nothing
      on its own; the group below is the one door that does, and the footer
      says which of the two is the case on this device now. */
   (synced?'Your record, without your name, is kept on your account too. '
    :'Your stories and readings stay on this device. Signing in does not copy them anywhere. ')
   +legalLink('privacy')+' and '+legalLink('terms')+' say the rest.')
   +accSync()
  :accGroup('Sign in',
   accStub('Signed in as','not signed in')
   +'<form id="acsignin" novalidate>'
   +'<div class="ac-row ac-edit"><label class="ac-rl" for="acmail">Email</label>'
   +'<input type="email" id="acmail" autocomplete="email" spellcheck="false"></div>'
   +'<div class="ac-row ac-edit"><label class="ac-rl" for="acpass">Password</label>'
   +'<input type="password" id="acpass" autocomplete="current-password"></div>'
   +'<div class="ac-row ac-act"><span class="ac-rl"></span>'
   +'<button class="btn pri" id="acgo" type="submit">Continue</button></div>'
   +'</form>'
   +accAct('No account yet','acnew',{btn:'Create account'}),
   /* authFunnelAttach sends the first visit's credential on every sign in,
      which joins the topic picked and the marks to the account, so it is
      said here, where a person decides to sign in */
   'Your email and password go to our server, and what your first visit sent joins the account. '
   +'Your stories and readings stay on this device. '
   +legalLink('privacy')+' and '+legalLink('terms')+' say the rest.'));
 /* DEVELOPER OPTIONS, DEACTIVATED IN FULL, ROUND RI, the same ruling that
    removed the login card's own panel (ui/login.js). This panel's second
    home, the owner's own signed in account, is removed with it: devtoolsOn
    no longer exists anywhere, and devSight() always reads false, so there
    is nothing left here to disclose or to set. */
 /* THE NAME IS EDITED IN ONE PLACE, and since round JZ that place is Profiles,
    where the list it has to be unique in is on the same screen. This row said
    "Profile name" as an input, and two editors for one field is two answers to
    one question, so it states the name and opens the section that edits it. */
 h+=accGroup('This account',
   accRow('Open profile',capName(ownName(CURP&&CURP.name)||'You'))
   +accAct('Save, open or delete a profile','acgoprof',{btn:'Open profiles'}));
 /* A NOTE TO A TESTER, NOT TO A PERSON. "The profile picker sits in the top
    bar today. It is a demo control, and it comes out of the bar when sign in
    lands." is a roadmap line, the kind he named in GX: "screen when entry,
    known, zero entries, what is that, get rid of it." */
 /* IDENTITY IS READ OUT HERE AND EDITED NOWHERE BUT ENERGETICS. Two editors
    for one field is two answers to one question. */
 h+=accGroup('Identity',
   accRow('Name',nm||'not entered')
   +accRow('Born',born||'not entered')
   +accAct('Change it','acgoiq',{btn:'Refine CQ'}));
 /* "There is only ever one editor for a field" was the engineering rule
    printed under the button that already says where to change it. */
 /* REPLAYABLE, AND IT LIVES IN THE PROFILE. Ruled: "the tutorial lives in the
    profile, toggleable and replayable, and it does not spend real charge."
    The onboarding is the same: nothing it does writes to the nine axes, so
    running it again costs nothing and can be offered without a warning. */
 /* ONE OPENING, 23 October. A second row here, "Replay the Day One
    tutorial", was the only door that sequence had: nothing opened it on any
    arrival. The owner: "I want that hidden one completely removed. We're not
    doing that anymore." The row went with ui/tutorial.js. */
 /* STALE SINCE 23 October. The onboarding this opens has had no signal test
    since an earlier redesign; the row kept the tutorial-era wording. Found
    in the 23 October cross-repo audit. */
 h+=accGroup('The opening',
   accAct('Replay the opening','acob',{btn:'Open it'}));
 /* PRACTITIONER MODE, round LL: "Add a practitioner mode to the profile."
    Account and not Display, because it changes what a person is in the
    product, a practitioner with clients, and not how the screen looks; and
    not Privacy, because Privacy is who has sight of this record, which is
    the other direction. Account is also the section that opens first, so it
    is where he will look. The footer is a disclosure and not a description
    of the switch: it says the page it opens is a sketch before a person
    turns it on expecting clients. */
 /* THE FOOTER SAID "a sketch with no clients on it" from round LL, and round
    PT put ten worked examples on that page, so it was a disclosure that had
    stopped being true. It says what turning the switch on does to the
    person's own record, which is nothing, and whether anybody has let them
    see theirs, read off pracSightList and never typed. */
 var sightN=(typeof pracSightList==='function')?pracSightList().length:0;
 h+=accGroup('Practitioner',
   accTog('Practitioner mode','acprac',pracOn(),'',null,
    'Adds Practitioner to the menu.'),
   'Turning it on shares nothing of yours.'
   +(sightN?'':' Nobody has let you see their record yet.'));
 /* HS SWEEP, SETTINGS. A footer that only described the control above it is
    cut: this one, Sign in, Lighting, Screen, Motion, the feedback pair and the
    reproducibility clause on the build. Every footer that is a disclosure
    stays, word for word: what is held, where, who has sight, what a delete
    does, what a failed load does, that nothing is sent, that storage is
    blocked. Those are obligations to the person, not a section explaining
    itself, and CLAUDE.md names them as the ones that must be visible. */
 /* Sign In moved to the top of this section in round IA, as a form. Key and
    Sign out went with the stubs: a sign out row under a sign in that cannot
    succeed names a state nobody can reach. Sign out is back, in the Sign In
    group, since 30 September, when the state became reachable. Key is not:
    nothing on this side holds one. */
 return h;}

/* ---------- 4.1a the record on the account, 21 November ----------
   KEEP MY RECORD ON MY ACCOUNT. The consent the owner approved that day as
   temporary wording, pending a legal pass (SYNC_CONSENT_SAY and its note in
   ui/auth.js hold the words and the review owed on them). Signed in only,
   because the copy is kept under an account.

   THE THREE DUTIES OF A CONSEQUENTIAL GRANT, from CLAUDE.md, all in one
   group. The yes is a press on a switch drawn off, beside every sentence of
   what it does, so nothing is copied by default and nothing is copied before
   the words have been on the screen. The state is the switch, and while it is
   on the last pass's answer is the row under it, so a held sync or a refusal
   is never only a status line that faded. And the way back is the same
   switch, whose press removes the server's copy (profileSyncOff). */
function accSync(){
 if(typeof PROFILE_SYNC_ENABLED==='undefined'||!PROFILE_SYNC_ENABLED)return '';
 var on=typeof syncConsented==='function'&&syncConsented();
 var line=on&&typeof profileSyncLine==='function'?profileSyncLine():'';
 return accGroup('Your record on other devices',
   accTog('Keep my record on my account','acsync',on,on?'on':'off')
   +(on?accRow('Last sync',line||'Checking now.'):''),
   SYNC_CONSENT_SAY.map(esc).join(' ')+' '+legalLink('privacy')+' says the rest.');}
function accSyncPress(){
 if(ACC_BUSY)return false;
 var on=syncConsented();
 ACC_BUSY=true; accBusy(true);
 status(on?'Turning it off and removing the account copy.':'Turning it on.');
 (on?profileSyncOff():profileSyncOn()).then(function(r){
  ACC_BUSY=false; renderAccount(); status(r.say,r.ok?'ok':'fail');});
 return true;}

/* ---------- 4.1b profiles. round JZ ----------
   His words: "build out the profile page. So if I enter my profile, it saves
   my data. Under Lance. And I can delete or retrieve it."

   Every profile was already a named record in PROFILES and already saved as
   it changed. What this adds is the door: the name, the list, and the three
   verbs, over engine/profiles.js, which validates, writes atomically and
   reports. Nothing here writes the store itself except the two side keys a
   delete has to clear (accForget, below). */
function accOwn(){
 return !!(typeof S!=='undefined'&&S.who===0&&CURP&&PROFILES.indexOf(CURP)>=0);}
function accWhen(iso){
 if(!iso)return '';
 var d=new Date(iso); if(isNaN(d.getTime()))return '';
 return d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});}
function accProfiles(){
 var own=accOwn(), h='';
 if(own)h+=accGroup('This profile',
   '<form id="acpform" class="ac-row ac-edit pf-edit" novalidate>'
   +'<label class="ac-rl" for="acpnm">Name</label>'
   +'<span class="pf-act"><input type="text" id="acpnm" autocomplete="off" spellcheck="false" '
   +'value="'+esc(ownName(CURP.name)||(CURP.who&&CURP.who.first)||'')+'" placeholder="Your name">'
   +'<button class="btn pri" id="acpsave" type="submit">Save</button></span></form>',
   'Every change saves as you go, under this name.');
 else h+=accGroup('This profile',
   accRow('Open now',((PEOPLE[S.who]||{}).nm||'A worked example')+', example'),
   'A worked example is not saved on this device. Open one of your own below.');
 var L=profList();
 h+=accGroup('Saved on this device',
   L.map(function(x){
    var cur=own&&x.cur;
    var meta=['saved '+accWhen(x.updated||x.created),
     x.stories?(x.stories===1?'1 story':x.stories+' stories'):'']
     .filter(function(s){return s&&s!=='saved ';}).join(' · ');
    return '<div class="ac-row pf-row'+(cur?' on':'')+'">'
     +'<span class="ac-rl"><b class="pf-nm">'+esc(x.name||'You')+'</b><em>'+esc(meta)+'</em></span>'
     +'<span class="pf-act">'
     +(cur?'<span class="pf-now">Open now</span>'
      :'<button class="btn" type="button" data-pfo="'+esc(x.id)+'" aria-label="Open '+esc(x.name)+'">Open</button>')
     +'<button class="btn dgr" type="button" data-pfd="'+esc(x.id)+'" aria-label="Delete '+esc(x.name)+'">Delete</button>'
     +'</span></div>';}).join(''),
   'Held in this browser. Delete cannot be undone and there is '
   +'no copy unless you made one.');
 h+=accGroup('Start a new profile',
   '<form id="acpnewf" class="ac-row ac-edit pf-edit" novalidate>'
   +'<label class="ac-rl" for="acpnew">Name</label>'
   +'<span class="pf-act"><input type="text" id="acpnew" autocomplete="off" spellcheck="false">'
   +'<button class="btn" id="acpstart" type="submit">Start</button></span></form>',
   'A new profile starts blank. The one open now stays saved under its own name.');
 return h;}
/* THE SURFACE'S OWN RULES, injected once, the way the intake and the ritual
   carry theirs, because the shell stylesheet is held by another seat. */
function accProfCss(){
 if(document.getElementById('pf-css'))return;
 var st=document.createElement('style'); st.id='pf-css';
 st.textContent=[
  '.pf-act{display:flex;align-items:center;gap:8px;flex:0 0 auto}',
  '.pf-edit .pf-act{flex:1 1 auto;justify-content:flex-end;min-width:0}',
  '.pf-edit .pf-act input{flex:1 1 auto;min-width:0;width:100%}',
  '.pf-nm{font-weight:600;color:var(--ink)}',
  '.pf-row.on{box-shadow:inset 3px 0 0 var(--c)}',
  '.pf-now{min-width:64px;text-align:center;font-size:13px;color:var(--mid)}',
  '.pf-act .btn{min-width:64px;min-height:var(--tap)}',
  /* the Discord door is the one .btn on this page that is a link, because it
     leaves for another site, and a link takes the browser's underline and
     wraps; looked at, "Open Discord" read as underlined text on two lines
     inside the pill at 390 */
  '#accomm{text-decoration:none;white-space:nowrap;display:inline-flex;align-items:center;'
   +'justify-content:center;min-height:var(--tap)}',
  /* the kind switch in the feedback sheet sat flush on the lead under it */
  '.ob-kinds{margin:2px 0 10px}',
  '@media (max-width:520px){.pf-row{flex-wrap:wrap}.pf-row .pf-act{margin-left:auto}}',
  /* the account under the profile name in the page's own header. Wrapped and
     never clipped: an email is one unbroken word with no place to break, and
     the profile menu's own copy of it ends in an ellipsis, which hides the
     end of a long one, the part after the @ that tells two accounts apart */
  '.ac-hd .ac-em{display:block;margin-top:3px;font-size:13px;color:var(--mid);overflow-wrap:anywhere}'].join('\n');
 document.head.appendChild(st);}

/* ONTO THE PERSON'S OWN FIELD FIRST. A profile of their own is only ever
   loaded with S.who at 0, and loadP(0) is the one writer of S.who, so a person
   looking at a worked example is walked back onto their own before anything
   moves. The pending slider write lands first, so leaving a profile never
   drops the last drag on it. */
function accToOwn(){
 if(typeof YOU_T!=='undefined'&&YOU_T&&typeof persistNow==='function')persistNow();
 if(S.who!==0)loadP(0);}
/* AND THE MIRROR FOLLOWS THE PROFILE. PEOPLE[0] is what loadP(0) reads the
   person's field back out of, so after any change of profile it is filled from
   the one now open, the way the boot fills it. Without it a trip to a worked
   example and back put the last profile's field onto this one. */
function accSwitched(){
 PROF_BY[PEOPLE[0].nm]=CURP;
 mirrorYou();
 if(typeof studioScopeSync==='function')studioScopeSync();
 var sel=$('psel'); if(sel)sel.value='0';
 /* a rename lands here too, and the bar's entry carries the name, round RB */
 if(typeof pselOwnSync==='function')pselOwnSync();
 if(typeof IQ_OPEN!=='undefined')IQ_OPEN=null;
 syncCh(); if(typeof syncLw==='function')syncLw(); if(typeof syncSoul==='function')syncSoul();
 if(typeof applyUiPrefs==='function')applyUiPrefs();
 if(typeof renderSpirit==='function')renderSpirit();
 if(typeof renderIntake==='function')renderIntake();
 renderAccount(); render();}
/* the engine's reason, as the first letter of a sentence */
function accWhy(){
 var e=profErr()||['it was refused'];
 var t=e.join('. '); return t.charAt(0).toUpperCase()+t.slice(1)+'.';}
function accProfSave(){
 var i=$('acpnm'); if(!i)return false;
 if(!profRename(i.value)){status('Not saved. '+accWhy(),'fail'); return false;}
 /* a name changed here is what they are called from now on (ui/cqname.js) */
 if(ownName(CURP.name)&&!cqNameKeep(CURP.name.split(/[\s,]+/)[0]))return false;
 status('Saved as '+CURP.name+'.','ok');
 accSwitched(); return true;}
function accProfStart(){
 var i=$('acpnew'); if(!i)return false;
 accToOwn();
 var p=profCreate(i.value);
 /* the redraw is for a person walked off a worked example, and the name they
    typed goes back in the box, because a refusal that also erases the input
    makes them type it again to see what was wrong with it */
 if(!p){var typed=i.value; status('Nothing was started. '+accWhy(),'fail'); renderAccount();
  var i2=$('acpnew'); if(i2)i2.value=typed; return false;}
 accSwitched();
 status(accOpenSay(p)+' It starts blank.','ok'); return true;}
/* "YOU IS OPEN." The default profile is named You (blankProfile('You'),
   engine/profiles.js), and the sentence that names the profile now open was
   built from the name, so a delete that moved onto it read "You is open."
   (seen in tests/golden.js station 8, 23 October). The person's own default
   profile is said as what it is, the way personas.js already reads that name. */
function accOpenSay(p){
 var nm=(p&&p.name)||'That profile';
 return (ownName(nm)||'Your own profile')+' is open.';}
function accProfOpen(id){
 var p=profFind(id), nm=(p&&p.name)||'That profile';
 accToOwn();
 if(!profOpen(id)){status(nm+' was not opened. '+accWhy(),'fail'); renderAccount(); return false;}
 accSwitched();
 status(accOpenSay(CURP),'ok'); return true;}
/* THE SIDE KEYS GO WITH THE PROFILE. The avatar ratings are held beside the
   record under its id, so a delete that left them would leave part of a
   deleted profile in this browser. Only that id's entry is removed. False
   when either key would not take the write. The plans and the affirmation and
   challenge rows are on the record since 21 November (practice schema 2) and
   go with it; their two old keys stay on this list because a browser that has
   not opened the Ritual page since may still hold them (ritAdopt). */
function accForget(id){
 var ok=true;
 /* AND EVERY OTHER KEY HELD UNDER THE PROFILE'S ID, 20 November. This list
    named two of five: the said and done ticks, the saved and dismissed
    practices (RIT_MORE_KEY), the kept affirmation set (AFF_KEPT_KEY) and the
    affirmation and challenge days with their why answers (RIT_SCHED_KEY)
    were all left in the browser after the profile was deleted, which is the
    part of a deleted profile this function exists to remove. */
 [typeof AV_KEY!=='undefined'?AV_KEY:null, typeof RIT_KEY!=='undefined'?RIT_KEY:null,
  typeof RIT_MORE_KEY!=='undefined'?RIT_MORE_KEY:null, typeof AFF_KEPT_KEY!=='undefined'?AFF_KEPT_KEY:null,
  typeof RIT_SCHED_KEY!=='undefined'?RIT_SCHED_KEY:null,
  /* and CQ's own, 26 December: a half answered ritual setup, the keep it
     mark, the avatar hello and the Thread count all stayed under the id */
  typeof HUB_SET_KEY!=='undefined'?HUB_SET_KEY:null, typeof HUB_KEEP_KEY!=='undefined'?HUB_KEEP_KEY:null,
  typeof HUB_AV_HELLO_KEY!=='undefined'?HUB_AV_HELLO_KEY:null, typeof HUB_TH_KEY!=='undefined'?HUB_TH_KEY:null]
  .forEach(function(k){
   if(!k)return;
   try{var o=JSON.parse(STORE.get(k)||'{}');
    if(o&&typeof o==='object'&&!Array.isArray(o)&&Object.prototype.hasOwnProperty.call(o,id)){
     delete o[id]; STORE.set(k,JSON.stringify(o));}}
   catch(e){ok=false;}});
 /* the two held one key to a profile rather than one row */
 [typeof ACH_LAST_KEY!=='undefined'?ACH_LAST_KEY:null, typeof CL_KEY!=='undefined'?CL_KEY:null].forEach(function(k){
  if(!k)return;
  try{ if(typeof STORE.remove==='function')STORE.remove(k+id); else STORE.set(k+id,''); }catch(e){ok=false;}});
 return ok;}
function accProfDelete(id){
 var p=profFind(id);
 if(!p){status('Nothing was deleted.','fail'); return false;}
 if(!confirm('Delete '+(p.name||'this profile')+' from this browser?\n\nThe identity, the 63 answers, the '
  +'stories, the imprints and every snapshot go. It cannot be undone and there is no '
  +'copy unless you made one.')) return false;
 /* onto the person's own field first, so the engine can tell whether the
    profile going is the open one, and so the mirror is refilled whenever the
    profile it was filled from is the one that went */
 accToOwn();
 var d=profDelete(id);
 if(d&&typeof talkLogForget==='function')talkLogForget(id);
 if(!d){status('Nothing was deleted. '+accWhy(),'fail'); renderAccount(); return false;}
 var side=accForget(d.id);
 if(d.moved||PROFILES.indexOf(PROF_BY[PEOPLE[0].nm])<0)accSwitched(); else renderAccount();
 if(!side)status(d.name+' is deleted. Its rituals and avatar ratings could not be cleared from this browser.','fail');
 else status(d.name+' is deleted from this browser, the only place it was held.'
  +(d.moved?' '+accOpenSay(CURP):''),'ok');
 return true;}

/* ---------- 4.2 display ---------- */
function accDisplay(){
 /* THE LIGHTING, first because it is the whole page. Two entries since 25
    December, Snow and its dark twin (LIGHTINGS, ui/panels.js), so it is a
    choice again and has its row back. */
 var h=accGroup('Lighting','<div class="seg ac-seg" id="acthemes" role="group" aria-label="Lighting"></div>');
 h+=accGroup('Screen','<div class="dens-list" id="acdens"></div>');
 h+=accGroup('Motion',
   accTog('Quiet','acquiet',!!(CURP&&CURP.ui&&CURP.ui.quiet),
    'no background wash, no breathing, no motion on arrival'));
 /* SOUND, beside Motion, because it is the same kind of question: how much of
    the product reaches the person besides the words. Off on every profile.
    The footer is a disclosure and not a description: two things silence the
    switch without moving it, and a person who turned it on and hears nothing
    is owed the reason before they go looking. A browser with no Web Audio
    gets no switch, because a control that cannot act is not offered. */
 h+=accGroup('Sound',
   ((typeof bedCan==='function'&&bedCan())
    ? accTog('Sound effects','acsfx',sfxIsOn(),
       'a soft click when you press something and a faint tick when the mouse reaches a button. A tone when an overlay goes on or off, and a breath of air when a panel opens or shuts. A low hum while you zoom into the Field, louder the closer you go. A short sound when something is kept, done or refused, when a release starts and ends, and when a timer ends. A crackle when the pointer meets a line on the Field, or on the Body zoomed in')
    : accStub('Sound effects','this browser has no audio'))
  +((typeof bedCan==='function'&&bedCan())
    ? accTog('Pulse tones','acpulse',sfxPulseOn(),
       'on: the notes of an address, a stack level or a pattern are short pulses. Off: each note swells slowly, the notes of a pattern arrive one after another and ring together, and the sound fades long and soft')
    : ''),
   'Quiet turns them off too. A release has its own sound switches.');
 /* PAGE TIPS, 25 December, his words: "they can opt to turn that page off. Or
    turn it back on in their profile settings." Every page its own switch,
    over the one switch for all of them (ui/pagepop.js, ui/guide.js) */
 if(typeof PP_PAGES!=='undefined')
  h+=accGroup('Page tips',accTog('All tips and screen guides','acguides',guideOn())
   +Object.keys(PP_PAGES).filter(function(g){return g!=='story';}).map(function(g){
     return accTog(PP_PAGES[g].nm,'acpp-'+g,pagePopOn(g)); }).join(''));
 return h;}

/* ---------- 4.3 security ---------- */
/* SIGNED IN, FOUR ROWS STOP BEING TRUE AND ONE DOES NOT. The method and the
   password are real once a person has signed in. Sessions and devices said
   "this browser only", which is false for an account any browser can sign in
   to, and the activity row said "nothing to show" while the server keeps a
   log of every sign in: neither has a route to read it yet, so both say not
   built. Two factor stays not set whatever happens here, round EZ: it is his
   systems engineer's to design. The lead stays exactly as it is in both
   states, because it is still true: a sign in names an account and does not
   lock the record, which is held in this browser either way. */
function accSecurity(){
 var ses=(typeof authSession==='function')?authSession():null;
 return '<p class="ac-lead">Nothing about this record is protected by a password '
  +'today. It is held in this browser, so anybody with this browser has it.</p>'
  +accGroup('How this is protected',
   accRow('Sign in method',ses?'email and password':'none, this browser only')
   +(ses?accRow('Password','set'):accStub('Password','not set'))
   +accStub('Two factor','not set')
   +accStub('Sessions and devices',ses?'not built yet':'this browser only')
   +accStub('Recent account activity',ses?'not built yet':'nothing to show'),
   /* the design of a sign in that does not exist, and "address" meaning an
      email in a product where an address is a place in the body. One word
      per concept. The design lives in DECISIONS.md, not on this screen. */
   ses?'':'Every row here waits on sign in.');}

/* ---------- the two legal pages ---------- */
/* PRIVACY AND TERMS, 16 October. The owner: "Yes, we need a privacy policy.
   It's very important to us. Transparency is important to us. We also need our
   terms." The pages were drafted on 1 October and never staged, so the app had
   nothing to link and linked nothing. They are served now at atuned.world, by
   the deploy's stage step, from funnel/legal/render.py.

   THE ADDRESS IS ABSOLUTE, ON PURPOSE. This app is also one file a person
   downloads and opens from a folder, where a relative "privacy" resolves to
   their own drive, the same trap feedbackWhere in ui/auth.js names for the
   outbox. A link is a page the person chooses to open, not a request this
   file makes, so tests/design.js gate 7 sees nothing until it is pressed.

   ONE LABEL EACH, Privacy and Terms, and they are the words the funnel's own
   footers use, one word per concept. A new tab, so the record stays open
   behind it. */
var LEGAL_PAGES={privacy:['Privacy','https://atuned.world/privacy'],
 terms:['Terms','https://atuned.world/terms'],
 help:['Help','https://atuned.world/atuned-faq']};
function legalLink(k){
 var x=LEGAL_PAGES[k];
 return '<a class="legal-a" href="'+x[1]+'" target="_blank" rel="noopener noreferrer">'+x[0]+'</a>';}

/* ---------- 4.4 privacy. the one section here that is not generic ---------- */
var ACC_HELD=[
 ['The identity and birth moment','name, sex, date, time and place'],
 ['The 63 answers','what you said about the twenty one laws'],
 ['The charge on nine axes','what the answers and the stories wrote'],
 ['The archetype, axis and action answers','what you said about how you act and feel, kept beside the 63'],
 ['The stories','every entry, in your words, as you typed it'],
 /* SK1, 29 November: a correction is the person's words kept a second
    time, beside the story, so it is named here before the build keeps one */
 ['Your corrections','what you told SeaQ it got wrong, in your words, kept with the story'],
 ['The imprints','what the engine read out of them'],
 ['The meter','which addresses have been opened and when'],
 ['The snapshots','every saved state of the field'],
 ['The avatar and purpose','what you said you are becoming'],
 ['The plan','the tier word, and nothing about a card']];
function accSynced(){
 return !!(typeof authSession==='function'&&authSession()&&typeof syncConsented==='function'&&syncConsented());}
function accPrivacy(){
 var snaps=(CURP&&CURP.history&&CURP.history.length)||0;
 var h='<p class="ac-lead">We never sell anybody’s data. Ever.</p>';
 h+=accGroup('What is held here',
   ACC_HELD.map(function(x){return accRow(x[0],x[1]);}).join(''),
   /* "Held in this browser and nowhere else" was false twice: the plan row is
      read off the server, and the topic picked on a first visit is sent there.
      The name half was DECISIONS.md, "The name never leaves", until 22
      December, when the owner ruled the first name goes to CQ (DECISIONS.md,
      "The first name goes to CQ"). The sync still never sends it. */
   /* and since 21 November, a person who turned on Keep my record on my
      account has a copy of the record on our server, so the first half of
      this sentence is said only to somebody for whom it is still true. The
      name half holds either way: the sync never sends it. The speech/Help
      sentence is main's own later copy pass and is true regardless of sync,
      so it stays on both branches of the condition rather than only one. */
   (accSynced()?'Held in this browser, and a copy without your name is kept on your account, '
     +'because you turned that on under Account.'
    :'Held in this browser. Your stories leave it when you talk to SeaQ, when you press Release on one while signed in, '
     +'and for your daily reading.')
   +' Your name, other names, places, email addresses and long numbers are taken out before anything goes to the AI, '
   +'and your name is put back on this device. No tool catches every name. Help goes to Discord as you write it.');
 /* WHAT IS SENT, read off ui/auth.js on 9 October and held by tests/copy.js,
    which also fails on any key the walk sends that its SENDS table does not
    name. authFunnelStart sends the code, authFunnelCheckpoint the topic and
    the three marks (tutorialCompleted, firstReleaseId, verificationId, the
    last an id and never the answer), authFunnelAttach joins them at sign in.
    Every other send says so at its own control. */
 h+=accGroup('What is sent','',
   'A first visit sends our server a random code made for this browser and the '
   +'topic you pick under What brought you here. After that it sends a mark when '
   +'you finish the opening, finish your first release, or answer What changed. '
   +'What you answered is not sent. When you use the app, write a story, release a new place, '
   +'do a ritual or finish a challenge level, it sends one word for which step, at most once a day, '
   +'and nothing that says who. A sign in sends your email and password and '
   +'joins those marks to your account. What you say or type to SeaQ in Talk goes '
   +'through our server to OpenAI, which writes her reply and may point out one heavy thing you said, with names and places taken out '
   +'first. So does a short brief about you, fresh each turn: your CQ, laws, feelings, avatar, last release and practice, what your name is read to mean and your birth signs, '
   +'and, while Use my past entries is on, short dated excerpts of up to three past entries when what you say touches them or you ask. When what you say brings one up, up to three things SeaQ remembers go too. OpenAI keeps it for up to its stated retention. A story you press Release on, while signed in, goes through our server to OpenAI, which writes the release, and our server does not keep it. '
   +'Once a day while you are signed in, and again after a new story or release, three times a day at most, your record, stories included, goes through our server to OpenAI, which writes your daily reading. Our server does not keep it. The switch for it is under This device. '
   +'While you talk with SeaQ, the sound of your voice goes through our server to ElevenLabs, which turns it into text. We do not keep it. Your browser\'s own speech service may hear it too. Feedback, dictation, the voice that reads '
   +'a release, payment and Keep my record on my account each say what they '
   +'send where you use them.');
 /* THE FULL PAGES, beside the short version above. A row is the action row
    the community door already is, a link dressed as the button, because a
    press here opens a page and changes nothing on this device. */
 h+=accGroup('The full pages',
   '<div class="ac-row ac-act"><span class="ac-rl">What we keep, what leaves this device, '
   +'and which companies get it</span><a class="btn" id="acprivacy" href="'+LEGAL_PAGES.privacy[1]
   +'" target="_blank" rel="noopener noreferrer">'+LEGAL_PAGES.privacy[0]+'</a></div>'
   +'<div class="ac-row ac-act"><span class="ac-rl">What Atüned is and is not, and the rules '
   +'for using it</span><a class="btn" id="acterms" href="'+LEGAL_PAGES.terms[1]
   +'" target="_blank" rel="noopener noreferrer">'+LEGAL_PAGES.terms[0]+'</a></div>',
   'Both open on atuned.world in a new tab.');
 /* PAST ENTRIES, 19 December: the yes given at sign up (ui/login.js) is
    turned off, or on, here. Off until the person says yes, ruling 262. */
 if(typeof memListHtml==='function')h+=memListHtml();
 h+=accGroup('This device',
   accTog('Let SeaQ use AI','acai',aiOn(),'',null,
    'On: your words go to OpenAI so it can write and speak, with names and places taken out first. Off: this device answers, in writing, and nothing goes to the AI.')
   +accTog('Use my past entries to connect patterns','acpast',typeof srcPastOn==='function'&&srcPastOn(),'',null,
    'SeaQ may link what you say now to your earlier entries on this device. '+(SRC_TALK_MODEL_ENABLED?'On until you turn it off.':'Off until you turn it on.'))
   /* the dashboard's totals (ui/meter.js): drawn only once METER_ON is true,
      and on until the person turns it off */
   +(typeof METER_ON!=='undefined'&&METER_ON?accTog('Share counts','acshare',mtShareOn(),'',null,
    'Totals about how the app is used go to our server, with nothing that says who. Never your words.'):'')
   +accTog('Write my daily reading with AI','acday',typeof mirrorDayOn==='function'&&mirrorDayOn(),'',null,
    'On, your record goes through our server to OpenAI once a day while you are signed in. Off, this device writes the reading.')
   /* CQ'S EARS, 24 December (ui/ears.js). Beside the other choice about
      talking with SeaQ; on until turned off, the team's pick. */
   +accTog('Let ElevenLabs hear you when you talk with SeaQ','acears',earsOn(),'',null,
    'On: the sound of your voice goes to ElevenLabs, which turns it into text. We do not keep it. Off: only your browser hears you.')
   +accRow('Snapshots on file',snaps,{num:true})
   +accRow('Storage',STORE_BOUND?'writing':'blocked'),
   STORE_BOUND?'If a save fails, it tells you.'
    :'Storage is blocked in this browser, so nothing you do here will survive '
     +'a reload. Export is the only way to keep it.');
 /* "WHO HAS SIGHT" WAS TEAM SHORTHAND. The owner said he did not know what
    sight meant, so a customer would not either. Same disclosure, same three
    duties CLAUDE.md names for a practitioner grant: explicit consent, a
    visible list, and revocation. "Never a silent default" said the same as
    the first sentence in the team's words, and came out with it. */
 /* LIVE SINCE ROUND PS, 26 November: ui/praclive.js draws the real list,
    each practitioner with their two switches and Disconnect, and the box a
    practitioner's link goes in. The group below is what a build without that
    file still says, word for word. */
 if(typeof pracPrivacyHtml==='function')h+=pracPrivacyHtml();
 else h+=accGroup('Who can see this',
   accRow('People who can see this record','nobody'),
   'Nobody sees this but you. A practitioner can see it only after you say yes. '
   +'Each yes is listed here by name, with what they see and the date you gave '
   +'it, and one press on the row takes it back.');
 /* THE MODEL SWITCH IS GONE, WP2a-4. It was drawn, it wrote ui.model, and
    nothing read ui.model: no story trains any model and research sharing is
    not offered at launch, so a switch promising either was a control with no
    effect. The field stays in the blank profile (engine/schema.js) so a saved
    profile that carries it still loads. */
 /* LOAD IS THE THIRD CONTROL OF THIS SET, AND IT HAD NO DOOR AT ALL.
    The importer was written inside profileSheet in ui/panels.js and nothing in
    the app opens profileSheet: measured in the built product, the token appears
    twice, the definition and one call inside itself. So a person finished the
    web reading, saved a real record, and had nowhere to put it.
    It goes here rather than in a sheet of its own because Export and Delete are
    already here and load is the inverse of export. A person holding a record
    file looks where the other two record controls are, and this is the surface
    that already says what is held and where. */
 h+=accGroup('Load a record',
   recordImportHtml('ac'),
   /* "the whole handoff" is CO-26's own word, "Keep it: it is the handoff",
      and "validated" is the boundary function's name. Said as what happens. */
   'The web reading saves your answers as a file. Load it here. Nothing on '
   +'this device changes unless the whole file loads, and if it does not, '
   +'this says which field failed.');
 h+=/* A HEADING IS A THING A PERSON WOULD SAY. This one read "Getting It Out,
   And Getting Rid Of It": seven words, a comma, and a conjunction capitalised
   in a file that is otherwise in title case. It names two controls, so it
   says their two names. */
 accGroup('Export and delete',
   accAct('Export this record','acexp',{btn:'Copy'})
   +accAct('Delete this record','acdel',{btn:'Delete',danger:true}),
   /* "There is no store yet" stopped being true when the server shipped: it
      holds the sign in and the first visit's code, topic and marks, and this
      button reaches neither. The record itself is not there, because the sync
      in ui/auth.js never runs. */
   'Delete removes this record from this browser now, and it cannot be undone. '
   +(accSynced()?'The copy on your account is not touched by it. Turn off Keep my record '
     +'on my account, under Account, to remove that one. '
    :'Our server has no copy of it, so there is no other copy unless you made one. ')
   +'Our server does keep your sign in, if you made one, and what your first '
   +'visit sent. Delete does not reach those. Delete this account, under Account, '
   +'removes the sign in.');
 return h;}

/* ---------- 4.5 billing. almost entirely real, ported not rebuilt ---------- */
function accBilling(m){
 /* the plan's line stands over the tiers and its one button on the card in
    force, ui/plans.js. No invoices row and no card paragraph here: both are
    the four short facts at the foot. */
 if(typeof planTiersCss==='function')planTiersCss();
 if(typeof planTiersHtml!=='function')return planSection(m);
 var o={brief:true}, plan=planSection(m,o);
 return planTiersHtml({tier:plan,ground:o.ground,man:o.man});}

/* ---------- 4.6 help ---------- */
/* THE COMMUNITY DOOR, 2 October. The owner: "the community work is on
   Discord so there needs to be a doorway to Discord as well." The invite link
   is the owner's to make, from his own Discord server, and it does not exist
   yet (WAITING-ON-YOU.md item 13). It is not a secret: an invite link is made
   to be handed out, so it lives here in the open, and this is the one place it
   is written. Paste it between the quotes and rebuild.

   EMPTY SAYS NOT OPEN YET, AND A WRONG ONE SAYS THE SAME. A door that opens
   onto Discord's "invite invalid" page is a dead button in a new tab, so the
   link only becomes a door when it is an https invite on one of Discord's own
   two invite hosts. Anything else, a typo or a link to some other site pasted
   here by mistake, stays a stub and never reaches a person as a link. */
var COMMUNITY_INVITE='https://discord.gg/VRP8NApj2d';
function commInvite(){
 var u=String(COMMUNITY_INVITE||'').trim();
 return /^https:\/\/(discord\.gg|discord\.com\/invite)\/[A-Za-z0-9-]{2,64}\/?$/.test(u)?u:'';}
/* THE HELP PAGE, 31 December. The owner: "do we need a help page? We should
   probably have one designed. Got an FAQ page. And how to contact us through
   Discord. They should log in and create an account." So the way to reach us
   leads, then the answers, then the small print. */
var HELP_PAGE=LEGAL_PAGES.help[1];
var HELP_QA=[
 ['How do I start?','Open Story and write what happened, or say it out loud. Atüned reads your words and shows each place it found in your body.'],
 ['What if it reads me wrong?','On your first story, press Not me and that place stays out of your release. Press Correct it and say what is off.'],
 ['What should I feel?','There is no right feeling. You might notice less pressure, more room, or nothing at first. Nothing changed is a real answer, and it is kept like any other.'],
 ['Where are my stories kept?','In this browser, on this device. A copy goes to your account only if you turn on Keep my record on my account. Clear this browser and the stories go with it, so export a copy first, under Privacy.'],
 ['How do I change or stop my plan?','Open Billing and press Manage billing. A plan you stop stays on until the last day you paid for.'],
 ['Is this medical care?','No. It does not diagnose, treat or prevent anything. If you are under care, stay under it.']];
function accHelpTile(id,nm,ic){
 return '<button class="hp-t" id="'+id+'" type="button"><svg viewBox="0 0 24 24" aria-hidden="true">'+ic+'</svg><span>'+esc(nm)+'</span></button>';}
function accHelp(){
 var inv=commInvite();
 var h='<div class="hp-lead"><svg class="hp-ic" viewBox="0 0 24 24" aria-hidden="true">'
   +'<path d="M4 6.5h16v10h-8.2L7.5 20v-3.5H4z"/><path d="M8.5 11.5h.1M12 11.5h.1M15.5 11.5h.1"/></svg>'
  +'<div class="hp-tx"><h3>Talk to us on Discord</h3>'
  +'<p data-say="disclosure">Discord is a free chat app. Log in there, or create a free account, and you are in our room. '
  +'Nothing from this app goes with you.</p></div>'
  +(inv?'<a class="btn pri" id="accomm" href="'+esc(inv)+'" target="_blank" rel="noopener noreferrer">Open Discord</a>'
   :accStub('Discord','not open yet'))+'</div>';
 h+='<div class="hp-ts">'
  +accHelpTile('achelpq','Ask a question','<circle cx="12" cy="12" r="8.4"/><path d="M9.6 9.6a2.5 2.5 0 114 2.4c-.9.6-1.6 1-1.6 2"/><path d="M12 17.1v.1"/>')
  +accHelpTile('achelpb','Report a problem','<path d="M12 4.2l8.6 15H3.4z"/><path d="M12 10v4.4M12 17v.1"/>')
  +accHelpTile('achelpc','Leave a comment','<path d="M5 19l1-4L16.2 4.8a1.8 1.8 0 012.6 0l.4.4a1.8 1.8 0 010 2.6L9 18z"/>')+'</div>';
 h+='<div class="ac-grp hp-qa"><div class="ac-gh">Questions</div>'
  +HELP_QA.map(function(q){return '<details name="hpqa"><summary>'+esc(q[0])+'<i aria-hidden="true"></i></summary>'
    +'<p data-say="reading">'+esc(q[1])+'</p></details>';}).join('')
  +'<a class="hp-more" href="'+HELP_PAGE+'" target="_blank" rel="noopener noreferrer">All questions</a></div>';
 h+=accGroup('Around the app',
   accAct('How to read the wheel','achowto',{btn:'Open'})
   +accAct('Rate the product','acrate',{btn:'Rate'})
   +accAct('Product feedback','acsurv',{btn:'Open'}));
 /* A RETRY HAS A DOOR. The drain runs on every Send, so without this a held
    entry only left when the person wrote another one, which is a queue that
    asks for more words to move the old ones. */
 var nq=obCount();
 h+=accGroup('What is waiting',
   accRow('Outbox',nq?nq+' waiting':'\u2013',{num:false})
   +(nq&&typeof SEND_HOST==='function'?accAct('Try sending them again','acobsend',{btn:'Send now'}):''),
   nq?'What you wrote is kept here until the server takes it, and nothing is '
    +'thrown away while it waits.'
   :'Nothing waiting.');
 /* WHEN IT WAS MADE, M89. The policies' own dates wait on M64, whose drafts
    still read a placeholder, so no date is written for them here. The day
    this file was built is true, and it is read off the stamp, never typed. */
 var bs=accBuild();
 h+=accGroup('This build',
   accRow('Updated',bs.day||'–')
   +accRow('Build',bs.id||'not stamped')
   +accRow('Version',bs.ver||'not stamped'),
   'Quote this when you report something.');
 return h;}
/* THE BUILD STAMP, READ WHERE BUILD.sh WRITES IT. Help asked for BUILD_ID and
   VERSION, two names nothing in the product defines, so every build printed
   "not stamped" and "alpha" over a root element carrying the real stamp, and
   every piece of feedback went out marked alpha. The stamp is
   "v<commits> <commit> <yyyy-mm-dd hh:mm>" in UTC, so the day is printed in
   UTC as well, or it would read a day early west of Greenwich. */
function accBuild(){
 var s=''; try{s=document.documentElement.getAttribute('data-build')||'';}catch(e){}
 var m=/^(v\d+) ([0-9a-f]{4,40}) (\d{4})-(\d{2})-(\d{2}) \d{2}:\d{2}$/.exec(s);
 if(!m)return {ver:'',id:'',day:''};
 var day='';
 try{day=new Date(Date.UTC(+m[3],+m[4]-1,+m[5])).toLocaleDateString('en-GB',
  {day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});}catch(e){}
 return {ver:m[1],id:m[2],day:day};}

/* EVERY ACCOUNT SECTION WEARS THE SIGN IN SCREEN'S RING, 28 December: one
   hairline circle and seven small open rings in the seat colors, with the
   section's mark in the middle (loginShell, ui/login.js, whose .lr-ring and
   .lr-seat rules draw it). The dark dial read to him as a record, "like I'm
   about to enter a disco". The seven still arrive one after another. */
function accRing(sec){
 var TAU=Math.PI*2;
 var seats=INTRO_COL.map(function(c,i){ var a=TAU/4+i*TAU/7;
  return '<circle class="lr-seat ac-ring" style="--c:'+c+';--d:'+(i*70)+'ms" cx="'+(400+Math.cos(a)*352).toFixed(1)+'" cy="'+(400+Math.sin(a)*352).toFixed(1)+'" r="40"/>';}).join('');
 return '<svg class="ac-dial" viewBox="0 0 800 800" aria-hidden="true"><circle class="lr-ring" cx="400" cy="400" r="352"/>'+seats
  +'<g class="ac-mid" style="color:'+seatCol(sec.b)+'" transform="translate(268 268) scale(11)">'+sec.ic+'</g></svg>';}
/* A REDRAW IS NOT AN ARRIVAL, 27 December. Every press rewrites this page, so
   the dial's rings went dark and drew again, a switch was replaced before its
   knob could slide, and a keyboard lost its place. The rings keep their own
   clock from the arrival (--ac-age), a switch that changed is played from
   where it was, the focus goes back to the same control, and a new section
   fades in. Arrival is read off the body: setTab draws this before it puts
   the tab's class on. */
var ACC_DRAWN={at:0,sec:''};
function accMotionSwitch(id,was){
 var b=$(id); if(!b||b.classList.contains('on')===was)return;
 b.classList.toggle('on',was); void b.offsetWidth; b.classList.toggle('on',!was);}
function accMotionHold(host){
 var f=document.activeElement, key='', sw={};
 if(f&&host.contains(f)){
  key=f.id?'#'+f.id:['data-acs','data-act','data-acd','data-pfo','data-pfd'].map(function(a){
   var v=f.getAttribute(a); return v==null?'':'['+a+'="'+v+'"]';}).join('');}
 host.querySelectorAll('.ac-sw[id]').forEach(function(b){sw[b.id]=b.classList.contains('on');});
 var here=document.body.classList.contains(TABEXTRA[TAB.SETTINGS].cls)&&!!host.querySelector('.ac-hd');
 if(!here)ACC_DRAWN.at=performance.now();
 return {key:key,sw:sw,sec:here?ACC_DRAWN.sec:''};}
function accMotionPlay(host,was){
 host.style.setProperty('--ac-age',Math.round(performance.now()-ACC_DRAWN.at)+'ms');
 Object.keys(was.sw).forEach(function(id){accMotionSwitch(id,was.sw[id]);});
 if(was.key){var f=host.querySelector(was.key); if(f)f.focus({preventScroll:true});}
 if(was.sec&&was.sec!==ACC_OPEN&&!rbStill())
  host.querySelectorAll('.ac-pane,.ac-mid path,.ac-mid circle,.ac-mid rect').forEach(function(e){
   e.animate([{opacity:0},{opacity:1}],{duration:220,easing:MOTION.css.out});});
 ACC_DRAWN.sec=ACC_OPEN;}
/* ---------- the surface ---------- */
function renderAccount(){
 var host=$('settings'); if(!host)return;
 accProfCss();
 var m=(typeof meterRead==='function')?meterRead(CURP):null;
 var who=capName(ownName(CURP&&CURP.name)||'You');
 var ses=(typeof authSession==='function')?authSession():null;
 var body;
 switch(ACC_OPEN){
  case 'profiles':body=accProfiles(); break;
  case 'display': body=accDisplay(); break;
  case 'security':body=accSecurity(); break;
  case 'privacy': body=accPrivacy(); break;
  case 'billing': body=accBilling(m); break;
  case 'help':    body=accHelp(); break;
  default:        body=accAccount();}
 var sec=accSec(ACC_OPEN);
 /* BILLING IS ITS OWN PAGE, 28 December: the sign in screen's ring, "Billing" and the
    address it is billed under, no section strip (planTiersCss, ui/plans.js).
    The profile menu carries every section. */
 var bil=sec.k==='billing';
 var h='<div class="ac-wrap'+(bil?' bil':'')+'"'+(bil?' style="--c:'+seatCol(sec.b)+'"':'')+'>'
  /* plain: this is a person's own name, and title casing a name is a claim
     about how they spell it. de Vries is not De Vries. */
  +'<div class="ac-hd">'+accRing(sec)+(bil?'':'<div class="pm-eye">Account</div>')
  +'<h2 class="kb-h plain">'+esc(bil?sec.nm:who)+'</h2>'
  /* AND THE ACCOUNT IT IS SIGNED IN UNDER, ab691ec on the old line. The header
     named the profile and never the account, and the email stood only on the
     Account section's own row, so Security and Billing, which describe the
     account, did not say which one. A browser can hold several profiles under
     one sign in, so the name alone does not answer it. Signed out there is no
     account to name and no line is drawn, rather than an empty one. */
  +(ses&&ses.email?'<span class="ac-em">'+esc(ses.email)+'</span>':'')
  +'</div>'
  +'<div class="ac-body">'
  +'<nav class="ac-ix" aria-label="Account sections">'
  +ACC_SECS.map(function(s){
    return '<button class="ac-ixb'+(s.k===ACC_OPEN?' on':'')+'" data-acs="'+s.k+'" '
     +'type="button" style="--c:'+seatCol(s.b)+'" aria-current="'+(s.k===ACC_OPEN)+'">'
     +'<span class="ac-gl"><svg viewBox="0 0 24 24" aria-hidden="true">'+s.ic+'</svg></span>'
     +'<span>'+esc(s.nm)+'</span></button>';}).join('')
  +'</nav>'
  +'<section class="ac-pane" style="--c:'+seatCol(sec.b)+'">'
  +'<div class="ac-ph">'+esc(sec.nm)+'</div>'+body+'</section>'
  +'</div></div>';
 var was=accMotionHold(host);
 host.innerHTML=h;
 accWire();
 accMotionPlay(host,was);}
function accWire(){
 var host=$('settings'); if(!host)return;
 if(ACC_OPEN==='privacy'&&typeof pracPrivacyWire==='function')pracPrivacyWire(host);
 host.querySelectorAll('[data-acs]').forEach(function(b){
  b.onclick=function(){ACC_OPEN=b.getAttribute('data-acs'); renderAccount();};});
 /* the profiles section. A form each, so Enter in a name is the same press as
    its button. */
 var gp=$('acgoprof'); if(gp)gp.onclick=function(){ACC_OPEN='profiles'; renderAccount();};
 var pf=$('acpform'); if(pf)pf.onsubmit=function(e){e.preventDefault(); accProfSave();};
 var pn=$('acpnewf'); if(pn)pn.onsubmit=function(e){e.preventDefault(); accProfStart();};
 if(typeof memWire==='function')memWire(host,renderAccount);
 host.querySelectorAll('[data-pfo]').forEach(function(b){
  b.onclick=function(){accProfOpen(b.getAttribute('data-pfo'));};});
 host.querySelectorAll('[data-pfd]').forEach(function(b){
  b.onclick=function(){accProfDelete(b.getAttribute('data-pfd'));};});
 /* a form, so Enter in either field is the same press as Continue. This said
    "Accounts are not live yet" on every press and cleared the password,
    because there was nothing to send it to. There is now, so the press asks,
    and the answer is what gets said: accEnter, below. */
 var si=$('acsignin');
 if(si)si.onsubmit=function(e){ e.preventDefault(); accEnter('signin'); };
 var an=$('acnew'); if(an)an.onclick=function(){ accEnter('signup'); };
 var ao=$('acout'); if(ao)ao.onclick=function(){ accSignOut(); };
 var ci=$('acidcopy'); if(ci)ci.onclick=function(){ accIdCopy(); };
 var dz=$('acdelacc'); if(dz)dz.onclick=function(){ accAccountDelete(); };
 var sy=$('acsync'); if(sy)sy.onclick=function(){ accSyncPress(); };
 var ai=$('acai'); if(ai)ai.onclick=function(){ var ok=aiSet(!aiOn()); renderAccount();
  status(ok?(aiOn()?'SeaQ uses AI.':'Nothing goes to the AI now.'):'That could not be saved.',ok?'':'fail'); };
 var ae=$('acears'); if(ae)ae.onclick=function(){ var r=earsSet(!earsOn()); renderAccount();
  if(!r||!r.ok)status('This browser would not save that. It holds until you close this page.','fail'); };
 var ap=$('acpast'); if(ap)ap.onclick=function(){ if(typeof srcPastSet!=='function')return; srcPastSet(!srcPastOn()); renderAccount(); };
 var sh=$('acshare'); if(sh)sh.onclick=function(){ var ok=mtShareSet(!mtShareOn()); renderAccount();
  if(!ok)status('This browser would not save that. Nothing changed.','fail'); };
 var dy=$('acday'); if(dy)dy.onclick=function(){ if(typeof mirrorDaySet!=='function')return; mirrorDaySet(!mirrorDayOn()); renderAccount(); };
 var gi=$('acgoiq'); if(gi)gi.onclick=function(){setTab(TAB.QUESTIONS); render();};
 var ob=$('acob'); if(ob)ob.onclick=function(){
  if(typeof sheetShut==='function')sheetShut();
  if(typeof obOpen==='function')obOpen(true);};
 /* the same three steps and the same setter as the bar menu. Two doors onto
    one setter is not a duplicate: one is for changing it while looking at the
    instrument, the other for finding it when you do not know where it is. */
 var d=$('acdens'), now=densGet();
 if(d){d.innerHTML=DENS.map(function(x){
   return '<button type="button" class="dens-opt'+(x[0]===now?' on':'')+'" data-acd="'+x[0]+'" '
    +'aria-pressed="'+(x[0]===now)+'"><b>'+esc(x[1])+'</b><em>'+esc(x[2])+'</em></button>';}).join('');
  d.querySelectorAll('[data-acd]').forEach(function(b){
   b.onclick=function(){densSet(b.getAttribute('data-acd')); renderAccount();};});}
 var th=$('acthemes');
 if(th){th.innerHTML=LIGHTINGS.map(function(t){
   return '<button type="button" data-act="'+t[0]+'" aria-pressed="'+(S.theme===t[0])+'" data-tip-t="'+esc(t[1])+'" data-tip="'+esc(t[2])+'">'
    +'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+t[3]+'"/></svg>'
    +'<span>'+esc(t[1])+'</span></button>';}).join('');
  th.querySelectorAll('[data-act]').forEach(function(b){
   b.onclick=function(){var k=b.getAttribute('data-act'); setLighting(k); renderAccount();
    var n=document.querySelector('#acthemes [data-act="'+k+'"]'); if(n)n.focus();};});}
 var q=$('acquiet');
 if(q)q.onclick=function(){uiSet('quiet',!(CURP.ui&&CURP.ui.quiet)); renderAccount();};
 /* turned on, it plays the commonest one at once, so the person hears what
    they turned on and can set the volume by it. Only once the save landed. */
 var sx=$('acsfx');
 /* A DEVICE SETTING, NOT A PROFILE WRITE. This went through uiSet, which saves
    the profile, so on a worked example turning sound off answered "Nothing
    saved on a worked example." sfxSwitch writes the browser's own store, says
    what it did, and plays the keep whenever it ends up on, saved or not,
    because what a person hears is the state and not the write. */
 if(sx)sx.onclick=function(){var want=!sfxIsOn();
  sfxSwitch(want); if(want&&typeof sfx==='function')sfx('kept'); renderAccount();};
 var pu=$('acpulse');
 if(pu)pu.onclick=function(){sfxPulseSwitch(!sfxPulseOn()); renderAccount();};
 var gs=$('acguides');
 if(gs)gs.onclick=function(){guideSwitch(!guideOn()); renderAccount();};
 if(typeof PP_PAGES!=='undefined')Object.keys(PP_PAGES).forEach(function(g){
  var t=$('acpp-'+g);
  if(t)t.onclick=function(){pagePopSwitch(g,!pagePopOn(g)); renderAccount(); var n=$('acpp-'+g); if(n)n.focus();};});
 var pr=$('acprac');
 /* a device setting and not a profile write: see pracOn in ui/practitioner.js */
 if(pr)pr.onclick=function(){pracSwitch(!pracOn()); renderAccount();};
 var ex=$('acexp');
 /* THE CLIPBOARD ANSWERS LATER. writeText returns a promise, and this said
    "copied" the moment it was asked, so a refused write (permission denied,
    or the page not focused) read as a backup the person did not have, and the
    rejection fell out as a page error. The line waits for the answer now. A
    missing clipboard throws inside the promise and lands in the same refusal. */
 if(ex)ex.onclick=function(){var t=pExport(); if(t==null)return;
  new Promise(function(res){res(navigator.clipboard.writeText(t));}).then(
   function(){status('Record copied to the clipboard.','ok');},
   function(){status('Could not reach the clipboard. Nothing was copied.','fail');});};
 var dl=$('acdel');
 if(dl)dl.onclick=function(){accDelete();};
 /* the same importer the profile sheet draws, under its own ids, and the page
    redraws on a load that landed because the record's own name is printed on it */
 if(typeof recordImportWire==='function')recordImportWire('ac',function(){renderAccount();});
 /* helpSheet() opens the sheet itself and returns nothing; wrapping it in
    another sheetOpen() here opened the right sheet and then immediately
    overwrote it with the literal word "undefined". Found by uiux-architect,
    31 October, reproducing the real button press. */
 var hw=$('achowto'); if(hw)hw.onclick=function(){helpSheet();};
 var ac=$('achelpc'); if(ac)ac.onclick=function(){obCompose('comment');};
 var os=$('acobsend'); if(os)os.onclick=function(){obFlush(os);};
 var aq=$('achelpq'); if(aq)aq.onclick=function(){obCompose('question');};
 var ab=$('achelpb'); if(ab)ab.onclick=function(){obCompose('bug');};
 var ar=$('acrate');  if(ar)ar.onclick=function(){obCompose('rating');};
 var as=$('acsurv');  if(as)as.onclick=function(){obCompose('feedback');};
 planWire();
 if(typeof planTiersWire==='function')planTiersWire();}
/* THE SIGN IN PRESSES. The request and every sentence it can end in are
   ui/auth.js's; what is here is the waiting and the redraw. A signed in
   section is a different set of rows, so a yes redraws the section and a no
   leaves the form exactly as it was, typed values included, so the fix is one
   field. The redraw comes before the status line, because renderAccount does
   not touch the status line and the order makes the sentence the last thing
   written. Both controls wait while a request is out, so a second press
   cannot send a second request under the first one's answer. */
var ACC_BUSY=false, ACC_GONE=null;
function accBusy(on){
 ['acgo','acnew','acout','acdelacc'].forEach(function(id){ var b=$(id); if(b){ b.disabled=!!on; b.classList.toggle('ac-wait',!!on); } });}
function accEnter(route){
 if(ACC_BUSY||typeof authEnter!=='function')return false;
 var m=$('acmail'), pw=$('acpass');
 ACC_BUSY=true; accBusy(true);
 status(route==='signup'?'Creating the account.':'Checking with the server.');
 authEnter(route,m?m.value.trim():'',pw?pw.value:'').then(function(r){
  ACC_BUSY=false;
  if(r.ok){ renderAccount(); status(r.say,r.kept?'ok':'fail'); return; }
  accBusy(false); status(r.say,'fail'); });
 return true;}
/* THE PROFILE MENU, round OI. His words: "for the profile, I want a drop down
   that has the left menu settings there. And if I click settings, then it
   takes me to this single page." and "for my profile, it gave me a logout".
   The profile button used to go straight to the Settings page. It opens a menu
   now: the page's own left index (ACC_SECS) as quick doors, each opening the
   page on that section, then Settings, which opens the single page where it
   was left, and Sign out only while signed in. The rows are read off ACC_SECS
   and not typed, so a new section appears here the moment it exists. */
/* THE TWO WORKSHOP ROWS ARE THE OWNER'S, 27 December. Talk test and Message log stood in every person's
   menu. They show on the owner's own route (#mvpa, the server's word, planOwnerOn) and on a local build
   opened with ?dev=1, which is where their gates run */
function profOwnerTools(){
 return (typeof planOwnerOn==='function'&&planOwnerOn())||(typeof DEV_SKIP!=='undefined'&&!!DEV_SKIP);}
function profMenuShut(){
 var m=document.getElementById('profmenu'), b=document.getElementById('profbtn');
 if(m)m.hidden=true; if(b)b.setAttribute('aria-expanded','false');}
function profMenuGo(k){
 profMenuShut();
 if(k)ACC_OPEN=k;
 setTab(TAB.SETTINGS);}
function profMenu(){
 var b=document.getElementById('profbtn'); if(!b)return;
 var m=document.getElementById('profmenu');
 if(!m){
  m=document.createElement('div'); m.id='profmenu'; m.className='pmenu'; m.setAttribute('role','menu');
  m.setAttribute('aria-label','Profile'); m.hidden=true; document.body.appendChild(m);
  document.addEventListener('click',function(e){
   var x=document.getElementById('profmenu'); if(!x||x.hidden)return;
   if(e.target.closest&&(e.target.closest('#profmenu')||e.target.closest('#profbtn')))return;
   profMenuShut();});
  document.addEventListener('keydown',function(e){
   var x=document.getElementById('profmenu'); if(!x||x.hidden)return;
   if(e.key==='Escape'){profMenuShut(); var pb=document.getElementById('profbtn'); if(pb)pb.focus(); return;}
   if(e.key==='ArrowDown'||e.key==='ArrowUp'){
    var it=[].slice.call(x.querySelectorAll('[role^=menuitem]:not([hidden])')), i=it.indexOf(document.activeElement);
    i=e.key==='ArrowDown'?(i+1)%it.length:(i-1+it.length)%it.length; it[i].focus(); e.preventDefault();}});}
 if(!m.hidden){profMenuShut(); return;}
 /* the same name the bar's chip prints, so the menu header never says You
    over a chip that says Lance (pselOwnName, ui/personas.js) */
 var cn=(typeof CURP!=='undefined'&&CURP&&typeof CURP.name==='string')?CURP.name.trim():'';
 var who=ownName(cn)?capName(cn):(typeof pselOwnName==='function'?pselOwnName():'Profile');
 var ses=(typeof authSession==='function')?authSession():null;
 var sfxOn=sfxIsOn();
 m.innerHTML='<div class="pm-who">'+esc(who)+(ses?'<span>'+esc(ses.email)+'</span>':'')+'</div>'
  +profMenuPhone()
  +ACC_SECS.map(function(s){
   return '<button type="button" role="menuitem" class="pm-it" data-pms="'+s.k+'" style="--c:'+seatCol(s.b)+'">'
    +'<span class="ac-gl"><svg viewBox="0 0 24 24" aria-hidden="true">'+s.ic+'</svg></span>'
    +'<span>'+esc(s.nm)+'</span></button>';}).join('')
  +'<div class="pm-sep" role="separator"></div>'
  +((typeof bedCan==='function'&&bedCan())
   ?'<button type="button" role="menuitemcheckbox" class="pm-it pm-sfx" data-pmsfx="1" aria-checked="'+sfxOn+'">'
    +'<span class="ac-gl"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 9.5h3l4-3.5v12l-4-3.5h-3z"/>'
    +'<path d="M15.2 9.2a4 4 0 010 5.6M17.6 7a7 7 0 010 10"/></svg></span>'
    +'<span>Sound effects</span><span class="pm-sw" aria-hidden="true"><i></i></span></button>':'')
  /* SCREEN GUIDES, 21 November, his words: "a pop-up tutorial for each
     screen that the user can deactivate". The one switch for every screen's
     guide circle, a device setting like the sound row above and drawn in
     the same switch row style. The writer is guideSwitch, ui/guide.js. */
  +((typeof guideOn==='function')
   ?'<button type="button" role="menuitemcheckbox" class="pm-it pm-sfx" data-pmguide="1" aria-checked="'+guideOn()+'">'
    +'<span class="ac-gl"><svg viewBox="0 0 24 24" aria-hidden="true">'+GD_IC.guide+'</svg></span>'
    +'<span>Screen guides</span><span class="pm-sw" aria-hidden="true"><i></i></span></button>':'')
  /* PRACTITIONER MODE, IN THE MENU HE OPENED, round RB. His words: "the
     practitioner page is not present and nor is the practitioner toggle
     present under the user profile." Both were true of this menu and of
     nothing else: the switch has lived since round LL in Settings, Account,
     as the fifth group, under the sign in form and below the fold at 1600
     and at 390, and this menu, which is what the profile button opens, never
     carried it. With the switch off the door is shut, so the page could not
     be found either. Round OD's "could not reproduce" pressed #acprac by id
     and so never met the problem, which is where the switch was, not
     whether it worked.
     The same switch and the same writer as the Account row, pracSwitch: a
     device setting, never a profile write. pm-sfx is this menu's switch row
     style, borrowed and not copied. Clients is the door itself, shown only
     while the mode is on, so the switch leads straight to the page. */
  +((typeof pracOn==='function')
   ?'<button type="button" role="menuitemcheckbox" class="pm-it pm-sfx" data-pmprac="1" aria-checked="'+pracOn()+'">'
    +'<span class="ac-gl"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8.4" r="3.2"/>'
    +'<path d="M3.4 19.4a5.6 5.6 0 0111.2 0M16 8h4.6M16 12h4.6M17.6 16h3"/></svg></span>'
    +'<span>Practitioner mode</span><span class="pm-sw" aria-hidden="true"><i></i></span></button>'
    +(pracOn()?'<button type="button" role="menuitem" class="pm-it" data-pmclients="1">'
     +'<span class="ac-gl"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="9" r="2.8"/>'
     +'<circle cx="16" cy="9" r="2.8"/><path d="M3 19a5 5 0 0110 0M11 19a5 5 0 0110 0"/></svg></span>'
     +'<span>Clients</span></button>':'')
   :'')
  /* THE STORE, 29 December, the switch and the row under it on practitioner
     mode's own pattern (ui/store.js) */
  +((typeof shopOn==='function')
   ?'<button type="button" role="menuitemcheckbox" class="pm-it pm-sfx" data-pmshop="1" aria-checked="'+shopOn()+'">'
    +'<span class="ac-gl"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 8.5h13l-1 11h-11z"/>'
    +'<path d="M9 8.5V7a3 3 0 016 0v1.5"/></svg></span>'
    +'<span>Store mode</span><span class="pm-sw" aria-hidden="true"><i></i></span></button>'
    +(shopOn()?'<button type="button" role="menuitem" class="pm-it" data-pmstore="1">'
     +'<span class="ac-gl"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 4.5H12l7.5 7.5-7.5 7.5L4.5 12z"/>'
     +'<circle cx="8.8" cy="8.8" r="1.4"/></svg></span><span>Store</span></button>':'')
   :'')
  /* DISCORD FEEDBACK, 3 October. His words: "Put Discord feedback in the
     profile. And when a person selects it, it takes them to the feedback page,
     that dumps the data into the customer service support on Discord. And they
     can join the Discord channel." The feedback page is the one Help already
     has, Write to us and the Community door on one surface, so this row opens
     Help and the comment sheet over it rather than a second compose surface
     that would need its own boundary, its own outbox and its own disclosure.
     Shutting the sheet leaves the person on the page with the outbox line and
     the join door. Help's own colour, because it opens Help. */
  +'<button type="button" role="menuitem" class="pm-it" data-pmfb="1" style="--c:'+seatCol(accSec('help').b)+'">'
  +'<span class="ac-gl"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 5.5h15v10h-8l-4.5 3.5v-3.5H4.5z"/>'
  +'<path d="M8.5 10.5h7"/></svg></span><span>Discord feedback</span></button>'
  /* THE JOIN DOOR IS ONLY A ROW WHEN IT GOES SOMEWHERE. The invite link does
     not exist yet: it is the owner's to make from his own Discord server, and
     COMMUNITY_INVITE in the Help section above is the one place it is
     written. Until it holds a real Discord invite, commInvite answers empty
     and there is no row, because a menu item is a press and a press that says
     "not open yet" is the dead button the stub rows on Help exist to avoid.
     Help still carries the stub, which is where the reason fits. */
  +(commInvite()?'<a role="menuitem" class="pm-it" href="'+esc(commInvite())+'" target="_blank" '
   +'rel="noopener noreferrer" data-pmjoin="1" style="--c:'+seatCol(accSec('help').b)+'">'
   +'<span class="ac-gl"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 4.5h6v6M19.5 4.5l-8 8"/>'
   +'<path d="M17.5 13.5v5a1 1 0 01-1 1h-11a1 1 0 01-1-1v-11a1 1 0 011-1h5"/></svg></span>'
   +'<span>Join our Discord</span></a>':'')
  /* THE LOG IS REACHABLE WHEN NOTHING IS ON SCREEN. The dock shows for three
     seconds, so its Log button is only there while a message is, and a person
     who looked away needs a door that does not depend on timing. */
  +(profOwnerTools()?'<button type="button" role="menuitem" class="pm-it" data-pmlog="1">'
  +'<span class="ac-gl"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6.5h14M5 12h14M5 17.5h9"/></svg></span>'
  +'<span>Message log</span></button>':'')
  /* THE TALK TEST, 18 December, his order: three buttons inside the app that
     ask the model a fixed sentence and play the answer, reached without a
     key. Here because this menu is the one the profile button opens, so the
     panel is two presses from any tab (ui/talktest.js has the rest). A ring
     with the voice's two arcs beside it, stroke only. */
  +(profOwnerTools()?'<button type="button" role="menuitem" class="pm-it" data-pmtalk="1">'
  +'<span class="ac-gl"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="12" r="4.5"/>'
  +'<path d="M16 9a4 4 0 010 6M18.6 6.6a7.4 7.4 0 010 10.8"/></svg></span>'
  +'<span>Talk test</span></button>':'')
  /* REMOVED, 11 November, his ruling: "if you can't fix it in 1 batch, turn
     it off in 1 batch." Unlike the other six places this door stood, this
     row was its own static markup calling crisisOpen() directly rather than
     printed by crisisBtn, so zeroing out crisisBtn/crisisReachBtn/
     crisisFloor in ui/crisis.js did not reach it; caught by a real test
     still finding the row after that change, tests/onboarding2.js. profMenu
     below already no-ops cleanly when it finds no [data-pmcrisis] row. */
  +'<button type="button" role="menuitem" class="pm-it pm-all" data-pms="">'
  +'<span class="ac-gl"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/>'
  +'<path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4L18 18M18 6l-1.6 1.6M7.6 16.4L6 18"/></svg></span>'
  +'<span>Settings</span></button>'
  +(ses?'<button type="button" role="menuitem" class="pm-it" data-pmout="1"><span class="ac-gl"><svg viewBox="0 0 24 24" aria-hidden="true">'
   +'<path d="M9 4.5H6.5A1.5 1.5 0 005 6v12a1.5 1.5 0 001.5 1.5H9M14 8l4 4-4 4M18 12H9"/></svg></span><span>Sign out</span></button>':'');
 m.querySelectorAll('[data-pms]').forEach(function(x){
  x.onclick=function(){profMenuGo(x.getAttribute('data-pms'));};});
 var sw=m.querySelector('[data-pmsfx]');
 if(sw)sw.onclick=function(){
  var want=!sfxIsOn();
  sfxSwitch(want); sw.setAttribute('aria-checked',want?'true':'false');
  if(want&&typeof sfx==='function')sfx('kept');};
 var gw=m.querySelector('[data-pmguide]');
 if(gw)gw.onclick=function(){
  var want=!guideOn();
  guideSwitch(want); gw.setAttribute('aria-checked',want?'true':'false');
  /* the phone's row for this screen's guide follows the switch at once */
  var gr=m.querySelector('[data-pmph="guidebtn"]'), gb=document.getElementById('guidebtn');
  if(gr)gr.hidden=!gb||gb.hidden;};
 /* the menu is drawn again with the switch, because the Clients row under it
    comes and goes with the mode, and the focus goes back to the switch so a
    keyboard is left where it pressed. What happened is said on the status
    line only when it was kept: pracSwitch says the failure itself. */
 /* THE CLICK STOPS HERE. The redraw detaches the button that was pressed,
    and the document's own outside-click listener above asks the target
    whether it sits in #profmenu: a detached button does not, so the menu
    shut itself the moment it was drawn again. Measured: the switch turned
    on, the door opened, and the menu was gone. */
 var ps=m.querySelector('[data-pmprac]');
 if(ps)ps.onclick=function(e){
  if(e&&e.stopPropagation)e.stopPropagation();
  var want=!pracOn(), kept=pracSwitch(want);
  profMenuShut(); profMenu();
  var again=document.querySelector('#profmenu [data-pmprac]'); if(again)again.focus();
  if(kept)status(want?'Practitioner mode is on. Clients is in this menu now.'
   :'Practitioner mode is off.','ok');};
 var sh=m.querySelector('[data-pmshop]');
 if(sh)sh.onclick=function(e){
  if(e&&e.stopPropagation)e.stopPropagation();
  var want=!shopOn(), kept=shopSwitch(want);
  profMenuShut(); profMenu();
  var again=document.querySelector('#profmenu [data-pmshop]'); if(again)again.focus();
  if(kept)status(want?'Store mode is on. Store is in this menu now.':'Store mode is off.','ok');};
 var so=m.querySelector('[data-pmstore]');
 if(so)so.onclick=function(e){
  if(e&&e.stopPropagation)e.stopPropagation();
  profMenuShut(); shopOpen();};
 var pc=m.querySelector('[data-pmclients]');
 if(pc)pc.onclick=function(){profMenuShut(); setTab(TAB.PRACTITIONER);};
 /* the page first and the sheet second, because setTab redraws Settings and
    the sheet is the thing that must be on top when the press is over */
 var fb=m.querySelector('[data-pmfb]');
 if(fb)fb.onclick=function(){profMenuGo('help'); obCompose('comment');};
 var jn=m.querySelector('[data-pmjoin]');
 if(jn)jn.onclick=function(){profMenuShut();};
 var lg=m.querySelector('[data-pmlog]');
 if(lg)lg.onclick=function(){profMenuShut(); if(typeof msgLogOpen==='function')msgLogOpen();};
 var tk=m.querySelector('[data-pmtalk]');
 if(tk)tk.onclick=function(){profMenuShut(); if(typeof ttOpen==='function')ttOpen();};
 /* the menu shuts first and focus goes to the profile button, so closing the
    panel puts a keyboard back on the control the menu hung from */
 var cr=m.querySelector('[data-pmcrisis]');
 if(cr)cr.onclick=function(){profMenuShut(); var pb=document.getElementById('profbtn'); if(pb)pb.focus();
  if(typeof crisisOpen==='function')crisisOpen();};
 var o=m.querySelector('[data-pmout]');
 if(o)o.onclick=function(){profMenuShut(); if(typeof accSignOut==='function')accSignOut();};
 profMenuPhoneWire(m);
 var r=b.getBoundingClientRect();
 m.style.top=(r.bottom+8)+'px'; m.style.right=Math.max(8,window.innerWidth-r.right)+'px';
 m.hidden=false; b.setAttribute('aria-expanded','true'); b.setAttribute('aria-haspopup','menu');
 var f=m.querySelector('[role^=menuitem]:not([hidden])'); if(f)f.focus();}
/* THE TOP LINE'S CIRCLES ARE ROWS HERE ON A PHONE, 26 December. The phone's
   top line is the logo and the profile, so search, the screen guide and the
   profile loader open from this menu. Each row presses the control the
   computer draws, so there is one search, one guide and one loader. The guide
   row is there when the guide's own circle would be. */
function profMenuPhone(){
 if(!window.matchMedia||!matchMedia('(max-width:720px)').matches)return '';
 var gb=document.getElementById('guidebtn');
 function row(k,nm,ic,off){return '<button type="button" role="menuitem" class="pm-it" data-pmph="'+k+'"'+(off?' hidden':'')+'>'
  +'<span class="ac-gl"><svg viewBox="0 0 24 24" aria-hidden="true">'+ic+'</svg></span><span>'+nm+'</span></button>';}
 return row('srchbtn','Search the codex','<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>')
  +row('guidebtn','Guide to this screen','<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.6a2.5 2.5 0 1 1 3.5 2.7c-.8.4-1.1.9-1.1 1.7M12 17v.2"/>',!gb||gb.hidden)
  +row('ploadbtn','Load a profile','<circle cx="9" cy="8.4" r="3.2"/><path d="M3.4 19.4c0-3.2 2.5-5 5.6-5s5.6 1.8 5.6 5M15.4 5.4a3.2 3.2 0 0 1 0 6.1M17.6 14.6c1.9.6 3 2.2 3 4.8"/>')
  +'<div class="pm-sep" role="separator"></div>';}
function profMenuPhoneWire(m){
 m.querySelectorAll('[data-pmph]').forEach(function(x){
  x.onclick=function(e){
   /* stopped here, or the loader's own outside-click listener shuts it again */
   e.stopPropagation(); profMenuShut();
   var pb=document.getElementById('profbtn'); if(pb)pb.focus();
   var t=document.getElementById(x.getAttribute('data-pmph')); if(t)t.click();
   if(x.getAttribute('data-pmph')==='ploadbtn'){
    var f=document.querySelector('#pload .pl-i[aria-pressed="true"]')||document.querySelector('#pload .pl-i');
    if(f)f.focus();}};});}
function accSignOut(){
 if(ACC_BUSY||typeof authSignOut!=='function')return false;
 ACC_BUSY=true; accBusy(true);
 status('Signing out.');
 authSignOut().then(function(r){
  ACC_BUSY=false; renderAccount(); status(r.say,r.ok?'ok':'fail'); });
 return true;}
/* DELETE THE ACCOUNT, the press. The confirm says the three things a person
   needs before an act that cannot be undone: a paid plan stops today and not
   at the month's end, the account goes from our server, and the record on
   this device stays. Nothing is sent on a no. The request and every sentence
   it can end in are ui/auth.js's, as sign in's are. */
function accAccountDelete(){
 if(ACC_BUSY||typeof authAccountDelete!=='function')return false;
 var s=authSession(); if(!s)return false;
 if(!confirm('Delete the account '+s.email+'?\n\nA paid plan is cancelled first, today, so nothing '
  +'more is charged. Your email, password and sign in go from our server. It cannot be undone.'
  +'\n\nThis record stays on this device.'))return false;
 ACC_BUSY=true; accBusy(true);
 status('Deleting the account.');
 authAccountDelete().then(function(r){
  ACC_BUSY=false;
  if(r.ok)ACC_GONE=r.lines;
  renderAccount(); status(r.say,(r.ok&&r.kept)?'ok':'fail'); });
 return true;}
/* ONE WRITER FOR THE UI PREFERENCES ON THE PROFILE, so a missing ui object on
   an older profile is filled here rather than at nine call sites. */
/* The third argument names a preference this one excludes, so turning one on
   clears the other in the same write. Binaural and Voice were two saves, and a
   refused second one left a record with both set (PR #246, reproduced 28
   November against 8d9fc106 with the second persist refused). */
function uiSet(k,v,exclusive,enable){
 if(!CURP)return false;
 if(!CURP.ui||typeof CURP.ui!=='object')CURP.ui={};
 CURP.ui[k]=v;
 /* the tone is the person's own once any door has written it: the Quick page's
    start-on default (qpgRender) reads this and never overwrites a choice */
 if(k==='tone')CURP.ui.tonePicked=true;
 if(v&&exclusive)CURP.ui[exclusive]=false;
 if(v&&enable)CURP.ui[enable]=true;
 pSave();
 if(!statusSaved())return false;
 applyUiPrefs(); return true;}
function applyUiPrefs(){
 var q=!!(CURP&&CURP.ui&&CURP.ui.quiet);
 document.body.classList.toggle('quiet',q);
 /* the practitioner door follows its switch. The switch is the device's and
    not the profile's since 2 October, so a change of profile no longer moves
    the door; this still runs on one because a legacy profile that carries the
    old flag is read until the device has been asked. */
 if(typeof pracPaint==='function')pracPaint();}
/* DELETE IS A REAL CONTROL AND IT SAYS EXACTLY WHAT IT DID. It removes this
   record from this browser. The server holds no copy of the record, and what
   it does hold, the sign in and the first visit's marks, this does not touch,
   so it does not claim to have deleted anything from anywhere else, because
   that would be a lie about the one thing a person most needs the truth
   about. */
/* ONE DELETE, TWO DOORS. This was its own splice, and it had two faults the
   profiles section would have copied: the list was cut before the write was
   known to land, so a refused write reported "Could not write" over a list
   already missing the record, and the mirror in PEOPLE[0] was never refilled,
   so a trip to a worked example and back loaded the deleted profile's field
   onto the one left. It goes through the same path as a delete from the list
   now (accProfDelete), which is atomic in the engine and refills the mirror. */
function accDelete(){
 if(!CURP||PROFILES.indexOf(CURP)<0){status('Nothing was deleted.','fail');return false;}
 var ok=accProfDelete(CURP.id);
 if(ok){ACC_OPEN='privacy'; renderAccount();}
 return ok;}

/* ============================================================
   COMPOSING SOMETHING TO SEND, AND THE HONEST FAILURE.

   Every kind in OB_KINDS through one sheet: a comment, a question, a bug, a
   rating and the questionnaire. The rating and the questionnaire carry their
   answers; the other three carry a body. (This said "four kinds" until the
   comment made it wrong, so the kinds are named and not counted.)

   The line above the field is always the same words and it is there before
   anybody types, per the practice: say it at the moment of contribution, not
   in a policy page. The boundary refuses a mail shaped string or a long run of
   digits by name and never strips them, because a silently cut sentence reads
   back as something the person never said. It will not catch a first name in a
   sentence, and nothing here claims that it does.
   ============================================================ */
/* sentence case, because sh-h is capitalised by the sheet */
var OB_TITLE={question:'Ask a question',bug:'Report something broken',
 rating:'Rate the product',feedback:'Product feedback',comment:'Leave a comment'};
/* the three free text kinds and their names on the switch. The bug's name is
   the row's own words, "something broken", because bug is a programmer's word
   and the row a person pressed to get here did not use it. */
var OB_FREE=[['comment','Comment'],['question','Question'],['bug','Something broken']];
function obFree(k){ return OB_FREE.some(function(x){return x[0]===k;}); }
var OB_LEAD={
 comment:'Anything you want the team to know. What works, what does not, what '
  +'you would change.',
 question:'Ask anything about what a reading means, what a control does, or why '
  +'the instrument said what it said.',
 bug:'What did you do, what did you expect, and what happened instead. The build '
  +'string from Help makes it reproducible.',
 rating:'Two questions and about five seconds.',
 feedback:'Three short blocks: what this is, whether the content makes sense, and '
  +'whether the product works. About four minutes.'};
/* THE RATING. Two questions, and neither of them is a star. */
var OB_RATE=[
 {k:'state',q:'How is it working right now?',
  a:['Broken','Rough','Works','Good','Sharp']},
 {k:'again',q:'Would you open it again this week?',
  a:['No','Probably not','Probably','Yes']}];
/* THE QUESTIONNAIRE. The owner's own eleven questions, in the three lenses he
   named. Every one of them survives. What changed is the wording, the response
   type and the order. Two of his were doing two jobs each and are split or
   merged where asking them as one returns an answer actionable neither way. */
var OB_SURVEY=[
 {lens:'What this is',k:'m1',q:'Do you know what this product is for?',
  a:['No idea','Roughly','Yes, I could explain it']},
 {lens:'What this is',k:'m2',q:'Do you know why we are doing this?',
  a:['No','I have a guess','Yes']},
 {lens:'What this is',k:'m3',q:'Who would you hand this to?',
  a:['Nobody','Somebody who is stuck','Somebody who trains hard',
     'Somebody who works with people','Anybody']},
 {lens:'The content',k:'p1',q:'Does the information make sense?',
  a:['No','In places','Yes']},
 {lens:'The content',k:'p2',q:'Do you know what you are reading when a reading prints?',
  a:['No','Some of it','Yes']},
 {lens:'The content',k:'p3',q:'Is the information helpful?',
  a:['It cost me time','Neither','A little','A lot']},
 {lens:'The content',k:'p4',q:'Does the explanation of the problem make sense?',
  a:['No','In places','Yes']},
 {lens:'The content',k:'p5',q:'Does the protocol make sense?',
  a:['No','I understand it and I do not believe it','Mostly','Yes']},
 {lens:'The content',k:'p6',q:'Does the knowledge base make sense?',
  a:['I have not opened it','No','In places','Yes']},
 {lens:'The product',k:'d1',q:'Do you know what you are doing when you open it?',
  a:['No','I work it out each time','Yes']},
 {lens:'The product',k:'d2',q:'How good is it?',
  a:['Bad','Weak','Fine','Good','Very good']},
 {lens:'The product',k:'d3',q:'How would you feel if you could no longer use it?',
  a:['Not bothered','A little disappointed','Very disappointed']}];
var OB_KIND=null, OB_ANS={}, OB_BODY='';
function obCompose(kind){
 OB_KIND=kind; OB_ANS={}; OB_BODY='';
 sheetOpen(obSheet());
 obWire();}
function obSheet(){
 var k=OB_KIND, lim=OB_LIMIT[k]||600;
 var h='<div class="pm-eye">Help</div><p class="sh-h">'+esc(OB_TITLE[k]||'Send')+'</p>'
  +(obFree(k)?'<div class="seg ob-kinds" role="group" aria-label="What this is">'
   +OB_FREE.map(function(x){
    return '<button type="button" data-obk="'+x[0]+'" aria-pressed="'+(x[0]===k)+'">'
     +esc(x[1])+'</button>';}).join('')+'</div>':'')
  +'<p class="sh-p">'+esc(OB_LEAD[k]||'')+'</p>';
 if(k==='rating'||k==='feedback'){
  var list=(k==='rating')?OB_RATE:OB_SURVEY, lens=null;
  h+='<div class="ob-qs">';
  list.forEach(function(q){
   if(q.lens&&q.lens!==lens){lens=q.lens; h+='<div class="ob-lens">'+esc(lens)+'</div>';}
   h+='<div class="ob-q"><div class="ob-qt">'+esc(q.q)+'</div><div class="ob-as">'
    +q.a.map(function(a,i){
      return '<button class="ob-a'+(OB_ANS[q.k]===i?' on':'')+'" type="button" '
       +'data-obq="'+q.k+'" data-obv="'+i+'">'+esc(a)+'</button>';}).join('')
    +'</div></div>';});
  h+='</div>';}
 h+='<div class="ob-f"><label for="obtext">'
  +esc(k==='rating'||k==='feedback'?'What would improve the experience?':'In your words')
  +'</label>'
  /* SAID BEFORE THEY TYPE, not after. Always these words. */
  +'<p class="ob-warn">No names. No addresses. Nothing that identifies you or '
  +'anybody else.</p>'
  +'<textarea id="obtext" maxlength="'+lim+'" rows="5" '
  +'placeholder="'+(k==='bug'?'What you did, what you expected, what happened':'')
  +'"></textarea></div>'
  +'<div class="sh-act"><button class="btn pri" id="obsend" type="button">'
  +(k==='rating'||k==='feedback'?'Send':'Send it')+'</button>'
  +'<button class="btn" id="obcancel" type="button">Cancel</button></div>'
  /* THE DISCLOSURE CHANGED BECAUSE THE FACT DID. "There is nowhere to send
     this yet" was true while no host was bound. One is now, and what it sends
     to is a channel on the team's Discord server, so the line says where it
     lands and who can read it there, before anybody types. Whether that channel
     is private to the team or open to the community is the owner's to set, and
     "anyone who can read that channel" is true either way. */
  /* "Nothing about who you are travels with it" was false: the envelope
     (obSend, below) carries the day, the build, the screen and obBand's
     coherence band. It says what does travel, and what does not. */
  +'<p class="sh-p dim">Kept on this device first, then sent to a channel on our '
  +'Discord server. Anyone who can read that channel can read it. It goes with '
  +'the day, the app version, phone or computer, and whether your coherence reads '
  +'low, middle or high. Your name and email are not attached.</p>';
 return h;}
function obWire(){
 document.querySelectorAll('[data-obq]').forEach(function(b){
  b.onclick=function(){OB_ANS[b.getAttribute('data-obq')]=+b.getAttribute('data-obv');
   var host=document.querySelector('.sheet-bd')||document.body;
   var t=$('obtext'); if(t)OB_BODY=t.value;
   sheetOpen(obSheet()); obWire();
   var t2=$('obtext'); if(t2)t2.value=OB_BODY;};});
 /* the switch redraws the sheet, so what was typed is carried across it the
    way the answer buttons above carry it */
 document.querySelectorAll('[data-obk]').forEach(function(b){
  b.onclick=function(){
   var t=$('obtext'); if(t)OB_BODY=t.value;
   OB_KIND=b.getAttribute('data-obk');
   sheetOpen(obSheet()); obWire();
   var t2=$('obtext'); if(t2)t2.value=OB_BODY;};});
 var c=$('obcancel'); if(c)c.onclick=function(){sheetShut();};
 var s=$('obsend'); if(s)s.onclick=function(){obSend();};}
/* WHAT A DRAIN ENDED IN, AS ONE SENTENCE. Held is said as held and sent only
   as sent, because the drain's state is the only thing that knows. A retry
   carries the reason the host gave, which is ui/auth.js's sentence for what
   the server or the connection did. */
/* THE REASON AN ENTRY WAS TAKEN OUT IS THE DRAIN'S, NOT THIS FILE'S. Both
   lines below said "carried something that identifies a person" for every
   dropped entry, and on 16 October a blank entry and an entry the relay
   refused joined that reason, so the sentence now carries d.dropped, the
   boundary's or the relay's own words, and falls back to the old one only for
   a drain that named none. */
/* the boundary writes its reasons lower case so they can sit inside a longer
   sentence, and the status line is sentence case, so each one is set here */
function obSentence(w){
 w=String(w||'').trim();
 return w.charAt(0).toUpperCase()+w.slice(1)+(/[.?]$/.test(w)?'':'.');}
function obGone(d){
 return obSentence(d.dropped||'it carried something that identifies a person');}
function obSaid(d){
 var many=d.refused>1?d.refused+' waiting entries were':'One waiting entry was';
 var dropped=d.refused?' '+many+' taken out and not sent. '+obGone(d):'';
 switch(d.state){
  case 'sent':   return 'Sent. Thank you.'+dropped;
  case 'empty':  return 'Nothing is waiting to send.';
  case 'busy':   return 'Already sending. What you wrote is held on this device.';
  case 'nohost': return 'Held on this device. There is nowhere to send it yet, so '
   +'it waits in the outbox.';
  case 'refused':return 'Nothing was sent. What was waiting was taken out of the '
   +'outbox. '+obGone(d);
  default:       return 'Held on this device, not sent yet. '+(d.why||'')
   +' It waits in the outbox and nothing has been thrown away.'+dropped;}}
function obFlush(btn){
 if(btn)btn.disabled=true;
 status('Sending.');
 return obDrainAsync().then(function(d){
  /* the redraw first, because renderAccount does not touch the status line and
     the order makes the sentence the last thing written */
  renderAccount();
  status(obSaid(d),d.state==='sent'||d.state==='empty'?'ok':'fail');
  return d;});}
function obSend(){
 var t=$('obtext'), body=t?t.value.trim():'';
 var r=compute();
 var e={kind:OB_KIND, at:new Date().toISOString().slice(0,10), body:body,
  answers:OB_ANS, band:obBand(r),
  build:accBuild().id||'not stamped',
  platform:(window.innerWidth<720?'phone':'desktop'),
  viewport:(window.innerWidth<720?'narrow':'wide')};
 var q=obQueue(e);
 if(!q.ok){ status(obSentence(q.why),'fail'); return false; }
 /* QUEUED SAYS QUEUED. Never sent, because it has not been. The sheet shuts
    on the queue and not on the send: the words are safe on this device the
    moment obQueue says so, and the send is told separately when it answers.
    obDrain was called here and read a promise as a refusal, so once a network
    host was bound nothing would ever have left. */
 sheetShut(); renderAccount();
 obFlush(null);
 return true;}
