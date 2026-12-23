# Ocarina Móvil

Plataforma pública mobile-first para descubrir producciones terminadas, universos editoriales y canales oficiales de Ocarina Producciones.

## Ley pública
- La aplicación muestra experiencias públicas y producciones terminadas.
- Nunca enlaza repositorios, ramas, commits, código fuente ni herramientas internas.
- Un proyecto no ingresa al catálogo por el solo hecho de existir en GitHub.
- Los destinos se verifican antes de publicarse.
- Multiverso Ocarina es una referencia independiente; no se conecta ni se modifica desde este proyecto.

## Experiencia móvil
- Navegación inferior fija y controles táctiles.
- Portfolio audiovisual con enlaces directos a videos públicos.
- Puertas a Cultura, Recuerda, Descubre, Archivo y Servicios.
- Reproductor flotante de Ocarina Radio, con volumen y opción de ocultar/recuperar.
- Instalación PWA, compartir nativo y estado de conexión.
- Diseño responsive, safe areas, foco visible y reducción de movimiento.
- Sin cuentas, seguimiento, analítica invasiva ni envío de preferencias.

## Arquitectura
- index.html: estructura y navegación.
- styles.css: identidad visual independiente de Multiverso.
- projects.js: catálogo editorial, enlaces, producciones, universos y servicios.
- app.js: renderizado, navegación, radio, instalación, compartir y conexión.
- sw.js: caché offline y actualización de recursos.
- manifest.webmanifest: instalación PWA.
- scripts/validate-catalog.mjs: control de calidad del contenido público.
- .github/workflows/validate.yml: validación automática.

## Privacidad
Las únicas preferencias locales son las necesarias para recordar si el usuario ocultó el reproductor de radio. No se crean perfiles ni se envían esos datos. Los servicios externos aplican sus propias políticas.

## Importante sobre el código fuente
Este repositorio de GitHub es público y su código puede consultarse directamente desde GitHub. La aplicación no enlaza repositorios ni muestra herramientas internas, pero la interfaz pública por sí sola no puede ocultar el código de un repositorio público. Para ocultar el código fuente habría que separar el desarrollo privado de la publicación pública y revisar el alojamiento.

## Publicación
GitHub Pages, rama main, raíz del repositorio. URL prevista: https://eliasmartinezcultural-glitch.github.io/OCARINA---MOVIL/

## Incorporar una producción
1. Confirmar que está terminada y publicada.
2. Probarla desde un teléfono.
3. Verificar el destino público.
4. Redactar título y descripción comprobables.
5. Añadirla al catálogo.
6. Ejecutar validaciones y revisar la versión desplegada.
