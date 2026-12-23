// Offline-Speicher. Bei jeder Änderung die Versionsnummer erhöhen, sonst zeigt das iPad die alte Version.
const C='kochbuch-2';
const F=['./','index.html','food.js','local.js','gabarito.woff2','figtree.woff2','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('kochbuch-')&&k!==C)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(C).then(c=>c.match(q,{ignoreSearch:true}).then(r=>r||(q.mode==='navigate'?c.match('index.html'):null))).then(r=>r||fetch(q)))});
