# Ley Mundial de Diseño y Evolución — Ocarina Móvil

**Documento rector · Versión 1.15 · Actualizada para Ocarina Móvil 4.48**

Esta ley rige toda decisión visual, funcional y editorial. Ninguna actualización puede degradar silenciosamente una capacidad aprobada. Si una propuesta contradice esta ley, se corrige o se documenta una excepción antes de incorporarla.

## 1. Propósito irrenunciable
Ocarina Móvil es un puente público entre las personas, la cultura y San Patricio del Chañar. Su lenguaje nace del encuentro entre **terruño y tecnología**. No debe parecer una plantilla tecnológica genérica ni una página rural decorada con efectos digitales. La tecnología debe sentirse como una herramienta que emerge del territorio: útil, clara, humana y contemporánea.

## 2. ADN visual obligatorio
- **Tierra profunda:** estructura, estabilidad y paisaje patagónico.
- **Arcilla, cobre y madera:** chacras, trabajo, memoria, materia y calidez.
- **Arena y tonos claros:** descanso visual, lectura y cercanía.
- **Azul profundo:** conocimiento, confianza y dimensión digital.
- **Azul eléctrico:** acciones, enlaces, señales e interacción; nunca ruido permanente.
- El azul no debe borrar al marrón; el marrón no debe apagar la legibilidad.
- Reutilizar tokens cromáticos compartidos; no inventar paletas paralelas por componente.
- Texturas discretas inspiradas en tierra, surcos, madera, agua y cartografía.
- Líneas digitales finas como canales, recorridos o conexiones; evitar rejillas dominantes, órbitas decorativas y neón excesivo.
- Ilustraciones originales con función narrativa: chacras, canales de riego, mesetas, caminos, agua y arquitectura local.
- La memoria de la colonia japonesa puede expresarse con geometría, ritmo y referencias documentadas; evitar ornamentos estereotipados.
- No presentar imágenes de archivo como fotografías propias ni como evidencia local.

## 3. Relato territorial y responsabilidad histórica
La identidad reconoce el paisaje del valle y la meseta; chacras, agua y trabajo agrícola; familias pioneras y distintos orígenes que formaron el pueblo; historia y aporte de la colonia japonesa; vida cotidiana, oficios y memoria oral. Ningún origen debe borrar a los demás.
No inventar fechas, protagonistas, hechos, símbolos ni vínculos históricos. Lo no verificado se presenta como pregunta, hipótesis o memoria atribuida, nunca como hecho confirmado.

## 4. Arquitectura de experiencia
- Primero la persona y su necesidad; después la tecnología.
- Inicio breve, orientador y con una acción principal clara.
- Secciones reconocibles, títulos concretos y textos breves.
- Cada tarjeta explica qué ofrece y qué ocurre al tocarla.
- Cuando el volumen de contenidos crece, ofrecer búsqueda y filtros claros; nunca ocultar resultados sin comunicar el estado ni permitir recuperar la vista completa.
- La búsqueda debe tolerar mayúsculas y acentos, funcionar con teclado y lector de pantalla, y conservar visibles los filtros activos.
- No esconder acciones esenciales en gestos ambiguos ni sumar pasos sin razón funcional.
- Navegación consistente, cierre claro cuando corresponda y recuperación sencilla.
- Radio flotante ocultable y recuperable; no interrumpir inesperadamente la reproducción.
- Cuando el navegador lo permita, la radio debe integrarse con controles multimedia del sistema y pantalla bloqueada mediante Media Session; el estado debe reflejar la reproducción real.
- La experiencia de escucha puede ofrecer temporizador de apagado y modo de escucha ampliado, siempre con controles visibles y reversibles.
- Explicar con honestidad que la reproducción de fondo depende del navegador, sistema operativo, conexión y proveedor de streaming; no prometer continuidad tras forzar el cierre del navegador.
- No exigir registro, instalación, descargas ni entrega de datos para acceder al contenido público.

## 5. Esquema técnico de pantalla

### Móvil — prioridad absoluta
- Diseñar y probar desde **320 px**; anchos objetivo habituales: 360–430 px.
- Una columna como base. Dos columnas solo para tarjetas cortas y equivalentes, sin comprimir texto.
- Márgenes laterales de 16–22 px y separaciones constantes.
- Texto de lectura general: objetivo 15–17 px; texto auxiliar no inferior a 12 px salvo metadatos breves.
- Títulos fluidos, líneas cortas y sin cortes incómodos.
- Objetivos táctiles de al menos **44 × 44 px** y controles importantes separados.
- Respetar safe-area-inset; navegación inferior, reproductor y teclado nunca deben tapar contenido.
- No depender del hover: foco, estado activo y respuesta táctil siempre visibles.
- Reservar dimensiones de imágenes para evitar saltos de diseño.

### Tablet
- Grillas de 2–3 columnas según el contenido.
- Conservar jerarquía, tamaño de lectura y aire; no estirar tarjetas vacías.
- Contenido centrado y con ancho máximo razonable.

### Escritorio
- Adaptación secundaria, no móvil agrandado.
- Contenido centrado y ancho de lectura controlado.
- Hero equilibrado entre texto e imagen; grillas amplias sin convertir cada bloque en tarjeta.
- El espacio adicional no se rellena con decoración.

### Orientación y zoom
- Funcionar en vertical y horizontal.
- No bloquear zoom del navegador.
- No fijar alturas que corten texto al aumentar la fuente.
- Soportar **zoom del 200 %** sin pérdida de funciones ni desplazamiento horizontal injustificado.

## 6. Tipografía, contraste y accesibilidad
- Tipografías legibles y consistentes; preferir fuentes del sistema.
- Contraste mínimo **WCAG AA**: 4.5:1 para texto normal y 3:1 para texto grande y componentes esenciales.
- No comunicar estados únicamente mediante color.
- Todo control con nombre accesible, estado y foco visible.
- Imágenes informativas con texto alternativo; decorativas con alternativa vacía.
- Jerarquía semántica correcta de encabezados, regiones y controles nativos.
- Soportar prefers-reduced-motion y prefers-contrast: more.
- Animaciones breves y funcionales, nunca necesarias para comprender.
- Evitar texto incrustado en imágenes cuando pueda ser HTML seleccionable.

## 7. Movimiento, interacción y rendimiento
- Transiciones discretas; nada de parpadeos o movimiento ornamental invasivo.
- Respetar reducción de movimiento.
- Evitar efectos pesados, dependencias externas innecesarias y cargas bloqueantes.
- Lazy-load fuera de pantalla; reservar dimensiones para evitar CLS.
- No reproducir audio automáticamente.
- Uso básico disponible con conexión lenta; offline coherente con el Service Worker.
- No sumar rastreadores, formularios ni almacenamiento personal sin necesidad y explicación pública.

## 8. Contenido y confianza
- No publicar botones inactivos, enlaces rotos ni promesas de contenido inexistente.
- No presentar fuente externa como material propio.
- Documentos con autoría, institución, fecha, procedencia y condiciones de uso claras.
- Diferenciar contenido editorial, información de servicio y producción audiovisual.
- Evitar partidismo, policiales y accidentes como identidad editorial.
- Contacto y llamados comerciales claros, respetuosos y no invasivos.

## 9. Ley de no retroceso
Toda versión debe mantener funciones aprobadas salvo decisión explícita y documentada; identidad Terruño + Tecnología y relato territorial; prioridad móvil y adaptación de escritorio; contraste, legibilidad, accesibilidad, rendimiento y facilidad de uso; créditos, privacidad, fuentes y atribuciones. No reintroducir estética futurista genérica, neón dominante, exceso de tarjetas ni complejidad innecesaria. Sincronizar versión visible, motor, manifiesto, caché, changelog y pruebas.
**Una mejora que agrega funciones pero empeora claridad, velocidad o accesibilidad no es una mejora.**

## 10. Puerta de calidad antes de publicar
- [ ] Validación automática sin errores.
- [ ] Versión coherente en portada, motor, manifiesto, caché y documentación.
- [ ] Prueba a 320, 360, 390, 430, 768, 1024 y 1440 px.
- [ ] Prueba vertical/horizontal, zoom 200 % y teclado.
- [ ] Navegación, botones, radio, enlaces y descargas comprobados.
- [ ] Contraste, foco, texto alternativo y movimiento reducido revisados.
- [ ] Sin desbordes horizontales, controles tapados ni textos cortados.
- [ ] Verificación de publicación pública completada.
- [ ] Revisión humana en un teléfono real.
Las pruebas automáticas son necesarias, pero no reemplazan la comprobación visual y funcional en dispositivos reales.

## 11. Descubrimiento y navegación de contenidos
- La exploración debe ayudar a encontrar proyectos y producciones sin recorrer toda la página.
- El buscador consulta únicamente el contenido visible y aprobado del catálogo; no envía consultas a servidores ni registra términos.
- Los filtros son explícitos, reversibles y anuncian la cantidad/ausencia de resultados.
- Los controles deben funcionar con teclado, tacto y tecnologías de asistencia; limpiar la búsqueda restaura todos los contenidos.
- El diseño del buscador mantiene la paleta Terruño + Tecnología y no se convierte en un panel administrativo.

## 12. Radio, segundo plano y controles del dispositivo
- Usar un único elemento de audio persistente mientras la página permanezca abierta; ocultar el reproductor no debe detener la transmisión.
- No iniciar audio automáticamente. La reproducción comienza únicamente por una acción explícita de la persona.
- Implementar Media Session para título, artista, carátula y acciones reproducir/pausar/detener cuando la plataforma lo admita.
- No simular búsqueda, avance ni duración de pista en una transmisión de radio en vivo.
- El temporizador de apagado es voluntario, visible y cancelable; no se guarda entre sesiones.
- El modo de escucha ampliado debe respetar áreas seguras, controles táctiles, teclado, zoom y movimiento reducido.
- No capturar audio ni mantener la pantalla encendida sin una necesidad clara.

## 13. Protocolo de evolución
Antes de cada cambio identificar problema, personas afectadas, sección, beneficio, riesgo, archivos y pruebas. Inspeccionar la versión vigente, modificar la menor cantidad de piezas posible, validar y registrar el resultado. Si una mejora no puede justificarse en utilidad, identidad, accesibilidad o sostenibilidad, no se incorpora.

**Principio final:** Ocarina puede volverse más potente por dentro, pero para las personas debe seguir siendo cada vez más clara, cálida, accesible y fácil de usar.


## 14. Estándar de acabado profesional — versión 1.3
- La interfaz debe transmitir oficio, continuidad y confianza: jerarquía tipográfica deliberada, ritmo de espaciado constante, bordes, radios y sombras coherentes.
- Cada sección debe tener una función editorial reconocible; no convertir todos los contenidos en tarjetas ni competir con la portada.
- Los botones principales deben distinguirse de los secundarios por jerarquía, no por exceso de efectos. Estados hover, foco, activo y deshabilitado deben ser claros.
- El acabado material combina papel, arcilla y tierra con señales azules puntuales. Las texturas nunca pueden reducir contraste ni legibilidad.
- La portada debe explicar en pocos segundos qué es Ocarina, desde dónde nace y qué puede hacer la persona a continuación.
- En móvil, las acciones deben quedar cómodas para el pulgar y la navegación inferior no puede tapar controles ni contenidos.
- En escritorio, el espacio adicional debe mejorar composición y lectura, no inflar títulos ni estirar tarjetas.
- Las mejoras visuales se implementan en capas independientes y se someten a prueba de no retroceso.
- No se incorporan contadores ficticios, indicadores de actividad inventados, reseñas no verificadas, automatismos invasivos ni funciones de apariencia profesional sin utilidad concreta.
- La página pública debe mantener un lenguaje cálido, humano y directo; toda complejidad técnica permanece fuera de la experiencia pública.

**Criterio de aprobación:** si una persona encuentra antes lo que necesita, comprende mejor la propuesta y percibe más cuidado sin tener que aprender una interfaz nueva, la mejora cumple su propósito.


## 15. Accesibilidad cotidiana y personas con poca experiencia digital
- El texto corriente tendrá como objetivo 16–18 px en móvil y 16–18 px en escritorio; textos auxiliares no bajarán de 13 px salvo metadatos imprescindibles.
- Los controles principales tendrán un área táctil mínima de 48 × 48 px; los controles pequeños deberán ampliarse en móvil.
- Se ofrecerá un ajuste visible de tamaño de texto, sencillo, reversible y persistente en el dispositivo. No bloqueará el zoom del navegador.
- Los nombres de botones describirán la acción; se evitarán iconos sin explicación y etiquetas técnicas.
- Las preguntas desplegables usarán controles nativos accesibles, mostrarán una señal clara de apertura y podrán utilizarse con teclado y lector de pantalla.
- No se dependerá de memoria, gestos ocultos ni instrucciones previas para navegar.
- Los textos explicarán una idea por párrafo, usarán palabras habituales y evitarán abreviaturas técnicas.
- Las mejoras de accesibilidad no deben infantilizar el lenguaje ni reducir la identidad editorial.

## 16. Seguridad, mantenimiento y versiones estables
- Cada versión pública debe tener una versión coherente en HTML, motor, catálogo, manifiesto, caché, documentación y pruebas.
- El Service Worker usará una caché nueva por versión; solo precargará recursos del mismo origen y solo almacenará respuestas exitosas.
- Las páginas de navegación se actualizarán primero desde la red y usarán una copia local únicamente si no hay conexión. Los recursos estáticos podrán servirse desde la caché versionada.
- Una instalación incompleta de una nueva versión no debe desplazar la versión activa. El Service Worker anterior permanece como respaldo hasta que el nuevo complete su instalación.
- Los cambios deben pasar revisión de sintaxis, catálogo, accesibilidad estructural, enlaces externos, manifiesto y paquete offline antes de publicarse.
- No incluir claves API, contraseñas, tokens, datos personales ni secretos en HTML, JavaScript, repositorios públicos o archivos descargables.
- Los enlaces externos que abran otra pestaña deben usar rel="noopener noreferrer".
- El Service Worker solo interceptará solicitudes GET del mismo origen; nunca interceptará formularios ni tráfico de terceros.
- No agregar rastreadores, analítica personal ni permisos de cámara/micrófono. La ubicación seguirá siendo voluntaria y solicitada por acción explícita.
- Documentar limitaciones de GitHub Pages: las cabeceras HTTP de seguridad no se configuran desde un archivo del repositorio; no prometer CSP, HSTS o X-Frame-Options sin un servidor que permita configurarlas.
- Mantener instrucciones de actualización y reversión. Si una versión falla, revertir al último commit estable y publicar una nueva versión corregida; nunca borrar la referencia estable.
- Una versión solo se declara estable cuando los workflows pasan y la página pública responde con los recursos nuevos. La revisión visual en teléfono real sigue siendo obligatoria antes de afirmar accesibilidad completa.


## 17. Curiosidades en formato de descubrimiento
- La colección puede ser extensa, pero la interfaz pública muestra un único dato por vez y una sola acción principal.
- Cada toque revela una curiosidad diferente; no se repite ninguna hasta recorrer la colección completa. Al comenzar una nueva vuelta se vuelve a mezclar el orden y se evita repetir inmediatamente la última curiosidad.
- Los datos deben ser breves, valiosos, comprensibles y atribuibles a una fuente identificable. No se completan vacíos con leyendas inventadas ni se presentan recuerdos orales como hechos comprobados.
- El panel de juego puede tener una paleta propia, claramente diferenciada de Terruño + Tecnología, siempre con contraste alto, lectura amplia, foco visible y controles táctiles de al menos 48 px.
- No añadir registro, puntajes, preguntas, formularios ni controles secundarios si la propuesta es descubrir un dato con un toque.
- La colección funciona localmente y también debe estar incluida en la caché offline versionada.


## 18. Memoria territorial y ornamento cultural responsable — versión 1.5
- La historia local puede inspirar capas visuales mediante cartografía, curvas de nivel, acequias, surcos, papel de archivo, madera, tierra y paisaje productivo. La ornamentación debe acompañar el contenido y no convertirse en una reconstrucción histórica ficticia.
- La memoria de la colonia japonesa se trata con respeto y especificidad: pueden utilizarse geometrías artesanales y patrones gráficos tradicionales de manera abstracta y discreta, sin caricaturas, exotización, símbolos religiosos o arquitectónicos usados como atajos, ni mezclar tradiciones distintas como decoración genérica.
- Los recursos cromáticos índigo y bermellón pueden aparecer como acentos editoriales secundarios; la paleta general continúa siendo Terruño + Tecnología y la zona arcade conserva su identidad diferenciada sin romper la armonía del sitio.
- Las ilustraciones ornamentales deben ser originales, vectoriales, ligeras, decorativas y accesibles. No deben incluir texto histórico inventado ni atribuir símbolos a familias o comunidades sin fuente.
- La capa visual no reemplaza investigación: fechas, nombres, testimonios y hechos sobre la comunidad japonesa solo se publican con fuentes identificables o testimonios contextualizados y autorizados.
- El arte decorativo no puede competir con el dato, el botón ni el enlace a la fuente. Debe respetar contraste, lectura de 16–18 px, foco visible, 48 × 48 px de área táctil, movimiento reducido y contraste alto.
- Cada ilustración y hoja de estilo nueva se incluye en el Service Worker, la validación automática y el registro de versión. No se declara publicada hasta completar validación y despliegue.


## 19. Acabado artesanal de precisión — versión 1.6
- La página completa puede sumar capas de papel, arcilla, cobre, relieve, grano, estratos y cartografía; la textura debe ser sutil y nunca competir con el contenido.
- La materialidad se aplica de forma coherente entre portada, secciones, biblioteca, proyectos, dedicatoria, radio, navegación y pie; no se crean estilos aislados que rompan la identidad.
- Los bordes dobles, filetes, esquinas grabadas, sombras y luces rasantes deben compartir una misma lógica visual y mantener contraste.
- Las texturas se construyen preferentemente con CSS liviano o SVG local; no incorporar imágenes pesadas, fuentes remotas ni dependencias para conseguir detalles ornamentales.
- Los detalles se organizan por jerarquía: primero contenido y acciones, después superficies y texturas, finalmente microornamentos. Si el detalle distrae, se reduce.
- El foco de teclado debe ser visible sobre todas las superficies; los estados hover nunca serán el único indicador de interacción.
- Las mejoras globales deben respetar tamaños táctiles, zoom, movimiento reducido, contraste alto, safe areas y lectura en pantallas pequeñas.
- Cada capa nueva se incorpora al shell offline, la validación automática, el registro de cambios y la versión pública.


## 20. Claridad de servicios y orientación simple — versión 1.7
- La página debe ayudar a comprender rápidamente qué ofrece Ocarina y cómo iniciar un contacto, sin convertir la portada en un catálogo comercial invasivo.
- Los servicios se presentan en una síntesis breve, con lenguaje cotidiano y alcance coherente con las capacidades declaradas en el catálogo. No se inventan clientes, resultados, precios ni certificaciones.
- La llamada principal a la acción debe describir qué sucede al tocarla y abrir un canal directo con un mensaje inicial comprensible.
- La navegación inferior identifica de forma semántica la sección activa mediante aria-current; los símbolos ornamentales no reemplazan los nombres accesibles.
- Los cambios de sección no deben provocar anuncios excesivos en lectores de pantalla. Las regiones vivas se reservan para mensajes breves de estado y contenido que realmente cambia por interacción.
- Los controles que ocultan o muestran paneles deben trasladar el foco de teclado a un destino visible y permitir cerrar modos de escucha con Escape.
- El buscador debe indicar a qué región pertenece y dónde se anuncian sus resultados. Los estados vacíos deben ser comprensibles y permitir corregir la búsqueda.
- Cada mejora se verifica con controles de enlaces internos, IDs únicos, sintaxis, accesibilidad estructural, caché offline y publicación pública.


## 21. Lectura real en tarjetas y estados alternativos — versión 1.8
- Los textos que explican proyectos, producciones, documentos, servicios, resultados y acciones deben conservar un tamaño cómodo; no se reducirá la lectura para hacer entrar más tarjetas en pantalla.
- Los textos descriptivos de tarjetas tendrán como referencia 14–16 px; las acciones y metadatos funcionales no bajarán de 13 px. Los números decorativos y sellos pueden ser menores si no contienen información imprescindible.
- El ajuste A−/A+ debe afectar también a descripciones de proyectos, videos, documentos y servicios, no solo a los párrafos de portada.
- Las tarjetas podrán crecer en altura cuando el texto lo requiera. No se truncarán descripciones esenciales para mantener una grilla rígida.
- Las vistas previas externas deben reservar espacio antes de cargar y ofrecer un estado visual alternativo si el proveedor no entrega la imagen.
- Los avisos de ubicación explicarán antes de solicitar permiso que la acción es voluntaria y que las coordenadas no se envían ni se almacenan.
- El alcance del buscador debe describirse con precisión: nunca debe prometer que busca en secciones o contenidos que no indexa.
- Cada ajuste tipográfico se revisa en pantallas pequeñas, con ampliación de texto y contraste alto, sin reducir el tamaño de los controles.


## 22. Interacción precisa, privacidad explícita y coherencia técnica — versión 1.9
- Todo control que se utiliza con el dedo debe ofrecer un área de interacción cómoda, preferentemente de al menos 44 × 44 px y sin depender de precisión milimétrica.
- Los controles del reproductor, compartir, instalar y navegación deben conservar foco visible, contraste suficiente y estados comprensibles; no se acepta que una etiqueta pequeña reduzca la claridad de una acción.
- Los textos funcionales del reproductor y sus controles tendrán un tamaño legible. Los rótulos decorativos pueden ser menores solo cuando no sean necesarios para comprender o completar una acción.
- La ubicación se solicita únicamente después de una acción voluntaria. La interfaz debe distinguir entre el tratamiento que realiza Ocarina y el tratamiento que realiza un servicio externo cuando la persona decide abrirlo.
- Los mensajes de privacidad deben describir el flujo real: Ocarina no transmite ni almacena coordenadas; al abrir el mapa, las coordenadas forman parte de la dirección solicitada al proveedor cartográfico.
- La versión del núcleo, el catálogo, la portada, la caché offline y las pruebas deben permanecer sincronizadas.
- Las mejoras no deben agregar pasos, pantallas, registros de cuenta ni recopilación de datos. La complejidad técnica permanece detrás de una experiencia pública directa.
- Cada cambio se valida con pruebas automáticas y verificación de publicación; no se declara probado en un teléfono físico si no se realizó esa comprobación.


## 23. Cierre editorial, institucional y comercial — versión 1.10
- La autoría y la responsabilidad del proyecto deben quedar visibles sin convertir el pie de página en una biografía: “Un desarrollo de Universo Ocarina · Elías Martínez”.
- La identidad pública debe diferenciar con claridad Ocarina Producciones, Universo Ocarina y Ocarina Móvil: el producto digital no se presenta como una empresa distinta ni atribuye autorías ajenas.
- El contacto comercial debe llevar a un canal real y comprobado. No se inventan teléfonos, correos, domicilios, matrículas, personerías jurídicas ni compromisos de atención.
- Compartir debe utilizar siempre la URL canónica de la página principal, sin fragmentos de navegación ni parámetros circunstanciales.
- La webgrafía debe explicar su criterio de selección, conservar autoría y procedencia de cada recurso, y aclarar que la inclusión de una fuente no implica adhesión institucional o política.
- La página de privacidad debe reflejar las funciones reales: preferencias locales, caché del navegador, ubicación voluntaria y servicios externos. No afirmar ausencia absoluta de tratamiento por terceros.
- Las páginas auxiliares deben compartir identidad, navegación de retorno, créditos y metadatos esenciales con la portada.
- Las versiones visibles, núcleo, catálogo, manifiesto, caché, pruebas y changelog deben coincidir exactamente.
- El cierre de una versión exige validar enlaces internos, destinos de contacto, metadatos, accesibilidad básica, sintaxis y publicación pública. Las referencias externas deben conservar su atribución y no presentarse como verificadas en tiempo real.


## 24. WhatsApp: difusión y consultas sin confusión — versión 1.11
- Compartir la página y contactar comercialmente son acciones distintas y deben tener rótulos, mensajes y destinos diferentes.
- El enlace de difusión usa el endpoint de compartir de WhatsApp sin destinatario, incluye una presentación breve y la URL pública canónica.
- Las consultas directas se dirigen al número confirmado por el titular: 2996728355. En formato internacional para WhatsApp Argentina se utiliza 5492996728355.
- Los mensajes prearmados deben explicar el origen del contacto y orientar la consulta sin asumir que el usuario ya contrató un servicio.
- Todos los accesos a WhatsApp deben usar HTTPS, abrir en pestaña externa y declarar rel="noopener noreferrer".
- No mostrar el número como texto público salvo decisión expresa; priorizar enlaces de acción claros.
- La llamada comercial debe distinguir producción audiovisual, fotografía y comunicación, y permitir que la persona formule una consulta general.
- El botón nativo de compartir debe conservar el enlace canónico y un texto útil; el acceso explícito de WhatsApp debe seguir disponible aunque el dispositivo no tenga Web Share API.
\n\n## 25. Sistema de temas: Estándar oscuro y Pastel claro — versión 1.12\n- Ocarina Móvil ofrece dos presentaciones de una misma identidad: **Estándar (oscuro)** y **Pastel (claro)**. No son dos diseños ni dos estructuras distintas.\n- Estándar conserva exactamente la apariencia oscura aprobada. Ningún ajuste del tema Pastel debe alterar la paleta, jerarquía, composición, texturas ni comportamiento de Estándar.\n- Pastel mantiene el lenguaje Terruño + Tecnología: papel, arena, arcilla y madera clara se combinan con azules suaves de cartografía y herramientas digitales. No se convierte en una plantilla blanca genérica ni en una estética infantil.\n- Ambos temas comparten contenidos, orden, navegación, tipografía, controles, funciones, accesibilidad y responsive. Solo cambian colores, superficies, bordes, sombras y estados cromáticos.\n- El selector debe llamarse con claridad, funcionar con teclado y tacto, exponer su estado mediante aria-pressed y conservar la elección localmente en el dispositivo. No se requiere cuenta ni se envían preferencias a Ocarina.\n- El tema seleccionado debe aplicarse antes del primer render cuando exista una preferencia local, evitando destellos de paleta contraria. Si no hay elección previa, se utiliza Estándar oscuro.\n- Los dos temas deben respetar contraste alto, foco visible, movimiento reducido y legibilidad. No se admiten textos pálidos sobre fondos claros ni controles que dependan solo del color.\n- La hoja Pastel debe cargarse también desde la caché offline y quedar cubierta por pruebas automáticas. La versión, catálogo, núcleo, manifiesto, service worker, privacidad y changelog deben permanecer sincronizados.\n

## 26. Integración completa de superficies — versión 1.13
- El tema Pastel debe revisar todas las superficies reales de la página, incluidos los fondos de sección y los modos ampliados del reproductor. Ningún bloque puede conservar accidentalmente un fondo oscuro ajeno a la paleta clara.
- La selección persistida debe aplicarse antes del primer pintado y actualizar también el color de interfaz del navegador. El tema por defecto continúa siendo Estándar oscuro.
- Las capas decorativas, ilustraciones y visualizadores pueden adaptar filtros y matices, pero no deben cambiar la composición ni la legibilidad.
- Cada nueva sección o estado interactivo debe probarse en ambos temas, incluido móvil, foco de teclado, contraste alto y movimiento reducido.


## 20. Guías cotidianas para residentes y visitantes — versión 1.14
- La portada ofrece dos recorridos claros: “Soy vecino o vecina” y “Estoy de visita”. La persona debe reconocer en segundos cuál le corresponde.
- La guía para residentes enlaza Chañar HUB como directorio principal, el portal municipal de trámites y la Carta Orgánica. No replica teléfonos, horarios ni fichas de servicios que ya administra otro proyecto.
- La guía para visitantes enlaza páginas oficiales municipales sobre actividades, espacios de la ciudad y cómo llegar; Ocarina Wild aporta el recorrido de naturaleza.
- Cada enlace explica su destino antes del toque. No se publican horarios, precios, turnos, teléfonos ni disponibilidad sin verificación vigente.
- Los datos municipales pueden cambiar. La interfaz debe advertir que se confirme la información con cada institución o prestador antes de trasladarse.
- No se crea una agenda de eventos ni un mapa con puntos no verificados. Esas funciones requieren fuentes y mantenimiento editorial propios.
- La nueva capa visual debe funcionar en Estándar y Pastel, conservar contraste AA, foco visible, objetivos táctiles de 48 px, lectura móvil y movimiento reducido.
- Las guías no deben competir con la portada ni desplazar las herramientas existentes: ubicación voluntaria, radio, documentos, curiosidades y explorador de proyectos.

**Criterio de aprobación:** una persona encuentra el recurso correcto en uno o dos toques, entiende quién publica la información y no confunde una referencia institucional con un dato actualizado en tiempo real.


## 21. Diseño prioritario para celulares — versión 1.15
- Ocarina Móvil se diseña primero para pantallas de teléfono. La versión de escritorio es una adaptación posterior, nunca la referencia que se reduce.
- El contenido debe fluir en una sola columna en pantallas angostas. No se permiten tarjetas, formularios, reproductores ni rótulos comprimidos que exijan zoom o desplazamiento horizontal.
- El ancho mínimo de prueba es 320 CSS px. La interfaz debe conservar lectura, navegación, botones y jerarquía sin cortes en 320, 360, 375, 390, 414 y 430 px.
- La navegación inferior prioriza cinco destinos y distribuye el ancho disponible en partes iguales. Fuentes y páginas auxiliares permanecen accesibles desde el pie o sus enlaces contextuales.
- Los objetivos táctiles principales miden al menos 48 × 48 CSS px, tienen separación suficiente y no dependen de hover. Los campos de texto usan tamaño legible para evitar zoom automático en iOS.
- La cabecera no puede desbordarse. En pantallas estrechas se oculta información secundaria de versión antes de comprimir el nombre o las acciones.
- La portada debe ajustarse a la altura disponible sin ocultar el título ni las acciones principales. Los textos largos se parten de forma natural.
- La radio flotante nunca tapa la navegación ni los controles de página. Debe respetar safe areas, altura útil, teclado, modo de escucha y posibilidad de ocultarla.
- Los fondos fijos, efectos de desenfoque, animaciones y texturas no deben penalizar teléfonos modestos ni bloquear el desplazamiento. Se respetan movimiento reducido y contraste alto.
- Todos los cambios se prueban en Estándar y Pastel, orientación vertical y horizontal, conexión lenta y modo sin conexión. La caché se versiona cuando cambia una hoja esencial.
- La adaptación móvil se verifica con pruebas automáticas y revisión visual en dispositivos reales cuando estén disponibles. Una prueba de escritorio no equivale a certificar el comportamiento en todos los teléfonos.

**Criterio de aprobación:** a 320 CSS px se puede recorrer la página completa, leer y accionar todos los controles, cambiar de tema, escuchar u ocultar la radio y abrir cada recurso sin zoom ni desplazamiento horizontal.

- Las iniciativas solidarias deben explicarse con transparencia, lenguaje amable y sin presión. La colaboración es voluntaria y nunca puede condicionar el acceso a Ocarina Móvil ni a sus contenidos.
- No presentar Semillas Ocarina como ONG, fundación, fondo formal ni entidad con beneficios fiscales si esa condición no está constituida y verificada. No prometer destinos específicos de aportes que no estén documentados.
- El alias de colaboración debe identificar claramente su titular y ofrecer una acción accesible para copiarlo. La sección debe mantener la misma calidad en Estándar y Pastel.


## 27. Orientación global, jerarquía editorial y legibilidad — versión 1.16
- Toda sección importante debe poder encontrarse desde un índice visible al comienzo del recorrido. No se deja un recurso valioso únicamente en el pie de página o escondido dentro de otra categoría.
- El índice explica en lenguaje cotidiano qué contiene cada destino y qué sucede al abrirlo. Las rutas principales se resuelven con un toque y las secundarias con un enlace contextual claro.
- La barra inferior conserva cinco destinos prioritarios para no saturar pantallas pequeñas. El índice global complementa esa barra; no la duplica ni la reemplaza.
- La Webgrafía tiene un acceso propio y una explicación editorial breve. Debe conservarse visible también en el pie y en las páginas auxiliares.
- El orden general sigue una progresión comprensible: portada, índice, recursos cotidianos, biblioteca, descubrimiento, proyectos y producciones, fuentes, memoria, iniciativa comunitaria y contacto.
- Cada sección debe tener título descriptivo, propósito reconocible, jerarquía tipográfica consistente y un acceso o acción cuyo resultado sea evidente.
- Estándar oscuro y Pastel claro comparten estructura y contenidos. Ningún texto puede heredar un color de baja visibilidad al cambiar de tema.
- Texto corriente: objetivo de 16 px en escritorio y móvil; descripciones y metadatos funcionales no deben caer por debajo de 13–14 px. Rótulos decorativos pueden ser menores solo si no transmiten información necesaria.
- En Pastel, los textos de la dedicatoria, las firmas, las notas y los enlaces deben usar tinta oscura de contraste suficiente sobre superficies claras. En Estándar, se conserva la lectura clara sobre superficies oscuras.
- El control A−/A+ debe afectar también al índice, fuentes, dedicatoria, guías y secciones comunitarias.
- Los temas se prueban en la portada, todas las secciones, Webgrafía, Privacidad, estados interactivos, foco de teclado, zoom de texto, alto contraste y pantallas desde 320 CSS px.
- La navegación activa debe reflejar de forma coherente las secciones secundarias sin agregar destinos innecesarios a la barra inferior.
- La hoja global debe estar en la caché offline, en las pruebas y en el registro de versión. No se declara la versión terminada sin validar la estructura y la publicación pública.


## 28. Paleta viva Terruño + Tecnología — versión 4.53
- La identidad cromática no se limita a dos o tres tonos: utiliza familias coordinadas de arcilla, greda, cobre, oro de cosecha, jarilla, vegetación, agua, cielo e índigo.
- Estándar oscuro y Pastel claro deben expresar la misma identidad con luminosidad y contraste adecuados a cada tema.
- Los colores se distribuyen por jerarquía: superficies amplias y fondos primero; tarjetas y componentes después; acentos y estados al final. No convertir toda la interfaz en una sucesión de colores saturados.
- Las secciones pueden tener matices propios, pero comparten tinta, bordes, radios, sombras y lenguaje material.
- En tema claro, texto y controles conservan contraste suficiente sobre cada superficie; en tema oscuro, los acentos no se confunden con texto secundario.
- La paleta no modifica contenido, arquitectura ni comportamiento. Toda nueva hoja se incorpora a páginas auxiliares, validaciones y caché offline.
