# Ocarina Móvil · Versión 1.20

**Tender puentes.** Herramienta pública, gratuita, local y mobile-first para acercar utilidad, cultura, historia, orientación, radio y entretenimiento a la comunidad.

## Ley pública
- La experiencia debe servir a personas con distintos niveles de alfabetización digital.
- La interfaz es simple; el motor y la estructura se mantienen ordenados y verificables.
- Solo se muestran experiencias terminadas y destinos públicos comprobados.
- Nunca se enlazan repositorios, ramas, commits, código fuente ni herramientas internas desde la aplicación.
- Multiverso Ocarina y Sentinel permanecen independientes.
- No se exige registro ni se crean perfiles.
- No se promete conexión offline para servicios que dependen de internet.

## Módulos
- Tender Puentes: accesos directos a recursos.
- Chañar a mano: Chañar HUB y agenda pública descargable VCF/CSV.
- Memoria Chañarense: historia local y microaprendizaje.
- Orientación: ubicación voluntaria del dispositivo.
- Ocarina Radio: reproductor flotante, volumen, ocultar y recuperar.
- Regalos Ocarina: documentos y recursos gratuitos.
- Producciones, universos editoriales, comunidad y contacto.

## Mejoras visibles hasta 1.20
La portada incorpora un registro público de las versiones 1.18, 1.19 y 1.20. El indicador superior lleva a ese registro. El Service Worker solicita recursos esenciales sin reutilizar respuestas HTTP antiguas y el flujo de publicación incorpora una comprobación posterior del sitio público.

## Arquitectura
- `index.html`: estructura semántica y navegación.
- `styles.css`: identidad visual y responsive mobile-first.
- `projects.js`: fuente única de versión, configuración y catálogo.
- `app.js`: motor de interacción, renderizado, instalación, radio, geolocalización y estados.
- `sw.js`: PWA, caché versionada y soporte offline.
- `manifest.webmanifest`: instalación e identidad de la aplicación.
- `agenda-contactos-chanar.vcf` / `agenda-contactos-chanar.csv`: agenda descargable.
- `privacidad.html`: transparencia de datos.
- `scripts/validate-catalog.mjs`: validación estructural.
- `.github/workflows/validate.yml`: control automático.
- `docs/ARQUITECTURA-MOVIL.md`: especificación técnica y reglas de producto.

## Versión
La fuente única es `window.OCARINA_VERSION` en `projects.js`. El motor actualiza el rótulo visible y el Service Worker utiliza una caché vinculada a la versión.

## Offline real: límites
Después de instalar y abrir la aplicación con conexión, la interfaz y los recursos locales precargados pueden consultarse offline. La radio, YouTube, los mapas externos y los documentos servidos desde otros dominios necesitan conexión, salvo descarga previa del usuario.

## Privacidad
No hay cuentas ni perfiles. La geolocalización solo se solicita por acción explícita. Ocarina Móvil no guarda ni envía coordenadas; abrir un mapa externo transfiere las coordenadas al proveedor del mapa.

## Código y publicación
El repositorio de GitHub Pages es público y su código puede consultarse en GitHub. La interfaz pública no enlaza el repositorio, pero no puede ocultar el código de un repositorio público.
No se considera publicada una versión hasta verificar el deployment real y probar la experiencia pública.
