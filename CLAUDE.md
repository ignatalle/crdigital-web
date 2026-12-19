# crdigital-web — CLAUDE.md

Sitio de la agencia: https://crdigitalar.com. **Repositorio PÚBLICO:** nunca poner acá cobros, precios internos, datos o nombres de clientes ni claves.

## 🧵 Antes de trabajar
Leer en el Project **CR-DIGITAL** de claude.ai: `bitacora.md` (el hilo), `organizacion.md` (punto Web) y `plan-web.md`. Mientras trabajás, actualizar **Estado actual** acá y agregar una entrada en `bitacora.md` del Project.

## Estado actual (19/12/2026)
- **Publicada:** v5 "tarjeta de presentación" (10/11) + foto de Ignacio (16/11, PR #1). Web terminada.
- **🆕 Rama `demo` (PR, vista previa, SIN publicar):** botón "Probá la demo" en el caso real + regla en `netlify.toml` que muestra en `/demo/` el sitio `crdigital-demo` (`/demo/*` → `https://crdigital-demo.netlify.app/demo/:splat`, 200). Ojo: Netlify ignora la barra final al comparar, por eso no hay regla aparte para `/demo`. Funciona cuando `crdigital-demo` esté conectado a la rama `demo` de estacion-2607.
- **Pendiente:** un retoque de diseño en una sola sesión (Igna siente que se ve "muy generada por IA"), con el skill frontend-design, en vista previa y **una sola publicación**.

## Cómo es
- Sitio estático: `index.html`, `favicon.svg`, `robots.txt`, `sitemap.xml`, `netlify.toml`, `img/`. Sin JS (si hace falta, `js/app.js`: la CSP permite scripts propios, nada externo; sin `connect-src`, cualquier API va por una función propia de Netlify).
- Push a `main` = se publica (Netlify sitio `crdigital`, cuenta ignatallle). Cada publicación gasta créditos: trabajar en rama + Deploy Preview y publicar solo con "publiquemos" de Igna. Commits solo de texto: agregar `[skip netlify]`.
- Identidad: estudio de software a medida, toda Argentina, 100 % remoto. Voz en primera persona (Igna, fundador con cara y nombre), sin fingir equipo, sin precios, sin mencionar el Ejército (sí la carrera universitaria).
- Diseño "Señal": cabecera y contacto oscuros (`#16181D`), cuerpo `#F9F9F7`, Instrument Sans + Instrument Serif, acento `#2563EB`. Celular primero (390 px).
- 5 bloques: qué hago + WhatsApp + fundador · caso real (estaciones, anónimo, "Datos de ejemplo") · 3 situaciones · cómo trabajo · contacto.
- Casos de clientes siempre anónimos (sin nombre, lugar ni cifras reales).
- Living Studio (IA conversacional) en pausa; prototipo en Claude Design (ver `plan-web.md` del Project).
