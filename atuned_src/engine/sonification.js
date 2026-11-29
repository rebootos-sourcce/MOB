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

/* Explicit presentation crosswalk: ANAT row owns the address IDs and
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
