'use strict';
const CACHE='ocarina-movil-v120';
const SHELL=[
 './','./index.html','./styles.css','./projects.js','./app.js',
 './manifest.webmanifest','./assets/icon.svg'
];
const SUPPORT=[
 './agenda-contactos-chanar.vcf','./agenda-contactos-chanar.csv',
 './privacidad.html','./404.html'
];

self.addEventListener('message',event=>{\n if(event.data&&event.data.type==='SKIP_WAITING')self.skipWaiting();\n});\n\nself.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await Promise.all(SHELL.map(async path=>{\n   const response=await fetch(path,{cache:'reload'});\n   if(!response.ok)throw new Error('No se pudo actualizar el recurso esencial: '+path);\n   await cache.put(path,response);\n  }));
  await Promise.allSettled(SUPPORT.map(async path=>{
   try{
    const response=await fetch(path,{cache:'reload'});
    if(response.ok)await cache.put(path,response);
   }catch(error){console.info('Recurso opcional no disponible para offline:',path);}
  }));
  await self.skipWaiting();
 })());
});

self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>key.startsWith('ocarina-movil-')&&key!==CACHE).map(key=>caches.delete(key)));
  await self.clients.claim();
 })());
});

self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 if(url.origin!==self.location.origin)return;

 if(request.mode==='navigate'){
  event.respondWith((async()=>{
   try{
    const response=await fetch(request);
    if(response.ok){
     const cache=await caches.open(CACHE);
     await cache.put(request,response.clone());
     return response;
    }
   }catch(error){}
   return await caches.match(request,{ignoreSearch:true})
    ||await caches.match('./index.html')
    ||await caches.match('./404.html');
  })());
  return;
 }

 event.respondWith((async()=>{
  const cached=await caches.match(request,{ignoreSearch:true});
  if(cached)return cached;
  try{
   const response=await fetch(request);
   if(response.ok){
    const cache=await caches.open(CACHE);
    await cache.put(request,response.clone());
   }
   return response;
  }catch(error){
   return new Response('Recurso no disponible sin conexión.',{
    status:503,statusText:'Offline',headers:{'Content-Type':'text/plain; charset=utf-8'}
   });
  }
 })());
});