// עבודה בלי אינטרנט: קודם הרשת, ואם אין, העותק השמור
const C='bdika-v12',F=['./','index.html','engine.js','texts.js','model.json','torah.json','verses.json','app.webmanifest','icon-192.png','icon-512.png','seal.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('bdika-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
  e.respondWith((async()=>{const c=await caches.open(C);try{const r=await Promise.race([fetch(e.request),new Promise((_,j)=>setTimeout(j,6000))]);if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r}catch(x){return(await c.match(e.request,{ignoreSearch:true}))||(e.request.mode==='navigate'?c.match('index.html'):Response.error())}})())});
