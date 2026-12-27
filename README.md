# Un pedacito de nosotros ♡

> **Proyecto archivado (diciembre de 2026).** La web pública sigue activa en https://itzdaikixd.github.io/un-pedacito-de-nosotros/ y cualquier cambio futuro se puede hacer con un `git push`. Ver `ARCHIVO.md` para el estado completo y la copia de seguridad.

Una experiencia romántica de una sola página, sin instalación ni dependencias externas de JavaScript. La página incluye una introducción animada, bienvenida, recuerdos editables, carta progresiva con espacio para la respuesta de ella, cinco regalos, lista de deseos, cápsulas del tiempo, playlist musical, cierre navideño y un Wrapped interactivo.

## Personalizar

Edita `config/content.js` para cambiar el nombre de tu novia, tu firma, las dedicatorias, la carta, las cinco sorpresas, los datos de `wrapped`, la lista inicial de recuerdos y las cápsulas del tiempo (`timeCapsules`: `unlockAt` es la fecha de apertura y `code` una clave opcional para abrirlas antes). Las imágenes de ejemplo se pueden cambiar por fotos propias. Desde **Agregar un recuerdo** puedes añadir, editar o eliminar tarjetas; las fotos elegidas desde el dispositivo, la respuesta de la carta y los cambios se guardan en el almacenamiento de ese navegador.

Para la música, edita `playlist` en `config/content.js`: la playlist arranca sola al abrir el sobre y pasa automáticamente de una canción a la siguiente. El botón **♫** abre la playlist para elegir pista, subir un audio del dispositivo o ver «Reina Pepiada» en Spotify (no se incluye su MP3 por copyright). La reproducción solo empieza tras una interacción.

Google Fonts e imágenes de muestra cargan desde internet. Para previsualizar localmente, abre `index.html`; si el navegador restringe archivos locales, inicia un servidor estático desde esta carpeta (por ejemplo, `python -m http.server 8000`) y visita `http://localhost:8000`.

Para publicarlo, sube la carpeta completa a GitHub Pages, Netlify o Vercel como sitio estático. Conserva las rutas y carpetas: `assets/`, `css/`, `js/`, `config/` e `index.html`. No requiere compilación.

## Estructura

```text
assets/            Imágenes, música e iconos propios
css/               Estilos, animaciones y reglas responsive
js/                Lógica de la página por función
config/content.js  Datos y textos personalizables
index.html         Página principal
```
