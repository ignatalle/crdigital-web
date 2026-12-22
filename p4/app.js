// Opción 4: la web es un escritorio. Ventanas que se abren, se arrastran y se cierran.
(function () {
  'use strict';
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, chico = function () { return innerWidth <= 900; }, z = 10, $ = function (i) { return document.getElementById(i); };
  var pesos = function (n) { return '$ ' + Math.round(n).toLocaleString('es-AR'); };
  var POS = { ventas: [0.68, 0.1, 380], outfit: [0.42, 0.17, 520], estacion: [0.45, 0.16, 520], trabajo: [0.5, 0.2, 440], preguntas: [0.36, 0.14, 560], yo: [0.42, 0.24, 460] };
  function abrir(k, sinFoco) {
    var w = $('w-' + k), b = document.querySelector('[data-abrir=' + k + '] i'), nuevo = !w.classList.contains('ab');
    if (nuevo && !w.style.getPropertyValue('--x')) { var p = POS[k]; w.style.setProperty('--w', p[2] + 'px'); w.style.setProperty('--x', Math.min(innerWidth - p[2] - 20, innerWidth * p[0]) + 'px'); w.style.setProperty('--y', Math.max(60, innerHeight * p[1]) + 'px'); }
    w.classList.add('ab'); w.style.zIndex = ++z;
    if (nuevo && !quieto) {
      var a = b.getBoundingClientRect(), r = w.getBoundingClientRect();
      w.animate([{ transform: 'translate(' + (a.left + a.width / 2 - r.left - r.width / 2) + 'px,' + (a.top + a.height / 2 - r.top - r.height / 2) + 'px) scale(.08)', opacity: 0.3 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,.85,.2,1)' });
    }
    if (!sinFoco) { w.querySelector('.x').focus({ preventScroll: true }); if (chico() && nuevo) history.pushState({ w: k }, ''); }
  }
  function cerrar(w) {
    if (quieto) { w.classList.remove('ab'); return; }
    w.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.92) translateY(30px)' }], { duration: 180, easing: 'ease-in' }).onfinish = function () { w.classList.remove('ab'); };
  }
  [].forEach.call(document.querySelectorAll('[data-abrir]'), function (b) { b.addEventListener('click', function () { abrir(b.dataset.abrir); }); });
  [].forEach.call(document.querySelectorAll('.win'), function (w) {
    var h = w.querySelector('header'), d = null;
    w.querySelector('.x').addEventListener('click', function () { if (chico() && history.state && history.state.w) history.back(); else cerrar(w); });
    w.addEventListener('pointerdown', function () { w.style.zIndex = ++z; });
    h.addEventListener('pointerdown', function (e) { if (chico() || e.target.closest('.x')) return; var r = w.getBoundingClientRect(); d = [e.clientX - r.left, e.clientY - r.top]; h.setPointerCapture(e.pointerId); });
    h.addEventListener('pointermove', function (e) { if (!d) return; w.style.setProperty('--x', Math.max(-r0(w) + 120, Math.min(innerWidth - 120, e.clientX - d[0])) + 'px'); w.style.setProperty('--y', Math.max(52, Math.min(innerHeight - 70, e.clientY - d[1])) + 'px'); });
    h.addEventListener('pointerup', function () { d = null; }); h.addEventListener('pointercancel', function () { d = null; });
  });
  var r0 = function (w) { return w.offsetWidth; };
  addEventListener('popstate', function () { [].forEach.call(document.querySelectorAll('.win.ab'), cerrar); }); // el botón "atrás" del celular cierra la ventana
  addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; var a = [].slice.call(document.querySelectorAll('.win.ab')).sort(function (x, y) { return y.style.zIndex - x.style.zIndex; })[0]; if (a) cerrar(a); });
  [].forEach.call(document.querySelectorAll('.tabs'), function (t) {
    var B = t.children, D = t.nextElementSibling, I = D.querySelectorAll('.tel img'), P = D.querySelectorAll('.dic p:not(.fij)');
    [].forEach.call(B, function (b, i) { b.addEventListener('click', function () { [].forEach.call(B, function (x, j) { x.setAttribute('aria-pressed', i === j); I[j].classList.toggle('on', i === j); P[j].classList.toggle('on', i === j); }); }); });
  });
  // ventas de ejemplo que van entrando mientras la ventana está abierta
  var V = [18, 26, 22, 38, 35, 52, 48, 66, 74, 70, 86], total = 486200, N = [['Remera básica', 14900], ['Pintura 4 L', 32500], ['Yerba 1 kg', 5400], ['Café y medialunas', 5800], ['Jean recto', 42900]], n = 0;
  function curva() {
    var m = Math.max.apply(null, V) * 1.1, p = V.map(function (v, i) { return [i / (V.length - 1) * 440, 145 - v / m * 135]; }), d = 'M' + p[0];
    for (var i = 1; i < p.length; i++) { var x = (p[i - 1][0] + p[i][0]) / 2; d += 'C' + x + ' ' + p[i - 1][1] + ' ' + x + ' ' + p[i][1] + ' ' + p[i]; }
    document.querySelector('#vv .l').setAttribute('d', d); document.querySelector('#vv .a').setAttribute('d', d + 'L440 150L0 150Z'); $('tot').textContent = pesos(total);
  }
  function fila(x) { return '<li><span>' + x[0] + '</span><b>' + pesos(x[1]) + '</b></li>'; }
  $('ult').innerHTML = N.slice(2).map(fila).join(''); curva();
  if (!quieto) setInterval(function () {
    if (document.hidden || !$('w-ventas').classList.contains('ab')) return;
    var x = N[n++ % N.length]; total += x[1]; V.push(V[V.length - 1] + 2 + n % 4 * 3); V.shift(); curva();
    var u = $('ult'); u.insertAdjacentHTML('afterbegin', fila(x)); u.lastElementChild.remove(); u.firstElementChild.animate([{ background: '#DCE8FF' }, { background: 'transparent' }], 1200);
  }, 2600);
  var h = function () { $('hora').textContent = new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' }); }; h(); setInterval(h, 20000);
  if (!chico()) { setTimeout(function () { abrir('ventas', true); }, quieto ? 0 : 350); setTimeout(function () { abrir('outfit', true); }, quieto ? 0 : 800); }
})();
