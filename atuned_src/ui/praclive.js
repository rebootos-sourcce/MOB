/* ============================================================
   PRACTITIONER SHARING, LIVE. Round PS, 26 November, the owner: "this
   practitioner mode is good, let's go ahead and wire it in." The flow is the
   design pass's, P1 to P5 on the practitioner's page and C1 to C4 on the
   client's, and the mockup that was sent to him is what each screen is drawn
   after. The worked examples on the practitioner page stay exactly as they
   were: this is a second path beside them, for people who are signed in.

   THE SERVER IS reboot-os atuned/server/src/prac.js, and every request here
   goes through authCall (ui/auth.js), the one seam that may hold a fetch.
   Nothing in this file holds one.

   WHAT LEAVES THIS DEVICE, all of it built in engine/pracshare.js: a code
   one person makes for another, the client's yes and two switches, the
   snapshot the client's own device computes, a ritual a practitioner writes,
   and the client's answer to it. Never a story, never the client's name: a
   practitioner sees a client as the grant's key, and may give that key a
   name of their own, which is kept on the practitioner's device (devSet) and
   never sent.

   EVERY PRESS RESOLVES AND SAYS SO. authCall never rejects; each control
   here disables itself while its request is out, and reports the server's
   own sentence through status() on a no (authWhy). A control never claims a
   change it has not been answered for.
   ============================================================ */
var PL={roster:null, mine:null, sel:null, tab:'sum', snap:{}, props:{}, made:null, held:'',
 busy:false, pubAt:0, pubSig:'', timer:null, write:false};
/* a sentence for a refusal, the server's own words, set in sentence case */
/* A SERVER WITHOUT THESE ROUTES. This side can ship before the Worker that
   serves it is deployed (reboot-os PR 92), and the Worker's answer for an
   unknown route is "no such route", which said to a person is noise. So that
   one answer is said as what it means, and the lists read as off, not broken. */
function plOff(r){return !!r&&r.status===404&&!!r.body&&r.body.error==='no such route';}
var PL_OFF='Connecting with a practitioner is not switched on on the server yet.';
function plWhy(r){if(plOff(r))return PL_OFF; return (typeof authWhy==='function')?authWhy(r,'prac'):'The server refused that.';}
function plCall(method,path,body){
 var s=(typeof authSession==='function')?authSession():null;
 if(!s)return Promise.resolve({ok:false, status:0, body:null, out:true});
 return authCall(method,path,body||null,s.token);}
function plSignedIn(){return !!((typeof authSession==='function')&&authSession());}
/* WHERE A LINK OPENS. The site's own address when this copy is served from
   one, and atuned.world when it is a file, because a link to a file on the
   practitioner's own disk opens nothing on the client's. The token rides in
   the fragment, which a browser never sends to any server, the same carrier
   the quiz's record link uses (recordLinkBoot, ui/panels.js). */
function plLinkOf(token){
 var base=/^https?:$/.test(location.protocol)?location.origin+location.pathname:'https://atuned.world/atuned.html';
 return base+'#prac='+token;}
function plDate(t){var d=new Date(t); return isNaN(d)?'':d.toLocaleDateString(undefined,{day:'numeric',month:'long'});}
/* the practitioner's own names for their clients, on this device only */
function plNames(){var o=devGet('pracLiveNames'); return (o&&typeof o==='object'&&!Array.isArray(o))?o:{};}
function plNameOf(g){var n=plNames()[g.id]; return (typeof n==='string'&&n)?n:'Client '+g.key;}
function plNameSet(gid,nm){
 var o=plNames(); nm=String(nm||'').trim().slice(0,60); if(nm)o[gid]=nm; else delete o[gid];
 var r=devSet('pracLiveNames',o);
 status(r.ok?'Saved on this device only.':'The name was not saved. This browser would not keep it.',r.ok?'ok':'fail');}
/* the three layers, each with its own nav mark read off the bar and its
   meaning beside it, round PO. Summary wears Throat because the practitioner
   page is Throat; Body is the Body tab's; Field is the Field tab's. */
function plNavIc(tab){var b=document.querySelector('[data-tabk="'+tab+'"] svg'); return b?b.innerHTML:'';}
function plLay(){return {
 sum:{nm:'Summary',b:'Throat',ic:plNavIc(1),say:'The coherence number, its word and the seven assemblage points. Every connection shares this. It never carries a story.'},
 body:{nm:'Body',b:'Sacral',ic:plNavIc(3),say:'Where charge sits: each address, at which nerve and plexus, and how much.'},
 field:{nm:'Field',b:'3rd Eye',ic:plNavIc(2),say:'The patterns and the practice over time: what was said yes to, which days were kept, and the rituals running.'}};}
function plTip(k,s){return ' tabindex="0" data-tip-k="'+esc(k)+'" data-tip="'+esc(s)+'"';}
function plGl(inner,col){return '<span class="ac-gl"'+(col?' style="color:'+col+'"':'')+'><svg viewBox="0 0 24 24" aria-hidden="true">'+inner+'</svg></span>';}
function plTags(sight){var L=plLay();
 return '<span class="pl-tags">'+['sum','body','field'].map(function(k){
  var on=k==='sum'?!!sight.summary:!!sight[k], x=L[k];
  return '<em class="pl-tg'+(on?'':' pl-off')+'" style="--t:'+(on?seatCol(x.b):'var(--dim)')+'"'
   +plTip(x.nm+(on?', shared':', not shared'),x.say)+'><svg viewBox="0 0 24 24" aria-hidden="true">'+x.ic+'</svg>'+x.nm+'</em>';}).join('')+'</span>';}
/* the house glyphs for what the product had none for, drawn on its grammar:
   24 box, open stroke, no fill. The mockup's three, unchanged. */
var PL_IC={
 key:'<circle cx="8" cy="15" r="3.6"/><path d="M10.6 12.4L19 4M15.5 7.5l2.5 2.5M13.3 9.7l1.8 1.8"/>',
 link:'<path d="M9 17H7a5 5 0 010-10h2M15 7h2a5 5 0 010 10h-2M8 12h8"/>',
 unlink:'<path d="M9 17H7a5 5 0 010-10h2M15 7h2a5 5 0 010 10h-2"/>'};

function plCss(){
 if($('pl-css'))return;
 var s=document.createElement('style'); s.id='pl-css';
 s.textContent=[
 '.pl-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}',
 /* THE LAYER TAG, THE RITUAL PAGE'S .rv-tg SHAPE, WRITTEN HERE. It first
    borrowed .rv-tg and pulled the Ritual page's whole sheet in to style it,
    off that page; that sheet carries .rv-calh twice, and tests/design.js
    gate 6 met the pair on Settings, where it had never been loaded before. */
 '.pl-tg{display:inline-flex;align-items:center;gap:5px;padding:0 8px;border-radius:999px;font-style:normal;font-size:12.5px;cursor:help;'
  +'color:var(--mid);border:1px solid color-mix(in srgb,var(--t) 50%,transparent)}',
 '.pl-tg svg{width:13px;height:13px;fill:none;stroke:var(--t);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}',
 '.pl-tg.pl-off{opacity:.55;border-style:dashed}',
 '.pl-rl{display:flex;align-items:center;gap:var(--g2)}',
 '.pl-rl em{display:block;font-style:normal;font-size:12.5px;color:var(--dim);margin-top:2px}',
 '.pl-code{display:flex;flex-direction:column;gap:var(--g2);padding:16px 15px;border-bottom:1px solid var(--edge)}',
 '.pl-code input{font-family:var(--num);width:100%;box-sizing:border-box}',
 '.pl-ctabs{padding:0 15px 15px}',
 '.pl-ctabs button{display:inline-flex;align-items:center;gap:6px}',
 '.pl-span{grid-column:1/-1}',
 '.pl-locked{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--g2);min-height:220px;text-align:center;padding:24px 15px}',
 '.pl-locked b{font-weight:500;color:var(--ink)}',
 '.pl-note{border-style:dashed}',
 '.pl-note .ac-row{border-bottom:0}',
 '.pl-ro .lp-f,.pl-ro .pr-pat,.pl-ro .pr-day{cursor:default}',
 '.pl-why{padding:0 15px 4px;display:flex;flex-direction:column;gap:6px}',
 '.pl-acts{padding:4px 15px 15px;display:flex;gap:var(--g2);flex-wrap:wrap;align-items:center}',
 '.pl-wd{display:flex;gap:6px;flex-wrap:wrap}',
 '.pl-wd button[aria-pressed=true]{border-color:var(--c,var(--ink))}',
 '.pl-sheet .ac-grp{margin:14px 0 6px}',
 '.pl-shead{display:flex;gap:12px;align-items:flex-start}',
 '.pl-shead .ac-gl svg{width:28px;height:28px}',
 '.pl-sug{list-style:none;margin:0 0 12px;padding:0}',
 /* the state chip on a sent ritual: the Ritual page's chip rule only holds
    inside its own card, and off it the svg drew at the size of the row */
 '.pl-st{display:inline-flex;align-items:center;gap:5px;font-size:12.5px;color:var(--mid);cursor:help}',
 '.pl-st svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}',
 '.pr-wrap .ac-row .pf-act{display:flex;gap:var(--g2);align-items:center;flex-wrap:wrap}',
 '.pr-wrap .ac-act .btn{white-space:nowrap;flex:0 0 auto}',
 /* the real sheet hides .pr-mid on a phone with nothing open, because there
    it was a placeholder; here it holds Invite and Pending */
 '@media (max-width:900px){.pr-wrap:not([data-open="1"]) .pr-mid.pl-inv{display:flex!important;flex-direction:column;gap:14px}}'
 ].join('\n');
 document.head.appendChild(s);}

/* ============================================================
   THE PRACTITIONER'S SIDE, P1 to P5
   ============================================================ */
function pracLiveRead(){
 if(!plSignedIn()){PL.roster=null; return Promise.resolve(false);}
 return plCall('GET','/v1/prac/roster').then(function(r){
  if(!r.ok||!r.body){PL.roster={err:plWhy(r), off:plOff(r), grants:[], invites:[]}; return false;}
  PL.roster=r.body; return pcRead().then(function(){return true;});});}
/* the real list the account page and the empty state read. Live grants only:
   a pending one has not been said yes to, and an ended one sees nothing. */
function pracLiveGrants(){return (PL.roster&&PL.roster.grants)||[];}
function pracLiveActive(){return pracLiveGrants().filter(function(g){return g.status==='active';});}


/* P4, one client. Summary always; Body and Field read locked while the
   client has not switched them on, and no button that asks. */
function plSnapOf(gid){return PL.snap[gid]||null;}
function plReadSnap(gid){
 return plCall('GET','/v1/prac/grants/'+encodeURIComponent(gid)+'/snapshot').then(function(r){
  if(!r.ok||!r.body){PL.snap[gid]={err:plWhy(r)}; return;}
  var s=r.body.snapshot;
  if(s){var e=pracShareCheck(s); if(e.length){PL.snap[gid]={err:'The snapshot did not read: '+e.join('; ')+'.'}; return;}}
  /* a reading sent before 25 December still names its places; with Body off
     they are not this practitioner's to read, so they are dropped here too */
  if(s&&s.sum&&!(r.body.grant&&r.body.grant.sight&&r.body.grant.sight.body))pracShareSeven(s.sum);
  PL.snap[gid]={snap:s, grant:r.body.grant};});}
/* THE LIST READS DAYS, so every live client who shares Field is read once when
   the page draws, not only the one who is open. */
var PL_ASKED={};
function plEnsureSnaps(){
 pracLiveActive().forEach(function(g){
  if(!g.sight.field||PL.snap[g.id]||PL_ASKED[g.id])return;
  PL_ASKED[g.id]=true;
  plReadSnap(g.id).then(function(){PL_ASKED[g.id]=false; plRepaint();});});}
function plOpen(gid,keep){
 PL.sel=gid; PL.write=false; if(PC.notes[gid]&&!PC.notes[gid].wait)delete PC.notes[gid]; renderPrac();
 return Promise.all([
  plReadSnap(gid),
  plCall('GET','/v1/prac/grants/'+encodeURIComponent(gid)+'/proposals').then(function(r){
   PL.props[gid]=(r.ok&&r.body)?r.body.proposals:{err:plWhy(r)};})
 ]).then(function(){if(PL.sel===gid)renderPrac();});}
function plFieldR(f){return {loop:{patterns:f.loop.patterns, confirmed:f.loop.confirmed, unanswered:f.loop.unanswered,
 declined:f.loop.declined, practice:{events:f.loop.practised}, misses:f.loop.misses}, days:f.days};}

/* ============================================================
   THE CENTRE, FOR A LIVE CLIENT: name, the connection button (the layer
   tags, pressable, opening plConnOpen below) and the body figure. Round
   [Phase 1], replacing the ring card, the Body card and the Summary/Body/
   Field tab switcher this file used to carry on its own page (plDetail):
   the figure is now the one reading, built the same way the example's is
   (ui/pracbody.js), off a {i,sq} list this function resolves.

   THE RESOLUTION IS NAMED, NOT HIDDEN. What a client's device shares for
   Body is {k,b,n,sq} rows with no address index (engine/pracshare.js,
   pracShareAddr, on purpose: an index is this build's own and not a fact
   about the person). The figure needs an index to place a point on the
   body and to answer a press, so plAddrIdxOf below looks the row's own k
   and b back up against BY, the same table every other address fact on
   this page already reads off. A name that has drifted from the engine's
   own wording (an older client's device, a changed canon.js) fails this
   lookup silently rather than guessing, which is the right failure: a
   dropped point is a gap in the figure, never a point drawn in the wrong
   place. */
function plAddrIdxOf(a){
 for(var i in BY){if(BY[i].k===a.k&&BY[i].b===a.b)return +i;}
 return null;}
var PL_CARRY={};
function plLiveCarry(gid){
 var o=plSnapOf(gid), s=o&&o.snap; if(!s||!s.body)return [];
 var key=gid+'|'+s.published_at;
 if(PL_CARRY[key])return PL_CARRY[key];
 var out=[];
 s.body.addrs.forEach(function(a){var i=plAddrIdxOf(a); if(i!=null)out.push({i:i,sq:a.sq});});
 return (PL_CARRY[key]=out);}
/* a single address's charge, read off the carry list first and the bare
   Summary loaded list second: a client sharing only Summary has no body
   list at all, and the top-four fallback in plRunHtml below still needs a
   value for the row it is drawing (pracOpen, ui/practitioner.js, round
   [Phase 1] point 9). */
function plLiveAddrRow(gid,idx){
 var c=plLiveCarry(gid).filter(function(x){return x.i===idx;})[0]; if(c)return c;
 var o=plSnapOf(gid), s=o&&o.snap; if(!s)return null;
 var n=BY[idx]; if(!n)return null;
 var row=((s.sum&&s.sum.loaded)||[]).filter(function(a){return a.k===n.k&&a.b===n.b;})[0];
 return row?{i:idx,sq:row.sq}:null;}
function plLiveLoop(gid){
 var o=plSnapOf(gid), s=o&&o.snap; if(!s||!s.field)return null;
 return plFieldR(s.field).loop;}
function pracLiveOpenGrant(){
 if(!PL.sel)return null;
 return pracLiveGrants().filter(function(g){return g.id===PL.sel;})[0]||null;}
/* THE CONNECTION BUTTON, round [Phase 1] point 6: the layer tags, now a
   press, opening a small sheet with the practitioner's own name for this
   client, the same tags read-only and Disconnect, reusing the rename and
   end-connection code this file already had on the old centre header
   rather than building a second copy of either. */
function plConnBtn(g){
 return '<button type="button" class="pr-conn" data-plconn="'+esc(g.id)+'">'+plTags(g.sight)+'</button>';}
function plConnOpen(g){
 plCss();
 sheetOpen('<div class="pl-sheet"><div class="pl-shead">'+plGl(ACC_SECS[0].ic,seatCol('Throat'))
  +'<div><h3 class="sh-h">'+esc(plNameOf(g))+'</h3><p class="sh-p dim">Connected since '+esc(plDate(g.accepted_at))+'</p></div></div>'
  +'<form class="ac-row ac-edit pf-edit" id="plnameform"><label class="ac-rl" for="plname">Your name for them, on this device only</label>'
  +'<span class="pf-act"><input type="text" id="plname" maxlength="60" value="'+esc(plNames()[g.id]||'')+'"><button class="btn" type="submit">Save</button></span></form>'
  +'<div class="ac-row"><span class="ac-rl">What they share</span>'+plTags(g.sight)+'</div>'
  +'<p class="sh-p dim">Only '+esc(plNameOf(g))+' can change this, on their own device.</p>'
  +'<div class="sh-act"><button class="btn dgr" type="button" data-plend="'+esc(g.id)+'">Disconnect</button></div></div>');
 var c=$('sheet-card'); if(!c)return;
 var nf=c.querySelector('#plnameform');
 if(nf)nf.onsubmit=function(e){e.preventDefault(); plNameSet(g.id,($('plname')||{}).value); sheetShut(); renderPrac();};
 var end=c.querySelector('[data-plend]');
 if(end)end.onclick=function(){plBusy(end,true);
  plCall('POST','/v1/prac/grants/'+encodeURIComponent(g.id)+'/end').then(function(r){
   if(r.ok&&PL.sel===g.id)PL.sel=null;
   if(r.ok)sheetShut();
   return plThen(end,r,'Ended. They are told it ended, and nothing of the record is visible.',function(){return pracLiveRead().then(renderPrac);});});};}
function plCentreData(g){
 var o=plSnapOf(g.id), tags='';
 if(!o)return {nm:plNameOf(g), unread:true, sub2:'Reading.', carry:[], tags:tags};
 if(o.err)return {nm:plNameOf(g), unread:true, sub2:esc(o.err), carry:[], tags:tags};
 if(!o.snap)return {nm:plNameOf(g), unread:true,
  sub2:esc(plNameOf(g))+'’s device has not published a reading yet. It does the next time they open the app.', carry:[], tags:tags};
 /* Body off: the seven points, which every connection shares, as the picture */
 if(!g.sight.body&&o.snap.sum&&!o.snap.sum.unread)return {nm:plNameOf(g), unread:false, seven:o.snap.sum,
  sub:'Body is not shared. '+plNameOf(g)+' can turn it on, on their own device.', carry:[], tags:tags};
 if(!g.sight.body)return {nm:plNameOf(g), unread:true,
  sub2:'Body is not shared. '+esc(plNameOf(g))+' can turn it on, on their own device.', carry:[], tags:tags};
 if(!o.snap.body)return {nm:plNameOf(g), unread:true, sub2:'Shared, and not published yet at the new setting.', carry:[], tags:tags};
 return {nm:plNameOf(g), unread:false, carry:plLiveCarry(g.id), sum:o.snap.sum, id:'g:'+g.id, tags:tags};}
/* what was published ends on the day it was published. The days since are the
   practitioner's to show: not marked yet where a shared ritual is running,
   nothing planned where none is */
function plDaysToToday(field){
 var days=(field&&field.days)||[]; if(!days.length)return days;
 var today=pracDay(Date.now()), last=Math.round(Date.parse(days[days.length-1].day)/DAY_MS), out=days.slice();
 var running=((field&&field.plans)||[]).some(function(p){return p.active;});
 for(var n=last+1;n<=today;n++)out.push({day:new Date(n*DAY_MS).toISOString().slice(0,10), status:running?'scheduled':'none'});
 return out.slice(-21);}

/* ============================================================
   THE RITUALS OF A LIVE CLIENT: what they are running, when Field is shared,
   and what was sent with its answer. Read under the wheel (ui/pracdesk.js),
   which is the one writer now. */
var PL_ST={sent:['Sent',RIT_IC.arrow,'It is on their Ritual page as a suggestion from you.'],
 accepted:['Accepted','<path d="M5 12.5l4.5 4.5L19 7"/>','They added it to their practice. It is theirs now.'],
 declined:['Declined',RIT_IC.x,'They said no. You see that, and nothing else about it.'],
 withdrawn:['Withdrawn',RIT_IC.back,'You took it back.']};
function plStChip(st){var w=PL_ST[st]||[st,RIT_IC.minus,''];
 return '<span class="pl-st"'+plTip(w[0],w[2])+'><svg viewBox="0 0 24 24" aria-hidden="true">'+w[1]+'</svg>'+w[0]+'</span>';}
function plOrderRow(x,tail){
 var o=x.order||[];
 return '<div class="ac-row"><span class="ac-rl pl-rl">'+plGl(SEATGLYPH._,o[0]?seatCol(o[0]):'var(--mid)')
  +'<span>Release order<em>'+esc(o.join(', '))+(x.why?'. \u201c'+esc(x.why)+'\u201d':'')+'</em></span></span>'+(tail||'')+'</div>';}
function plRitRow(p,tail){
 return '<div class="ac-row"><span class="ac-rl pl-rl">'+plGl(SEATGLYPH[p.band]||SEATGLYPH._,p.band?seatCol(p.band):'var(--mid)')
  +'<span>'+esc(ritName(p.steps)||p.steps.join(', '))+'<em>'+esc(ritOften(p.on))+', '+(p.tm||ritMin(p.steps))+' min'
  +(p.why?'. \u201c'+esc(p.why)+'\u201d':'')+'</em></span></span>'+(tail||'')+'</div>';}
function plRitBody(g){
 var o=plSnapOf(g.id), s=o&&o.snap;
 var run=(s&&s.field&&s.field.rituals)?s.field.rituals.filter(function(x){return x.active;}):null;
 var own=!g.sight.field?accRow('What they are running','shared with Field')
  :run?(run.map(function(x){return plRitRow(x);}).join('')||accRow('What they are running','nothing'))
  :accRow('What they are running','not published yet');
 var P=PL.props[g.id], sent=Array.isArray(P)?P.map(function(p){var x=p.payload||{steps:[]};
   var tail='<span class="pf-act">'+plStChip(p.status)+(p.status==='sent'?'<button class="btn" type="button" data-plw="'+esc(p.id)+'">Withdraw</button>':'')+'</span>';
   return p.kind==='release'?plOrderRow(x,tail):plRitRow({steps:x.steps||[],on:x.on,tm:x.tm,band:x.band,why:x.why},tail);}).join('')
  :P&&P.err?accRow('Sent by you',P.err):'';
 return '<h3 class="pr-h">Running now</h3>'+own
  +'<h3 class="pr-h">Sent by you</h3>'+(sent||accRow('Rituals you sent','none'));}

/* THE INVITE SHEET, round [Phase 1] point 4: P1 and P2, a code for one
   person and the links and answers waiting on it, moved off their own rail
   cards into a sheet the Clients heading's own button opens, captions cut
   (the honest-empty "Nobody yet" line now lives on the rail row itself,
   ui/practitioner.js pracListHtml, and "A person says yes on their own
   device" was pure filler the rail's own tags already show as fact). */
function plInviteSheetHtml(){
 var m=PL.made;
 var made=m?'<div class="pl-code"><span class="ac-rl">The link for this person. It works once and stops after fourteen days. It is shown once.</span>'
   +'<input type="text" id="pllink" readonly value="'+esc(plLinkOf(m.token))+'" aria-label="The link">'
   +'<span class="pf-act"><button class="btn pri" type="button" data-pl="copy">Copy link</button></span></div>':'';
 var inv=((PL.roster&&PL.roster.invites)||[]).filter(function(i){return i.status==='open';});
 var wait=pracLiveGrants().filter(function(g){return g.status==='pending';});
 var pend=inv.map(function(i){
   return '<div class="ac-row"><span class="ac-rl pl-rl">'+plGl(RIT_IC.arrow,seatCol('Throat'))
    +'<span>'+(i.side==='client'?'A link you made as a client':'Link made '+esc(plDate(i.created_at)))
    +'<em>Not used yet. Stops '+esc(plDate(i.expires_at))+'.</em></span></span>'
    +'<span class="pf-act"><button class="btn" type="button" data-plre="'+esc(i.id)+'"'+plTip('New link','Stops this link at once and makes a fresh one in its place.')+'>New link</button>'
    +'<button class="btn" type="button" data-plrv="'+esc(i.id)+'">Turn off</button></span></div>';}).join('')
  +wait.map(function(g){
   return '<div class="ac-row"><span class="ac-rl pl-rl">'+plGl(RIT_IC.clock,seatCol('Solar'))
    +'<span>'+esc(plNameOf(g))+'<em>Used '+esc(plDate(g.created_at))+'. Waiting for their yes.</em></span></span>'
    +'<button class="btn" type="button" data-plend="'+esc(g.id)+'">Cancel</button></div>';}).join('');
 return '<div class="pl-sheet"><div class="pl-shead">'+plGl(PL_IC.link,seatCol('Throat'))
  +'<div><h3 class="sh-h">Invite a client</h3></div></div>'+made
  +'<form class="ac-row ac-edit pf-edit" id="plinvform"><label class="ac-rl" for="pllabel">Your name, as your client reads it</label>'
  +'<span class="pf-act"><input type="text" id="pllabel" maxlength="60" autocomplete="name" spellcheck="false" value="'+esc(devGet('pracLiveLabel')||'')+'">'
  +'<button class="btn'+(m?'':' pri')+'" type="submit">'+(m?'Another link':'Make a link')+'</button></span></form>'
  +'<form class="ac-row ac-edit pf-edit" id="plredform"><label class="ac-rl" for="plcode">Have a link from a client? Paste it</label>'
  +'<span class="pf-act"><input type="text" id="plcode" autocomplete="off" spellcheck="false"><button class="btn" type="submit">Connect</button></span></form>'
  +(pend?'<div class="ac-gh" style="border-top:1px solid var(--edge)">Pending</div>'+pend:'')+'</div>';}
function plInviteWire(){
 var c=$('sheet-card'); if(!c)return;
 var inv=c.querySelector('#plinvform');
 if(inv)inv.onsubmit=function(e){e.preventDefault(); var b=inv.querySelector('button'), lb=($('pllabel')||{}).value||'';
  devSet('pracLiveLabel',lb.trim()); plBusy(b,true);
  plCall('POST','/v1/prac/invites',{side:'prac',label:lb.trim()}).then(function(r){
   if(r.ok)PL.made={token:r.body.token, invite:r.body.invite};
   return plThen(b,r,'A link is made. Copy it and send it to one person.',function(){return pracLiveRead().then(plInviteOpen);});});};
 var cp=c.querySelector('[data-pl="copy"]');
 if(cp)cp.onclick=function(){var t=$('pllink'); if(!t)return; t.select();
  var done=function(ok){status(ok?'Copied.':'Copy did not work here. The link is selected, so copy it by hand.',ok?'ok':'fail');};
  try{if(navigator.clipboard)navigator.clipboard.writeText(t.value).then(function(){done(true);},function(){done(false);}); else done(document.execCommand('copy'));}catch(e){done(false);}};
 var red=c.querySelector('#plredform');
 if(red)red.onsubmit=function(e){e.preventDefault(); var b=red.querySelector('button');
  var tok=plTokenOf(($('plcode')||{}).value); if(!tok){status('That is not a link or a code from a client.','fail'); return;}
  plBusy(b,true);
  plCall('POST','/v1/prac/redeem',{token:tok, label:(devGet('pracLiveLabel')||'').trim()||null}).then(function(r){
   return plThen(b,r,'Connected. It goes live when your client says yes on their device.',function(){return pracLiveRead().then(plInviteOpen);});});};
 c.querySelectorAll('[data-plrv]').forEach(function(b){b.onclick=function(){plBusy(b,true);
  plCall('DELETE','/v1/prac/invites/'+encodeURIComponent(b.getAttribute('data-plrv'))).then(function(r){
   return plThen(b,r,'That link is off. Nobody can use it.',function(){return pracLiveRead().then(plInviteOpen);});});};});
 c.querySelectorAll('[data-plre]').forEach(function(b){b.onclick=function(){plBusy(b,true);
  plCall('POST','/v1/prac/invites/'+encodeURIComponent(b.getAttribute('data-plre'))+'/reissue').then(function(r){
   if(r.ok)PL.made={token:r.body.token, invite:r.body.invite};
   return plThen(b,r,'The old link stopped. A new one is made above.',function(){return pracLiveRead().then(plInviteOpen);});});};});
 c.querySelectorAll('[data-plend]').forEach(function(b){b.onclick=function(){plBusy(b,true);
  plCall('POST','/v1/prac/grants/'+encodeURIComponent(b.getAttribute('data-plend'))+'/end').then(function(r){
   return plThen(b,r,'Cancelled.',function(){return pracLiveRead().then(plInviteOpen);});});};});}
function plInviteOpen(){
 plCss(); plEnsure('roster');
 sheetOpen(plInviteSheetHtml());
 plInviteWire();}

function pracLiveOpen(){return !!PL.sel;}
/* THE CLIENT RAIL'S READ OF A LIVE CLIENT, 29 November (pracRail,
   ui/practitioner.js). The summary, always, and the field's patterns only
   when the client turned Field on and the device has published it: the
   same two tests plDetail makes above, so the rail can never show what the
   page would lock. null when no live client is open. */
function pracLiveRail(){
 if(!PL.sel)return null;
 var g=pracLiveGrants().filter(function(x){return x.id===PL.sel;})[0]; if(!g)return null;
 var o=plSnapOf(g.id), s=o&&o.snap;
 return {nm:plNameOf(g), conn:plConnBtn(g), s:s?s.sum:null, L:(s&&g.sight.field&&s.field)?plFieldR(s.field).loop:null};}
/* A SURFACE THAT DRAWS BEFORE ITS LIST HAS BEEN READ ASKS FOR IT ONCE, and
   repaints when it lands. The flag is what stops a repaint asking again. */
function plEnsure(which){
 if(!plSignedIn()||PL['reading_'+which])return;
 if(which==='roster'?PL.roster:PL.mine)return;
 PL['reading_'+which]=true;
 (which==='roster'?pracLiveRead():pracMineRead()).then(function(){PL['reading_'+which]=false; plRepaint();});}
function pracLiveClear(){PL.sel=null;}

function plBusy(b,on){if(b){b.disabled=!!on; b.setAttribute('aria-busy',on?'true':'false');}}
function plThen(b,r,ok,after){
 plBusy(b,false);
 if(r.ok){if(ok)status(ok,'ok');} else status(plWhy(r),'fail');
 return (after?after(r):Promise.resolve()).then(function(){return r;});}
/* ACROSS EVERY HOST THIS PAGE'S OWN ROWS AND CONTROLS CAN LAND IN, since
   the three column rebuild (ui/practitioner.js) means a live client's own
   markup is split across #prlist, #prac and #prrun rather than one page
   host; no explicit host argument is taken any more, the way pracWire
   itself stopped taking one. */
function pracLiveWire(){
 var lhost=$('prlist');
 if(lhost)lhost.querySelectorAll('[data-plo]').forEach(function(b){
  b.onclick=function(){if(typeof pracDrillClear==='function')pracDrillClear(); PRAC_SEL=null; pracDeskReset(); plOpen(b.getAttribute('data-plo'));};});
 var conn=$('prrail');
 if(conn)conn.querySelectorAll('[data-plconn]').forEach(function(b){
  b.onclick=function(){var g=pracLiveGrants().filter(function(x){return x.id===b.getAttribute('data-plconn');})[0]; if(g)plConnOpen(g);};});
 var side=$('prrail');
 if(side)side.querySelectorAll('[data-plw]').forEach(function(b){b.onclick=function(){var gid=PL.sel; plBusy(b,true);
  plCall('POST','/v1/prac/proposals/'+encodeURIComponent(b.getAttribute('data-plw'))+'/withdraw').then(function(r){
   return plThen(b,r,'Withdrawn. It is off their Ritual page.',function(){return plOpen(gid,true);});});};});}

/* ============================================================
   THE CLIENT'S SIDE, C1 to C4
   ============================================================ */
/* a link or a bare code: the token is the part after #prac= when there is
   one, and the whole thing otherwise */
function plTokenOf(v){
 v=String(v||'').trim(); var m=/#prac=([A-Za-z0-9_-]+)/.exec(v); if(m)v=m[1];
 return /^[A-Za-z0-9_-]{20,100}$/.test(v)?v:'';}
function pracMineRead(){
 if(!plSignedIn()){PL.mine=null; return Promise.resolve(false);}
 return plCall('GET','/v1/prac/mine').then(function(r){
  if(!r.ok||!r.body){PL.mine={err:plWhy(r), off:plOff(r), grants:[], proposals:[], invites:[]}; return false;}
  PL.mine=r.body; return pcNotesIn().then(function(){return true;});});}
function plMineGrants(){return (PL.mine&&PL.mine.grants)||[];}
/* the count the account page's practitioner line and the privacy list read */
function pracSightLive(){return plMineGrants().filter(function(g){return g.status==='active';});}

/* C1, the accept sheet. Summary is fixed; Body and Field start off and only
   the person turns them on. Decline ends the pending connection, so the
   practitioner reads that it was not taken up. */
var PL_C1={g:null, body:false, field:false};
function plC1Open(g){
 PL_C1={g:g, body:false, field:false}; plCss(); plC1Paint();}
function plC1Sw(k,nm,em){var L=plLay()[k], on=PL_C1[k];
 return '<div class="ac-row ac-tog"><span class="ac-rl pl-rl">'+plGl(L.ic,on?seatCol(L.b):'var(--dim)')+'<span><span class="tipu"'+plTip(nm,L.say)+'>'+nm+'</span><em>'+em+'</em></span></span>'
  +'<button class="ac-sw'+(on?' on':'')+'" type="button" role="switch" aria-checked="'+!!on+'" aria-label="Share '+nm+'" data-plc1s="'+k+'"><i></i></button></div>';}
function plC1Paint(){
 var g=PL_C1.g, who=g.prac_label||'A practitioner', L=plLay();
 sheetOpen('<div class="pl-sheet"><div class="pl-shead">'+plGl(ACC_SECS[0].ic,seatCol('Throat'))+'<div><h3 class="sh-h">'+esc(who)+' asks to see your record</h3>'
  +'<p class="sh-p dim">Through a link, used '+esc(plDate(g.created_at))
  /* THE NAME IS THEIR OWN WORD, 20 December hardening pass (audit M5). Any signed in
     account can make a link and type any name on it, and no plan or licence check stands
     behind it (DECISIONS.md, round PS: no plan gate yet). The server says so in
     prac_verified, which is false until the owner rules a rule; this is the one place
     the yes is given, so it is said here, once, as a plain fact about the consent. */
  +(g.prac_verified===false?'. They typed this name themselves and it has not been checked.':'')+'</p></div></div>'
  +'<div class="ac-grp"><div class="ac-row"><span class="ac-rl pl-rl">'+plGl(L.sum.ic,seatCol('Throat'))
  +'<span><span class="tipu"'+plTip('Summary',L.sum.say)+'>Summary</span><em>Your coherence, its word, the seven assemblage points and whether you practised in the last 7 days</em></span></span><span class="ac-rv">always shared</span></div>'
  +plC1Sw('body','Body','Where charge sits in your body')+plC1Sw('field','Field','Your patterns and practice over time')+'</div>'
  +'<p class="sh-p dim">Your stories and your name are never shared by this. Change it any time in Account, Privacy.</p>'
  +'<div class="sh-act"><button class="btn" type="button" data-plc1="no">Decline</button><button class="btn pri" type="button" data-plc1="yes">Accept</button></div></div>');
 var c=$('sheet-card'); if(!c)return;
 c.querySelectorAll('[data-plc1s]').forEach(function(b){b.onclick=function(){var k=b.getAttribute('data-plc1s'); PL_C1[k]=!PL_C1[k]; plC1Paint();};});
 c.querySelectorAll('[data-plc1]').forEach(function(b){b.onclick=function(){
  var yes=b.getAttribute('data-plc1')==='yes', gid=PL_C1.g.id; plBusy(b,true);
  (yes?plCall('POST','/v1/prac/grants/'+encodeURIComponent(gid)+'/accept',{body:!!PL_C1.body, field:!!PL_C1.field})
   :plCall('POST','/v1/prac/grants/'+encodeURIComponent(gid)+'/end')).then(function(r){
   plBusy(b,false);
   if(!r.ok){status(plWhy(r),'fail'); return;}
   sheetShut();
   status(yes?'Connected. '+(PL_C1.g.prac_label||'They')+' sees your Summary'+(PL_C1.body?', Body':'')+(PL_C1.field?', Field':'')+'.':'Declined. Nothing was shared.',yes?'ok':'ok');
   return pracMineRead().then(function(){if(yes)return pracPublish(true);}).then(plRepaint);});};});}
function plRedeem(tok,b){
 plBusy(b,true);
 return plCall('POST','/v1/prac/redeem',{token:tok}).then(function(r){
  plBusy(b,false);
  if(!r.ok||!r.body){status(plWhy(r),'fail'); return;}
  if(r.body.grant.side==='client')plC1Open(r.body.grant);
  else{status('Connected. It goes live when your client says yes.','ok'); pracLiveRead().then(plRepaint);}});}

/* C2, who can see my record, on the person's own Privacy page */
function plWhoRow(g){var L=plLay(), who=g.prac_label||'A practitioner';
 var sw=function(k,nm){var on=!!g.sight[k], x=L[k];
  return '<div class="ac-row ac-tog"><span class="ac-rl pl-rl">'+plGl(x.ic,on?seatCol(x.b):'var(--dim)')+'<span class="tipu"'+plTip(nm,x.say)+'>'+nm+'</span></span>'
   +'<button class="ac-sw'+(on?' on':'')+'" type="button" role="switch" aria-checked="'+on+'" aria-label="Share '+nm+' with '+esc(who)+'" data-plsw="'+esc(g.id)+':'+k+'"><i></i></button></div>';};
 if(g.status==='pending')return '<div class="ac-grp"><div class="ac-gh">'+esc(who)+'</div>'
  +'<div class="ac-row ac-act"><span class="ac-rl">Waiting for your answer. Nothing is shared yet.</span>'
  +'<span class="pf-act"><button class="btn pri" type="button" data-plans="'+esc(g.id)+'">Answer</button></span></div></div>';
 return '<div class="ac-grp"><div class="ac-gh" style="display:flex;gap:8px"><span>'+esc(who)+'</span><span style="margin-left:auto">Since '+esc(plDate(g.accepted_at))+'</span></div>'
  +'<div class="ac-row"><span class="ac-rl pl-rl">'+plGl(L.sum.ic,seatCol('Throat'))+'<span class="tipu"'+plTip('Summary',L.sum.say)+'>Summary</span></span><span class="ac-rv">always shared</span></div>'
  +sw('body','Body')+sw('field','Field')
  +pcClientHtml(g.id)
  +'<div class="ac-row ac-act"><span class="ac-rl">Ends it at once. '+esc(who)+' is told it ended, not why.</span>'
  +'<button class="btn dgr" type="button" data-plend="'+esc(g.id)+'">Disconnect</button></div></div>';}
/* C4, an ended connection, said once on each side until dismissed */
function plEndedSeen(){var o=devGet('pracEndedSeen'); return (o&&typeof o==='object'&&!Array.isArray(o))?o:{};}
function plEndedNotes(list,mine){
 var seen=plEndedSeen();
 return list.filter(function(g){return g.ended_by&&!seen[g.id];}).map(function(g){
  var who=mine?(g.prac_label||'A practitioner'):plNameOf(g);
  var by=g.ended_by==='expired'?'was not answered in time':(g.ended_by===(mine?'client':'prac')?'was ended by you':'was ended by '+(mine?esc(who):'them'));
  return '<div class="ac-grp pl-note" role="status"><div class="ac-row"><span class="ac-rl pl-rl">'+plGl(PL_IC.unlink,'var(--mid)')
   +'<span>The connection with '+esc(who)+' '+by+', '+esc(plDate(g.ended_at))
   +'<em>'+(mine?esc(who)+' no longer sees your record.':'Nothing of this record is visible any more. Your notes stay on this device.')+'</em></span></span>'
   +'<button class="btn" type="button" data-plseen="'+esc(g.id)+'">Dismiss</button></div></div>';}).join('');}
function pracPrivacyHtml(){
 plCss(); plEnsure('mine');
 if(!plSignedIn())return accGroup('Who can see this',accRow('People who can see this record','nobody'),
  'Nobody sees this but you. A practitioner can see it only after you say yes, which needs you signed in. '
  +'Each yes is listed here, with what they see, and one press takes it back.');
 if(PL.mine&&PL.mine.off)return accGroup('Who can see this',accRow('People who can see this record','nobody'),
  'Nobody sees this but you. '+PL_OFF+' When it is, a practitioner can see this only after you say yes here.');
 var gs=plMineGrants(), live=gs.filter(function(g){return g.status==='active';}), wait=gs.filter(function(g){return g.status==='pending';});
 var h=plEndedNotes(gs,true)
  +accGroup('Who can see this',accRow('People who can see this record',PL.mine?(live.length?String(live.length):'nobody'):'reading'),
   PL.mine&&PL.mine.err?esc(PL.mine.err):'A practitioner sees what you switch on here and nothing else. Your stories and your name are never shared by this.')
  +wait.concat(live).map(plWhoRow).join('')
  +accGroup('Have a link from a practitioner?','<form class="ac-row ac-edit pf-edit" id="plmycode"><label class="ac-rl" for="plmyin">Link or code</label>'
   +'<span class="pf-act"><input type="text" id="plmyin" autocomplete="off" spellcheck="false" value="'+esc(PL.held||'')+'"><button class="btn" type="submit">Connect</button></span></form>',
   'Connecting asks you first what to share. Summary is the floor; Body and Field are off until you turn them on.');
 return h;}
function pracPrivacyWire(host){
 if(!host)return;
 pcClientWire(host);
 var f=host.querySelector('#plmycode');
 if(f)f.onsubmit=function(e){e.preventDefault(); var tok=plTokenOf(($('plmyin')||{}).value);
  if(!tok){status('That is not a link or a code from a practitioner.','fail'); return;}
  PL.held=''; plRedeem(tok,f.querySelector('button'));};
 host.querySelectorAll('[data-plans]').forEach(function(b){b.onclick=function(){
  var g=plMineGrants().filter(function(x){return x.id===b.getAttribute('data-plans');})[0]; if(g)plC1Open(g);};});
 host.querySelectorAll('[data-plsw]').forEach(function(b){b.onclick=function(){
  var p=b.getAttribute('data-plsw').split(':'), g=plMineGrants().filter(function(x){return x.id===p[0];})[0]; if(!g)return;
  var body={}; body[p[1]]=!g.sight[p[1]]; plBusy(b,true);
  plCall('PUT','/v1/prac/grants/'+encodeURIComponent(g.id)+'/scope',body).then(function(r){
   plBusy(b,false);
   if(!r.ok){status(plWhy(r),'fail'); return;}
   status((p[1]==='body'?'Body':'Field')+(body[p[1]]?' is shared now.':' is not shared any more. It was taken off the server at once.'),'ok');
   return pracMineRead().then(function(){return pracPublish(true);}).then(plRepaint);});};});
 host.querySelectorAll('[data-plend]').forEach(function(b){b.onclick=function(){plBusy(b,true);
  plCall('POST','/v1/prac/grants/'+encodeURIComponent(b.getAttribute('data-plend'))+'/end').then(function(r){
   plBusy(b,false);
   if(!r.ok){status(plWhy(r),'fail'); return;}
   status('Ended. They no longer see your record.','ok');
   return pracMineRead().then(plRepaint);});};});
 host.querySelectorAll('[data-plseen]').forEach(function(b){b.onclick=function(){
  var o=plEndedSeen(); o[b.getAttribute('data-plseen')]=1; var r=devSet('pracEndedSeen',o);
  if(!r.ok)status('Not dismissed for good. This browser would not keep it.','fail');
  plRepaint();};});}

/* C3, a ritual from a practitioner on the person's Ritual page. Add writes
   it through ritStartPlan, the same writer the person's own builder uses, so
   it lands on the record through the same boundary (practicePlansCheck) and
   is theirs from then on. The server is told after the record has it. */
function pracRitHtml(){
 plEnsure('mine');
 var P=(PL.mine&&PL.mine.proposals)||[];
 plCss(); pcCss();
 var more=pcClientHtml()+pcOrderHtml();
 if(!P.length)return more?'<div class="pl-sug">'+more+'</div>':'';
 var gs={}; plMineGrants().forEach(function(g){gs[g.id]=g;});
 return '<ul class="pl-sug">'+P.map(function(p){
  var who=(gs[p.grant_id]&&gs[p.grant_id].prac_label)||'Your practitioner';
  if(p.kind==='release')return pcReleaseCard(p,who);
  var x=p.payload||{}, e=pracPropCheck(x);
  var col=x.band?seatCol(x.band):seatCol('Throat');
  if(e.length)return '<li class="ac-grp"><div class="ac-row"><span class="ac-rl">A ritual from '+esc(who)+' could not be read here: '+esc(e.join('; '))+'.</span></div></li>';
  return '<li class="rv-sg1" style="--c:'+col+'"><div class="rv-sgh"><span class="rv-sgs" aria-hidden="true">'+plGl(ACC_SECS[0].ic,col)+'</span>'
   +'<span class="rv-sgt0"><span class="rv-sgn">'+esc(ritName(x.steps))+'</span><span class="rv-sgm">'+(x.tm||ritMin(x.steps))+' minutes</span></span></div>'
   +(x.why?'<p class="rv-sgd" style="color:var(--mid)">“'+esc(x.why)+'”</p>':'')
   +'<div class="rv-sgo"><span class="rv-sgc"'+plTip('From '+who,who+' wrote this for you. It is not in your practice unless you add it. They see whether you add it or say no, nothing else.')+'>'
   +'<svg viewBox="0 0 24 24" aria-hidden="true">'+ACC_SECS[0].ic+'</svg>From '+esc(who)+'</span>'
   +'<span class="rv-sgc"><svg viewBox="0 0 24 24" aria-hidden="true">'+RIT_IC.cal+'</svg>'+esc(ritOften(x.on)+(x.when?', '+x.when:''))+'</span></div>'
   +'<div class="rv-sga"><button type="button" class="btn pri" data-plra="'+esc(p.id)+'">Add to practice</button>'
   +'<button type="button" class="btn rv-sgq" data-plrd="'+esc(p.id)+'">Dismiss</button></div></li>';}).join('')+'</ul>'+(more?'<div class="pl-sug">'+more+'</div>':'');}
function pracRitWire(host){
 if(!host)return;
 pcClientWire(host);
 var find=function(id){return ((PL.mine&&PL.mine.proposals)||[]).filter(function(p){return p.id===id;})[0];};
 host.querySelectorAll('[data-plra]').forEach(function(b){b.onclick=function(){
  var p=find(b.getAttribute('data-plra')); if(!p)return; var x=p.payload;
  if(pracPropCheck(x).length)return;
  /* the record first, because it is theirs: a ritual that landed and an
     answer that did not reach the server is said, and the next press of
     Add finds the steps already running and only wakes them */
  var ok=ritStartPlan({steps:x.steps.slice(), band:x.band||'', on:x.on?x.on.slice():null, tm:x.tm||null,
   days:x.days||0, tags:x.band?[x.band]:[], when:x.when?x.when.charAt(0).toUpperCase()+x.when.slice(1):''},'Added to your practice.');
  if(!ok)return;
  plBusy(b,true);
  plCall('POST','/v1/prac/proposals/'+encodeURIComponent(p.id)+'/answer',{accept:true}).then(function(r){
   plBusy(b,false);
   if(!r.ok)status('Added to your practice. Your practitioner was not told yet: '+plWhy(r),'fail');
   return pracMineRead().then(plRepaint);});};});
 host.querySelectorAll('[data-plrd]').forEach(function(b){b.onclick=function(){plBusy(b,true);
  plCall('POST','/v1/prac/proposals/'+encodeURIComponent(b.getAttribute('data-plrd'))+'/answer',{accept:false}).then(function(r){
   plBusy(b,false);
   status(r.ok?'Dismissed. They see that you said no.':plWhy(r),r.ok?'ok':'fail');
   return pracMineRead().then(plRepaint);});};});}

/* ============================================================
   PUBLISHING. The client's own device computes the snapshot and sends it,
   one per live connection, at that connection's scope. Never while the
   loaded record is a worked example: an example is not this person.
   ============================================================ */
/* THE DAYS A PRACTITIONER READS, OFF THE RECORD THE RITUAL PAGE WRITES. This
   published pracexDays alone, which reads practice events, and the Ritual page
   writes rituals and plans and no events, so a person who kept every day was
   sent three weeks of "nothing scheduled". A day a plan covered is completed
   when every plan on it was marked, partial when some were, not marked yet
   for the last two days, and missed before that, the engine's own three day
   rule. A day no plan covered keeps what the events say. */
function plDaysFor(rec){
 var today=ritToday0(), ev=pracexDays(rec,pracWindowEnd(today)), byKey={};
 /* each event on the local day it was for, not the UTC one */
 ((rec&&rec.practice&&rec.practice.practice_events)||[]).forEach(function(x){
  var n=pracDay(x.scheduled_at); if(n!==null)byKey[new Date(n*DAY_MS).toISOString().slice(0,10)]=x.status;});
 var plans=ritPlans();
 /* the window ends today, and today unmarked reads not marked yet */
 return ev.map(function(d,i){
  var back=ev.length-1-i, day=today-back, key=new Date(day*DAY_MS).toISOString().slice(0,10);
  var cov=plans.filter(function(p){return ritCovers(p,day);});
  var st=byKey[key]||'none';
  if(cov.length){
   var done=cov.filter(function(p){var e=ritEntryFor(p,day); return !!e&&ritIsDone(e.x);}).length;
   if(done===cov.length)st='completed';
   else if(done)st='partial';
   else if(st==='none')st=back<=2?'scheduled':'missed';}
  else if(st==='none'&&ritEntries(day).some(function(e){return ritIsDone(e.x);}))st='completed';
  return {day:key, status:st};});}
function plSnapFor(g){
 var r=compute(), L=null, days=[], plans=[];
 if(g.sight.field){
  /* only patterns said yes to leave this device: not the unanswered ones and
     not the ones turned down */
  try{L=pracClean(loopOf(CURP));}catch(e){L=null;}
  try{days=plDaysFor(CURP);}catch(e){days=[];}
  try{var t=ritToday0(); plans=ritPlans().map(function(p){var o=ritPlanShape(p); o.active=ritActive(p,t); return o;});}catch(e){plans=[];}}
 var s=pracShareBuild(r,g.sight,L,days,plans); s.scope_v=g.scope_v;
 if(!PL.no7){try{s.active7=pcActive7();}catch(e){}}
 return s;}
function pracPublish(force){
 var live=pracSightLive();
 if(!live.length||!plSignedIn()||!CURP||!CURP.id||(typeof ritOwn==='function'&&!ritOwn()))return Promise.resolve(0);
 var snaps=live.map(function(g){return {g:g, s:plSnapFor(g)};});
 var sig=JSON.stringify(snaps.map(function(x){return [x.g.id,x.s];}));
 if(!force&&sig===PL.pubSig)return Promise.resolve(0);
 return Promise.all(snaps.map(function(x){
  var put=function(){return plCall('PUT','/v1/prac/grants/'+encodeURIComponent(x.g.id)+'/snapshot',x.s);};
  return put().then(function(r){
   /* a server from before active7 refuses the whole snapshot over it, so it is
      sent again without, and not offered to that server again this visit */
   if(!r.ok&&r.status===400&&/active7/.test((r.body&&r.body.error)||'')){PL.no7=true; delete x.s.active7; return put();}
   return r;}).then(function(r){
   if(!r.ok&&force)status('Your practitioner’s copy was not updated: '+plWhy(r),'fail');
   return r.ok;});})).then(function(oks){
  if(oks.every(Boolean)){PL.pubSig=sig; PL.pubAt=Date.now();}
  return oks.filter(Boolean).length;});}
/* SIGNING OUT TAKES THE CLIENTS WITH IT, 25 December: the lists and readings
   stayed in the page for whoever used this browser next, until a reload. */
function pracLiveForget(){
 PL.roster=null; PL.mine=null; PL.sel=null; PL.snap={}; PL_ASKED={}; PL.props={}; PL.made=null; PL.held=''; PL.pubAt=0; PL.pubSig=''; PL.notesIn={}; PL.no7=false;
 pcForget();
 Object.keys(PRAC_DRAFT).forEach(function(k){if(k.indexOf('g:')===0)delete PRAC_DRAFT[k];}); pcDraftsRead(); pcDraftsKeep();
 if(PL.timer){clearInterval(PL.timer); PL.timer=null;}
 plRepaint();}
function plRepaint(){
 if(typeof S!=='undefined'&&S.tab===TAB.SETTINGS&&typeof renderAccount==='function')renderAccount();
 if(typeof S!=='undefined'&&typeof TAB.RITUAL!=='undefined'&&S.tab===TAB.RITUAL&&typeof ritRender==='function')ritRender();
 if($('prac')&&$('prac').innerHTML&&typeof renderPrac==='function')renderPrac();}
/* AT BOOT: a #prac= link is read and cleared, the way the quiz's record link
   is; signed in, it is used at once and the accept sheet opens; signed out,
   it is held for this visit in the Privacy page's box, because a code used
   before sign in has no account to join. Then both lists are read, the
   snapshot published if anything is live, and published again every few
   minutes while something is live and the reading has moved. */
var PL_EVERY_MS=5*60000;
function pracLiveBoot(){
 var tok='';
 try{var m=/#prac=([A-Za-z0-9_-]+)/.exec(location.hash||''); if(m){tok=plTokenOf(m[1]);
  history.replaceState(null,'',location.pathname+location.search);}}catch(e){}
 if(!plSignedIn()){
  if(tok){PL.held=tok; status('Sign in to connect to your practitioner, then open Account, Privacy. The link is held there for this visit.','ok');}
  return Promise.resolve(null);}
 var go=Promise.all([pracMineRead(), pracOn()?pracLiveRead():Promise.resolve(false)]).then(function(){
  if(tok)return plRedeem(tok,null);}).then(function(){return pracPublish(false);});
 if(!PL.timer)PL.timer=setInterval(function(){if(pracSightLive().length)pracPublish(false);},PL_EVERY_MS);
 try{document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden'&&pracSightLive().length)pracPublish(false);});}catch(e){}
 return go.then(function(){plRepaint(); return true;});}
