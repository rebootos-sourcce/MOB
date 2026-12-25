// The whole library as one file: every campaign, piece, rule and change, with the recordings inside it.
// Layout: a magic line, the length of the index, the index as JSON, then each file's bytes one after another.
// Built from parts, so a large recording is never held in memory twice.
const MAGIC = 'MOBREC-LIBRARY-1\n';
const enc = new TextEncoder(), dec = new TextDecoder();

export function pack(state, files) {
  const index = { made: new Date().toISOString(), state, files: files.map(f => ({ key: f.key, size: f.blob.size, type: f.blob.type || '' })) };
  const json = enc.encode(JSON.stringify(index));
  return new Blob([MAGIC, String(json.length).padStart(15, '0') + '\n', json, ...files.map(f => f.blob)], { type: 'application/octet-stream' });
}
export async function unpack(file) {
  const head = MAGIC.length + 16;
  const top = dec.decode(await file.slice(0, head).arrayBuffer());
  if (!top.startsWith(MAGIC)) throw new Error('This is not a MOB Recorder library file.');
  const len = Number(top.slice(MAGIC.length, MAGIC.length + 15));
  if (!Number.isFinite(len) || len <= 0) throw new Error('The library file is damaged at its start.');
  let index;
  try { index = JSON.parse(dec.decode(await file.slice(head, head + len).arrayBuffer())); } catch (e) { throw new Error('The library file is damaged in its index.'); }
  let at = head + len; const files = [];
  for (const f of index.files) {
    if (at + f.size > file.size) throw new Error('The library file is cut short. ' + f.key + ' is missing bytes.');
    files.push({ key: f.key, blob: file.slice(at, at + f.size, f.type) }); at += f.size;
  }
  return { made: index.made, state: index.state, files };
}
