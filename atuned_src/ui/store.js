/* ============================================================
   THE STORE, 29 December. His words: "so we probably need to set up a
   store." "under the user menu just for now. I don't know where I want to
   put it." "Like the practitioner mode, so you can turn it on and off."

   So it is practitioner mode's shape (pracOn and pracSwitch,
   ui/practitioner.js): a device setting, never a profile write, off until
   asked for, with a switch in the profile menu and a Store row under it only
   while it is on. The pop-up is the page's square one (.pp .fg-card,
   ui/fieldguide.js, the same size). Billing does not read this setting.

   THE CARDS ARE planCardsHtml (ui/plans.js), the same function Billing
   draws. A second copy of the prices here would be the first to go stale
   against what checkout charges. More talking time and themed packs have no
   ruled price, so nothing but the plans is for sale: a new section is another
   entry in SHOP_PARTS, and an entry that answers empty draws nothing.

   Named shop in the code because STORE is the engine's storage binding.
   ============================================================ */
var SHOP={session:null,back:null};
function shopOn(){
 if(SHOP.session!==null)return SHOP.session;
 return ((typeof devGet==='function')?devGet('store'):null)===true;}
/* the one writer. A browser that will not keep it is told so, and the row
   still comes and goes, because what a person sees is the state */
function shopSwitch(on){
 SHOP.session=!!on;
 var r=(typeof devSet==='function')?devSet('store',!!on):{ok:false,err:'NoStore'};
 if(r.ok)SHOP.session=null;
 if(!on)shopShut();
 if(typeof status==='function'&&!r.ok)
  status('Store mode is '+(on?'on':'off')+' for this visit only. This browser would not keep the setting.','fail');
 return r.ok;}

var SHOP_PARTS=[
 function(){
  var pl=(typeof CURP!=='undefined'&&CURP&&CURP.plan)||null;
  /* somebody paying manages it from their own card, as on Billing */
  var man=planNamesPaid(pl)?'<button class="btn" type="button" data-shopman="1">Manage billing</button>':'';
  var pay=(typeof pwPayOpen==='function')?pwPayOpen():planCheckoutOpen();
  /* owed before anybody pays, the paywall's own two sentences */
  return planCardsHtml({man:man,id:'shd'})
   +((pay&&typeof PW_W!=='undefined')?'<p class="shop-owed">Charged monthly. '+esc(PW_W.refund)+'</p>':'');}
];
function shopCss(){
 if(document.getElementById('shop-css'))return;
 var s=document.createElement('style'); s.id='shop-css';
 var sq='min(676px,calc(100vw - 24px),calc(100vh - 24px))';
 s.textContent=[
  '.pp .shop-card{width:'+sq+';height:'+sq+';max-height:none;justify-content:center;gap:24px;padding:24px}',
  '.shop-card h2{font-size:34px;margin:0}',
  '.shop-card .pt-list{width:100%;column-gap:8px}',
  '.shop-card .pt-row{padding-left:8px;padding-right:8px}',
  '.shop-card .pt-row.pick{padding-left:7px;padding-right:7px}',
  /* the figure only: sizing the b around it blew "a month" up to 40px and
     pushed every card past its column, seen in the first picture */
  '.shop-card .pt-pr b{gap:4px}',
  '.shop-card .pt-pr em{font-size:36px}',
  '.shop-owed{margin:0;font-size:13px;color:var(--mid)}',
  '.shop-card .pp-x{position:absolute;top:8px;right:8px}',
  /* three cards stacked do not fit a square on a phone: the sheet scrolls */
  '@media (max-width:760px){.pp .shop-card{width:100%;height:auto;max-height:100%;justify-content:flex-start;padding:48px 16px 24px}}'
 ].join('');
 document.head.appendChild(s);}
function shopShut(){
 var h=document.getElementById('shop'); if(!h)return;
 h.remove();
 var b=SHOP.back; SHOP.back=null;
 if(b&&b.isConnected&&b.focus)b.focus();}
function shopOpen(){
 if(!shopOn()||document.getElementById('shop'))return;
 ppCss(); planTiersCss(); shopCss();
 SHOP.back=document.getElementById('profbtn');
 var h=document.createElement('div'); h.id='shop'; h.className='pp';
 h.setAttribute('role','dialog'); h.setAttribute('aria-modal','true'); h.setAttribute('aria-labelledby','shop-h');
 h.innerHTML='<div class="pp-card shop-card" tabindex="-1">'
  +'<button type="button" class="pp-x" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></button>'
  +'<h2 id="shop-h">Store</h2>'
  +SHOP_PARTS.map(function(part){return part();}).join('')+'</div>';
 document.body.appendChild(h);
 /* the store shuts before the payment page or a refusal is reached, so the
    status line is never under it. planOpen is the one door every plan press
    goes through */
 h.onclick=function(e){
  var t=e.target;
  if(t===h||t.closest('.pp-x')){ shopShut(); return; }
  var buy=t.closest('[data-ptier]'), man=t.closest('[data-shopman]');
  if(buy){ var k=buy.getAttribute('data-ptier'); shopShut(); planOpen('checkout',k); }
  else if(man){ shopShut(); planOpen('portal',null); } };
 void h.offsetWidth; h.classList.add('in');
 h.querySelector('.pp-card').focus({preventScroll:true});
 if(typeof priceAsk==='function')priceAsk();}
if(typeof addEventListener==='function'&&typeof document!=='undefined')addEventListener('keydown',function(e){
 var h=document.getElementById('shop'); if(!h)return;
 if(e.key==='Escape'){ e.preventDefault(); e.stopPropagation(); shopShut(); return; }
 if(e.key!=='Tab')return;
 var all=Array.prototype.filter.call(h.querySelectorAll('button,[tabindex="0"]'),
  function(x){return x.getClientRects().length;});
 var i=all.indexOf(document.activeElement), n=all.length;
 e.preventDefault(); all[i<0?0:(i+(e.shiftKey?n-1:1))%n].focus();},true);
