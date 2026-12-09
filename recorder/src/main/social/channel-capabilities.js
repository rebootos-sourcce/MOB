'use strict';
const registry=require('./channel-capabilities.json');
// Public UI gets review metadata only, never credentials or arbitrary URLs
// accepted as input. No documentation state is treated as an authorization.
function channels(){return registry.channels.map(c=>({platform:c.platform,label:c.label,accountType:c.accountType,integration:c.integration,publish:c.publish,listComments:c.listComments,reply:c.reply,requirements:[...c.requirements],reviewedAt:registry.reviewedAt,ownerApproved:registry.ownerSignoff!==null}));}
function handoffUrl(platform){
 if(typeof platform!=='string')throw Error('Unknown channel');
 const found=registry.channels.find(c=>c.platform===platform);
 if(!found)throw Error('Unknown channel');
 const u=new URL(found.manualUrl);
 if(u.protocol!=='https:'||u.username||u.password||u.search||u.hash)throw Error('Invalid handoff URL');
 return u.href;
}
module.exports={channels,handoffUrl};
