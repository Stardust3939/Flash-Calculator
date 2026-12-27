'use strict';
const root=self.registration.scope;
const prefix='fm2:'+new URL(root).pathname+':';
const CACHE=prefix+'v4';
const files=['./','./manifest.webmanifest','./icon.png'].map(p=>new URL(p,root).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const res=await fetch(root,{cache:'reload'});
 if(!res.ok || res.redirected || !(await res.clone().text()).includes('<meta name="flash-version" content="4">'))throw Error('The calculator could not be cached.');
 const cache=await caches.open(CACHE);
 await cache.put(root,res);
 await Promise.all(files.slice(1).map(async p=>{try{const r=await fetch(p,{cache:'reload'});if(r.ok&&!r.redirected)await cache.put(p,r)}catch{}}));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for (const key of await caches.keys()) if (key.startsWith(prefix) && key!==CACHE) await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET')return;
 const url=new URL(req.url);
 if(url.origin!==self.location.origin)return;
 const page=req.mode==='navigate'&&[new URL(root).pathname,new URL('index.html',root).pathname].includes(url.pathname);
 if(!page&&!files.includes(req.url))return;
 event.respondWith((async()=>{
   const cache=await caches.open(CACHE);
   const hit=await cache.match(page?root:req.url);
   if(!self.navigator.onLine&&hit)return hit;
   try{
    const res=await fetch(req);
    if(res.status>=500&&hit)return hit;
    return res;
   }catch(e){if(hit)return hit;throw e}
 })());
});
