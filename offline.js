const BUILD="d4f3692e08076565",ASSETS=["index.html","start.html","study.js","shuo.css","recover.js","app.webmanifest","panda.svg","logo.svg","fox-plans.svg","fox-banter.svg","fox-clues.svg","fox-text.svg","fox-noodles.svg","fox-car.svg","fox-friends.svg","fox-options.svg","fox-coffee.svg","fox-heart.svg","fox-study.svg","fox-home.svg","fox-stars.svg","fox-garden.svg","fox-surprise.svg","fox-help.svg","fox-tea.svg","fox-map.svg","icon-180.png","icon-192.png","icon-512.png","icon-maskable.png","ext.woff2","latin.woff2","sql.wasm","import.js","google.js","licenses.txt","tones.bin"];
// Cache only the listed public app files. Never intercept authentication or other sites.
const scope=self.registration.scope
const prefix='shuo-pages:'+scope+':'
const name=prefix+BUILD
const files=ASSETS.map(file=>new URL(file,scope).href)
const absolute=new Set(files)
const download=(cache,urls)=>cache.addAll(urls.map(url=>new Request(url,{cache:'reload',redirect:'error',credentials:'omit'})))
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(name)
  await download(cache,files)
  await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  await self.clients.claim()
  for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==name)await caches.delete(k)
})()))
self.addEventListener('message',e=>{
  if(!['check-shuo-cache','download-shuo-cache'].includes(e.data)||!e.ports?.[0])return
  e.waitUntil((async()=>{
    const cache=await caches.open(name)
    async function missing(){
      const present=new Set((await cache.keys()).map(r=>r.url))
      return files.filter(k=>!present.has(k))
    }
    let absent=await missing()
    if(absent.length&&e.data==='download-shuo-cache'){
      await download(cache,absent)
      absent=await missing()
    }
    e.ports[0].postMessage(absent.length?null:BUILD)
  })().catch(()=>e.ports[0].postMessage(null)))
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
      if(cached&&!cached.redirected)return new Response(await cached.arrayBuffer(),{headers:{'Content-Type':'text/html; charset=utf-8'}})
      const page=await fetch(req)
      if(page.redirected||!page.ok)throw Error('Missing offline page')
      return page
    }
    if(cached&&!cached.redirected)return cached
    return fetch(req)
  })())
})
