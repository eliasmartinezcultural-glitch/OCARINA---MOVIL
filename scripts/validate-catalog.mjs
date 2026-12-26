import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const context={window:{}};vm.runInNewContext(read('projects.js'),context);const data=context.window;
assert.equal(data.OCARINA_VERSION,'4.53');
for(const key of ['OCARINA_LINKS','OCARINA_WORKS','OCARINA_UNIVERSES','OCARINA_SERVICES','OCARINA_GIFTS'])assert.ok(Array.isArray(data[key]),key+' no es una lista.');
assert.equal(data.OCARINA_GIFTS.length,5,'La biblioteca debe tener cinco documentos como máximo y los cinco seleccionados en esta edición.');
assert.equal(data.OCARINA_UNIVERSES.length,6,'Deben existir seis proyectos principales.');
assert.deepEqual(Array.from(data.OCARINA_GIFTS,x=>x.id),['carta-organica','paisaje-agrario','impacto-parque','bases-parque','cartografia-historica']);for(const gift of data.OCARINA_GIFTS){assert.ok(gift.credit&&gift.description&&gift.status,'Cada documento debe acreditar autoría, valor y estado.');assert.ok(gift.links.length>0&&gift.links.every(link=>/^https:\/\//.test(link.url)),'Cada regalo debe enlazar su fuente original.');}
for(const id of ['librito','wild','chanar-hub','sabias-que','codigo-cero','tv'])assert.ok(data.OCARINA_UNIVERSES.some(x=>x.id===id),'Falta puerta '+id);
for(const key of ['OCARINA_LINKS','OCARINA_WORKS','OCARINA_UNIVERSES']){const ids=data[key].map(x=>x.id);assert.equal(new Set(ids).size,ids.length,'IDs duplicados: '+key);}
for(const item of data.OCARINA_UNIVERSES)assert.ok(item.url&&/^https:\/\//.test(item.url),'URL incorrecta: '+item.id);
const expectedProjects={librito:'LIBRITO',wild:'OCARINA-WILD','chanar-hub':'chanar-hub','sabias-que':'SABIAS-QUE','codigo-cero':'C-DIGO-CERO',tv:'OCARINA-TV'};
for(const [id,path] of Object.entries(expectedProjects)){const item=data.OCARINA_UNIVERSES.find(x=>x.id===id);assert.equal(item.url,'https://eliasmartinezcultural-glitch.github.io/'+path+'/','Destino público inesperado: '+id);}

const html=read('index.html'),app=read('app.js'),css=read('styles.css'),identity=read('identity-rural-tech.css'),professional=read('identity-professional.css'),sw=read('sw.js'),core=read('core.js'),manifest=JSON.parse(read('manifest.webmanifest'));
const curiosityGame=read('modules/curiosity-game.js');
const interactionQuality=read('identity-interaction-quality.css');
const curiosityVisual=read('identity-curiosity-territory.css'),territoryArt=read('assets/curiosity-territory.svg'),craftFinish=read('identity-craft-finish.css'),simpleImprovements=read('identity-simple-improvements.css'),detailing=read('identity-detailing.css'),readability=read('identity-readability.css');
assert.doesNotThrow(()=>new vm.Script(curiosityGame),'El módulo de curiosidades debe tener sintaxis válida.');
const navigation=read('modules/navigation.js'),radioModule=read('modules/radio.js'),toolsModule=read('modules/tools.js'),discovery=read('modules/discovery.js'),accessibility=read('modules/accessibility.js');
const web=read('webgrafia.html'),webjs=read('webgrafia.js');
const finalCredits=read('identity-final-credits.css'),pastelTheme=read('identity-pastel-theme.css'),globalClarity=read('identity-global-clarity.css');
const privacy=read('privacidad.html'),notFound=read('404.html'),security=read('SECURITY.md'),communityGuides=read('identity-community-guides.css'),mobileFirst=read('identity-mobile-first.css'),paletteLife=read('identity-palette-life.css');
assert.ok(html.includes('data-build="4.53"')&&html.includes('id="topVersion"')&&html.includes('V 4.53'));
assert.ok(html.includes('Cinco documentos completos sobre San Patricio del Chañar')&&html.includes('BIBLIOTECA DIGITAL'));assert.ok(app.includes('gift-credit')&&app.includes('gifts.slice(0,5)'));
assert.ok(html.includes('src="core.js"')&&core.includes('root.OcarinaCore=Object.freeze')&&core.includes('MAX_DIAGNOSTICS=40'),'Falta el núcleo compartido o su límite de diagnósticos.');
assert.ok(core.includes('const modules=')&&radioModule.includes('core.storage.get')&&radioModule.includes('core.storage.set')&&radioModule.includes('core.lifecycle.onVisibilityChange'),'El motor o el módulo de radio no están integrados con el núcleo.');
assert.ok(html.includes('Rosa Benita')&&html.includes('Creado por')&&html.includes('Elías Martínez'));
assert.ok(html.includes('dedication-lead')&&html.includes('me enseñó a creer en mí')&&html.includes('tendiste un puente')&&html.includes('sin necesitar un solo libro')&&html.includes('dedication-signature'),'La dedicatoria debe mantener su texto cuidado y firma.');
assert.ok(html.includes('wa.me/?text=')&&html.includes('Compartir esta página por WhatsApp'),'Falta el enlace profesional para compartir por WhatsApp.');
assert.ok(html.includes('wa.me/5492996728355?text=')&&html.includes('Consultar por un servicio'),'Las consultas deben dirigirse al número confirmado de Ocarina en formato internacional.');
assert.ok(!html.includes('wa.me/542996728355')&&!privacy.includes('wa.me/542996728355')&&!web.includes('wa.me/542996728355'),'No deben quedar destinos de WhatsApp sin el 9 internacional.');
assert.ok(web.includes('wa.me/5492996728355?text=')&&privacy.includes('wa.me/5492996728355?text='),'Las páginas auxiliares deben usar el mismo WhatsApp de Ocarina.');
assert.ok(app.includes('Te comparto Ocarina Móvil')&&app.includes('navigator.share'),'El compartir nativo debe presentar Ocarina de forma clara.');
assert.ok(html.includes('%0A%0AConocelo%20ac%C3%A1%3A')&&html.includes('OCARINA---MOVIL%2F'),'El mensaje de WhatsApp debe tener párrafos legibles y el enlace canónico.');

assert.ok(html.includes('Historias,<br><em>personas y territorio.</em>'),'La identidad principal no coincide.');
assert.ok(!/Todo lo cercano|a mano\./i.test(html),'No debe permanecer el lema anterior.');
assert.ok(html.includes('radioMute')&&html.includes('radioRetry')&&html.includes('radioOptionsToggle'),'Los controles avanzados deben permanecer disponibles dentro de las opciones.');
assert.ok(radioModule.includes('navigator.mediaSession')&&radioModule.includes('ocarina-radio-volume')&&radioModule.includes('ocarina-radio-muted'),'Faltan integración multimedia o preferencias persistentes de radio.');
assert.ok(radioModule.includes("setAction('play'")&&radioModule.includes("setAction('pause'")&&radioModule.includes('mediaState(')&&radioModule.includes('MediaMetadata'),'Faltan controles y metadatos multimedia para pantalla bloqueada.');
assert.ok(html.includes('id="servicesGrid"')&&html.includes('¿En qué podemos ayudarte?')&&app.includes('services.map(')&&html.includes('Consultar por un servicio'),'La página debe explicar los servicios y ofrecer un contacto claro.');
assert.ok(navigation.includes('aria-current')&&navigation.includes("'mapa-secciones','curiosidades','fuentes','dedicatoria','semillas'"),'La navegación debe comunicar la sección activa y mapear secciones intermedias.');
assert.ok(radioModule.includes('reopen?.focus()')&&radioModule.includes('play?.focus()')&&radioModule.includes("event.key==='Escape'"),'La radio debe gestionar el foco al ocultarse, reabrirse y cerrar el modo de escucha.');
assert.ok(!html.includes('id="giftGrid" aria-live')&&!html.includes('id="universeGrid" aria-live'),'Las colecciones extensas no deben anunciarse completas como regiones vivas.');
assert.ok(html.includes('aria-describedby="discoveryStatus"'),'El buscador debe estar asociado a su estado de resultados.');
const htmlIds=[...html.matchAll(/\sid="([^"]+)"/g)].map(match=>match[1]);
assert.equal(new Set(htmlIds).size,htmlIds.length,'No debe haber IDs duplicados en el documento.');
for(const fragment of [...html.matchAll(/href="#([^"]+)"/g)].map(match=>match[1]).filter(Boolean))assert.ok(htmlIds.includes(fragment),'Enlace interno sin destino: #'+fragment);
assert.ok(html.includes('identity-readability.css')&&sw.includes('./identity-readability.css'),'La capa de lectura debe estar enlazada y disponible offline.');
assert.ok(readability.includes('.work-copy p')&&readability.includes('.universe-card p')&&readability.includes('.gift-card p')&&readability.includes('data-text-scale="2"'),'Las descripciones de todas las colecciones deben ser legibles y ampliables.');
assert.ok(app.includes('image-unavailable')&&app.includes('width="480" height="360"'),'Las miniaturas audiovisuales deben reservar espacio y tener alternativa visual.');
assert.ok(html.includes('BUSCAR PROYECTOS Y PRODUCCIONES')&&html.includes('Buscar por tema, proyecto o video'),'El alcance del buscador debe quedar claro.');
assert.ok(html.includes('Ocarina no envía ni guarda tus coordenadas')&&html.includes('si abrís el mapa'),'La herramienta de ubicación debe explicar su tratamiento privado antes de solicitar permiso.');
assert.ok(craftFinish.includes('.dedication-card')&&craftFinish.includes('.bottom-nav')&&craftFinish.includes('prefers-reduced-motion:reduce')&&craftFinish.includes('prefers-contrast:more'),'El acabado transversal debe cubrir superficies principales y respetar accesibilidad.');
assert.ok(curiosityVisual.includes('curiosity-game-section')&&curiosityVisual.includes('prefers-reduced-motion:reduce')&&curiosityVisual.includes('prefers-contrast:more'),'La capa territorial debe tener tratamiento responsive y accesible.');
assert.ok(territoryArt.includes('Curvas de nivel')&&territoryArt.includes('Surcos de chacra')&&territoryArt.includes('Geometría de ondas')&&sw.includes('./assets/curiosity-territory.svg'),'La ilustración debe reunir paisaje, agricultura, memoria ornamental y caché offline.');
assert.ok(html.includes('identity-detailing.css')&&sw.includes('./identity-detailing.css'),'La capa de detalle debe estar enlazada y disponible offline.');
assert.ok(detailing.includes('repeating-radial-gradient')&&detailing.includes('prefers-reduced-motion:reduce')&&detailing.includes('prefers-contrast:more'),'La capa de detalle debe incluir texturas y respetar accesibilidad.');
assert.ok(html.includes('data-build="4.53"')&&html.includes('V 4.53'),'La versión 4.53 debe ser visible y coherente.');

assert.ok(html.includes('identity-professional.css')&&sw.includes('./identity-professional.css'),'La capa profesional debe estar enlazada y disponible offline.');
assert.ok(professional.includes('Sistema de acabado profesional')&&professional.includes('@media(max-width:380px)')&&professional.includes('prefers-reduced-motion:reduce')&&professional.includes('prefers-contrast:more'),'La capa profesional debe contemplar móvil y accesibilidad.');
assert.ok(professional.includes('.bottom-nav')&&professional.includes('.dedication-card')&&professional.includes('.radio-dock-pro'),'El acabado debe cubrir navegación, dedicatoria y radio.');

assert.ok(html.includes('identity-accessibility.css')&&sw.includes('./identity-accessibility.css'),'La hoja de accesibilidad debe cargarse y estar disponible offline.');
assert.ok(html.includes('id="readingDecrease"')&&html.includes('id="readingIncrease"')&&html.includes('id="readingStatus"'),'Faltan controles accesibles de tamaño de texto.');
assert.ok(accessibility.includes("core.storage.get('ocarina-text-scale'")&&accessibility.includes("core.modules.register('accessibility'"),'El ajuste de lectura debe ser persistente y estar registrado.');
assert.ok(html.includes('id="curiosityGame"')&&html.includes('id="curiosityNext"'),'La memoria debe presentar el juego de curiosidades de un solo botón.');
assert.ok(curiosityGame.includes('1969')&&curiosityGame.includes('1971')&&curiosityGame.includes('Dique Ballester')&&curiosityGame.includes('distintas variedades de papa'),'Faltan datos documentados en la colección.');
assert.ok(curiosityGame.includes('Fuente: ')&&html.includes('rel="noopener noreferrer"'),'Los enlaces de fuentes deben estar protegidos y atribuidos.');
assert.ok(sw.includes('ocarina-movil-v453')&&sw.includes('./identity-accessibility.css')&&sw.includes('./modules/accessibility.js')&&sw.includes('./modules/curiosity-game.js'),'La caché nueva debe incluir accesibilidad y el juego de curiosidades.');
assert.ok(!sw.includes('ocarina-movil-v434')&&!sw.includes('ocarina-movil-v432'),'No deben quedar referencias a cachés anteriores.');
assert.ok(security.includes('credenciales')&&security.includes('revertir'),'Falta la política de seguridad y reversión.');

assert.ok(html.includes('identity-interaction-quality.css')&&sw.includes('./identity-interaction-quality.css'),'La capa de interacción debe estar enlazada y disponible offline.');
assert.ok(interactionQuality.includes('--interaction-target:44px')&&interactionQuality.includes('min-height:48px')&&interactionQuality.includes('prefers-reduced-motion:reduce')&&interactionQuality.includes('prefers-contrast:more'),'Los controles deben conservar áreas táctiles, movimiento reducido y contraste alto.');
assert.ok(interactionQuality.includes('.radio-kicker')&&interactionQuality.includes('.radio-timer-control span')&&interactionQuality.includes('.volume-control span'),'Los rótulos funcionales del reproductor deben tener lectura cómoda.');
assert.ok(core.includes("version:'4.53'")&&data.OCARINA_VERSION==='4.53'&&html.includes('data-build="4.53"'),'La versión debe estar sincronizada entre núcleo, catálogo y portada.');
assert.ok(html.includes('solo se comparten con OpenStreetMap si abrís el mapa')&&toolsModule.includes('Solo se comparten con OpenStreetMap si abrís el mapa'),'La privacidad de ubicación debe explicar el paso voluntario hacia el proveedor cartográfico.');
assert.ok(sw.includes('ocarina-movil-v453'),'La caché debe tener una clave nueva para la versión 4.53.');

assert.ok(html.includes('Un desarrollo de')&&html.includes('Universo Ocarina')&&html.includes('footerYear')&&html.includes('footer-version'),'El pie institucional debe mostrar autoría, origen y versión.');
assert.ok(html.includes('Contacto por WhatsApp')&&html.includes('Compartir esta página por WhatsApp'),'Deben estar disponibles contacto y difusión por WhatsApp.');
assert.ok(app.includes("document.querySelector('link[rel=\"canonical\"]')")&&app.includes("url:canonicalUrl")&&app.includes("writeText(message)"),'Compartir debe utilizar el enlace canónico sin anclas.');
assert.ok(privacy.includes('V 4.53')&&privacy.includes('tamaño de texto')&&privacy.includes('memoria caché')&&privacy.includes('OpenStreetMap'),'La política de privacidad debe describir las preferencias y funciones reales.');
assert.ok(web.includes('no implica adhesión institucional ni política')&&web.includes('Una selección editorial'),'La webgrafía debe explicar su criterio y su atribución.');
assert.ok(manifest.version==='4.53'&&sw.includes('ocarina-movil-v453')&&sw.includes('./identity-final-credits.css'),'Versión y caché deben estar sincronizadas.');
assert.ok(finalCredits.includes('.site-footer')&&finalCredits.includes('.footer-actions')&&finalCredits.includes('prefers-reduced-motion:reduce'),'El cierre visual debe ser responsive y accesible.');
assert.ok(html.includes('og:url')&&html.includes('twitter:description')&&web.includes('rel="canonical"')&&privacy.includes('rel="canonical"'),'Las páginas públicas deben tener metadatos y URL canónica.');

assert.ok(finalCredits.includes('Capa estética de autor')&&finalCredits.includes('prefers-reduced-motion:reduce')&&finalCredits.includes('prefers-contrast:more'),'La capa estética 4.53 debe ser visual y respetar accesibilidad.');
assert.ok(sw.includes('ocarina-movil-v453')&&manifest.version==='4.53'&&core.includes("version:'4.53'")&&data.OCARINA_VERSION==='4.53','La versión 4.53 debe quedar sincronizada.');

assert.ok(finalCredits.includes('Microdetalle editorial')&&finalCredits.includes('.hero-grid')&&finalCredits.includes('prefers-reduced-motion:reduce')&&finalCredits.includes('prefers-contrast:more'),'La capa 4.53 debe ser exclusivamente estética y respetar accesibilidad.');
assert.ok(html.includes('identity-pastel-theme.css')&&sw.includes('./identity-pastel-theme.css'),'El tema Pastel debe estar enlazado y disponible offline.');
assert.ok(html.includes('data-theme-choice="dark"')&&html.includes('data-theme-choice="light"'),'Deben existir las opciones Estándar oscuro y Pastel claro.');
assert.ok(app.includes("core.storage.get('ocarina-theme','dark')")&&app.includes("core.storage.set('ocarina-theme',selected)")&&app.includes("setAttribute('aria-pressed',String(active))"),'La elección de tema debe persistir localmente y comunicar el estado accesible.');
assert.ok(html.includes('localStorage.getItem("ocarina-theme")==="light"')&&html.indexOf('<meta name="theme-color"')<html.indexOf('localStorage.getItem("ocarina-theme")')&&pastelTheme.includes('html[data-theme="light"]'),'El tema guardado debe aplicarse antes de la primera presentación y actualizar la metadata.');
assert.ok(pastelTheme.includes('prefers-reduced-motion:reduce')&&pastelTheme.includes('prefers-contrast:more')&&pastelTheme.includes('.radio-dock-pro')&&pastelTheme.includes('.bottom-nav'),'El tema Pastel debe cubrir la experiencia completa y respetar accesibilidad.');
assert.ok(core.includes("version:'4.53'")&&data.OCARINA_VERSION==='4.53'&&html.includes('data-build="4.53"')&&manifest.version==='4.53'&&sw.includes('ocarina-movil-v453'),'La versión 4.53 debe estar sincronizada en todos los componentes.');

assert.ok(sw.includes('ocarina-movil-v453')&&manifest.version==='4.53'&&core.includes("version:'4.53'")&&data.OCARINA_VERSION==='4.53'&&html.includes('data-build="4.53"'),'La versión 4.53 debe quedar sincronizada.');

assert.ok(pastelTheme.includes('.curiosity-game-section{')&&pastelTheme.includes('.radio-dock-pro.is-focus-mode')&&pastelTheme.includes('.radio-visualizer i'),'Los fondos de curiosidades y los modos ampliados de radio deben adaptarse al tema claro.');

assert.ok(html.includes('identity-community-guides.css')&&sw.includes('./identity-community-guides.css'),'La guía comunitaria debe cargarse también sin conexión.');
assert.ok(html.includes('id="communityGuides"')&&html.includes('Soy vecino o vecina')&&html.includes('Estoy de visita'),'Deben existir los dos recorridos de utilidad pública.');
for(const url of ['https://eliasmartinezcultural-glitch.github.io/chanar-hub/','https://www.sanpatricio.gob.ar/tramites','https://boficial.neuquen.gov.ar/Boletines/bo04021302862a.pdf','https://www.sanpatricio.gob.ar/quehacer','https://www.sanpatricio.gob.ar/nuestra','https://sanpatricio.gob.ar/llegar','https://eliasmartinezcultural-glitch.github.io/OCARINA-WILD/'])assert.ok(html.includes(url),'Falta un destino verificado en las guías: '+url);
assert.ok(communityGuides.includes('.community-guide')&&communityGuides.includes('data-theme="light"')&&communityGuides.includes('prefers-reduced-motion'),'La capa de guías debe respetar ambos temas y movimiento reducido.');

assert.ok(html.includes('identity-mobile-first.css')&&sw.includes('./identity-mobile-first.css'),'La optimización mobile-first debe cargarse y estar disponible offline.');
assert.ok(html.includes('interactive-widget=resizes-content')&&html.includes('viewport-fit=cover'),'La ventana móvil debe respetar áreas seguras y el teclado virtual.');
assert.equal((html.match(/class="nav-item/g)||[]).length,5,'La navegación móvil debe priorizar cinco destinos.');
assert.ok(!html.includes('<small>Fuentes</small>')&&html.includes('Fuentes y referencias'),'Fuentes debe seguir disponible sin ocupar un destino principal de la barra inferior.');
for(const token of ['@media(max-width:680px)','@media(max-width:420px)','@media(max-width:360px)','env(safe-area-inset-bottom','100dvh','min-height:48px','overflow-x:clip','grid-template-columns:repeat(5,minmax(0,1fr))','prefers-reduced-motion:reduce','prefers-contrast:more'])assert.ok(mobileFirst.includes(token),'Falta regla mobile-first: '+token);
assert.ok(mobileFirst.includes('html[data-theme="light"]')&&mobileFirst.includes('.radio-dock-pro')&&mobileFirst.includes('.bottom-nav'),'La optimización debe cubrir ambos temas, reproductor y navegación.');
assert.ok(mobileFirst.includes('font-size:16px')&&mobileFirst.includes('touch-action:manipulation'),'Los campos deben evitar zoom automático y los controles responder al tacto.');

const semillas=read('identity-semillas.css');
assert.ok(html.includes('id="semillas"')&&html.includes('Semillas Ocarina'),'Debe existir la sección social Semillas Ocarina.');
assert.ok(html.includes('ocarina.guitarra')&&html.includes('Elías Martínez')&&html.includes('completamente voluntario'),'La colaboración debe mostrar alias, titular y carácter voluntario.');
assert.ok(html.includes('No es una condición para ingresar, usar ni disfrutar Ocarina Móvil'),'El acceso a Ocarina Móvil nunca puede depender de una colaboración.');
assert.ok(html.includes('identity-semillas.css')&&sw.includes('./identity-semillas.css'),'La identidad de Semillas debe cargarse también sin conexión.');
assert.ok(app.includes('copySemillasAlias')&&app.includes('navigator.clipboard.writeText(alias)'),'El botón debe copiar el alias de colaboración.');
assert.ok(semillas.includes('html[data-theme="light"]')&&semillas.includes('@media(max-width:680px)')&&semillas.includes('prefers-contrast:more'),'Semillas debe adaptarse al tema Pastel, a celulares y a alto contraste.');

assert.ok(html.includes('id="radioOptionsToggle"')&&html.includes('id="radioOptions"')&&html.includes('Más opciones'),'La radio debe presentar controles secundarios agrupados y accesibles.');
assert.ok(html.includes('id="radioPlay"')&&html.includes('id="radioHide"')&&html.includes('id="radioVolume"')&&html.includes('id="radioSleepTimer"')&&html.includes('id="radioFocus"')&&html.includes('id="radioRetry"'),'La simplificación no debe eliminar funciones de escucha.');
assert.ok(radioModule.includes('radioOptionsToggle')&&radioModule.includes('radioOptions'),'El panel de opciones debe abrirse y cerrarse desde el módulo de radio.');
assert.ok(html.includes('identity-radio-simple.css')&&sw.includes('./identity-radio-simple.css'),'La identidad simplificada debe estar enlazada y disponible offline.');

assert.ok(html.includes('id="mapa-secciones"')&&html.includes('Encontrá tu')&&html.includes('href="#fuentes"'),'Debe existir un índice global de secciones visible desde el comienzo.');
for(const id of ['puentes','regalos','curiosidades','trabajo','fuentes','dedicatoria','semillas','contacto'])assert.ok(html.includes('href="#'+id+'"'),'Falta el acceso directo del índice a '+id);
assert.ok(html.includes('id="fuentes"')&&html.includes('Abrir Webgrafía Ocarina')&&html.includes('./webgrafia.html'),'La Webgrafía debe tener una sección propia y visible.');
assert.ok(!html.includes('reference-link'),'No debe quedar el acceso a Webgrafía escondido dentro del explorador.');
assert.ok(globalClarity.includes('.dedication-message')&&globalClarity.includes('data-theme="light"')&&globalClarity.includes('.section-index-card')&&globalClarity.includes('.sources-panel'),'La capa global debe resolver legibilidad, índice y fuentes en ambos temas.');
assert.ok(html.includes('identity-global-clarity.css')&&sw.includes('./identity-global-clarity.css'),'La hoja global debe cargarse y estar disponible sin conexión.');
assert.ok(navigation.includes("'fuentes'")&&navigation.includes("'semillas'")&&navigation.includes('navTarget'),'La navegación debe mapear las nuevas secciones secundarias.');
assert.ok(web.includes('data-theme-choice="light"')&&web.includes('localStorage.setItem("ocarina-theme"')&&privacy.includes('data-theme-choice="light"'),'Las páginas auxiliares deben respetar la preferencia de tema local.');

assert.ok(html.includes('identity-palette-life.css')&&web.includes('identity-palette-life.css')&&privacy.includes('identity-palette-life.css'),'La paleta viva debe aplicarse también a las páginas auxiliares.');
assert.ok(sw.includes('identity-palette-life.css')&&sw.includes('ocarina-movil-v453'),'La nueva paleta debe estar incluida en la caché offline versionada.');
assert.ok(paletteLife.includes('--palette-terracotta')&&paletteLife.includes('--palette-vine')&&paletteLife.includes('--palette-indigo')&&paletteLife.includes('html[data-theme="light"]'),'La paleta debe cubrir familias cromáticas y ambos temas.');
