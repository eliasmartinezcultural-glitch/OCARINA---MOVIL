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
const appVersion=String(window.OCARINA_VERSION||'3.14');
const versionLabel=$('#appVersion');
const topVersion=$('#topVersion');
if(versionLabel)versionLabel.textContent='OCARINA MÓVIL · VERSIÓN '+appVersion;
if(topVersion){topVersion.textContent='V '+appVersion;topVersion.setAttribute('aria-label','Versión '+appVersion);}
document.documentElement.dataset.appVersion=appVersion;
const workGrid=$('#workGrid');
if(workGrid)workGrid.innerHTML=works.map(item=>{const video='https://www.youtube.com/watch?v='+encodeURIComponent(item.videoId);const thumb='https://i.ytimg.com/vi/'+encodeURIComponent(item.videoId)+'/hqdefault.jpg';return `<a class="work-card" href="${video}" target="_blank" rel="noopener noreferrer" aria-label="Ver ${esc(item.title)} en YouTube"><div class="work-image"><img src="${thumb}" alt="" loading="lazy" decoding="async"><span class="play-mark">▶</span><span class="work-number">${esc(item.number)}</span></div><div class="work-copy"><span>${esc(item.category)}</span><h3>${esc(item.title)}</h3><p>${esc(item.description)}</p><b>Ver producción ↗</b></div></a>`;}).join('');
const universeGrid=$('#universeGrid');
if(universeGrid)universeGrid.innerHTML=universes.map(item=>{const external=/^https:\/\//i.test(item.url||'');return `<a class="universe-card ${esc(item.theme)}" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir ${esc(item.title)}"><span class="universe-number">${esc(item.number)} / ${esc(item.label)}</span><span class="universe-symbol" aria-hidden="true">${esc(item.symbol||'✧')}</span><h3>${esc(item.title)}</h3><p>${esc(item.description)}</p><b>Explorar proyecto <i>↗</i></b></a>`;}).join('');
const giftGrid=$('#giftGrid');
if(giftGrid)giftGrid.innerHTML=gifts.map(item=>{const links=item.links.map(link=>'<a class="gift-link" href="'+esc(link.url)+'" '+(link.download?'download':'')+' '+(link.url.startsWith('https://')?'target="_blank" rel="noopener noreferrer"':'')+'>'+esc(link.label)+' ↗</a>').join(''),symbols={agenda:'▤',historia:'▥',postal:'✧'},artwork=item.id==='postal'?'<img class="gift-art" src="./postal-chanar.svg" alt="Postal ilustrada de San Patricio del Chañar" loading="lazy">':'';return '<article class="gift-card '+esc(item.theme)+'"><span class="gift-label">'+esc(item.number)+' / '+esc(item.label)+'</span><div class="gift-symbol">'+(symbols[item.id]||'✳')+'</div>'+artwork+'<h3>'+esc(item.title)+'</h3><p>'+esc(item.description)+'</p><small class="gift-status">'+esc(item.status)+'</small><div class="gift-links">'+links+'</div></article>';}).join('');
const servicesGrid=$('#servicesGrid');
if(servicesGrid)servicesGrid.innerHTML=services.map(item=>`<article class="service-card"><span class="service-number">${esc(item.number)}</span><span class="service-icon">${esc(item.icon)}</span><h3>${esc(item.title)}</h3><p>${esc(item.description)}</p></article>`).join('');

$('#shareBtn')?.addEventListener('click',async()=>{const data={title:'Ocarina Producciones',text:'Historias, personas y territorio. Conocé nuestras producciones y proyectos.',url:location.href};try{if(navigator.share)await navigator.share(data);else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(location.href);notify('Enlace copiado. Ya podés compartirlo.');}else notify('Usá la opción Compartir de tu navegador.');}catch(error){if(error.name!=='AbortError')notify('No se pudo compartir en este momento.');}});

let installPrompt=null;const installBtn=$('#installBtn');
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;if(installBtn)installBtn.hidden=false;});
installBtn?.addEventListener('click',async()=>{if(installPrompt){installPrompt.prompt();const result=await installPrompt.userChoice;installPrompt=null;installBtn.hidden=true;if(result.outcome==='accepted')notify('Ocarina Móvil se está instalando.');return;}notify(/iphone|ipad|ipod/i.test(navigator.userAgent)?'En Safari: Compartir → Agregar a pantalla de inicio.':'Abrí el menú del navegador y elegí Instalar o Agregar a pantalla de inicio.');});
window.addEventListener('appinstalled',()=>{if(installBtn)installBtn.hidden=true;notify('Ocarina Móvil quedó instalada.');});

const network=$('#networkStatus');function networkState(){if(!network)return;const offline=!navigator.onLine;network.hidden=!offline;network.textContent=offline?'Estás sin conexión. La agenda, la historia y las herramientas guardadas siguen disponibles. Radio y mapas externos necesitan internet.':'';}window.addEventListener('online',networkState);window.addEventListener('offline',networkState);networkState();

const nav=[...document.querySelectorAll('.nav-item')],sections=nav.map(link=>link.hash?document.getElementById(link.hash.slice(1)):null).filter(Boolean);
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)nav.forEach(link=>link.classList.toggle('active',link.hash==='#'+entry.target.id));}),{rootMargin:'-28% 0px -62% 0px',threshold:0});sections.forEach(section=>observer.observe(section));}

const audio=$('#radioAudio'),play=$('#radioPlay'),state=$('#radioState'),message=$('#radioMessage'),volume=$('#radioVolume'),dock=$('#radioDock'),hide=$('#radioHide'),reopen=$('#radioReopen'),mute=$('#radioMute'),retry=$('#radioRetry'),elapsed=$('#radioElapsed');
let audioReady=false,startedAt=0,elapsedBefore=0,elapsedTimer=null;
const radioStates={ready:['LISTO','Preparada para transmitir.','▶'],connecting:['CONECTANDO','Buscando señal de Ocarina Radio…','Ⅱ'],playing:['EN VIVO','Estás escuchando Ocarina Radio.','Ⅱ'],paused:['PAUSADA','La transmisión quedó en pausa.','▶'],error:['SIN SEÑAL','No pudimos conectar. Podés volver a intentar o abrir la señal externa.','▶']};
function radioStatus(name){const item=radioStates[name]||radioStates.ready;if(state)state.textContent=item[0];if(message)message.textContent=item[1];if(play){play.textContent=item[2];play.setAttribute('aria-label',name==='playing'?'Pausar Ocarina Radio':'Reproducir Ocarina Radio');}dock?.classList.toggle('is-playing',name==='playing');dock?.classList.toggle('is-error',name==='error');}
function formatElapsed(total){const seconds=Math.max(0,Math.floor(total)),minutes=Math.floor(seconds/60),remainder=seconds%60;return String(minutes).padStart(2,'0')+':'+String(remainder).padStart(2,'0');}
function paintElapsed(){if(elapsed)elapsed.textContent=formatElapsed(elapsedBefore+(startedAt?((Date.now()-startedAt)/1000):0));}
function startElapsed(){if(!startedAt)startedAt=Date.now();clearInterval(elapsedTimer);elapsedTimer=setInterval(paintElapsed,1000);paintElapsed();}
function stopElapsed(){if(startedAt){elapsedBefore+=(Date.now()-startedAt)/1000;startedAt=0;}clearInterval(elapsedTimer);elapsedTimer=null;paintElapsed();}
function initAudio(){if(audioReady||!audio)return;audio.src=window.OCARINA_STREAM||'https://stream.zeno.fm/amfjjcz4tlgtv';audio.preload='none';audio.volume=Number(volume?.value??.8);audioReady=true;}
function paintMute(){if(!mute||!audio)return;const muted=audio.muted||audio.volume===0;mute.textContent=muted?'◖̸':'◖';mute.setAttribute('aria-label',muted?'Activar sonido':'Silenciar radio');mute.setAttribute('aria-pressed',String(muted));}
function saveRadioPreferences(){try{core.storage.set('ocarina-radio-volume',String(volume?.value??.8));core.storage.set('ocarina-radio-muted',String(Boolean(audio?.muted)));}catch(error){}}
async function startAudio(){if(!audio)return;if(!core.network.isOnline()){radioStatus('error');return;}initAudio();radioStatus('connecting');try{await audio.play();}catch(error){stopElapsed();radioStatus('error');}}
play?.addEventListener('click',()=>{if(audio?.paused)startAudio();else audio?.pause();});
volume?.addEventListener('input',()=>{if(!audio)return;audio.volume=Number(volume.value);if(audio.volume>0)audio.muted=false;paintMute();saveRadioPreferences();});
mute?.addEventListener('click',()=>{if(!audio)return;audio.muted=!audio.muted;paintMute();saveRadioPreferences();});
retry?.addEventListener('click',()=>{if(!audio)return;audio.pause();audioReady=false;audio.removeAttribute('src');audio.load();startAudio();});
audio?.addEventListener('playing',()=>{radioStatus('playing');startElapsed();});
audio?.addEventListener('waiting',()=>radioStatus('connecting'));
audio?.addEventListener('stalled',()=>radioStatus('connecting'));
audio?.addEventListener('pause',()=>{stopElapsed();if(!audio.error)radioStatus('paused');});
audio?.addEventListener('error',()=>{stopElapsed();radioStatus('error');});
try{
 const savedVolumeRaw=core.storage.get('ocarina-radio-volume',null);
 const savedVolume=savedVolumeRaw===null?NaN:Number(savedVolumeRaw);
 if(Number.isFinite(savedVolume)&&savedVolume>=0&&savedVolume<=1&&volume)volume.value=String(savedVolume);
 if(audio)audio.volume=Number(volume?.value??.8);
 if(audio)audio.muted=core.storage.get('ocarina-radio-muted','false')==='true';
 if(core.storage.get('ocarina-radio-hidden','0')==='1'){dock.hidden=true;reopen.hidden=false;}
}catch(error){}
paintMute();
if('mediaSession'in navigator){
 try{
  navigator.mediaSession.metadata=new MediaMetadata({title:'Ocarina Radio',artist:'Ocarina Producciones',album:'Historias, personas y territorio',artwork:[{src:'./assets/icon.svg',sizes:'any',type:'image/svg+xml'}]});
  navigator.mediaSession.setActionHandler('play',startAudio);
  navigator.mediaSession.setActionHandler('pause',()=>audio?.pause());
  navigator.mediaSession.setActionHandler('stop',()=>audio?.pause());
 }catch(error){}
}
hide?.addEventListener('click',()=>{if(dock)dock.hidden=true;if(reopen)reopen.hidden=false;core.storage.set('ocarina-radio-hidden','1');});
reopen?.addEventListener('click',()=>{if(dock)dock.hidden=false;if(reopen)reopen.hidden=true;core.storage.remove('ocarina-radio-hidden');});
radioStatus('ready');paintElapsed();


/* Herramientas de Tender Puentes: ubicación voluntaria y aprendizaje breve. */
const locateButton=$('#locateMe'),locationResult=$('#locationResult'),locationMapLink=$('#locationMapLink');
locateButton?.addEventListener('click',()=>{
 if(!navigator.geolocation){if(locationResult)locationResult.textContent='Este dispositivo o navegador no permite obtener la ubicación.';return;}
 if(locationResult)locationResult.textContent='Solicitando permiso de ubicación al teléfono…';
 if(locationMapLink)locationMapLink.hidden=true;
 if(locateButton)locateButton.disabled=true;
 navigator.geolocation.getCurrentPosition(position=>{
  const lat=position.coords.latitude,lon=position.coords.longitude,accuracy=Math.round(position.coords.accuracy||0);
  if(locationResult)locationResult.textContent='Tu ubicación aproximada: '+lat.toFixed(5)+', '+lon.toFixed(5)+' · precisión estimada '+accuracy+' m. Estas coordenadas se muestran aquí y no se envían ni guardan.';
  if(locationMapLink){locationMapLink.href='https://www.openstreetmap.org/?mlat='+encodeURIComponent(lat)+'&mlon='+encodeURIComponent(lon)+'#map=17/'+lat+'/'+lon;locationMapLink.hidden=false;textContentSafe(locationMapLink,'Ver mapa (necesita internet) ↗');}
  if(locateButton)locateButton.disabled=false;
 },error=>{
  const messages={1:'No diste permiso. Podés habilitar la ubicación en los ajustes del navegador.',2:'El teléfono no pudo determinar la ubicación. Probá en un lugar abierto.',3:'La solicitud tardó demasiado. Volvé a intentarlo.'};
  if(locationResult)locationResult.textContent=messages[error.code]||'No pudimos obtener la ubicación en este momento.';
  if(locateButton)locateButton.disabled=false;
 },{enableHighAccuracy:true,timeout:15000,maximumAge:30000});
});
function textContentSafe(node,value){node.textContent=value;}
$('#printBooklet')?.addEventListener('click',()=>window.print());
const historyToggle=$('#historyAnswerToggle'),historyAnswer=$('#historyAnswer');
historyToggle?.addEventListener('click',()=>{
 const opening=historyAnswer?.hidden??true;
 if(historyAnswer)historyAnswer.hidden=!opening;
 historyToggle.setAttribute('aria-expanded',String(opening));
 historyToggle.innerHTML=opening?'Ocultar respuesta <b>−</b>':'Ver respuesta <b>＋</b>';
});
core.lifecycle.onVisibilityChange(({hidden})=>{if(hidden&&!audio?.paused)stopElapsed();else if(!hidden&&!audio?.paused)startElapsed();});
core.lifecycle.onPageHide(()=>{if(!audio?.paused)stopElapsed();});
core.lifecycle.onPageShow(()=>{if(!audio?.paused)startElapsed();});

$('#showRadio')?.addEventListener('click',()=>{
 if(dock)dock.hidden=false;
 if(reopen)reopen.hidden=true;
 try{localStorage.removeItem('ocarina-radio-hidden');}catch(error){}
 dock?.scrollIntoView({behavior:'smooth',block:'nearest'});
});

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