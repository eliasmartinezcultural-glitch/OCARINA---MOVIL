/* Radio Ocarina · reproducción de fondo, Media Session y temporizador · 4.40 */
(()=>{'use strict';
const core=window.OcarinaCore;if(!core)return;
const $=selector=>document.querySelector(selector);
const audio=$('#radioAudio'),play=$('#radioPlay'),state=$('#radioState'),message=$('#radioMessage'),volume=$('#radioVolume'),dock=$('#radioDock'),hide=$('#radioHide'),reopen=$('#radioReopen'),mute=$('#radioMute'),retry=$('#radioRetry'),elapsed=$('#radioElapsed'),sleep=$('#radioSleepTimer'),focus=$('#radioFocus'),optionsToggle=$('#radioOptionsToggle'),optionsPanel=$('#radioOptions');
let audioReady=false,startedAt=0,elapsedBefore=0,elapsedTimer=null,sleepTimer=null,sleepDeadline=0;
const media=typeof navigator!=='undefined'&&'mediaSession'in navigator?navigator.mediaSession:null;
const states={ready:['LISTO','Preparada para transmitir.','▶'],connecting:['CONECTANDO','Buscando señal de Ocarina Radio…','Ⅱ'],playing:['EN VIVO','La radio puede continuar mientras usás otras aplicaciones.','Ⅱ'],paused:['PAUSADA','La transmisión quedó en pausa.','▶'],error:['SIN SEÑAL','No pudimos conectar. Podés volver a intentar o abrir la señal externa.','▶']};
function mediaState(value){if(!media)return;try{media.playbackState=value;}catch(error){}}
function setMetadata(){if(!media||typeof MediaMetadata==='undefined')return;try{media.metadata=new MediaMetadata({title:'Ocarina Radio · En vivo',artist:'Ocarina Producciones',album:'Historias, personas y territorio · San Patricio del Chañar',artwork:[{src:'./assets/icon.svg',sizes:'any',type:'image/svg+xml'}]});}catch(error){}}
function setAction(name,handler){try{media?.setActionHandler(name,handler);}catch(error){}}
function status(name){const item=states[name]||states.ready;if(state)state.textContent=item[0];if(message)message.textContent=item[1];if(play){play.textContent=item[2];play.setAttribute('aria-label',name==='playing'?'Pausar Ocarina Radio':'Reproducir Ocarina Radio');}dock?.classList.toggle('is-playing',name==='playing');dock?.classList.toggle('is-error',name==='error');mediaState(name==='playing'?'playing':name==='paused'?'paused':'none');}
function fmt(total){const n=Math.max(0,Math.floor(total));return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');}
function paintElapsed(){if(elapsed)elapsed.textContent=fmt(elapsedBefore+(startedAt?(Date.now()-startedAt)/1000:0));}
function startElapsed(){if(!startedAt)startedAt=Date.now();clearInterval(elapsedTimer);elapsedTimer=setInterval(paintElapsed,1000);paintElapsed();}
function stopElapsed(){if(startedAt){elapsedBefore+=(Date.now()-startedAt)/1000;startedAt=0;}clearInterval(elapsedTimer);elapsedTimer=null;paintElapsed();}
function initAudio(){if(audioReady||!audio)return;audio.src=window.OCARINA_STREAM||'https://stream.zeno.fm/amfjjcz4tlgtv';audio.preload='none';audio.volume=Number(volume?.value??.8);audioReady=true;}
function paintMute(){if(!mute||!audio)return;const muted=audio.muted||audio.volume===0;mute.textContent=muted?'◖̸':'◖';mute.setAttribute('aria-label',muted?'Activar sonido':'Silenciar radio');mute.setAttribute('aria-pressed',String(muted));}
function save(){core.storage.set('ocarina-radio-volume',String(volume?.value??.8));core.storage.set('ocarina-radio-muted',String(Boolean(audio?.muted)));}
async function start(){if(!audio)return;if(!core.network.isOnline()){status('error');return;}initAudio();status('connecting');setMetadata();try{await audio.play();}catch(error){stopElapsed();status('error');}}
function clearSleep(){clearTimeout(sleepTimer);sleepTimer=null;sleepDeadline=0;if(sleep) sleep.value='0';dock?.classList.remove('sleep-armed');}
function armSleep(minutes){clearTimeout(sleepTimer);sleepDeadline=0;if(!minutes){clearSleep();if(message)message.textContent=audio?.paused?'Temporizador desactivado.':'La radio seguirá sonando hasta que la detengas.';return;}sleepDeadline=Date.now()+minutes*60000;sleepTimer=setTimeout(()=>{audio?.pause();clearSleep();if(message)message.textContent='Temporizador finalizado. La radio se detuvo.';},minutes*60000);dock?.classList.add('sleep-armed');if(message)message.textContent='La radio se detendrá en '+minutes+' minutos.';}
function setOptions(open){if(!optionsToggle||!optionsPanel)return;optionsPanel.hidden=!open;optionsToggle.setAttribute('aria-expanded',String(open));optionsToggle.innerHTML=open?'<span aria-hidden="true">−</span> Menos opciones':'<span aria-hidden="true">＋</span> Más opciones';dock?.classList.toggle('has-options',open);}\noptionsToggle?.addEventListener('click',()=>setOptions(optionsPanel?.hidden));\nplay?.addEventListener('click',()=>audio?.paused?start():audio?.pause());
volume?.addEventListener('input',()=>{if(!audio)return;audio.volume=Number(volume.value);if(audio.volume>0)audio.muted=false;paintMute();save();});
mute?.addEventListener('click',()=>{if(!audio)return;audio.muted=!audio.muted;paintMute();save();});
retry?.addEventListener('click',()=>{if(!audio)return;audio.pause();audioReady=false;audio.removeAttribute('src');audio.load();start();});
sleep?.addEventListener('change',()=>armSleep(Number(sleep.value)));
focus?.addEventListener('click',()=>{const active=dock?.classList.toggle('is-focus-mode')||false;if(active)setOptions(true);focus?.setAttribute('aria-pressed',String(active));focus?.setAttribute('aria-label',active?'Salir del modo de escucha':'Activar modo de escucha');focus.textContent=active?'⤢':'⛶';});
audio?.addEventListener('playing',()=>{status('playing');startElapsed();setMetadata();});
audio?.addEventListener('waiting',()=>status('connecting'));
audio?.addEventListener('stalled',()=>status('connecting'));
audio?.addEventListener('pause',()=>{stopElapsed();if(!audio.error)status('paused');});
audio?.addEventListener('error',()=>{stopElapsed();status('error');});
try{const saved=Number(core.storage.get('ocarina-radio-volume','0.8'));if(Number.isFinite(saved)&&saved>=0&&saved<=1&&volume)volume.value=String(saved);if(audio)audio.volume=Number(volume?.value??.8);if(audio)audio.muted=core.storage.get('ocarina-radio-muted','false')==='true';if(core.storage.get('ocarina-radio-hidden','0')==='1'){dock.hidden=true;reopen.hidden=false;}}catch(error){}
paintMute();setMetadata();
setAction('play',start);setAction('pause',()=>audio?.pause());setAction('stop',()=>{audio?.pause();clearSleep();});setAction('seekbackward',null);setAction('seekforward',null);setAction('previoustrack',null);setAction('nexttrack',null);
hide?.addEventListener('click',()=>{if(dock?.classList.contains('is-focus-mode')){dock.classList.remove('is-focus-mode');focus?.setAttribute('aria-pressed','false');if(focus){focus.textContent='⛶';focus.setAttribute('aria-label','Activar modo de escucha');}}if(dock)dock.hidden=true;if(reopen)reopen.hidden=false;core.storage.set('ocarina-radio-hidden','1');reopen?.focus();});
reopen?.addEventListener('click',()=>{if(dock)dock.hidden=false;if(reopen)reopen.hidden=true;core.storage.remove('ocarina-radio-hidden');play?.focus();});
$('#showRadio')?.addEventListener('click',()=>{if(dock)dock.hidden=false;if(reopen)reopen.hidden=true;core.storage.remove('ocarina-radio-hidden');dock?.scrollIntoView({behavior:'smooth',block:'nearest'});play?.focus();});
if(location.hash==='#radio'||location.hash==='#escuchar'){if(dock)dock.hidden=false;if(reopen)reopen.hidden=true;core.storage.remove('ocarina-radio-hidden');}
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&dock?.classList.contains('is-focus-mode')){dock.classList.remove('is-focus-mode');focus?.setAttribute('aria-pressed','false');if(focus){focus.textContent='⛶';focus.setAttribute('aria-label','Activar modo de escucha');}focus?.focus();setOptions(false);}});
status('ready');paintElapsed();
core.lifecycle.onVisibilityChange(({hidden})=>{if(hidden&&!audio?.paused)stopElapsed();else if(!hidden&&!audio?.paused)startElapsed();});
core.lifecycle.onPageHide(()=>{if(!audio?.paused)stopElapsed();});
core.lifecycle.onPageShow(()=>{if(!audio?.paused)startElapsed();});
core.modules.register('radio',{play:start,pause:()=>audio?.pause(),show:()=>{if(dock)dock.hidden=false;if(reopen)reopen.hidden=true;core.storage.remove('ocarina-radio-hidden');},getState:()=>audio?.paused?'paused':'playing',setSleepTimer:armSleep,clearSleepTimer:clearSleep});
})();