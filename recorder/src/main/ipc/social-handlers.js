'use strict';
const {ipcMain,dialog,BrowserWindow,shell}=require('electron');
const db=require('../db/sqlite');
const {getDeviceId}=require('../identity');
const {createWorkspace}=require('../social/workspace');
function register(){
 const enabled=process.env.STUDIO_YOUTUBE_READ_BETA==='1'&&!!process.env.STUDIO_GOOGLE_DESKTOP_CLIENT_ID;
 let pilot=null;
 function readPilot(){
  if(!enabled)throw Error('YouTube read-only pilot is not configured');
  if(!pilot){
   const {createYouTubeReadPilot}=require('../social/youtube-read-pilot');
   pilot=createYouTubeReadPilot({db,vault:require('../social/token-vault').getSocialVault(),ownerId:getDeviceId(),clientId:process.env.STUDIO_GOOGLE_DESKTOP_CLIENT_ID,clientSecret:process.env.STUDIO_GOOGLE_DESKTOP_CLIENT_SECRET,fetchImpl:fetch,openExternal:url=>{
    const target=new URL(url);
    if(target.origin!=='https://accounts.google.com'||target.pathname!=='/o/oauth2/v2/auth')throw Error('Untrusted OAuth URL');
    return shell.openExternal(url);
   }});
  }
  return pilot;
 }
 ipcMain.handle('social:readPilotStatus',()=>({enabled}));
 ipcMain.handle('social:connectYouTubeRead',async(event,{accountId}={})=>{
  const p=readPilot();
  const answer=await dialog.showMessageBox(BrowserWindow.fromWebContents(event.sender),{type:'question',buttons:['Cancel','Connect read-only'],defaultId:0,cancelId:0,message:'Connect YouTube channel '+String(accountId).slice(0,64)+'?',detail:'Google consent will open in your browser. This pilot can read owned video comments and store them locally. No publishing or reply sending.'});
  if(answer.response!==1)return {canceled:true};
  return p.connect(accountId);
 });
 ipcMain.handle('social:syncYouTubeVideo',(_event,{accountId,videoId}={})=>readPilot().syncVideo(accountId,videoId,{signal:AbortSignal.timeout(60000)}));
 ipcMain.handle('social:disconnectYouTubeRead',async(event,{accountId}={})=>{
  const p=readPilot();
  const answer=await dialog.showMessageBox(BrowserWindow.fromWebContents(event.sender),{type:'warning',buttons:['Cancel','Revoke and remove'],defaultId:0,cancelId:0,message:'Disconnect YouTube channel '+String(accountId).slice(0,64)+'?',detail:'Revoke this authorization and remove local credentials, cached comments, posts and drafts for this channel.'});
  if(answer.response!==1)return {canceled:true};
  return p.disconnect(accountId);
 });
 const {channels,handoffUrl}=require('../social/channel-capabilities');
 ipcMain.handle('social:channelCapabilities',()=>channels());
 ipcMain.handle('social:openManualChannel',async(_e,{platform}={})=>{
  await shell.openExternal(handoffUrl(platform));
  return {opened:true,posted:false};
 });
 const workspace=()=>createWorkspace(db,getDeviceId());
 ipcMain.handle('social:accounts',()=>workspace().accounts());
 ipcMain.handle('social:inbox',(_e,input)=>workspace().list(input));
 ipcMain.handle('social:mark',(_e,input)=>workspace().mark(input));
 ipcMain.handle('social:saveDraft',(_e,input)=>workspace().saveDraft(input));
 ipcMain.handle('social:drafts',()=>workspace().drafts());
 ipcMain.handle('social:insights',()=>workspace().insights());
}
module.exports={register};
