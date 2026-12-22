// Prototipo 2: el desplazamiento mueve la hora, el cielo y el sol. Sin librerías.
(function () {
  'use strict';
  var M = [].slice.call(document.querySelectorAll('.m')), dig = document.querySelectorAll('#reloj span:not(.d)'), raiz = document.documentElement.style;
  var astro = document.getElementById('astro'), est = document.getElementById('estrellas'), casa = document.querySelector('.casa');
  // hora, cielo arriba, cielo abajo, astro. El texto pasa a blanco de 18:10 en adelante.
  var C = [[7, '#B5CFEC', '#FBE0CC', '#FFF1D2'], [9, '#A9CDF0', '#E8F2FA', '#FFF6DC'], [13, '#8FC2F0', '#DCEDFB', '#FFFBEA'], [16.5, '#9CC4E8', '#FBE6C6', '#FFEFC2'], [17.6, '#A9BEDD', '#F9CFA6', '#FFDDA0'], [18.4, '#3A3468', '#A34A44', '#FFB27A'], [19.2, '#29275A', '#8A3D4C', '#FF9C6B'], [21, '#0F1838', '#2B2A58', '#F2F1E8'], [22.5, '#080E24', '#16204A', '#F6F4EA']];
  var rgb = function (h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); };
  C = C.map(function (c) { return [c[0], rgb(c[1]), rgb(c[2]), rgb(c[3])]; });
  var mez = function (a, b, k) { return a.map(function (v, i) { return Math.round(v + (b[i] - v) * k); }).join(','); };
  var W, H, pts, fin, pedido = false;
  function medir() {
    W = innerWidth; H = innerHeight;
    var y = scrollY, c = function (e) { var r = e.getBoundingClientRect(); return r.top + y + r.height / 2; };
    pts = [[H / 2, 7]].concat(M.map(function (m) { return [c(m), +m.dataset.h]; }), [[c(casa), 22.5]]); fin = c(casa);
    var d = Math.min(devicePixelRatio || 1, 2), x = est.getContext('2d'), s = 11, i; est.width = W * d; est.height = est.clientHeight * d; x.scale(d, d); x.fillStyle = '#fff';
    var az = function () { s = s * 16807 % 2147483647; return s / 2147483647; };
    for (i = 0; i < W * H / 9000; i++) { x.globalAlpha = 0.25 + az() * 0.6; x.beginPath(); x.arc(az() * W, az() * est.clientHeight * 0.85, 0.5 + az() * 0.9, 0, 6.3); x.fill(); }
  }
  function ver() {
    pedido = false;
    var p = scrollY + H / 2, i = 0, h, k, a, b; while (i < pts.length - 2 && p > pts[i + 1][0]) i++;
    k = Math.max(0, Math.min(1, (p - pts[i][0]) / (pts[i + 1][0] - pts[i][0])));
    k = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; // la hora se detiene en cada momento
    h = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k;
    var min = Math.round(h * 60 / 5) * 5, t = ('0' + Math.floor(min / 60)).slice(-2) + ('0' + min % 60).slice(-2);
    for (i = 0; i < 4; i++) if (dig[i].textContent !== t[i]) dig[i].textContent = t[i];
    for (i = 0; i < C.length - 2 && h > C[i + 1][0]; i++);
    a = C[i]; b = C[i + 1]; k = Math.max(0, Math.min(1, (h - a[0]) / (b[0] - a[0])));
    raiz.setProperty('--a', 'rgb(' + mez(a[1], b[1], k) + ')'); raiz.setProperty('--b', 'rgb(' + mez(a[2], b[2], k) + ')'); raiz.setProperty('--s', 'rgb(' + mez(a[3], b[3], k) + ')');
    raiz.setProperty('--h', 'rgba(' + mez(a[3], b[3], k) + ',' + (h > 20 ? 0.22 : 0.6) + ')');
    document.body.classList.toggle('noche', h > 18.1);
    est.style.opacity = Math.max(0, Math.min(1, (h - 19.4) / 1.6));
    // el sol sale abajo a la izquierda y baja a la derecha; la luna aparece arriba, donde no hay texto, y se va antes de lo que sigue
    var g = astro.offsetWidth, luna = h > 20, chico = W <= 860, u = luna ? Math.min(1, (h - 20) / 1.5) : (h - 6.2) / 13.6, x, y;
    if (luna) { x = W * (chico ? 0.86 : 0.33); y = H * 0.05 + (1 - u) * 60 + g / 4; }
    else { x = W * (0.02 + 0.92 * u); y = H * (1.0 - 0.94 * Math.sin(Math.PI * Math.max(0, Math.min(1, u)))) + (u > 0.9 ? (u - 0.9) * H * 2 : 0); }
    astro.style.opacity = luna ? u * Math.max(0, Math.min(1, 1 - (p - fin - H * 0.12) / (H * 0.3))) : Math.max(0, Math.min(1, (20 - h) / 0.5));
    astro.style.transform = 'translate3d(' + (x - g / 2) + 'px,' + (y - g / 4) + 'px,0)';
    // en el celular el texto se desvanece antes de llegar al reloj
    M.forEach(function (m) { m.style.opacity = chico ? Math.max(0, Math.min(1, (m.firstElementChild.getBoundingClientRect().top - 90) / 60)) : ''; });
  }
  var io = new IntersectionObserver(function (e) { e.forEach(function (x) { if (x.isIntersecting) x.target.classList.add('ya'); }); }, { threshold: 0.45 });
  M.forEach(function (m) { io.observe(m); });
  addEventListener('scroll', function () { if (!pedido) { pedido = true; requestAnimationFrame(ver); } }, { passive: true });
  addEventListener('resize', function () { medir(); ver(); }); medir(); ver();
  if (document.fonts) document.fonts.ready.then(function () { medir(); ver(); });
})();
