# Archivo del proyecto — «Un pedacito de nosotros»

**Estado:** PROYECTO CERRADO / ARCHIVADO (diciembre de 2026).  
**Web pública activa:** https://itzdaikixd.github.io/un-pedacito-de-nosotros/  
**Repositorio:** https://github.com/itzDaikixd/un-pedacito-de-nosotros (rama `main`, sin archivar en GitHub para poder seguir editando).

Este proyecto se conserva tal cual está publicado. No hace falta tocar nada; si en el futuro quieres cambiar algo, todo está listo para retomarlo.

## Cómo retomarlo

1. Abre la carpeta del proyecto (`PROYECTOSSS/un-pedacito-de-nosotros`).
2. Edita **solo** `config/content.js` para cambiar nombres, textos, fechas, recuerdos, cápsulas o la playlist.
3. Para publicar el cambio:
   ```
   git add -A
   git commit -m "Descripción del cambio"
   git push
   ```
   GitHub Pages se actualiza solo en ~15 segundos y el enlace no cambia.
4. Copia de seguridad completa (incluido el historial git): ZIP guardado en
   `Escritorio/Archivo - Un pedacito de nosotros/`.

## Qué contiene

- `index.html` — estructura de las 9 secciones + modales (recuerdos, playlist, sorpresas).
- `config/content.js` — **archivo principal de personalización** (nombres, carta, contador, Wrapped, playlist, recuerdos, deseos, cápsulas, sorpresas).
- `css/` — `styles.css`, `animations.css`, `responsive.css`, `improvements.css`.
- `js/` — `main.js` y un módulo por función (`memories.js`, `music.js`, `navigation.js`, `reply.js`, `capsules.js`, `surprises.js`).
- `assets/images/` — fotos personales y la imagen del héroe.
- `assets/music/` — 3 MP3 libres de Pixabay (JuliusH) para la playlist continua.
- `assets/icons/favicon.svg` — icono de la pestaña.
- `.github/workflows/pages.yml` — despliegue automático a GitHub Pages.
- `.nojekyll` y `robots.txt` — configuración de Pages y privacidad (`noindex`).

## Música

- La playlist arranca sola al abrir el sobre y pasa de canción en canción sin cortarse.
- **«Reina Pepiada» (Álvaro Díaz)** aparece destacada con enlace y reproductor oficial de Spotify; su MP3 no se incluye por derechos de autor.
- Si más adelante quieres que suene dentro de la página, coloca el MP3 en `assets/music/reina-pepiada.mp3` y añade `{ title: "Reina Pepiada", artist: "Álvaro Díaz", src: "assets/music/reina-pepiada.mp3" }` en `playlist` dentro de `config/content.js`.

## Pendientes opcionales (solo si se deciden más adelante)

- Sustituir `herName` y `yourName` por los nombres reales en `config/content.js`.
- Confirmar si el contador `startDate` debe ser `2026-09-01` (inicio de pareja) o `2026-08-03` (primer mensaje).
