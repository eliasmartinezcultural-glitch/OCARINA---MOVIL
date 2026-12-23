import{readFileSync}from'node:fs';import vm from'node:vm';import assert from'node:assert/strict';
const context={window:{}};vm.runInNewContext(readFileSync(new URL('../projects.js',import.meta.url),'utf8'),context);
const data=context.window;const ids=new Set();
for(const key of ['OCARINA_LINKS','OCARINA_WORKS','OCARINA_UNIVERSES','OCARINA_SERVICES'])assert.ok(Array.isArray(data[key])&&data[key].length>0,key+' debe contener elementos.');
for(const item of data.OCARINA_LINKS){assert.ok(item.id&&!ids.has(item.id),'ID de enlace duplicado: '+item.id);ids.add(item.id);assert.ok(item.title&&item.verified===true,'Enlace no verificado: '+item.id);assert.ok(/^https:\/\//.test(item.url),'Enlace sin HTTPS: '+item.id);assert.ok(!/github\.com|raw\.githubusercontent\.com/i.test(item.url),'No se permiten repositorios en el catálogo público: '+item.id);}
for(const item of data.OCARINA_WORKS){assert.ok(item.id&&item.title&&item.description,'Producción incompleta.');assert.ok(/^[A-Za-z0-9_-]{6,20}$/.test(item.videoId),'ID de video inválido: '+item.id);}
for(const item of data.OCARINA_UNIVERSES){assert.ok(item.id&&item.title&&item.description,'Universo incompleto.');assert.ok(/^[a-z0-9-]+\/$/.test(item.path),'Ruta de universo inválida: '+item.id);}
for(const item of data.OCARINA_SERVICES)assert.ok(item.number&&item.title&&item.description,'Servicio incompleto.');
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');assert.ok(html.includes('radioAudio')&&html.includes('radioPlay'),'Falta el reproductor de radio.');assert.ok(html.includes('workGrid')&&html.includes('universeGrid')&&html.includes('servicesGrid'),'Faltan módulos de catálogo.');
assert.ok(!/href=["']https?:\/\/(?:www\.)?github\.com\//i.test(html),'El sitio público no debe enlazar repositorios.');
console.log('Validación superada: '+data.OCARINA_LINKS.length+' enlaces públicos, '+data.OCARINA_WORKS.length+' producciones, '+data.OCARINA_UNIVERSES.length+' universos y '+data.OCARINA_SERVICES.length+' servicios.');
