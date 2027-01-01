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
 'Optic nerves and chiasm':['Optic chiasm, on the midline','Optic nerves, one from each eye to the chiasm'],
 'Cardiac plexus, at the tracheal bifurcation, T4 to T5':'Cardiac plexus',
 'Celiac plexus and ganglia, T12 to L1':'Celiac plexus',
 'Lumbar plexus, L1 to L4, inside psoas':'Lumbar plexus, L1 to L4, beside the spine',
 'Cauda equina, the L2 to S5 roots below the cord':'Cauda equina, the lumbar and sacral roots below the conus medullaris',
 'Phrenic nerve, C3 to C5, to the diaphragm':'Phrenic nerves, down each side of the pericardium at T4 to T5',
 'Inferior mesenteric plexus, L3':'Nabhi, the navel: the inferior mesenteric plexus'
};
function sonifyNerve(title,mode){
 if(typeof title!=='string'||!Object.prototype.hasOwnProperty.call(SONIFY_NERVE_ROWS,title))return null;
 /* one title may stand on more than one row: the chiasm is one mark and its two nerves are another two */
 var want=[].concat(SONIFY_NERVE_ROWS[title]), rows=ANAT.filter(function(r){return want.indexOf(r.s)>=0;});
 if(rows.length!==want.length)return null;
 var reading=sonifyGroup([].concat.apply([],rows.map(function(r){return r.ids;})),mode);
 return reading?Object.assign({},reading,{key:'nerve:'+title,visualKey:'nerve:'+title,source:'anatomical-row',row:want.join(' and ')}):null;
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
        and when that is more than SONIFY_SCOPE_CAP, the distinct seat anchors
        of those leaves, which are registered data and never more than seven.
        Never an average, a mean pitch or a transposition.
     no selection                                   the heaviest few places of
        this reading, voiced by its CQ (sonifyFieldScope); an unread field or
        one with nothing held is silence
     any kind with no leaves (a law, a mask, a domain...)   the field scope,
        and why says so; it never guesses a tone for it
   An address with no registered tone contributes nothing. The cap is the one
   sonifyFitting already keeps for a press. The key names the scope and the
   tones, so an unchanged key is a scope that must not restart. */
var SONIFY_SCOPE_CAP=8;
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
/* THE FIELD IS THE PERSON'S OWN, 31 December. His words: "If I toggle between
   different people with different CQ, all fully zoomed out, and I hit their
   tones, it seems to be playing the same tone over and over again." It was.
   The field scope named the seven point notes for every point holding any
   charge at all, which is nearly everyone, and charge moved only the loudness.

   So the field is now the heaviest few PLACES, each at its own register tone.
   A place's pitch still never moves (15 December): what differs between two
   people is which places sound, how loud each is, and how the chord is voiced.

     which    heaviest charge first, the lower address first on a tie, so one
              reading is always one sound
     how many three at CQ 100, four in the middle, five at CQ 0
     how close two chosen tones keep a ratio apart, from SONIFY_GAP_LOW at CQ 0
              to SONIFY_GAP_HIGH at CQ 100, and never under SONIFY_APART_HZ,
              under which the ear hears one wavering pitch and not two
     how loud the place's charge, times a share by its rank, so the heaviest
              one leads clearly even where several hold the same charge
     how rough one less CQ, handed to the player, which gives a low CQ chord
              more upper harmonics and a high one nearly none

   A CQ that is still waiting on laws (cqSuff) reads as the middle: a floor is
   not a low score. */
var SONIFY_APART_HZ=21, SONIFY_GAP_LOW=1.04, SONIFY_GAP_HIGH=1.26,
    SONIFY_RANK_W=[1,0.55,0.38,0.28,0.22];
function sonifyCoherence(r){
 var c=cqFigure(r);
 return c===null?0.5:Math.max(0,Math.min(1,c/100));}
function sonifyFieldScope(r,why,mode){
 var read=!!r&&!r.unread, held=read&&r.carrying?r.carrying.slice():[];
 var c=read?sonifyCoherence(r):0.5, want=3+Math.round((1-c)*2),
     ratio=SONIFY_GAP_LOW+(SONIFY_GAP_HIGH-SONIFY_GAP_LOW)*c, picked=[];
 held.sort(function(a,b){return b.sq-a.sq||a.i-b.i;});
 for(var i=0;i<held.length&&picked.length<want;i++){
  var reg=sonifyRegister({kind:'address',id:held[i].i},mode||'harmonic');
  if(!reg||reg.hz===null)continue;
  if(picked.some(function(p){
   return Math.abs(p.hz-reg.hz)<Math.max(SONIFY_APART_HZ,Math.min(p.hz,reg.hz)*(ratio-1));}))continue;
  picked.push({hz:reg.hz,source:reg.source,id:held[i].i,w:held[i].sq*SONIFY_RANK_W[picked.length]});}
 var sc=sonifyScopeOf('field','field',picked,
  why||(!read?'no reading yet':picked.length?'':'nothing held'));
 sc.rough=Math.round((1-c)*100)/100;
 /* the balance and the voicing are part of what sounds, so two people with the
    same places are still two scopes and a switch between them is heard */
 sc.key+='|'+sc.carriers.map(function(x){return x.w.toFixed(2);}).join(',')+'|'+sc.rough;
 return sc;}
function sonifyScope(sel,r,mode){
 if(mode!=='linear'&&mode!=='harmonic')return null;
 if(!sel||typeof sel!=='object'||Array.isArray(sel)||!sel.kind)return sonifyFieldScope(r,'',mode);
 var k=sel.kind, ids;
 if(k==='addr'||k==='atom'){
  var one=Number.isInteger(sel.i)?sonifyRegister({kind:'address',id:sel.i},mode):null;
  if(!one)return sonifyFieldScope(r,'that address is not registered',mode);
  if(one.hz===null)return sonifyScopeOf('address:'+sel.i,'address',[],'that address has no registered tone');
  return sonifyScopeOf('address:'+sel.i,'address',[{hz:one.hz,source:one.source,id:sel.i}],'');
 }
 if(k==='seat'){
  var sc=typeof sel.nm==='string'?sonifySeatCarrier(sel.nm):null;
  return sc?sonifyScopeOf('seat:'+sel.nm,'seat',[sc],''):sonifyFieldScope(r,'that point has no tone anchor',mode);
 }
 if(SONIFY_SCOPE_SPACE[k]){
  var tag=k+':'+sel.nm;
  if(k==='fet')ids=sonifyPatternIds({parts:W.filter(function(n){return n.cf===sel.nm;})});
  else{
   var o=(r&&!r.unread&&typeof sel.nm==='string')?insFind(r,k,sel.nm):null;
   if(!o)return sonifyFieldScope(r,'that '+k+' is not in this reading',mode);
   ids=sonifyPatternIds(o);
  }
  var rows=ids.map(function(i){return sonifyRegister({kind:'address',id:i},mode);})
   .filter(function(x){return x&&x.hz!==null;});
  var hz=[]; rows.forEach(function(x){if(hz.indexOf(x.hz)<0)hz.push(x.hz);});
  if(hz.length<=SONIFY_SCOPE_CAP)
   return sonifyScopeOf(tag,'group',rows.map(function(x){return {hz:x.hz,source:x.source,id:x.id};}),'');
  var seats=[]; ids.forEach(function(i){var n=BY[i], c=n&&sonifySeatCarrier(n.b); if(c)seats.push(c);});
  return sonifyScopeOf(tag,'group',seats,'more than '+SONIFY_SCOPE_CAP+' distinct tones, so its point anchors');
 }
 return sonifyFieldScope(r,'a '+k+' has no leaves, so the field stays',mode);
}
