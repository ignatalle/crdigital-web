// Opción 5: el visitante le pregunta al negocio y la respuesta se dibuja.
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); }, K = '#141414';
  var svg = function (w, h, c) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true">' + c + '</svg>'; };
  var fila = function (a, b, i) { return '<div class="fil" style="--n:' + i + '"><span>' + a + '</span><b>' + b + '</b></div>'; };
  var barras = function (V, D, m) { var w = 620 / V.length, x = Math.max.apply(null, V); return svg(620, 220, V.map(function (v, i) { var h = v / x * 180; return '<g><rect class="cre" style="--n:' + i + '" x="' + (i * w + 4) + '" y="' + (184 - h) + '" width="' + (w - 8) + '" height="' + h + '" rx="6" fill="' + (m && !m(i) ? 'rgba(20,20,20,.2)' : K) + '"/><text x="' + (i * w + w / 2) + '" y="212" text-anchor="middle" font-size="19" fill="' + K + '">' + (D[i] || '') + '</text></g>'; }).join('')); };
  var Q = [
    ['¿Cuánto vendí esta semana?', '#D9F36A', 'Vendiste $ 2.418.500, un 8 % más que la semana pasada. El sábado hizo la diferencia.', function () { return barras([31, 28, 34, 30, 47, 58, 22], ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'], function (i) { return i === 5; }); }],
    ['¿Quién me debe plata?', '#FFC4DC', 'Tres personas, $ 86.300 en total. A Romina le podés escribir hoy: ya pasaron 15 días.', function () { return fila('Romina', '$ 41.900', 0) + fila('Lucía', '$ 29.650', 1) + fila('Paula', '$ 14.750', 2); }],
    ['¿Qué tengo que reponer?', '#FFD65C', 'Dos cosas no llegan al fin de semana. El resto está bien.', function () { return [['Yerba 1 kg', 12, 'Quedan 6'], ['Aceite 1,5 L', 20, 'Quedan 9'], ['Fideos 500 g', 78, 'Quedan 41']].map(function (p, i) { return '<div class="fil" style="--n:' + i + '"><span style="flex:0 0 8em">' + p[0] + '</span><span style="flex:1;height:16px;border-radius:8px;background:rgba(20,20,20,.14)"><span class="cre" style="--o:0 50%;--sx:0;--sy:1;--n:' + (i + 2) + ';display:block;height:100%;width:' + p[1] + '%;border-radius:8px;background:' + K + '"></span></span><b>' + p[2] + '</b></div>'; }).join(''); }],
    ['¿A qué hora vendo más?', '#A9D4FF', 'A las 19 h. Entre las 18 y las 20 entra casi un tercio de la plata del día.', function () { var o = '', h, a, r; for (h = 0; h < 24; h++) { a = (h / 24) * 2 * Math.PI - Math.PI / 2; r = h < 8 || h > 21 ? 4 : 16 + 66 * Math.exp(-Math.pow(h - 19, 2) / 5) + 32 * Math.exp(-Math.pow(h - 11, 2) / 5); o += '<line pathLength="1" class="dib" x1="' + (310 + Math.cos(a) * 58) + '" y1="' + (150 + Math.sin(a) * 58) + '" x2="' + (310 + Math.cos(a) * (58 + r)) + '" y2="' + (150 + Math.sin(a) * (58 + r)) + '" stroke="' + K + '" stroke-opacity="' + (h > 17 && h < 21 ? 1 : 0.3) + '" stroke-width="11" stroke-linecap="round"/>'; } return svg(620, 300, o + '<text x="310" y="161" text-anchor="middle" font-size="34" font-weight="600" fill="' + K + '">19 h</text>'); }],
    ['¿Gané o perdí este mes?', '#BFEBD3', 'Ganaste $ 1.186.000 después de pagar mercadería y gastos.', function () { return fila('Vendiste', '$ 5.940.000', 0) + fila('Mercadería', '− $ 3.980.000', 1) + fila('Gastos', '− $ 774.000', 2) + fila('Te quedó', '$ 1.186.000', 3); }]
  ];
  function preguntar(i) {
    var q = Q[i]; $('ask').style.setProperty('--f', q[1]); document.querySelector('meta[name=theme-color]').content = q[1];
    $('q').setAttribute('aria-label', q[0]);
    $('q').innerHTML = q[0].split(' ').map(function (w, n) { return '<span aria-hidden="true"><i style="--n:' + n + '">' + w + '</i></span>'; }).join(' ');
    $('res').innerHTML = '<p class="fr">' + q[2] + '</p><div>' + q[3]() + '</div>';
    [].forEach.call($('otras').children, function (b, j) { b.setAttribute('aria-pressed', i === j); });
  }
  $('otras').innerHTML = Q.map(function (q, i) { return '<button type="button" data-i="' + i + '">' + q[0] + '</button>'; }).join('');
  $('otras').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; preguntar(+b.dataset.i); if (innerWidth <= 820) $('ask').scrollIntoView({ behavior: 'smooth' }); });
  $('fo').addEventListener('submit', function (e) { e.preventDefault(); var t = $('pr').value.trim() || $('pr').placeholder; window.open('https://wa.me/5492622650502?text=' + encodeURIComponent('Hola Ignacio, vi tu web. Me gustaría saber de mi negocio: ' + t), '_blank', 'noopener'); });
  preguntar(0);
})();
