// Cuenta de días de tanque en /estaciones-de-servicio/. Sin librerías.
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); }, m = function (n) { return Number(n).toLocaleString('es-AR'); };
  function calcular() {
    var q = +$('q').value, v = +$('v').value, c = +$('c').value, d = Math.floor(q / v * 10) / 10, margen = Math.floor(q / v - c);
    $('vq').textContent = m(q); $('vv').textContent = m(v); $('vc').textContent = c;
    $('dias').textContent = d < 1 ? 'menos de 1 día' : d.toLocaleString('es-AR') + (d === 1 ? ' día' : ' días');
    $('tanque').style.setProperty('--l', Math.max(4, q / 40000 * 100));
    $('aviso').textContent = q / v < c ? 'No llegás: el camión tarda más' : margen < 1 ? 'Pedí el camión hoy' : margen === 1 ? 'Pedí el camión mañana' : 'Tenés ' + margen + ' días para pedir el camión';
  }
  ['q', 'v', 'c'].forEach(function (i) { $(i).addEventListener('input', calcular); });
  calcular();
})();
