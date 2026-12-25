# Arquitectura interna · Ocarina Móvil

## Versión 4.11 · Sistema visual y núcleo compartido

### Principios
- La interfaz pública no expone diagnósticos, arquitectura, registros técnicos ni herramientas internas.
- Los módulos se mantienen desacoplados y se comunican mediante servicios compartidos.
- La ausencia de una API del navegador no debe impedir que el resto de la aplicación funcione.
- Las preferencias son locales y no requieren cuentas ni transmisión a servidores de Ocarina.

### Núcleo (core.js)
- **Almacenamiento:** lectura, escritura, borrado y JSON con protección ante restricciones del navegador y respaldo temporal en memoria.
- **Eventos internos:** suscripciones cancelables y emisión aislada de errores de los listeners.
- **Conectividad:** estado online/offline y suscripción centralizada.
- **Ciclo de vida:** visibilidad, pagehide y pageshow para pausar o reanudar tareas no esenciales.
- **Capacidades:** detección de funciones disponibles sin asumir que todos los dispositivos son iguales.
- **Diagnóstico local:** registro circular limitado, sin telemetría ni envío de datos personales.

### Aplicación (app.js)
Gestiona la presentación y las interacciones públicas: catálogo, compartir, instalación, navegación, radio, ubicación voluntaria, contenidos y registro del Service Worker. Consume servicios del núcleo y conserva un fallback para carga parcial.

### Catálogo (projects.js)
Única fuente de versión y datos editoriales de producciones, proyectos, servicios, enlaces y regalos.

### Offline (sw.js)
Mantiene un shell esencial y recursos complementarios. La instalación de una nueva caché debe completarse antes de activar la nueva versión; la activación limpia únicamente cachés anteriores con el prefijo propio de Ocarina. Los servicios externos continúan dependiendo de internet.

### Persistencia y privacidad
No hay cuentas ni perfiles. La ubicación solo se solicita mediante una acción voluntaria; las coordenadas no se almacenan ni se envían a Ocarina. Las preferencias del reproductor permanecen en el dispositivo.

### Calidad y publicación
Las validaciones automáticas comprueban sintaxis, catálogo, versión, manifiesto, estructura pública, núcleo, caché y recursos esenciales. La verificación de Pages comprueba que la compilación publicada coincida con el identificador del repositorio. Una prueba real en teléfonos sigue siendo necesaria para confirmar instalación, audio y comportamiento offline.
