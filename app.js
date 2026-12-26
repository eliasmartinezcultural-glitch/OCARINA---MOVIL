(()=>{'use strict';
const $=(selector,root=document)=>root.querySelector(selector);
const core=window.OcarinaCore||{storage:{get:(key,fallback=null)=>{try{const value=localStorage.getItem(key);return value===null?fallback:value;}catch(error){return fallback;}},set:(key,value)=>{try{localStorage.setItem(key,String(value));return true;}catch(error){return false;}},remove:key=>{try{localStorage.removeItem(key);return true;}catch(error){return false;}}},network:{isOnline:()=>navigator.onLine!==false},lifecycle:{onVisibilityChange:()=>()=>{},onPageHide:()=>()=>{},onPageShow:()=>()=>{}}};
const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const toast=$('#toast');let toastTimer;
function notify(message){if(!toast)return;toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600);}
const works=Array.isArray(window.OCARINA_WORKS)?window.OCARINA_WORKS:[];
const universes=Array.isArray(window.OCARINA_UNIVERSES)?window.OCARINA_UNIVERSES:[];
const services=Array.isArray(window.OCARINA_SERVICES)?window.OCARINA_SERVICES:[];
const gifts=Array.isArray(window.OCARINA_GIFTS)?window.OCARINA_GIFTS:[];
const site=window.OCARINA_SITE||'';
const appVersion=String(window.OCARINA_VERSION||'4.51');
const versionLabel=$('#appVersion');
const topVersion=$('#topVersion');
if(versionLabel)versionLabel.textContent='OCARINA MÓVIL · VERSIÓN '+appVersion;
if(topVersion){topVersion.textContent='V '+appVersion;topVersion.setAttribute('aria-label','Versión '+appVersion);}
document.documentElement.dataset.appVersion=appVersion;
const themeButtons=[...document.querySelectorAll('[data-theme-choice]')];
const themeMeta=$('meta[name="theme-color"]');
function applyTheme(theme,save=false){
 const selected=theme==='light'?'light':'dark';
 document.documentElement.dataset.theme=selected;
 document.documentElement.style.colorScheme=selected;
 document.body.dataset.theme=selected;
 themeButtons.forEach(button=>{const active=button.dataset.themeChoice===selected;button.setAttribute('aria-pressed',String(active));});
 if(themeMeta)themeMeta.content=selected==='light'?'#f4eee3':'#071827';
 if(save)core.storage.set('ocarina-theme',selected);
}
applyTheme(core.storage.get('ocarina-theme','dark'));
themeButtons.forEach(button=>button.addEventListener('click',()=>applyTheme(button.dataset.themeChoice,true)));
const workGrid=$('#workGrid');
if(workGrid)workGrid.innerHTML=works.map(item=>{const video='https://www.youtube.com/watch?v='+encodeURIComponent(item.videoId);const thumb='https://i.ytimg.com/vi/'+encodeURIComponent(item.videoId)+'/hqdefault.jpg';return `<a class="work-card" href="${video}" target="_blank" rel="noopener noreferrer" aria-label="Ver ${esc(item.title)} en YouTube"><div class="work-image"><img src="${thumb}" alt="" width="480" height="360" loading="lazy" decoding="async"><span class="play-mark">▶</span><span class="work-number">${esc(item.number)}</span></div><div class="work-copy"><span>${esc(item.category)}</span><h3>${esc(item.title)}</h3><p>${esc(item.description)}</p><b>Ver producción ↗</b></div></a>`;}).join('');
workGrid?.querySelectorAll('.work-image img').forEach(image=>image.addEventListener('error',()=>{image.hidden=true;image.closest('.work-image')?.classList.add('image-unavailable');},{once:true}));
const universeGrid=$('#universeGrid');
if(universeGrid)universeGrid.innerHTML=universes.map(item=>{const external=/^https:\/\//i.test(item.url||'');return `<a class="universe-card ${esc(item.theme)}" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir ${esc(item.title)}"><span class="universe-number">${esc(item.number)} / ${esc(item.label)}</span><span class="universe-symbol" aria-hidden="true">${esc(item.symbol||'✧')}</span><h3>${esc(item.title)}</h3><p>${esc(item.description)}</p><b>Explorar proyecto <i>↗</i></b></a>`;}).join('');
const giftGrid=$('#giftGrid');
if(giftGrid)giftGrid.innerHTML=gifts.slice(0,5).map(item=>{const links=item.links.map(link=>'<a class="gift-link" href="'+esc(link.url)+'" '+(link.download?'download':'')+' '+(link.url.startsWith('https://')?'target="_blank" rel="noopener noreferrer"':'')+'>'+esc(link.label)+' ↗</a>').join('');return '<article class="gift-card '+esc(item.theme)+'"><span class="gift-label">'+esc(item.number)+' / '+esc(item.label)+'</span><div class="gift-symbol" aria-hidden="true">▤</div><h3>'+esc(item.title)+'</h3><small class="gift-credit">'+esc(item.credit)+'</small><p>'+esc(item.description)+'</p><small class="gift-status">'+esc(item.status)+'</small><div class="gift-links">'+links+'</div></article>';}).join('');
const servicesGrid=$('#servicesGrid');
if(servicesGrid)servicesGrid.innerHTML=services.map(item=>`<article class="service-card" role="listitem"><span class="service-number">${esc(item.number)}</span><span class="service-icon" aria-hidden="true">${esc(item.icon)}</span><h3>${esc(item.title)}</h3><p>${esc(item.description)}</p></article>`).join('');

const semillasCopyButton=$('#copySemillasAlias');
semillasCopyButton?.addEventListener('click',async()=>{
 const alias=$('#semillasAlias')?.textContent?.trim()||'ocarina.guitarra';
 try{await navigator.clipboard.writeText(alias);notify('Alias copiado. Gracias por querer ser semilla.');}
 catch(error){const field=document.createElement('textarea');field.value=alias;field.setAttribute('readonly','');field.style.position='fixed';field.style.opacity='0';document.body.appendChild(field);field.select();let copied=false;try{copied=document.execCommand('copy');}catch(copyError){}field.remove();notify(copied?'Alias copiado. Gracias por querer ser semilla.':'No se pudo copiar automáticamente. Alias: '+alias);}
});

$('#shareBtn')?.addEventListener('click',async()=>{const canonicalUrl=document.querySelector('link[rel="canonical"]')?.href||'https://eliasmartinezcultural-glitch.github.io/OCARINA---MOVIL/';const message='Te comparto Ocarina Móvil, una puerta digital a San Patricio del Chañar. Encontrá historias, recursos útiles, proyectos y producciones de Ocarina.\n\nConocelo acá: '+canonicalUrl;const data={title:'Ocarina Móvil · Ocarina Producciones',text:message,url:canonicalUrl};try{if(navigator.share){await navigator.share(data);return;}const whatsappUrl='https://wa.me/?text='+encodeURIComponent(message);window.open(whatsappUrl,'_blank','noopener,noreferrer');}catch(error){if(error.name!=='AbortError'){try{await navigator.clipboard.writeText(message);notify('Mensaje y enlace copiados. Ya podés pegarlos en WhatsApp.');}catch(copyError){notify('No se pudo abrir WhatsApp. Copiá el enlace desde el pie de página.');}}}});

let installPrompt=null;const installBtn=$('#installBtn');
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;if(installBtn)installBtn.hidden=false;});
installBtn?.addEventListener('click',async()=>{if(installPrompt){installPrompt.prompt();const result=await installPrompt.userChoice;installPrompt=null;installBtn.hidden=true;if(result.outcome==='accepted')notify('Ocarina Móvil se está instalando.');return;}notify(/iphone|ipad|ipod/i.test(navigator.userAgent)?'En Safari: Compartir → Agregar a pantalla de inicio.':'Abrí el menú del navegador y elegí Instalar o Agregar a pantalla de inicio.');});
window.addEventListener('appinstalled',()=>{if(installBtn)installBtn.hidden=true;notify('Ocarina Móvil quedó instalada.');});

const network=$('#networkStatus');function networkState(){if(!network)return;const offline=!navigator.onLine;network.hidden=!offline;network.textContent=offline?'Estás sin conexión. Los contenidos principales siguen disponibles. Radio y mapas externos necesitan internet.':'';}window.addEventListener('online',networkState);window.addEventListener('offline',networkState);networkState();

if(core.modules?.register)core.modules.register('app',{version:appVersion,ready:true});
if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol)){
 const hadController=Boolean(navigator.serviceWorker.controller);
 let reloadedForController=false;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{
  if(hadController&&!reloadedForController){reloadedForController=true;window.location.reload();}
 });
 window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(registration=>{
  registration.update().catch(()=>{});
  registration.addEventListener('updatefound',()=>{
   const worker=registration.installing;
   worker?.addEventListener('statechange',()=>{
    if(worker.state==='installed'&&hadController)notify('Actualización preparada. Recargando…');
   });
  });
 }).catch(()=>notify('No pudimos preparar el modo sin conexión. Podés seguir usando la versión online.')));
}
})();