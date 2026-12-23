// Remove only the legacy Shuō worker and its response cache. Never clear learning storage.
;(async()=>{
  if(!('serviceWorker' in navigator))return
  const scope=new URL('./',location.href).href
  const reg=await navigator.serviceWorker.getRegistration(scope)
  if(!reg || reg.scope!==scope || reg.active?.scriptURL!==scope+'sw.js')return
  await reg.unregister()
  if('caches' in window){
    for(const name of await caches.keys())if(name.startsWith('shuo:'+scope+':'))await caches.delete(name)
  }
})().catch(()=>{})
