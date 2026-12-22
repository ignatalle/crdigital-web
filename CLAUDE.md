# crdigital-web — CLAUDE.md

Sitio de la agencia: https://crdigitalar.com. **Repositorio PÚBLICO:** nunca poner acá cobros, precios internos, datos o nombres de clientes ni claves.

## 🧵 Antes de trabajar
Leer en el Project **CR-DIGITAL** de claude.ai: `bitacora.md` (el hilo), `organizacion.md` (punto Web) y `plan-web.md`. Mientras trabajás, actualizar **Estado actual** acá y agregar una entrada en `bitacora.md` del Project.

## Estado actual (21/12/2026)
- **Publicada:** v5 "tarjeta de presentación" (10/11) + foto de Ignacio (16/11, PR #1). Web terminada.
- **PUBLICADO 19/12 ("publica" de Igna):** botón "Probá la demo" en el caso real + `/demo/*` → `https://crdigital-demo.netlify.app/demo/:splat` (200) en `netlify.toml`. La demo vive en el sitio `crdigital-demo` (rama `demo` de un repo privado). Ojo: Netlify ignora la barra final al comparar, por eso no hay regla aparte para `/demo`.
- **EN VISTA PREVIA (21/12, rama `retoque-diseno`, PR #3, https://deploy-preview-3--crdigital.netlify.app, NO unir hasta "publiquemos"):** retoque "de ruido a tablero". El primer intento ("cuaderno y pantalla") fue **rechazado por Igna**: quiere algo innovador, tecnológico, con efectos pero liviano, moderno, delicado, elegante, profesional, sobre la base de siempre (oscuro + azul).

## Cómo es
- Sitio estático: `index.html`, `favicon.svg`, `robots.txt`, `sitemap.xml`, `netlify.toml`, `img/`, `fonts/`. Un solo script, `js/app.js` (la CSP permite scripts propios, nada externo; sin `connect-src`, cualquier API va por una función propia de Netlify).
- **Ojo con Netlify (22/12):** la vista previa puede compilar el commit anterior aunque diga "ready" (arranca antes de que GitHub actualice el PR). Después de cada push, comprobar el CONTENIDO de la página, no solo el estado; si quedó vieja, otro push (`git commit --allow-empty`). Pasa casi siempre: arma el commit anterior.
- Push a `main` = se publica (Netlify sitio `crdigital`, cuenta ignatallle). Cada publicación gasta créditos: trabajar en rama + Deploy Preview y publicar solo con "publiquemos" de Igna. Commits solo de texto: agregar `[skip netlify]`.
- Identidad: estudio de software a medida, toda Argentina, 100 % remoto. Voz en primera persona (Igna, fundador con cara y nombre), sin fingir equipo, sin precios, sin mencionar el Ejército (sí la carrera universitaria).
- Diseño "de ruido a tablero" (21/12): noche `#101216`, tinta `#16181D`, papel `#F9F9F7`, azul `#2563EB`. Una sola letra, Instrument Sans (en `fonts/`, sin Google Fonts). Celular primero (390 px). El motivo único son los **puntos**: gráfico de la portada, dibujos de las 3 situaciones, onda del cierre.
- Efectos en `js/app.js` (sin librerías): puntos que se ordenan y cambian de gráfico, celular fijo que cambia de pantalla con el texto (PC), frase que se ilumina, línea de pasos. Reglas: nada se dibuja fuera de pantalla ni en reposo; respeta "reducir movimiento"; sin JS se lee todo. Página completa ≈ 200 KB.
- **Conversión (22/12):** el objetivo es un mensaje de WhatsApp. Portada con WhatsApp + cara + demo; botón flotante (se esconde en portada y contacto); preguntas frecuentes con `<details>`; contacto = armador que escribe el mensaje según lo que tocan. Cada botón manda un texto distinto: así se sabe de dónde vino, sin cookies ni medición. No inventar testimonios, cifras ni urgencia.
- Capturas `img/demo-*.webp`: salen de la demo (diseño Ejecutivo), datos inventados.
- No volver a: palabra en cursiva o de otro color en los títulos, etiquetas en mayúscula sobre los títulos, íconos en cuadraditos, tarjetas iguales, flechas en los botones, celular con resplandor; tampoco el cuaderno ni letra manuscrita.
- 6 bloques: qué hago + WhatsApp + fundador · caso real (estaciones, anónimo, "Datos de ejemplo") · 3 situaciones · cómo trabajo · preguntas · contacto (armador).
- Casos de clientes siempre anónimos (sin nombre, lugar ni cifras reales).
- Living Studio (IA conversacional) en pausa; prototipo en Claude Design (ver `plan-web.md` del Project).
