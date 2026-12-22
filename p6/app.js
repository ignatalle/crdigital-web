// Opción 6: un comercio en miniatura, dibujado en canvas (vista isométrica), que vende solo.
(function () {
  'use strict';
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, $ = function (i) { return document.getElementById(i); }, cv = $('esc'), c, W, H, S, OX, OY;
  // nombre para el mensaje, acento, fondo, piso, colores de los productos, precios
  var R = {
    ropa: ['una tienda de ropa', '#F2643D', '#FBE3D6', '#F4C9B4', ['#8E2C55', '#F2A7BE', '#3E6FB0', '#F6D36B'], [14900, 28900, 39500, 42900]],
    almacen: ['un almacén', '#2FA36B', '#DDF1E3', '#B9DFC6', ['#E8503A', '#F3B632', '#2F7DC4', '#F7F3E8'], [5400, 4300, 9800, 12600]],
    ferreteria: ['una ferretería', '#3D8BF2', '#DCE9FB', '#B7CFEF', ['#C94B33', '#8792A3', '#F0B429', '#3B4A63'], [6900, 58500, 9800, 24300]],
    cafe: ['una cafetería', '#E3A21A', '#F8EBCB', '#E6CF9A', ['#6B3F2A', '#C98B5A', '#F3E1C6', '#B3412E'], [5800, 7200, 9400, 11800]]
  }, k = 'ropa', r = R.ropa, total, ventas, stock, gente, flota, repone, prox;
  var T = 7; // el local mide 7 x 7
  var pesos = function (n) { return '$ ' + Math.round(n).toLocaleString('es-AR'); };
  var iso = function (x, y, z) { return [OX + (x - y) * S * 0.866, OY + (x + y) * S * 0.5 - z * S]; };
  function tono(h, f) { var n = h[0] === '#' ? parseInt(h.slice(1), 16) : h.match(/\d+/g).reduce(function (a, v) { return a * 256 + +v; }, 0), q = function (v) { return Math.max(0, Math.min(255, Math.round(f > 0 ? v + (255 - v) * f : v * (1 + f)))); }; return 'rgb(' + q(n >> 16) + ',' + q(n >> 8 & 255) + ',' + q(n & 255) + ')'; }
  function cara(p, col) { c.fillStyle = col; c.beginPath(); p.forEach(function (q, i) { i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); c.closePath(); c.fill(); }
  function caja(x, y, z, a, b, h, col) {
    cara([iso(x, y, z + h), iso(x + a, y, z + h), iso(x + a, y + b, z + h), iso(x, y + b, z + h)], tono(col, 0.22));
    cara([iso(x, y + b, z + h), iso(x + a, y + b, z + h), iso(x + a, y + b, z), iso(x, y + b, z)], col);
    cara([iso(x + a, y, z + h), iso(x + a, y + b, z + h), iso(x + a, y + b, z), iso(x + a, y, z)], tono(col, -0.2));
  }
  function sombra(x, y, a) { var p = iso(x, y, 0); c.fillStyle = 'rgba(42,26,58,.16)'; c.beginPath(); c.ellipse(p[0], p[1], S * a, S * a * 0.55, 0, 0, 6.3); c.fill(); }
  function persona(p, t) {
    var anda = p.quieta ? 0 : Math.abs(Math.sin(t / 130 + p.f)) * 0.07, q = iso(p.x, p.y, anda), w = S * 0.25;
    sombra(p.x, p.y, 0.3); c.fillStyle = p.col; c.beginPath(); c.roundRect(q[0] - w, q[1] - S * 0.98, w * 2, S * 0.98, w); c.fill();
    c.fillStyle = p.piel; c.beginPath(); c.arc(q[0], q[1] - S * 1.2, S * 0.23, 0, 6.3); c.fill();
    c.fillStyle = p.pelo; c.beginPath(); c.arc(q[0], q[1] - S * 1.24, S * 0.235, Math.PI, 0); c.fill();
    if (p.lleva) { var b = iso(p.x + 0.3, p.y + 0.1, 0.32 + anda); c.fillStyle = r[1]; c.beginPath(); c.roundRect(b[0] - S * 0.02, b[1] - S * 0.1, S * 0.32, S * 0.36, 3); c.fill(); }
  }
  var EST = [[0.35, 0.9], [0.35, 2.9], [0.35, 4.9]]; // estanterías contra la pared izquierda
  function estante(i) {
    var e = EST[i], n = stock[i], z, j, q = 0; caja(e[0], e[1], 0, 0.8, 1.5, 0.12, '#FFFFFF');
    for (z = 0; z < 3; z++) { for (j = 0; j < 3; j++) if (q++ < n) caja(e[0] + 0.12, e[1] + 0.1 + j * 0.46, 0.16 + z * 0.62, 0.5, 0.36, 0.42, r[4][(i + z + j) % 4]); caja(e[0], e[1], 0.62 + z * 0.62, 0.8, 1.5, 0.08, '#FFFFFF'); }
    if (n <= 2) { var p = iso(e[0] + 0.4, e[1] + 0.75, 2.75 + (quieto ? 0 : Math.sin(performance.now() / 220) * 0.07)); c.fillStyle = '#D8371C'; c.beginPath(); c.arc(p[0], p[1], S * 0.3, 0, 6.3); c.fill(); c.fillStyle = '#fff'; c.font = '700 ' + S * 0.42 + 'px Sora,sans-serif'; c.textAlign = 'center'; c.fillText('!', p[0], p[1] + S * 0.15); }
  }
  function escena(t) {
    c.clearRect(0, 0, W, H);
    cara([iso(-0.3, -0.3, 0), iso(T + 0.3, -0.3, 0), iso(T + 0.3, T + 0.3, 0), iso(-0.3, T + 0.3, 0)].map(function (p) { return [p[0], p[1] + S * 0.5]; }), 'rgba(42,26,58,.13)');
    caja(-0.15, -0.15, -0.3, T + 0.3, T + 0.3, 0.3, r[3]);
    for (var i = 0; i < T; i++) for (var j = 0; j < T; j++) if ((i + j) % 2) cara([iso(i, j, 0), iso(i + 1, j, 0), iso(i + 1, j + 1, 0), iso(i, j + 1, 0)], 'rgba(255,255,255,.3)');
    caja(-0.15, -0.15, 0, 0.15, T + 0.3, 3.1, '#FFFFFF'); caja(0, -0.15, 0, T + 0.15, 0.15, 3.1, tono(r[2], 0.3));
    cara([iso(3.1, 0, 2.5), iso(6.2, 0, 2.5), iso(6.2, 0, 1.2), iso(3.1, 0, 1.2)], tono(r[1], 0.55)); // ventana
    cara([iso(3.1, 0, 2.95), iso(6.2, 0, 2.95), iso(6.2, 0.55, 2.5), iso(3.1, 0.55, 2.5)], r[1]); // toldo
    var L = [[EST[0][0] + EST[0][1] + 1, function () { estante(0); }], [EST[1][0] + EST[1][1] + 1, function () { estante(1); }], [EST[2][0] + EST[2][1] + 1, function () { estante(2); }]];
    L.push([4.6 + 1.7, function () { caja(4.1, 1.4, 0, 2.1, 0.75, 0.95, r[1]); caja(4, 1.3, 0.95, 2.3, 0.95, 0.1, '#FFFFFF'); caja(4.4, 1.5, 1.05, 0.55, 0.4, 0.34, '#2A1A3A'); }]);
    L.push([5.2 + 0.9 - 0.4, function () { persona({ x: 5.3, y: 0.95, f: 0, quieta: 1, col: '#2A1A3A', piel: '#E9B48E', pelo: '#5A2E1C' }, t); }]);
    L.push([5.6 + 5.4, function () { caja(5.2, 5.1, 0, 0.7, 0.7, 0.5, '#FFFFFF'); var p = iso(5.55, 5.45, 0.5); c.fillStyle = '#3E9B5F'; [[0, -0.55, 0.42], [-0.3, -0.25, 0.3], [0.3, -0.25, 0.3]].forEach(function (o) { c.beginPath(); c.arc(p[0] + o[0] * S, p[1] + o[1] * S, o[2] * S, 0, 6.3); c.fill(); }); }]);
    gente.forEach(function (p) { L.push([p.x + p.y, function () { persona(p, t); }]); });
    L.sort(function (a, b) { return a[0] - b[0]; }).forEach(function (x) { x[1](); });
    flota.forEach(function (f) { var p = iso(4.7, 1.7, 1.9 + f.e * 1.5); c.globalAlpha = 1 - f.e * f.e; c.font = '700 ' + S * 0.42 + 'px Sora,sans-serif'; c.textAlign = 'center'; var w = c.measureText(f.t).width + S * 0.5; c.fillStyle = '#2A1A3A'; c.beginPath(); c.roundRect(p[0] - w / 2, p[1] - S * 0.45, w, S * 0.7, S * 0.35); c.fill(); c.fillStyle = '#fff'; c.fillText(f.t, p[0], p[1] + S * 0.05); c.globalAlpha = 1; });
  }
  var PIEL = ['#F0C29E', '#C98B62', '#8A5636', '#E9B48E'], PELO = ['#2B1B14', '#7A4424', '#D9A441', '#40302B'], ROPA = ['#3E6FB0', '#E9C46A', '#6BAA75', '#B65A7A', '#F7F3EE', '#5C5470'], q = 0;
  function entra() { var i = q++ % 3, e = EST[i]; gente.push({ x: 6.6, y: 7.2, f: q, col: ROPA[q % 6], piel: PIEL[q % 4], pelo: PELO[(q * 3) % 4], est: i, paso: 0, ruta: [[6.4, 4.2 + (q % 2) * 0.4], [2, e[1] + 0.8], [4.9, 2.9], [6.5, 3.4], [6.8, 7.4]], espera: 0 }); }
  function hud() {
    $('n').textContent = pesos(total); $('v').textContent = ventas + (ventas === 1 ? ' venta' : ' ventas');
    var m = Math.min.apply(null, stock), a = $('av'); a.classList.toggle('ya', m <= 2 && !repone); a.textContent = repone ? 'Llegó el pedido, stock al día' : m <= 2 ? 'Aviso: un estante se está quedando sin nada' : 'Stock en orden';
  }
  function mover(dt) {
    prox -= dt; if (prox < 0 && gente.length < 4) { entra(); prox = 2300; }
    gente.forEach(function (p) {
      if (p.espera > 0) { p.espera -= dt; p.quieta = 1; if (p.espera <= 0) { if (p.paso === 2 && stock[p.est] > 0) { stock[p.est]--; p.lleva = 1; hud(); } if (p.paso === 3 && p.lleva) { var v = r[5][p.f % 4]; total += v; ventas++; flota.push({ t: '+ ' + pesos(v), e: 0 }); hud(); } } return; }
      p.quieta = 0; var d = p.ruta[p.paso]; if (!d) { p.fin = 1; return; }
      var x = d[0] - p.x, y = d[1] - p.y, l = Math.hypot(x, y), v = dt * 0.0021; if (l < v) { p.x = d[0]; p.y = d[1]; p.paso++; if (p.paso === 2) p.espera = 900; if (p.paso === 3) p.espera = 1000; } else { p.x += x / l * v; p.y += y / l * v; }
    });
    gente = gente.filter(function (p) { return !p.fin; }); flota.forEach(function (f) { f.e += dt / 1500; }); flota = flota.filter(function (f) { return f.e < 1; });
    if (repone > 0) { repone -= dt; if (repone <= 0) { repone = 0; hud(); } }
    if (!repone && Math.min.apply(null, stock) <= 0) { stock = [9, 9, 9]; repone = 2600; hud(); }
  }
  function medir() {
    var b = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); W = b.width; H = b.height; cv.width = W * d; cv.height = H * d; c = cv.getContext('2d'); c.scale(d, d);
    if (innerWidth <= 860) { S = Math.min(W / 13.2, 36); OX = W / 2; OY = S * 3.5; } else { S = Math.min(W / 23, H / 12.2); OX = W * 0.62; OY = H * 0.5 - S * 2.3; }
  }
  function elegir(n) {
    k = n; r = R[n]; total = 184300; ventas = 9; stock = [5, 8, 7]; gente = []; flota = []; repone = 0; prox = 300;
    var e = document.body.style; e.setProperty('--c', r[1]); e.setProperty('--f', r[2]); document.querySelector('meta[name=theme-color]').content = r[2];
    [].forEach.call(document.querySelectorAll('[data-r]'), function (b) { b.setAttribute('aria-pressed', b.dataset.r === n); });
    $('wa6').href = 'https://wa.me/5492622650502?text=' + encodeURIComponent('Hola Ignacio, vi tu web. Tengo ' + r[0] + ' y quiero una app a medida. ¿Cómo empezamos?');
    entra(); gente[0].x = 6.4; gente[0].y = 5; hud(); if (quieto) escena(0);
  }
  [].forEach.call(document.querySelectorAll('[data-r]'), function (b) { b.addEventListener('click', function () { elegir(b.dataset.r); }); });
  var vis = true, ult = 0, corre = false;
  function bucle(t) { if (!vis) { corre = false; return; } var dt = Math.min(60, t - ult); if (dt > 24) { ult = t; mover(dt); escena(t); } requestAnimationFrame(bucle); }
  medir(); elegir('ropa');
  if (!quieto) new IntersectionObserver(function (e) { vis = e[e.length - 1].isIntersecting; if (vis && !corre) { corre = true; requestAnimationFrame(bucle); } }).observe(cv);
  addEventListener('resize', function () { medir(); if (quieto) escena(0); });
})();
