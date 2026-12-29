const V="gym-app-1";
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(["./","index.html"])).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{if(e.request.method=="GET")e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
