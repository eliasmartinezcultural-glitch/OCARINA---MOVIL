/* Explorador local de contenidos · Ocarina Móvil 4.31
   Busca en los proyectos y producciones ya cargados. No envía ni guarda consultas. */
(()=>{'use strict';
const core=window.OcarinaCore;if(!core)return;
const $=selector=>document.querySelector(selector);
const input=$('#discoverySearch'),clear=$('#discoveryClear'),status=$('#discoveryStatus'),empty=$('#discoveryEmpty');
const filters=[...document.querySelectorAll('[data-discovery-filter]')];
const projects=[...document.querySelectorAll('.universe-card')];
const audiovisual=[...document.querySelectorAll('.work-card')];
const all=[...projects,...audiovisual];
let active='all';
const normalize=value=>String(value||'').toLocaleLowerCase('es-AR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
function update(){
 const query=normalize(input?.value||'');let visible=0;
 all.forEach(card=>{
  const group=card.classList.contains('universe-card')?'projects':'audiovisual';
  const show=(active==='all'||active===group)&&(!query||normalize(card.textContent).includes(query));
  card.hidden=!show;if(show)visible++;
 });
 if(clear)clear.hidden=!query;
 if(status){
  if(query)status.textContent=visible+' '+(visible===1?'resultado encontrado':'resultados encontrados')+' para “'+input.value.trim()+'”.';
  else if(active==='projects')status.textContent=visible+' proyectos digitales disponibles.';
  else if(active==='audiovisual')status.textContent=visible+' producciones audiovisuales disponibles.';
  else status.textContent='Mostrando '+visible+' espacios de Ocarina: proyectos y producciones.';
 }
 if(empty)empty.hidden=visible!==0;
}
filters.forEach(button=>button.addEventListener('click',()=>{
 active=button.dataset.discoveryFilter||'all';
 filters.forEach(item=>{const selected=item===button;item.classList.toggle('is-active',selected);item.setAttribute('aria-pressed',String(selected));});
 update();
}));
input?.addEventListener('input',update);
clear?.addEventListener('click',()=>{if(input){input.value='';input.focus();}update();});
input?.addEventListener('keydown',event=>{if(event.key==='Escape'&&input.value){input.value='';update();}});
update();
core.modules.register('discovery',{refresh:update,clear:()=>{
 if(input)input.value='';active='all';
 filters.forEach(button=>{const selected=button.dataset.discoveryFilter==='all';button.classList.toggle('is-active',selected);button.setAttribute('aria-pressed',String(selected));});
 update();
}});
})();