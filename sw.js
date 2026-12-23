// Retire the v1 worker. Safari must handle navigations, including all sign-in redirects.
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const prefix='shuo:'+self.registration.scope+':'
  for(const name of await caches.keys())if(name.startsWith(prefix))await caches.delete(name)
  await self.clients.claim()
  await self.registration.unregister()
})()))
