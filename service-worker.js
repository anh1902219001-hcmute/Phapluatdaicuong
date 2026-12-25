// Có mạng: luôn lấy bản mới. Mất mạng: dùng bản đã lưu.
const VERSION='ulq-bb55db79-logo-web3',FILES=["./", "index.html", "manifest.json", "logo.png", "icon-192.png", "icon-512.png", "maskable-192.png", "maskable-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ulq-')&&x!==VERSION).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r.url,{cache:'no-cache'}).then(res=>{
    if(res.ok){const copy=res.clone();caches.open(VERSION).then(c=>c.put(r,copy))}
    return res;
  }).catch(()=>caches.match(r,{ignoreSearch:true})));
});
