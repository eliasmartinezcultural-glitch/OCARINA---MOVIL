/* Núcleo de plataforma · Ocarina Móvil
 * Servicios compartidos: almacenamiento tolerante a fallos, eventos,
 * conectividad, ciclo de vida y diagnóstico local sin telemetría.
 */
(()=>{'use strict';
const root=window,memory=new Map(),listeners=new Map(),diagnostics=[],MAX_DIAGNOSTICS=40;
const now=()=>new Date().toISOString();
function record(type,message){diagnostics.push({type:String(type).slice(0,32),message:String(message||'').slice(0,180),at:now()});if(diagnostics.length>MAX_DIAGNOSTICS)diagnostics.shift();}
function storageAvailable(){try{const store=root.localStorage,key='__ocarina_storage_test__';store.setItem(key,'1');store.removeItem(key);return store;}catch(error){return null;}}
const nativeStorage=storageAvailable();
const storage={
 get(key,fallback=null){try{const value=nativeStorage?nativeStorage.getItem(String(key)):memory.get(String(key));return value===null||value===undefined?fallback:value;}catch(error){record('storage-read','No se pudo leer una preferencia local.');return fallback;}},
 set(key,value){try{const k=String(key),v=String(value);if(nativeStorage)nativeStorage.setItem(k,v);else memory.set(k,v);return true;}catch(error){memory.set(String(key),String(value));record('storage-write','Se utilizó almacenamiento temporal para una preferencia.');return false;}},
 remove(key){try{if(nativeStorage)nativeStorage.removeItem(String(key));memory.delete(String(key));return true;}catch(error){memory.delete(String(key));record('storage-remove','No se pudo limpiar una preferencia persistente.');return false;}},
 getJSON(key,fallback=null){const raw=this.get(key,null);if(raw===null)return fallback;try{return JSON.parse(raw);}catch(error){record('storage-json','Se ignoró una preferencia local dañada.');return fallback;}},
 setJSON(key,value){try{return this.set(key,JSON.stringify(value));}catch(error){record('storage-json','No se pudo guardar una preferencia estructurada.');return false;}}
};
const events={
 on(name,callback){if(typeof callback!=='function')return()=>{};const key=String(name);if(!listeners.has(key))listeners.set(key,new Set());listeners.get(key).add(callback);return()=>listeners.get(key)?.delete(callback);},
 emit(name,detail){for(const callback of listeners.get(String(name))||[]){try{callback(detail);}catch(error){record('event-listener','Un módulo no pudo completar una notificación interna.');}}}
};

const registry=new Map();
const modules={
 register(name,api={}){const key=String(name||'').trim();if(!key||registry.has(key)){record('module-register','Registro de módulo duplicado o inválido.');return false;}registry.set(key,Object.freeze(api));events.emit('module:ready',{name:key});return true;},
 get(name){return registry.get(String(name))||null;},
 list(){return [...registry.keys()];}
};
const network={
 isOnline(){return typeof navigator==='undefined'||navigator.onLine!==false;},
 onChange(callback){const online=()=>callback(true),offline=()=>callback(false);root.addEventListener?.('online',online);root.addEventListener?.('offline',offline);return()=>{root.removeEventListener?.('online',online);root.removeEventListener?.('offline',offline);};}
};
const lifecycle={
 onVisibilityChange(callback){if(typeof callback!=='function'||!root.document?.addEventListener)return()=>{};const handler=()=>callback({hidden:root.document.visibilityState==='hidden'});root.document.addEventListener('visibilitychange',handler);return()=>root.document.removeEventListener('visibilitychange',handler);},
 onPageHide(callback){root.addEventListener?.('pagehide',callback);return()=>root.removeEventListener?.('pagehide',callback);},
 onPageShow(callback){root.addEventListener?.('pageshow',callback);return()=>root.removeEventListener?.('pageshow',callback);}
};
const diagnosticsApi={
 capture(error,type='runtime'){const message=error&&typeof error.message==='string'?error.message:'Error no especificado';record(type,message);events.emit('diagnostic',{type,message:message.slice(0,180)});},
 snapshot(){return diagnostics.map(item=>({...item}));},
 clear(){diagnostics.length=0;}
};
root.addEventListener?.('error',event=>diagnosticsApi.capture(event.error||event.message,'window-error'));
root.addEventListener?.('unhandledrejection',event=>diagnosticsApi.capture(event.reason,'unhandled-rejection'));
root.OcarinaCore=Object.freeze({version:'4.40',storage,events,modules,network,lifecycle,diagnostics:diagnosticsApi,capabilities:Object.freeze({serviceWorker:'serviceWorker'in (root.navigator||{}),geolocation:Boolean(root.navigator?.geolocation),share:Boolean(root.navigator?.share),mediaSession:Boolean(root.navigator?.mediaSession),intersectionObserver:'IntersectionObserver'in root}),ready:true});
})();