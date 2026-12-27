const C='trainingsplan-3',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('trainingsplan-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Sofort aus dem Speicher, im Hintergrund aktualisieren
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
e.respondWith(caches.open(C).then(async c=>{const h=await c.match(e.request,{ignoreSearch:true}),n=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});if(h){e.waitUntil(n.catch(()=>{}));return h}return n}))});
