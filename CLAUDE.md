# crdigital-web — CLAUDE.md

Sitio de la agencia: https://crdigitalar.com. **Repositorio PÚBLICO:** nunca poner acá cobros, precios internos, datos o nombres de clientes ni claves.

## 🧵 Antes de trabajar
Leer en el Project **CR-DIGITAL** de claude.ai: `bitacora.md` (el hilo), `organizacion.md` (punto Web) y `plan-web.md`. Mientras trabajás, actualizar **Estado actual** acá y agregar una entrada en `bitacora.md` del Project.

## Estado actual (23/12/2026)
- **✅ PUBLICADA 23/12 ("Publica" de Igna, PR #7):** página nueva `/estaciones-de-servicio/` (caso anónimo, demo, cuenta de días de tanque en `js/estaciones.js`, ejemplo de turno que no cerró). Portada: link a esa página, contacto por WhatsApp escrito (se sacó "charla") y `sitemap.xml` con las dos páginas. Velocidad de la portada publicada, medida en local con Lighthouse celular: 100. Próximo: Search Console, reenviar el sitemap y pedir la indexación de la página nueva (lo hace Igna).
- **Regla (Igna, 23/12):** todo el contacto por WhatsApp escrito, sin llamadas. No prometer "charla", llamada ni reunión.
- **✅ PUBLICADA 22/12 ("confirmo, publiquemos" de Igna): versión "Elegí tu negocio" (PR #3).** Sale de combinar los prototipos: base 3 + pregunta de la 9 + horas de la 10 + barra de la 7. Igna confirmó los compromisos de las preguntas frecuentes (pago + abono, 48 h hábiles, datos en Excel). Próximo: SEO.
- **PUBLICADO 19/12 ("publica" de Igna):** botón "Probá la demo" en el caso real + `/demo/*` → `https://crdigital-demo.netlify.app/demo/:splat` (200) en `netlify.toml`. La demo vive en el sitio `crdigital-demo` (rama `demo` de un repo privado). Ojo: Netlify ignora la barra final al comparar, por eso no hay regla aparte para `/demo`.
- **✅ PUBLICADO 22/12 noche ("publiquemos así" de Igna, PR #6):** la página entera habla del rubro elegido. 6 rubros (se sumó gastronomía); cada uno con su demo de 4 solapas (Ventas, Stock, cuentas/mesas/fiado, Caja), sus tareas y su color. Estaciones: solo sin elegir rubro o en Estación. Outfit Shop: ídem con Tienda de ropa. En los demás, bloque corto "Dos apps mías que ya están en uso". Link directo por rubro: `/?rubro=gastronomia` (estacion, gastronomia, ropa, ferreteria, almacen, taller). Textos y datos de cada rubro: objeto `R` de `js/app.js`.
- Rechazado antes: "cuaderno y pantalla". Reemplazado: "de ruido a tablero" (en el historial de la rama, commit d370b96).

## Cómo es
- Sitio estático: `index.html`, `favicon.svg`, `robots.txt`, `sitemap.xml`, `netlify.toml`, `img/`, `fonts/`. Un solo script, `js/app.js` (la CSP permite scripts propios, nada externo; sin `connect-src`, cualquier API va por una función propia de Netlify).
- **Ojo con Netlify (22/12):** la vista previa puede compilar el commit anterior aunque diga "ready" (arranca antes de que GitHub actualice el PR). Después de cada push, comprobar el CONTENIDO de la página, no solo el estado; si quedó vieja, otro push (`git commit --allow-empty`). Pasa casi siempre: arma el commit anterior.
- Push a `main` = se publica (Netlify sitio `crdigital`, cuenta ignatallle). Cada publicación gasta créditos: trabajar en rama + Deploy Preview y publicar solo con "publiquemos" de Igna. Commits solo de texto: agregar `[skip netlify]`.
- Identidad: estudio de software a medida, toda Argentina, 100 % remoto. Voz en primera persona (Igna, fundador con cara y nombre), sin fingir equipo, sin precios, sin mencionar el Ejército (sí la carrera universitaria).
- Diseño (22/12): letra Onest (en `fonts/`), fondo claro y color que cambia con el rubro (`--c` color, `--f` fondo, `--t` tinta, definidos en `js/app.js`). Celular primero (390 px).
- **Jerarquía de casos (Igna, 22/12): las estaciones son la estrella** (segundo bloque, 3 pantallas y demo). Outfit Shop va más abajo, como segundo ejemplo.
- `js/app.js` sin librerías: rubros y ventas de ejemplo, "Lo cargás una vez", tareas + horas por mes, barra de dos lados, botón flotante. Respeta "reducir movimiento".
- **Conversión:** el objetivo es un mensaje de WhatsApp. Cada botón (`data-wa`) manda un texto distinto y suma rubro, tarea y horas solo si la persona los tocó: así se sabe de dónde vino, sin cookies ni medición. No inventar testimonios, cifras ni urgencia.
- Capturas: `img/demo-*.webp` salen de la demo; `img/outfit-*.webp`, de una copia local con clientas y montos inventados.
- No volver a: palabra en cursiva o de otro color en los títulos, etiquetas en mayúscula sobre los títulos, íconos en cuadraditos, tarjetas iguales, flechas en los botones, celular con resplandor; tampoco el cuaderno ni letra manuscrita.
- 8 bloques: elegí tu negocio · estaciones (anónimo, demo) · lo cargás una vez · qué dejarías de hacer a mano + horas · Outfit Shop · cómo trabajo + cara · preguntas · contacto.
- Casos de clientes siempre anónimos (sin nombre, lugar ni cifras reales). Única excepción: Outfit Shop, con nombre y logo, con OK de su dueña (22/12); datos siempre inventados.
- Living Studio (IA conversacional) en pausa; prototipo en Claude Design (ver `plan-web.md` del Project).
