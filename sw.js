// Opens the saved copy when there is no internet.
const C='net-worth-1',F=['./','icon-192.png','poppins-400.woff','poppins-500.woff','poppins-600.woff','manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const key=e.request.mode==='navigate'?'./':e.request,net=fetch(e.request).then(r=>{if(r.ok&&!r.redirected){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,k)))}return r});
 e.respondWith(caches.match(key).then(hit=>{if(!hit)return net;if(key!=='./')return net.catch(()=>0),hit;
  return Promise.race([net.then(r=>r.ok?r:hit),new Promise(o=>setTimeout(()=>o(hit),3000))]).catch(()=>hit)}))});
