// Garde Mosaïque entière sur l'appareil. Une nouvelle version se télécharge en arrière-plan et sert à l'ouverture suivante.
const V="mosaique-4532bf873c",FICHIERS=["./", "app.enc", "depart.enc", "fonts/familjen-latin-ext.woff2", "fonts/familjen-latin.woff2", "fonts/instrument-latin-ext.woff2", "fonts/instrument-latin.woff2", "icone-180.png", "icone-192.png", "icone-512.png", "manifest.webmanifest", "notes/C.enc", "notes/G.enc", "notes/M.enc", "notes/O.enc", "notes/P.enc", "notes/S.enc", "notes/oeuvres.enc", "polices.css", "serrure.json"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FICHIERS.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith("mosaique-")&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==="navigate"?"./":e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
