# Ocarina Móvil

Centro de acceso móvil a los proyectos, contenidos y universos de Ocarina Producciones.

## Ley principal
**Toda decisión se diseña primero para el teléfono.** La versión de escritorio es una adaptación posterior, nunca el punto de partida.

## Experiencia móvil
- Diseño mobile-first y navegación inferior accesible con el pulgar.
- Controles táctiles amplios, lectura cómoda y una acción clara por bloque.
- Buscador global, filtros temáticos y orden por relevancia o alfabeto.
- Catálogo progresivo: muestra 12 proyectos y permite cargar más.
- Guardados locales sin cuenta, registro ni envío de datos personales.
- Atajos a radio, YouTube, Instagram y Facebook.
- Compartir desde el menú nativo del teléfono cuando el navegador lo permite.
- Detección de conexión y mensajes breves.
- PWA con instalación opcional y caché básica de recursos.
- Respeto por las preferencias de movimiento reducido y controles accesibles.

## Catálogo
El archivo projects.js contiene el catálogo independiente de la interfaz. Actualmente incluye 54 repositorios localizados en la cuenta y clasificados como Núcleo, Archivo o Colaboraciones.

La inclusión en el archivo no significa que un proyecto esté terminado, activo o publicado. Cuando no existe un sitio público verificado, el acceso lleva al repositorio de desarrollo de GitHub y se identifica como tal.

## Estructura
- index.html: estructura semántica, portada y navegación.
- styles.css: sistema visual mobile-first, accesibilidad y adaptación a pantallas amplias.
- projects.js: catálogo de proyectos, separado de la presentación.
- app.js: búsqueda, filtros, orden, favoritos, compartir, instalación y navegación.
- manifest.webmanifest: identidad instalable.
- sw.js: caché local y funcionamiento básico sin conexión.
- assets/icon.svg: icono vectorial.
- docs/ARQUITECTURA-MOVIL.md: reglas técnicas y de experiencia.

## Privacidad
No hay inicio de sesión, formularios, analítica, perfiles ni envío de favoritos a servidores. Los favoritos se guardan solamente en el almacenamiento local del navegador de ese dispositivo.

## Publicación
En GitHub: Settings → Pages → Deploy from a branch → main → / (root).

URL prevista: https://eliasmartinezcultural-glitch.github.io/OCARINA---MOVIL/

## Estado de esta entrega
Versión 0.3: catálogo ampliado, filtros, búsqueda, guardados locales, navegación móvil, instalación guiada y atajos PWA. La verificación de cada proyecto público y la revisión de contenidos siguen pendientes; no se declara que la publicación de Pages esté activa hasta comprobarla.
