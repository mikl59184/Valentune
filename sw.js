// Jeu disponible hors connexion : le code se met à jour dès qu'il y a du réseau, les sons restent en mémoire dès qu'un morceau a été joué une fois
const CODE='valentune-7',SONS='valentune-sons-1',F=['./','index.html','donnees.js','fond.js','son.js','danse.js','decor.js','jeu.js','menus.js','manifest.webmanifest','fonts/unbounded.woff2','fonts/outfit.woff2','fonts/titre.woff2','icons/icon-180.png','icons/icon-192.png'],D=['audio/piano.mp3','audio/elise.mp3','audio/elise.json'];
const range=(n,r,x)=>{const c=x.clone();return caches.open(n).then(k=>k.put(r,c)).catch(()=>{})};
self.addEventListener('install',e=>e.waitUntil((async()=>{await(await caches.open(CODE)).addAll(F.map(u=>new Request(u,{cache:'reload'})));
 // les sons déjà téléchargés par une version précédente sont gardés
 const s=await caches.open(SONS);for(const k of await caches.keys())if(k.startsWith('valentune-')&&k!==CODE&&k!==SONS){const c=await caches.open(k);for(const r of await c.keys())if(/\/audio\//.test(r.url)&&!await s.match(r)){const x=await c.match(r);if(x)await s.put(r,x)}}
 for(const u of D)if(!await s.match(u))await s.add(u).catch(()=>{});await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('valentune-')&&k!==CODE&&k!==SONS)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(/\/audio\//.test(u.pathname))return e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(x=>{if(x.ok&&x.status===200)e.waitUntil(range(SONS,e.request,x));return x})));
 if(/\/(fonts|icons)\//.test(u.pathname))return e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
 e.respondWith(fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}).then(x=>{if(x.ok)e.waitUntil(range(CODE,e.request.url,x));return x}).catch(()=>caches.match(e.request.url,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
