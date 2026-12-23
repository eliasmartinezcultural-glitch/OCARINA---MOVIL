(()=> {
'use strict';
const entries=Array.isArray(window.OCARINA_PROJECTS)?window.OCARINA_PROJECTS.filter(item=>item.verified===true&&/^https:\/\//.test(item.url)&&!item.url.includes('github.com')):[];
const list=document.getElementById('experienceList');
const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
if(list){
 list.innerHTML=entries.map((item,index)=>`<a class="experience-card" href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">
 <div class="experience-meta"><span>${String(index+1).padStart(2,'0')} / ${escapeHTML(item.category.toUpperCase())}</span><span class="experience-icon">${escapeHTML(item.icon)}</span></div>
 <div><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.description)}</p></div>
 <div class="experience-enter"><span>${escapeHTML(item.action)}</span><b>↗</b></div></a>`).join('');
}
let toastTimer;
const toast=document.getElementById('toast');
function showToast(message){if(!toast)return;toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2300);}
document.getElementById('shareBtn')?.addEventListener('click',async()=>{
 const data={title:'Ocarina Móvil',text:'Descubrí Ocarina Producciones: historias, cultura y territorio.',url:location.href};
 try{if(navigator.share)await navigator.share(data);else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(location.href);showToast('Enlace copiado. Ya podés compartirlo.');}else showToast('Compartí el enlace desde el navegador.');}
 catch(error){if(error.name!=='AbortError')showToast('No se pudo compartir en este momento.');}
});
const nav=[...document.querySelectorAll('.nav-item')];
const sections=nav.map(link=>document.querySelector(link.getAttribute('href'))).filter(Boolean);
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)nav.forEach(link=>link.classList.toggle('active',link.hash==='#'+entry.target.id));}),{rootMargin:'-28% 0px -62% 0px'});sections.forEach(section=>observer.observe(section));}
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
})();