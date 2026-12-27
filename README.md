# Un pedacito de nosotros ♡

Una experiencia romántica de una sola página, sin instalación ni dependencias externas de JavaScript. La página incluye una introducción animada, bienvenida, recuerdos editables, carta progresiva con espacio para la respuesta de ella, cinco regalos, lista de deseos, cápsulas del tiempo, reproductor musical, cierre navideño y un Wrapped interactivo.

## Personalizar

Edita `config/content.js` para cambiar el nombre de tu novia, tu firma, las dedicatorias, la carta, las cinco sorpresas, los datos de `wrapped`, la lista inicial de recuerdos y las cápsulas del tiempo (`timeCapsules`: `unlockAt` es la fecha de apertura y `code` una clave opcional para abrirlas antes). Las imágenes de ejemplo se pueden cambiar por fotos propias. Desde **Agregar un recuerdo** puedes añadir, editar o eliminar tarjetas; las fotos elegidas desde el dispositivo, la respuesta de la carta y los cambios se guardan en el almacenamiento de ese navegador.

Para la música, cambia `music` en `config/content.js` por la ruta de un archivo, por ejemplo `assets/music/nuestra-cancion.mp3`. El Wrapped muestra `Reina Pepiada`; para escucharla, añade tu archivo de audio a `assets/music` y configúralo, o pulsa el botón **＋** en el reproductor para elegir un audio. El reproductor también permite cambiar canción y ajustar el volumen. La reproducción solo empieza tras una interacción.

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
