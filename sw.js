const key='iron-log-1'
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','./index.html'])))
self.onfetch=e=>{if(e.request.mode==='navigate'&&new URL(e.request.url).origin===location.origin)e.respondWith(fetch(e.request).then(async r=>{if(r.ok)(await caches.open(key)).put('./',r.clone());return r}).catch(()=>caches.open(key).then(c=>c.match('./'))))}