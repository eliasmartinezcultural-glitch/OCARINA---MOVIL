## Versión 1.29
- Ecosistema público de seis proyectos digitales y selección de producciones audiovisuales.
- Reproductor de Ocarina Radio con reproducción, silencio, volumen, reconexión, preferencias locales y compatibilidad Media Session cuando esté disponible.
- Enlaces externos con apertura segura y accesos rápidos desde la aplicación instalada.

# Ocarina Móvil

## Versión 1.28
- Renovación gráfica futurista y mobile-first con ilustración vectorial propia, texturas, luces y microanimaciones.
- Ajustes para pantallas pequeñas desde 320 px, zonas seguras y navegación táctil.
- Respeto por la preferencia del sistema de reducir movimiento.
- La dedicatoria a Rosa mantiene su tratamiento humano, legible y sin efectos invasivos.

## Versión 1.27
- Identidad pública: “Historias, personas y territorio”. Se retira el lema “Todo lo cercano, a mano”.
- Dedicatoria ampliada y jerarquizada para Rosa Benita Bustos, con retrato discreto y composición editorial propia.
- Enlace directo para compartir la página por WhatsApp con un mensaje breve y el vínculo oficial.
- Se actualizan metadatos para compartir, versión, caché offline y controles automáticos.

## Versión 1.26
- Se ajusta la presentación para describir a Ocarina como un emprendimiento independiente en crecimiento, sin sugerir una escala o comunidad que todavía no tiene.
- Se simplifican los textos de portada, recursos, producciones, contacto, cuaderno histórico y webgrafía.
- Se incorpora el retrato original de Rosa Benita Bustos en pequeño formato dentro de la dedicatoria.
- Se aclara que el sitio puede consultarse desde cualquier lugar con internet, pero su contenido está centrado en San Patricio del Chañar.
- Se conserva la experiencia breve, los tres materiales gratuitos y la adaptación móvil.

## Versión 1.25
- Tres regalos gratuitos: guía de contactos, cuaderno histórico y postal digital.
- Nueva Webgrafía Ocarina con búsqueda y filtros por historia, cultura, turismo y archivos.
- Dedicatoria a Rosa Benita Bustos y créditos de creación a Elías Martínez.
- Adaptación ampliada a teléfonos compactos, pantallas grandes, orientación horizontal, zonas seguras y accesibilidad.
- Edición estable 1.24 preservada en `release/1.24-estable`; desarrollo de esta etapa en `development/1.25`.

Experiencia pública móvil de Ocarina Producciones para acercar herramientas, historias, cultura y recursos gratuitos a San Patricio del Chañar.

## Criterio de producto
- La experiencia pública debe ser breve, clara y fácil de usar desde el primer contacto.
- La complejidad técnica, los diagnósticos, las auditorías y los registros de versiones permanecen en la documentación interna.
- No se exponen repositorios, código fuente ni herramientas internas en la interfaz pública.
- No se requiere cuenta ni registro.
- La ubicación solo se solicita mediante una acción voluntaria.
- La aplicación debe seguir ofreciendo recursos esenciales después de su primera carga.

## Versión 1.21
- Portada simplificada y reorganizada para priorizar acciones concretas.
- Accesos directos a Chañar HUB, agenda, historia, radio, ubicación y documento gratuito.
- Selección compacta de producciones y mundos Ocarina.
- Navegación inferior persistente y reproductor de radio flotante.
- Identidad visual mobile-first y diseño adaptativo.
- Se retiran del recorrido público los registros y explicaciones de mejoras.
- Caché PWA y validaciones automáticas alineadas a la nueva interfaz.

## Estructura
- `index.html`: experiencia pública.
- `styles.css`: sistema visual adaptable.
- `app.js`: navegación, instalación, radio, ubicación, interacciones y Service Worker.
- `projects.js`: versión y catálogo editorial.
- `sw.js`: caché y funcionamiento offline.
- `manifest.webmanifest`: configuración instalable.
- `scripts/` y `docs/`: control y documentación internos.

## Límites de conectividad
La radio en vivo, YouTube, mapas externos y documentos alojados fuera de este sitio necesitan conexión. La agenda y los recursos esenciales se preparan para uso offline después de la primera carga satisfactoria.

## Comprobación
Antes de dar por publicada una versión, deben pasar las validaciones del repositorio, terminar la publicación de GitHub Pages y verificarse la compilación desplegada en la URL pública. La prueba automática no sustituye una prueba real de instalación y uso en teléfonos.


## Ley Mundial de Diseño y Evolución

La identidad y los criterios obligatorios de interfaz están definidos en [DESIGN-LAW.md](./DESIGN-LAW.md). Ninguna mejora debe contradecir esa ley ni degradar capacidades aprobadas. Antes de publicar, ejecutar las validaciones y revisar la experiencia en móvil, tablet y escritorio.


### Capa de detalle visual 4.30

`identity-detailing.css` aporta microtexturas y terminaciones visuales. Se carga después de la identidad base, se incluye en el paquete offline y debe respetar siempre la [Ley Mundial de Diseño](./DESIGN-LAW.md).
