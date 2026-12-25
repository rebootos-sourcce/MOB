// The frame clock. A page timer is slowed to a crawl once he switches to another tab or app; a worker's is not.
// A tick is only sent once the last frame is finished, so a slow machine drops frames instead of locking up.
let t = null, waiting = false;
onmessage = e => {
  if (e.data === 'done') { waiting = false; return; }
  clearInterval(t); waiting = false;
  if (e.data > 0) t = setInterval(() => { if (!waiting) { waiting = true; postMessage(0); } }, 1000 / e.data);
};
