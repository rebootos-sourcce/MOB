'use strict';
// sql.js export() may recreate its SQLite connection, resetting PRAGMAs.
// Always re-enable and verify FK enforcement before returning to callers.
function exportWithForeignKeys(db){
 let bytes;
 try{bytes=db.export();}
 finally{
  db.run('PRAGMA foreign_keys = ON');
  const result=db.exec('PRAGMA foreign_keys');
  if(result[0]?.values[0]?.[0]!==1)throw Error('Foreign key enforcement unavailable');
 }
 return bytes;
}
module.exports={exportWithForeignKeys};
