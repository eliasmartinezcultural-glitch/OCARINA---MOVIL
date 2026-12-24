# Arquitectura de Ocarina Móvil · Versión 1.20

## Propósito
Ocarina Móvil es una herramienta pública, gratuita, local y mobile-first para tender puentes de igualdad mediante utilidad cotidiana, orientación, aprendizaje, cultura, memoria, radio y entretenimiento. No es solamente una vidriera de la productora.

## Principio de producto
- Frente simple, motor ordenado y sofisticado.
- Acciones claras, lectura accesible y controles cómodos para personas con distintos niveles de alfabetización digital.
- San Patricio del Chañar como territorio de pertenencia y contenido.
- Sin registro obligatorio ni perfiles.
- El celular es el dispositivo principal; escritorio es una adaptación.
- Ocarina Móvil no se conecta técnica ni visualmente con Multiverso Ocarina o Sentinel.

## Fuente única de versión y catálogo
`projects.js` es la fuente de configuración editorial y versión:
- `OCARINA_VERSION`: versión oficial que consume el pie de página.
- `OCARINA_SITE`: sitio central de Ocarina Producciones.
- `OCARINA_STREAM`: fuente de audio.
- `OCARINA_WORKS`: producciones audiovisuales terminadas.
- `OCARINA_UNIVERSES`: experiencias editoriales públicas.
- `OCARINA_SERVICES`: líneas profesionales.
- `OCARINA_LINKS`: destinos públicos verificados.

## Capas del motor
- `index.html`: estructura semántica, contenido, navegación, versión superior visible y accesos.
- `styles.css`: sistema visual, mobile-first, contraste, tamaños táctiles, foco y adaptación.
- `projects.js`: configuración central, versión y catálogo editorial.
- `app.js`: renderizado del catálogo, navegación, compartir, instalación, radio, conexión, ubicación voluntaria y microinteracciones educativas.
- `sw.js`: ciclo de vida PWA, caché versionada, actualización, shell esencial y recuperación de navegación offline.
- `manifest.webmanifest`: nombre, alcance, orientación, modo de instalación e icono.
- `agenda-contactos-chanar.vcf`: agenda importable en teléfonos.
- `agenda-contactos-chanar.csv`: agenda consultable como planilla.
- `privacidad.html`: explicación pública de datos y servicios externos.
- `scripts/validate-catalog.mjs`: pruebas estructurales y de coherencia.
- `.github/workflows/validate.yml`: validación automática en GitHub Actions.
- `CHANGELOG.md`: registro de versiones.

## Módulos públicos
1. Tender Puentes: acceso a herramientas comunitarias.
2. Chañar a mano: acceso a Chañar HUB y agenda descargable.
3. Memoria Chañarense: historia local y actividades educativas.
4. Orientación: geolocalización voluntaria del dispositivo.
5. Ocarina Radio: reproducción explícita, volumen, ocultar y recuperar.
6. Regalos Ocarina: materiales documentales gratuitos.
7. Producciones y universos: catálogo de experiencias y trabajos terminados.
8. Comunidad y contacto: participación y vías oficiales.

## Funcionamiento sin conexión
El Service Worker instala primero un shell esencial (portada, estilos, catálogo, motor, manifiesto e icono) solicitando cada recurso con `cache: reload` para evitar reutilizar respuestas HTTP antiguas. Luego intenta guardar recursos complementarios sin bloquear la instalación si alguno falla. El motor solicita una comprobación de actualización al registrar el Service Worker (`updateViaCache: none`). La navegación offline recupera la ruta guardada o vuelve a la portada local. Una vez instalada y abierta online, la interfaz y los recursos que se hayan guardado pueden seguir disponibles sin conexión.
No se promete offline para transmisión de radio, plataformas audiovisuales, mapas externos ni documentos alojados en otros dominios. Para mapas sin conexión se requiere una futura base cartográfica local o un paquete descargable con licencias y atribuciones resueltas.

## Privacidad
- No se crean cuentas ni perfiles.
- La ubicación se solicita únicamente por acción explícita.
- Ocarina Móvil no guarda ni envía las coordenadas a sus servidores.
- Si la persona abre un mapa externo, el enlace incluye las coordenadas y rige la política del proveedor externo.
- El audio nunca comienza automáticamente.
- Las preferencias del reproductor se guardan localmente en el dispositivo.

## Registro público de mejoras
La portada muestra el historial funcional de las versiones 1.18, 1.19 y 1.20, con límites offline explícitos. El número superior enlaza a ese registro.

## Reglas de publicación
1. Solo mostrar experiencias terminadas y verificadas.
2. No enlazar repositorios, ramas, commits, código fuente ni herramientas internas desde la interfaz pública.
3. No confundir la existencia de código con la publicación efectiva.
4. Verificar el deployment y probarlo desde un dispositivo antes de declarar una versión disponible.
5. Mantener una única fuente para la versión y ejecutar las pruebas antes de cada publicación.

## Límite del alojamiento
El repositorio que sirve GitHub Pages es público y su código puede consultarse directamente en GitHub. La interfaz no enlaza repositorios ni muestra herramientas internas, pero no puede ocultar el código de un repositorio público. La separación del código privado requiere una arquitectura de publicación diferente.
