// La app de ejemplo cambia según el rubro y funciona al tocarla. Sin librerías.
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
  var DIA = ['Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom', 'Hoy'], actual = 'ferreteria', eligio = false, tarea = -1, midio = false, st = {}, visto = { t: 0 };
  var TAREAS = [
    ['cerrar la caja', 'La caja se compara sola', 'Ves el efectivo y las transferencias contra lo que vendiste. Si algo no cierra, lo sabés antes de irte.'],
    ['tomar pedidos', 'Cada pedido en un solo lugar', 'Desde que entra hasta que lo entregás. No hay que buscarlo entre los mensajes.'],
    ['anotar lo que me deben', 'Sabés quién te debe y cuánto', 'Anotás cada seña o pago y el saldo de cada cliente queda al día.'],
    ['revisar el stock', 'Te avisa qué reponer', 'Ponés un mínimo por producto y la app te muestra cuáles hay que pedir.']
  ];
  var VISTAS = [
    ['tienda', 'Elige y pide', 'Mira las prendas desde el celular y toca “Lo quiero”.', 'admin', 'Ve qué vendió', 'Ventas, ganancia y pedidos, sin armar nada a la noche.'],
    ['clienta', 'Ve sus pedidos', 'Entra con su cuenta y sabe qué compró y cuánto le falta pagar.', 'ficha', 'Abre su ficha', 'Encuentra a cada clienta con sus compras y su saldo.'],
    ['clienta', 'Sabe cuánto debe', 'Mira su saldo cuando quiere, sin preguntar.', 'caja', 'Ve lo que entró', 'Cada cobro queda anotado en la caja.']
  ];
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
    $('nom').textContent = 'Tu ' + r[0]; $('fh').textContent = '¿Armamos la de tu ' + (eligio ? r[0] : 'negocio') + '?'; $('ev').textContent = r[4][1][0];
    $('prods').innerHTML = r[4].map(function (p, i) { return '<li><b>' + p[0] + '</b><small></small><button type="button" data-i="' + i + '" aria-label="Vender ' + p[0] + '">Vender</button></li>'; }).join('');
    mensajes();
    pintar();
  }
  // Cada botón manda un texto distinto: así se sabe de dónde vino, sin medir a nadie. Solo dice lo que la persona tocó.
  function mensajes() {
    var n = R[actual][0], tengo = eligio ? ' Tengo ' + (actual === 'almacen' || actual === 'taller' ? 'un ' : 'una ') + n + '.' : '';
    var h = horas(), T = {
      arriba: 'Hola Ignacio, vi tu web y quiero consultarte.' + tengo,
      app: 'Hola Ignacio, probé la app de ejemplo de tu web.' + tengo + ' Quiero una así para mi negocio.',
      tarea: 'Hola Ignacio, vi tu web.' + tengo + (tarea < 0 ? ' Quiero una app para mi negocio.' : ' Quiero dejar de ' + TAREAS[tarea][0] + ' a mano.') + (midio ? ' Hoy me lleva unas ' + h + ' horas por mes.' : ''),
      flota: 'Hola Ignacio, estoy mirando tu web y te quiero hacer una consulta.' + tengo,
      fin: 'Hola Ignacio, vi tu web y quiero contarte cómo trabajo.' + tengo + ' ¿Cómo empezamos?'
    };
    [].forEach.call(document.querySelectorAll('[data-wa]'), function (a) { a.href = 'https://wa.me/5492622650502?text=' + encodeURIComponent(T[a.dataset.wa]); });
    $('msj').textContent = T.tarea;
  }
  function horas() { return Math.max(1, Math.round($('min').value * $('dias').value * 52 / 12 / 60)); }
  function medir() {
    var h = horas(), j = Math.round(h / 8), c = $('cuad').children;
    $('vm').textContent = $('min').value; $('vd').textContent = $('dias').value; $('hs').textContent = h;
    $('hd').textContent = (h === 1 ? 'hora' : 'horas') + ' por mes' + (j < 1 ? '' : j === 1 ? ', más o menos una jornada de trabajo' : ', unas ' + j + ' jornadas de trabajo');
    for (var i = 0; i < c.length; i++) c[i].className = i < h ? 'on' : '';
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
  [].forEach.call(document.querySelectorAll('[data-r]'), function (b) { b.addEventListener('click', function () { eligio = true; elegir(b.dataset.r); }); });
  $('prods').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) vender(+b.dataset.i); });
  $('cargar').addEventListener('click', function () {
    var red = $('red'); red.classList.remove('va'); void red.offsetWidth; red.classList.add('va');
    setTimeout(function () { vender(1); red.classList.add('llega'); setTimeout(function () { red.classList.remove('llega'); }, 600); }, quieto ? 0 : 650);
  });
  $('cuad').innerHTML = new Array(65).join('<i></i>');
  $('tareas').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; tarea = +b.dataset.k;
    marcar(this, b); $('resp').innerHTML = '<b>' + TAREAS[tarea][1] + '</b>' + TAREAS[tarea][2]; mensajes();
  });
  ['min', 'dias'].forEach(function (i) { $(i).addEventListener('input', function () { midio = true; medir(); mensajes(); }); });
  function marcar(g, b) { [].forEach.call(g.children, function (x) { x.setAttribute('aria-pressed', x === b); }); }
  elegir('ferreteria'); lineas(); addEventListener('resize', lineas); if (document.fonts) document.fonts.ready.then(lineas);

  // Los dos lados del mostrador: una barra que se arrastra
  var d = $('dos'), m = $('man'), v = 50, tira = false, toco = false;
  function poner(x) { v = Math.max(4, Math.min(96, x)); d.style.setProperty('--p', v + '%'); m.setAttribute('aria-valuenow', Math.round(v)); }
  function donde(e) { var r = d.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; }
  d.addEventListener('pointerdown', function (e) {
    var enBarra = e.target.closest('#bar'); if (e.pointerType !== 'mouse' && !enBarra && !e.target.closest('.tel')) return;
    tira = toco = true; d.setPointerCapture(e.pointerId); if (!enBarra && e.pointerType === 'mouse') poner(donde(e));
  });
  d.addEventListener('pointermove', function (e) { if (tira) poner(donde(e)); });
  ['pointerup', 'pointercancel'].forEach(function (n) { d.addEventListener(n, function () { tira = false; }); });
  d.addEventListener('dragstart', function (e) { e.preventDefault(); });
  m.addEventListener('keydown', function (e) { var p = { ArrowLeft: -5, ArrowRight: 5 }[e.key]; if (p) { toco = true; e.preventDefault(); poner(v + p); } });
  $('pest').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var x = VISTAS[+b.dataset.v]; marcar(this, b);
    $('ic').src = '/img/outfit-' + x[0] + '.webp'; $('tc').textContent = x[1]; $('pc').textContent = x[2];
    $('id').src = '/img/outfit-' + x[3] + '.webp'; $('td').textContent = x[4]; $('pd').textContent = x[5];
  });
  if ('IntersectionObserver' in window) {
    if (!quieto) new IntersectionObserver(function (es, o) { // se mueve sola una vez, para que se entienda
      if (!es[0].isIntersecting) return; o.disconnect(); var t0 = performance.now();
      (function paso(t) { if (toco) return; var k = (t - t0 - 300) / 2400; if (k >= 1) { poner(50); return; } if (k > 0) poner(50 + Math.sin(k * Math.PI * 2) * 20 * (1 - k * .3)); requestAnimationFrame(paso); })(t0);
    }, { threshold: .5 }).observe(d);
    var tapa = {}, ver = new IntersectionObserver(function (es) { // el botón flotante se esconde donde ya hay otro
      es.forEach(function (e) { tapa[e.target.className] = e.isIntersecting; });
      $('flota').classList.toggle('si', !Object.keys(tapa).some(function (k) { return tapa[k]; }));
    });
    ['.hero', '.una', '.sacar', '.tienda', '.fin'].forEach(function (s) { ver.observe(document.querySelector(s)); });
  }
  medir();
})();
