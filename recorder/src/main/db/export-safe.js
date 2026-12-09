'use strict';
// sql.js export can recreate its connection. Restore foreign keys on both
// success and failure, without masking the original error.
function restoreForeignKeys(db){
 db.run('PRAGMA foreign_keys = ON');
 if(db.exec('PRAGMA foreign_keys')[0]?.values[0]?.[0]!==1)throw Error('Foreign key enforcement unavailable');
}
function exportWithForeignKeys(db){
 let bytes;
 try{bytes=db.export();}
 catch(error){
  try{restoreForeignKeys(db);}catch(restoreError){throw new AggregateError([error,restoreError],'Export and foreign key restoration failed');}
  throw error;
 }
 restoreForeignKeys(db);
 return bytes;
}
module.exports={exportWithForeignKeys};
