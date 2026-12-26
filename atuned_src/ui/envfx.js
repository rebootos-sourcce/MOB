/* ============================================================
   THE ROOM, ui/envfx.js. Ported 19 December, unchanged in its arithmetic,
   from the design thread's renderer (Reboot-OS, lookdev/design_studio/flat/
   r14/envfx.js, the same file MOB's docs/design/mockups/body.html carries
   inline). It is the room that stands behind Front and Back on the approved
   Body page, round 4: a still at time t of a field whose colour, ground and
   turbulence are read off one number, the person's CQ.

   WHY IT IS HERE AND NOT DRAWN AGAIN. Ruling 278, the Ritual builder, his
   words: "If it's got the field background, could you have your CQ
   atmosphere back there?" and then "No, I'm talking about the atmosphere
   and the field and the back and the body." The approved comp lays a still
   measured from the Body render behind the centre (room9.py) and says in
   the handshake to use the renderer in the app, never a picture and never a
   flat colour. A second renderer written for this page would be a second
   room that drifts from the Body's the first time either is tuned, so this
   is the one, ported as the house rule says ("port, do not rebuild"), and
   the Body page round 4 reads the same object when it is built.

   What follows is the design thread's own note, kept word for word except
   the wrapper: it attached EnvFX to window and this file is one script in
   one document, so it is a var like every other renderer here. It needs a
   document (it makes its own small canvas), which is why it lives in ui/
   and never in engine/.
   ============================================================ */
/* ROUND 11 (rules 88-90), modified from round 10's file, which follows unchanged below this note
   except where marked R11:
     88  "I don't like it on top of the design. At 100%, on top of the design, it's too bright."
         The room now sits UNDER the art: the art is drawn as an object with its own transparency
         (normal compositing, not screen), and a quiet lens darkens the room under the field's
         disc. At the top the colour stops at a pale sky (never near white), the bloom is hollow
         where the core's own glow lives, and its alpha falls from .30 to .24.
     89  "go from like a brighter red down to almost near not visible red." Below CQ 50 the room
         is the product's Root red (FAM Root mid #D14743, deep #9C1B22), saturated and visible at
         the floor, fading as (1 - CQ/48)^1.1 to a whisper by the mid-40s, then slate at 50.
     90  the halo rings at high CQ stay, as they were.
   Round 10's own words follow. */
/* Round 10, rule 80: THE CENTRE ENVIRONMENT. His words: "The environment background is an energetic
   expression of a person's CQ. So the lower the number, the deeper red, the higher the number, the
   more angelic, for lack of better words, but not dominant. Just needs to be brighter. The darker,
   the more chaotic, the lighter, the more peaceful... it's a dynamic system."

   PROPOSAL. Drawn on the centre window, UNDER the field art (the art is screen-blended over it, as
   the comp has always drawn it), so it lights the room the field sits in and never covers a line.

   What it reads, all real (probe10_env.json): the person's CQ, and for the "DQ" variant their DQ.
     colour   the app's own core ramp, cqRamp (ui/wheel.js), used across its WHOLE range: alarm red
              at 0, red at 28, slate at 50, sky at 76, near white at 100. Today the wash caps at the
              sky at 76 (auraHue); on the dark centre the top end can be used, so it keeps
              brightening above 76 instead of stopping.
     ground   the window itself: CQ 0 #170D0C (darker, red-black), CQ 50 #21272A (round 4-9's flat
              centre, unchanged at the middle), CQ 100 #2A343A (lighter). Linear between.
     bloom    the ramp colour at the field's centre, alpha .26 + .04 x CQ/100 (never past .30, "not
              dominant"); the colour itself carries the brightness, dark red low, near white high, radius 30 % + 30 % x CQ/100 of the window (the app's reach runs 20 to 58 %).
     chaos    k = 1 - CQ/100 (his words: darker is more chaotic), or DQ/100 in the DQ variant (the
              app's tempo rule today). k sets: turbulence (a domain-warped noise that breaks the
              bloom into moving lobes and dark veins), its speed (0.04 + 0.36 k noise units a
              second), and the number of octaves (2 to 4). At k near 0 it is one smooth bloom.
     peace    above CQ 60, three soft halo rings fade in round the core, breathing on a 9 s period:
              slow and smooth.
   Deterministic in t (seconds): a still at t is the prototype's frame at t. Reduced motion holds
   one frame. o.on (0..1) is the Shadow layer: the app hides the wash when Shadow is off, and so
   does this, fading. No dependencies. */
var EnvFX=(function(){
  'use strict';
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, u) { return a + (b - a) * u; }
  function sm(e0, e1, x) { var u = clamp((x - e0) / (e1 - e0), 0, 1); return u * u * (3 - 2 * u); }
  /* cqRamp, ui/wheel.js, verbatim stops */
  var ST = [[0.00, [58, 23, 20]], [0.28, [163, 58, 50]], [0.50, [90, 96, 112]], [0.76, [126, 184, 212]], [1.00, [234, 244, 249]]];
  function cqRamp(cq) {
    var t = clamp(cq, 0, 100) / 100;
    for (var i = 1; i < ST.length; i++) if (t <= ST[i][0]) { var a = ST[i - 1], b = ST[i], f = (t - a[0]) / (b[0] - a[0]);
      return [0, 1, 2].map(function (j) { return Math.round(a[1][j] + (b[1][j] - a[1][j]) * f); }); }
    return ST[ST.length - 1][1];
  }
  /* R11: the room's own top stop is a pale sky, not the ramp's near white (rule 88) */
  var TOP = [168, 208, 226], RED = [209, 71, 67], REDD = [156, 27, 34];
  function roomCol(cq) { var c = cqRamp(Math.min(cq, 76)); if (cq <= 76) return c; var f = (cq - 76) / 24; return [0, 1, 2].map(function (j) { return Math.round(c[j] + (TOP[j] - c[j]) * f); }); }
  /* R11: the red's visibility, 1 at CQ 0, a whisper by the mid-40s, nothing from 48 (rule 89) */
  function redVis(cq) { return Math.pow(clamp(1 - cq / 48, 0, 1), 1.1); }
  var GR = [[0, [30, 11, 12]], [50, [33, 39, 42]], [100, [40, 50, 56]]];
  function ground(cq) { var a = cq <= 50 ? GR[0] : GR[1], b = cq <= 50 ? GR[1] : GR[2], f = (clamp(cq, 0, 100) - a[0]) / (b[0] - a[0]);
    return [0, 1, 2].map(function (j) { return a[1][j] + (b[1][j] - a[1][j]) * f; }); }
  /* value noise, 3D, smooth */
  function hs(x, y, z) { var h = (x | 0) * 374761393 + (y | 0) * 668265263 + (z | 0) * 1274126177; h = (h ^ (h >>> 13)) * 1274126177; h ^= h >>> 16; return (h >>> 0) / 4294967296; }
  function fd(u) { return u * u * (3 - 2 * u); }
  function vn(x, y, z) {
    var xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = fd(x - xi), yf = fd(y - yi), zf = fd(z - zi);
    function L(dz) { var a = hs(xi, yi, zi + dz), b = hs(xi + 1, yi, zi + dz), c = hs(xi, yi + 1, zi + dz), d = hs(xi + 1, yi + 1, zi + dz);
      return lerp(lerp(a, b, xf), lerp(c, d, xf), yf); }
    return lerp(L(0), L(1), zf);
  }
  function fbm(x, y, z, oc) { var s = 0, a = .5, f = 1, n = 0; for (var i = 0; i < oc; i++) { s += a * vn(x * f, y * f, z * f + i * 7.1); n += a; a *= .5; f *= 2.03; } return s / n; }

  function params(o) {
    var c = clamp(o.cq / 100, 0, 1), k = o.chaos === 'dq' ? clamp(o.dq / 100, 0, 1) : 1 - c;
    var col = roomCol(o.cq), floor = cqRamp(0), rv = redVis(o.cq);
    var deep = [0, 1, 2].map(function (j) { return Math.round(col[j] + (floor[j] - col[j]) * .4); });
    /* R11: below 50 the bloom and the smoke are the Root red, as strong as its visibility */
    if (rv > 0) { col = [0, 1, 2].map(function (j) { return Math.round(col[j] + (RED[j] - col[j]) * Math.min(1, rv * 5)); }); deep = [0, 1, 2].map(function (j) { return Math.round(deep[j] + (REDD[j] - deep[j]) * Math.min(1, rv * 5)); }); }
    /* below 50: .62 at the floor down to .06; from 50: .06 up to .24 at 76 and held there (round 10 ran to .30) */
    var alpha = o.cq < 50 ? .06 + .56 * rv : .06 + .18 * sm(.5, .76, c);
    return { c: c, k: k, col: col, deep: deep, gr: ground(o.cq), rv: rv,
      alpha: alpha, R: .30 + .30 * c + .22 * rv, speed: .04 + .36 * k, oc: 2 + Math.round(2 * k), halo: sm(.6, 1, c),
      hollow: .75 * sm(.6, 1, c), lens: .30 };
  }
  var _b = null;
  /* o: {w, h, cx, cy (field centre in the window), cq, dq, chaos:'cq'|'dq', on, dpr, step, halo}; halo:false turns the three rings off (the CQ lens, rule 298), unset draws them as before */
  function draw(cv, o, t) {
    var P = params(o), st = o.step || 6, gw = Math.ceil(o.w / st) + 1, gh = Math.ceil(o.h / st) + 1;
    if (!_b || _b.w !== gw || _b.h !== gh) { var c0 = document.createElement('canvas'); c0.width = gw; c0.height = gh; _b = { w: gw, h: gh, cv: c0, ctx: c0.getContext('2d'), im: null }; _b.im = _b.ctx.createImageData(gw, gh); }
    var D = _b.im.data, S = Math.min(o.w, o.h), on = o.on == null ? 1 : o.on, z = t * P.speed, br = 1 + .03 * Math.sin(2 * Math.PI * t / 8);
    var FLAT = [33, 39, 42];
    for (var j = 0; j < gh; j++) for (var i = 0; i < gw; i++) {
      var X = i * st, Y = j * st, nx = (X - o.cx) / S, ny = (Y - o.cy) / S, r = Math.sqrt(nx * nx + ny * ny);
      var n = .5, q1 = .5, q2 = .5;
      if (P.k > .02) {
        q1 = fbm(nx * 2.2, ny * 2.2, z, P.oc); q2 = fbm(nx * 2.2 + 5.2, ny * 2.2 + 1.3, -z * .8 + 3.1, P.oc);
        n = fbm(nx * 2.6 + 1.8 * P.k * (q1 - .5) * 2, ny * 2.6 + 1.8 * P.k * (q2 - .5) * 2, z * .6 + 9.3, P.oc);
      }
      var tur = (n - .5) * 2;                                       // -1 .. 1
      var rr = r * (1 + .42 * P.k * tur);                           // the bloom's edge broken into lobes
      var b = Math.exp(-Math.pow(rr / (P.R * br), 2) * 1.7);
      b *= 1 - P.hollow * Math.exp(-Math.pow(r / .15, 2));                     // R11: hollow where the core glows
      b *= 1 - P.lens * (1 - sm(.36, .5, r));                                  // R11: the lens under the field's disc
      var I = P.alpha * b * (1 + .9 * P.k * tur);
      var halo = 0;
      if (P.halo > 0 && o.halo !== false) for (var h = 0; h < 3; h++) { var Rh = (.17 + .09 * h) * (1 + .025 * Math.sin(2 * Math.PI * t / 9 + h * 1.3)); halo += Math.exp(-Math.pow((r - Rh) / .018, 2)) * (.065 - .015 * h) * 1.7; }   // R11: x1.7, the rings carry the top end now
      I += halo * P.halo;
      /* smoke: where it is chaotic the bloom does not stay at the centre; lobes of the deeper
         colour roll across the whole window, thickest near the field, thinning at the walls */
      var smoke = P.k * .5 * sm(.46, .8, n) * (1 - .55 * sm(.3, .75, r)) * (1 - .25 * P.rv);
      var dark = .7 * P.k * (1 - .45 * P.rv) * sm(.1, .55, -tur) * sm(.05, .35, r);     // dark veins, only where it is chaotic (R11: fewer where the red lives)
      var mixd = P.k * clamp(-tur, 0, 1) * .7, col = [0, 1, 2].map(function (m) { return lerp(P.col[m], P.deep[m], mixd); });
      var o4 = (j * gw + i) * 4;
      for (var m = 0; m < 3; m++) {
        var g = P.gr[m] * (1 - dark), v = g + (col[m] - g) * clamp(I, 0, 1);
        v = v + (P.deep[m] - v) * smoke;
        D[o4 + m] = Math.round(lerp(FLAT[m], v, on));
      }
      D[o4 + 3] = 255;
    }
    _b.ctx.putImageData(_b.im, 0, 0);
    var dpr = o.dpr || 1, ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(_b.cv, 0, 0, gw, gh, 0, 0, (gw) * st, (gh) * st);
  }
  function size(cv, o) { var dpr = o.dpr || 1; cv.width = Math.round(o.w * dpr); cv.height = Math.round(o.h * dpr); cv.style.width = o.w + 'px'; cv.style.height = o.h + 'px'; }
  return { draw: draw, size: size, params: params, cqRamp: cqRamp, ground: ground, roomCol: roomCol, redVis: redVis };
})();

/* THE FIELD'S AND THE BODY'S WINDOW HAS ITS LIGHT, round 15. The approved comps
   (Field round 14, Body round 4) draw the dark #21272A window with this
   renderer behind the picture: a soft light at the field's centre in the
   person's CQ colour and a vignette to the edges. The live pages had the flat
   ground only. One still at t=0 per paint (the window is read, not watched, and
   a still is also the reduced motion floor), drawn on a detached canvas and set as the stage's own
   background image (--envimg, shell/head.html), so it is the window's ground and
   not a child that can cover a label. The centre is the comp's (329,370 in 658 by 764), the colour reads
   the person's own CQ and DQ, and a record nobody has read draws at 50, the
   room's own slate, as the Ritual's room does (rit9Room). Drawn on the Field,
   the Body and, from round 2 of the Avatar, the Avatar; every other page keeps its flat ground. */
/* AND THE COMPASS, 25 December. The owner asked why the Field, the Body and the Compass stood on different
   colours at the same score "when they are all derived from the same technology and number", and said yes to
   matching. The Compass was not in this list and its board painted a ground of its own: two corner lights in
   the darkest seat's colour, so at 20 it read olive and red where the Body read deep red. It takes this room
   at the Body's full strength (the road's plate darkens its own inside), centred like the Body's, and the
   board paints no ground (ui/compassboard.js). */
/* THE LAST EIGHT STILLS ARE KEPT, 25 December. Every return to a page drew the same picture again and
   encoded it again, and leaving threw it away. The picture is a pure function of o at time 0, so the
   whole of o is its name. Eight, because each is held as text and a window being dragged makes many. */
var ENVSTILL=[];
function envStill(o){
 var k=JSON.stringify(o), i=ENVSTILL.findIndex(function(x){return x.k===k;}), x;
 if(i>=0)x=ENVSTILL.splice(i,1)[0];
 else{var cv=document.createElement('canvas'); EnvFX.size(cv,o); EnvFX.draw(cv,o,0); x={k:k,u:'url('+cv.toDataURL('image/png')+')'};}
 ENVSTILL.unshift(x); ENVSTILL.length=Math.min(8,ENVSTILL.length);
 return x.u;}
var ENVBG={w:0,h:0,key:''};
/* the Field's room at .45 of itself, the rest the flat #21272A window (owner, 24 December: the
   atmosphere sits back so the field reads). The Body's and the Avatar's rooms are untouched. */
var FIELD_ROOM=.45;
function envStagePaint(r){
 if(typeof AVSF!=='undefined')AVSF.paint(r);
 if(typeof EnvFX==='undefined')return;
 var st=document.getElementById('stage'); if(!st)return;
 var on=typeof S!=='undefined'&&typeof TAB!=='undefined'&&(S.tab===TAB.FIELD||S.tab===TAB.ENERGY||S.tab===TAB.COMPASS||S.tab===TAB.ANALYTICS||(S.tab===TAB.INTAKE&&document.body.classList.contains('avrender')));
 if(!on){ENVBG.key='';st.style.removeProperty('--envimg');return;}
 var w=st.clientWidth, h=st.clientHeight; if(!w||!h)return;
 try{
  r=r||computeSeen();
  var dpr=Math.min(2,window.devicePixelRatio||1), cq=(!r||r.unread)?50:+r.CQ, dq=(!r||r.unread)?0:(+r.DQ||0);
  var key=[w,h,dpr,cq.toFixed(2),dq.toFixed(2),S.tab].join('|'); if(key===ENVBG.key)return; ENVBG.key=key;
  /* the Body's figure is dead centre (owner approval 22 December), and its light is centred on it */
  var o={w:w,h:h,cx:w/2,cy:S.tab===TAB.ENERGY||S.tab===TAB.COMPASS||S.tab===TAB.ANALYTICS?h/2:h*370/764,cq:cq,dq:dq,chaos:'cq',on:S.tab===TAB.FIELD?FIELD_ROOM:1,dpr:dpr,step:6};
  st.style.setProperty('--envimg',envStill(o));
 }catch(e){ENVBG.key='';}}
/* THE IMPRINTS BANK'S ROOM, round 11 (comp imprints11: the EnvFX still centred in the bank's window, 798 by
   764, centre 399,382, at CQ 72.86). The same renderer and the same still as the Field's window, drawn at the
   bank's own size from the person's own CQ and DQ (a record nobody has read draws at 50) and set as #impsl's
   background through --impenv, whole, so the window's ground is the picture and no child can be covered. */
var IMPBG={key:''};
function impRoomPaint(r){
 if(typeof EnvFX==='undefined')return;
 var st=document.getElementById('impsl'); if(!st)return;
 var on=typeof mjOn==='function'&&mjOn();
 if(!on){IMPBG.key='';st.style.removeProperty('--impenv');return;}
 var w=st.clientWidth, h=st.clientHeight; if(!w||!h)return;
 try{
  r=r||computeSeen();
  var dpr=Math.min(2,window.devicePixelRatio||1), cq=(!r||r.unread)?50:+r.CQ, dq=(!r||r.unread)?0:(+r.DQ||0);
  var key=[w,h,dpr,cq.toFixed(2),dq.toFixed(2)].join('|'); if(key===IMPBG.key)return; IMPBG.key=key;
  var o={w:w,h:h,cx:w/2,cy:h/2,cq:cq,dq:dq,chaos:'cq',on:1,dpr:dpr,step:6};
  st.style.setProperty('--impenv',envStill(o)+' 0 0/100% 100% no-repeat');
 }catch(e){IMPBG.key='';}}
(function(){
 /* one gate, ui/resizegate.js. The two rooms shared one pending flag here, so
    a frame waiting on the Field's window dropped the Imprints bank's */
 function room(){envStagePaint();}
 function bank(){impRoomPaint();}
 atuResize(room);
 if(typeof ResizeObserver!=='undefined')document.addEventListener('DOMContentLoaded',function(){
  var st=document.getElementById('stage'); if(!st)return;
  new ResizeObserver(function(){atuFrame(room);}).observe(st);
  var il=document.getElementById('impsl');
  if(il)new ResizeObserver(function(){atuFrame(bank);}).observe(il);});
})();
