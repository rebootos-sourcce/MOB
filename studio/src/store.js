// Where the browser build keeps things: IndexedDB. One store for the state, one for the heavy files.
// If the browser refuses storage, everything still works in memory for the session and says so.
const NAME = 'mob-studio';
let dbp = null;
const mem = { kv: new Map(), blobs: new Map() };
export let durable = true;

function open() {
  if (dbp) return dbp;
  dbp = new Promise((res, rej) => {
    if (typeof indexedDB === 'undefined') return rej(new Error('no indexedDB'));
    const r = indexedDB.open(NAME, 1);
    r.onupgradeneeded = () => { r.result.createObjectStore('kv'); r.result.createObjectStore('blobs'); };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  }).catch(e => { durable = false; return null; });
  return dbp;
}
function tx(store, mode, fn) {
  return open().then(db => {
    if (!db) return fn(null);
    return new Promise((res, rej) => {
      const t = db.transaction(store, mode), os = t.objectStore(store);
      const rq = fn(os);
      t.oncomplete = () => res(rq && rq.result);
      t.onerror = t.onabort = () => rej(t.error);
    });
  });
}
export function get(store, key) { return tx(store, 'readonly', os => os ? os.get(key) : { result: mem[store].get(key) }); }
export function put(store, key, val) { return tx(store, 'readwrite', os => os ? os.put(val, key) : (mem[store].set(key, val), null)); }
export function del(store, key) { return tx(store, 'readwrite', os => os ? os.delete(key) : (mem[store].delete(key), null)); }
export function keys(store) { return tx(store, 'readonly', os => os ? os.getAllKeys() : { result: [...mem[store].keys()] }); }

// Ask the browser not to clear this site's data when the disk runs low.
export async function keep() { try { return !!(navigator.storage && navigator.storage.persist && await navigator.storage.persist()); } catch (e) { return false; } }
export async function room() { try { const e = await navigator.storage.estimate(); return { used: e.usage || 0, quota: e.quota || 0 }; } catch (e) { return null; } }
