/* Módulo de navegación · Ocarina Móvil 4.12 */
(()=>{'use strict';
const core=window.OcarinaCore;if(!core)return;
const nav=[...document.querySelectorAll('.nav-item')];
const sections=nav.map(link=>link.hash?document.getElementById(link.hash.slice(1)):null).filter(Boolean);
let activeSection='';
function activate(id){activeSection=id;nav.forEach(link=>link.classList.toggle('active',link.hash==='#'+id));}
if('IntersectionObserver'in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)activate(entry.target.id);}),{rootMargin:'-28% 0px -62% 0px',threshold:0});
 sections.forEach(section=>observer.observe(section));
}else{
 let queued=false;
 const update=()=>{queued=false;const marker=window.scrollY+window.innerHeight*.38;let current=sections[0];for(const section of sections){if(section.offsetTop<=marker)current=section;}if(current)activate(current.id);};
 window.addEventListener('scroll',()=>{if(!queued){queued=true;window.requestAnimationFrame(update);}},{passive:true});
 update();
}
core.modules.register('navigation',{getActiveSection:()=>activeSection,refresh:()=>{const current=sections.find(section=>section.id===activeSection);if(current)activate(current.id);}});
})();
