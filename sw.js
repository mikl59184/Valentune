// Jeu disponible hors connexion : le code se met à jour dès qu'il y a du réseau, les sons restent en mémoire dès qu'un morceau a été joué une fois
const V='valentune-2',F=['./','index.html','donnees.js','fond.js','son.js','jeu.js','menus.js','manifest.webmanifest','fonts/unbounded.woff2','fonts/outfit.woff2','icons/icon-180.png','icons/icon-192.png','audio/piano.mp3','audio/elise.mp3','audio/elise.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('valentune-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const lourd=/\/(audio|fonts|icons)\//.test(u.pathname);
 e.respondWith(lourd?caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(x=>{if(x.ok&&x.status===200){const c=x.clone();caches.open(V).then(k=>k.put(e.request,c))}return x})):fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(k=>k.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
