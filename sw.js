// FBF Connect – App für den Start ohne Internet speichern; online immer die neueste Version laden
const C='fbfconnect-v1.0.6';
const FILES=['./','index.html','manifest.webmanifest','icon.png','https://cdn.jsdelivr.net/npm/mqtt@5.10.1/dist/mqtt.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const same=new URL(e.request.url).origin===location.origin;
  const net=same?fetch(e.request.url,{cache:'no-store'}):fetch(e.request);
  e.respondWith(net.then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
