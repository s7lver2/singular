/* crew — librería de mascotas de claudussy.
   Personajes (datos) → rig por piezas → clips de animación → pose → renderer (render.js).
   Formato v1, sin dependencias, JS clásico (abre con file://). Ver README.md. */
(function (G) {
'use strict';
var Crew = G.Crew = { version: 1, chars: {}, clips: {}, states: {}, hats: {}, tones: {}, renderers: {}, VDEP: 4, GX: 6, GY: 10 };
var clamp = function (x, a, b) { return Math.max(a, Math.min(b, x)); }, lerp = function (a, b, t) { return a + (b - a) * t; };
Crew.clamp = clamp;

/* ---------- color ---------- */
function rgb(c) { if (c[0] == '#') { var n = parseInt(c.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; } var m = c.match(/\d+/g); return [+m[0], +m[1], +m[2]]; }
Crew.rgb = rgb;
Crew.shade = function (c, k) { return 'rgb(' + rgb(c).map(function (v) { return clamp(Math.round(v * k), 0, 255); }).join(',') + ')'; };
/* tono de una celda: b cuerpo, d oscuro, a claro, número = tono de sombrero, o un #hex */
Crew.tone = function (ch, t) { return t == 'b' ? ch.color : t == 'd' ? Crew.shade(ch.color, .55) : t == 'a' ? Crew.shade(ch.color, 1.35) : typeof t == 'number' ? (Crew.tones[t] || '#f2eee7') : t; };

/* ---------- curvas ---------- */
var EASE = Crew.ease = {
  lin: function (t) { return t; }, in: function (t) { return t * t; }, out: function (t) { return 1 - (1 - t) * (1 - t); },
  io: function (t) { return t < .5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t); },
  in3: function (t) { return t * t * t; }, out3: function (t) { return 1 - Math.pow(1 - t, 3); },
  io3: function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; },
  back: function (t) { return 1 + 2.70158 * Math.pow(t - 1, 3) + 1.70158 * Math.pow(t - 1, 2); },
  elastic: function (t) { return t <= 0 ? 0 : t >= 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - .75) * 2.0944) + 1; },
  bounce: function (t) { var n = 7.5625, d = 2.75; if (t < 1 / d) return n * t * t; if (t < 2 / d) return n * (t -= 1.5 / d) * t + .75; if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + .9375; return n * (t -= 2.625 / d) * t + .984375; },
  hold: function (t) { return t < 1 ? 0 : 1; }
};
var smooth = function (x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; }
function rnd(n, s) { var x = Math.sin(n * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); }
Crew.hash = hash;

/* ---------- matrices 2D [a,b,c,d,e,f] (orden de SVG) ---------- */
function mul(m, n) { return [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]]; }
function inv(m) { var d = m[0] * m[3] - m[1] * m[2]; return [m[3] / d, -m[1] / d, -m[2] / d, m[0] / d, (m[2] * m[5] - m[3] * m[4]) / d, (m[1] * m[4] - m[0] * m[5]) / d]; }
/* movimiento local de una pieza: gira y escala alrededor de su pivote y se desplaza (rot en grados, horario) */
function local(p, px, py) {
  var r = (p.rot || 0) * Math.PI / 180, c = Math.cos(r), s = Math.sin(r), sx = 1 + (p.sx || 0), sy = 1 + (p.sy || 0);
  var a = c * sx, b = s * sx, cc = -s * sy, d = c * sy;
  return [a, b, cc, d, px + (p.dx || 0) - (a * px + cc * py), py + (p.dy || 0) - (b * px + d * py)];
}
Crew.mat = { mul: mul, inv: inv };
var fmt = Crew.fmt = function (m) { return 'matrix(' + m.map(function (v) { return +v.toFixed(4); }).join(' ') + ')'; };

/* ---------- registro de personajes ---------- */
Crew.add = function (ch) {
  if (!ch.id || !ch.grid || ch.grid.length != 10 || ch.grid.some(function (r) { return r.length != 12; })) throw new Error('crew: personaje no válido ' + ch.id);
  ch.hat = ch.hat || null; return Crew.chars[ch.id] = ch;
};
Crew.list = function () { return Object.keys(Crew.chars).map(function (k) { return Crew.chars[k]; }); };
/* mismo personaje con otro sombrero o color (cada variante tiene su propia caché) */
Crew.variant = function (ch, o) {
  var h = o.hat === undefined ? ch.hat : o.hat, c = o.color || ch.color;
  if (h == ch.hat && c == ch.color) return ch;
  var id = ch.id + '~' + (h || '-') + '~' + c, v = Crew.chars[id];
  if (!v) { v = Object.assign({}, ch, { id: id, hat: h, color: c, base: ch.id }); delete v._rig; delete v._vx; Crew.chars[id] = v; }
  return v;
};

/* ---------- rig: piezas, pivotes y jerarquía ----------
   Si el personaje trae rig.parts se usa tal cual; si no, se deduce del sprite 12×10:
   cuerpo, pies (d), orejas/antena (a o apéndices finos sobre la cabeza), brazos (a laterales), mechón, sombrero y su punta. */
Crew.rig = function (ch) { return ch._rig || (ch._rig = build(ch)); };
function build(ch) {
  var r = ch.rig && ch.rig.parts ? ch.rig : auto(ch), by = {};
  r.parts.forEach(function (p) { by[p.id] = p; });
  r.by = by; return r;
}
function auto(ch) {
  var g = ch.grid, H = g.length, W = g[0].length, cells = [], grid = {}, cnt = [], x, y;
  for (y = 0; y < H; y++) { cnt[y] = 0; for (x = 0; x < W; x++) { var c = g[y][x]; if (c != '.') { var o = { x: x, y: y, c: c, p: 'body' }; cells.push(o); grid[x + ',' + y] = o; cnt[y]++; } } }
  var xs = cells.map(function (o) { return o.x; }), minX = Math.min.apply(null, xs), maxX = Math.max.apply(null, xs);
  var ey0 = H; cells.forEach(function (o) { if (o.c == 'e') ey0 = Math.min(ey0, o.y); });
  var top = 0; while (top < H && cnt[top] < 5) top++;
  function comps(sel) {
    var seen = {}, out = [];
    cells.filter(sel).forEach(function (c0) {
      var k0 = c0.x + ',' + c0.y; if (seen[k0]) return; var q = [c0], cp = []; seen[k0] = 1;
      while (q.length) { var c = q.pop(); cp.push(c); for (var dx = -1; dx <= 1; dx++) for (var dy = -1; dy <= 1; dy++) { var n = grid[(c.x + dx) + ',' + (c.y + dy)]; if (n && !seen[n.x + ',' + n.y] && sel(n)) { seen[n.x + ',' + n.y] = 1; q.push(n); } } }
      out.push(cp);
    });
    return out;
  }
  var mean = function (cp) { return cp.reduce(function (a, o) { return a + o.x; }, 0) / cp.length + .5; };
  cells.forEach(function (o) { if (o.c == 'd') o.p = o.x < 6 ? 'footL' : 'footR'; });
  comps(function (o) { return o.c != 'd' && o.c != 'e' && (o.y < top || (o.c == 'a' && o.y < ey0)); }).forEach(function (cp) {
    var rows = {}, wide = 0, hasA = cp.some(function (o) { return o.c == 'a'; });
    cp.forEach(function (o) { rows[o.y] = (rows[o.y] || 0) + 1; wide = Math.max(wide, rows[o.y]); });
    if (!hasA && wide > 3) return;
    var m = mean(cp), n = m < 5 ? 'earL' : m > 7 ? 'earR' : 'tuft'; cp.forEach(function (o) { o.p = n; });
  });
  var bucket = {}; cells.forEach(function (o) { (bucket[o.p] = bucket[o.p] || []).push([o.x, o.y, o.c == 'e' ? 'b' : o.c]); });
  var bodyB = Math.max.apply(null, (bucket.body || []).map(function (c) { return c[1] + 1; }));
  var SPR = { ear: { k: 120, c: 7, g: 26, gy: 1.2 }, tuft: { k: 100, c: 6, g: 20, gy: 1.4 }, arm: { k: 90, c: 7, g: 16, gy: .6 } };
  var parts = [], P = function (id, parent, cs, piv, sp) { parts.push({ id: id, parent: parent, cells: cs, pivot: piv, spring: sp || null }); };
  P('body', 'root', bucket.body || [], [6, bodyB]);
  ['footL', 'footR'].forEach(function (id) { var cs = bucket[id]; if (!cs) return; var m = cs.reduce(function (a, c) { return a + c[0]; }, 0) / cs.length + .5; P(id, 'root', cs, [m, Math.min.apply(null, cs.map(function (c) { return c[1]; }))]); });
  ['earL', 'earR', 'tuft'].forEach(function (id) { var cs = bucket[id]; if (!cs) return; var b = Math.max.apply(null, cs.map(function (c) { return c[1]; })), row = cs.filter(function (c) { return c[1] == b; }), m = row.reduce(function (a, c) { return a + c[0]; }, 0) / row.length + .5; P(id, 'body', cs, [m, b + 1], SPR[id == 'tuft' ? 'tuft' : 'ear']); });
  ['armL', 'armR'].forEach(function (id) { var cs = bucket[id]; if (!cs) return; var xs2 = cs.map(function (c) { return c[0]; }); P(id, 'body', cs, [id == 'armL' ? Math.max.apply(null, xs2) + 1 : Math.min.apply(null, xs2), Math.min.apply(null, cs.map(function (c) { return c[1]; })) + .5], SPR.arm); });
  var hat = ch.hat && Crew.hats[ch.hat];
  if (hat) {
    var ty = Math.min.apply(null, cells.map(function (o) { return o.y; })), row = cells.filter(function (o) { return o.y == ty; }), cx = Math.round(row.reduce(function (a, o) { return a + o.x; }, 0) / row.length);
    var hc = [], tc = [];
    hat.cells.forEach(function (c) { var q = [cx + c[0], ty + c[1], c[2]]; (hat.tip != null && c[1] <= hat.tip ? tc : hc).push(q); });
    P('hat', 'body', hc, [cx + .5, ty], { k: 110, c: 7, g: 10, gy: 1.1 });
    if (tc.length) P('hatTip', 'hat', tc, [cx + .5, ty + hat.tip + 1], { k: 160, c: 5, g: 30, gy: 1.6 });
  }
  /* cara: ojos (2×2 por lado), boca y mejillas anclados al cuerpo */
  var eyes = [];
  ['L', 'R'].forEach(function (s) {
    var cs = cells.filter(function (o) { return o.c == 'e' && (s == 'L' ? o.x < 6 : o.x >= 6); }); if (!cs.length) return;
    var x0 = Math.min.apply(null, cs.map(function (o) { return o.x; })), x1 = Math.max.apply(null, cs.map(function (o) { return o.x; })) + 1, y0 = Math.min.apply(null, cs.map(function (o) { return o.y; })), y1 = Math.max.apply(null, cs.map(function (o) { return o.y; })) + 1;
    eyes.push({ side: s, x0: x0, y0: y0, x1: x1, y1: y1 });
  });
  var face = { eyes: eyes, cx: 6, my: 6.6, mw: 1.3 };
  if (eyes.length == 2) { face.cx = (eyes[0].x1 + eyes[1].x0) / 2; face.my = Math.max(eyes[0].y1, eyes[1].y1) + .62; face.mw = clamp((eyes[1].x0 - eyes[0].x1) * .35, .9, 1.8); }
  else if (eyes.length == 1) { face.cx = (eyes[0].x0 + eyes[0].x1) / 2; face.my = eyes[0].y1 + .62; }
  return { parts: parts, face: face };
}

/* matrices de mundo de cada pieza (en coordenadas de rejilla) para una pose */
Crew.world = function (ch, P) {
  var r = Crew.rig(ch), W = { root: local(P.root, Crew.GX, Crew.GY) };
  r.parts.forEach(function (p) {
    var q = P.p[p.id] || {}, bs = p.base; if (bs) q = { dx: q.dx, dy: q.dy, rot: q.rot, sx: (q.sx || 0) + (bs.sx || 0), sy: (q.sy || 0) + (bs.sy || 0) };
    W[p.id] = mul(W[p.parent] || W.root, local(q, p.pivot[0], p.pivot[1]));
  });
  return W;
};

/* ---------- pose ---------- */
Crew.pose = function () {
  return { root: { dx: 0, dy: 0, rot: 0, sx: 0, sy: 0, yaw: 0 }, p: {},
    face: { lookX: 0, lookY: 0, blink: 0, lid: 0, eyeS: 0, pupil: 0, brow: 0, browY: 0, browTilt: 0, browLy: 0, browRy: 0, smile: .2, mopen: 0, blush: .16, winkL: 0, winkR: 0, spin: 0, mouth: 'line', shape: 'open' },
    fx: [], mode: 'idle' };
};
var SIGN = { ears: { rot: -1, dx: -1 }, arms: { rot: 1, dx: -1 }, hands: { rot: 1, dx: -1 }, feet: { rot: 1, dx: -1 } }, BASE = { ears: 'ear', arms: 'arm', hands: 'hand', feet: 'foot' };
Crew.armGain = .72;   // los clips piden poses amplias; los brazos son cortos y así quedan más naturales
function put(P, path, v) {
  var i = path.indexOf('.'), n = path.slice(0, i), k = path.slice(i + 1);
  if (/^(arm|hand)/.test(n) && (k == 'rot' || k == 'dx')) v *= Crew.armGain;
  if (n == 'root' || n == 'face') { P[n][k] = (P[n][k] || 0) + v; return; }
  if (BASE[n]) { var s = SIGN[n][k] || 1; ['L', 'R'].forEach(function (sd) { var id = BASE[n] + sd, o = P.p[id] || (P.p[id] = {}); o[k] = (o[k] || 0) + v * (SIGN[n][k] && sd == 'R' ? -s : s); }); return; }
  var o = P.p[n] || (P.p[n] = {}); o[k] = (o[k] || 0) + v;
}
function trk(tr, t, c) {
  if (typeof tr == 'number') return tr;
  if (tr.wave) {
    var w = tr.wave, x = Math.sin((t * w.f + (w.p || 0)) * 6.2832); if (w.abs) x = Math.abs(x);
    var v = (w.o || 0) + w.a * x; if (w.decay) v *= Math.exp(-t * w.decay);
    if (w.win) v *= Math.max(0, Math.sin(clamp((t - w.win[0]) / (w.win[1] - w.win[0]), 0, 1) * Math.PI));
    return v;
  }
  var n = tr.length; if (c.loop) t = ((t % c.dur) + c.dur) % c.dur;
  if (t <= tr[0][0]) return tr[0][1]; if (t >= tr[n - 1][0]) return tr[n - 1][1];
  for (var i = 1; i < n; i++) if (t < tr[i][0]) { var a = tr[i - 1], b = tr[i]; return lerp(a[1], b[1], (EASE[b[2] || 'io'] || EASE.io)((t - a[0]) / (b[0] - a[0]))); }
}
function clipOf(ch, id) { return (ch.clips && ch.clips[id]) || Crew.clips[id]; }
/* suma un clip a la pose con peso w en su instante local t */
function addClip(P, c, t, w) {
  var e = 1; if (!c.loop) e = smooth(t / (c.in == null ? .1 : c.in)) * smooth((c.dur - t) / (c.out == null ? .25 : c.out)); else if (c.in) e = smooth(t / c.in);
  w *= e; if (w <= 0) return;
  for (var k in c.tracks) { var tr = c.tracks[k]; if (typeof tr == 'string') { if (w > .5) { var f = k.split('.')[1]; P.face[f] = tr; } continue; } put(P, k, trk(tr, t, c) * w); }
  if (c.fx) c.fx.forEach(function (d) { P.fx.push({ d: d, u: t, w: w }); });
  if (c.mode && w > .5) P.mode = c.mode;
}

/* ---------- estados y director de reposo ---------- */
Crew.states.idle = { clip: 'idle', cycle: 24, sleep: 18.8, sleepClip: 'sleep', at: [[0, 'wake'], [2.2, 'hop'], [6.5, 'lookR'], [10.5, 'lookL'], [13.5, 'spin'], [16.4, 'yawn']] };
['work', 'type', 'think', 'sleep', 'walk', 'dizzy'].forEach(function (k) { Crew.states[k] = { clip: k }; });
Crew.states.work.sacc = Crew.states.type.sacc = Crew.states.think.sacc = Crew.states.sleep.sacc = Crew.states.dizzy.sacc = false;

function evalState(ch, A, name, t, P, w) {
  var s = Crew.states[name]; if (!s || w <= 0) return;
  if (!s.cycle) { addClip(P, clipOf(ch, s.clip), t, w); return; }
  var T = t + A.ph, c = ((T % s.cycle) + s.cycle) % s.cycle, sw = c >= s.sleep ? smooth((c - s.sleep) / .9) : 0;
  addClip(P, clipOf(ch, s.clip), T, w * (1 - sw)); if (sw > 0) addClip(P, clipOf(ch, s.sleepClip), T, w * sw);
  s.at.forEach(function (a) { var cl = clipOf(ch, a[1]), lt = c - a[0]; if (cl && lt >= 0 && lt < cl.dur) addClip(P, cl, lt, w * (1 - sw)); });
}
/* parpadeo y miradas sueltas: funciones puras del tiempo (así el scrub y los reinicios no se notan) */
function blinkAt(T, s) { var n = Math.floor(T / 3.6), u = T - n * 3.6 - rnd(n, s) * 2.6, d = .15; if (u >= 0 && u < d) return Math.sin(u / d * Math.PI); if (rnd(n + 99, s) < .28) { u -= .32; if (u >= 0 && u < d) return Math.sin(u / d * Math.PI); } return 0; }
var GAZE = [[0, 0], [.8, 0], [-.8, 0], [0, -.6], [.6, .5], [-.6, .4]];
function gazeAt(T, s) { var n = Math.floor(T / 2.4), a = GAZE[Math.floor(rnd(n, s) * 6)], b = GAZE[Math.floor(rnd(n - 1, s) * 6)], k = smooth((T - n * 2.4) / .16); return [lerp(b[0], a[0], k), lerp(b[1], a[1], k)]; }

/* ---------- animador: un personaje vivo ---------- */
Crew.animator = function (ch, o) {
  o = o || {}; var seed = hash(o.id || ch.id);
  var A = { ch: ch, id: o.id || ch.id, ph: o.phase != null ? o.phase : seed * 20, state: 'idle', prev: null, ts: -1e9, fade: .3, emotes: [], hv: null, sp: {}, last: null };
  A.set = function (name, t, fade) { if (name == A.state) return A; A.prev = A.state; A.state = name; A.ts = t == null ? 0 : t; A.fade = fade == null ? .3 : fade; return A; };
  A.trigger = function (clip, t) { var c = clipOf(ch, clip); if (!c) return A; A.emotes = A.emotes.filter(function (e) { return e.c != clip; }); A.emotes.push({ c: clip, t0: t == null ? 0 : t, end: null }); return A; };
  A.stop = function (clip, t) { A.emotes.forEach(function (e) { if (e.c == clip && e.end == null) e.end = t; }); return A; };
  A.hover = function (yaw, lx, ly) { A.hv = yaw == null ? null : { yaw: yaw, lx: lx || 0, ly: ly || 0 }; return A; };
  A.pose = function (t) {
    var P = Crew.pose(), st = Crew.states[A.state] || {}, k = smooth((t - A.ts) / A.fade);
    if (A.prev && k < 1) evalState(ch, A, A.prev, t, P, 1 - k); else A.prev = null;
    evalState(ch, A, A.state, t, P, A.prev ? k : 1);
    A.emotes = A.emotes.filter(function (e) {
      var c = clipOf(ch, e.c), lt = t - e.t0; if (!c || lt < 0) return lt < 0;
      if (c.loop) { var w = 1; if (e.end != null) { w = 1 - smooth((t - e.end) / .4); if (w <= 0) return false; } addClip(P, c, lt, w); return true; }
      if (lt > c.dur) return false; addClip(P, c, lt, 1); return true;
    });
    var quiet = P.mode != 'idle' && P.mode != 'work';
    if (!quiet) P.face.blink += blinkAt(t + A.ph, seed);
    if (st.sacc !== false && !A.emotes.length) { var g = gazeAt(t + A.ph, seed); P.face.lookX += g[0]; P.face.lookY += g[1]; }
    if (A.hv) { var h = A.hv; P.root.yaw = lerp(P.root.yaw, h.yaw, .9); P.face.lookX = lerp(P.face.lookX, h.lx, .9); P.face.lookY = lerp(P.face.lookY, h.ly, .9); }
    spring(A, ch, P, t);
    return P;
  };
  return A;
};
/* movimiento secundario: orejas, mechón, brazos y sombrero se retrasan respecto al cuerpo (muelle amortiguado) */
function spring(A, ch, P, t) {
  var r = Crew.rig(ch), S = A.sp, L = A.last;
  var by = (P.root.dy || 0) + ((P.p.body || {}).dy || 0), bx = (P.root.dx || 0) + ((P.p.body || {}).dx || 0), br = (P.root.rot || 0) + ((P.p.body || {}).rot || 0);
  if (!L || t < L.t || t - L.t > .25) { A.last = { t: t, y: by, x: bx, r: br, vy: 0, vx: 0, vr: 0 }; S = A.sp = {}; return; }
  var dt = t - L.t; if (dt < 1e-4) { apply(); return; }
  var vy = (by - L.y) / dt, vx = (bx - L.x) / dt, vr = (br - L.r) / dt, ay = (vy - L.vy) / dt, ax = (vx - L.vx) / dt, ar = (vr - L.vr) / dt;
  ay = clamp(ay, -400, 400); ax = clamp(ax, -400, 400); ar = clamp(ar, -9000, 9000);
  var n = Math.ceil(dt / .008), h = dt / n;
  r.parts.forEach(function (p) {
    if (!p.spring) return; var q = S[p.id] || (S[p.id] = { a: 0, w: 0, y: 0, v: 0 }), sp = p.spring, side = /R$/.test(p.id) ? 1 : /L$/.test(p.id) ? -1 : 0;
    for (var i = 0; i < n; i++) {
      var da = -sp.g * ax * .35 + side * sp.g * ay * -.12 - ar * .02 * sp.g;
      q.w += (-sp.k * q.a - sp.c * q.w + da) * h; q.a += q.w * h; q.a = clamp(q.a, -40, 40);
      q.v += (-sp.k * q.y - sp.c * q.v - sp.gy * ay * .09) * h; q.y += q.v * h; q.y = clamp(q.y, -1.2, 1.2);
    }
  });
  A.last = { t: t, y: by, x: bx, r: br, vy: vy, vx: vx, vr: vr };
  apply();
  function apply() { r.parts.forEach(function (p) { var q = S[p.id]; if (!q) return; var o = P.p[p.id] || (P.p[p.id] = {}); o.rot = (o.rot || 0) + q.a; o.dy = (o.dy || 0) + q.y; }); }
}
})(window);
