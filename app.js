(()=> {
'use strict';
const projects=Array.isArray(window.OCARINA_PROJECTS)?window.OCARINA_PROJECTS:[];
const $=id=>document.getElementById(id);
const search=$('searchInput'),grid=$('projectGrid'),savedGrid=$('savedGrid');
const chips=[...document.querySelectorAll('.filter-chip')];
const count=$('resultCount'),empty=$('emptyState'),loadMore=$('loadMore');
const savedEmpty=$('savedEmpty'),clearSearch=$('clearSearch'),sortSelect=$('sortSelect');
const PAGE_SIZE=12;
let activeFilter='todos',visibleLimit=PAGE_SIZE,toastTimer;
const iconByCategory={audiovisual:'▶',naturaleza:'⌁',cultura:'❧',juegos:'✳',comunidad:'⌖',territorio:'◎',tecnologia:'⌘',universos:'✦',herramientas:'⚙',colaboraciones:'↗'};
const safeRead=(key,fallback)=>{try{const value=JSON.parse(localStorage.getItem(key));return Array.isArray(value)?value:fallback;}catch(_){return fallback;}};
const safeWrite=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));return true;}catch(_){showToast('El navegador no permitió guardar en este dispositivo.');return false;}};
let saved=safeRead('ocarina-movil-saved',[]);
let recent=safeRead('ocarina-movil-recent',[]);
function showToast(message){const el=$('toast');if(!el)return;el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2400);}
function escapeHTML(value){return String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));}
function getProject(repo){return projects.find(project=>project.repo===repo);}
function projectCard(project){
 const isSaved=saved.includes(project.repo);
 const icon=iconByCategory[project.category]||'✳';
 const tag=project.group==='Núcleo'?'Universo principal':project.group==='Colaboraciones'?'Colaboración':'Archivo / laboratorio';
 return `<article class="project-card ${project.featured?'featured':''}">
  <div class="card-top"><span class="card-number">${escapeHTML(project.group.toUpperCase())}</span><span class="group-tag">${escapeHTML(tag)}</span></div>
  <button class="save-button ${isSaved?'saved':''}" type="button" data-save="${escapeHTML(project.repo)}" aria-label="${isSaved?'Quitar de':'Guardar'} ${escapeHTML(project.title)}" aria-pressed="${isSaved}">${isSaved?'★':'☆'}</button>
  <span class="project-symbol" aria-hidden="true">${icon}</span>
  <h3>${escapeHTML(project.title)}</h3><p>${escapeHTML(project.description)}</p>
  <a class="card-link" href="${escapeHTML(project.url)}" target="_blank" rel="noopener" data-open="${escapeHTML(project.repo)}"><span>Ver desarrollo en GitHub</span><b>↗</b></a>
 </article>`;
}
function getFiltered(){
 const term=(search?.value||'').trim().toLocaleLowerCase('es');
 let list=projects.filter(project=>{
  const categoryMatch=activeFilter==='todos'||(activeFilter==='principales'&&project.group==='Núcleo')||(activeFilter==='archivo'&&(project.group==='Archivo'||project.group==='Colaboraciones'))||(activeFilter==='colaboraciones'&&project.group==='Colaboraciones')||project.category===activeFilter;
  const text=[project.title,project.description,project.repo,project.category,project.group].join(' ').toLocaleLowerCase('es');
  return categoryMatch&&(!term||text.includes(term));
 });
 const sort=sortSelect?.value||'featured';
 if(sort==='az')list.sort((a,b)=>a.title.localeCompare(b.title,'es'));
 else if(sort==='za')list.sort((a,b)=>b.title.localeCompare(a.title,'es'));
 else list.sort((a,b)=>Number(b.featured)-Number(a.featured)||a.title.localeCompare(b.title,'es'));
 return list;
}
function renderProjects(){
 const list=getFiltered();
 const shown=list.slice(0,visibleLimit);
 grid.innerHTML=shown.map(projectCard).join('');
 count.textContent=`${list.length} ${list.length===1?'proyecto localizado':'proyectos localizados'}`;
 empty.hidden=list.length!==0;
 loadMore.hidden=list.length<=visibleLimit;
 loadMore.innerHTML=`Mostrar ${Math.min(PAGE_SIZE,list.length-visibleLimit)} más <span>↓</span>`;
 clearSearch.hidden=!search.value;
}
function renderSaved(){
 const list=saved.map(getProject).filter(Boolean);
 savedGrid.innerHTML=list.map(projectCard).join('');
 savedEmpty.hidden=list.length>0;
}
function toggleSaved(repo){
 if(saved.includes(repo)){saved=saved.filter(item=>item!==repo);showToast('Proyecto quitado de tus guardados.');}
 else{saved=[repo,...saved];showToast('Proyecto guardado en este dispositivo.');}
 safeWrite('ocarina-movil-saved',saved);renderProjects();renderSaved();
}
function trackOpen(repo){
 recent=[repo,...recent.filter(item=>item!==repo)].slice(0,8);
 safeWrite('ocarina-movil-recent',recent);
}
document.addEventListener('click',event=>{
 const saveButton=event.target.closest('[data-save]');
 if(saveButton){event.preventDefault();toggleSaved(saveButton.dataset.save);return;}
 const openLink=event.target.closest('[data-open]');
 if(openLink)trackOpen(openLink.dataset.open);
});
chips.forEach(chip=>chip.addEventListener('click',()=>{
 activeFilter=chip.dataset.filter;visibleLimit=PAGE_SIZE;
 chips.forEach(item=>{const active=item===chip;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active));});
 renderProjects();
}));
search?.addEventListener('input',()=>{visibleLimit=PAGE_SIZE;renderProjects();});
clearSearch?.addEventListener('click',()=>{search.value='';visibleLimit=PAGE_SIZE;renderProjects();search.focus();});
sortSelect?.addEventListener('change',()=>{visibleLimit=PAGE_SIZE;renderProjects();});
loadMore?.addEventListener('click',()=>{visibleLimit+=PAGE_SIZE;renderProjects();});
document.addEventListener('keydown',event=>{
 if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){event.preventDefault();search?.focus();}
 if(event.key==='Escape'&&document.activeElement===search){search.value='';renderProjects();search.blur();}
});
$('shareBtn')?.addEventListener('click',async()=>{
 const shareData={title:'Ocarina Móvil',text:'Explorá los proyectos y universos de Ocarina Producciones.',url:location.href};
 try{if(navigator.share)await navigator.share(shareData);else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(location.href);showToast('Enlace copiado. Ya podés compartirlo.');}else showToast('Copiá el enlace desde la barra del navegador.');}
 catch(error){if(error.name!=='AbortError')showToast('No se pudo compartir desde este navegador.');}
});
let installPrompt;
const installBtn=$('installBtn');
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;if(installBtn)installBtn.hidden=false;});
installBtn?.addEventListener('click',async()=>{
 if(!installPrompt){const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);showToast(ios?'En Safari: Compartir → Añadir a pantalla de inicio.':'Abrí el menú del navegador y elegí Instalar aplicación o Añadir a pantalla de inicio.');return;}
 installPrompt.prompt();const choice=await installPrompt.userChoice;installPrompt=null;showToast(choice.outcome==='accepted'?'Ocarina Móvil se está agregando al inicio.':'Podés volver a intentarlo desde este botón.');
});
function updateConnection(){
 const online=navigator.onLine;
 const state=$('connectionState');
 if(state){state.classList.toggle('offline',!online);state.querySelector('span').textContent=online?'En línea':'Sin conexión';}
}
window.addEventListener('online',updateConnection);window.addEventListener('offline',updateConnection);updateConnection();
if('serviceWorker' in navigator&&location.protocol.startsWith('http')){
 window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>showToast('Modo web activo. La caché sin conexión no se pudo iniciar.')));
}
const navLinks=[...document.querySelectorAll('.nav-item[href^="#"]')];
const sections=navLinks.map(link=>document.querySelector(link.getAttribute('href'))).filter(Boolean);
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting)navLinks.forEach(link=>link.classList.toggle('selected',link.getAttribute('href')==='#'+entry.target.id));
 }),{rootMargin:'-30% 0px -58% 0px'});
 sections.forEach(section=>observer.observe(section));
}
if(projects.length===0){grid.innerHTML='<p class="empty-state">El catálogo no pudo cargarse. Recargá la página cuando tengas conexión.</p>';}
renderProjects();renderSaved();
})();