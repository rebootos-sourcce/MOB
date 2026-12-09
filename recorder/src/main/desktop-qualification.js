'use strict';
// Synthetic desktop integration, not physical device or human-speech acceptance.
const fs=require('node:fs/promises'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const {applyCuts,loadEdl,undoLastCut}=require('./edl');
const {createDerivative,registerDerivative}=require('./derivative');
const {timelineCaptions,captionFile}=require('./caption-timeline');
const {assemblePackage}=require('./production');
const {getDeviceId}=require('./identity');
const {recordingKey}=require('./r2/key');
const ffmpeg=require('./ffmpeg');
async function hash(file){return crypto.createHash('sha256').update(await fs.readFile(file)).digest('hex');}
async function verifyDesktopPipeline({db,recordingId,root}){
 const source=db.get('SELECT * FROM recordings WHERE id=?',[recordingId]);
 assert.ok(source?.path&&source.duration_ms>=1500,'Recording too short for edit fixture');
 const before=await hash(source.path),duration=source.duration_ms;
 const cut={start_ms:Math.floor(duration/3),end_ms:Math.floor(duration/3)+300};
 const entries=applyCuts(recordingId,duration,[cut]);
 assert.equal(entries.length,2);
 const expected=duration-300;
 const artifact=await createDerivative(path.join(root,'derivatives'),'mp4',file=>ffmpeg.renderEdl(source.path,file,entries));
 const observed=await ffmpeg.probeDuration(artifact.path);
 assert.ok(Number.isFinite(observed)&&Math.abs(observed-expected)<=150,'Rendered duration mismatch: '+observed+' / '+expected);
 const id=crypto.randomUUID();
 await registerDerivative(artifact,()=>db.run("INSERT INTO recordings(id,device_id,path,duration_ms,codec,status,r2_key,title,size_bytes,created_at) VALUES(?,?,?,?,'h264','ready',?,'Synthetic edit',?,datetime('now'))",[id,getDeviceId(),artifact.path,observed,recordingKey(id,'mp4'),artifact.size]),()=>db.flush());
 const transcript=db.get('SELECT id FROM transcripts WHERE recording_id=? ORDER BY created_at DESC LIMIT 1',[recordingId]);
 const words=db.all('SELECT word,start_ms,end_ms FROM words WHERE transcript_id=? ORDER BY start_ms',[transcript.id]);
 const caps=timelineCaptions(words,entries,duration);
 assert.ok(caps.every((c,i)=>c.end_ms<=expected&&c.end_ms>c.start_ms&&(!i||caps[i-1].end_ms<=c.start_ms)));
 const captionsPath=path.join(root,'edited.srt');
 await fs.writeFile(captionsPath,captionFile(caps,'srt'),{flag:'wx'});
 const {packageId}=await assemblePackage({recordingId});
 const pkg=db.get('SELECT chapters_json,title FROM production_packages WHERE id=?',[packageId]);
 assert.ok(JSON.parse(pkg.chapters_json).every(c=>c.start_ms>=0&&c.start_ms<expected));
 assert.equal(await hash(source.path),before);
 await db.flush();
 const databasePath=db.getDbPath(),backup=db.backupNow('qualification');
 assert.ok(backup,'Backup unavailable');
 // Read a separate, restored file via real SQL.js; never replace the active DB.
 const restoredPath=path.join(root,'restored.db');
 await fs.copyFile(backup,restoredPath);
 const SQL=await require('sql.js')({locateFile:name=>path.join(path.dirname(require.resolve('sql.js')),name).replace(/app\.asar(?=[/\\])/g,'app.asar.unpacked')});
 const restored=new SQL.Database(await fs.readFile(restoredPath));
 try{
  assert.equal(restored.exec('PRAGMA integrity_check')[0].values[0][0],'ok');
  assert.equal(restored.exec('PRAGMA foreign_key_check').length,0);
  const rows=restored.exec("SELECT id FROM recordings WHERE id IN ('"+recordingId+"','"+id+"')");
  assert.equal(rows[0].values.length,2);
 }finally{restored.close();}
 await db.close();await db.init(databasePath);
 assert.equal(db.get('SELECT path FROM recordings WHERE id=?',[id]).path,artifact.path);
 assert.equal(loadEdl(recordingId).length,2);
 undoLastCut(recordingId);assert.equal(loadEdl(recordingId).length,0);await db.flush();
 assert.equal(await hash(source.path),before);
 return {fixture:'synthetic devices and fake transcript; actual media render and SQLite',duration,expected,observed,captions:caps.length,sourcePreserved:true,restoreIntegrity:true,reopened:true,undoPersisted:true};
}
module.exports={verifyDesktopPipeline};
