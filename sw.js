// 离线支持：有网时取最新版并存下来，没网时用存好的
const CACHE='loop-timer';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>Promise.all([c.add('./'),c.add('icon.png').catch(()=>{})])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const k=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,k)))}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))));
});
