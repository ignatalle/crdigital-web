# crdigital-web — CLAUDE.md

Sitio de la agencia: https://crdigitalar.com. **Repositorio PÚBLICO:** nunca poner acá cobros, precios internos, datos o nombres de clientes ni claves.

## 🧵 Antes de trabajar
Leer en el Project **CR-DIGITAL** de claude.ai: `bitacora.md` (el hilo), `organizacion.md` (punto Web) y `plan-web.md`. Mientras trabajás, actualizar **Estado actual** acá y agregar una entrada en `bitacora.md` del Project.

## Estado actual (21/12/2026)
- **Publicada:** v5 "tarjeta de presentación" (10/11) + foto de Ignacio (16/11, PR #1). Web terminada.
- **PUBLICADO 19/12 ("publica" de Igna):** botón "Probá la demo" en el caso real + `/demo/*` → `https://crdigital-demo.netlify.app/demo/:splat` (200) en `netlify.toml`. La demo vive en el sitio `crdigital-demo` (rama `demo` de un repo privado). Ojo: Netlify ignora la barra final al comparar, por eso no hay regla aparte para `/demo`.
- **EN VISTA PREVIA (21/12, rama `retoque-diseno`, PR #3, https://deploy-preview-3--crdigital.netlify.app, NO unir hasta "publiquemos"):** retoque de diseño "cuaderno y pantalla". Mismos textos y 5 bloques; cambia el diseño, las capturas son de la demo real y se suma `img/compartir.jpg` (imagen al mandar el link por WhatsApp).

## Cómo es
- Sitio estático: `index.html`, `favicon.svg`, `robots.txt`, `sitemap.xml`, `netlify.toml`, `img/`, `fonts/`. Sin JS (si hace falta, `js/app.js`: la CSP permite scripts propios, nada externo; sin `connect-src`, cualquier API va por una función propia de Netlify).
- Push a `main` = se publica (Netlify sitio `crdigital`, cuenta ignatallle). Cada publicación gasta créditos: trabajar en rama + Deploy Preview y publicar solo con "publiquemos" de Igna. Commits solo de texto: agregar `[skip netlify]`.
- Identidad: estudio de software a medida, toda Argentina, 100 % remoto. Voz en primera persona (Igna, fundador con cara y nombre), sin fingir equipo, sin precios, sin mencionar el Ejército (sí la carrera universitaria).
- Diseño "cuaderno y pantalla" (21/12, reemplaza a "Señal"): tapa azul `#1B3C8C`, tinta `#182238`, birome `#1D3FA6`, renglón `#CBD8EA`, rojo de margen `#D2463C` (solo margen y lo que falta). Letra Archivo; Reenie Beanie solo para lo escrito a mano. Las dos en `fonts/` (no se usa Google Fonts; la CSP ya no lo permite). Celular primero (390 px).
- No volver a: palabra en cursiva o de otro color en los títulos, etiquetas en mayúscula sobre los títulos, íconos en cuadraditos, tarjetas iguales, flechas en los botones, celular con resplandor.
- 5 bloques: qué hago + WhatsApp + fundador · caso real (estaciones, anónimo, "Datos de ejemplo") · 3 situaciones · cómo trabajo · contacto.
- Casos de clientes siempre anónimos (sin nombre, lugar ni cifras reales).
- Living Studio (IA conversacional) en pausa; prototipo en Claude Design (ver `plan-web.md` del Project).
