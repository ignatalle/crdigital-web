// Prototipo 1: la app de ejemplo cambia según el rubro y funciona al tocarla. Sin librerías.
(function () {
  'use strict';
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, $ = function (i) { return document.getElementById(i); };
  // nombre, color, fondo, tinta, productos [nombre, precio, stock, aviso cuando quedan]
  var R = {
    ferreteria: ['ferretería', '#2563EB', '#E8EFFD', '#10203F', [['Tornillos, caja x100', 6900, 14, 12], ['Pintura látex 10 L', 58500, 6, 4], ['Cinta métrica 5 m', 9800, 21, 5]], [44, 58, 52, 66, 81, 95, 40]],
    almacen: ['almacén', '#0B7A4B', '#E4F4EB', '#0C2A1D', [['Yerba 1 kg', 5400, 9, 7], ['Aceite 1,5 L', 4300, 18, 6], ['Fideos 500 g', 1650, 34, 10]], [60, 55, 62, 70, 88, 97, 46]],
    ropa: ['tienda de ropa', '#B0246F', '#FCEAF3', '#35102A', [['Remera básica, M', 14900, 5, 4], ['Jean recto, 40', 46800, 8, 3], ['Vestido lino, S', 39500, 3, 2]], [30, 34, 48, 52, 86, 98, 42]],
    estacion: ['estación de servicio', '#C2410C', '#FDEEE4', '#371508', [['Súper, 40 litros', 82000, 11, 9], ['Lubricante 4 L', 39900, 7, 4], ['Café y dos medialunas', 5800, 26, 6]], [72, 70, 74, 76, 92, 85, 60]],
    taller: ['taller', '#6D3FD1', '#F0EBFC', '#20133F', [['Cambio de aceite', 64000, 8, 6], ['Pastillas de freno', 52500, 5, 3], ['Alineación y balanceo', 38000, 12, 4]], [55, 63, 60, 68, 90, 74, 20]]
  };
  var DIA = ['Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom', 'Hoy'], actual = 'ferreteria', st = {}, visto = { t: 0 };
  var $$ = function (n) { return '$ ' + Math.round(n).toLocaleString('es-AR'); };
  Object.keys(R).forEach(function (k) { var u = R[k][4]; st[k] = { total: u[0][1] * 4 + u[1][1] * 2 + u[2][1] * 5, n: 311, s: u.map(function (p) { return p[2]; }) }; });

  function contar(el, de, a) {
    if (quieto || de === a) { el.textContent = $$(a); return; }
    var t0 = performance.now(), id = el._id = (el._id || 0) + 1;
    (function paso(t) { if (el._id !== id) return; var k = Math.max(0, Math.min(1, (t - t0) / 650)); k = 1 - Math.pow(1 - k, 3); el.textContent = $$(de + (a - de) * k); if (k < 1) requestAnimationFrame(paso); })(t0);
  }
  function pintar() {
    var r = R[actual], s = st[actual], b = $('barras').children, li = $('prods').children;
    contar($('total'), visto.t, s.total); visto.t = s.total;
    r[5].forEach(function (h, i) { b[i].firstChild.style.setProperty('--h', i === 6 ? Math.min(100, h + (s.n - 311) * 6) : h); });
    r[4].forEach(function (p, i) {
      var q = s.s[i], m = li[i].querySelector('small'), poco = q <= p[3];
      m.textContent = q === 0 ? 'Sin stock' : poco ? 'Quedan ' + q + ', conviene pedir' : $$(p[1]) + ', quedan ' + q;
      m.className = poco ? 'poco' : ''; li[i].querySelector('button').disabled = q === 0;
    });
    $('s1').textContent = $$(s.total); $('s2').textContent = s.s[1] ? 'Quedan ' + s.s[1] : 'Sin stock'; $('s3').textContent = s.n + ' ventas';
    $('cargar').disabled = s.s[1] === 0; $('cargar').textContent = s.s[1] ? 'Cargar venta' : 'Sin stock';
  }
  function vender(i) { var s = st[actual]; if (!s.s[i]) return; s.s[i]--; s.n++; s.total += R[actual][4][i][1]; pintar(); }
  function elegir(k) {
    actual = k; var r = R[k], e = document.body.style;
    e.setProperty('--c', r[1]); e.setProperty('--f', r[2]); e.setProperty('--t', r[3]);
    document.querySelector('meta[name=theme-color]').content = r[2];
    [].forEach.call(document.querySelectorAll('[data-r]'), function (b) { b.setAttribute('aria-pressed', b.dataset.r === k); });
    $('nom').textContent = 'Tu ' + r[0]; $('fh').textContent = '¿Armamos la de tu ' + r[0] + '?'; $('ev').textContent = r[4][1][0];
    $('prods').innerHTML = r[4].map(function (p, i) { return '<li><b>' + p[0] + '</b><small></small><button type="button" data-i="' + i + '" aria-label="Vender ' + p[0] + '">Vender</button></li>'; }).join('');
    var t = 'Hola Ignacio, vi tu web. Tengo ' + (k === 'almacen' || k === 'taller' ? 'un ' : 'una ') + r[0] + ' y quiero una app a medida. ¿Cómo empezamos?';
    [].forEach.call(document.querySelectorAll('[data-wa]'), function (a) { a.href = 'https://wa.me/5492622650502?text=' + encodeURIComponent(t); });
    pintar();
  }
  function lineas() { // une la carga con las tres salidas
    var red = $('red'), o = red.getBoundingClientRect(), a = red.querySelector('.ent').getBoundingClientRect(), d = '';
    [].forEach.call(red.querySelectorAll('.sal'), function (s) {
      var b = s.getBoundingClientRect(), x1 = a.right - o.left, y1 = a.top + a.height / 2 - o.top, x2 = b.left - o.left, y2 = b.top + b.height / 2 - o.top, m = (x1 + x2) / 2;
      var p = 'M' + x1 + ' ' + y1 + 'C' + m + ' ' + y1 + ' ' + m + ' ' + y2 + ' ' + x2 + ' ' + y2; d += '<path d="' + p + '"/><path class="p" d="' + p + '"/>';
    });
    red.querySelector('svg').innerHTML = d;
  }
  $('barras').innerHTML = DIA.map(function (x) { return '<div><i style="--h:0"></i>' + x + '</div>'; }).join('');
  [].forEach.call(document.querySelectorAll('[data-r]'), function (b) { b.addEventListener('click', function () { elegir(b.dataset.r); }); });
  $('prods').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) vender(+b.dataset.i); });
  $('cargar').addEventListener('click', function () {
    var red = $('red'); red.classList.remove('va'); void red.offsetWidth; red.classList.add('va');
    setTimeout(function () { vender(1); red.classList.add('llega'); setTimeout(function () { red.classList.remove('llega'); }, 600); }, quieto ? 0 : 650);
  });
  elegir('ferreteria'); lineas(); addEventListener('resize', lineas); if (document.fonts) document.fonts.ready.then(lineas);
})();
