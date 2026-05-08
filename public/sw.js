
const CACHE='omninomics-v670-static';
const ASSETS=['/','/index.html','/omni_worker_v630.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).catch(()=>{}));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin===location.origin&&(u.pathname==='/'||u.pathname.endsWith('.html')||u.pathname.endsWith('.js'))){e.respondWith(caches.match(e.request).then(c=>c||fetch(e.request).then(r=>{let cp=r.clone();caches.open(CACHE).then(ca=>ca.put(e.request,cp));return r}).catch(()=>caches.match('/index.html'))));}});
