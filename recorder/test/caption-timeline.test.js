'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {retainedWords,timelineCaptions,captionFile}=require('../src/main/caption-timeline');
const entries=[{source_start_ms:0,source_end_ms:1000,output_start_ms:0,output_end_ms:1000},{source_start_ms:2000,source_end_ms:3000,output_start_ms:1000,output_end_ms:2000}];
const words=[{word:'kept',start_ms:100,end_ms:500},{word:'crossing',start_ms:900,end_ms:1100},{word:'removed',start_ms:1300,end_ms:1600},{word:'ending',start_ms:2400,end_ms:2950}];
test('only fully retained words map to edited time and captions stay bounded',()=>{
 assert.deepEqual(retainedWords(words,entries,3000),[{word:'kept',start:.1,end:.5},{word:'ending',start:1.4,end:1.95}]);
 const caps=timelineCaptions(words,entries,3000);
 assert.equal(caps.map(c=>c.text).join(' '),'kept ending');
 assert.ok(caps.every(c=>c.end_ms<=2000&&c.end_ms>c.start_ms));
 assert.ok(!captionFile(caps,'srt').includes('removed'));
});
test('no edits, final short caption and malformed ranges',()=>{
 const caps=timelineCaptions([{word:'last',start_ms:900,end_ms:1000},{word:'bad',start_ms:NaN,end_ms:1000}],[],1000);
 assert.deepEqual(caps,[{text:'last',start_ms:900,end_ms:1000}]);
 assert.match(captionFile(caps,'vtt'),/00:00:00.900 --> 00:00:01.000/);
 assert.throws(()=>captionFile(caps,'bad'),/format/);
});
test('caption text cannot inject new cues or markup',()=>{
 const s=captionFile([{text:'<b>literal</b>\n\ntext',start_ms:0,end_ms:1000}],'vtt');
 assert.ok(s.includes('&lt;b&gt;literal&lt;/b&gt; text'));
});
