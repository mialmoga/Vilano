// Vilanos sin internet. © 2026 Brujo. Todos los derechos reservados.
// VERSION y ARCHIVOS los escribe el armado del sitio: cambia un archivo, cambia la versión.
const VERSION='4300ab8558',CAJA='vilanos-'+VERSION,ARCHIVOS=["./", "manifest.webmanifest", "favicon.ico", "LICENSE.txt", "TERCEROS.txt", "iconos/icono-192.png", "iconos/icono-512.png", "iconos/apple-180.png", "letras/delius.woff2", "letras/delius-swash-caps.woff2", "lib/r188/three.webgpu.js", "lib/r188/three.core.js", "lib/r188/three.nodes.js", "lib/r188/three.tsl.js", "lib/r188/addons/controls/OrbitControls.js", "lib/r188/addons/tsl/display/BloomNode.js"];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CAJA);await c.addAll(ARCHIVOS.map(u=>new Request(u,{cache:'reload'})));await self.skipWaiting()})()));
// solo borra cajas de Vilanos: las otras páginas de este mismo dominio tienen las suyas
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('vilanos-')&&k!==CAJA)await caches.delete(k);await self.clients.claim()})()));
const guardado=async r=>(await caches.open(CAJA)).match(r,{ignoreSearch:true});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
  const casa=u.pathname===new URL('./',self.registration.scope).pathname||u.pathname.endsWith('/index.html');
  // el juego: primero la red, para traer lo nuevo; si tarda o no hay, lo guardado
  if(r.mode==='navigate'&&casa)return e.respondWith((async()=>{const g=await guardado('./');const red=fetch(r,{cache:'no-cache'});if(!g)return red;red.catch(()=>{});try{const x=await Promise.race([red,new Promise((_,no)=>setTimeout(()=>no(1),3000))]);return x.ok?x:g}catch{return g}})());
  // lo demás: lo guardado, y si no está, la red
  e.respondWith((async()=>(await guardado(r))||fetch(r))())});
