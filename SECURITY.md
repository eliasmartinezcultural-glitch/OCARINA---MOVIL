# Seguridad y mantenimiento de Ocarina Móvil

## Alcance
Ocarina Móvil es un sitio estático publicado en GitHub Pages. No mantiene cuentas de usuario, procesa pagos ni recibe formularios personales. La ubicación solo se consulta cuando la persona toca el botón correspondiente; el resultado se muestra en el dispositivo y no se envía a Ocarina.

## Reglas obligatorias
- No guardar contraseñas, tokens, claves API, credenciales ni datos privados en este repositorio.
- No incorporar bibliotecas, scripts, fuentes ni widgets externos sin necesidad, evaluación y atribución.
- Los enlaces que abren pestañas externas deben usar `rel="noopener noreferrer"`.
- El Service Worker solo administra solicitudes GET del mismo origen y no almacena respuestas de error.
- Toda versión debe tener un nombre de caché nuevo y una lista de recursos esenciales comprobada.
- Las consultas de búsqueda y preferencias de lectura permanecen localmente en el dispositivo.
- Los permisos de ubicación se solicitan únicamente por acción explícita. No solicitar cámara ni micrófono.
- No sumar rastreadores ni telemetría personal.

## Publicación estable
1. Inspeccionar la versión vigente y conservar el último commit estable.
2. Sincronizar versión visible, motor, catálogo, manifiesto, caché, changelog y documentación.
3. Ejecutar las comprobaciones automáticas de sintaxis, contenido, enlaces, accesibilidad estructural y paquete offline.
4. Esperar el resultado exitoso de validación y despliegue de GitHub Pages.
5. Comprobar que la página pública entrega la versión y los recursos nuevos.
6. Revisar en un teléfono real navegación, tamaño de texto, controles, radio y modo sin conexión.
7. Si algo falla, revertir al último commit estable y corregir antes de volver a publicar.

## Límites de la plataforma
GitHub Pages no permite definir cabeceras HTTP personalizadas desde los archivos del sitio. Por eso este repositorio no debe afirmar que aplica HSTS, CSP, X-Frame-Options o X-Content-Type-Options mediante metadatos HTML. Para esas cabeceras se necesitaría un servicio de alojamiento o proxy que permita configurarlas.

## Reporte responsable
Si se detecta una vulnerabilidad, no publicar claves, datos personales ni instrucciones explotables en una incidencia pública. Utilizar el canal privado de reporte de seguridad de GitHub si está habilitado para el repositorio; de lo contrario, contactar al responsable por un canal privado verificado.
