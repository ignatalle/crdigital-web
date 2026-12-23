// La app de ejemplo cambia según el rubro y funciona al tocarla. Sin librerías.
(function () {
  'use strict';
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, $ = function (i) { return document.getElementById(i); };
  // Cada rubro: nombre, color, fondo, tinta, productos [nombre, precio, stock, mínimo], ventas por día,
  // cuentas {solapa, texto, lista [quién, detalle, monto]}, tareas [para el mensaje, botón, título, texto], por qué le sirven los dos casos
  var CAJA = ['cerrar la caja', 'Cerrar la caja', 'La caja se compara sola', 'Ves el efectivo y las transferencias contra lo que vendiste. Si algo no cierra, lo sabés antes de irte.'];
  var R = {
    estacion: { n: 'estación de servicio', c: '#2563EB', f: '#E8EFFD', t: '#10203F', p: [['Súper, 40 litros', 82000, 11, 9], ['Lubricante 4 L', 39900, 7, 4], ['Café y dos medialunas', 5800, 26, 6]], b: [72, 70, 74, 76, 92, 85, 60],
      k: { s: 'Cuentas', x: 'Clientes con cuenta corriente', l: [['Transporte El Alba', '6 cargas este mes', 512000], ['Remisería Centro', '11 cargas este mes', 286000], ['Corralón Díaz', '3 cargas este mes', 174000]] },
      d: [CAJA, ['armar la planilla de ventas', 'Armar la planilla', 'Subís el archivo y se arma solo', 'Con lo que ya exporta tu sistema ves litros, comparativos y proyección del mes.'], ['controlar los tanques', 'Controlar los tanques', 'Sabés cuándo pedir el camión', 'Cuánto queda en cada tanque y para cuántos días alcanza.'], ['anotar las cuentas corrientes', 'Seguir las cuentas', 'Cada cliente con su saldo', 'Cargas, pagos y lo que falta cobrar, por cliente.']] },
    gastronomia: { n: 'local de comidas', el: 1, c: '#B91C1C', f: '#FDECEA', t: '#3A0F0D', p: [['Milanesa con papas', 14500, 12, 9], ['Pizza muzzarella', 13800, 8, 5], ['Gaseosa 1,5 L', 4900, 22, 8]], b: [38, 42, 50, 78, 98, 90, 46],
      k: { s: 'Mesas', x: 'Mesas y pedidos abiertos', l: [['Mesa 4', '2 milanesas, 1 gaseosa', 33900], ['Mesa 7', '1 pizza, 2 gaseosas', 23600], ['Delivery, Ana', '2 pizzas', 27600]] },
      d: [['tomar pedidos', 'Tomar pedidos', 'Mesa, mostrador y delivery juntos', 'Cada pedido queda cargado con su total. No hay que buscarlo en papelitos ni entre los mensajes.'], CAJA, ['calcular qué comprar', 'Calcular qué comprar', 'La lista de compras sale sola', 'Ves qué insumos quedan y cuáles están por debajo del mínimo que pusiste.'], ['calcular cuánto me deja cada plato', 'Costear los platos', 'Sabés cuánto te deja cada plato', 'Cargás los costos una vez. Si sube un ingrediente, ves qué precio conviene revisar.']] },
    ropa: { n: 'tienda de ropa', c: '#B0246F', f: '#FCEAF3', t: '#35102A', p: [['Remera básica, M', 14900, 5, 4], ['Jean recto, 40', 46800, 8, 3], ['Vestido lino, S', 39500, 3, 2]], b: [30, 34, 48, 52, 86, 98, 42],
      k: { s: 'Saldos', x: 'Clientas que te deben', l: [['Lucía', 'Jean recto, dejó seña', 26800], ['Marta', '2 remeras', 29800], ['Sol', 'Vestido, en 2 pagos', 19750]] },
      d: [['anotar quién me debe', 'Anotar quién me debe', 'Cada clienta con su saldo', 'Anotás la seña o el pago y ella ve cuánto le falta desde su celular.'], ['tomar pedidos por WhatsApp', 'Tomar pedidos', 'Los pedidos entran ordenados', 'Tu clienta elige en la tienda y el pedido te llega con talle, color y precio.'], ['revisar talles y colores', 'Revisar los talles', 'Sabés qué talle queda', 'El stock por talle y color baja con cada venta.'], CAJA] },
    ferreteria: { n: 'ferretería', c: '#C2410C', f: '#FDEEE4', t: '#371508', p: [['Tornillos, caja x100', 6900, 14, 12], ['Pintura látex 10 L', 58500, 6, 4], ['Cinta métrica 5 m', 9800, 21, 5]], b: [44, 58, 52, 66, 81, 95, 40],
      k: { s: 'Cuentas', x: 'Clientes con cuenta corriente', l: [['Obra calle Mitre', '4 retiros este mes', 184000], ['Pintor Raúl', '2 retiros este mes', 97500], ['Consorcio Sur', '1 retiro este mes', 42300]] },
      d: [['revisar el stock', 'Revisar el stock', 'Te avisa qué reponer', 'Ponés un mínimo por producto y la app te muestra cuáles hay que pedir.'], ['actualizar los precios', 'Actualizar precios', 'Cambiás muchos precios de una vez', 'Subís la lista del proveedor o aplicás un porcentaje por rubro.'], ['anotar las cuentas corrientes', 'Seguir las cuentas', 'Cada obra con su saldo', 'Qué retiró, cuánto pagó y cuánto falta, por cliente.'], ['armar presupuestos', 'Hacer presupuestos', 'El presupuesto sale con tus precios', 'Lo armás desde el celular y lo mandás por WhatsApp.']] },
    almacen: { n: 'almacén', el: 1, c: '#0B7A4B', f: '#E4F4EB', t: '#0C2A1D', p: [['Yerba 1 kg', 5400, 9, 7], ['Aceite 1,5 L', 4300, 18, 6], ['Fideos 500 g', 1650, 34, 10]], b: [60, 55, 62, 70, 88, 97, 46],
      k: { s: 'Fiado', x: 'Vecinos con fiado', l: [['Doña Rosa', 'Desde el lunes', 18400], ['Carlos, de la esquina', 'Desde el 10', 32750], ['Familia Paz', 'Desde ayer', 9600]] },
      d: [['anotar el fiado', 'Anotar el fiado', 'El cuaderno del fiado, en el celular', 'Cada vecino con lo que llevó, lo que pagó y lo que falta.'], CAJA, ['hacer la lista de compras', 'Hacer las compras', 'Te avisa qué reponer', 'Ponés un mínimo por producto y la app te arma la lista para el proveedor.'], ['actualizar los precios', 'Actualizar precios', 'Cambiás muchos precios de una vez', 'Aplicás un aumento por marca o por rubro y listo.']] },
    taller: { n: 'taller', el: 1, c: '#6D3FD1', f: '#F0EBFC', t: '#20133F', p: [['Aceite 10W40, 4 L', 42000, 8, 6], ['Pastillas de freno', 52500, 5, 3], ['Filtro de aceite', 11800, 12, 4]], b: [55, 63, 60, 68, 90, 74, 20],
      k: { s: 'Trabajos', x: 'Autos listos para entregar', l: [['Gol Trend', 'Frenos y alineación', 128000], ['Hilux', 'Service de 10.000 km', 215000], ['Corsa', 'Cambio de batería', 96000]] },
      d: [['anotar los turnos', 'Anotar los turnos', 'Sabés qué auto entra cada día', 'Los turnos en un calendario, con el trabajo que pidió cada cliente.'], ['buscar el historial de cada auto', 'Buscar el historial', 'Cada auto con su historia', 'Buscás la patente y ves qué le hiciste, cuándo y qué repuesto usaste.'], ['armar presupuestos', 'Hacer presupuestos', 'Mano de obra y repuestos, sumados', 'Lo armás desde el celular y lo mandás por WhatsApp.'], ['revisar los repuestos', 'Revisar repuestos', 'Te avisa qué reponer', 'El repuesto baja del stock cuando lo usás en un trabajo.']] }
  };
  // Por qué los dos casos le sirven a un rubro que no es ninguno de los dos
  var CASO = {
    gastronomia: ['El dueño y sus socios ven las ventas desde el celular. En un local de comidas sería lo mismo, por turno o por día.', 'Los pedidos y los cobros quedan en un solo lugar. En tu local serían las mesas y el delivery.'],
    ferreteria: ['La app avisa para cuántos días alcanza cada tanque. En una ferretería avisaría qué productos reponer.', 'Cada clienta tiene su ficha con pedidos y saldo. En una ferretería serían tus cuentas corrientes.'],
    almacen: ['La app avisa para cuántos días alcanza cada tanque. En un almacén avisaría qué mercadería pedir.', 'Cada clienta tiene su ficha con lo que debe. En un almacén sería el fiado.'],
    taller: ['El dueño y sus socios ven los números desde el celular. En un taller sería lo mismo, con los trabajos del mes.', 'Cada clienta tiene su ficha con historial y saldo. En un taller sería la ficha de cada auto.']
  };
  var DIA = ['Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom', 'Hoy'], actual = 'estacion', eligio = false, tarea = -1, midio = false, st = {}, visto = { t: 0 };
  var VISTAS = [
    ['tienda', 'Elige y pide', 'Mira las prendas desde el celular y toca “Lo quiero”.', 'admin', 'Ve qué vendió', 'Ventas, ganancia y pedidos, sin armar nada a la noche.'],
    ['clienta', 'Ve sus pedidos', 'Entra con su cuenta y sabe qué compró y cuánto le falta pagar.', 'ficha', 'Abre su ficha', 'Encuentra a cada clienta con sus compras y su saldo.'],
    ['clienta', 'Sabe cuánto debe', 'Mira su saldo cuando quiere, sin preguntar.', 'caja', 'Ve lo que entró', 'Cada cobro queda anotado en la caja.']
  ];
  var $$ = function (n) { return '$ ' + Math.round(n).toLocaleString('es-AR'); };
Object.keys(R).forEach(function (k) { var u = R[k].p; st[k] = { total: u[0][1] * 4 + u[1][1] * 2 + u[2][1] * 5, n: 311, s: u.map(function (p) { return p[2]; }), cob: [0, 0, 0], fin: false }; });

  function contar(el, de, a) {
    if (quieto || de === a) { el.textContent = $$(a); return; }
    var t0 = performance.now(), id = el._id = (el._id || 0) + 1;
    (function paso(t) { if (el._id !== id) return; var k = Math.max(0, Math.min(1, (t - t0) / 650)); k = 1 - Math.pow(1 - k, 3); el.textContent = $$(de + (a - de) * k); if (k < 1) requestAnimationFrame(paso); })(t0);
  }
  function pintar() {
    var r = R[actual], s = st[actual], b = $('barras').children, li = $('prods').children, ls = $('lstock').children, lc = $('lcuentas').children;
    contar($('total'), visto.t, s.total); visto.t = s.total;
    r.b.forEach(function (h, i) { b[i].firstChild.style.setProperty('--h', i === 6 ? Math.min(100, h + (s.n - 311) * 6) : h); });
    r.p.forEach(function (p, i) {
      var q = s.s[i], m = li[i].querySelector('small'), poco = q <= p[3], x = ls[i], n = x.querySelector('.nivel');
      m.textContent = q === 0 ? 'Sin stock' : poco ? 'Quedan ' + q + ', conviene pedir' : $$(p[1]) + ', quedan ' + q;
      m.className = poco ? 'poco' : ''; li[i].querySelector('button').disabled = q === 0;
      x.querySelector('small').textContent = (q ? 'Quedan ' + q : 'Sin stock') + ', el mínimo es ' + p[3]; x.querySelector('small').className = poco ? 'poco' : '';
      n.className = 'nivel' + (poco ? ' poco' : ''); n.firstChild.style.setProperty('--n', Math.min(100, q / (p[3] * 4) * 100));
    });
    var cob = 0;
    r.k.l.forEach(function (c, i) {
      var y = s.cob[i], bt = lc[i].querySelector('button'); if (y) cob += c[2];
      lc[i].querySelector('small').textContent = y ? 'Cobrado, ya está en la caja' : c[1] + ', ' + $$(c[2]);
      bt.disabled = !!y; bt.className = y ? 'hecho' : ''; bt.textContent = y ? 'Listo' : 'Cobrar';
    });
    var ef = Math.round(s.total * .4 / 100) * 100;
    $('cierre').innerHTML = [['Ventas en efectivo', ef], ['Ventas por transferencia', s.total - ef], ['Cobrado en ' + r.k.s.toLowerCase(), cob]].map(function (z) { return '<dt>' + z[0] + '</dt><dd>' + $$(z[1]) + '</dd>'; }).join('') + '<dt class="t">Total del día</dt><dd class="t">' + $$(s.total + cob) + '</dd>';
    $('cerrar').disabled = s.fin; $('cerrar').textContent = s.fin ? 'Caja cerrada' : 'Cerrar la caja';
    $('s1').textContent = $$(s.total); $('s2').textContent = s.s[1] ? 'Quedan ' + s.s[1] : 'Sin stock'; $('s3').textContent = s.n + ' ventas';
    $('cargar').disabled = s.s[1] === 0; $('cargar').textContent = s.s[1] ? 'Cargar venta' : 'Sin stock';
  }
  function vender(i) { var s = st[actual]; if (!s.s[i]) return; s.s[i]--; s.n++; s.fin = false; s.total += R[actual].p[i][1]; pintar(); }
  function solapa(p) {
    [].forEach.call($('solapas').children, function (b) { b.setAttribute('aria-pressed', b.dataset.p === p); });
    ['ventas', 'stock', 'cuentas', 'caja'].forEach(function (x) { $('p-' + x).hidden = x !== p; });
  }
  function fila(a, i, n) { return '<li><b>' + a + '</b><small></small>' + (n === 'Reponer' ? '<div class="nivel"><i></i></div>' : '') + '<button type="button" data-i="' + i + '" aria-label="' + n + ': ' + a + '">' + n + '</button></li>'; }
  function elegir(k) {
    actual = k; tarea = -1; var r = R[k], e = document.body.style, el = r.el;
    e.setProperty('--c', r.c); e.setProperty('--f', r.f); e.setProperty('--t', r.t);
    document.querySelector('meta[name=theme-color]').content = r.f;
    [].forEach.call(document.querySelectorAll('[data-r]'), function (b) { b.setAttribute('aria-pressed', b.dataset.r === k); });
    $('nom').textContent = 'Tu ' + r.n; $('ev').textContent = r.p[1][0]; $('sc').textContent = r.k.s; $('ct').textContent = r.k.x;
    $('fh').textContent = '¿Armamos la de tu ' + (eligio ? r.n : 'negocio') + '?';
    $('prods').innerHTML = r.p.map(function (p, i) { return fila(p[0], i, 'Vender'); }).join('');
    $('lstock').innerHTML = r.p.map(function (p, i) { return fila(p[0], i, 'Reponer'); }).join('');
    $('lcuentas').innerHTML = r.k.l.map(function (c, i) { return fila(c[0], i, 'Cobrar'); }).join('');
    $('tareas').innerHTML = r.d.map(function (d, i) { return '<button type="button" data-k="' + i + '" aria-pressed="' + (i === 0) + '">' + d[1] + '</button>'; }).join('');
    respuesta(0);
    // Los casos reales solo aparecen donde tienen que ver con el rubro elegido
    var otro = !!CASO[k];
    $('estaciones').hidden = eligio && k !== 'estacion'; $('tienda').hidden = eligio && k !== 'ropa'; $('casos').hidden = !(eligio && otro);
    if (otro) { $('c1').textContent = CASO[k][0]; $('c2').textContent = CASO[k][1]; }
    $('th').textContent = k === 'ropa' ? 'Ya funciona en una tienda de ropa, de los dos lados del mostrador' : 'También en una tienda de ropa, de los dos lados del mostrador';
    var main = document.querySelector('main'); main.insertBefore($('tienda'), k === 'ropa' ? document.querySelector('.una') : document.querySelector('.como'));
    var y = $('ya'); y.href = otro ? '#casos' : k === 'ropa' ? '#tienda' : '/demo/';
    y.textContent = otro ? 'Mirá dos apps que ya están en uso' : k === 'ropa' ? 'Mirá la app de Outfit Shop' : 'Ver la demo completa de una estación';
    var ch = document.querySelector('[data-r=' + k + ']'), fi = ch.parentNode; fi.scrollLeft = ch.offsetLeft - (fi.clientWidth - ch.offsetWidth) / 2;
    solapa('ventas'); mensajes(); pintar(); if ($('red').querySelector('path')) lineas();
  }
  function respuesta(i) { var d = R[actual].d[i]; $('resp').innerHTML = '<b>' + d[2] + '</b>' + d[3]; }
  // Cada botón manda un texto distinto: así se sabe de dónde vino, sin medir a nadie. Solo dice lo que la persona tocó.
  function mensajes() {
    var n = R[actual].n, tengo = eligio ? ' Tengo ' + (R[actual].el ? 'un ' : 'una ') + n + '.' : '';
    var h = horas(), T = {
      arriba: 'Hola Ignacio, vi tu web y quiero consultarte.' + tengo,
      app: 'Hola Ignacio, probé la app de ejemplo de tu web.' + tengo + ' Quiero una así para mi negocio.',
      tarea: 'Hola Ignacio, vi tu web.' + tengo + (tarea < 0 ? ' Quiero una app para mi negocio.' : ' Quiero dejar de ' + R[actual].d[tarea][0] + ' a mano.') + (midio ? ' Hoy me lleva unas ' + h + ' horas por mes.' : ''),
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
  [].forEach.call(document.querySelectorAll('[data-r]'), function (b) { b.addEventListener('click', function () { eligio = true; elegir(b.dataset.r); try { history.replaceState(null, '', '?rubro=' + b.dataset.r); } catch (e) {} }); });
  $('prods').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) vender(+b.dataset.i); });
  $('cargar').addEventListener('click', function () {
    var red = $('red'); red.classList.remove('va'); void red.offsetWidth; red.classList.add('va');
    setTimeout(function () { vender(1); red.classList.add('llega'); setTimeout(function () { red.classList.remove('llega'); }, 600); }, quieto ? 0 : 650);
  });
  $('cuad').innerHTML = new Array(65).join('<i></i>');
  $('tareas').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; tarea = +b.dataset.k;
    marcar(this, b); respuesta(tarea); mensajes();
  });
  ['min', 'dias'].forEach(function (i) { $(i).addEventListener('input', function () { midio = true; medir(); mensajes(); }); });
  function marcar(g, b) { [].forEach.call(g.children, function (x) { x.setAttribute('aria-pressed', x === b); }); }
  $('solapas').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) solapa(b.dataset.p); });
  $('lstock').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; st[actual].s[+b.dataset.i] += R[actual].p[+b.dataset.i][3] * 2; pintar(); });
  $('lcuentas').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; st[actual].cob[+b.dataset.i] = 1; st[actual].fin = false; pintar(); });
  $('cerrar').addEventListener('click', function () { st[actual].fin = true; pintar(); });
  // Link directo por rubro, para mandar por WhatsApp: crdigitalar.com/?rubro=gastronomia
  var pedido = (/[?&]rubro=([a-z]+)/.exec(location.search) || [])[1]; eligio = Object.prototype.hasOwnProperty.call(R, pedido);
  elegir(eligio ? pedido : 'estacion'); lineas(); addEventListener('resize', lineas); if (document.fonts) document.fonts.ready.then(lineas);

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
      es.forEach(function (e) { tapa[e.target.className.split(' ')[0] + e.target.id] = e.isIntersecting; });
      $('flota').classList.toggle('si', !Object.keys(tapa).some(function (k) { return tapa[k]; }));
    });
    ['.hero', '.una', '.sacar', '.tienda', '.fin'].forEach(function (s) { ver.observe(document.querySelector(s)); });
  }
  medir();
})();
