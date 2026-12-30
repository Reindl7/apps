/* Startet auch ohne Internet: Seite zuerst frisch aus dem Netz, sonst aus dem Speicher */
const C="journal-1df223c5",F=["./","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("journal-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;const nav=e.request.mode==="navigate";
 e.respondWith(caches.open(C).then(async c=>{const key=nav?"./":e.request;try{const r=await Promise.race([fetch(nav?new Request("./",{cache:"no-cache"}):e.request),new Promise((_,no)=>setTimeout(no,6000))]);if(r.ok&&F.some(f=>new URL(f,location).pathname===u.pathname||nav))c.put(key,r.clone());return r}catch(x){return(await c.match(key))||Response.error()}}))});
