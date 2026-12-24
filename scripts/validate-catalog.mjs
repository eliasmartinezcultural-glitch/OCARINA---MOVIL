import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const context = { window: {} };
vm.runInNewContext(read('projects.js'), context);
const data = context.window;
const version = '1.20';

assert.equal(data.OCARINA_VERSION, version, 'La versión central debe ser 1.20.');
for (const key of ['OCARINA_LINKS', 'OCARINA_WORKS', 'OCARINA_UNIVERSES', 'OCARINA_SERVICES']) {
  assert.ok(Array.isArray(data[key]) && data[key].length > 0, key + ' debe contener elementos.');
}
for (const key of ['OCARINA_LINKS', 'OCARINA_WORKS', 'OCARINA_UNIVERSES']) {
  const ids = data[key].map(item => item.id);
  assert.equal(new Set(ids).size, ids.length, 'Hay identificadores duplicados en ' + key);
}
for (const item of data.OCARINA_LINKS) {
  assert.ok(item.id && item.title && item.verified === true, 'Enlace no verificado o incompleto.');
  assert.ok(/^https:\/\//.test(item.url), 'Enlace sin HTTPS: ' + item.id);
  assert.ok(!/github\.com|raw\.githubusercontent\.com/i.test(item.url), 'No se permiten repositorios en el catálogo público: ' + item.id);
}
for (const item of data.OCARINA_WORKS) {
  assert.ok(item.id && item.title && item.description, 'Producción incompleta.');
  assert.ok(/^[A-Za-z0-9_-]{6,20}$/.test(item.videoId), 'ID de video inválido: ' + item.id);
}
for (const item of data.OCARINA_UNIVERSES) {
  assert.ok(item.id && item.title && item.description, 'Universo incompleto.');
  assert.ok(/^[a-z0-9-]+\/$/.test(item.path), 'Ruta de universo inválida: ' + item.id);
}
for (const item of data.OCARINA_SERVICES) {
  assert.ok(item.number && item.title && item.description, 'Servicio incompleto.');
}

const html = read('index.html');
const app = read('app.js');
const css = read('styles.css');
const sw = read('sw.js');
const privacy = read('privacidad.html');
const notFound = read('404.html');
const manifest = JSON.parse(read('manifest.webmanifest'));
const vcf = read('agenda-contactos-chanar.vcf');
const csv = read('agenda-contactos-chanar.csv');
const changelog = read('CHANGELOG.md');
const architecture = read('docs/ARQUITECTURA-MOVIL.md');

assert.ok(html.includes('content="light"'), 'La interfaz clara debe declarar color-scheme light.');
assert.ok(html.includes('id="topVersion"') && html.includes('href="#novedades"'), 'La versión debe estar visible y enlazar a las novedades.');
assert.ok(html.includes('id="novedades"') && html.includes('VERSIÓN 1.20') && html.includes('VERSIÓN 1.19') && html.includes('VERSIÓN 1.18'), 'Falta el registro público de mejoras.');
assert.ok(app.includes("const topVersion=$('#topVersion')") && app.includes("topVersion.textContent='V '+appVersion"), 'El rótulo superior debe actualizarse desde la versión central.');
assert.ok(app.includes("updateViaCache:'none'") && app.includes('registration.update()'), 'El motor debe forzar la comprobación de actualizaciones.');
assert.ok(html.includes('OCARINA MÓVIL · VERSIÓN 1.20'), 'El HTML debe tener versión de respaldo 1.20.');
assert.ok(app.includes('window.OCARINA_VERSION') && app.includes('versionLabel.textContent'), 'El motor no consume la versión central.');
assert.ok(html.includes('id="puentes"') && html.includes('id="historia"'), 'Faltan los módulos centrales de Tender Puentes.');
for (const id of ['locateMe', 'locationResult', 'historyAnswerToggle', 'showRadio', 'radioDock', 'radioReopen', 'workGrid', 'universeGrid', 'servicesGrid']) {
  assert.ok(html.includes('id="' + id + '"'), 'Falta el componente público: ' + id);
}
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
assert.equal(new Set(ids).size, ids.length, 'Hay identificadores HTML duplicados.');
assert.ok(html.includes('agenda-contactos-chanar.vcf') && html.includes('agenda-contactos-chanar.csv'), 'Faltan descargas de agenda.');
assert.ok(html.includes('chanar-hub/'), 'Falta el acceso público a Chañar HUB.');
assert.ok(app.includes('navigator.geolocation.getCurrentPosition'), 'Falta geolocalización voluntaria.');
assert.ok(app.includes('historyToggle') && app.includes('showRadio'), 'Faltan interacciones educativas o de radio.');
assert.ok(app.includes("localStorage.setItem('ocarina-radio-hidden'"), 'Falta persistencia local de preferencia de radio.');
assert.ok(!/href=["']https?:\/\/(?:www\.)?github\.com\//i.test(html), 'La interfaz pública no debe enlazar repositorios.');
assert.ok(css.includes('@media(max-width:370px)') && css.includes('@media(min-width:950px)'), 'Faltan adaptaciones responsive.');
assert.ok(css.includes('.release-grid') && css.includes('.privacy-page') && css.includes('.not-found'), 'Faltan estilos para novedades y páginas auxiliares.');
assert.ok(sw.includes('ocarina-movil-v120'), 'La caché debe corresponder a la versión 1.20.');
assert.ok(sw.includes("fetch(path,{cache:'reload'})"), 'La instalación debe evitar reutilizar recursos esenciales HTTP obsoletos.');
assert.ok(sw.includes("await caches.match('./index.html')"), 'La navegación offline debe tener fallback a la portada.');
assert.ok(sw.includes('Promise.allSettled'), 'Los recursos de apoyo no deben impedir instalar el shell offline.');
assert.ok(sw.includes('await self.clients.claim()') && sw.includes('await self.skipWaiting()'), 'El Service Worker debe activarse inmediatamente.');
assert.ok(app.includes("navigator.serviceWorker.addEventListener('controllerchange'"), 'La aplicación debe gestionar la activación de una nueva versión.');
for (const file of ['./', './index.html', './styles.css', './projects.js', './app.js', './agenda-contactos-chanar.vcf', './agenda-contactos-chanar.csv', './manifest.webmanifest', './privacidad.html']) {
  assert.ok(sw.includes("'" + file + "'"), 'El recurso esencial no está precargado: ' + file);
}
assert.equal(manifest.name, 'Ocarina Móvil', 'Nombre PWA incorrecto.');
assert.equal(manifest.version, version, 'La versión del manifiesto PWA debe estar alineada.');
assert.equal(manifest.start_url, './', 'Inicio PWA incorrecto.');
assert.ok(privacy.includes('Ubicación voluntaria') && privacy.includes('no las guarda ni las envía'), 'La política de privacidad no explica la ubicación.');
assert.ok(privacy.includes('privacy-page'), 'La página de privacidad debe usar estilos legibles.');
assert.ok(notFound.includes('not-found'), 'La página 404 debe tener contraste acorde al nuevo diseño.');
assert.ok((vcf.match(/BEGIN:VCARD/g) || []).length >= 10, 'La agenda VCF está incompleta.');
assert.ok(csv.trim().split(/\r?\n/).length >= 12, 'La agenda CSV está incompleta.');
assert.ok(csv.includes('2026-12-23'), 'La agenda no informa su fecha de consulta.');
assert.ok(changelog.startsWith('# Registro de cambios · Ocarina Móvil\n\n## Versión 1.20'), 'El changelog no inicia en 1.20.');
assert.ok(architecture.includes('Versión 1.20') && architecture.includes('Fuente única de versión'), 'La arquitectura no está alineada a 1.20.');

console.log('Ocarina Móvil ' + version + ' validado: ' +
  data.OCARINA_LINKS.length + ' enlaces públicos, ' +
  data.OCARINA_WORKS.length + ' producciones, ' +
  data.OCARINA_UNIVERSES.length + ' universos, ' +
  data.OCARINA_SERVICES.length + ' servicios, ' +
  (vcf.match(/BEGIN:VCARD/g) || []).length + ' contactos VCF y ' +
  (csv.trim().split(/\r?\n/).length - 1) + ' filas CSV.');
