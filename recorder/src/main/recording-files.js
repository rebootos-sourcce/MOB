'use strict';
/**
 * Streams MediaRecorder chunks to disk as they arrive (so a crash never loses
 * the whole take), then hands the raw file to ffmpeg for finalizing.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('node:crypto');
const {RawStream}=require('./raw-stream');
const {saveFinalVideo}=require('./final-video');
const { app } = require('electron');
const ffmpeg = require('./ffmpeg');

function rawDir() {
  const d = path.join(app.getPath('userData'), 'recordings');
  fs.mkdirSync(d, { recursive: true });
  return d;
}

function stamp(d = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}-${p(d.getMinutes())}-${p(d.getSeconds())}`;
}

class RawRecording {
  constructor() {
    this.startedAt = new Date();
    this.id=crypto.randomUUID();
    this.path = path.join(rawDir(), `raw-${stamp(this.startedAt)}-${this.id}.mkv`);
    this.writer=new RawStream(fs.createWriteStream(this.path,{highWaterMark:1<<20,flags:'wx'}));
  }
  append(buffer){return this.writer.append(buffer);}
  end(){return this.writer.end();}
  get bytes(){return this.writer.bytes;}
  get backlogged(){return this.writer.stalled;}
  get hadError(){return this.writer.writeError;}

  suggestedName(format) {
    return `Recording ${stamp(this.startedAt)}-${this.id.slice(0,8)}.${format}`;
  }
  async finalize(outputPath, opts, onProgress, signal) {
    await this.end();
    if(this.hadError)throw this.hadError;
    return saveFinalVideo(outputPath,opts.format,temp=>ffmpeg.finalize(this.path,temp,opts,onProgress,signal),{signal});
  }
}

// Never age-delete an unconfirmed original. Report recoverable raw files.
function listRecoverableRaw(directory=rawDir()){
 const results=[];
 try{
  for(const name of fs.readdirSync(directory)){
   if(!/^raw-.*\.mkv$/i.test(name))continue;
   const file=path.join(directory,name),stat=fs.lstatSync(file);
   if(stat.isFile()&&stat.size>0)results.push({path:file,bytes:stat.size,modifiedAt:stat.mtime.toISOString()});
  }
 }catch(_){}
 return results.sort((a,b)=>b.modifiedAt.localeCompare(a.modifiedAt));
}
module.exports = { RawRecording, rawDir, listRecoverableRaw, stamp };
