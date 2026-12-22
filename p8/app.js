// Opción 8: una sola línea recorre la página. Arranca enredada y termina clara.
(function () {
  'use strict';
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, svg = document.getElementById('linea'), pa = svg.querySelector('path'), ci = svg.querySelector('circle'), main = document.querySelector('main'), L = 0, tabla = [], nudo = 0, act = 0, meta = 0, corre = false;
  var G = [0.3, 0.42, 0.34, 0.5, 0.46, 0.62, 0.55, 0.74, 0.7, 0.92];
  function caja(id) { var a = document.getElementById(id).getBoundingClientRect(), m = main.getBoundingClientRect(); return { x: a.left - m.left, y: a.top - m.top, w: a.width, h: a.height }; }
  function rr(b, r) { // contorno del celular, empieza y termina arriba al medio
    var x = b.x, y = b.y, w = b.w, h = b.h, k = x + w / 2; return 'L' + (x + w - r) + ' ' + y + 'Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + r) + 'L' + (x + w) + ' ' + (y + h - r) + 'Q' + (x + w) + ' ' + (y + h) + ' ' + (x + w - r) + ' ' + (y + h) + 'L' + (x + r) + ' ' + (y + h) + 'Q' + x + ' ' + (y + h) + ' ' + x + ' ' + (y + h - r) + 'L' + x + ' ' + (y + r) + 'Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + 'L' + k + ' ' + y;
  }
  var baja = function (x1, y1, x2, y2) { var m = (y1 + y2) / 2; return 'C' + x1 + ' ' + m + ' ' + x2 + ' ' + m + ' ' + x2 + ' ' + y2; };
  function armar() {
    var W = main.clientWidth, H = main.scrollHeight, n = caja('nudo'), g = caja('graf'), t1 = caja('tel1'), t2 = caja('tel2'), p = caja('pas'), f = caja('cier'), d, i, s = 11, chico = W <= 820;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.style.height = H + 'px';
    var az = function () { s = s * 16807 % 2147483647; return s / 2147483647; }, cx = n.x + n.w / 2, cy = n.y + n.h / 2, P = [], a = 0;
    for (i = 0; i < 26; i++) { a += 1.9 + az() * 1.6; var r = 0.35 + az() * 0.65; P.push([cx + Math.cos(a) * n.w * 0.46 * r, cy + Math.sin(a) * n.h * 0.46 * r]); }
    d = 'M' + P[0]; for (i = 1; i < P.length - 1; i++) d += 'Q' + P[i] + ' ' + (P[i][0] + P[i + 1][0]) / 2 + ' ' + (P[i][1] + P[i + 1][1]) / 2; // el enredo
    var fx = (P[24][0] + P[25][0]) / 2, fy = (P[24][1] + P[25][1]) / 2, q = G.map(function (v, i) { return [g.x + g.w * i / 9, g.y + g.h * (1 - v)]; });
    pa.setAttribute('d', d); nudo = pa.getTotalLength();
    var bx = W - (chico ? 10 : 34); d += 'Q' + P[25] + ' ' + bx + ' ' + (n.y + n.h + 20); // baja por el borde, lejos del texto
    d += 'L' + bx + ' ' + (g.y - 70) + 'C' + bx + ' ' + (g.y + 40) + ' ' + (g.x - 10 - (chico ? 0 : 60)) + ' ' + (g.y - 60) + ' ' + q[0];
    for (i = 1; i < q.length; i++) { var m = (q[i - 1][0] + q[i][0]) / 2; d += 'C' + m + ' ' + q[i - 1][1] + ' ' + m + ' ' + q[i][1] + ' ' + q[i]; }
        var u = q[9], k1 = t1.x + t1.w / 2, k2 = t2.x + t2.w / 2;
    d += 'C' + (u[0] + 26) + ' ' + (u[1] - 20) + ' ' + bx + ' ' + (u[1] + 40) + ' ' + bx + ' ' + (g.y + g.h + 60);
    if (chico) d += 'L' + bx + ' ' + (t1.y - 60) + 'Q' + bx + ' ' + t1.y + ' ' + k1 + ' ' + t1.y; else d += baja(bx, g.y + g.h + 60, k1, t1.y);
    d += rr(t1, 40);
    var by = t1.y + t1.h; // vuelve a salir por abajo
    d += 'M' + k1 + ' ' + by; d += chico ? 'L' + k1 + ' ' + t2.y : baja(k1, by, k2, t2.y);
    if (chico) { d = d.slice(0, d.lastIndexOf('M')) + 'M' + k1 + ' ' + by + 'C' + k1 + ' ' + (by + 60) + ' ' + bx + ' ' + (by + 20) + ' ' + bx + ' ' + (by + 90) + 'L' + bx + ' ' + (t2.y - 60) + 'Q' + bx + ' ' + t2.y + ' ' + k2 + ' ' + t2.y; }
    d += rr(t2, 40); by = t2.y + t2.h; var px = chico ? p.x - 28 : W / 2; d += 'M' + k2 + ' ' + by + (chico ? 'C' + k2 + ' ' + (by + 50) + ' 10 ' + (by + 10) + ' 10 ' + (by + 80) + 'L10 ' + (p.y - 50) + 'Q10 ' + (p.y - 25) + ' ' + px + ' ' + (p.y - 5) : baja(k2, by, px, p.y - 30)) + 'L' + px + ' ' + (p.y + p.h);
    var lx = chico ? 10 : Math.max(16, W / 2 - 530), R = Math.min(f.w, W - 24) / 2, ex = f.x + f.w / 2, ey = f.y + f.h / 2, ry = f.h / 2;
    d += baja(px, p.y + p.h, lx, p.y + p.h + 130) + 'L' + lx + ' ' + (f.y - 40) + 'Q' + lx + ' ' + ey + ' ' + (ex - R) + ' ' + ey + 'A' + R + ' ' + ry + ' 0 1 1 ' + (ex + R) + ' ' + ey + 'A' + R + ' ' + ry + ' 0 1 1 ' + (ex - R + 6) + ' ' + (ey + 8);
    pa.setAttribute('d', d); L = pa.getTotalLength(); pa.style.strokeDasharray = L + ' ' + L; tabla = []; var N = 900, mx = 0;
    for (i = 0; i <= N; i++) { mx = Math.max(mx, pa.getPointAtLength(L * i / N).y); tabla.push(mx); }
    seguir(); if (quieto) act = L; else if (!act) act = 0; pintar();
  }
  function seguir() { var y = scrollY - main.offsetTop + innerHeight * 0.72, i = 0, fin = scrollY + innerHeight > document.documentElement.scrollHeight - 60; while (i < tabla.length - 1 && tabla[i] < y) i++; meta = quieto || fin ? L : Math.max(nudo, L * i / (tabla.length - 1)); }
  function pintar() {
    pa.style.strokeDashoffset = L - act; var p = pa.getPointAtLength(act); ci.setAttribute('cx', p.x); ci.setAttribute('cy', p.y);
    var g = caja('graf'), k = p.y > g.y + g.h + 40 ? 1 : p.y < g.y - 5 ? 0 : Math.max(0, Math.min(1, (p.x - g.x) / g.w)); if (act >= meta - 2 && p.y > g.y + g.h) k = 1;
    document.getElementById('num').textContent = '$ ' + (Math.round(4860 * k) * 1000).toLocaleString('es-AR');
  }
  function bucle() { var dif = meta - act; if (Math.abs(dif) < 1) { act = meta; pintar(); corre = false; return; } act += dif * 0.055 + Math.sign(dif) * 1.5; if ((meta - act) * dif < 0) act = meta; pintar(); requestAnimationFrame(bucle); }
  function ir() { seguir(); if (!corre && !quieto) { corre = true; requestAnimationFrame(bucle); } }
  [].forEach.call(document.querySelectorAll('.op'), function (o) { var B = o.children, I = document.querySelectorAll('#' + o.dataset.op + ' img'); [].forEach.call(B, function (b, i) { b.addEventListener('click', function () { [].forEach.call(B, function (x, j) { x.setAttribute('aria-pressed', i === j); I[j].classList.toggle('on', i === j); }); }); }); });
  armar(); ir(); addEventListener('scroll', ir, { passive: true });
  var alto = main.scrollHeight; new ResizeObserver(function () { if (Math.abs(main.scrollHeight - alto) < 2 && +svg.getAttribute('viewBox').split(' ')[2] === main.clientWidth) return; alto = main.scrollHeight; armar(); ir(); }).observe(main);
  if (document.fonts) document.fonts.ready.then(function () { armar(); ir(); });
})();
