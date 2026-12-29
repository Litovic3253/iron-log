const cacheName='iron-log-shell-12'
const base=new URL('./',self.location.href).href
async function storeShell(response){
 if(response.ok&&response.type==='basic'&&(await response.clone().text()).includes('id="editWeek"')){
 const cache=await caches.open(cacheName)
 await cache.put(base,response.clone())
 }
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const response=await fetch(base+'?shell=22',{cache:'no-store'})
 await storeShell(response)
 if(!await caches.match(base,{cacheName}))throw Error('offline shell unavailable')
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url)
 if(req.method!=='GET'||req.mode!=='navigate'||![base,base+'index.html'].includes(u.origin+u.pathname))return
 const network=fetch(req,{cache:'no-store'}).then(async r=>{if(!r.ok)throw Error('http');await storeShell(r.clone()).catch(()=>{});return r})
 event.waitUntil(network.catch(()=>{}))
 event.respondWith((async()=>{
 const saved=await caches.match(base,{cacheName})
 if(!saved)return network
 return Promise.race([network.catch(()=>saved),new Promise(resolve=>setTimeout(()=>resolve(saved),5000))])
 })())
})