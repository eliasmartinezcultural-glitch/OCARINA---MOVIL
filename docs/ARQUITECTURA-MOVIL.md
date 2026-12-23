# Arquitectura de Ocarina Móvil

## Propósito
Ser la puerta móvil pública a las producciones terminadas de Ocarina Producciones.

## Leyes mundiales
1. El teléfono es el dispositivo principal; escritorio es adaptación.
2. Solo se publican experiencias terminadas con destino público comprobado.
3. No se muestran repositorios, código, ramas, commits, herramientas internas ni prototipos.
4. La estética es independiente de Multiverso Ocarina.
5. Cada pantalla tiene jerarquía visual y una acción clara.
6. La navegación frecuente queda al alcance del pulgar.
7. El sitio debe ser ligero y tolerante a conexiones variables.
8. No exigir registro para explorar.
9. No afirmar estados de publicación sin verificación.
10. Los servicios externos conservan sus propias condiciones.

## Mapa
- Inicio: identidad, propósito y entrada.
- Explorar: puertas a producciones y canales públicos.
- Qué hacemos: audiovisual, cultura, territorio y experiencias digitales.
- Comunidad: invitación a compartir historias y propuestas.
- Contacto: canales oficiales.

## Sistema visual
Grafito como base, lima eléctrica para acciones y foco, violeta para contraste. Tipografía de sistema, composición editorial y módulos táctiles.

## Catálogo público
projects.js es la fuente única de destinos públicos. Cada elemento requiere ID, título, descripción, categoría, URL HTTPS, acción y verified=true. No debe incluir URLs de GitHub. La validación automática bloquea repositorios y destinos que no sean HTTPS.

## Rendimiento y accesibilidad
JavaScript sin bibliotecas externas, CSS responsive, safe areas, foco visible, navegación por teclado, reduced motion, PWA con caché de recursos esenciales y compartir nativo cuando está disponible.

## Privacidad y límite técnico
No se solicitan cuentas ni datos personales. La aplicación no envía favoritos ni historial a servidores. Los enlaces externos pueden aplicar sus propias políticas. El repositorio público que aloja GitHub Pages deja visible el código fuente si alguien lo busca directamente en GitHub; no enlazarlo desde la aplicación no equivale a ocultarlo técnicamente.

## Incorporación de una producción
1. Comprobar que esté terminada.
2. Probar el destino desde un teléfono.
3. Verificar que sea público y estable.
4. Redactar una descripción comprobable.
5. Añadir la ficha al catálogo.
6. Ejecutar validaciones y probar la publicación.