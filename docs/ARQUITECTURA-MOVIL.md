# Arquitectura de Ocarina Móvil · Versión 1.2

## Propósito
Ser la puerta de entrada móvil a las producciones terminadas, los universos editoriales y los servicios profesionales de Ocarina Producciones.

## Leyes mundiales
1. El teléfono es el dispositivo principal; escritorio es una adaptación.
2. Solo se publican producciones terminadas y destinos públicos comprobados.
3. La aplicación nunca enlaza repositorios, ramas, commits, código fuente ni herramientas internas.
4. La identidad visual es independiente de Multiverso Ocarina.
5. Cada pantalla tiene jerarquía clara y acciones táctiles cómodas.
6. La navegación frecuente queda al alcance del pulgar.
7. El sitio debe ser liviano y tolerante a conexiones variables.
8. No se exige registro para explorar.
9. No se inicia audio automáticamente; la persona decide reproducir.
10. La persona puede ocultar o recuperar el reproductor flotante.
11. No se afirma que una página o proyecto esté publicado sin verificarlo.
12. Los servicios externos conservan sus propias condiciones y políticas.

## Arquitectura de contenidos
- Inicio: identidad, propuesta y acceso.
- Producciones: piezas audiovisuales concretas con destino directo a YouTube.
- Universos: Cultura, Recuerda, Descubre, Archivo y Servicios.
- Qué hacemos: seis líneas de trabajo tomadas del sitio oficial.
- Territorio: identidad local y mirada regional.
- Comunidad: invitación a proponer historias.
- Contacto: WhatsApp, correo y redes oficiales.
- Radio: reproductor flotante con control de volumen y ocultar/recuperar.

## Sistema visual
Grafito profundo, lima eléctrica, violeta y marfil. Tipografía de sistema, composición editorial, contraste alto, módulos de lectura breve y controles grandes. No reutiliza la estética de Multiverso Ocarina.

## Datos
projects.js es la fuente única del contenido editorial:
- OCARINA_WORKS: producciones audiovisuales con IDs públicos de YouTube.
- OCARINA_UNIVERSES: destinos de los espacios del sitio oficial.
- OCARINA_SERVICES: líneas de servicio.
- OCARINA_LINKS: canales y puertas públicas verificadas.
- OCARINA_STREAM: transmisión de audio utilizada por el sitio oficial.

## Rendimiento y accesibilidad
JavaScript sin bibliotecas externas, imágenes diferidas, miniaturas en lugar de iframes de reproducción automática, CSS responsive, safe areas, foco visible, navegación por teclado, reduced motion, PWA y caché offline de recursos esenciales.

## Privacidad
No se solicitan cuentas ni datos personales. Solo se guarda localmente la preferencia de ocultar el reproductor. El audio requiere una acción explícita. Los enlaces externos pueden aplicar sus propias políticas.

## Límite técnico del repositorio
El repositorio que aloja GitHub Pages es público y el código fuente puede consultarse directamente desde GitHub. La aplicación no enlaza repositorios ni muestra herramientas internas, pero la interfaz por sí sola no puede ocultar el código de un repositorio público.

## Incorporación de una producción
1. Confirmar que esté terminada.
2. Probarla desde un teléfono.
3. Verificar que el destino sea público y estable.
4. Redactar una descripción comprobable.
5. Añadir la ficha al catálogo.
6. Ejecutar validaciones y revisar el despliegue real.
