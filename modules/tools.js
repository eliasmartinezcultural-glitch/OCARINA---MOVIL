/* Módulo de herramientas voluntarias · Ocarina Móvil 4.12 */
(()=>{'use strict';
const core=window.OcarinaCore;if(!core)return;
const $=(selector,root=document)=>root.querySelector(selector);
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
core.modules.register('tools',{hasGeolocation:Boolean(navigator.geolocation),locate:()=>locateButton?.click()});
})();
