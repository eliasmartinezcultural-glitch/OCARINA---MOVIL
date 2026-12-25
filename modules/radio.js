/* Módulo de radio · Ocarina Móvil 4.12 */
(()=>{'use strict';
const core=window.OcarinaCore;if(!core)return;
const $=(selector,root=document)=>root.querySelector(selector);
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
core.lifecycle.onVisibilityChange(({hidden})=>{if(hidden&&!audio?.paused)stopElapsed();else if(!hidden&&!audio?.paused)startElapsed();});
core.lifecycle.onPageHide(()=>{if(!audio?.paused)stopElapsed();});
core.lifecycle.onPageShow(()=>{if(!audio?.paused)startElapsed();});
$('#showRadio')?.addEventListener('click',()=>{
 if(dock)dock.hidden=false;
 if(reopen)reopen.hidden=true;
 core.storage.remove('ocarina-radio-hidden');
 dock?.scrollIntoView({behavior:'smooth',block:'nearest'});
});
core.modules.register('radio',{play:startAudio,pause:()=>audio?.pause(),show:()=>{if(dock)dock.hidden=false;if(reopen)reopen.hidden=true;core.storage.remove('ocarina-radio-hidden');},getState:()=>audio?.paused?'paused':'playing'});
})();
