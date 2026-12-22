// Efectos de la web. Sin librerías: puntos en canvas que se ordenan (de ruido a tablero).
// Si el visitante pidió menos movimiento, todo aparece ya ordenado. Fuera de pantalla no se dibuja nada.
(function () {
  'use strict';
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  var pesos = function (n) { return '$ ' + Math.round(n).toLocaleString('es-AR'); };
  var suave = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var semilla = 7;
  var azar = function () { semilla = (semilla * 16807) % 2147483647; return semilla / 2147483647; };

  function preparar(cv) {
    var r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
    var c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0);
    return { c: c, w: r.width, h: r.height, r: r };
  }
  function alVerse(el, fn) {
    new IntersectionObserver(function (es) { fn(es[es.length - 1].isIntersecting); }, { threshold: 0.05 }).observe(el);
  }

  /* ---------- Portada: el tablero de puntos ---------- */
  // Un comercio inventado: 30 días, 5 rubros y las horas de la semana.
  var DIAS = [], i;
  for (i = 0; i < 30; i++) DIAS.push(Math.round((310 + i * 6.5 + [0, -30, 10, 25, 95, 170, -60][i % 7] + (azar() - 0.5) * 50)) * 1000);
  var RUBROS = [['Almacén', 34], ['Bebidas', 27], ['Fiambres', 18], ['Limpieza', 13], ['Otros', 8]];
  var SEMANA = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  var fuerzaHora = function (d, h) { // d 0..6, h 8..22
    var g = function (x, m, s) { return Math.exp(-(x - m) * (x - m) / (2 * s * s)); };
    return Math.min(1, (g(h, 11.5, 1.6) * 0.7 + g(h, 19, 1.9)) * [0.55, 0.5, 0.6, 0.66, 0.86, 1, 0.42][d]);
  };

  function portada() {
    var cv = document.getElementById('puntos'), zona = document.getElementById('grafico');
    if (!cv || !zona) return;
    var lectura = document.getElementById('lectura'), botones = [].slice.call(document.querySelectorAll('[data-vista]'));
    var L, z, P = [], vista = 'dias', inicio = 0, corriendo = false, visible = true, raton = null, marcado = -1, paso, rotulos = 0;
    var dur = 1300;

    var valorEn = function (u) { // curva suave entre días
      var x = u * 29, a = Math.floor(x), b = Math.min(29, a + 1), t = x - a; t = t * t * (3 - 2 * t);
      return DIAS[a] + (DIAS[b] - DIAS[a]) * t;
    };
    var max = Math.max.apply(null, DIAS);

    function destinos(v) {
      var out = [], cols = Math.floor(z.w / paso), filas = Math.floor((z.h - 26) / paso), x, y, base = z.y + z.h - 26, n, k;
      if (v === 'dias') {
        for (x = 0; x < cols; x++) {
          n = Math.max(2, Math.round(valorEn(x / (cols - 1)) / max * filas));
          for (y = 0; y < n; y++) out.push([z.x + (x + 0.5) * paso, base - (y + 0.5) * paso, y === n - 1 ? 2.3 : 1.2 + 0.7 * y / n, y === n - 1 ? 1 : 0.2 + 0.7 * Math.pow(y / n, 1.5), x / (cols - 1)]);
        }
      } else if (v === 'rubros') {
        var hueco = Math.max(2, Math.round(cols * 0.05)), ancho = Math.floor((cols + hueco) / 5);
        for (k = 0; k < 5; k++) {
          n = Math.round(RUBROS[k][1] / 34 * filas);
          for (x = 0; x < ancho - hueco; x++) for (y = 0; y < n; y++)
            out.push([z.x + (k * ancho + x + 0.5) * paso, base - (y + 0.5) * paso, y === n - 1 ? 2.3 : 1.75, y === n - 1 ? 1 : 0.8 - k * 0.13, k / 5]);
        }
      } else {
        for (x = 0; x < cols; x++) for (y = 0; y < filas; y++) {
          var f = fuerzaHora(Math.min(6, Math.floor(y / filas * 7)), 8 + x / (cols - 1) * 14);
          out.push([z.x + (x + 0.5) * paso, base - (filas - y - 0.5) * paso, 0.8 + f * 2.3, 0.2 + f * 0.8, x / cols]);
        }
      }
      return out;
    }

    function medir() {
      L = preparar(cv);
      var q = zona.getBoundingClientRect();
      z = { x: q.left - L.r.left, y: q.top - L.r.top, w: q.width, h: q.height };
      paso = z.w < 600 ? 7.5 : 9;
    }
    function armar(v, desdeRuido) {
      var D = destinos(v), n = Math.max(D.length, P.length), j, p, d;
      for (j = P.length; j < n; j++) P.push({ x: azar() * L.w, y: azar() * L.h, r: 0.6 + azar(), a: 0.12 + azar() * 0.3, ox: 0, oy: 0, vx: 0, vy: 0 });
      // mezclar un poco para que no se vean "filas" viajando
      for (j = 0; j < n; j++) {
        p = P[j]; d = D[j] || null;
        p.sx = p.x; p.sy = p.y; p.sr = p.r; p.sa = p.a;
        if (d) { p.tx = d[0]; p.ty = d[1]; p.tr = d[2]; p.ta = d[3]; p.d = d[4] * 700 + azar() * 260; }
        else { p.tx = z.x + azar() * z.w; p.ty = z.y + azar() * z.h; p.tr = 0; p.ta = 0; p.d = azar() * 400; }
        p.c = (azar() - 0.5) * (desdeRuido ? 90 : 46);
      }
      vista = v; marcado = -1; inicio = performance.now() + (desdeRuido ? 250 : 0); rotulos = 0;
      leer(-1);
      if (quieto) { inicio = -1e5; }
      arrancar();
    }
    function leer(j) {
      var t;
      if (vista === 'dias') { var m = j < 0 ? DIAS.indexOf(max) : j; t = (j < 0 ? 'Tu mejor día fue el ' + (m + 1) : 'Día ' + (m + 1)) + ': ' + pesos(DIAS[m]); }
      else if (vista === 'rubros') { var k = j < 0 ? 0 : j; t = RUBROS[k][0] + (j < 0 ? ' va primero: ' : ': ') + RUBROS[k][1] + ' % de las ventas'; }
      else if (j < 0) t = 'Tu hora fuerte: sábado a las 19';
      else { var d = Math.floor(j / 100), h = j % 100, f = fuerzaHora(d, h); t = SEMANA[d] + ' a las ' + h + ' h: ' + (f > 0.7 ? 'muy fuerte' : f > 0.4 ? 'movido' : f > 0.18 ? 'tranquilo' : 'casi nadie'); }
      if (lectura.textContent !== t) lectura.textContent = t;
    }
    function apuntar() {
      var j = -1;
      if (raton && raton.y > z.y - 10 && raton.y < z.y + z.h && raton.x >= z.x && raton.x <= z.x + z.w) {
        var u = (raton.x - z.x) / z.w;
        if (vista === 'dias') j = Math.min(29, Math.round(u * 29));
        else if (vista === 'rubros') j = Math.min(4, Math.floor(u * 5));
        else j = Math.max(0, Math.min(6, Math.floor((raton.y - z.y) / (z.h - 26) * 7))) * 100 + Math.round(8 + u * 14);
      }
      if (j !== marcado) { marcado = j; leer(j); }
    }

    function cuadro(t) {
      var c = L.c, vivo = false, j, p, k, dx, dy, q, f, grupos = {}, llave;
      c.clearRect(0, 0, L.w, L.h);
      for (j = 0; j < P.length; j++) {
        p = P[j];
        k = (t - inicio - p.d) / dur;
        if (k < 1) {
          vivo = true;
          if (k <= 0) { // todavía es ruido: flota apenas
            p.x = p.sx + Math.sin(t / 900 + j) * 3; p.y = p.sy + Math.cos(t / 1100 + j * 1.7) * 3;
          } else {
            q = suave(k); f = Math.sin(Math.PI * k) * p.c;
            p.x = p.sx + (p.tx - p.sx) * q + f; p.y = p.sy + (p.ty - p.sy) * q - f * 0.6;
            p.r = p.sr + (p.tr - p.sr) * q; p.a = p.sa + (p.ta - p.sa) * q;
          }
        } else { p.x = p.tx; p.y = p.ty; p.r = p.tr; p.a = p.ta; }
        if (raton && !quieto) {
          dx = p.x + p.ox - raton.x; dy = p.y + p.oy - raton.y; q = dx * dx + dy * dy;
          if (q < 4200) { q = Math.sqrt(q) || 1; f = (1 - q / 65) * 1.5; p.vx += dx / q * f; p.vy += dy / q * f; }
        }
        if (p.vx || p.vy || p.ox || p.oy) {
          p.vx = (p.vx - p.ox * 0.06) * 0.84; p.vy = (p.vy - p.oy * 0.06) * 0.84; p.ox += p.vx; p.oy += p.vy;
          if (Math.abs(p.ox) + Math.abs(p.oy) + Math.abs(p.vx) + Math.abs(p.vy) < 0.05) p.ox = p.oy = p.vx = p.vy = 0; else if (!raton || Math.abs(p.vx) + Math.abs(p.vy) > 0.03) vivo = true;
        }
        if (p.r < 0.15) continue;
        llave = Math.round(p.a * 14);
        (grupos[llave] || (grupos[llave] = [])).push(p);
      }
      // se dibuja por grupos de brillo: pocos cambios de color, barato en el celular
      for (llave in grupos) {
        k = llave / 14;
        c.fillStyle = k > 0.93 ? '#EAF1FF' : 'rgba(' + Math.round(52 + 60 * k) + ',' + Math.round(112 + 56 * k) + ',255,' + Math.min(1, k * 1.05 + 0.04) + ')';
        c.beginPath();
        q = grupos[llave];
        for (j = 0; j < q.length; j++) { p = q[j]; c.moveTo(p.x + p.ox + p.r, p.y + p.oy); c.arc(p.x + p.ox, p.y + p.oy, p.r, 0, 6.2832); }
        c.fill();
      }
      rotulos = Math.max(0, Math.min(1, (t - inicio - 1100) / 500));
      if (rotulos < 1) vivo = true;
      nombres(c);
      return vivo;
    }
    function nombres(c) {
      var y = z.y + z.h - 6, j;
      c.font = '500 13px "Instrument Sans",system-ui,sans-serif'; c.fillStyle = 'rgba(168,178,196,' + rotulos + ')';
      if (vista === 'dias') [1, 10, 20, 30].forEach(function (d) { c.textAlign = d === 1 ? 'left' : d === 30 ? 'right' : 'center'; c.fillText(d === 1 ? 'Día 1' : d, z.x + (d - 1) / 29 * z.w, y); });
      else if (vista === 'rubros') { c.textAlign = 'left'; var co = Math.floor(z.w / paso), an = Math.floor((co + Math.max(2, Math.round(co * 0.05))) / 5) * paso; for (j = 0; j < 5; j++) c.fillText(RUBROS[j][0], z.x + j * an + 1, y); }
      else [8, 12, 16, 20].forEach(function (h) { c.textAlign = h === 8 ? 'left' : 'center'; c.fillText(h + ' h', z.x + (h - 8) / 14 * z.w, y); });
      if (marcado >= 0 && vista === 'dias') { var x = z.x + marcado / 29 * z.w; c.strokeStyle = 'rgba(234,241,255,.55)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, z.y); c.lineTo(x, z.y + z.h - 26); c.stroke(); }
    }
    function bucle(t) {
      if (!visible) { corriendo = false; return; }
      if (cuadro(t)) requestAnimationFrame(bucle); else corriendo = false;
    }
    function arrancar() { if (!corriendo && visible) { corriendo = true; requestAnimationFrame(bucle); } }

    botones.forEach(function (b) {
      b.addEventListener('click', function () {
        botones.forEach(function (o) { o.setAttribute('aria-pressed', o === b); });
        armar(b.dataset.vista, false);
      });
    });
    var caja = cv.parentNode;
    var mover = function (e) { var r = cv.getBoundingClientRect(); raton = { x: e.clientX - r.left, y: e.clientY - r.top }; apuntar(); arrancar(); };
    var soltar = function () { raton = null; marcado = -1; leer(-1); arrancar(); };
    caja.addEventListener('pointermove', mover); caja.addEventListener('pointerleave', soltar);
    caja.addEventListener('pointercancel', soltar);
    caja.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') soltar(); });

    medir(); armar('dias', true);
    alVerse(cv, function (v) { visible = v; if (v) arrancar(); });
    var ancho = innerWidth, espera;
    addEventListener('resize', function () { // en el celular la barra del navegador cambia el alto: solo importa el ancho
      if (innerWidth === ancho) return; ancho = innerWidth;
      clearTimeout(espera); espera = setTimeout(function () { medir(); armar(vista, false); }, 150);
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { medir(); armar(vista, true); });
  }

  /* ---------- Las tres situaciones: dibujos de puntos que se arman ---------- */
  var DIBUJOS = {
    tablero: ['...........', '.........##', '.........##', '......##.##', '......##.##', '...##.##.##', '...##.##.##', '##.##.##.##', '##.##.##.##', '##.##.##.##', '...........'],
    celular: ['..#######..', '..#.....#..', '..#.###.#..', '..#.....#..', '..#.###.#..', '..#.....#..', '..#.###.#..', '..#.....#..', '..#.....#..', '..#..#..#..', '..#######..'],
    tienda: ['...........', '.#########.', '.#########.', '###########', '#.##.#.##.#', '...........', '.#.......#.', '.#.###...#.', '.#.#.#...#.', '.#.#.#...#.', '.#########.']
  };
  function dibujo(cv) {
    var L = preparar(cv), filas = DIBUJOS[cv.dataset.dibujo], s = L.w / 11, P = [], t0 = 0, activo = false;
    filas.forEach(function (f, y) {
      for (var x = 0; x < 11; x++) P.push({ x: (x + 0.5) * s, y: (y + 0.5) * s, on: f[x] === '#', rx: azar() * L.w, ry: azar() * L.h, d: azar() * 450 });
    });
    function pintar(t) {
      var c = L.c, vivo = false; c.clearRect(0, 0, L.w, L.h);
      P.forEach(function (p) {
        var k = quieto ? 1 : Math.max(0, Math.min(1, (t - t0 - p.d) / 900)), q = suave(k); if (k < 1) vivo = true;
        c.fillStyle = p.on ? '#2563EB' : 'rgba(22,24,29,' + (0.3 - 0.17 * q) + ')';
        c.beginPath(); c.arc(p.rx + (p.x - p.rx) * q, p.ry + (p.y - p.ry) * q, p.on ? 1 + q * s * 0.25 : 1.1, 0, 6.2832); c.fill();
      });
      if (vivo) requestAnimationFrame(pintar); else activo = false;
    }
    function ir() { if (activo) return; activo = true; t0 = performance.now(); requestAnimationFrame(pintar); }
    var visto = false;
    alVerse(cv, function (v) { if (v && !visto) { visto = true; ir(); } });
    cv.closest('.fila').addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && visto && !quieto) ir(); });
  }

  /* ---------- Cierre: la señal en calma ---------- */
  function onda() {
    var cv = document.getElementById('onda'); if (!cv) return;
    var L = preparar(cv), visible = false, corriendo = false, ultimo = 0;
    function pintar(t) {
      if (!visible) { corriendo = false; return; }
      if (t - ultimo > 32 || quieto) { // 30 cuadros por segundo alcanzan
        ultimo = t; var c = L.c, s = L.w < 600 ? 13 : 17, x, y, v, T = t / 1700; c.clearRect(0, 0, L.w, L.h);
        for (y = 0; y * s < L.h; y++) for (x = 0; x * s < L.w; x++) {
          v = (Math.sin(x * 0.16 + T + y * 0.22) + Math.sin(x * 0.07 - T * 0.7 + y * 0.35)) / 4 + 0.5;
          v = v * v * (0.25 + 0.75 * y * s / L.h);
          c.fillStyle = 'rgba(96,155,255,' + (0.08 + v * 0.95) + ')';
          c.beginPath(); c.arc((x + 0.5) * s, (y + 0.5) * s, 0.8 + v * 2.6, 0, 6.2832); c.fill();
        }
      }
      if (quieto) corriendo = false; else requestAnimationFrame(pintar);
    }
    alVerse(cv, function (v) { visible = v; if (v && !corriendo) { corriendo = true; requestAnimationFrame(pintar); } });
    var ancho = innerWidth;
    addEventListener('resize', function () { if (innerWidth !== ancho) { ancho = innerWidth; L = preparar(cv); if (quieto && visible) requestAnimationFrame(pintar); } });
  }

  /* ---------- Lo que acompaña al desplazamiento ---------- */
  function desplazamiento() {
    var frase = document.querySelector('.frase'), pasos = document.querySelector('.pasos'), palabras = [];
    if (frase && !quieto) {
      var txt = frase.textContent.trim().split(/\s+/); frase.setAttribute('aria-label', txt.join(' ')); frase.textContent = '';
      txt.forEach(function (w) { var s = document.createElement('span'); s.setAttribute('aria-hidden', 'true'); s.textContent = w; frase.appendChild(s); frase.appendChild(document.createTextNode(' ')); palabras.push(s); });
    }
    var pedido = false;
    var avance = function (el, a, b) { var r = el.getBoundingClientRect(), h = innerHeight; return Math.max(0, Math.min(1, (h * a - r.top) / (h * (a - b) + r.height))); };
    function ver() {
      pedido = false;
      if (palabras.length) { var u = avance(frase, 0.86, 0.5) * (palabras.length + 3); palabras.forEach(function (s, j) { s.style.opacity = Math.max(0.16, Math.min(1, (u - j) / 3)); }); }
      if (pasos) { var v = quieto ? 1 : avance(pasos, 0.82, 0.5); pasos.style.setProperty('--avance', v); [].forEach.call(pasos.children, function (li, j) { li.classList.toggle('listo', v >= j / 4 + 0.04); }); }
    }
    addEventListener('scroll', function () { if (!pedido) { pedido = true; requestAnimationFrame(ver); } }, { passive: true });
    addEventListener('resize', ver); ver();

    // Caso real: la pantalla del celular acompaña al texto que se está leyendo
    var bloques = [].slice.call(document.querySelectorAll('[data-pantalla]')), pant = [].slice.call(document.querySelectorAll('.fijo img'));
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; var n = bloques.indexOf(e.target);
        pant.forEach(function (im, j) { im.classList.toggle('activa', j === n); im.classList.toggle('pasada', j < n); });
        bloques.forEach(function (b, j) { b.classList.toggle('activo', j === n); });
      });
    }, { rootMargin: '-48% 0px -48% 0px' });
    bloques.forEach(function (b) { io.observe(b); });
  }

  /* ---------- Contacto: el mensaje se arma tocando ---------- */
  function armador() {
    var sale = document.getElementById('mensaje'), enviar = document.getElementById('enviar'), rubro = document.getElementById('rubro');
    if (!sale || !enviar) return;
    var elegidos = function (g) { return [].map.call(document.querySelectorAll('[data-grupo=' + g + '] [aria-pressed=true]'), function (b) { return b.dataset.t; }); };
    var lista = function (a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1]; };
    function escribir() {
      var que = elegidos('que'), con = elegidos('con'), r = rubro.value.trim().replace(/[.\s]+$/, ''), t = 'Hola Ignacio, vi tu web.';
      if (r) t += ' Tengo ' + r.charAt(0).toLowerCase() + r.slice(1) + '.';
      if (que.length) t += ' Quiero dejar de llevar a mano ' + lista(que) + '.';
      if (con.length) t += que.length ? ' Hoy lo hago ' + lista(con) + '.' : ' Hoy manejo todo ' + lista(con) + '.';
      if (!que.length && !con.length) t = r ? t + ' Quiero contarte mi caso.' : 'Hola Ignacio, vi tu web y quiero contarte sobre mi negocio.';
      else t += ' ¿Cómo lo podríamos resolver?';
      sale.textContent = t; enviar.href = 'https://wa.me/5492622650502?text=' + encodeURIComponent(t);
    }
    [].forEach.call(document.querySelectorAll('.opciones button'), function (b) {
      b.addEventListener('click', function () { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); escribir(); });
    });
    rubro.addEventListener('input', escribir); escribir();
  }

  // Botón de WhatsApp a mano: aparece al pasar la portada y se va cuando ya se ve el contacto
  function flotante() {
    var b = document.querySelector('.flota'), arriba = document.querySelector('.portada .boton.azul'), fin = document.getElementById('contacto'), a = true, f = false, c = false;
    if (!b) return;
    var ver = function () { b.classList.toggle('a-mano', !a && !f && !c); };
    new IntersectionObserver(function (e) { a = e[e.length - 1].isIntersecting; ver(); }).observe(arriba);
    new IntersectionObserver(function (e) { f = e[e.length - 1].isIntersecting; ver(); }, { threshold: 0.02 }).observe(fin);
    // en PC se aparta mientras está el celular del caso real, para no taparlo
    var caso = document.querySelector('.fijo');
    if (caso) new IntersectionObserver(function (e) { c = e[e.length - 1].isIntersecting; ver(); }).observe(caso);
  }

  armador(); flotante();
  portada(); [].forEach.call(document.querySelectorAll('canvas[data-dibujo]'), dibujo); onda(); desplazamiento();
})();
