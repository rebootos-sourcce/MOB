'use strict';
/* V2-P01 isolated preflight prototype; NOT in the product manifest.
 * Source base 9553acce56c4b4acd3fcd5ba88331f308294c9da.
 * Existing APIs: trace.js:998-1005, 1336-1409; storyui.js:1815-1935;
 * evidence.js:389-454; avatargraph.js:22-27. No new persisted schema.
 * Host must establish authorization, active own profile, successful save,
 * and explicit selection. Never supply these flags from model output.
 * The current Journal stores seat verdicts, not exact pattern confirmations;
 * those cannot promote a story to a confirmed address. Onboarding ob.yes
 * or an explicit confirmed edge in existing p.trace can support exact addresses. No new graph, evidence, ritual writer,
 * or endpoint; this gate only allows a proposal, never a mutation.
 * Dependency-injected synthetic tests: node v2-source-orchestration/preflight.cjs
 * Full real-engine and browser gates remain required before integration.
 */
function preflight(req, engine) {
  const refuse = reason => ({ok:false, reason});
  if (!req || req.authorized !== true || req.userSelected !== true) return refuse('authorization_required');
  const p = req.profile;
  if (!p || typeof p.id !== 'string' || !p.id || req.activeProfileId !== p.id) return refuse('profile_mismatch');
  if (req.saved !== true) return refuse('story_not_saved');
  if (typeof req.storyId !== 'string' || !req.storyId || req.storyId.startsWith('entry#')) return refuse('unstable_story_id');
  if (!Number.isSafeInteger(req.patternId) || req.patternId < 0) return refuse('invalid_pattern_id');
  if (req.objective !== 'release' && req.objective !== 'becoming') return refuse('objective_required');
  if (!engine || ['traceStoryIds','traceFromRecord','traceStorySupportReadEdges','srcSafe'].some(k => typeof engine[k] !== 'function')) return refuse('engine_unavailable');
  try {
    const entries = p.story && p.story.entries;
    if (!Array.isArray(entries)) return refuse('story_not_found');
    const ids = engine.traceStoryIds(p);
    if (!Array.isArray(ids) || ids.length !== entries.length || ids.filter(x => x === req.storyId).length !== 1) return refuse('story_not_found');
    const e = entries[ids.indexOf(req.storyId)];
    if (!e || typeof e.text !== 'string' || !e.text.trim() || typeof e.t !== 'string' || !Number.isFinite(Date.parse(e.t))) return refuse('story_unreadable');
    // Timestamp collisions are not safe orchestration identities: suffixes shift on removal.
    if (entries.filter(x => x && x.t === e.t).length !== 1) return refuse('ambiguous_story_identity');
    if (engine.srcSafe(e.text)) return refuse('story_held');
    const ob = e.ob;
    if (ob && Array.isArray(ob.no) && ob.no.includes(req.patternId)) return refuse('pattern_rejected');
    const from = 'story:' + req.storyId, to = 'pattern:' + req.patternId;
    const matches = x => x && x.from === from && x.to === to && x.edge === 'supports' && x.src === 'user_confirmed';
    const mirrorYes = !!(ob && Array.isArray(ob.yes) && ob.yes.includes(req.patternId));
    const storedYes = !!(p.trace && Array.isArray(p.trace.edges) && p.trace.edges.some(matches));
    if (!mirrorYes && !storedYes) return refuse('exact_pattern_confirmation_required');
    const g = engine.traceFromRecord(p, []);
    if (!g || !Array.isArray(g.nodes) || !Array.isArray(g.edges) || !Array.isArray(g.refused)) return refuse('invalid_graph');
    if (g.refused.length || (g.gaps || []).some(x => x && x.story === from && ['unread','no_text','undated'].includes(x.kind))) return refuse('graph_refused');
    const edges = engine.traceStorySupportReadEdges(g,p);
    if (!Array.isArray(edges)) return refuse('invalid_graph');
    if (!g.nodes.some(n => n && n.type === 'pattern' && String(n.id) === String(req.patternId))) return refuse('unknown_pattern');
    if (!edges.some(x => matches(x) && (storedYes || (mirrorYes && x.yes === true)))) return refuse('confirmation_not_current');
    return {ok:true, status:'eligible_for_proposal', profileId:p.id, storyId:req.storyId, patternId:req.patternId, objective:req.objective, writeAuthority:'NONE'};
  } catch (_) { return refuse('engine_read_failed'); }
}

function runTests(preflight) {
  const t='2026-12-14T12:00:00.000Z';
  const base=()=>({authorized:true,userSelected:true,saved:true,activeProfileId:'p1',profile:{id:'p1',story:{entries:[{t,text:'I said yes to avoid conflict.',ob:{yes:[12],no:[]}}]}},storyId:t,patternId:12,objective:'release'});
  const engine=()=>({traceStoryIds:p=>p.story.entries.map((x,i)=>x.t),srcSafe:()=>false,traceFromRecord:()=>({nodes:[{type:'pattern',id:'12'}],edges:[{from:'story:'+t,to:'pattern:12',edge:'supports',src:'user_confirmed',yes:true}],refused:[],gaps:[]}),traceStorySupportReadEdges:g=>g.edges});
  let passed=0;const failures=[];
  function check(name, expected, change, alter) {
    const r=base(),e=engine();if(change)change(r);if(alter)alter(e);
    const before=JSON.stringify(r);const out=preflight(r,e);
    if((out.ok?'eligible':out.reason)!==expected||JSON.stringify(r)!==before||(out.ok&&out.writeAuthority!=='NONE'))failures.push({name,out});else passed++;
  }
  check('exact yes','eligible');
  check('becoming','eligible',r=>r.objective='becoming');
  check('no authorization','authorization_required',r=>r.authorized=false);
  check('no selection','authorization_required',r=>r.userSelected=false);
  check('cross profile','profile_mismatch',r=>r.activeProfileId='p2');
  check('unsaved','story_not_saved',r=>r.saved=false);
  check('unstable id','unstable_story_id',r=>r.storyId='entry#0');
  check('invalid address','invalid_pattern_id',r=>r.patternId='12');
  check('missing objective','objective_required',r=>delete r.objective);
  check('missing engine','engine_unavailable',null,e=>delete e.srcSafe);
  check('unknown story','story_not_found',r=>r.storyId='other');
  check('duplicate time','story_not_found',r=>r.profile.story.entries.push({...r.profile.story.entries[0]}));
  check('suffix collision','ambiguous_story_identity',r=>r.profile.story.entries.push({...r.profile.story.entries[0]}),e=>e.traceStoryIds=()=>[t,t+'#1']);
  check('blank text','story_unreadable',r=>r.profile.story.entries[0].text=' ');
  check('safety hold','story_held',null,e=>e.srcSafe=()=>true);
  check('rejection','pattern_rejected',r=>r.profile.story.entries[0].ob.no=[12]);
  check('seat yes not address yes','exact_pattern_confirmation_required',r=>{delete r.profile.story.entries[0].ob;r.profile.story.entries[0].verdicts=[{seat:'heart',v:'yes'}]});
  check('different pattern','exact_pattern_confirmation_required',r=>r.profile.story.entries[0].ob.yes=[13]);
  const stored = r => {delete r.profile.story.entries[0].ob; r.profile.trace={edges:[{from:'story:'+t,to:'pattern:12',edge:'supports',src:'user_confirmed'}]};};
  check('stored exact confirmation','eligible',stored,e=>{const f=e.traceFromRecord;e.traceFromRecord=()=>{const g=f();delete g.edges[0].yes;return g}});
  check('stored edge filtered','confirmation_not_current',stored,e=>e.traceStorySupportReadEdges=()=>[]);
  check('stored proposal not confirmation','exact_pattern_confirmation_required',r=>{stored(r);r.profile.trace.edges[0].src='proposed'});
  check('stored edge cannot override explicit no','pattern_rejected',r=>{stored(r);r.profile.story.entries[0].ob={no:[12]}});
  check('stored edge cannot override inferred read','confirmation_not_current',stored,e=>{const f=e.traceFromRecord;e.traceFromRecord=()=>{const g=f();g.edges[0].src='inferred';return g}});
  check('filtered correction','confirmation_not_current',null,e=>e.traceStorySupportReadEdges=()=>[]);
  check('inferred edge','confirmation_not_current',null,e=>{const f=e.traceFromRecord;e.traceFromRecord=()=>{const g=f();g.edges[0].src='inferred';return g}});
  check('unmarked edge','confirmation_not_current',null,e=>{const f=e.traceFromRecord;e.traceFromRecord=()=>{const g=f();delete g.edges[0].yes;return g}});
  check('refused graph','graph_refused',null,e=>{const f=e.traceFromRecord;e.traceFromRecord=()=>({...f(),refused:[{}]})});
  check('unread story','graph_refused',null,e=>{const f=e.traceFromRecord;e.traceFromRecord=()=>({...f(),gaps:[{kind:'unread',story:'story:'+t}]})});
  check('unknown node','unknown_pattern',null,e=>{const f=e.traceFromRecord;e.traceFromRecord=()=>({...f(),nodes:[]})});
  check('engine exception','engine_read_failed',null,e=>e.traceFromRecord=()=>{throw Error('fixture')});
  check('malformed graph','invalid_graph',null,e=>e.traceFromRecord=()=>({}));
  return {passed,failed:failures.length,failures};
}

module.exports={preflight,runTests};
if(require.main===module){const r=runTests(preflight);console.log(JSON.stringify(r,null,2));if(r.failed)process.exitCode=1;}
