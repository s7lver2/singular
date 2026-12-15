/* crew — biblioteca de clips (datos puros). Un clip = pistas por canal en el tiempo.
   Canal: 'pieza.prop' con prop dx dy (celdas, y hacia abajo) · rot (grados, horario) · sx sy (incremento sobre 1)
          'root.*' mueve toda la mascota (pivote en el suelo; root.yaw = giro en radianes)
          'ears.* arms.* hands.* feet.* ' mueven el par en espejo (rot/dx positivos = hacia fuera; en brazos, rot 90 = horizontal y 165 = manos arriba)
          'face.*' lookX lookY blink lid eyeS pupil brow browY browTilt browLy browRy smile mopen blush · cadenas: mouth shape
   Pista: número fijo · [[t,valor,curva],…] (la curva es cómo llega a ese punto) · {wave:{a,f,p,o,abs,decay,win}}.
   Clip: loop o dur, in/out (fundido), mode, fx (efectos en px sobre la peana). Los bucles son estados; los demás, gestos. */
(function (Crew) {
'use strict';
var C = Crew.clips, W = function (a, f, o) { var w = { a: a, f: f }; if (o) for (var k in o) w[k] = o[k]; return { wave: w }; };
var LAP = { t: 'laptop' };

/* ---------- estados (bucles) ---------- */
var SP = function (n, o) { var d = { t: 'sparkle', n: n }; for (var k in o) d[k] = o[k]; return d; };
C.idle = { loop: 1, dur: 4, tracks: {
  'body.sy': W(.022, .33), 'body.sx': W(-.014, .33), 'root.yaw': W(.35, .11), 'ears.rot': W(2.5, .5, { p: .2 }), 'hat.rot': W(1.2, .33, { p: .1 }),
  'arms.rot': W(3, .33, { p: .5, o: 3 }), 'hands.rot': W(4, .5, { p: .3 }), 'face.smile': .15 }, fx: [SP(3, { sp: .2, r: 40, sz: 3 })] };
C.work = { loop: 1, dur: 1, mode: 'work', tracks: {
  'body.dy': W(-.4, 3.5, { abs: 1 }), 'body.sy': W(.03, 7), 'body.rot': W(1.5, 1.1, { o: 3 }), 'root.yaw': W(.3, .18),
  'armL.rot': W(16, 5, { o: -62 }), 'armR.rot': W(16, 5, { p: .5, o: 62 }), 'armL.dx': -1.2, 'armR.dx': 1.2, 'handL.rot': W(18, 10), 'handR.rot': W(18, 10, { p: .5 }),
  'ears.rot': W(3, 2.5, { o: -2 }), 'face.lookY': .9, 'face.brow': .55, 'face.browTilt': .35, 'face.smile': -.05 },
  fx: [LAP, { t: 'rise', g: ['&lt;/&gt;', '{ }', '0 1', 'fn', '=&gt;'], n: 5, x0: -34, dx: 17, sw: 2, sx: 3, y0: -34, ry: 46, sz: 8, sp: .45, sep: .21, mono: 1 }, SP(3, { sp: .9, r: 26, y0: -8, col: '#9ff0ff' })] };
C.type = { loop: 1, dur: 1, mode: 'work', tracks: {
  'body.dy': W(-.15, 4, { abs: 1 }), 'body.sy': W(.01, 8), 'root.yaw': W(.25, .16), 'armL.rot': W(10, 6, { o: -58 }), 'armR.rot': W(10, 6, { p: .5, o: 58 }), 'armL.dx': -1.1, 'armR.dx': 1.1,
  'handL.rot': W(14, 12), 'handR.rot': W(14, 12, { p: .5 }), 'face.lookY': .9, 'face.brow': .3, 'face.browTilt': .2 }, fx: [LAP] };
C.typing = { dur: 2.6, in: .15, out: .3, mode: 'work', tracks: C.type.tracks, fx: [LAP] };
C.think = { loop: 1, dur: 4, in: .3, tracks: {
  'root.yaw': W(.12, .2, { o: .35 }), 'body.rot': W(2, .25, { o: -4 }), 'body.sy': W(.02, .3), 'earL.rot': -10, 'earR.rot': W(3, .4),
  'armR.rot': W(3, .3, { o: 100 }), 'armR.dx': -1.4, 'handR.rot': W(10, .6), 'armL.rot': -48, 'armL.dx': 1.3,
  'face.lookX': .7, 'face.lookY': -.7, 'face.brow': .7, 'face.browLy': -.35, 'face.browTilt': -.15, 'face.smile': -.2 },
  fx: [{ t: 'thought' }, { t: 'bulb', per: 5, at: 3.1 }, SP(2, { sp: .3, r: 40, sz: 3 })] };
C.sleep = { loop: 1, dur: 5, in: .6, tracks: {
  'body.sy': W(.03, .22), 'body.dy': .25, 'root.rot': 5, 'ears.rot': 16, 'arms.rot': 6, 'hands.rot': 8, 'hat.rot': 6,
  'face.shape': 'closed', 'face.mouth': 'o', 'face.mopen': W(.25, .22, { o: .25 }), 'face.blush': .3 },
  fx: [{ t: 'rise', g: ['z', 'Z', 'z'], n: 3, x0: 14, dx: 9, sw: 3, sx: 0, y0: -52, ry: 34, sz: 6, szv: 3, mod: 3, sp: .26, sep: .33, cols: ['#c4bdb1'], bold: 1 }] };
C.walk = { loop: 1, dur: .7, tracks: {
  'body.dy': W(-.5, 2.86, { abs: 1 }), 'body.rot': W(4, 1.43), 'root.yaw': .25,
  'footL.dy': [[0, 0], [.175, -.6, 'out'], [.35, 0, 'in'], [.7, 0]], 'footR.dy': [[0, 0], [.35, 0], [.525, -.6, 'out'], [.7, 0, 'in']],
  'footL.rot': W(26, 1.43), 'footR.rot': W(26, 1.43, { p: .5 }), 'armL.rot': W(24, 1.43, { p: .5, o: 4 }), 'armR.rot': W(24, 1.43, { o: -4 }), 'hands.rot': W(10, 2.86),
  'face.smile': .4, 'face.lookX': .5 }, fx: [{ t: 'dust', per: .7 }] };
C.dance = { loop: 1, dur: 1.2, mode: 'party', tracks: {
  'root.dy': W(-.32, 1.67, { abs: 1 }), 'root.rot': W(5, .83), 'body.sy': W(.04, 3.33), 'root.yaw': W(.4, .83, { p: .25 }),
  'armL.rot': W(45, .83, { o: 105 }), 'armR.rot': W(-45, .83, { p: .5, o: -105 }), 'hands.rot': W(18, 1.67), 'ears.rot': W(8, 1.67),
  'footL.dy': [[0, 0], [.3, -.5, 'out'], [.6, 0, 'in'], [1.2, 0]], 'footR.dy': [[0, 0], [.6, 0], [.9, -.5, 'out'], [1.2, 0, 'in']],
  'face.shape': 'happy', 'face.mouth': 'grin', 'face.mopen': W(.25, 1.67, { o: .35 }), 'face.blush': .45 },
  fx: [{ t: 'rise', g: ['♪', '♫', '♪'], n: 4, x0: -34, dx: 22, sw: 4, sx: 4, y0: -46, ry: 50, sz: 10, sp: .5, sep: .25, cols: ['c', '#f2eee7'], bold: 1 }, SP(5, { sp: .8, r: 40 })] };
C.dizzy = { loop: 1, dur: 2.5, in: .2, mode: 'dizzy', tracks: {
  'root.yaw': W(.45, .4), 'root.dy': W(.4, .8), 'body.rot': W(6, .4), 'body.sx': W(.03, .8), 'face.shape': 'dizzy', 'face.spin': [[0, 0], [1.25, 1, 'lin'], [2.5, 2, 'lin']],
  'face.mouth': 'o', 'face.mopen': W(.3, .8, { o: .3 }), 'ears.rot': W(6, .8), 'arms.rot': W(14, .8, { o: 14 }) }, fx: [{ t: 'orbit' }] };

/* ---------- gestos de reposo ---------- */
C.hop = { dur: 1.2, tracks: {
  'body.sy': [[0, 0], [.2, -.17, 'out'], [.32, .14, 'out'], [.6, .04], [.82, -.14, 'in'], [.95, .03, 'out'], [1.2, 0]],
  'body.sx': [[0, 0], [.2, .1], [.32, -.07], [.6, -.02], [.82, .1], [.95, -.02], [1.2, 0]],
  'root.dy': [[0, 0], [.2, 0], [.34, -.4, 'out'], [.58, -2.2, 'out'], [.82, 0, 'in'], [1.2, 0]],
  'arms.rot': [[0, 0], [.2, -6], [.5, 125, 'out'], [.82, 14], [1.2, 0]], 'hands.rot': [[0, 0], [.5, 20], [1.2, 0]], 'face.mouth': 'grin', 'face.mopen': [[0, 0], [.3, 0], [.55, .6], [.82, 0]] },
  fx: [{ t: 'dust', at: [.82] }, SP(4, { sp: 1.2, r: 30 })] };
C.yawn = { dur: 2.6, tracks: {
  'face.mouth': 'o', 'face.mopen': [[0, 0], [.5, 0], [1, 1, 'out'], [1.8, 1], [2.3, 0, 'in']], 'face.lid': [[0, 0], [.6, .4], [1.2, 1], [1.9, 1], [2.4, .3], [2.6, 0]],
  'body.sy': [[0, 0], [1, .06, 'out'], [1.9, .06], [2.5, 0]], 'armR.rot': [[0, 0], [.8, 96, 'out'], [1.9, 96], [2.5, 0]], 'armR.dx': [[0, 0], [.8, -1.5, 'out'], [1.9, -1.5], [2.5, 0]],
  'armL.rot': [[0, 0], [.9, 50, 'out'], [1.9, 50], [2.5, 0]], 'ears.rot': [[0, 0], [1, 10], [1.9, 10], [2.5, 0]],
  'face.brow': [[0, 0], [.8, .6], [1.9, .6], [2.4, 0]], 'face.browTilt': -.5 }, fx: [{ t: 'rise', g: ['z'], n: 1, x0: 20, dx: 0, y0: -56, ry: 20, sz: 6, sp: .5, cols: ['#c4bdb1'], bold: 1 }] };
C.lookR = { dur: 2.2, tracks: { 'face.lookX': [[0, 0], [.15, 1, 'out'], [1.9, 1], [2.1, 0]], 'root.yaw': [[0, 0], [.4, .7], [1.8, .7], [2.1, 0]], 'earR.rot': [[0, 0], [.5, 6], [1.8, 6], [2.1, 0]] } };
C.lookL = { dur: 2.0, tracks: { 'face.lookX': [[0, 0], [.15, -1, 'out'], [1.7, -1], [1.9, 0]], 'root.yaw': [[0, 0], [.4, -.7], [1.6, -.7], [1.9, 0]], 'earL.rot': [[0, 0], [.5, 6], [1.6, 6], [1.9, 0]] } };
C.spin = { dur: 2.4, tracks: {
  'root.yaw': W(.9, .83, { win: [0, 2.4] }), 'body.rot': W(4, .83, { p: .25, win: [0, 2.4] }), 'root.dy': W(-.3, 1.66, { abs: 1, win: [0, 2.4] }), 'arms.rot': W(0, 1, { o: 58, win: [0, 2.4] }),
  'face.mouth': 'grin', 'face.mopen': .3 }, fx: [SP(6, { sp: 1.2, r: 36 })] };
C.wake = { dur: 1.6, tracks: {
  'face.lid': [[0, 1], [.5, 1], [.9, .4], [1.3, 0]], 'body.sy': [[0, -.03], [.8, .07, 'out'], [1.4, 0]], 'body.dy': [[0, .25], [.5, 0]], 'root.rot': [[0, 5], [.5, 0]],
  'arms.rot': [[0, 6], [.7, 150, 'out'], [1.4, 0]], 'ears.rot': [[0, 16], [.7, -4], [1.3, 0]] }, fx: [SP(3, { sp: 1.4, r: 30 })] };
C.stretch = { dur: 2.2, tracks: {
  'arms.rot': [[0, 0], [.6, 168, 'out'], [1.6, 168], [2.1, 0]], 'body.sy': [[0, 0], [.6, .1, 'out'], [1.6, .1], [2.1, 0]], 'body.sx': [[0, 0], [.6, -.05], [1.6, -.05], [2.1, 0]],
  'face.shape': 'closed', 'face.mouth': 'o', 'face.mopen': [[0, 0], [.6, .7], [1.6, .7], [2.1, 0]], 'ears.rot': [[0, 0], [.6, 10], [1.6, 10], [2.1, 0]], 'hands.rot': [[0, 0], [.7, 25, 'out'], [1.6, 25], [2.1, 0]] },
  fx: [SP(4, { sp: 1.1, r: 34 })] };
C.scratch = { dur: 1.7, tracks: {
  'armR.rot': [[0, 0], [.3, 150, 'out'], [1.3, 150], [1.65, 0]], 'armR.dx': [[0, 0], [.3, -.6], [1.3, -.6], [1.65, 0]], 'handR.rot': W(22, 5, { win: [.3, 1.3] }),
  'root.rot': [[0, 0], [.3, -4], [1.3, -4], [1.65, 0]], 'face.lookY': [[0, 0], [.3, -.8], [1.3, -.8], [1.6, 0]], 'face.lid': .25, 'face.smile': -.1 }, fx: [{ t: 'mark', text: '?', col: '#c4bdb1' }] };

/* ---------- gestos de comunicación (con manos) ---------- */
C.wave = { dur: 2.2, tracks: {
  'armR.rot': [[0, 0], [.3, -112, 'out'], [1.7, -112], [2.1, 0, 'in']], 'handR.rot': W(-26, 4, { win: [.3, 1.8], p: .25 }), 'body.rot': [[0, 0], [.3, -3], [1.6, -3], [2.1, 0]],
  'root.yaw': [[0, 0], [.3, .3], [1.7, .3], [2.1, 0]], 'face.mouth': 'grin', 'face.mopen': .2, 'face.shape': 'shiny', 'ears.rot': [[0, 0], [.3, 8], [1.7, 8], [2.1, 0]] },
  fx: [{ t: 'arcs', x: 36, y: -44 }, SP(4, { sp: 1.2, r: 34 })] };
C.nod = { dur: 1.1, tracks: {
  'body.sy': [[0, 0], [.2, -.1], [.4, .02], [.6, -.1], [.8, .02], [1.1, 0]], 'body.dy': [[0, 0], [.2, .25], [.4, 0], [.6, .25], [.8, 0]],
  'face.lookY': [[0, 0], [.2, .6], [.4, 0], [.6, .6], [.8, 0]], 'face.smile': .6 } };
C.no = { dur: 1.1, tracks: {
  'root.yaw': W(.6, 3, { win: [0, 1.1] }), 'face.lookX': W(1, 3, { p: .15, win: [0, 1.1] }), 'body.rot': W(2, 3, { win: [0, 1.1] }), 'arms.rot': W(0, 1, { o: 22, win: [0, 1.1] }),
  'face.brow': .6, 'face.browTilt': .5, 'face.smile': -.3 }, fx: [{ t: 'drops', n: 2 }] };
C.shrug = { dur: 1.8, tracks: {
  'body.dy': [[0, 0], [.25, .15], [.5, -.3, 'out'], [1.2, -.3], [1.6, 0]], 'arms.rot': [[0, 0], [.3, 58, 'out'], [1.2, 58], [1.6, 0]], 'hands.rot': [[0, 0], [.3, 40], [1.2, 40], [1.6, 0]], 'ears.rot': [[0, 0], [.3, 16], [1.2, 16], [1.6, 0]],
  'face.brow': [[0, 0], [.3, .9], [1.2, .9], [1.6, 0]], 'face.browY': -.35, 'face.smile': -.35, 'root.rot': [[0, 0], [.4, -3], [1.2, 3], [1.6, 0]] }, fx: [{ t: 'mark', text: '?', col: '#c4bdb1' }] };
C.clap = { dur: 2.4, tracks: {
  'arms.rot': [[0, 0], [.25, -88, 'out'], [2.1, -88], [2.4, 0, 'in']], 'arms.dx': W(.55, 3.3, { o: -2.1, win: [.2, 2.2] }), 'root.dy': W(-.2, 3.3, { abs: 1, win: [0, 2.4] }),
  'face.shape': 'happy', 'face.mouth': 'grin', 'face.mopen': .35, 'face.blush': .4 }, fx: [SP(6, { sp: 1.6, r: 30 }), { t: 'rise', g: ['♪'], n: 2, x0: -26, dx: 52, y0: -50, ry: 34, sz: 9, sp: .6, cols: ['c'] }] };
C.thumbs = { dur: 2.2, tracks: {
  'armR.rot': [[0, 0], [.3, -102, 'out'], [1.8, -102], [2.1, 0]], 'armR.dx': [[0, 0], [.3, .4], [1.8, .4], [2.1, 0]], 'handR.rot': [[0, 0], [.35, -50, 'out'], [1.8, -50], [2.1, 0]], 'face.winkR': [[0, 0], [.55, 0], [.65, 1], [1.2, 1], [1.3, 0]],
  'face.mouth': 'grin', 'face.mopen': .3, 'root.rot': [[0, 0], [.3, -3], [1.8, -3], [2.1, 0]], 'face.blush': .35 }, fx: [{ t: 'check', x: 34, y: -62, fade: 2.2 }, SP(5, { sp: 1.3, r: 34 })] };
C.heart = { dur: 2.8, tracks: {
  'arms.rot': [[0, 0], [.4, -168, 'out'], [2.3, -168], [2.7, 0]], 'arms.dx': [[0, 0], [.4, -2.4, 'out'], [2.3, -2.4], [2.7, 0]], 'hands.rot': [[0, 0], [.4, -30], [2.3, -30], [2.7, 0]],
  'root.dy': W(-.25, 1.6, { abs: 1, win: [.4, 2.4] }), 'face.shape': 'happy', 'face.blush': [[0, .2], [.5, .8], [2.3, .8], [2.8, .2]], 'face.smile': .8 },
  fx: [{ t: 'heartpop', fade: 2.8 }, { t: 'rise', g: ['♥'], n: 5, x0: -30, dx: 15, sw: 5, sx: 3, y0: -36, ry: 46, sz: 7, szv: 3, mod: 2, sp: .6, sep: .2, cols: ['#ff7a9c', 'c'] }] };
C.point = { dur: 1.9, tracks: {
  'armR.rot': [[0, 0], [.25, -84, 'out'], [1.6, -84], [1.9, 0]], 'handR.rot': W(-14, 4, { win: [.3, 1.6] }), 'root.yaw': [[0, 0], [.3, -.45], [1.6, -.45], [1.9, 0]],
  'face.lookX': [[0, 0], [.2, 1], [1.7, 1], [1.9, 0]], 'face.brow': .3, 'face.smile': .4 }, fx: [{ t: 'mark', text: '!', col: '#f5c542' }] };
C.salute = { dur: 1.7, tracks: {
  'armR.rot': [[0, 0], [.25, 148, 'out'], [1.4, 148], [1.7, 0]], 'armR.dx': [[0, 0], [.25, -.4], [1.4, -.4], [1.7, 0]], 'handR.rot': [[0, 0], [.3, 12], [1.4, 12], [1.7, 0]], 'body.sy': [[0, 0], [.25, .04], [1.4, .04], [1.7, 0]],
  'face.brow': [[0, 0], [.3, .6], [1.4, .6], [1.7, 0]], 'face.smile': .5 }, fx: [SP(4, { sp: 1.3, r: 30 })] };

/* ---------- emociones ---------- */
C.happy = { dur: 2.2, mode: 'happy', tracks: {
  'root.dy': W(-2.6, 1.27, { abs: 1, decay: .8 }), 'root.yaw': W(.5, 1.43, { decay: 1 }), 'body.sy': W(.04, 2.5, { decay: .8 }), 'arms.rot': W(20, 2.5, { o: 150, decay: .4 }), 'hands.rot': W(18, 5, { decay: .5 }),
  'face.shape': 'happy', 'face.mouth': 'grin', 'face.mopen': .5, 'face.blush': [[0, .2], [.3, .6], [1.6, .5], [2.2, .2]] },
  fx: [{ t: 'rise', g: ['✦', '♥', '♥'], n: 6, x0: -32, dx: 13, sw: 5, sx: 4, y0: -30, ry: 52, sz: 8, szv: 2.5, mod: 3, sp: .8, sep: .17, cols: ['c', '#ff7a9c'], fade: 2.2 }, SP(8, { sp: 1.4, r: 38 })] };
C.angry = { dur: 2.4, mode: 'angry', tracks: {
  'root.yaw': W(.4, 5.7, { decay: .8 }), 'body.sx': W(.03, 6.4, { decay: .8 }), 'face.brow': [[0, 0], [.15, 1], [2, 1], [2.4, 0]], 'face.browTilt': 1, 'face.smile': -.8, 'face.lid': .35, 'face.lookY': .6,
  'arms.rot': [[0, 0], [.2, 24, 'out'], [2, 24], [2.4, 0]], 'hands.rot': [[0, 0], [.2, -20], [2, -20], [2.4, 0]], 'root.dy': W(-.2, 3, { abs: 1, win: [.2, 1.6] }) },
  fx: [{ t: 'vein', fade: 2.4 }, { t: 'steam', fade: 2.4 }] };
C.blush = { dur: 3.4, mode: 'blush', tracks: {
  'root.yaw': [[0, 0], [.2, .3, 'out'], [3, .3], [3.4, 0]], 'arms.rot': [[0, 0], [.3, -86, 'out'], [3, -86], [3.4, 0]], 'arms.dx': [[0, 0], [.3, -1.5], [3, -1.5], [3.4, 0]],
  'hands.rot': W(8, 2, { win: [.3, 3] }), 'face.blush': [[0, .2], [.25, .95], [2.8, .95], [3.4, .2]], 'face.lookX': [[0, 0], [.2, 1], [3, 1], [3.4, 0]],
  'root.dy': W(-.2, .8, { abs: 1, win: [0, 3.4] }), 'face.smile': .6, 'face.lid': .2, 'ears.rot': [[0, 0], [.3, -6], [3, -6], [3.4, 0]] },
  fx: [{ t: 'rise', g: ['♥'], n: 4, x0: -26, dx: 17, sw: 4, sx: 3, y0: -34, ry: 40, sz: 7, szv: 3, mod: 2, sp: .55, sep: .25, cols: ['#ff7a9c'], a: .85 }, SP(3, { sp: .6, r: 34, col: '#ffc2d0' })] };
C.strong = { dur: 3.2, mode: 'strong', tracks: {
  'root.sx': [[0, 0], [.2, .1, 'back'], [2.6, .1], [3.2, 0]], 'root.sy': [[0, 0], [.2, .1, 'back'], [2.6, .1], [3.2, 0]], 'root.dy': W(-.9, .8, { abs: 1, win: [.2, 3] }),
  'arms.rot': [[0, 0], [.25, 96, 'back'], [2.8, 96], [3.2, 0]], 'hands.rot': [[0, 0], [.3, 85, 'back'], [2.8, 85], [3.2, 0]], 'face.brow': [[0, 0], [.2, 1], [2.8, 1], [3.2, 0]], 'face.browTilt': .9,
  'face.mouth': 'grin', 'face.mopen': .2 }, fx: [{ t: 'burst', fade: 3.2 }, SP(5, { sp: 1.5, r: 36, col: '#ffd25e' })] };
C.rich = { dur: 5.8, mode: 'rich', tracks: {
  'root.dy': W(-2.4, 1.03, { abs: 1, win: [0, 5.4] }), 'root.yaw': W(.55, .48), 'arms.rot': W(16, 2, { o: 150 }), 'hands.rot': W(16, 4), 'face.shape': '$', 'face.mouth': 'grin', 'face.mopen': .6 },
  fx: [{ t: 'rain', fade: 5.8 }, SP(6, { sp: 1.3, r: 40, col: '#ffe08a' })] };
C.huff = { dur: 3.4, mode: 'huff', tracks: {
  'root.yaw': [[0, 0], [.25, -.9, 'out'], [2.9, -.9], [3.4, 0]], 'face.lookX': [[0, 0], [.25, -1], [2.9, -1], [3.4, 0]], 'body.sx': [[0, 0], [.3, .07, 'out'], [2.9, .07], [3.4, 0]],
  'arms.rot': [[0, 0], [.3, -84, 'out'], [2.9, -84], [3.4, 0]], 'arms.dx': [[0, 0], [.3, -2.1], [2.9, -2.1], [3.4, 0]],
  'face.blush': [[0, .2], [.3, .6], [2.9, .6], [3.4, .2]], 'face.smile': -.7, 'face.brow': [[0, 0], [.3, 1], [2.9, 1], [3.4, 0]], 'face.browTilt': .6, 'root.dy': W(-.3, 1.1, { abs: 1, win: [0, 1.1] }) },
  fx: [{ t: 'bubble', text: '¡Humpf!', fade: 3.4 }, { t: 'puff', fade: 3.4 }] };
C.party = { dur: 2.6, mode: 'party', tracks: {
  'root.dy': W(-2.7, 1.1, { abs: 1, decay: .45 }), 'root.yaw': W(.9, 1.43, { decay: .4 }), 'arms.rot': W(16, 2.2, { o: 150 }), 'hands.rot': W(18, 4.4), 'face.shape': 'happy', 'face.mouth': 'grin', 'face.mopen': .7 },
  fx: [{ t: 'paper', fade: 2.6 }, { t: 'confetti', fade: 2.6 }, { t: 'rise', g: ['♪', '♫'], n: 3, x0: -30, dx: 30, y0: -50, ry: 40, sz: 10, sp: .6, cols: ['c', '#f2eee7'] }] };
C.scared = { dur: 1.4, mode: 'scared', tracks: {
  'root.yaw': W(.8, 4.8, { decay: 2.2 }), 'body.sy': [[0, 0], [.1, -.1, 'out'], [.9, -.05], [1.4, 0]], 'face.eyeS': [[0, 0], [.08, .35], [1.1, .3], [1.4, 0]], 'face.pupil': -.45,
  'face.brow': [[0, 0], [.1, 1], [1.1, 1], [1.4, 0]], 'face.browTilt': -.8, 'face.browY': -.35, 'face.mouth': 'o', 'face.mopen': .7,
  'ears.rot': [[0, 0], [.1, 22], [1.1, 22], [1.4, 0]], 'arms.rot': [[0, 0], [.1, -96, 'out'], [1.1, -96], [1.4, 0]], 'arms.dx': [[0, 0], [.1, -1.5], [1.1, -1.5], [1.4, 0]], 'hands.rot': W(10, 12, { decay: 1.5 }) },
  fx: [{ t: 'mark', text: '!' }, { t: 'drops', n: 3 }] };
C.surprised = { dur: 1.5, tracks: {
  'body.sy': [[0, 0], [.08, .15, 'out'], [.35, -.05], [.6, .04], [.9, 0]], 'root.dy': [[0, 0], [.1, -.9, 'out'], [.35, 0, 'in'], [1.5, 0]], 'arms.rot': [[0, 0], [.1, 128, 'out'], [1.2, 128], [1.5, 0]], 'hands.rot': W(16, 8, { win: [.1, 1.3] }),
  'face.eyeS': [[0, 0], [.08, .3], [1.2, .3], [1.5, 0]], 'face.pupil': -.35, 'face.brow': [[0, 0], [.1, .9], [1.2, .9], [1.5, 0]], 'face.browY': -.45,
  'face.mouth': 'o', 'face.mopen': .6, 'ears.rot': [[0, 0], [.1, 18], [1.2, 18], [1.5, 0]] }, fx: [{ t: 'lines', fade: 1.5 }, { t: 'mark', text: '!' }] };
C.sad = { dur: 3.5, tracks: {
  'body.dy': [[0, 0], [.5, .35], [3, .35], [3.5, 0]], 'body.sy': -.05, 'face.lid': .5, 'face.lookY': .8, 'face.brow': [[0, 0], [.4, 1], [3.1, 1], [3.5, 0]], 'face.browTilt': -.9,
  'face.smile': -.9, 'ears.rot': [[0, 0], [.5, 20], [3, 20], [3.5, 0]], 'root.rot': [[0, 0], [.5, 3], [3, 3], [3.5, 0]],
  'armL.rot': [[0, 0], [.6, -108, 'out'], [3, -108], [3.5, 0]], 'armL.dx': [[0, 0], [.6, 1.4], [3, 1.4], [3.5, 0]], 'handL.rot': W(18, 3, { win: [.8, 3] }) },
  fx: [{ t: 'tear' }, { t: 'cloud' }] };
C.error = { dur: 2, mode: 'error', tracks: {
  'body.dx': W(.18, 12, { decay: 1.4 }), 'face.shape': 'chev', 'face.smile': -.7, 'face.brow': 1, 'face.browTilt': -.8, 'ears.rot': 16, 'root.rot': [[0, 0], [.3, 4], [1.7, 4], [2, 0]],
  'armR.rot': [[0, 0], [.35, 128, 'out'], [1.7, 128], [2, 0]], 'armR.dx': [[0, 0], [.35, -1.7], [1.7, -1.7], [2, 0]] },
  fx: [{ t: 'zig' }, { t: 'puff', x: 26, fade: 2 }, { t: 'mark', text: '✕', col: '#ef6b6b' }, { t: 'drops', n: 2 }] };

/* categorías para el laboratorio y para quien elija por tipo */
['idle', 'work', 'type', 'think', 'sleep', 'walk', 'dance', 'dizzy'].forEach(function (k) { C[k].cat = 'estado'; });
['hop', 'yawn', 'lookR', 'lookL', 'spin', 'wake', 'stretch', 'scratch', 'wave', 'nod', 'no', 'shrug', 'clap', 'thumbs', 'heart', 'point', 'salute', 'typing'].forEach(function (k) { C[k].cat = 'gesto'; });
['happy', 'angry', 'blush', 'strong', 'rich', 'huff', 'party', 'scared', 'surprised', 'sad', 'error'].forEach(function (k) { C[k].cat = 'emocion'; });
Crew.states.dance = { clip: 'dance' }; Crew.states.dance.sacc = false;
Crew.states.idle.at = [[0, 'wake'], [2.2, 'hop'], [4.6, 'wave'], [6.9, 'lookR'], [8.9, 'stretch'], [11, 'lookL'], [12.6, 'scratch'], [14.6, 'spin'], [17.3, 'yawn']];
})(window.Crew);
