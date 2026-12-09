'use strict';
const {ipcMain}=require('electron');
const db=require('../db/sqlite');
const {getDeviceId}=require('../identity');
const {createWorkspace}=require('../social/workspace');
function register(){
 const workspace=()=>createWorkspace(db,getDeviceId());
 ipcMain.handle('social:accounts',()=>workspace().accounts());
 ipcMain.handle('social:inbox',(_e,input)=>workspace().list(input));
 ipcMain.handle('social:mark',(_e,input)=>workspace().mark(input));
 ipcMain.handle('social:saveDraft',(_e,input)=>workspace().saveDraft(input));
 ipcMain.handle('social:drafts',()=>workspace().drafts());
 ipcMain.handle('social:insights',()=>workspace().insights());
}
module.exports={register};
