'use strict';
// R005 staged composition using canonical engine fusion.
module.exports=function createSourceFramework(E,templates){
 if(!E||typeof E.srcTurnAnalysis!=='function'||typeof E.avatarGraphProject!=='function'||!templates)throw Error('missing canonical adapters');
 const session=require('./evidence-session.cjs')(E),dialogue=require('./decision-composer.cjs')(E,session,templates),graph=require('./graph-bridge.cjs')(E,session);
 return Object.freeze({begin:session.begin,cancel:session.cancel,evidence:session.view,plan:dialogue.plan,approve:dialogue.approve,project:dialogue.project,graph:graph.project});
};
