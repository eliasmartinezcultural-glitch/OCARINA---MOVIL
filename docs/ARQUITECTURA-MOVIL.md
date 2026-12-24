# Arquitectura interna · Ocarina Móvil

## Versión 1.21

### Experiencia pública
La interfaz se reduce a cinco destinos principales: inicio, herramientas, historia, Ocarina y contacto. La portada prioriza accesos directos y evita mostrar auditorías, registros de cambios o explicaciones del sistema.

### Catálogo
`projects.js` mantiene una única fuente de versión y los catálogos editoriales de producciones, mundos, servicios y enlaces verificados.

### Aplicación
`app.js` gestiona la instalación, compartir, estado de conectividad, navegación, radio, ubicación voluntaria, pregunta educativa y registro del Service Worker. Los módulos son opcionales si el contenedor visual correspondiente no existe.

### Offline
`sw.js` mantiene un shell esencial separado de recursos complementarios. La instalación descarga los recursos esenciales con `cache: reload`; los complementarios no bloquean la instalación. La activación limpia cachés anteriores y toma el control de clientes.

### Privacidad
No hay cuentas ni perfiles. La ubicación solo se solicita al tocar el control. Las coordenadas no se guardan ni se envían a Ocarina. Al abrir un mapa externo, la persona sale del dominio de Ocarina.

### Límites
Radio en vivo, YouTube, mapas y documentos externos requieren internet. El uso offline se limita a los recursos que el Service Worker logra almacenar en el dispositivo.

### Control de calidad
Las pruebas comprueban versión, catálogo, IDs, enlaces, recursos esenciales, manifiesto, caché, componentes públicos y ausencia de información técnica de versiones en la interfaz.
