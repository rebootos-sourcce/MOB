'use strict';
// Additive enrollment of actual composed rows that retain their selected question.
// No new wording, no bypass of canonical final checks.
const R=require('../r007/delivery.cjs');
function install(s){
 s=R.install(s);
 const a="  if(!row||!row.q||row.q!==ask||!/^ask\\|/.test(row.key||'')||";
 const b="  if(!row||!row.q||!ask||row.ask!==ask||!/^ask\\|/.test(row.key||'')||\n     !(row.q===ask||row.q.endsWith(' '+ask))||";
 if(s.split(a).length!==2)throw Error('question enrollment anchor drift');
 s=s.replace(a,()=>b);
 // Invalidate enrolled local approval irreversibly on stale snapshot. A newly
 // composed row may earn its own approval; an old row must not regain it.
 const x="  return !!s&&s.owner===p.owner&&s.user===p.user&&s.state===p.state&&\n   row.q===p.line&&row.key===p.key&&row===SRC_CHAT[SRC_CHAT.length-1];\n }catch(e){return false;}";
 const y="  if(p.revoked)return false;\n  var ok=!!s&&s.owner===p.owner&&s.user===p.user&&s.state===p.state&&\n   row.q===p.line&&row.key===p.key&&row===SRC_CHAT[SRC_CHAT.length-1];\n  if(!ok)p.revoked=true;return ok;\n }catch(e){p.revoked=true;return false;}";
 if(s.split(x).length!==2)throw Error('question revoke anchor drift');
 return s.replace(x,()=>y);
}
module.exports={install};
