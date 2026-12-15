/* crew — renderers. Reciben (personaje, pose) y devuelven marcado SVG; no guardan estado salvo cachés de geometría.
   voxel: cada celda del sprite es un cubo extruido, proyección isométrica (como la Oficina). pixel: rejilla plana 12×10.
   Origen del voxel: centro del suelo de la mascota, 1 px = 1 px a escala 1. Origen del pixel: esquina de la rejilla (viewBox 0 -3 12 14). */
(function (G) {
'use strict';
var Crew = G.Crew, clamp = Crew.clamp, mat = Crew.mat, mul = mat.mul, inv = mat.inv, fmt = Crew.fmt, rgb = Crew.rgb;
var VS = .068, VZ = 3.7, D = Crew.VDEP, GX = Crew.GX, GY = Crew.GY;
var INK = '#171412', WHITE = '#f7f5ef';
function rgbK(a, k) { return 'rgb(' + a.map(function (v) { return clamp(Math.round(v * k), 0, 255); }).join(',') + ')'; }

/* ---------- cara: ojos, cejas, boca y mejillas, en coordenadas de rejilla (se pega al cuerpo) ----------
   Estética: ojos de bloque oscuro con la pupila blanca, rasgos pequeños en un tono oscuro del propio color (nunca negro puro). */
Crew.faceSvg = function (ch, P) {
  var f = Crew.rig(ch).face, F = P.face, o = '', sh = F.shape, ft = Crew.shade(ch.color, .34), PINK = '#ff7a9c';
  var st = function (d, w, c) { return '<path d="' + d + '" fill="none" stroke="' + (c || INK) + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; };
  f.eyes.forEach(function (e) {
    var L = e.side == 'L', cx = (e.x0 + e.x1) / 2, cy = (e.y0 + e.y1) / 2, w = e.x1 - e.x0, h = e.y1 - e.y0, es = 1 + F.eyeS;
    var b = clamp(F.blink + (L ? F.winkL : F.winkR), 0, 1);
    if (sh == 'happy') { o += st('M' + (cx - .72) + ' ' + (cy + .32) + 'L' + cx + ' ' + (cy - .38) + 'L' + (cx + .72) + ' ' + (cy + .32), .42); return; }
    if (sh == 'closed' || b > .9) { o += st('M' + (cx - .75) + ' ' + (cy - .05) + 'Q' + cx + ' ' + (cy + .55) + ' ' + (cx + .75) + ' ' + (cy - .05), .36); return; }
    if (sh == 'chev') { var sg = L ? 1 : -1; o += st('M' + (cx - sg * .5) + ' ' + (cy - .55) + 'L' + (cx + sg * .5) + ' ' + cy + 'L' + (cx - sg * .5) + ' ' + (cy + .55), .4); return; }
    if (sh == 'dizzy') { o += '<circle cx="' + cx + '" cy="' + cy + '" r=".78" fill="none" stroke="' + INK + '" stroke-width=".28"/>' + st('M' + cx + ' ' + cy + 'm0-.42a.42 .42 0 1 1-.42 .42', .26).replace('<path', '<path transform="rotate(' + ((F.spin || 0) * 360).toFixed(0) + ' ' + cx + ' ' + cy + ')"'); return; }
    var s = clamp(1 - b - F.lid * .55, .06, 1.3) * es, ew = w * (1 + F.eyeS * .4), eh = h * s, ey = cy - eh / 2 + F.lid * .18;
    o += '<rect x="' + (cx - ew / 2).toFixed(2) + '" y="' + ey.toFixed(2) + '" width="' + ew.toFixed(2) + '" height="' + eh.toFixed(2) + '" rx=".26" fill="' + INK + '"/>';
    if (sh == '$') { o += '<text x="' + cx + '" y="' + (cy + .55) + '" font-size="1.6" font-weight="800" text-anchor="middle" fill="#f5c542" font-family="Figtree,sans-serif">$</text>'; return; }
    var ps = clamp(1 + F.pupil, .3, 1.4), pw = .9 * ps, lx = clamp(F.lookX, -1, 1) * (ew - pw) / 2, ly = clamp(F.lookY, -1, 1) * Math.max(0, eh - pw) / 2;
    if (eh > .4) o += '<rect x="' + (cx - pw / 2 + lx).toFixed(2) + '" y="' + (cy - pw / 2 + ly).toFixed(2) + '" width="' + pw.toFixed(2) + '" height="' + Math.min(pw, eh).toFixed(2) + '" rx=".16" fill="' + WHITE + '"/>';
    if (sh == 'shiny' && eh > .6) o += '<rect x="' + (cx - ew / 2 + .16).toFixed(2) + '" y="' + (ey + .14).toFixed(2) + '" width=".3" height=".3" rx=".1" fill="' + WHITE + '"/>';
  });
  if (F.brow > .02) f.eyes.forEach(function (e) {
    var L = e.side == 'L', cx = (e.x0 + e.x1) / 2, ang = (L ? 1 : -1) * F.browTilt * 16, y = e.y0 - .42 + F.browY + (L ? F.browLy : F.browRy);
    o += '<rect x="' + (cx - .6).toFixed(2) + '" y="' + (y - .13).toFixed(2) + '" width="1.2" height=".28" rx=".14" fill="' + ft + '" opacity="' + (clamp(F.brow, 0, 1) * .9).toFixed(2) + '" transform="rotate(' + ang.toFixed(1) + ' ' + cx + ' ' + y.toFixed(2) + ')"/>';
  });
  var bl = clamp(F.blush, 0, 1); if (bl > .03) f.eyes.forEach(function (e) { o += '<ellipse cx="' + ((e.x0 + e.x1) / 2 + (e.side == 'L' ? -.55 : .55)).toFixed(2) + '" cy="' + (e.y1 + .22).toFixed(2) + '" rx=".62" ry=".34" fill="' + PINK + '" opacity="' + (bl * .75).toFixed(2) + '"/>'; });
  var m = F.mouth, mx = f.cx, my = f.my, hw = f.mw * .42, op = clamp(F.mopen, 0, 1.2);
  if (m == 'line') o += st('M' + (mx - hw).toFixed(2) + ' ' + my.toFixed(2) + 'Q' + mx + ' ' + (my + F.smile * 1.05).toFixed(2) + ' ' + (mx + hw).toFixed(2) + ' ' + my.toFixed(2), .3, ft);
  else if (m == 'o') o += '<ellipse cx="' + mx + '" cy="' + (my + .08) + '" rx="' + (.26 + .22 * op).toFixed(2) + '" ry="' + (.3 + .34 * op).toFixed(2) + '" fill="' + ft + '"/>';
  else if (m == 'open') { o += '<rect x="' + (mx - hw * .85).toFixed(2) + '" y="' + (my - .12) + '" width="' + (hw * 1.7).toFixed(2) + '" height="' + (.3 + .6 * op).toFixed(2) + '" rx=".22" fill="' + ft + '"/>'; if (op > .4) o += '<rect x="' + (mx - hw * .45).toFixed(2) + '" y="' + (my + .22 + .25 * op).toFixed(2) + '" width="' + (hw * .9).toFixed(2) + '" height=".24" rx=".12" fill="' + PINK + '"/>'; }
  else if (m == 'grin') { o += '<path d="M' + (mx - hw).toFixed(2) + ' ' + (my - .1) + 'L' + (mx + hw).toFixed(2) + ' ' + (my - .1) + 'Q' + mx + ' ' + (my + .75 + .5 * op).toFixed(2) + ' ' + (mx - hw).toFixed(2) + ' ' + (my - .1) + 'Z" fill="' + ft + '"/>'; if (op > .2) o += '<ellipse cx="' + mx + '" cy="' + (my + .42 + .12 * op).toFixed(2) + '" rx="' + (hw * .45).toFixed(2) + '" ry=".2" fill="' + PINK + '"/>'; }
  return o;
};

/* ---------- pixel ---------- */
/* volumen de pixel-art: luz arriba, sombra abajo y a la derecha de cada pieza */
function shadeCells(p) {
  var set = {}, o = ''; p.cells.forEach(function (c) { set[c[0] + ',' + c[1]] = 1; });
  p.cells.forEach(function (c) {
    if (typeof c[2] == 'number') return; var x = c[0], y = c[1];
    if (!set[x + ',' + (y - 1)]) o += '<rect x="' + x + '" y="' + y + '" width="1.02" height=".24" fill="#fff" fill-opacity=".2"/>';
    if (!set[x + ',' + (y + 1)]) o += '<rect x="' + x + '" y="' + (y + .74) + '" width="1.02" height=".28" fill="#000" fill-opacity=".2"/>';
    if (!set[(x + 1) + ',' + y]) o += '<rect x="' + (x + .8) + '" y="' + y + '" width=".22" height="1.02" fill="#000" fill-opacity=".1"/>';
  });
  return o;
}
Crew.renderers.pixel = function (ch, P) {
  var r = Crew.rig(ch), W = Crew.world(ch, P), o = '', order = ['footL', 'footR', 'body', 'earL', 'earR', 'tuft', 'hat', 'hatTip', 'armL', 'handL', 'armR', 'handR'];
  var ps = r.parts.slice().sort(function (a, b) { return order.indexOf(a.id) - order.indexOf(b.id); });
  ps.forEach(function (p) {
    var g = '<g transform="' + fmt(W[p.id]) + '">';
    p.cells.forEach(function (c) { g += '<rect x="' + c[0] + '" y="' + c[1] + '" width="1.02" height="1.02" fill="' + Crew.tone(ch, c[2]) + '"/>'; });
    g += shadeCells(p);
    if (p.id == 'body') g += Crew.faceSvg(ch, P);
    o += g + '</g>';
  });
  return o;
};
Crew.svgPixel = function (ch, P, cls) { return '<svg class="' + (cls || 'sp') + '" viewBox="0 -3 12 14" aria-hidden="true"><ellipse cx="6" cy="10.4" rx="5.2" ry=".7" fill="#0006"/>' + Crew.renderers.pixel(ch, P) + '</svg>'; };

/* ---------- vóxel ---------- */
var DIRS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1]];
function view(yi) {
  var ph = Math.PI / 4 + yi * .15, wv = [Math.cos(ph), Math.sin(ph)], uv = [Math.sin(ph), -Math.cos(ph)];
  var X = [(uv[0] - uv[1]) * VS * 40, (uv[0] + uv[1]) * VS * 20, 0, -VZ, 0, 0], G = [1, 0, 0, -1, -GX, GY];
  return { ph: ph, wv: wv, uv: uv, Sg: mul(X, G), C: [(wv[0] - wv[1]) * VS * 40, (wv[0] + wv[1]) * VS * 20] };
}
/* geometría de una pieza para un giro dado: caras visibles ya proyectadas y su profundidad media (se cachea) */
function geom(ch, p, yi, V) {
  var K = (ch._vx || (ch._vx = {}))[yi + '|' + p.id]; if (K) return K;
  var cubes = [], grid = {};
  p.cells.forEach(function (c) {
    var t = c[2], thin = !p.chunky && (t == 'a' || typeof t == 'number' || typeof t == 'string' && t.length > 1), d0 = thin ? 1 : 0, d1 = thin ? D - 1 : D;
    for (var d = d0; d < d1; d++) { cubes.push({ px: c[0], py: c[1], d: d, col: rgb(Crew.tone(ch, t)) }); grid[c[0] + ',' + c[1] + ',' + d] = 1; }
  });
  var faces = [], dsum = 0, uv = V.uv, wv = V.wv;
  function rm(u, w) { return [(u * uv[0] + w * wv[0]) * VS, (u * uv[1] + w * wv[1]) * VS]; }
  function pr(u, w, z) { var r = rm(u, w); return ((r[0] - r[1]) * 40).toFixed(1) + ',' + ((r[0] + r[1]) * 20 - z * VZ).toFixed(1); }
  cubes.forEach(function (c) {
    var u = c.px - 5.5, w = c.d - (D - 1) / 2, z = 9 - c.py, ctr = rm(u, w), depth = (ctr[0] + ctr[1]) / VS + z * .9; dsum += depth;
    DIRS.forEach(function (Dr) {
      var nb = (c.px + Dr[0]) + ',' + (c.py - Dr[2]) + ',' + (c.d + Dr[1]); if (grid[nb]) return;
      var n = Dr[2] ? [0, 0] : [Dr[0] * uv[0] + Dr[1] * wv[0], Dr[0] * uv[1] + Dr[1] * wv[1]]; if (!Dr[2] && n[0] + n[1] <= .02) return;
      var k = Dr[2] ? 1.14 : .56 + .36 * clamp(n[0] * .25 + n[1] * .97 + .2, 0, 1), a = u - .5, b = u + .5, f = w - .5, g = w + .5, z0 = z, z1 = z + 1, Q;
      if (Dr[2]) Q = [[a, f, z1], [b, f, z1], [b, g, z1], [a, g, z1]]; else if (Dr[0] == 1) Q = [[b, f, z0], [b, g, z0], [b, g, z1], [b, f, z1]]; else if (Dr[0] == -1) Q = [[a, f, z0], [a, g, z0], [a, g, z1], [a, f, z1]]; else if (Dr[1] == 1) Q = [[a, g, z0], [b, g, z0], [b, g, z1], [a, g, z1]]; else Q = [[a, f, z0], [b, f, z0], [b, f, z1], [a, f, z1]];
      var fc = rgbK(c.col, k); faces.push([depth + (Dr[2] ? .3 : .1), '<polygon points="' + Q.map(function (q) { return pr(q[0], q[1], q[2]); }).join(' ') + '" fill="' + fc + '" stroke="' + fc + '" stroke-width=".35" stroke-linejoin="round"/>']);
    });
  });
  faces.sort(function (x, y) { return x[0] - y[0]; });
  return ch._vx[yi + '|' + p.id] = { svg: faces.map(function (f) { return f[1]; }).join(''), depth: cubes.length ? dsum / cubes.length : 0 };
}
Crew.renderers.voxel = function (ch, P) {
  var r = Crew.rig(ch), W = Crew.world(ch, P), yi = Math.round(clamp(P.root.yaw, -.9, .9) / .15), V = view(yi), Sgi = inv(V.Sg), items = [];
  r.parts.forEach(function (p) {
    var g = geom(ch, p, yi, V); if (!g.svg) return;
    var pp = P.p[p.id] || {}, up = /^(arm|hand)/.test(p.id) && (Math.abs(pp.dx || 0) > .9 || (pp.dy || 0) < -.7 || Math.abs((P.p[p.parent] || {}).dx || 0) > .9 || ((P.p[p.parent] || {}).dy || 0) < -.7);
    items.push([p.id == 'body' ? g.depth - 0.01 : g.depth + (up ? 80 : 0), '<g transform="' + fmt(mul(V.Sg, mul(W[p.id], Sgi))) + '">' + g.svg + '</g>', p.id]);
    if (p.id == 'body') items.push([g.depth, '<g transform="' + fmt(mul([1, 0, 0, 1, V.C[0] * 2.02, V.C[1] * 2.02], mul(V.Sg, W.body))) + '">' + Crew.faceSvg(ch, P) + '</g>', 'face']);
  });
  items.sort(function (a, b) { return a[0] - b[0]; });
  return items.map(function (i) { return i[1]; }).join('');
};

/* API corta: Crew.render(ch, pose, 'voxel'|'pixel') */
Crew.render = function (ch, P, mode) { return Crew.renderers[mode || 'voxel'](ch, P); };

/* ---------- efectos (partículas de texto/formas, en px a escala 1 sobre la peana; k = escala del tamaño grande) ---------- */
var FXR = Crew.fx = {};
function fp(P) { return clamp(P, 0, 1); }
var T = {
  rise: function (d, u, w, c, k) {            // glifos que suben y se desvanecen
    var o = '', n = d.n || 4;
    for (var i = 0; i < n; i++) {
      var g = ((u * (d.sp || .5) + i * (d.sep || .25)) % 1), a = Math.max(0, Math.sin(g * Math.PI)) * (d.fade ? Math.max(0, 1 - u / d.fade) : 1) * (d.a == null ? 1 : d.a) * w;
      var x = (d.x0 || 0) + i * (d.dx || 10) + Math.sin(u * (d.sw || 4) + i) * (d.sx || 3), y = (d.y0 || -34) - g * (d.ry || 40), s = (d.sz || 8) + i % (d.mod || 2) * (d.szv || 0);
      var col = d.cols ? (d.cols[i % d.cols.length] == 'c' ? c : d.cols[i % d.cols.length]) : c, gl = d.g[i % d.g.length];
      o += '<text x="' + (x * k).toFixed(1) + '" y="' + (y * k).toFixed(1) + '" font-size="' + (s * k).toFixed(1) + '" fill="' + col + '" opacity="' + a.toFixed(2) + '" text-anchor="middle" font-family="' + (d.mono ? 'monospace' : 'Figtree,sans-serif') + '"' + (d.bold ? ' font-weight="700"' : '') + '>' + gl + '</text>';
    }
    return o;
  },
  burst: function (d, u, w, c, k) {           // rayos radiales
    var o = '', n = d.n || 10, f = d.fade ? fp((d.fade - u) * 2) : 1, ph = (u * 60) % 34;
    for (var i = 0; i < n; i++) { var an = i / n * Math.PI * 2 + .3, r0 = 40 + ph, r1 = r0 + 9; o += '<path d="M' + (Math.cos(an) * r0 * 1.25).toFixed(1) + ' ' + (-30 + Math.sin(an) * r0 * .8).toFixed(1) + 'L' + (Math.cos(an) * r1 * 1.25).toFixed(1) + ' ' + (-30 + Math.sin(an) * r1 * .8).toFixed(1) + '" stroke="' + (i % 2 ? '#f5c542' : c) + '" stroke-width="1.8" stroke-linecap="round" opacity="' + (f * w * Math.max(0, 1 - ph / 34)).toFixed(2) + '"/>'; }
    return o;
  },
  confetti: function (d, u, w, c, k) {        // chispas lanzadas hacia arriba
    var o = '', n = d.n || 9;
    for (var m = 0; m < n; m++) { var a = m / n * Math.PI * 2 + m, r = (14 + u * 34) * k, y = -30 * k - Math.abs(Math.sin(a)) * r * .9 + u * u * 8; o += '<text x="' + (Math.cos(a) * r * 1.3).toFixed(1) + '" y="' + y.toFixed(1) + '" font-size="' + (9 * k) + '" fill="' + (m % 2 ? c : '#f2eee7') + '" opacity="' + Math.max(0, 1 - u / (d.fade || 2.2)).toFixed(2) + '" text-anchor="middle">' + (m % 3 ? '✦' : '●') + '</text>'; }
    return o;
  },
  orbit: function (d, u, w, c, k, t) {        // estrellas girando sobre la cabeza
    var o = '', tt = t == null ? u : t;
    for (var i = 0; i < 4; i++) { var an = tt * 3.2 + i * Math.PI / 2, sx = Math.cos(an) * 30, sy = -74 + Math.sin(an) * 7; o += '<text x="' + (sx * k).toFixed(1) + '" y="' + (sy * k).toFixed(1) + '" font-size="' + ((9 + Math.sin(an) * 2) * k).toFixed(1) + '" fill="#f5c542" opacity="' + ((.55 + .45 * Math.sin(an)) * w).toFixed(2) + '" text-anchor="middle">' + (i % 2 ? '✦' : '★') + '</text>'; }
    return o + '<path d="M-14 -66q4-6 8 0t8 0 8 0" stroke="#c4bdb1" stroke-width="1.2" fill="none" opacity="' + (.5 * w).toFixed(2) + '" transform="translate(0 ' + (Math.sin(tt * 4) * 2).toFixed(1) + ')"/>';
  },
  rain: function (d, u, w, c, k) {            // lluvia de monedas y billetes
    var o = '', fa = d.fade ? fp((d.fade - u) * 1.5) : 1;
    for (var i = 0; i < (d.n || 26); i++) { var sp = 44 + (i * 17) % 34, y = -112 + ((u * sp + i * 29) % 150), x = -66 + ((i * 53) % 132) + Math.sin(u * 2 + i) * 3, gold = i % 3 == 0;
      o += '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + (Math.sin(u * 3 + i) * 28).toFixed(0) + ')" opacity="' + (fa * w * Math.min(1, (y + 112) / 12) * Math.min(1, (26 - y) / 14)).toFixed(2) + '">' + (gold ? '<circle r="3.6" fill="#f5c542" stroke="#b8861b" stroke-width=".8"/><text y="1.8" font-size="5" font-weight="800" text-anchor="middle" fill="#8a5f0f" font-family="Figtree,sans-serif">$</text>' : '<rect x="-6" y="-3.2" width="12" height="6.4" rx="1" fill="#7ad18a" stroke="#3f8a52" stroke-width=".8"/><text y="2" font-size="5.5" font-weight="800" text-anchor="middle" fill="#2f6b40" font-family="Figtree,sans-serif">$</text>') + '</g>'; }
    return o;
  },
  bubble: function (d, u, w, c, k) {          // bocadillo con texto
    var fb = d.fade ? fp((d.fade - u) * 2) : 1, pp = fp(u * 6);
    return '<g transform="translate(' + (d.x || 26) + ' ' + (d.y || -78) + ') scale(' + (.6 + .4 * pp).toFixed(2) + ')" opacity="' + (fb * w).toFixed(2) + '"><path d="M-27 -9h54a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6H-14l-8 8 1-8h-6a6 6 0 0 1-6-6V-3a6 6 0 0 1 6-6z" fill="#f2eee7"/><text y="4" text-anchor="middle" font-family="Figtree,sans-serif" font-weight="800" font-size="12" fill="#1c1917">' + d.text + '</text></g>';
  },
  puff: function (d, u, w, c, k) {            // bocanadas de humo
    var o = '', fb = d.fade ? fp((d.fade - u) * 2) : 1;
    for (var i = 0; i < 3; i++) { var gs = ((u * .9 + i * .33) % 1); o += '<circle cx="' + ((d.x || -34) - gs * 10 + Math.sin(u * 6 + i) * 2).toFixed(1) + '" cy="' + (-52 - gs * 30).toFixed(1) + '" r="' + (2 + gs * 4).toFixed(1) + '" fill="#dcd6cb" opacity="' + (Math.sin(gs * Math.PI) * .5 * fb * w).toFixed(2) + '"/>'; }
    return o;
  },
  laptop: function (d, u, w, c, k, t) {       // portátil con la pantalla parpadeando
    var tt = t == null ? u : t; return '<g transform="translate(0 11)" opacity="' + w.toFixed(2) + '"><path d="M-17 4l3-9h28l3 9z" fill="#2b2824" stroke="#4b453d" stroke-width=".8"/><rect x="-12" y="-6" width="24" height="3.2" rx="1" fill="' + c + '" opacity="' + (.55 + .4 * Math.sin(tt * 9)).toFixed(2) + '"/></g>';
  },
  tear: function (d, u, w, c, k) {            // lágrimas
    var o = ''; for (var i = 0; i < 2; i++) { var g = ((u * .7 + i * .5) % 1); o += '<path d="M' + ((i ? 7 : -9) * k).toFixed(1) + ' ' + ((-30 + g * 26) * k).toFixed(1) + 'q-1.6 3 0 4.2q1.6-1.2 0-4.2z" fill="#8fd0ff" opacity="' + (Math.sin(g * Math.PI) * w).toFixed(2) + '"/>'; }
    return o;
  },
  thought: function (d, u, w, c, k) {         // puntos de pensamiento que crecen
    var o = ''; for (var i = 0; i < 3; i++) { o += '<circle cx="' + ((18 + i * 6) * k).toFixed(1) + '" cy="' + ((-52 - i * 8) * k).toFixed(1) + '" r="' + ((1.6 + i * 1.3) * k * (1 + .12 * Math.sin(u * 3 + i))).toFixed(2) + '" fill="#c4bdb1" opacity="' + ((.55 + .3 * Math.sin(u * 2.4 - i)) * w).toFixed(2) + '"/>'; }
    return o;
  },
  mark: function (d, u, w, c, k) {            // signo de exclamación / pregunta
    return '<text x="' + (30 * k) + '" y="' + (-60 * k - Math.max(0, Math.sin(clamp(u * 4, 0, 3.14)) * 4)) + '" font-family="Figtree,sans-serif" font-weight="700" font-size="' + (14 * k) + '" fill="' + (d.col || '#f58585') + '" text-anchor="middle" opacity="' + w.toFixed(2) + '">' + (d.text || '!') + '</text>';
  },
  vein: function (d, u, w, c, k) {            // vena de enfado
    var pu = 1 + .25 * Math.sin(u * 14), f = d.fade ? fp((d.fade - u) / d.fade * 1.2) : 1;
    return '<g transform="translate(18 -33) scale(' + (pu * (f > .05 ? 1 : 0)).toFixed(2) + ')" stroke="#f0524f" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="' + w.toFixed(2) + '"><path d="M-4 -3Q-1 -3 -1 -6M4 -3Q1 -3 1 -6M-4 3Q-1 3 -1 6M4 3Q1 3 1 6"/></g>';
  }
};

/* ---- efectos de la segunda tanda: centelleos, bombilla, sudor, engranajes, humo, polvo, papelitos, nube, rayos… ---- */
var STAR = function (r) { return 'M0 ' + -r + 'L' + r * .28 + ' ' + -r * .28 + 'L' + r + ' 0L' + r * .28 + ' ' + r * .28 + 'L0 ' + r + 'L' + -r * .28 + ' ' + r * .28 + 'L' + -r + ' 0L' + -r * .28 + ' ' + -r * .28 + 'Z'; };
function ph(i, k) { var x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); }
T.sparkle = function (d, u, w, c, k, t) {     // destellos de 4 puntas que parpadean alrededor
  var o = '', n = d.n || 6, tt = t == null ? u : t;
  for (var i = 0; i < n; i++) {
    var g = (tt * (d.sp || .7) + ph(i, 1)) % 1, a = Math.max(0, Math.sin(g * Math.PI)), an = ph(i, 2) * 6.283, r = (d.r || 34) * (.6 + ph(i, 3) * .6), x = Math.cos(an) * r * 1.15, y = (d.y0 == null ? -36 : d.y0) + Math.sin(an) * r * .8, sz = (d.sz || 4) * (.6 + ph(i, 4) * .8) * a * k;
    o += '<path d="' + STAR(sz) + '" transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + (g * 90).toFixed(0) + ')" fill="' + (i % 3 ? (d.col || '#fff3c4') : c) + '" opacity="' + (a * w).toFixed(2) + '"/>';
  }
  return o;
};
T.bulb = function (d, u, w, c, k) {            // bombilla de idea: aparece, parpadea y se apaga
  var per = d.per || 4, g = u % per, on = clamp((g - (d.at || 2)) * 5, 0, 1) * clamp((per - g - .2) * 5, 0, 1); if (on <= 0) return '';
  var sc = (.6 + .4 * Math.min(1, on * 1.4)) * k, rays = '';
  for (var i = 0; i < 7; i++) { var a = -2.9 + i * .52; rays += '<path d="M' + (Math.cos(a) * 9).toFixed(1) + ' ' + (Math.sin(a) * 9).toFixed(1) + 'L' + (Math.cos(a) * 13).toFixed(1) + ' ' + (Math.sin(a) * 13).toFixed(1) + '" stroke="#ffd25e" stroke-width="1.5" stroke-linecap="round"/>'; }
  return '<g transform="translate(' + (d.x || 24) + ' ' + (d.y || -74) + ') scale(' + sc.toFixed(2) + ')" opacity="' + (on * w).toFixed(2) + '"><circle r="6.2" fill="#ffd25e"/><path d="M-3 5h6v3h-6z" fill="#c4bdb1"/><path d="M-2.2 8h4.4v1.6h-4.4z" fill="#958e83"/><path d="M-2 1.5l2-3 2 3" stroke="#fff" stroke-width=".9" fill="none" opacity=".75"/>' + rays + '</g>';
};
T.drops = function (d, u, w, c, k) {           // gotas de sudor que salen despedidas de la cabeza
  var o = '', n = d.n || 3;
  for (var i = 0; i < n; i++) { var g = (u * (d.sp || 1.1) + i * .33) % 1, s = i % 2 ? 1 : -1, x = s * (16 + g * 18) * k, y = (-58 + g * 20 - Math.sin(g * Math.PI) * 14) * k; o += '<path d="M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'q-2.4 4 0 5.6q2.4-1.6 0-5.6z" fill="#8fd0ff" opacity="' + (Math.sin(g * Math.PI) * w).toFixed(2) + '"/>'; }
  return o;
};
T.gear = function (d, u, w, c, k, t) {         // engranajes que giran (dientes con trazo discontinuo)
  var tt = t == null ? u : t, o = '';
  [[-30, -66, 6, 1], [-22, -76, 4, -1.6]].forEach(function (g) { o += '<g transform="translate(' + (g[0] * k) + ' ' + (g[1] * k) + ') rotate(' + (tt * 60 * g[3]).toFixed(0) + ')" opacity="' + (.85 * w).toFixed(2) + '"><circle r="' + g[2] * k + '" fill="none" stroke="#958e83" stroke-width="' + (2.4 * k) + '" stroke-dasharray="' + (1.5 * k) + ' ' + (1.6 * k) + '"/><circle r="' + (g[2] * .62 * k) + '" fill="none" stroke="' + c + '" stroke-width="1.2"/></g>'; });
  return o;
};
T.steam = function (d, u, w, c, k) {           // vapor que sale por los lados (enfado)
  var o = '', f = d.fade ? clamp((d.fade - u) * 2, 0, 1) : 1;
  for (var i = 0; i < 6; i++) { var g = (u * 1.3 + i * .17) % 1, s = i % 2 ? 1 : -1; o += '<circle cx="' + (s * (22 + g * 14) * k).toFixed(1) + '" cy="' + ((-52 - g * 34) * k).toFixed(1) + '" r="' + ((2 + g * 5) * k).toFixed(1) + '" fill="#e8e2d8" opacity="' + (Math.sin(g * Math.PI) * .6 * f * w).toFixed(2) + '"/>'; }
  return o;
};
T.dust = function (d, u, w, c, k, t) {         // polvo en los pies; periódico (andar) o en instantes concretos (d.at)
  var o = '', tt = d.at ? u : (t == null ? u : t), pr = d.per || .7, pts = d.at || [0, pr / 2];
  pts.forEach(function (a, j) {
    var g = d.at ? (tt - a) / .5 : ((tt - a) % pr) / pr * 1.6 / 1; if (g < 0 || g > 1) return;
    var s = j % 2 ? 1 : -1; for (var i = 0; i < 3; i++) o += '<circle cx="' + ((s * 12 + (i - 1) * 9 * (1 + g)) * k).toFixed(1) + '" cy="' + ((9 - g * 6 - i * 1.2)).toFixed(1) + '" r="' + ((1.6 + g * 3) * k).toFixed(1) + '" fill="#d9d2c6" opacity="' + ((1 - g) * .55 * w).toFixed(2) + '"/>';
  });
  return o;
};
T.paper = function (d, u, w, c, k) {           // papelitos de colores que caen girando
  var o = '', COL = [c, '#f5c542', '#7ad18a', '#6fb7ff', '#ff7a9c', '#f2eee7'], f = d.fade ? clamp((d.fade - u) * 1.5, 0, 1) : 1;
  for (var i = 0; i < (d.n || 22); i++) { var sp = 36 + ph(i, 5) * 40, y = -120 + ((u * sp + ph(i, 6) * 160) % 160), x = -64 + ph(i, 7) * 128 + Math.sin(u * 2.2 + i) * 5; o += '<rect x="-2.4" y="-1.2" width="4.8" height="2.4" fill="' + COL[i % 6] + '" transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + (u * 220 * (i % 2 ? 1 : -1) + i * 40).toFixed(0) + ') scale(1 ' + Math.cos(u * 7 + i).toFixed(2) + ')" opacity="' + (f * w * clamp((y + 120) / 14, 0, 1) * clamp((20 - y) / 18, 0, 1)).toFixed(2) + '"/>'; }
  return o;
};
T.cloud = function (d, u, w, c, k) {           // nubecita con lluvia sobre la cabeza
  var o = '<g transform="translate(0 ' + (-80 + Math.sin(u * 2) * 1.5).toFixed(1) + ')" opacity="' + w.toFixed(2) + '"><path d="M-14 4a7 7 0 0 1 3-13a9 9 0 0 1 17-2a7.5 7.5 0 0 1 8 15z" fill="#8b94a3"/><path d="M-12 4a6 6 0 0 1 2-9" stroke="#aab2c0" stroke-width="1.2" fill="none"/>';
  for (var i = 0; i < 5; i++) { var g = (u * 1.4 + i * .2) % 1; o += '<path d="M' + (-11 + i * 6) + ' ' + (7 + g * 16).toFixed(1) + 'v3" stroke="#8fd0ff" stroke-width="1.4" stroke-linecap="round" opacity="' + (Math.sin(g * Math.PI)).toFixed(2) + '"/>'; }
  return o + '</g>';
};
T.zig = function (d, u, w, c, k, t) {          // chispazos eléctricos a ratos
  var tt = t == null ? u : t, on = Math.sin(tt * 23) > .15 || Math.sin(tt * 7.3) > .6; if (!on) return '';
  var o = ''; [[-26, -50, 1], [24, -38, -1], [-14, -66, -1]].forEach(function (z, i) { var s = z[2] * k; o += '<path d="M' + z[0] + ' ' + z[1] + 'l' + 4 * s + ' 5l' + -3 * s + ' 1l' + 5 * s + ' 7" stroke="#ffd25e" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="' + ((.6 + .4 * Math.sin(tt * 40 + i)) * w).toFixed(2) + '"/>'; });
  return o;
};
T.lines = function (d, u, w, c, k) {           // líneas de impacto alrededor de la cabeza (sorpresa)
  var o = '', g = clamp(u * 3, 0, 1), f = d.fade ? clamp((d.fade - u) * 3, 0, 1) : 1;
  for (var i = 0; i < 9; i++) { var an = -3.1 + i * .39, r0 = (30 + g * 8) * k, r1 = r0 + (9 + 6 * (i % 2)) * k; o += '<path d="M' + (Math.cos(an) * r0 * 1.2).toFixed(1) + ' ' + (-40 + Math.sin(an) * r0 * .8).toFixed(1) + 'L' + (Math.cos(an) * r1 * 1.2).toFixed(1) + ' ' + (-40 + Math.sin(an) * r1 * .8).toFixed(1) + '" stroke="#f2eee7" stroke-width="1.4" stroke-linecap="round" opacity="' + (f * w * (1 - g * .4)).toFixed(2) + '"/>'; }
  return o;
};
T.check = function (d, u, w, c, k) {           // círculo verde con ✓ que salta
  var g = clamp(u * 4, 0, 1), s = (g < 1 ? EASE_BACK(g) : 1) * k, f = d.fade ? clamp((d.fade - u) * 3, 0, 1) : 1;
  return '<g transform="translate(' + (d.x || 30) + ' ' + (d.y || -66) + ') scale(' + s.toFixed(2) + ')" opacity="' + (f * w).toFixed(2) + '"><circle r="7" fill="#4fbf7a"/><path d="M-3.2 .2l2.4 2.6 4.4-5" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>';
};
T.heartpop = function (d, u, w, c, k) {        // corazón grande que late sobre la cabeza
  var g = clamp(u * 3, 0, 1), s = (g < 1 ? EASE_BACK(g) : 1) * (1 + .08 * Math.sin(u * 9)) * k, f = d.fade ? clamp((d.fade - u) * 2, 0, 1) : 1;
  return '<g transform="translate(0 ' + (-80 - u * 3).toFixed(1) + ') scale(' + s.toFixed(2) + ')" opacity="' + (f * w).toFixed(2) + '"><path d="M0 7C-12 -1-8-10 0-5C8-10 12-1 0 7z" fill="#ff5d7e" stroke="#c43c5c" stroke-width=".8"/><path d="M-4 -3q-2 1-2 3" stroke="#fff" stroke-width="1" fill="none" opacity=".6" stroke-linecap="round"/></g>';
};
T.arcs = function (d, u, w, c, k) {            // arcos de movimiento junto a la mano que saluda
  var o = ''; for (var i = 0; i < 3; i++) { var a = .5 + .5 * Math.sin(u * 8 - i * .9); o += '<path d="M' + (d.x || 36) + ' ' + ((d.y || -50) - 8 - i * 2) + 'q' + (6 + i * 4) + ' 8 0 ' + (16 + i * 4) + '" stroke="#f2eee7" stroke-width="1.3" fill="none" stroke-linecap="round" opacity="' + (a * .5 * w).toFixed(2) + '"/>'; }
  return o;
};
function EASE_BACK(t) { return 1 + 2.70158 * Math.pow(t - 1, 3) + 1.70158 * Math.pow(t - 1, 2); }
/* P.fx → marcado; c = color de la mascota; k = escala; t = tiempo absoluto (para efectos que no dependen del clip) */
FXR.svg = function (P, c, k, t) {
  var o = ''; (P.fx || []).forEach(function (f) { var fn = T[f.d.t]; if (fn) o += fn(f.d, f.u, f.w, c, k || 1, t); }); return o;
};
FXR.types = Object.keys(T);
})(window);
