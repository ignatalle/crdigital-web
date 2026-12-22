// Opción 7: una barra que se arrastra y muestra los dos lados del mostrador.
(function () {
  'use strict';
  var d = document.getElementById('dos'), m = document.getElementById('man'), v = 50, tira = false, toco = false, quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function poner(x) { v = Math.max(4, Math.min(96, x)); d.style.setProperty('--p', v + '%'); m.setAttribute('aria-valuenow', Math.round(v)); }
  var de = function (e) { var r = d.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; };
  d.addEventListener('pointerdown', function (e) { if (e.target.closest('a')) return; if (e.pointerType !== 'mouse' && !e.target.closest('#bar') && !e.target.closest('.tel')) return; tira = toco = true; d.setPointerCapture(e.pointerId); if (e.target.closest('#bar') === null) poner(de(e)); });
  d.addEventListener('pointermove', function (e) { if (tira) poner(de(e)); });
  d.addEventListener('pointerup', function () { tira = false; }); d.addEventListener('pointercancel', function () { tira = false; });
  m.addEventListener('keydown', function (e) { var p = { ArrowLeft: -5, ArrowRight: 5 }[e.key]; if (p) { toco = true; e.preventDefault(); poner(v + p); } });
  poner(50);
  if (!quieto) { var t0 = performance.now(); (function paso(t) { if (toco) return; var k = (t - t0 - 700) / 2600; if (k >= 1) { poner(50); return; } if (k > 0) poner(50 + Math.sin(k * Math.PI * 2) * 17 * (1 - k * 0.3)); requestAnimationFrame(paso); })(t0); } // se mueve sola una vez, para que se entienda
})();
