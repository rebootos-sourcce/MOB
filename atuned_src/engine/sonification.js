/* Unified sonification: read-only adapter over the existing release register.
   Address identity is numeric; chakra identity is FLOWSEAT.k. No surface,
   screen coordinate, charge, or animation state can change the pitch.
   A missing carrier stays explicit. The resolver does not render or play.
   Staged independently of the active sound acceptance branch. */
function sonifyRegister(target,mode){
 if(mode!=='linear'&&mode!=='harmonic')return null;
 if(!target||typeof target!=='object'||Array.isArray(target))return null;
 var id=target.id, row, r;
 if(target.kind==='address'){
  if(!Number.isInteger(id))return null;
  row=NODES.find(function(n){return n.i===id;});
  if(!row)return null;
  r=releaseRegister(row,mode);
  if(!r)return null;
  return {key:'address:'+id,kind:'address',id:id,mode:mode,hz:r.hz,source:r.source};
 }
 if(target.kind==='chakra'){
  if(typeof id!=='string')return null;
  row=FLOWSEAT.find(function(s){return s.k===id;});
  if(!row)return null;
  return {key:'chakra:'+id,kind:'chakra',id:id,mode:mode,hz:row.hz,source:'seat-anchor'};
 }
 return null;
}
/* A grouped visual mark may represent several addresses. Preserve them all
   in canonical ID order; no arbitrary winner, average or simultaneous
   playback is implied. Any invalid member invalidates the group. */
function sonifyGroup(ids,mode){
 if(!Array.isArray(ids)||!ids.length||ids.some(function(id){return !Number.isInteger(id);}))return null;
 var unique=Array.from(new Set(ids)).sort(function(a,b){return a-b;});
 var rows=unique.map(function(id){return sonifyRegister({kind:'address',id:id},mode);});
 if(rows.some(function(r){return !r;}))return null;
 return {key:'addresses:'+unique.join(','),mode:mode,members:rows};
}

/* Semantic relationship identity is supplied by the existing renderer or
   graph, never inferred from screen coordinates. A link is not a new edge. */
function sonifyLink(key,ids,mode,tension){
 if(typeof key!=='string'||!key.trim())return null;
 var g=sonifyGroup(ids,mode);
 return g?{key:'link:'+key+':'+g.key,visualKey:'wire:'+key,mode:mode,members:g.members,tension:Number.isFinite(tension)?Math.max(0,Math.min(1,tension)):0}:null;
}

/* A compound is identified by its typed name and its actual leaves.
   A display name alone is not unique (see rings.js). */
function sonifyPatternIds(o){
 if(!o)return [];
 var ids=leaves(o).map(function(n){return n&&n.i;}).filter(function(i){return Number.isInteger(i);});
 return Array.from(new Set(ids)).sort(function(a,b){return a-b;});
}
function sonifyPatternKey(o){
 return o&&o.kind&&typeof o.nm==='string'?o.kind+':'+o.nm+':'+sonifyPatternIds(o).join(','):null;
}
function sonifyThread(outer,inner,tension){
 var a=Number.isInteger(outer&&outer.i)?'address:'+outer.i:sonifyPatternKey(outer);
 var b=sonifyPatternKey(inner);
 if(!a||!b)return null;
 return {key:a+'|'+b,ids:Number.isInteger(outer.i)?[outer.i]:sonifyPatternIds(outer),tension:Number.isFinite(tension)?Math.max(0,Math.min(1,tension)):0};
}

/* Pure audiovisual envelope, using a monotonic timestamp in milliseconds.
   It reflects a scheduled interaction, never a physiological measurement. */
function sonifyEnvelope(event,key,now){
 if(!event||typeof key!=='string'||event.key!==key||!Number.isFinite(now)||
    !Number.isFinite(event.start)||!Number.isFinite(event.duration)||event.duration<=0)return 0;
 var t=(now-event.start)/event.duration;
 if(t<=0||t>=1)return 0;
 return Math.sin(Math.PI*t);
}
function sonifyAddressKey(ids){
 if(!Array.isArray(ids)||!ids.length)return null;
 var a=Array.from(new Set(ids)).sort(function(a,b){return a-b;});
 return a.length===1?'address:'+a[0]:'addresses:'+a.join(',');
}

/* Explicit presentation mapping: ANAT row owns the address IDs and
   releaseRegister owns their frequencies. Broad or ambiguous artwork
   titles stay unassigned. No biological frequency is inferred. */
var SONIFY_NERVE_ROWS={
 'Optic nerves and chiasm':'Optic chiasm, and the optic nerves that meet in it',
 'Cardiac plexus, at the tracheal bifurcation, T4 to T5':'Cardiac plexus',
 'Celiac plexus and ganglia, T12 to L1':'Celiac plexus',
 'Lumbar plexus, L1 to L4, inside psoas':'Lumbar plexus, L1 to L4, beside the spine',
 'Cauda equina, the L2 to S5 roots below the cord':'Cauda equina, the lumbar and sacral roots below the conus medullaris',
 'Phrenic nerve, C3 to C5, to the diaphragm':'Phrenic nerves, down each side of the pericardium at T4 to T5',
 'Inferior mesenteric plexus, L3':'Nabhi, the navel: the inferior mesenteric plexus'
};
function sonifyNerve(title,mode){
 if(typeof title!=='string'||!Object.prototype.hasOwnProperty.call(SONIFY_NERVE_ROWS,title))return null;
 var row=ANAT.find(function(r){return r.s===SONIFY_NERVE_ROWS[title];});
 if(!row)return null;
 var reading=sonifyGroup(row.ids,mode);
 return reading?Object.assign({},reading,{key:'nerve:'+title,visualKey:'nerve:'+title,source:'anatomical-row',row:row.s}):null;
}
function sonifyBand(band,mode){
 var b=PMBANDS.find(function(p){return p.b===band;});
 return b?sonifyRegister({kind:'chakra',id:b.k},mode):null;
}

/* THE SELECTION HARMONIC'S SCOPE, 4 December, slice C of the Insight Panel
   brief (R21 to R25). One pure answer to "what should be humming", read off
   the selection and the reading and nothing else. It invents no pitch: every
   carrier is a releaseRegister tone (an address) or a seat anchor (FLOWSEAT),
   and the result is the same for the same input in any call order. The
   caller plays it; nothing here touches the host.

   The rules, each the team's pick where the canon is silent:
     address (also an imprint, which sits at one)   its own register tone
     seat, a point                                  its seat anchor
     saboteur, complex, hyper complex, super complex, child emotion
        the distinct register tones of its canonical leaves (sonifyPatternIds),
        every one of them, however many. Never an average, a mean pitch or a
        transposition.
     no selection                                   the seat anchors of the
        seats holding charge in the reading, so the hum is the active field;
        an unread or empty field is silence
     any kind with no leaves (a law, a mask, a domain...)   the field scope,
        and why says so; it never guesses a tone for it
   An address with no registered tone contributes nothing. The key names the
   scope and the tones, so an unchanged key is a scope that must not restart.

   EVERY TONE, 18 December, his words, ruling the cap out: "Whatever node I
   select, it should be playing the frequency at that register. Composite it
   with that downstream. So if I get to the fetter, it's just the one node. If
   I get to super complex, then it's compositing all those frequencies
   together." Asked whether a big group plays every tone or keeps a cap: "Play
   every tone." Before this a parent over eight distinct tones swapped its
   leaves for their seat anchors, so Lance 15's Judge + Crown Striker, twelve
   tones, sounded two, and every hyper and super complex on the roster sounded
   its seats and not itself. The level is still split across the voices
   (ui/insharm.js insHarmSet), so a bigger scope is never louder. */
var SONIFY_SCOPE_SPACE={sab:1,cx:1,hy:1,sup:1,fet:1};
function sonifySeatCarrier(b){
 var p=PMBANDS.filter(function(x){return x.b===b;})[0], hz=seatHz(b);
 return p&&hz!=null?{hz:hz,source:'seat-anchor',id:p.k}:null;
}
function sonifyScopeOf(ident,kind,carriers,why){
 var seen={}, list=carriers.filter(function(c){if(!c||seen[c.hz])return false;seen[c.hz]=1;return true;})
  .sort(function(a,b){return a.hz-b.hz;});
 return {key:ident+'@'+list.map(function(c){return c.hz;}).join(','),kind:kind,carriers:list,why:why||''};
}
function sonifyFieldScope(r,why){
 var seats=(r&&!r.unread&&r.seats)?r.seats.filter(function(s){return s&&s.weight>0;}):[];
 return sonifyScopeOf('field','field',seats.map(function(s){return sonifySeatCarrier(s.seat);}),
  why||(!r||r.unread?'no reading yet':seats.length?'':'no point holds charge'));
}
function sonifyScope(sel,r,mode){
 if(mode!=='linear'&&mode!=='harmonic')return null;
 if(!sel||typeof sel!=='object'||Array.isArray(sel)||!sel.kind)return sonifyFieldScope(r);
 var k=sel.kind, ids;
 if(k==='addr'||k==='atom'){
  var one=Number.isInteger(sel.i)?sonifyRegister({kind:'address',id:sel.i},mode):null;
  if(!one)return sonifyFieldScope(r,'that address is not registered');
  if(one.hz===null)return sonifyScopeOf('address:'+sel.i,'address',[],'that address has no registered tone');
  return sonifyScopeOf('address:'+sel.i,'address',[{hz:one.hz,source:one.source,id:sel.i}],'');
 }
 if(k==='seat'){
  var sc=typeof sel.nm==='string'?sonifySeatCarrier(sel.nm):null;
  return sc?sonifyScopeOf('seat:'+sel.nm,'seat',[sc],''):sonifyFieldScope(r,'that point has no tone anchor');
 }
 if(SONIFY_SCOPE_SPACE[k]){
  var tag=k+':'+sel.nm;
  if(k==='fet')ids=sonifyPatternIds({parts:W.filter(function(n){return n.cf===sel.nm;})});
  else{
   var o=(r&&!r.unread&&typeof sel.nm==='string')?insFind(r,k,sel.nm):null;
   if(!o)return sonifyFieldScope(r,'that '+k+' is not in this reading');
   ids=sonifyPatternIds(o);
  }
  var rows=ids.map(function(i){return sonifyRegister({kind:'address',id:i},mode);})
   .filter(function(x){return x&&x.hz!==null;});
  return sonifyScopeOf(tag,'group',rows.map(function(x){return {hz:x.hz,source:x.source,id:x.id};}),'');
 }
 return sonifyFieldScope(r,'a '+k+' has no leaves, so the field stays');
}
/* THE FIGURE FOR WHAT IS SOUNDING, 18 December, his words: "I can see the
   hertz change with the selection in the insight panel." One number for a
   scope, so the button can say what it plays. It is the Avatar signature's
   own arithmetic (ahsOf, engine/harmonic.js): the mean of the tones weighted
   by power, each voice's level squared. The level is the split insHarmSet
   plays (ui/insharm.js): by each carrier's w when any carries one, which is
   the field scope's charge, and evenly otherwise. So a single node reads its
   own tone, a group reads the composite of all its tones, and the field reads
   what the field hum plays. It is a figure for reading and nothing plays it:
   the voices stay the registered tones (R23). null when nothing would sound. */
function sonifyScopeHz(sc){
 if(!sc||!Array.isArray(sc.carriers)||!sc.carriers.length)return null;
 var n=sc.carriers.length, tw=0;
 sc.carriers.forEach(function(c){ if(c&&c.w>0)tw+=c.w; });
 var tot=0, fp=0;
 sc.carriers.forEach(function(c){
  if(!c||typeof c.hz!=='number'||!isFinite(c.hz))return;
  var lv=tw>0?(c.w>0?c.w:0)/tw:1/n, p=lv*lv;
  tot+=p; fp+=c.hz*p;});
 return tot>0?Math.round(fp/tot*100)/100:null;
}
