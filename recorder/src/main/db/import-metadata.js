'use strict';
// Treat imported JSON as untrusted data, not SQL or a trusted file grant.
// Metadata-only import intentionally leaves media unlinked until a user
// selects the original through a dedicated relink workflow.
const TABLE_ORDER=['recordings','clips','transcripts','words','segments','edl_entries','markers','metadata_tags','production_packages','distributions'];
const ROOT_IDS=new Set(['recordings','clips','transcripts','production_packages','distributions']);
const MAX_ROWS=200000;
const KINDS=new Set(['mob-recording-export','mob-library-export']);
function validateBundle(bundle){
 if(!bundle||typeof bundle!=='object'||!KINDS.has(bundle.kind)||bundle.version!==1||!bundle.tables||typeof bundle.tables!=='object'||Array.isArray(bundle.tables))throw Error('Unrecognized library export');
 let count=0;
 for(const name of TABLE_ORDER){
  if(!Object.hasOwn(bundle.tables,name))continue;
  const rows=bundle.tables[name];
  if(!Array.isArray(rows))throw Error('Invalid table '+name);
  count+=rows.length;if(count>MAX_ROWS)throw Error('Library import row limit exceeded');
 }
}
function allowedColumns(db,table){
 const rows=db.all('PRAGMA table_info('+table+')');
 return new Set(rows.map(r=>r.name));
}
function prepareRow(row,table,columns){
 if(!row||typeof row!=='object'||Array.isArray(row))throw Error('Invalid row');
 const clean=Object.create(null);
 for(const key of Object.keys(row)){
  if(!columns.has(key)||!(/^[a-z_][a-z0-9_]*$/).test(key))throw Error('Unknown import column');
  const value=row[key];
  if(value!==null&&typeof value!=='string'&&typeof value!=='number')throw Error('Invalid import value');
  if(typeof value==='number'&&!Number.isFinite(value))throw Error('Invalid import number');
  if(typeof value==='string'&&value.length>2*1024*1024)throw Error('Import field too large');
  clean[key]=value;
 }
 // Root UUIDs preserve relationships. Auto-increment IDs are local only,
 // so do not import them or let a collision skip unrelated child rows.
 if(!ROOT_IDS.has(table))delete clean.id;
 if(table==='recordings'||table==='clips'){
  clean.path=null;clean.r2_key=null;
  if(table==='recordings'){clean.thumb=null;clean.status='missing';}
 }
 // No imported live share credentials, resumable URLs or pending jobs.
 if(table==='distributions'){
  clean.resume_session_uri=null;clean.platform_url=null;clean.status='imported_history';
 }
 return clean;
}
function importMetadata(db,bundle){
 validateBundle(bundle);
 const inserted={},skipped={};
 // Child records of skipped roots must not mutate already-existing local
 // recordings. Imported history is all-or-nothing for each bundle.
 const newRecordings=new Set(),newTranscripts=new Set();
 db.exec('BEGIN IMMEDIATE');
 try{
  for(const table of TABLE_ORDER){
   inserted[table]=0;skipped[table]=0;
   const cols=allowedColumns(db,table);
   for(const row of bundle.tables[table]||[]){
    const item=prepareRow(row,table,cols);
    if(ROOT_IDS.has(table)){
     if(typeof item.id!=='string'||!item.id||item.id.length>512)throw Error('Invalid import identity');
     if(db.get('SELECT id FROM '+table+' WHERE id=?',[item.id])){skipped[table]++;continue;}
    }
    if(table!=='recordings'){
     if(Object.hasOwn(item,'recording_id')&&!newRecordings.has(item.recording_id)){skipped[table]++;continue;}
     if(Object.hasOwn(item,'transcript_id')&&!newTranscripts.has(item.transcript_id)){skipped[table]++;continue;}
    }
    // Validate foreign references independently of generic FK checks so
    // an imported clip/package cannot borrow another recording's child.
    for(const [field,target] of [['clip_id','clips'],['package_id','production_packages']]){
     if(item[field]!=null){
      const ref=db.get('SELECT recording_id FROM '+target+' WHERE id=?',[item[field]]);
      if(!ref||ref.recording_id!==item.recording_id)throw Error('Cross-recording import reference');
     }
    }
    const keys=Object.keys(item);
    if(!keys.length)throw Error('Empty import row');
    db.run('INSERT INTO '+table+' ('+keys.join(',')+') VALUES ('+keys.map(()=>'?').join(',')+')',keys.map(k=>item[k]));
    inserted[table]++;
    if(table==='recordings')newRecordings.add(item.id);
    if(table==='transcripts')newTranscripts.add(item.id);
   }
  }
  db.exec('COMMIT');
 }catch(err){try{db.exec('ROLLBACK');}catch(_){}throw err;}
 return {inserted,skipped,mediaRelinkRequired:newRecordings.size>0};
}
module.exports={TABLE_ORDER,importMetadata,validateBundle};
