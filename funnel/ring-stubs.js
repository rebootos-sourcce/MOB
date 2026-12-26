/* THE APP'S OWN SCREEN HELPERS, stood in for on the quiz page, where her ring
   runs with no app round it: there is no chain to read, nothing placed and no
   resize gate. */
var $=function(i){return document.getElementById(i);};
function computeSeen(){return null;}
function atuDpr(cap,lo){var d=window.devicePixelRatio||1; if(cap)d=Math.min(cap,d); if(lo)d=Math.max(lo,d); return d;}
function atuResize(){}
function atuFrame(f){requestAnimationFrame(f);}
function stPlacedNow(){return [];}
