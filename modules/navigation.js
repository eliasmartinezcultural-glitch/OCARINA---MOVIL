/* Navegación y orientación por sección · Ocarina Móvil 4.52 */
(()=>{'use strict';
const core=window.OcarinaCore;if(!core)return;
const nav=[...document.querySelectorAll('.nav-item')];
const sections=nav.map(link=>link.hash?document.getElementById(link.hash.slice(1)):null).filter(Boolean);
const extras=['mapa-secciones','curiosidades','fuentes','dedicatoria','semillas'].map(id=>document.getElementById(id)).filter(Boolean);
const observed=[...new Set([...sections,...extras])];
let activeSection='';
function navTarget(id){
 if(id==='mapa-secciones')return 'inicio';
 if(id==='curiosidades')return 'regalos';
 if(id==='fuentes')return 'trabajo';
 if(id==='dedicatoria'||id==='semillas')return 'contacto';
 return nav.some(link=>link.hash==='#'+id)?id:(sections[0]?.id||'');
}
function activate(id){
 const target=navTarget(id);if(!target)return;activeSection=target;
 nav.forEach(link=>{const selected=link.hash==='#'+target;link.classList.toggle('active',selected);if(selected)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
}
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio);if(visible[0])activate(visible[0].target.id);},{rootMargin:'-25% 0px -60% 0px',threshold:[0,.1,.25,.5]});observed.forEach(section=>observer.observe(section));}
else{let queued=false;const update=()=>{queued=false;const marker=window.scrollY+window.innerHeight*.38;let current=observed[0];for(const section of observed){if(section.offsetTop<=marker)current=section;}if(current)activate(current.id);};window.addEventListener('scroll',()=>{if(!queued){queued=true;window.requestAnimationFrame(update);}},{passive:true});window.addEventListener('resize',update);update();}
const hashTarget=decodeURIComponent(location.hash.slice(1));activate(document.getElementById(hashTarget)?.id||sections[0]?.id||'');
window.addEventListener('hashchange',()=>{const id=decodeURIComponent(location.hash.slice(1));if(document.getElementById(id))activate(id);});
core.modules.register('navigation',{getActiveSection:()=>activeSection,refresh:()=>{const current=observed.find(section=>section.id===activeSection);if(current)activate(current.id);}});
})();
