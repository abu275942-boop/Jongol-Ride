const C='jongol-v1',J='https://cdn.jsdelivr.net/npm/three@0.160.0/';
const FILES=['/','/socket.io/socket.io.js',J+'build/three.module.js',...['objects/Reflector','environments/RoomEnvironment','loaders/RGBELoader'].map(f=>J+'examples/jsm/'+f+'.js')];
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>skipWaiting()));
self.onactivate=e=>e.waitUntil(clients.claim());
self.onfetch=e=>{const u=e.request.url;if(e.request.method!=='GET'||u.includes('transport='))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));};
