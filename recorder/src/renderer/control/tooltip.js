'use strict';
// Styled tooltips for the control panel (design direction, rule 11).
//
// Every control already carries its text in a `title` attribute, much of it
// set at runtime by control.js. Rather than change any of that, this lifts
// the title off an element while the pointer is over it (so the native
// tooltip doesn't also appear), shows the same text in #tip, and puts the
// title back on leave. The compact recording bar is too small to hold a tip,
// so it keeps the native one.
(() => {
  const tip = document.createElement('div');
  tip.id = 'tip';
  tip.setAttribute('role', 'tooltip');
  document.body.appendChild(tip);

  let owner = null;   // element whose title is currently lifted
  let lifted = '';
  let timer = null;

  function restore() {
    clearTimeout(timer);
    tip.classList.remove('show');
    // Only put the title back if nothing else set a new one meanwhile.
    if (owner && !owner.hasAttribute('title')) owner.setAttribute('title', lifted);
    owner = null;
  }

  function place() {
    if (!owner || !owner.isConnected) return restore();
    const r = owner.getBoundingClientRect();
    const t = tip.getBoundingClientRect();
    const pad = 8;
    const left = Math.max(pad, Math.min(window.innerWidth - t.width - pad, r.left + r.width / 2 - t.width / 2));
    let top = r.bottom + 8;
    if (top + t.height > window.innerHeight - pad) top = r.top - t.height - 8;
    tip.style.left = Math.round(left) + 'px';
    tip.style.top = Math.round(Math.max(pad, top)) + 'px';
    tip.classList.add('show');
  }

  document.addEventListener('mouseover', (e) => {
    if (document.body.classList.contains('compact')) return;
    const el = e.target.closest ? e.target.closest('[title]') : null;
    if (!el || el === owner) return;
    const text = el.getAttribute('title');
    if (!text) return;
    restore();
    owner = el;
    lifted = text;
    el.removeAttribute('title');
    tip.textContent = text;
    timer = setTimeout(place, 350);
  });
  document.addEventListener('mouseout', (e) => {
    if (owner && !owner.contains(e.relatedTarget)) restore();
  });
  // A click usually changes what the control says, and scrolling moves it.
  document.addEventListener('mousedown', restore, true);
  document.addEventListener('scroll', restore, true);
  window.addEventListener('blur', restore);
})();
