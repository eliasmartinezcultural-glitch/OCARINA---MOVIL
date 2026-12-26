import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const context={window:{}};vm.runInNewContext(read('projects.js'),context);const data=context.window;
assert.equal(data.OCARINA_VERSION,'4.38');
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
const curiosityVisual=read('identity-curiosity-territory.css'),territoryArt=read('assets/curiosity-territory.svg'),craftFinish=read('identity-craft-finish.css'),simpleImprovements=read('identity-simple-improvements.css');
assert.doesNotThrow(()=>new vm.Script(curiosityGame),'El módulo de curiosidades debe tener sintaxis válida.');
const navigation=read('modules/navigation.js'),radioModule=read('modules/radio.js'),toolsModule=read('modules/tools.js'),discovery=read('modules/discovery.js'),accessibility=read('modules/accessibility.js');
const web=read('webgrafia.html'),webjs=read('webgrafia.js');
const privacy=read('privacidad.html'),notFound=read('404.html'),security=read('SECURITY.md');
assert.ok(html.includes('data-build="4.38"')&&html.includes('id="topVersion"')&&html.includes('V 4.38'));
assert.ok(html.includes('Cinco documentos completos sobre San Patricio del Chañar')&&html.includes('BIBLIOTECA DIGITAL'));assert.ok(app.includes('gift-credit')&&app.includes('gifts.slice(0,5)'));
assert.ok(html.includes('src="core.js"')&&core.includes('root.OcarinaCore=Object.freeze')&&core.includes('MAX_DIAGNOSTICS=40'),'Falta el núcleo compartido o su límite de diagnósticos.');
assert.ok(core.includes('const modules=')&&radioModule.includes('core.storage.get')&&radioModule.includes('core.storage.set')&&radioModule.includes('core.lifecycle.onVisibilityChange'),'El motor o el módulo de radio no están integrados con el núcleo.');
assert.ok(html.includes('Rosa Benita')&&html.includes('Creado por')&&html.includes('Elías Martínez'));
assert.ok(html.includes('dedication-lead')&&html.includes('me enseñó a creer en mí')&&html.includes('tendiste un puente')&&html.includes('sin necesitar un solo libro')&&html.includes('dedication-signature'),'La dedicatoria debe mantener su texto cuidado y firma.');
assert.ok(html.includes('wa.me/?text=')&&html.includes('Compartir por WhatsApp'),'Falta el enlace profesional para compartir por WhatsApp.');
assert.ok(html.includes('Historias,<br><em>personas y territorio.</em>'),'La identidad principal no coincide.');
assert.ok(!/Todo lo cercano|a mano\./i.test(html),'No debe permanecer el lema anterior.');
assert.ok(html.includes('radioMute')&&html.includes('radioRetry')&&html.includes('radioElapsed')&&html.includes('radioVisualizer'),'Faltan controles del reproductor avanzado.');
assert.ok(radioModule.includes('navigator.mediaSession')&&radioModule.includes('ocarina-radio-volume')&&radioModule.includes('ocarina-radio-muted'),'Faltan integración multimedia o preferencias persistentes de radio.');
assert.ok(radioModule.includes("setAction('play'")&&radioModule.includes("setAction('pause'")&&radioModule.includes('mediaState(')&&radioModule.includes('MediaMetadata'),'Faltan controles y metadatos multimedia para pantalla bloqueada.');
assert.ok(html.includes('id="radioSleepTimer"')&&html.includes('id="radioFocus"')&&radioModule.includes('armSleep')&&radioModule.includes('is-focus-mode'),'Faltan temporizador y modo de escucha inmersivo.');
assert.ok(html.includes('playsinline')&&html.includes('identity-radio-experience.css')&&sw.includes('./identity-radio-experience.css'),'Falta la capa visual y de reproducción mejorada.');
assert.ok(html.includes('Proyectos y espacios digitales')&&html.includes('Producciones audiovisuales'),'La presentación del ecosistema debe separar proyectos y producciones.');
assert.ok(html.includes('assets/ocarina-orbit.svg')&&read('assets/ocarina-orbit.svg').includes('CHACRAS · AGUA · MEMORIA'),'Falta ilustración territorial original.');
assert.ok(html.includes('identity-rural-tech.css')&&identity.includes('--soil:#8a5b36')&&identity.includes('--electric:#258cff'),'Falta la identidad Terruño + Tecnología.');
assert.ok(identity.includes('.hero-art')&&curiosityGame.includes('San Patricio del Chañar'),'Falta la identidad territorial o la colección local.');
assert.ok(css.includes('@keyframes orbit-float')&&css.includes('@media(max-width:350px)')&&css.includes('prefers-reduced-motion:reduce'),'Faltan capas de diseño móvil o accesibilidad de movimiento.');
assert.ok(html.includes('assets/rosa-benita-bustos.jpg')&&read('assets/rosa-benita-bustos.jpg').length>1000,'Falta retrato de Rosa.');
assert.ok(!/Entre Paca y Moscatel|entre-paca|ENTRE-PACA-Y-MOSCATEL/i.test([html,app,read('projects.js'),web].join('
')));

assert.ok(!/partido político|policía|policial/i.test(webjs));
for(const id of ['puentes','regalos','curiosidades','trabajo','dedicatoria','contacto'])assert.ok(html.includes('id="'+id+'"'));
for(const id of ['locateMe','locationResult','showRadio','radioDock','radioReopen','workGrid','universeGrid','giftGrid'])assert.ok(html.includes('id="'+id+'"'));
const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length,'IDs HTML duplicados.');
assert.equal([...html.matchAll(/<section\b/g)].length,7,'Se esperan siete secciones principales.');
assert.ok(!html.includes('regalo-historia.html')&&!app.includes('printBooklet'));
assert.ok(web.includes('sourceGrid')&&web.includes('sourceSearch')&&webjs.includes('CEHEPyC')&&webjs.includes('Diario Río Negro')&&webjs.includes('Turismo Neuquén'));

assert.ok(css.includes('.dedication-section')&&css.includes('.source-grid')&&css.includes('@media(orientation:landscape)')&&css.includes('prefers-contrast:more'));
assert.ok(!app.includes("item.id==='postal'")&&!app.includes("agenda:'▤'")&&!toolsModule.includes('printBooklet'));
assert.ok(sw.includes('ocarina-movil-v438')&&sw.includes('./core.js')&&!sw.includes('regalo-historia.html')&&sw.includes('./webgrafia.html')&&sw.includes('./webgrafia.js')&&sw.includes('./modules/curiosity-game.js'));assert.ok(!sw.includes('postal-chanar.svg')&&!sw.includes('agenda-contactos-chanar'));
assert.equal(manifest.version,'4.38');assert.equal(manifest.orientation,'any');assert.equal(manifest.start_url,'./');
assert.ok(privacy.includes('Ubicación voluntaria')&&privacy.includes('no las guarda ni las envía'));assert.ok(notFound.includes('not-found'));

assert.ok(html.indexOf('src="core.js"')<html.indexOf('src="modules/navigation.js"')&&html.indexOf('src="modules/navigation.js"')<html.indexOf('src="modules/radio.js"')&&html.indexOf('src="modules/radio.js"')<html.indexOf('src="modules/tools.js"')&&html.indexOf('src="modules/tools.js"')<html.indexOf('src="app.js"')&&html.indexOf('src="app.js"')<html.indexOf('src="modules/discovery.js"'),'El módulo de descubrimiento debe cargarse después de la aplicación.');
assert.ok(core.includes('const modules=')&&core.includes('register(name,api={})'),'El núcleo debe exponer un registro real de módulos.');
for(const [name,source] of [['navigation',navigation],['radio',radioModule],['tools',toolsModule],['discovery',discovery]])assert.ok(source.includes("core.modules.register('"+name+"'"),'Módulo no conectado al motor: '+name);
assert.ok(sw.includes('./modules/navigation.js')&&sw.includes('./modules/radio.js')&&sw.includes('./modules/tools.js')&&sw.includes('./modules/discovery.js'),'Los módulos deben estar disponibles en el shell offline.');
assert.ok(html.includes('id="discoverySearch"')&&html.includes('data-discovery-filter="projects"')&&html.includes('id="discoveryEmpty"'),'Falta el explorador público de contenidos.');
assert.ok(discovery.includes("core.modules.register('discovery'")&&discovery.includes('aria-pressed')&&discovery.includes('normalize('),'El buscador debe ser accesible, tolerar acentos y estar conectado al núcleo.');
assert.ok(!app.includes('const audio=$')&&!app.includes("const nav=[...document.querySelectorAll('.nav-item')")&&!app.includes('Herramientas de Tender Puentes'),'La aplicación principal no debe volver a concentrar navegación, radio y herramientas.');
assert.ok(!html.includes("agenda-contactos-chanar")&&!html.includes("Agenda de contactos"),"No deben quedar enlaces a la agenda retirada.");
assert.ok(toolsModule.includes('modules/curiosity-game.js')&&toolsModule.includes('curiosityScript'),'El módulo de curiosidades debe cargarse desde la capa de herramientas.');
assert.ok(curiosityGame.includes('function shuffle()')&&curiosityGame.includes('position>=deck.length'),'La colección debe mezclarse y no repetir hasta completar la vuelta.');
assert.ok((curiosityGame.match(/\"id\":\"chanar-/g)||[]).length>=50,'La colección debe contener al menos 50 curiosidades.');
assert.ok(curiosityGame.includes('Fuente: ')&&curiosityGame.includes('curiosity-game-button'),'Faltan atribución de fuentes o botón principal.');
console.log("Ocarina Móvil 4.38 validado: colección de curiosidades, fuentes atribuidas y experiencia pública.");

const designLaw=read('DESIGN-LAW.md');
assert.ok(designLaw.includes('Ley Mundial de Diseño y Evolución')&&designLaw.includes('Ley de no retroceso'),'Falta la ley mundial de diseño.');
assert.ok(designLaw.includes('320 px')&&designLaw.includes('zoom del 200 %')&&designLaw.includes('WCAG AA'),'La ley debe establecer criterios verificables de pantalla y accesibilidad.');
assert.ok(designLaw.includes('Memoria territorial y ornamento cultural responsable')&&designLaw.includes('sin caricaturas'),'La ley debe proteger el tratamiento respetuoso de la memoria cultural.');
assert.ok(identity.includes('--soil-deep')&&identity.includes('@media(min-width:1100px)')&&identity.includes('prefers-contrast:more')&&identity.includes('prefers-reduced-motion:reduce'),'Falta el sistema visual reforzado o sus adaptaciones accesibles.');
assert.ok(html.includes('BIBLIOTECA DIGITAL · VERSIÓN 4.38'),'La versión visible de la biblioteca debe coincidir con la versión publicada.');

const detailing=read('identity-detailing.css');
assert.ok(html.includes('identity-curiosity-territory.css')&&sw.includes('./identity-curiosity-territory.css'),'La capa visual territorial debe estar enlazada y disponible offline.');
assert.ok(html.includes('identity-craft-finish.css')&&sw.includes('./identity-craft-finish.css'),'La capa artesanal debe estar enlazada y disponible offline.');
assert.ok(html.includes('identity-simple-improvements.css')&&sw.includes('./identity-simple-improvements.css'),'La capa de mejoras simples debe estar enlazada y disponible offline.');
assert.ok(simpleImprovements.includes('.service-card')&&simpleImprovements.includes('prefers-reduced-motion:reduce')&&simpleImprovements.includes('prefers-contrast:more'),'La presentación de servicios debe ser ligera y accesible.');
assert.ok(html.includes('id=\"servicesGrid\"')&&html.includes('¿En qué podemos ayudarte?')&&app.includes('services.map(')&&html.includes('Consultar por un servicio'),'La página debe explicar los servicios y ofrecer un contacto claro.');
assert.ok(navigation.includes('aria-current')&&navigation.includes(\"'dedicatoria','curiosidades'\"),'La navegación debe comunicar la sección activa y mapear secciones intermedias.');
assert.ok(radioModule.includes('reopen?.focus()')&&radioModule.includes('play?.focus()')&&radioModule.includes("event.key==='Escape'"),'La radio debe gestionar el foco al ocultarse, reabrirse y cerrar el modo de escucha.');
assert.ok(!html.includes('id=\"giftGrid\" aria-live')&&!html.includes('id=\"universeGrid\" aria-live'),'Las colecciones extensas no deben anunciarse completas como regiones vivas.');
assert.ok(html.includes('aria-describedby=\"discoveryStatus\"'),'El buscador debe estar asociado a su estado de resultados.');
const htmlIds=[...html.matchAll(/\\bid=\"([^\"]+)\"/g)].map(match=>match[1]);
assert.equal(new Set(htmlIds).size,htmlIds.length,'No debe haber IDs duplicados en el documento.');
for(const fragment of [...html.matchAll(/href=\"#([^\"]+)\"/g)].map(match=>match[1]).filter(Boolean))assert.ok(htmlIds.includes(fragment),'Enlace interno sin destino: #'+fragment);
assert.ok(craftFinish.includes('.dedication-card')&&craftFinish.includes('.bottom-nav')&&craftFinish.includes('prefers-reduced-motion:reduce')&&craftFinish.includes('prefers-contrast:more'),'El acabado transversal debe cubrir superficies principales y respetar accesibilidad.');
assert.ok(curiosityVisual.includes('curiosity-game-section')&&curiosityVisual.includes('prefers-reduced-motion:reduce')&&curiosityVisual.includes('prefers-contrast:more'),'La capa territorial debe tener tratamiento responsive y accesible.');
assert.ok(territoryArt.includes('Curvas de nivel')&&territoryArt.includes('Surcos de chacra')&&territoryArt.includes('Geometría de ondas')&&sw.includes('./assets/curiosity-territory.svg'),'La ilustración debe reunir paisaje, agricultura, memoria ornamental y caché offline.');
assert.ok(html.includes('identity-detailing.css')&&sw.includes('./identity-detailing.css'),'La capa de detalle debe estar enlazada y disponible offline.');
assert.ok(detailing.includes('repeating-radial-gradient')&&detailing.includes('prefers-reduced-motion:reduce')&&detailing.includes('prefers-contrast:more'),'La capa de detalle debe incluir texturas y respetar accesibilidad.');
assert.ok(html.includes('data-build="4.38"')&&html.includes('V 4.38'),'La versión 4.38 debe ser visible y coherente.');

assert.ok(html.includes('identity-professional.css')&&sw.includes('./identity-professional.css'),'La capa profesional debe estar enlazada y disponible offline.');
assert.ok(professional.includes('Sistema de acabado profesional')&&professional.includes('@media(max-width:380px)')&&professional.includes('prefers-reduced-motion:reduce')&&professional.includes('prefers-contrast:more'),'La capa profesional debe contemplar móvil y accesibilidad.');
assert.ok(professional.includes('.bottom-nav')&&professional.includes('.dedication-card')&&professional.includes('.radio-dock-pro'),'El acabado debe cubrir navegación, dedicatoria y radio.');

assert.ok(html.includes('identity-accessibility.css')&&sw.includes('./identity-accessibility.css'),'La hoja de accesibilidad debe cargarse y estar disponible offline.');
assert.ok(html.includes('id="readingDecrease"')&&html.includes('id="readingIncrease"')&&html.includes('id="readingStatus"'),'Faltan controles accesibles de tamaño de texto.');
assert.ok(accessibility.includes("core.storage.get('ocarina-text-scale'")&&accessibility.includes("core.modules.register('accessibility'"),'El ajuste de lectura debe ser persistente y estar registrado.');
assert.ok(html.includes('id="curiosityGame"')&&html.includes('id="curiosityNext"'),'La memoria debe presentar el juego de curiosidades de un solo botón.');
assert.ok(curiosityGame.includes('1969')&&curiosityGame.includes('1971')&&curiosityGame.includes('Dique Ballester')&&curiosityGame.includes('distintas variedades de papa'),'Faltan datos documentados en la colección.');
assert.ok(curiosityGame.includes('Fuente: ')&&html.includes('rel="noopener noreferrer"'),'Los enlaces de fuentes deben estar protegidos y atribuidos.');
assert.ok(sw.includes('ocarina-movil-v438')&&sw.includes('./identity-accessibility.css')&&sw.includes('./modules/accessibility.js')&&sw.includes('./modules/curiosity-game.js'),'La caché nueva debe incluir accesibilidad y el juego de curiosidades.');
assert.ok(!sw.includes('ocarina-movil-v434')&&!sw.includes('ocarina-movil-v432'),'No deben quedar referencias a cachés anteriores.');
assert.ok(security.includes('credenciales')&&security.includes('revertir'),'Falta la política de seguridad y reversión.');
