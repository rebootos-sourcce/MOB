// Host-free navigation only. No user records, scores, or practice writes.
export const pages=Object.freeze(['discover','play','flow','embody']);
export function initial(profile,session){return {profile,session,page:'discover',trail:[],paused:false,closed:false};}
export function move(state,action,context){
 const no=reason=>({ok:false,reason,state});
 if(!state||!context||context.own!==true||!state.profile||state.profile!==context.profile||state.session!==context.session)return no('context_mismatch');
 if(!pages.includes(state.page)||!Array.isArray(state.trail)||state.trail.some(x=>!pages.includes(x)))return no('invalid_state');
 if(state.closed)return no('closed');
 if(action==='exit')return {ok:true,state:{...state,closed:true,paused:false}};
 if(action==='pause')return {ok:true,state:{...state,paused:true}};
 if(action==='resume')return state.paused?{ok:true,state:{...state,paused:false}}:no('not_paused');
 if(state.paused)return no('paused');
 if(action==='body')return {ok:true,state,contextOnly:'body'};
 if(action==='back')return state.trail.length?{ok:true,state:{...state,page:state.trail.at(-1),trail:state.trail.slice(0,-1)}}:no('start');
 if(!['next','skip'].includes(action))return no('unknown_action');
 const i=pages.indexOf(state.page);if(i===pages.length-1)return no('last_page');
 return {ok:true,state:{...state,page:pages[i+1],trail:[...state.trail,state.page]},skipped:action==='skip'};
}
