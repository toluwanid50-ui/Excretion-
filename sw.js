const C='cell-v2';
const FILES=['./','index.html','cell.html','excretion.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cell-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
const save=res=>{if(res.ok||res.type==='opaque'){const copy=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,copy)))}return res};
e.respondWith(r.mode==='navigate'?fetch(r).then(save).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))):caches.match(r).then(m=>m||fetch(r).then(save)))});
