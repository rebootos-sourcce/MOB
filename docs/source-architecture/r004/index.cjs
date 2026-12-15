'use strict';
// Isolated framework entrypoint; no UI/global install, no persistence.
const factories=['turn-context','semantic-evidence','dialogue-planner','consumer-contract'].map(n=>require('./'+n+'.cjs'));
module.exports=function createSourceFramework(E){
 if(!E||['srcTurnRead','srcSafe','srcPrior','evLedger','evVerdictOk','srcTurn','srcNext','srcAct','srcVetLine'].some(k=>typeof E[k]!=='function'))throw Error('canonical engine adapter unavailable');
 const context=factories[0](E), evidence=factories[1](E,context), planner=factories[2](E,context,evidence), consumers=factories[3](E,context,evidence,planner);
 return Object.freeze({begin:context.begin,cancel:context.cancel,plan:planner.plan,approve:consumers.approve,project:consumers.project});
};
