# Arquitectura y ley móvil de Ocarina Móvil

## 1. Principio inviolable

Ocarina Móvil se diseña desde el teléfono hacia afuera. Cada pantalla, componente, interacción y decisión técnica debe funcionar primero en un celular real, con pantalla pequeña, conexión variable y uso táctil. La versión de escritorio es una ampliación progresiva.

## 2. Reglas de experiencia

1. **Una tarea principal por pantalla.** Evitar competir por la atención.
2. **Navegación persistente.** Accesos inferiores para Inicio, Universos, Guardados y Contacto.
3. **Uso con una mano.** Acciones frecuentes en zonas cómodas para el pulgar.
4. **Controles táctiles claros.** Objetivo recomendado de 44 × 44 px o mayor.
5. **Lectura breve y escaneable.** Títulos claros, párrafos cortos y jerarquía consistente.
6. **Carga progresiva.** Mostrar una primera tanda y permitir descubrir el resto.
7. **Sin registro obligatorio.** La exploración pública no exige cuenta.
8. **Sin falsas promesas.** Diferenciar un proyecto publicado, un repositorio, un experimento y un archivo histórico.
9. **Conectividad realista.** Evitar fuentes remotas y dependencias innecesarias; ofrecer recursos básicos cacheados.
10. **Accesibilidad.** Etiquetas, foco visible, contraste, semántica y respeto por movimiento reducido.

## 3. Mapa de información

- Inicio: identidad, propósito y accesos principales.
- Accesos rápidos: radio, video y redes.
- Universos: catálogo completo, búsqueda, filtros y orden.
- Guardados: favoritos persistidos en el dispositivo.
- Quiénes somos: presentación breve de Ocarina.
- Contacto: canal de contacto y colaboraciones.

## 4. Arquitectura de código

La información no debe quedar mezclada con el diseño:
- projects.js: fuente única del catálogo.
- app.js: lógica de interfaz.
- styles.css: tokens visuales, componentes y adaptación responsive.
- index.html: estructura semántica.
- manifest.webmanifest: instalación.
- sw.js: caché de recursos y actualización de versión.

## 5. Rendimiento

- Sin bibliotecas JavaScript externas para funciones básicas.
- Sin fuentes web obligatorias.
- Sin imágenes pesadas de fondo en la portada.
- Catálogo renderizado desde datos locales.
- Renderizado inicial limitado a 12 fichas.
- Recursos esenciales precargados por Service Worker.
- Estilos adaptables con CSS y sin dependencias.

## 6. Privacidad

Los favoritos se guardan en localStorage del navegador. No se transmiten a Ocarina. No se solicitan datos personales para navegar. Compartir utiliza la función nativa del dispositivo si está disponible.

## 7. Revisión editorial del catálogo

Cada entrada nueva debe tener:
- Nombre reconocible.
- Categoría.
- Descripción corta y comprobable.
- URL de destino.
- Grupo editorial: Núcleo, Archivo o Colaboraciones.
- Estado real verificado antes de llamarlo “activo”, “publicado” o “terminado”.

La presencia de un repositorio no prueba que exista una web pública. Hasta verificarla, el botón debe decir “Ver desarrollo en GitHub”.

## 8. Pruebas antes de publicar

- Android: Chrome, pantalla angosta y pantalla grande.
- iPhone: Safari, safe areas y compartir.
- Navegación con teclado y lector de pantalla.
- Modo sin conexión después de la primera carga.
- Búsqueda, filtros, favoritos y limpieza de búsqueda.
- Enlaces externos y apertura en nueva pestaña.
- Instalación y actualización de la PWA.
- GitHub Pages: confirmar que el sitio realmente publica la rama main.

## 9. Próxima evolución

1. Verificar el destino público de cada universo.
2. Añadir capturas o imágenes livianas solo cuando estén disponibles y autorizadas.
3. Crear fichas propias para los proyectos centrales con descripción, estado, novedades y botón de entrada.
4. Añadir un índice de novedades curado, no un feed pesado.
5. Revisar accesibilidad y rendimiento en teléfonos de baja capacidad.
