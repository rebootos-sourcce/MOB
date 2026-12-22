/* ============================================================
   THE PLUG, 22 December: a page hands CQ one card and CQ reads the cards
   (TOPLEVEL-SYSTEMS.md, piece 1). Only the avatar has one so far, at the
   foot of ui/avatarui.js. read() calls the page's own functions.
   ============================================================ */
var CQ_PLUGS={};
function cqPlug(card){if(card&&card.id)CQ_PLUGS[card.id]=card; return card;}
function cqCard(id){return CQ_PLUGS[id]||null;}
