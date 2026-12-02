# Portafolio personal

Sitio estático hecho con HTML y CSS, sin frameworks, dependencias ni backend. Está preparado para publicarse en GitHub Pages. El diseño usa una ventana de vidrio oscuro y un fondo abstracto de color hecho únicamente con CSS.

## Personalización rápida

1. Abrí `index.html` y reemplazá `Tu Nombre`, `[tu profesión o especialidad]` y los textos de ejemplo por tu información.
2. Actualizá las tarjetas de proyectos: título, descripción, año y enlaces. Podés cambiar las ilustraciones de muestra por imágenes tuyas.
3. Cambiá `hola@tudominio.com`, LinkedIn y GitHub por tus datos y perfiles reales.
4. Para usar tu foto, guardala en el repositorio y reemplazá el bloque `.portrait` por una etiqueta `<img>` con la ruta de esa imagen. Podés ajustar el recorte con `object-fit: cover`.
5. Editá `style.css` para cambiar colores y apariencia. La paleta principal está agrupada al principio en `:root`.
6. Si cambiás el nombre o la descripción del sitio, actualizá también el `<title>` y la meta descripción del `<head>`.

## Cómo está organizado el CSS

Los estilos viven en `style.css`, enlazado desde el `<head>` de `index.html`. Está dividido en bloques numerados para que puedas ubicar cada parte:

1. **Paleta y medidas (`:root`)**: variables de color y familias tipográficas que reutiliza el resto del archivo.
2. **Fondo de color**: degradados verdes y dos formas luminosas abstractas; no usa imágenes.
3. **Ventana principal**: tamaño, esquinas redondeadas, transparencia, desenfoque y reflejo del panel central.
4. **Cabecera**: nombre, monograma y punto de disponibilidad.
5. **Navegación**: botones con bordes, degradado y brillo tipo interfaz clásica; también define sus estados al pasar el cursor.
6. **Presentación**: título, texto, botones de llamada a la acción y marco temporal de la foto.
7. **Secciones personales**: separadores, títulos, texto biográfico y etiquetas de habilidades.
8. **Proyectos**: tarjetas de vidrio y miniaturas abstractas que podés sustituir por tus imágenes.
9. **Contacto y pie**: enlaces de contacto y cierre de la ventana.
10. **Ajustes de pantalla**: reorganiza columnas y espacios para tabletas y celulares.
11. **Accesibilidad**: reduce el movimiento si el sistema operativo tiene activada esa preferencia.

## Publicar en GitHub Pages

1. Subí los archivos al repositorio de GitHub.
2. En el repositorio, abrí **Settings → Pages**.
3. En **Build and deployment**, elegí **Deploy from a branch**, seleccioná la rama principal y la carpeta `/ (root)`, y guardá.
4. GitHub Pages publicará el sitio y mostrará su dirección en la misma sección.

No hace falta instalar paquetes ni ejecutar un proceso de compilación. Asegurate de subir `index.html` y `style.css` juntos; GitHub Pages los publica desde el propio repositorio.
