// Frostwald: zuerst aus dem Netz (damit Updates ankommen), ohne Netz aus dem Speicher
const C='frostwald-v1';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','js/i18n.js','js/data.js','js/core.js','js/world.js','js/render.js','js/room.js','js/late.js','js/ui.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
