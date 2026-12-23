const searchInput=document.getElementById('searchInput');
const cards=[...document.querySelectorAll('.project-card')];
const chips=[...document.querySelectorAll('.filter-chip')];
const count=document.getElementById('resultCount');
const empty=document.getElementById('emptyState');
let activeFilter='todos';
function updateProjects(){
 const term=(searchInput.value||'').trim().toLocaleLowerCase('es');
 let visible=0;
 cards.forEach(card=>{
  const category=card.dataset.category||'';
  const haystack=(card.dataset.search+' '+card.innerText).toLocaleLowerCase('es');
  const show=(activeFilter==='todos'||category===activeFilter)&&(!term||haystack.includes(term));
  card.hidden=!show;
  if(show)visible++;
 });
 count.textContent=visible+' '+(visible===1?'proyecto':'proyectos');
 empty.hidden=visible!==0;
}
chips.forEach(chip=>chip.addEventListener('click',()=>{
 activeFilter=chip.dataset.filter;
 chips.forEach(item=>item.classList.toggle('active',item===chip));
 updateProjects();
}));
searchInput.addEventListener('input',updateProjects);
document.addEventListener('keydown',event=>{
 if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){
  event.preventDefault();searchInput.focus();
 }
 if(event.key==='Escape'&&document.activeElement===searchInput){searchInput.value='';updateProjects();searchInput.blur();}
});
document.getElementById('shareBtn').addEventListener('click',async()=>{
 const shareData={title:'Ocarina Móvil',text:'Explorá todos los universos de Ocarina Producciones.',url:location.href};
 try{if(navigator.share)await navigator.share(shareData);else if(navigator.clipboard){await navigator.clipboard.writeText(location.href);alert('Enlace copiado.');}}
 catch(error){if(error.name!=='AbortError')console.info('No se pudo compartir desde este navegador.',error);}
});
let installPrompt;
const installBtn=document.getElementById('installBtn');
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;installBtn.hidden=false;});
installBtn.addEventListener('click',async()=>{
 if(!installPrompt)return;
 installPrompt.prompt();
 await installPrompt.userChoice;
 installPrompt=null;installBtn.hidden=true;
});
if('serviceWorker' in navigator && location.protocol.startsWith('http')){
 window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(error=>console.info('Modo web disponible; no se pudo activar caché offline.',error)));
}
const navLinks=[...document.querySelectorAll('.nav-item[href^="#"]')];
const sections=navLinks.map(link=>document.querySelector(link.getAttribute('href'))).filter(Boolean);
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){
    navLinks.forEach(link=>link.classList.toggle('selected',link.getAttribute('href')==='#'+entry.target.id));
   }
  });
 },{rootMargin:'-35% 0px -55% 0px'});
 sections.forEach(section=>observer.observe(section));
}
updateProjects();
