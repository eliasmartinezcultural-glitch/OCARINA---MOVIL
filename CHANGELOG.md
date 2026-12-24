# Registro de cambios · Ocarina Móvil

## Versión 1.18 · Tender puentes
**Identidad de producto:** herramienta comunitaria gratuita, local, mobile-first y accesible.

### Motor y coherencia de versión
- La versión única del producto se define en `projects.js` mediante `OCARINA_VERSION`.
- El pie de página toma el número de versión desde el motor; el HTML conserva un valor de respaldo.
- La caché del Service Worker se identifica como `ocarina-movil-v118` para invalidar recursos anteriores.
- La validación automática comprueba que motor, interfaz, manifiesto, catálogo, privacidad y caché estén alineados.

### Experiencia pública
- Se mantiene la puerta de entrada de Tender Puentes: utilidad comunitaria, cultura, historia, orientación, radio y producciones terminadas.
- Chañar HUB queda presentado como guía local externa.
- Agenda de contactos públicos en VCF y CSV, con fecha de consulta y referencias de origen.
- Línea de tiempo educativa inicial de San Patricio del Chañar y pregunta de aprendizaje.
- Ubicación GPS voluntaria, solicitada únicamente por acción expresa de la persona.
- Reproductor de Ocarina Radio flotante, ocultable y recuperable.

### Instalación y funcionamiento sin conexión
- La PWA precarga la interfaz, el motor, los estilos, la agenda, la privacidad y los recursos locales esenciales.
- Navegación y contenidos precargados pueden consultarse offline después de la primera instalación/carga online.
- Radio en vivo, YouTube, mapas externos y documentos alojados fuera de este sitio requieren conexión, salvo descarga previa del usuario.

### Privacidad y accesibilidad
- Sin registro ni perfiles.
- No se envían ni almacenan coordenadas desde Ocarina Móvil; abrir un mapa externo transfiere las coordenadas a ese servicio.
- Se conserva navegación táctil, teclado, foco visible, estados anunciados y diseño adaptable.

## Versión 1.4 · Tender puentes (base funcional)
- Incorporación inicial de agenda, Chañar HUB, historia local, ubicación voluntaria y preparación offline.

## Versión 1.3 · Una experiencia más completa
- Se incorpora un regalo documental gratuito de LIBRITO: Carta Orgánica Municipal de San Patricio del Chañar (PDF oficial de 44 páginas).
- Se identifica la procedencia institucional del documento.
- Se conserva el reproductor flotante de Ocarina Radio.

## Versión 1.2 · Ajustes de experiencia y radio
- El reproductor flotante se puede ocultar sin detener la transmisión y recuperar desde un acceso compacto.
- Se suma acceso directo a la radio online externa como alternativa.

## Versión 1.1 · Plataforma editorial móvil
- Portfolio audiovisual, cinco universos editoriales, servicios, territorio y comunidad.
- Reproductor de radio, compartir nativo, instalación PWA y detección offline.

## Versión 1.0 · Replanteo público
- Catálogo público separado de los repositorios y navegación mobile-first.

## Leyes permanentes del producto
1. Tender puentes: igualdad de acceso, utilidad pública y cercanía territorial.
2. El celular es el dispositivo principal; escritorio es una adaptación.
3. La interfaz debe ser simple; la arquitectura interna puede ser sofisticada.
4. Solo se publican producciones terminadas y destinos públicos comprobados.
5. Nunca se enlazan repositorios, ramas, commits, código fuente ni herramientas internas desde la experiencia pública.
6. Ocarina Móvil es independiente de Multiverso Ocarina y Sentinel.
7. No se exige registro para explorar.
8. No se afirma disponibilidad offline de servicios que dependen de internet.
9. No se declara publicada una versión hasta verificar el despliegue real.
