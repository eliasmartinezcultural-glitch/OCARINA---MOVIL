/* Accesibilidad cotidiana · ajuste local de lectura */
(()=>{'use strict';
const core=window.OcarinaCore;if(!core)return;
const decrease=document.getElementById('readingDecrease');
const increase=document.getElementById('readingIncrease');
const status=document.getElementById('readingStatus');
const levels=['Tamaño normal','Texto un poco más grande','Texto más grande'];
let level=Math.max(0,Math.min(2,Number.parseInt(core.storage.get('ocarina-text-scale','0'),10)||0));
function apply(){
 document.body.dataset.textScale=String(level);
 if(decrease)decrease.disabled=level===0;
 if(increase)increase.disabled=level===2;
 if(status)status.textContent=levels[level];
 core.storage.set('ocarina-text-scale',String(level));
}
decrease?.addEventListener('click',()=>{level=Math.max(0,level-1);apply();});
increase?.addEventListener('click',()=>{level=Math.min(2,level+1);apply();});
apply();
core.modules.register('accessibility',{getTextScale:()=>level,setTextScale:value=>{const next=Number(value);if(!Number.isInteger(next)||next<0||next>2)return false;level=next;apply();return true;}});
})();