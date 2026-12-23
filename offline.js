const BUILD="16e4182ef4200001",ASSETS=["index.html","start.html","study.js","shuo.css","recover.js","app.webmanifest","panda.svg","logo.svg","icon-192.png","icon-512.png","ext.woff2","latin.woff2","sql.wasm","import.js","google.js","licenses.txt"];
// Cache only the listed public app files. Never intercept authentication or other sites.
const scope=self.registration.scope
const prefix='shuo-pages:'+scope+':'
const name=prefix+BUILD
const files=ASSETS.map(file=>new URL(file,scope).href)
const absolute=new Set(files)
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(name)
  await cache.addAll(files.map(url=>new Request(url,{cache:'reload',redirect:'error',credentials:'omit'})))
  await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  await self.clients.claim()
  for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==name)await caches.delete(k)
})()))
self.addEventListener('message',e=>{
  if(e.data!=='check-shuo-cache'||!e.ports?.[0])return
  e.waitUntil((async()=>{
    const cache=await caches.open(name)
    const present=new Set((await cache.keys()).map(r=>r.url))
    e.ports[0].postMessage(files.every(k=>present.has(k))?BUILD:null)
  })())
})
self.addEventListener('fetch',event=>{
  const req=event.request
  if(req.method!=='GET'||!req.url.startsWith(scope))return
  const url=new URL(req.url)
  url.search='';url.hash=''
  const path=url.href===scope?new URL('index.html',scope).href:url.href
  if(!absolute.has(path))return
  event.respondWith((async()=>{
    const cached=await (await caches.open(name)).match(path)
    if(req.mode==='navigate'){
      try{
        const page=await fetch(req)
        if(!page.redirected&&page.ok)return page
      }catch{}
      if(!cached||cached.redirected)throw Error('Missing offline page')
      return new Response(await cached.arrayBuffer(),{headers:{'Content-Type':'text/html; charset=utf-8'}})
    }
    if(cached&&!cached.redirected)return cached
    return fetch(req)
  })())
})
