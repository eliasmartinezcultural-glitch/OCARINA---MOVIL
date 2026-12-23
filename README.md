# Ocarina Móvil

Experiencia pública mobile-first para descubrir las producciones y canales oficiales de Ocarina Producciones.

## Regla pública
La aplicación muestra únicamente experiencias y canales públicos con destino verificado. Nunca publica enlaces a repositorios, código fuente, ramas, commits, herramientas internas ni proyectos incompletos. La existencia de un repositorio o una configuración de Pages no demuestra que una producción esté terminada.

## Ley de diseño
El teléfono es el dispositivo principal. Escritorio es una adaptación posterior. La interfaz prioriza lectura clara, navegación táctil, una acción principal por bloque, carga ligera, safe areas y accesibilidad.

## Experiencia
- Identidad visual independiente de Multiverso Ocarina.
- Navegación inferior persistente.
- Presentación editorial de las producciones.
- Accesos públicos a YouTube, radio online, Instagram y Facebook.
- Compartir mediante funciones nativas cuando estén disponibles.
- PWA instalable y caché básica de recursos.
- Sin cuentas, sin perfiles y sin envío de favoritos o datos personales.

## Catálogo público
El archivo projects.js contiene exclusivamente puertas públicas verificadas. Los proyectos que aún no tienen una versión pública terminada permanecen fuera de la aplicación. La revisión de nuevos destinos se realiza antes de publicarlos.

## Arquitectura
- index.html: estructura de la experiencia.
- styles.css: identidad visual y adaptación responsive.
- projects.js: catálogo de destinos públicos.
- app.js: renderizado, compartir, navegación y PWA.
- manifest.webmanifest: instalación.
- sw.js: caché de recursos esenciales.
- assets/icon.svg: icono.

## Publicación
GitHub Pages: rama main, directorio raíz. URL prevista: https://eliasmartinezcultural-glitch.github.io/OCARINA---MOVIL/

## Privacidad y límites
La navegación no requiere registro y no incorpora analítica propia. Los servicios externos enlazados pueden aplicar sus propias políticas. El repositorio que aloja el sitio es público; por lo tanto, su código fuente sigue siendo visible en GitHub para quien visite directamente el repositorio. La interfaz pública de Ocarina Móvil no enlaza ni expone ese repositorio.

## Criterio editorial
Cada nueva producción debe tener nombre, descripción comprobable, categoría, destino público funcional y revisión antes de su incorporación. No se inventan estados de publicación.