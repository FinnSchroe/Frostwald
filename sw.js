// Frostwald: zuerst aus dem Netz (damit Updates ankommen), ohne Netz aus dem Speicher
const C='frostwald-v16';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-mask-192.png','icon-mask-512.png','js/i18n1.js','js/i18n2.js','js/i18n3.js','js/data1.js','js/data2.js','js/core1.js','js/core2.js','js/core3.js','js/core4.js','js/world1.js','js/world2.js','js/world3.js','js/world4.js','js/render1.js','js/render2.js','js/room1.js','js/room2.js','js/room3.js','js/late.js','js/life1.js','js/life2.js','js/more1.js','js/more2.js','js/plus1.js','js/plus2.js','js/ui1.js','js/ui2.js','js/ui3.js','js/ui4.js','js/ui5.js','js/ui6.js','js/ui7.js','js/ui8.js','js/boat1.js','js/boat2.js','js/tut1.js','js/tut2.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
