/* ============================================================
   WHY THIS IS ITS OWN MODULE, AND WHY THE APP DOES NOT CARRY IT. It was
   written into engine/sourceai.js beside srcJournalClaimsOf, the Journal's
   own claims check, and put the packed download 1,208 bytes over the
   owner's 2,000,000 byte ceiling (tools/products.js, PACKED_MAX) on a main
   that sat 133 bytes under it. The search for zero caller code in the app
   found two small functions, nowhere near that. Nothing in the app calls
   srcVoiceCanon either, so nothing in the app can call this: its callers
   today are tests/canoncite.js and tests/sharedsurfaces.js, and tomorrow
   the sign in seam, both of which load engine.js. So it takes the route
   engine/depthtext.js already takes, APP_OMIT in BUILD.sh: in engine.js,
   out of source.html, and off engine/export.js, because export.js is an
   app module and the omit guard stops the build on any app module that
   names what an omitted one declares. The day a surface wants a canon
   citation on screen, this comes off APP_OMIT and the margin is found then.
   ============================================================ */

/* ============================================================
   CANON CITED, R04 P1-10. srcVoiceCanon (voice_intelligence.js) is the one
   canon retrieval in the engine: explicit questions, the loaded tables,
   never a person's record. A made up name already came back as nothing
   rather than as an invented entry, and that holds. The task's criteria
   are wider than that one probe, "versioned, read only, with provenance;
   never invents an entry; says so when support is missing", and each was
   measured on srcVoiceCanon before anything here was written:

     versioned    nothing. The reply has no version field at all, so a
                  reading that cited canon on one build had no way to learn
                  on the next that the entry it cited had changed under it.
     provenance   eight of the thirteen registries (saboteur, axis, law,
                  expression, archetype, domain, mask, chakra) return rows
                  with no id, and no row of any registry carries an
                  evidence id. srcClaimsOf and srcJournalClaimsOf both cite
                  by id; canon was the one source a caller could only cite
                  by copying its text.
     missing      a miss is status UNREAD with records [] and the same note
                  a hit carries, "A name match is a catalog entry", about a
                  match that does not exist. And a registry name that does
                  not exist, srcVoiceCanon('notakind','fear'), comes back
                  byte for byte the same as a real registry with no entry,
                  so a typo in the caller reads as a fact about the canon.

   This wraps it and changes nothing in it, so every existing caller and
   tests/source-voice-intelligence.js read exactly what they read before.

   THE ID, the pattern srcClaimsOf already set: an id and never a copy of the
   text. 'canon:'+the registry's own source name+':'+the row's own id, or its
   name for the eight registries that key on a name, which is how the rest
   of the engine already keys them (srcClaimsOf's 'r.sabs:Selected' names a
   saboteur the same way), and no name repeats inside any of them. The
   'canon:' prefix is the scope, so a canon citation can never be mistaken
   for an Insight one ('r.', 'NODES.', 'trace:') or a Journal one ('entry:')
   and the reverse, P1-12's line between the surfaces.

   TWO VERSIONS, AND WHY ONE IS NOT ENOUGH. srcCanonVersion is the whole
   registry, a hash of every table srcVoiceCanon indexes, taken once per
   load because a canon update ships as a new build. It says the canon
   moved; it cannot say whether the one entry a reading cited moved, and
   flagging every old citation stale because an unrelated row was edited is
   the false alarm that teaches a caller to ignore the flag. So each cited
   row also carries its own digest, taken live at cite and at resolve, and
   srcCanonResolve answers CHANGED only when that row's own digest differs.
   Live and not cached, because the tables are not frozen and
   srcVoicePattern hands out the PATTERN96 record itself: measured, a caller
   that writes to it changes what every later lookup reads.

   READ ONLY. Every record handed out here is a frozen copy. Nothing here
   writes, and nothing a caller does to a reply reaches the tables. */
var SRC_CANON_VER=null;
/* the tables srcVoiceCanon indexes, in its own inventory order. Held to that
   inventory by tests/canoncite.js, so a registry added there and not here
   fails a gate instead of leaving the version blind to it. */
function srcCanonTables(){
 return [['NODES',NODES],['SAB33',SAB33],['CHARGES',CHARGES],['SI',SI],['EXPR',EXPR],
  ['ARCH',ARCH],['DOMAINS',DOMAINS],['MASKS',MASKS],['BANDS',BANDS],['PATTERN96',PATTERN96],
  ['RESEARCHANCHOR',RESEARCHANCHOR],['CANON_REC',CANON_REC],
  ['DEEP_PSYCHE',typeof DEEP_PSYCHE!=='undefined'?DEEP_PSYCHE:null]];}
function srcCanonVersion(){
 if(!SRC_CANON_VER){
  var t=srcCanonTables();
  SRC_CANON_VER={version:'canon-'+avatarHash(JSON.stringify(t)),
   tables:t.map(function(x){return x[0];})};}
 return {version:SRC_CANON_VER.version, tables:SRC_CANON_VER.tables.slice()};}
function srcCanonKey(rec){return rec&&rec.id!==undefined&&rec.id!==null?String(rec.id):String(rec&&rec.name);}
function srcCanonDigest(source,rec){return 'd'+avatarHash(source+'\n'+JSON.stringify(rec));}
function srcCanonRow(item){
 var rec=JSON.parse(JSON.stringify(item.record));
 return Object.freeze({kind:item.kind, source:item.source,
  evidenceId:'canon:'+item.source+':'+srcCanonKey(rec),
  digest:srcCanonDigest(item.source,rec), record:Object.freeze(rec)});}
/* support is the field the criterion asks for, named so a caller can log it:
   found, none, or index for an empty query. reason says which none:
   no_entry when the registry exists and holds nothing that matches,
   unknown_kind when the registry asked for does not exist. gap is the one
   line a log or a reply can carry; it never names a near miss as support. */
function srcCanonCite(kind,query,limit){
 var ver=srcCanonVersion().version;
 var res=srcVoiceCanon(kind,query,limit);
 var k=String(kind||'all').toLowerCase(), q=String(query||'').trim();
 var known=k==='all'||(res.inventory||[]).some(function(r){return r.kind===k;});
 var base={canonVersion:ver, records:[], evidenceIds:[], more:false};
 if(!known)return Object.assign(base,{status:'UNREAD', support:'none', reason:'unknown_kind',
  gap:'There is no canon registry called "'+k+'".'});
 if(!q)return Object.assign(base,{status:'INDEX', support:'index', reason:'no_query', gap:''});
 if(!res.records||!res.records.length)return Object.assign(base,{status:'UNREAD', support:'none',
  reason:'no_entry', gap:'No canon entry matches "'+q+'".'});
 var rows=res.records.map(srcCanonRow);
 return Object.assign(base,{status:'READ', support:'found', reason:'', gap:'',
  records:rows, evidenceIds:rows.map(function(r){return r.evidenceId;}), more:!!res.more,
  note:res.note});}
/* AN ID BACK TO ITS ENTRY. digest is what the caller stored when it cited;
   without one the answer is READ, with one that no longer matches it is
   CHANGED and carries the row as it reads now, so the caller decides what
   an old reading should say. An id that is not a canon id, or names no
   entry, is UNREAD with the reason, never the nearest row standing in. */
function srcCanonResolve(evidenceId,digest){
 var ver=srcCanonVersion().version;
 var m=/^canon:([A-Z0-9_]+):([\s\S]+)$/.exec(String(evidenceId==null?'':evidenceId));
 if(!m)return {status:'UNREAD', reason:'not_canon', canonVersion:ver, record:null};
 var inv=srcVoiceCanon('all','').inventory.filter(function(r){return r.source===m[1];})[0];
 if(!inv)return {status:'UNREAD', reason:'unknown_source', canonVersion:ver, record:null};
 /* the exact row only. srcVoiceCanon matches an id exactly and a name by
    substring, so its answer is filtered back down to the one row whose own
    key is this one: a longer name that merely contains it is not it */
 var hit=(srcVoiceCanon(inv.kind,m[2],12).records||[]).filter(function(x){
  return srcCanonKey(x.record)===m[2];})[0];
 if(!hit)return {status:'UNREAD', reason:'not_found', canonVersion:ver, record:null};
 var row=srcCanonRow(hit);
 var same=digest==null||digest===row.digest;
 return {status:same?'READ':'CHANGED', reason:same?'':'digest_changed', canonVersion:ver,
  evidenceId:row.evidenceId, digest:row.digest, record:row.record};}
