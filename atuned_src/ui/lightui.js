/* ============================================================
   THE LIGHT, ON THE IMPRINTS PAGE, 22 December. The bank only ever showed
   weight, so a person who told a good story saw nothing of it and CQ's own
   curiosity about the good had no place to land. The engine reads a second
   list beside the imprints (storyLight, engine/light.js): what was said that
   was good. This is its read-only display, under the bank: a ring bead and a
   number for what was heard as light across the committed stories, and a
   second ring, doubled, for the light that was overdone. Symbol first, and
   what each one means is on hover and tap (light:bead, light:over in
   engine/data/gloss.js), never printed beside it.

   It is not a pill and not a pick. Release never offers light, so nothing
   here is a button and nothing joins IMP_PICK. It is derived from each
   entry's own text every time the page draws, the way the marks are, so the
   saved record is unchanged and an older record shows its light too.
   ============================================================ */
function impLightCount(){
 var ents=((typeof CURP!=='undefined'&&CURP&&CURP.story&&CURP.story.entries)||[]), n=0, over=0;
 ents.forEach(function(e){
  var t=String((e&&e.text)||''); if(!t||srcSafe(t))return;
  storyLight(t).forEach(function(l){n++; if(l.over)over++;});});
 return {n:n, over:over};}
function impLightRing(r,dbl){
 return '<svg class="oi" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8">'
  +'<circle cx="12" cy="12" r="'+r+'"/>'+(dbl?'<circle cx="12" cy="12" r="4"/>':'')+'</svg>';}
function impLightHtml(){
 var c=impLightCount(); if(!c.n)return '';
 var chip=function(term,ring,n){
  return '<span class="ip-lt"'+unpAttr(term)+' style="display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border:1px solid currentColor;border-radius:999px">'
   +ring+'<b>'+n+'</b></span>';};
 return '<div class="ip-light" data-say="value" style="display:flex;justify-content:center;gap:12px;padding:16px 0 8px">'
  +chip('light:bead',impLightRing(8,false),c.n)
  +(c.over?chip('light:over',impLightRing(8,true),c.over):'')+'</div>';}
