/* ============================================================
   PICTURES THAT COME BACK. The owner, 1 January: "When I click on the journeys
   page... it does this weird flash where it goes all white for about 3
   seconds, and then all of the images that are on this page, they don't show
   up. It's all just black boxes."

   Reproduced by crashing the browser's graphics process: every canvas comes
   back empty, one drawn without the graphics card included, and a picture
   copied once and kept (MED_ART) stayed an empty copy for the rest of the
   visit. So nothing kept is trusted: a copy is looked at before it is used,
   and when the browser says a canvas is back, the kept copies are thrown away
   and the page is painted again.
   ============================================================ */
var ART_T=0, ART_LOOK=null;
/* one flat colour all over is a canvas that was lost, never a finished picture */
function artBlank(c){
 try{
  if(!ART_LOOK){var t=document.createElement('canvas'); t.width=40; t.height=14; ART_LOOK=t.getContext('2d',{willReadFrequently:true});}
  ART_LOOK.clearRect(0,0,40,14); ART_LOOK.drawImage(c,0,0,40,14);
  var d=ART_LOOK.getImageData(0,0,40,14).data, i;
  for(i=4;i<d.length;i++)if(d[i]!==d[i%4])return false;
  return true;
 }catch(e){return false;}}
function artBack(){
 clearTimeout(ART_T);
 ART_T=setTimeout(function(){
  ART_LOOK=null; MED_ART={};
  /* the badge pictures keep pre-drawn layers of their own */
  document.dispatchEvent(new Event('atuned:artlost'));
  if(typeof BADGEART!=='undefined'&&BADGEART.repaint)BADGEART.repaint();
  /* the Body map and the Compass keep a still layer each */
  if(typeof BM!=='undefined'){BM.stillKey=''; BM.dirty=true;}
  if(typeof ADVPIC!=='undefined')ADVPIC={};
  if(document.body.classList.contains('booted')){render(); medArtPaint();}
 },200);}
if(typeof document!=='undefined'){
 /* a canvas on the page, and one kept off it so the news arrives on a page
    that has none. The event does not bubble, so the page listens in capture */
 document.addEventListener('contextrestored',artBack,true);
 var artWatch=document.createElement('canvas'); artWatch.width=artWatch.height=300;
 var artWatchX=artWatch.getContext&&artWatch.getContext('2d');
 if(artWatchX){artWatchX.fillRect(0,0,300,300); artWatch.addEventListener('contextrestored',artBack);
  window.ART_WATCH=artWatch;}}
