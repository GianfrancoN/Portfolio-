# Portafolio personal

Sitio estático hecho con HTML y CSS, sin frameworks, dependencias ni backend. Está preparado para publicarse en GitHub Pages. El diseño usa una ventana oscura con reflejos metálicos, botones biselados verdes y la imagen `longhorn.jpg` como fondo; no tiene barra lateral.

## Personalización rápida

1. Abrí `index.html` y reemplazá `Tu Nombre`, `[tu profesión o especialidad]` y los textos de ejemplo por tu información.
2. Actualizá las tarjetas de proyectos: título, descripción, año y enlaces. Podés cambiar las ilustraciones de muestra por imágenes tuyas.
3. Cambiá `hola@tudominio.com`, LinkedIn y GitHub por tus datos y perfiles reales.
4. La imagen `Sin título.png` ya se muestra centrada en la presentación, a 280 px, con su marco retro y una animación flotante sutil. Para cambiarla, reemplazá el archivo o actualizá el `src` de `.portrait-image` en `index.html`.
5. Editá `style.css` para cambiar colores y apariencia. La paleta principal está agrupada al principio en `:root`.
6. Si cambiás el nombre o la descripción del sitio, actualizá también el `<title>` y la meta descripción del `<head>`.

## Cómo está organizado el CSS

Los estilos viven en `style.css`, enlazado desde el `<head>` de `index.html`. Está dividido en bloques numerados para que puedas ubicar cada parte:

1. **Paleta y medidas (`:root`)**: variables de color y familias tipográficas que reutiliza el resto del archivo.
2. **Fondo**: `longhorn.jpg` a pantalla completa con una capa oscura ligera para mantener el contraste.
3. **Ventana principal**: tamaño, esquinas redondeadas, vidrio oscuro, contorno brillante y reflejo metálico superior.
4. **Cabecera**: nombre, monograma y punto de disponibilidad.
5. **Navegación**: menú horizontal y botones biselados con degradado, brillo y estados al pasar el cursor.
6. **Presentación**: título, texto, botones de llamada a la acción e imagen centrada con fondo transparente y sombra.
7. **Secciones personales**: barras de título oscuras, separadores, texto biográfico y etiquetas de habilidades.
8. **Proyectos**: tarjetas oscuras con bordes verdes y miniaturas abstractas que podés sustituir por tus imágenes.
9. **Contacto y pie**: enlaces de contacto y cierre de la ventana.
10. **Ajustes de pantalla**: reorganiza columnas y espacios para tabletas y celulares.
11. **Accesibilidad**: reduce el movimiento si el sistema operativo tiene activada esa preferencia.

## Publicar en GitHub Pages

1. Subí los archivos al repositorio de GitHub.
2. En el repositorio, abrí **Settings → Pages**.
3. En **Build and deployment**, elegí **Deploy from a branch**, seleccioná la rama principal y la carpeta `/ (root)`, y guardá.
4. GitHub Pages publicará el sitio y mostrará su dirección en la misma sección.

No hace falta instalar paquetes ni ejecutar un proceso de compilación. Asegurate de subir `index.html`, `style.css`, `longhorn.jpg` y `Sin título.png` juntos; GitHub Pages los publica desde el propio repositorio.
